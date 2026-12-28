---
baslik: "DAPR Mimari İncelemeleri 2: PubSub & Kuyruk Yönetimi"
tarih: 2025-06-30
ozet: "Mikroservis mimarileri yaygınlaştıkça, servisler arası iletişim için ihtiyaç duyduğumuz sistemler de evriliyor."
konu: mimari
---

![](../gorsel/dapr-mimari-incelemeleri-2-pubsub-kuyruk-yonetimi/1.webp)

Mikroservis mimarileri yaygınlaştıkça, servisler arası iletişim için ihtiyaç duyduğumuz sistemler de evriliyor. Event-driven (olay odaklı) mimariler, bu noktada büyük rol oynuyor. İşte tam burada DAPR (Distributed Application Runtime), pub/sub bileşeniyle hayat kurtarıyor.

Bu yazıda, DAPR ile:

- Pub/Sub yapısının temellerini,
- RabbitMQ, Kafka ve Azure Service Bus gibi popüler mesajlaşma sistemleriyle nasıl entegre olacağınızı,
- .NET 9.0 örnekleriyle uçtan uca mesajlaşmayı nasıl gerçekleştireceğinizi detaylıca ele alacağız.

## 🎯 Pub/Sub Mimarisi Nedir?

Yaygın olarak “publish/subscribe” (kısaca pub/sub) olarak bilinen bu mimari modelde, sistemdeki bileşenler arasında doğrudan bir bağlantı yoktur. Bir servis (publisher), belli bir konuyla (topic) ilişkili mesajı yayınlar; başka servisler (subscriber) bu konuyla ilgileniyorsa mesajı alır. Buradaki güzellik, yayıncı ve abonenin birbirinden haberdar olmamasıdır — bu da sistemin daha esnek ve sürdürülebilir olmasını sağlar.

Ama burada asıl merak edilen nokta şu: Dapr bu işin neresinde?

Dapr, pub/sub mantığını alır ve mesajlaşma altyapısını (RabbitMQ, Kafka, Azure Service Bus vb.) sizin yerinize soyutlar. Yani Dapr ile çalışırken ne RabbitMQ istemcisi kurmak zorundasınız, ne de Kafka’nın karmaşık yapılandırmalarıyla uğraşmak. Tek yapmanız gereken, bir mesaj yayınlamak ya da bir konuya abone olmak — gerisini Dapr halleder.

Peki “gerisini halleder” ne demek, biraz daha teknik konuşalım:

- **Mesaj Yayınlama (Publish):** Kuyruğa bir mesaj bırakmak istediğinizde uygulamanız bir HTTP çağrısıyla sidecar’a mesaj gönderir. Örneğin: `POST /v1.0/publish/messagebus/mytopic`
- **Sidecar Ne Yapar?** Bu çağrıyı alır, yapılandırılmış olan pubsub bileşenine iletir. Bu bileşen, arka planda bir RabbitMQ kuyruğuna, bir Kafka topic’ine veya Azure Service Bus queue’suna mesajı aktarır.
- **Mesaj Alma (Subscribe):** Abone olan servisler yine kendi sidecar’ları üzerinden belirli konulara abone olur. Dapr, gelen mesajı uygun HTTP endpoint’ine yönlendirir (örn: `/mytopic`).

Dapr burada mesajları “pull” etmez. Yani sürekli sorgulayıp “yeni mesaj var mı?” diye bakmaz. Bunun yerine mesaj broker’ından mesajı aldığında, ilgili servisin endpoint’ine POST eder. Yani bir nevi aktif şekilde “push” yapar.

Bu modelin güzel tarafı şu:

- **Retry**: Mesaj işlenemezse, tanımladığınız politikaya göre yeniden gönderilir.
- **At-least-once delivery**: Mesaj en az bir kez ulaşır; bunu garantiler.
- **Durable subscription** (broker destekliyorsa): Mesajlar kaybolmaz.
- **Dilimleme (Partitioning)** ve **Consumer Group** gibi gelişmiş özellikler, ilgili bileşenin yetenekleriyle birlikte gelir (Kafka gibi).

Dapr burada sizin için bir “proxy” görevi görür. Sidecar’lar hem mesajı alır hem gönderir; sizin uygulama kodunuz mesaj sistemine hiç temas etmez.

Böylece microservice dünyasında “bu RabbitMQ bağlantısı neden koptu”, “SSL sertifikası expired olmuş”, “Kafka client’ı crash etti” gibi dertlerle uğraşmazsınız. Her şey component’lar aracılığıyla merkezi olarak yönetilir.

Özetle: Dapr, pub/sub sistemlerinde sizin yerinize mesaj kuyruğunu dinleyen, yöneten ve sizin endpoint’lerinize mesajı teslim eden sadık bir aracı gibi davranır.

## ⚙️ Dapr Kurulumu

Dapr’ı yerel makinenizde `dapr init` komutuyla başlatabilirsiniz. Ancak gerçek dünya senaryolarında, Dapr’ın Kubernetes ortamında çalışması tercih edilir. Bu sayede her pod için ayrı bir sidecar çalıştırabilir, merkezi yönetim ve gözlemlenebilirlik sağlayabilirsiniz.

### 🔧 Helm ile Kubernetes Üzerine Dapr Kurulumu

Dapr’ı Helm chart’ları aracılığıyla daha kontrollü bir şekilde kurabilirsiniz. Aşağıda adım adım detaylı kurulum sürecini bulacaksınız.

### 1. Helm deposunu ekleyin:

```csharp
helm repo add dapr https://dapr.github.io/helm-charts/
helm repo update
```

### 2. `dapr-system` namespace’ini oluşturun:

```csharp
kubectl create namespace dapr-system
```

### 3. Dapr’ı Helm ile yükleyin:

```csharp
helm upgrade --install dapr dapr/dapr --version=1.15 --namespace dapr-system --create-namespace --set global.tag=1.15.5-mariner --wait
```

Bu komuta `--set global.ha.enabled=true` parametresini eklerseniz Dapr bileşenleri yüksek erişilebilirlikli (HA) olarak kurulur. Prod ortamlar için önerilir.

### 4. Pod’ların durumunu kontrol edin:

```csharp
kubectl get pods -n dapr-system
```

Tüm `dapr-*` pod’larının `Running` olması gerekir.

### 5. Uygulama Pod’larında Sidecar Entegrasyonu

Dapr, her uygulama pod’una kendiliğinden sidecar eklemez. Hangi uygulamaların Dapr kullanacağını, deployment tanımına eklediğiniz anotasyonlarla belirtirsiniz. Örnek bir deployment:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 1
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
      annotations:
        dapr.io/enabled: "true"
        dapr.io/app-id: "myapp"
        dapr.io/app-port: "5000"
    spec:
      containers:
      - name: myapp
        image: myregistry/myapp:latest
        ports:
        - containerPort: 5000
```

Bu anotasyonlar sayesinde Dapr sidecar otomatik olarak enjekte edilir ve uygulamanız pub/sub, state management gibi bileşenlerle konuşmaya hazır hale gelir.

## 🧩 RabbitMQ Örneğiyle Pub/Sub Component Kurulumu

Dapr ile pub/sub entegrasyonu yapmak için, uygulamanızdan bağımsız olarak bir **component** tanımı yapmanız gerekir. Bu bileşen, Dapr’ın hangi mesajlaşma sistemine bağlanacağını ve hangi yapılandırmalarla çalışacağını belirler.

Dapr bileşenleri, Kubernetes ortamında genellikle bir klasöre YAML dosyaları olarak yerleştirilir. Örneğin: `components/rabbitmq-pubsub.yaml`

### Örnek: RabbitMQ bileşeni tanımı

```yaml
apiVersion: dapr.io/v1alpha1
kind: Component
metadata:
  name: {your_pubsub_component_name}
  namespace: {your_application_namespace}
spec:
  type: pubsub.rabbitmq
  version: v1
  metadata:
    - name: connectionString
      value: "amqp://{rabbit_user}:{rabbit_password}@rabbitmq.{your_rabbitmq_namespace}.svc.cluster.local:5672"
    - name: durable
      value: "true"
    - name: deletedWhenUnused
      value: "false"
    - name: autoAck
      value: "false"
```

## Dikkat Edilmesi Gereken Noktalar:

- `metadata.name`: Pub/Sub yapılandırmanızın adı. Uygulamanız bu ismi kullanarak mesaj yayınlar. Bu yüzden bu ismi direkt *pubsub* yapabilirsiniz.
- `connectionString`: RabbitMQ servisine iç Kubernetes DNS adı ile erişim sağlanır.
- `namespace`: Bu component yalnızca belirtilen namespace altındaki Dapr uygulamaları tarafından kullanılabilir.
- `durable`, `autoAck` gibi parametreler doğrudan RabbitMQ ayarlarını etkiler.

> `components` *klasörünü Dapr’a tanıtmak için uygulamanızı aşağıdaki gibi başlatmalısınız:*

```shell
dapr run --app-id myapp --app-port 5000 --resources-path ./components -- dotnet run
```

Kubernetes ortamında bu komponenti tanıtmak için ise:

```shell
kubectl apply -f components/rabbitmq-pubsub.yaml
```

> *Bu dosya,* `dapr-system` *namespace’i altındaki Dapr operatörü tarafından algılanır ve kullanılmaya başlanır.*

Artık bu komponent yüklendikten sonra, uygulamalarınız `pubsub` ismini kullanarak mesaj gönderebilir veya abone olabilir.

## 🚀 .NET ile Dapr Üzerinden Mesaj Gönderme

Dapr sayesinde, herhangi bir mesajlaşma kütüphanesi kurmadan sadece HTTP üzerinden mesaj gönderebilirsiniz. Aşağıda .NET 9 ile bir mesajı belirli bir topic’e nasıl göndereceğinizi adım adım gösteriyoruz.

### Örnek Senaryo:

- Pub/Sub bileşen adı: `pubsub`
- Gönderilecek topic: `orders`

### Gerekli NuGet Paketleri:

```csharp
dotnet add package Dapr.Client
```

### Örnek Kod:

```csharp
using Dapr.Client;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class OrderController(DaprClient daprClient) : ControllerBase
{
    [HttpPost("send")]
    public async Task<IActionResult> SendOrder()
    {
        var order = new
        {
            OrderId = Guid.NewGuid(),
            ProductName = "Laptop",
            Quantity = 1,
            Price = 1999.99
        };

        await daprClient.PublishEventAsync("pubsub", "orders", order);

        return Ok("Sipariş mesajı başarıyla gönderildi.");
    }
}
```

## Açıklamalar:

- `PublishEventAsync`: Belirtilen pubsub bileşeni ve topic'e mesaj gönderir.
- `pubsub`: Daha önce tanımladığınız pub/sub component ismi.
- `orders`: Alıcı servislerin dinlemesini istediğiniz konu (topic).
- `order`: JSON formatında Dapr sidecar’a iletilen veri.

Bu yapı ile uygulamanız, hiçbir queue bağlantısı bilmeden mesaj gönderir; Dapr mesajı uygun sistemle (RabbitMQ, Kafka vb.) iletir.

### Süreç Nasıl İlerliyor?

.NET uygulamanızdan bir mesaj gönderdiğinizde aslında neler olur? Gelin bu süreci mimari olarak adım adım inceleyelim:

## 1. Uygulama Mesajı Yayınlar

- Kodunuzda `PublishEventAsync("pubsub", "orders", data)` çağrısı yapılır.
- Bu, Dapr sidecar’ınıza bir HTTP çağrısıdır.
- Sidecar, gelen mesajı alır ve pubsub bileşenine yönlendirir.

## 2. Dapr Sidecar Mesajı Kuyruğa Yazar

- Pubsub component yapılandırmasında tanımladığınız `RabbitMQ` servisine mesaj iletilir.
- RabbitMQ içinde, `orders` isimli topic ya da queue'ya mesaj bırakılır.

## 3. Dapr Aboneleri Dinler

- Her abone servis kendi Dapr sidecar’ı ile birlikte çalışır.
- Abone servis Dapr’a şu bilgiyi vermiştir: “Ben `pubsub` bileşeni üzerinden `orders` konusuna aboneyim."

## 4. Mesaj Abone Servise Push Edilir

- Kuyruğa düşen mesaj, Dapr tarafından alınır.
- Abone olan servisin belirtilen HTTP endpoint’ine (örn. `/orders`) `POST` edilir.

## 🧩 .NET Consumer (Abone) Servisi

Dapr ile bir servisi bir mesaj kuyruğuna abone yapmak inanılmaz derecede kolay. Normal şartlarda RabbitMQ ya da Kafka gibi sistemlerde özel client kütüphaneleri, bağlantı ayarları, listener thread’leri, reconnection senaryoları, exception handling gibi birçok detayla uğraşmanız gerekir.

Ancak Dapr ile bu süreç şöyle işler:

- Sadece bir controller içinde bir HTTP endpoint tanımlarsınız.
- Bu endpoint’e bir `[Topic]` attribute'u eklersiniz.
- Dapr sidecar bu servisi otomatik olarak abone yapar.
- Kuyruğa bir mesaj geldiğinde, Dapr bu endpoint’e HTTP POST isteği gönderir.

Yani sizin yapmanız gereken tek şey `orders` konusunu(kuyruğunu) dinleyen bir endpoint tanımlamak. Ne bir kuyruk bağlantısı kurarsınız, ne tüketim logic’i yazarsınız. Dapr sizin yerinize mesajı getirir ve direkt olarak size POST eder.

### Örnek: `OrderProcessorController.cs`

```csharp
using Microsoft.AspNetCore.Mvc;
using Dapr;

[ApiController]
public class OrderProcessorController : ControllerBase
{
    [Topic("pubsub", "orders")]
    [HttpPost("/orders")]
    public IActionResult ProcessOrder([FromBody] OrderMessage order)
    {
        Console.WriteLine($"Yeni sipariş alındı: {order.OrderId} - {order.ProductName}");
        // Siparişi işle, veri tabanına kaydet vs.
        return Ok();
    }
}

public record OrderMessage(Guid OrderId, string ProductName, int Quantity, double Price);
```

## Dapr Bize Ne Sağlar?

Bu noktada birçok kişi şu soruyu sorabilir: “Dapr mesajı benim endpoint’ime nasıl gönderiyor?” Bu sürecin mimari olarak nasıl işlediğini bilmek, özellikle ilk kez Dapr kullananlar için kritik önemdedir.

Dapr’ın her servisin yanında çalışan bir **sidecar** bileşeni vardır. Bu sidecar, hem mesaj göndermek hem de almak için kullanılır. Consumer (abonelik yapan) servis çalıştığında, `MapSubscribeHandler()` metodu sayesinde abonelik listesini `/dapr/subscribe` adresinden sunar. Sidecar açılışta bu adresi çağırır ve "ben şu şu konulara aboneyim" bilgisini buradan okur.

Arka planda şu adımlar gerçekleşir:

1. Uygulamanız başlatıldığında, `MapSubscribeHandler()` fonksiyonu üzerinden tüm `[Topic]` attribute'ları taranır.
2. Sidecar, `/dapr/subscribe` adresini çağırarak bu abonelik bilgisini ister.
3. Sidecar da bu bilgiyi alır ve pubsub component’ine kaydolur.
4. Kuyruktan yeni bir mesaj geldiğinde sidecar bunu HTTP POST ile sizin belirttiğiniz endpoint’e iletir.

Yani bu bir polling (sürekli sorgulama) sistemi değildir. Sidecar sürekli kuyruktan mesajları dinler ve geldiği anda abone servisin endpoint’ine yönlendirir. Her şeyin senkronize olabilmesi için arka planda şu iki katmanlı mekanizma çalışır:

- **Sidecar ↔ Pub/Sub component**: Sürekli bağlantı, mesaj akışı
- **Sidecar ↔ Uygulama**: HTTP POST çağrısı ile mesaj iletimi

Bu mimari sayesinde:

- Uygulamanız sadece gelen POST isteğini işlemekle ilgilenir.
- Kuyruk dinleme, bağlantı kopması, yeniden bağlanma gibi dertler Dapr’ın sorumluluğundadır.

Sonuç olarak, sadece bir attribute yazarak tüm bu altyapı sizin yerinize kurulmuş olur. Bu da Dapr’ı üretim ortamları için oldukça güçlü ve geliştirici dostu hale getirir.

- Bağlantı yönetimi otomatik gelir, yeniden deneme (retry) kuralları koda dokunmadan yapılandırılır.
- Servis yeniden başlasa bile Dapr, mesajı kuyruktan alıp yeniden yönlendirir.
- Kuyruk arayüzüyle ya da mesaj sistemi client’ıyla uğraşmak zorunda kalmazsınız.

## Peki Gelen Veriyi Nerede Görürüm?

- Dapr, mesajı sizin tanımladığınız HTTP endpoint’e yönlendirir. Örneğin yukarıdaki örnekte bu `/orders` endpoint’idir.
- Bu bir REST API çağrısı gibi çalışır. Postman veya başka bir istek gönderici kullanarak test edebilirsiniz.
- Ayrıca uygulamanızda loglama yaparak ya da breakpoint koyarak gelen veriyi canlı takip edebilirsiniz.

## Gerçekten Hiçbir Ayar Gerekmez mi?

Yalnızca aşağıdaki iki middleware Dapr’ın subscription sisteminin çalışması için zorunludur:

```csharp
builder.Services.AddControllers().AddDapr();

var app = builder.Build();

app.UseCloudEvents();
app.MapSubscribeHandler();
app.MapControllers();
```

Bu ayarlarla birlikte, `[Topic]` attribute'u Dapr tarafından okunur ve sidecar’a “bu servisin şu topic’e abone olduğunu” bildirir. Yani Dapr, hem subscriber kaydını hem de routing işlemini kendisi yönetir.

Bu sayede .NET dünyasında neredeyse sıfır konfigürasyonla, production-grade bir mesaj tüketici sistemi oluşturmuş oluyorsunuz.

Şimdi bu sistemde mesajı alan tarafı, yani tüketiciyi (consumer) oluşturalım. Aşağıda .NET ile bir abone servisin nasıl yapılandırılacağını adım adım gösteriyoruz.

### Mesaj Akış Diagramı

```csharp
[Publisher (.NET)]
    |
    |  PublishEventAsync
    ↓
[Dapr Sidecar]
    |
    |  AMQP veya HTTP ile
    ↓
[RabbitMQ Queue]
    |
    |  Push
    ↓
[Dapr Sidecar (Consumer)]
    |
    |  HTTP POST
    ↓
[Consumer Controller - /orders]
```

Biraz daha derine inelim mi?

## 🔁 Retry, Timeout ve Dead-letter Yapılandırmaları: Mesaj İşlenemezse Ne Olur?

Peki ya mesajlarınız işlenemezse? Örneğin consumer servisiniz anlık olarak çöktü, veri yapısı beklenenden farklıydı veya veri tabanı geçici olarak devre dışıydı. İşte bu noktada Dapr’ın sunduğu retry ve hata senaryosu yönetimi devreye giriyor.

### Retry Mekanizması

Dapr, mesajlarınızı **at-least-once** (en az bir kez) garantisiyle iletmeye çalışır. Uygulamanız 2xx dönerse mesaj işlenmiş sayılır. 404 dönerse hata loglanır ve mesaj **düşürülür**, diğer cevaplarda ise mesaj yeniden denenmek üzere işaretlenir.

### Retry Süresi ve Sayısı

RabbitMQ bileşeninin kendi içinde ayrıntılı bir deneme stratejisi yoktur. Kaç kez ve ne aralıkla deneneceğini bir `Resiliency` tanımıyla belirlersiniz:

```yaml
apiVersion: dapr.io/v1alpha1
kind: Resiliency
metadata:
  name: myresiliency
spec:
  policies:
    retries:
      pubsubRetry:
        policy: exponential
        maxInterval: 15s
        maxRetries: 5
  targets:
    components:
      pubsub:
        inbound:
          retry: pubsubRetry
```

Bu örnekle:

- Kural, `pubsub` bileşeninden gelen mesajlara uygulanır.
- Denemeler arasındaki bekleme süresi giderek artar, en fazla 15 saniyeye çıkar.
- En fazla 5 defa yeniden denenir.

### Dead-letter Queue (DLQ)

Yukarıdaki denemeler başarısız olursa mesaj ne olur? İşte burada devreye **dead-letter queue** (ölü mektup kuyruğu) girer. Aboneliğinizde bir dead-letter topic belirtirseniz Dapr, işlenemeyen mesajları oraya taşır. Bu özellik bütün pub/sub bileşenleriyle çalışır. Deneme politikası tanımlamadıysanız başarısız mesaj beklemeden DLQ’ya gider.

`orders` aboneliği için işlenemeyen mesajları `poisonMessages` konusuna gönderen örnek:

```csharp
[Topic("pubsub", "orders", "poisonMessages", false)]
[HttpPost("/orders")]
```

Bu sayede kritik sistemlerde işlenemeyen mesajlar kaybolmaz. `poisonMessages` konusuna abone olan bir endpoint yazarak onları sonradan manuel ya da otomatik olarak işleyebilirsiniz.

> *🎯 Gerçek hayat senaryosu: Mesajda hatalı kullanıcı ID’si varsa, DLQ kuyruğuna düşen bu mesajlar kontrol edilip geri alınabilir.*

## 🔍 Message Metadata ile Filtering: İlgili Mesajı İlgili Servise Ulaştır

Dapr’da mesajlar sadece bir topic’e göre yönlendirilmek zorunda değil. Eğer gelen mesajların içinde ayırt edici bilgiler varsa — örneğin `type`, `country`, `role` gibi – bu bilgileri kullanarak mesajları farklı endpoint'lere yönlendirebilirsiniz. Bu özellik, özellikle aynı topic üzerinde farklı senaryoları yönettiğiniz sistemlerde büyük kolaylık sağlar.

Düşünün ki bir `orders` konusuna gelen bazı mesajlar VIP müşterilere ait, bazıları ise Türkiye'den gelen siparişler. Normalde tüm bu mesajlar tek bir endpoint'e düşerdi ve siz uygulama içinde if-else bloklarıyla neyi nasıl işleyeceğinizi çözmeye çalışırdınız. Ancak Dapr ile bu mesajları ayırmak artık birkaç satırlık bir tanım yazmak kadar kolay.

Yapmanız gereken şey, konuya nasıl abone olduğunuzu anlatan bir `Subscription` tanımı yazmak. Bu tanımın `routes` bölümünde hangi mesajın hangi alana göre hangi route’a yönlendirileceğini belirtiyorsunuz. Örneğin, `event.type == 'vip'` mesajları `/orders/vip` endpoint'ine yönlenirken, `event.data.country == 'TR'` olanlar `/orders/tr` adresine gelir. Hiçbir kuralla eşleşmeyen mesajlar ise `default` olarak belirttiğiniz route’a gider.

Bu yapı sayesinde tek bir topic’ten yayınlanan ama içerikleri farklı olan mesajları ilgili mikroservise ya da mikroservis içerisindeki ilgili HTTP endpoint’e dağıtabilirsiniz. Böylece hem kodunuzu sadeleştirirsiniz hem de mesaj yönlendirme mantığını merkezi olarak yönetmiş olursunuz.

> *Gerçek dünyada bu yapı, örneğin kampanyaya özel siparişler, belirli ülkeye ait işlemler ya da özel kullanıcı segmentlerine göre işleme senaryolarında çok işinize yarar.*

Mesaj yapınızın `CloudEvent` formatında olması gerektiğini unutmayın. Bu filtreleme işlemi mesajın içeriğine doğrudan bakarak çalışır. `event.type` ve `event.source` CloudEvent zarfındaki alanlardır, gönderdiğiniz verinin kendi alanlarına ise `event.data` üzerinden ulaşılır.

### Örnek Kullanım (Subscription tanımı):

```yaml
apiVersion: dapr.io/v2alpha1
kind: Subscription
metadata:
  name: orders-subscription
spec:
  pubsubname: pubsub
  topic: orders
  routes:
    rules:
      - match: event.type == "vip"
        path: /orders/vip
      - match: event.data.country == "TR"
        path: /orders/tr
    default: /orders
scopes:
  - myapp
```

Bu yapı sayesinde tek bir topic’e gelen farklı tipteki mesajlar farklı HTTP endpoint’lerine yönlendirilir. .NET tarafında `[Topic]` attribute'u kullanıyorsanız ayrı bir dosyaya gerek kalmaz, kuralı doğrudan attribute'a yazabilirsiniz: `[Topic("pubsub", "orders", "event.type == \"vip\"", 1)]`

> *🧠 İpucu: Bu filtreleme* `CloudEvent` *mesaj formatı kullanıldığında geçerlidir. JSON'da* `event.type`*,* `event.source`*,* `event.data.country` *gibi alanlara göre kurallar yazabilirsiniz.*

## 📈 Telemetry & Monitoring: Mesajlar Nerede Takıldı, Nerede Ulaştı?

Modern mikroservis mimarilerinde en çok ihtiyaç duyulan şeylerden biri sistemin içini görebilmek, yani gözlemlenebilirlik (observability). Özellikle event-driven yapılarda “Mesaj gerçekten ulaştı mı?”, “Tüketici işleyebildi mi?”, “Kaç mesaj hata verdi?” gibi sorulara cevap alabilmek çok kritik. Neyse ki Dapr bu konuda bizi yalnız bırakmıyor.

### Application Insights ile İzleme (Azure)

Eğer uygulamanızı Azure üzerinde koşturuyorsanız ya da App Insights kullanıyorsanız, Dapr ile entegre edip önemli telemetry verilerini toplayabilirsiniz.

- Uygulamanızın pod’una `dapr.io/enable-api-logging: "true"` anotasyonunu eklerseniz Dapr, uygulamanızın sidecar’a yaptığı API çağrılarını loglamaya başlar.
- Dapr’ın topladığı izleme (tracing) verileri App Insights’a OpenTelemetry Collector üzerinden gönderilir.
- App Insights tarafında bunlar genellikle `requests` ve `dependencies` olarak ayrışır:
- **requests**: Uygulamanıza gelen istekler (örneğin sidecar’ın mesajı POST etmesi)
- **dependencies**: Uygulamanızın dış sistemlere yaptığı çağrılar (örneğin Dapr üzerinden bir başka servise ya da veri kaynağına erişim)
- .NET uygulamanızda ise `ILogger` kullanarak gelen mesajları loglayabilir, kendi özel log yapınızı bu telemetry’ye dahil edebilirsiniz:

```css
_logger.LogInformation("Sipariş alındı: {@order}", order);
```

Bu sayede App Insights üzerinden, Dapr’ın hangi mesajı hangi servise ne zaman ilettiğini, bu servisin onu işleyip işlemediğini, ne kadar sürede işlediğini ve hata oluşup oluşmadığını görsel grafiklerle takip edebilirsiniz.

### Prometheus + Grafana

- Eğer self-hosted bir ortamda çalışıyorsanız ya da Prometheus + Grafana ikilisiyle kendi izleme sisteminizi kurduysanız, Dapr yine sizinle.
- Her Dapr sidecar’ı, `http://localhost:<port>/metrics` endpoint’i üzerinden (varsayılan port 9090) Prometheus uyumlu metric verisi sunar.
- Bu metrikler arasında:
- `dapr_component_pubsub_ingress_count`
- `dapr_component_pubsub_ingress_latencies`
- `dapr_http_server_request_count` gibi veriler yer alır.
- Prometheus bu endpoint’i scrape eder, Grafana ise bu verileri okuyarak dashboard’lara dönüştürür. Böylece:
- Son 1 saatte kaç mesaj işlendi?
- En çok hata hangi serviste oldu?
- Ortalama mesaj işleme süresi nedir? gibi sorulara tek ekranda görsel cevaplar alırsınız.

> *🧱 Not: Sidecar’ların metrics endpoint’i varsayılan olarak açıktır. Bir uygulamada kapatmak isterseniz* `dapr.io/enable-metrics: "false"` *anotasyonunu kullanabilirsiniz.*

## ⚙️ Advanced Scenarios: QoS, Bulk İşlem ve Daha Fazlası

Bazı senaryolarda mesaj hacmi artar, mesaj başına işlem maliyeti düşsün istenir ya da mesajları işleme stratejisi değişir. İşte Dapr burada da güçlü.

### Bulk Subscribe

Dapr, mesajları uygulamanıza tek tek değil toplu halde verebilir. Uygulamanız da her mesajın sonucunu ayrı ayrı döner. Bu sayede performans artar.

```csharp
[Topic("pubsub", "orders")]
[BulkSubscribe("orders", 100, 1000)]
[HttpPost("/bulk-orders")]
public ActionResult<BulkSubscribeAppResponse> BulkProcess(
    [FromBody] BulkSubscribeMessage<BulkMessageModel<OrderMessage>> bulkMessage)
{
    var results = new List<BulkSubscribeAppResponseEntry>();
    foreach (var entry in bulkMessage.Entries)
    {
        var order = entry.Event.Data;
        // siparişi işle
        results.Add(new BulkSubscribeAppResponseEntry(entry.EntryId, BulkSubscribeAppResponseStatus.SUCCESS));
    }
    return new BulkSubscribeAppResponse(results);
}
```

> *🔧 Dikkat: Sidecar ile uygulama arasındaki toplu aktarım bütün bileşenlerde çalışır. Mesajların broker’dan da toplu okunması ise Kafka, Azure Service Bus ve Azure Event Hubs bileşenlerinde desteklenir.*

### QoS (Quality of Service): Teslim Garantisi

Dapr, bütün pub/sub bileşenlerinde at-least-once garantisi verir. Bunun iki sonucu vardır:

- Mesaj en az bir kez ulaşır, ama aynı mesaj birden fazla kez de gelebilir.
- Consumer servisiniz aynı mesajı ikinci kez aldığında sorun çıkarmamalıdır (idempotent olmalıdır).

> *Örneğin gelen* `OrderId` *daha önce işlendiyse mesajı atlayıp 200 dönmek çoğu senaryoda yeterlidir.*

## 🎬 Sonuç: Karmaşıklığın Yerine Sadelik

Mikroservis dünyasında mesajlaşma sistemleri çoğu zaman ilk başta küçük görünse de ölçek büyüdükçe yönetilmesi en zor yapılardan birine dönüşür. Kuyruk bağlantıları, yeniden denemeler, monitoring, loglama, routing… Derken işler çığırından çıkabilir.

Dapr işte tam bu noktada devreye girerek, karmaşıklığı kendi üzerine alır ve geliştiricinin odaklanması gereken tek şeyi geride bırakır: **iş mantığı**.

Sadece bir attribute ile bir servisi abone yapmak, birkaç satır YAML ile farklı bir broker’a geçmek ya da metrics endpoint’inden yüzlerce mesajın sağlığını takip etmek — tümü Dapr sayesinde günlük hayatın bir parçası haline gelir. Kodu sadeleştirir, operasyonu kolaylaştırır ve sistemin görünürlüğünü artırır.

Eğer Dapr ile bu yolculuğa yeni başladıysan, bu makalede anlattığımız yapılar seni sağlam bir temele oturtacaktır. Daha da önemlisi, artık event-driven mimarilerde sağlam, izlenebilir ve sürdürülebilir sistemler kurmaya hazırsın demektir.

> *Mikroservislerin arasında yalnızca mesajlar değil, güven de taşınmalı. Dapr, ikisini birden getiriyor.*

📚 Eğer bu yazı senin için faydalı olduysa, aynı seride yer alan şu iki yazıya da mutlaka göz atmanı öneririm:

- 🧭 [DAPR Nedir? Monolith’ten Microservice’e Geçişteki Rolü](../dapr-nedir-monolithten-microservicee-gecisteki-rolu/)
- 🧱 [DAPR Mimari İncelemeleri 1: Sidecar Yapısı](../dapr-mimari-incelemeleri-1-sidecar-yapisi/)

Seri boyunca Dapr’ın temellerinden başlayıp, mimarisine ve şimdi de Pub/Sub yapısına kadar derinleştik. Bir sonraki adımda dilersen birlikte state management, actor modeli ya da service invocation gibi başlıklara geçebiliriz.
