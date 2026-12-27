---
baslik: "Agentic UI: Yapay Zekâ ile Kullanıcı Arayüzlerinin Yönetimi"
tarih: 2026-12-27
ozet: "Mevcut yazılım mimarisini koruyarak yapay zekânın uygulama ekranları ve iş operasyonlarıyla etkileşim kurmasını nasıl sağlayabiliriz?"
konu: yapay-zeka
ceviri: agentic-ui-managing-user-interfaces-with-ai
---

Mevcut yazılım mimarisini koruyarak yapay zekânın uygulama ekranları ve iş operasyonlarıyla etkileşim kurmasını nasıl sağlayabiliriz?

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/1.webp)

Bir şirketin sipariş yönetimi uygulamasını düşünelim. Satış, stok, teslimat ve iade süreçlerine ayrı ekranlar üzerinden erişiliyor. Her kullanıcının görevi ve erişim yetkileri farklı.

Kullanıcılardan biri son 24 saat içinde iptal edilen siparişleri incelemek istiyor. Sipariş menüsünü buluyor, liste ekranına gidiyor ve iptal durumu ile iptal tarihi filtrelerini uyguluyor.

Yazılım geliştiricileri olarak bu işlemin gerçekleşmesi için gerekli API’leri, filtreleme mekanizmalarını, ekranları ve yetkilendirme kontrollerini zaten geliştirdik.

Peki kullanıcı bütün bunları yapmak yerine uygulamaya yalnızca şu cümleyi söyleseydi?

> *Bana son 24 saat içinde iptal edilen siparişleri getir.*

Uygulama ilgili ekranı açsaydı, filtreleri uygulayıp sonuçları gösterseydi ne değişirdi?

Bir süredir kendi projelerimde bu yaklaşım üzerine çalışıyorum. Mevcut uygulamalara entegre ettiğim yapay zekânın kullanıcı arayüzleriyle etkileşim kurmasını, ekranları yönetmesini ve uygulamanın sahip olduğu işlevleri kullanmasını sağlayan bir yapı geliştirmeye başladım.

Bu çalışmada özellikle ilgimi çeken konu, mevcut yazılım mimarisini büyük ölçüde koruyarak farklı bir kullanıcı deneyimi oluşturabilmek oldu.

Bu makalede Agentic UI yaklaşımını, arkasındaki yazılım mimarisini ve mevcut bir uygulamayı bu yapıya nasıl dönüştürebileceğimizi ele alacağım.

## Geleneksel kullanıcı arayüzlerinin sınırları

Bir uygulamayı ilk kez kullanmaya başladığımızda çoğu zaman uygulamanın çalışma biçimini öğrenmemiz gerekir.

Hangi işlemin hangi menü altında olduğunu, bir kaydın nasıl oluşturulduğunu, hangi filtrelerin kullanılabildiğini ve bir işlemi tamamlamak için hangi adımları izlememiz gerektiğini zamanla öğreniriz.

Özellikle kurumsal uygulamalarda bu öğrenme süreci, iş alanının karmaşıklığıyla birlikte uzayabilir. Aynı uygulamayı yıllardır kullanan biri için birkaç saniye süren bir işlem, yeni bir kullanıcı için dokümantasyon okumayı veya başka birinden yardım almayı gerektirebilir.

Bu durumun her zaman kötü arayüz tasarımından kaynaklandığını söyleyemeyiz. İyi tasarlanmış bir uygulama da karmaşık bir iş alanına hizmet ediyor olabilir.

Buradaki mesele, kullanıcının yapmak istediği işlemi uygulamanın sunduğu etkileşim yöntemlerine dönüştürmek zorunda olmasıdır.

Kullanıcı bir veriyi görüntülemek ister. Uygulama ise kendisinden bir menü seçmesini, filtre değeri belirlemesini ve sorgu gerçekleştirmesini bekler.

Büyük dil modellerinin (LLM) doğal dili yorumlayabilmesi, bu ilişkinin bir bölümünü değiştirme imkânı veriyor.

Kullanıcı yapmak istediği işlemi doğal dilde ifade edebilir. Yapay zekâ bu talebi yorumlayarak uygulamada karşılığı bulunan bir işlemi belirleyebilir.

Üstelik bunun için mevcut arayüzlerden vazgeçmemiz gerekmiyor.

Kullanıcı bir listeyi doğal dil aracılığıyla açtıktan sonra filtreleri manuel olarak değiştirebilir, kayıtları inceleyebilir veya başka bir ekrana geçebilir. Yapay zekâ da ihtiyaç duyulan noktalarda aynı uygulama üzerinde devreye girebilir.

## Uygulama içerisinde chatbot kullanmak yeterli mi?

Mevcut bir uygulamaya yapay zekâ entegre ederken ilk akla gelen çözümlerden biri chat paneli geliştirmektir.

Sipariş yönetimi yapan uygulamamızda böyle bir panel olduğunu düşünelim.

Kullanıcı son 24 saat içinde iptal edilen siparişleri görmek istediğinde asistan, backend üzerinden bir sorgu gerçekleştirip sonuçları sohbet içerisinde tablo olarak gösterebilir.

Bu yaklaşım çalışır. Fakat uygulamada zaten siparişleri listelemek için geliştirdiğimiz bir ekran varsa bir tasarım problemi ortaya çıkar.

Chat içerisindeki listenin sayfalama, sıralama, detay görüntüleme ve kayıt seçme gibi özellikleri de desteklemesini istersek mevcut uygulamamızdaki yetenekleri ikinci kez geliştirmeye başlayabiliriz.

Alternatif bir yaklaşım olarak yapay zekâya, mevcut sipariş liste ekranını açma ve filtrelerini güncelleme yeteneği kazandırabiliriz.

Bu durumda yapay zekânın bütün sipariş kayıtlarını kendi bağlamına almasına gerek kalmaz. Mevcut liste ekranı, her zamanki gibi ilgili API üzerinden verilerini yükler.

Kullanıcı sonuçları sohbet penceresinde oluşturulmuş ikinci bir arayüz yerine uygulamanın kendi ekranında görüntüler.

Bu etkileşim biçimini Agentic UI olarak ele alabiliriz.

## Agentic UI nedir?

Agentic UI, yapay zekâ ajanlarının bir uygulamanın kullanıcı arayüzüyle etkileşim kurabildiği ve tanımlanmış yetenekler üzerinden uygulama davranışlarını yönlendirebildiği bir yaklaşımdır.

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/2.webp)

Bir ajan, kullanıcının talebine bağlı olarak mevcut ekranlar arasında geçiş yapabilir, filtre uygulayabilir, form hazırlayabilir veya uygulamanın desteklediği iş operasyonlarını başlatabilir.

Chat paneli bu etkileşimin gerçekleştiği kanallardan biridir. Aynı işlem sesli komut, bir belge üzerinden yapılan talep veya uygulamanın başka bir etkileşim noktası üzerinden de başlatılabilir.

Üç farklı arayüz yaklaşımını aynı örnek üzerinden değerlendirelim.

| Yaklaşım | Kullanıcı deneyimi |
| --- | --- |
| Geleneksel UI | Kullanıcı sipariş ekranını açar, iptal durumu ve iptal tarihi filtrelerini uygular. |
| Conversational UI | Asistan, son 24 saatte iptal edilen siparişlerin nasıl görüntüleneceğini açıklar veya sonuçları sohbet içinde gösterir. |
| Agentic UI | Asistan mevcut sipariş ekranını açtırır ve aynı filtreleri uygulatır. |

Burada özellikle mevcut uygulama yeteneklerinin kullanılması üzerine yoğunlaşacağım.

Çünkü bir uygulamanın yapay zekâ ile yönetilebilir hale gelmesi, o uygulamanın tamamen yeniden geliştirilmesini gerektirmemeli.

Uzun zamandır kullandığımız routing, state management, validation, authorization ve business logic mekanizmaları bu mimarinin parçası olmaya devam edebilir.

## Agentic UI mimarisi nasıl çalışır?

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/3.webp)

Kullanıcıdan gelen doğal dil talebini uygulama üzerinde gerçekleştirilebilir bir işleme dönüştürmemiz gerekiyor.

Bu dönüşümü üç aşamada ele alabiliriz:

- Kullanıcı niyetinin yorumlanması.
- Niyete uygun uygulama aksiyonunun oluşturulması.
- Aksiyonun mevcut uygulama mekanizmalarıyla gerçekleştirilmesi.

Daha detaylı bir mimari çizdiğimizde aşağıdaki yapıyı elde ederiz.

```
                 Kullanıcı
                     |
                     v
              Doğal dil talebi
                     |
                     v
              Frontend / Chat
                     |
                     v
          Agent Orchestration Layer
                     |
                     v
              Tool Selection
                     |
                     v
              Structured Action
                     |
                     v
           UI Action Dispatcher
                     |
                     v
               Action Handler
                     |
                     v
           Mevcut uygulama ekranı
                     |
                     v
                Mevcut API
```

Kullanıcıdan gelen talep AI katmanına iletilir. Ajan, kullanıcının ne yapmak istediğini yorumlar ve kullanımına sunulan araçlardan uygun olanı seçer.

Seçilen araç, uygulama üzerinde gerçekleştirilebilecek bir aksiyon oluşturur.

Frontend bu aksiyonu karşılar, doğrular ve ilgili işlemi gerçekleştirir.

Bu akış içerisinde LLM’in React component’lerini, HTML elementlerini, veritabanı tablolarını veya uygulamanın dahili state management implementasyonunu bilmesi gerekmez.

Bilmesi gereken şey, uygulamanın hangi yeteneklere sahip olduğu ve bu yeteneklerin hangi parametrelerle kullanılabileceğidir.

## Mimarinin teknoloji bağımsızlığı

Agentic UI belirli bir backend programlama dili, frontend kütüphanesi veya AI framework’ü ile sınırlı değildir.

Backend tarafında .NET, Python, Java, Go veya Node.js kullanılabilir. AI katmanı Semantic Kernel, LangGraph, Microsoft Agent Framework, OpenAI Agents SDK ya da doğrudan LLM function calling mekanizmasıyla geliştirilebilir.

Frontend tarafında da benzer şekilde React, Angular, Vue veya farklı kullanıcı arayüzü teknolojileri tercih edilebilir.

Her teknoloji ekosisteminde değişmeden kalmasını istediğimiz mimari bileşenler bulunur.

| Bileşen | Sorumluluk |
| --- | --- |
| Agent Orchestration | Kullanıcı niyetini yorumlamak ve uygun araçları seçmek. |
| Capability Registry | Uygulamanın desteklediği yetenekleri tanımlamak. |
| Action Contract | Ajan ile uygulama arasındaki aksiyon sözleşmesini oluşturmak. |
| Action Dispatcher | Aksiyonları karşılamak ve ilgili implementasyona yönlendirmek. |
| Action Handler | Uygulamanın ilgili işlevini gerçekleştirmek. |
| Application Context | Mevcut uygulama durumunu ajana bildirmek. |
| Execution Feedback | Aksiyonun sonucunu ajana ve kullanıcıya bildirmek. |

Bu bileşenlerin tamamının başlangıçta ayrı servisler veya kütüphaneler olarak geliştirilmesi gerekmez. Küçük bir uygulamada birkaç sınıf ve fonksiyon yeterli olabilir.

Mimari büyüdükçe sorumlulukların ayrılması ve ortak sözleşmeler üzerinden iletişim kurulması daha önemli hale gelir.

Bana göre bu yapının merkezinde AI framework’ü yerine ajan ile uygulama arasındaki sözleşme bulunmalı.

Böylece gelecekte kullanılan LLM’i, agent framework’ünü veya frontend teknolojisini değiştirdiğimizde uygulamanın bütün yeteneklerini yeniden tanımlamak zorunda kalmayız.

## Uygulama yeteneklerinin yapay zekâya tanımlanması

Bir sipariş yönetimi ekranını ele alalım.

Bu ekranın desteklediği işlemler arasında listeleme, filtreleme, detay görüntüleme ve güncelleme bulunabilir.

Normal şartlarda bu yetenekler kullanıcıya menüler, butonlar, formlar ve diğer arayüz bileşenleri üzerinden sunulur.

Aynı yeteneklerden bir bölümünü yapay zekâya yapılandırılmış araçlar (tools) olarak sunabiliriz.

Örneğin sipariş liste ekranını açmak için aşağıdaki araç tanımlanabilir.

```
{
  "name": "open_order_list",
  "description": "Open the order list with optional filters.",
  "parameters": {
    "type": "object",
    "properties": {
      "status": {
        "type": "string",
        "enum": ["pending", "confirmed", "shipped", "delivered", "cancelled"]
      },
      "cancelledWithinHours": {
        "type": "integer",
        "minimum": 1,
        "maximum": 168,
        "description": "Filter by cancellation time, not order creation time."
      },
      "orderCode": {
        "type": "string"
      }
    },
    "additionalProperties": false
  }
}
```

LLM artık sipariş liste ekranını açmak için kullanılabilecek bir araç olduğunu ve bu aracın hangi filtreleri kabul ettiğini biliyor.

Kullanıcı “Son 24 saat içinde iptal edilen siparişleri getir” dediğinde modelin üretebileceği tool çağrısı şu şekilde olur:

```
{
  "name": "open_order_list",
  "arguments": {
    "status": "cancelled",
    "cancelledWithinHours": 24
  }
}
```

Burada LLM’e frontend kaynak kodunu göndermedik. Uygulamanın routing yapısını açıklamadık veya nasıl JavaScript çalıştırması gerektiğini öğretmedik.

Yalnızca kullanabileceği bir yetenek tanımladık. Bu örnekte iptal zamanı ile siparişin oluşturulma zamanı farklı alanlardır. Son 24 saat filtresi, sorgu anındaki saatten geriye doğru hesaplanır; tarih aralığını ve saat dilimini uygulamanın mevcut API ve filtre kuralları belirler. Enum değerleri ve 168 saat üst sınırı örnek sözleşmeye aittir.

Bu yaklaşımı diğer ekranlara da uygulayabiliriz.

```
open_order_list
open_order_detail
update_order_filters
prepare_order_discount
```

Uygulama büyüdükçe her ekran için ayrı tool tanımlamak, tool sayısı ve bakım maliyeti açısından değerlendirilmesi gereken bir tasarım kararına dönüşür.

Bazı yetenekler ekran bazlı, bazıları ise ortak bir sözleşme üzerinden tanımlanabilir. Tool seçiminin doğruluğu, parametrelerin doğrulanabilirliği ve yetkilendirme ihtiyaçları burada belirleyici olmalı.

## Query, Command ve UI Tools

Agentic UI geliştirirken araçların sorumluluklarını birbirinden ayırmayı faydalı buluyorum.

Özellikle CQRS yaklaşımına sahip uygulamalarda zaten Query ve Command ayrımı bulunabilir. Bu ayrımın yanına kullanıcı arayüzüyle etkileşim kuran üçüncü bir kategori ekleyebiliriz.

## Query Tools

Veri sorgulama ve analiz işlemlerinde kullanılır.

Örneğin:

- Kaç tane bekleyen sipariş var?
- Bir siparişin durumu nedir?
- Son 24 saatte kaç iptal edilmiş sipariş var?

Bu işlemler backend servisleri üzerinden gerçekleştirilir ve sonuç modele veya kullanıcıya sunulur.

## UI Tools

Uygulamanın kullanıcı arayüzünü yönlendiren işlemlerdir.

Örneğin:

- Sipariş liste ekranını açmak.
- İptal filtresini uygulamak.
- Bir siparişin detay ekranına gitmek.
- Form alanlarını doldurmak.

UI tool’larının bir iş operasyonunu tamamlaması veya veritabanındaki kayıtları değiştirmesi gerekmez.

## Command Tools

Uygulamanın iş kuralları çerçevesinde sistem durumunu değiştiren işlemlerdir.

Bir sipariş oluşturmak, indirim uygulamak veya siparişi iptal etmek bu gruba girer.

Bu araçlar mevcut backend servislerini ve authorization mekanizmalarını kullanmalıdır.

Aynı kullanıcı talebi birden fazla araç kategorisinin birlikte çalışmasını gerektirebilir.

> *ORD-1042 numaralı siparişin detayını aç.*

Ajan önce sipariş kodunu doğrulayıp yetkili bir sorguyla kaydı bulabilir, ardından UI Tool ile detay ekranını açtırabilir. Birden fazla kayıt eşleşirse kullanıcıdan seçim istenir.

Kullanıcı yalnızca iptal edilen siparişleri görmek istiyorsa bütün kayıtları LLM üzerinden geçirmek yerine doğrudan UI Tool kullanmak yeterli olabilir.

Bu ayrım, AI katmanının mevcut uygulama sorumluluklarını gereksiz yere üstlenmesini önler.

## Backend tarafında aksiyonların oluşturulması

Bu bölümdeki TypeScript benzeri örnekler, mimari sözleşmeyi açıklamak için sadeleştirilmiştir. Framework entegrasyonu, tool registration, doğrulama ve hata yönetimi çalışan referans projede tamamlanmalıdır.

Backend’deki AI katmanının görevi, tanımlanan araçları LLM’in kullanımına sunmak ve tool çağrılarını yönetmektir.

Örneğimizde LLM, open_order_list aracını seçtikten sonra ilgili fonksiyon çalıştırılır.

Bu fonksiyonun kavramsal implementasyonu herhangi bir programlama dilinde aşağıdakine benzer olabilir.

```
function openOrderList(filters) {
    return {
        type: "orders.list.open",
        payload: filters
    };
}
```

Gerçek bir implementasyonda parametreler, kullanıcının mevcut yetkileri ve izin verilen aksiyonlar doğrulanmalıdır.

Fonksiyon çalıştırıldığında henüz frontend üzerinde bir değişiklik gerçekleşmedi.

Sadece frontend tarafından işlenebilecek bir UI aksiyonu oluşturduk. Aksiyon kimliğini ve sözleşme versiyonunu orchestrator ekleyebilir; bunların LLM tarafından üretilmesi gerekmez.

Kullandığımız AI framework’üne göre bu aksiyonu bir execution context içerisinde toplayabilir, agent event’i olarak yayınlayabilir veya doğrudan yapılandırılmış bir cevap olarak iletebiliriz.

Buradaki önemli nokta, üretilen aksiyonların metinsel AI cevabından ayrılmasıdır.

AI’ın kullanıcıya yazdığı cevabı parse edip içerisinde geçen ifadelerden bir frontend işlemi çıkarmaya çalışmak yerine açık bir aksiyon sözleşmesi kullanmalıyız.

Aksi halde modelin cevap biçimindeki küçük bir değişiklik bile uygulama davranışını bozabilir.

## Backend ve frontend arasında ortak bir sözleşme

Backend tarafından oluşturulan aksiyonun frontend tarafından doğru şekilde anlaşılması gerekir.

Bunun için bir UI Action Contract tanımlayabiliriz.

```
{
  "id": "action-001",
  "version": 1,
  "type": "orders.list.open",
  "payload": {
    "status": "cancelled",
    "cancelledWithinHours": 24
  }
}
```

Bu sözleşme birkaç soruya cevap verir:

- Hangi aksiyon gerçekleştirilecek?
- İşlem hangi parametrelerle çalıştırılacak?
- Sözleşmenin hangi versiyonu kullanılıyor?
- Aksiyonun sonucu hangi işlemle ilişkilendirilecek?

Örneğin ilk implementasyonumuzda mevcut chat endpoint’imiz aşağıdaki cevabı dönebilir.

```
{
  "message": "Son 24 saat içinde iptal edilen siparişlerin listesini açıyorum.",
  "actions": [
    {
      "id": "action-001",
      "version": 1,
      "type": "orders.list.open",
      "payload": {
        "status": "cancelled",
        "cancelledWithinHours": 24
      }
    }
  ]
}
```

Frontend metinsel mesajı chat alanında gösterir. Actions koleksiyonunu ise ilgili execution mekanizmasına iletir.

Bu yapıda normal bir HTTP request-response iletişimi kullanabiliriz.

Backend’in gönderdiği aksiyon, anlamsal olarak bir UI command’dir. Frontend’e belirli bir işlemin gerçekleştirilmesini söyler.

Frontend’in işlem tamamlandıktan sonra gönderdiği sonuç ise bir event olarak ele alınabilir.

Gelişmiş senaryolarda aksiyonları AI cevabının tamamlanmasını beklemeden event tabanlı bir iletişim üzerinden iletmek de mümkün.

Burada iki farklı sorumluluğu ayırmak gerekiyor:

HTTPS, SSE ve WebSocket gibi teknolojiler iletişimin nasıl gerçekleşeceğini belirler.

UI Action Contract ise iletilen mesajın uygulama açısından ne anlam taşıdığını tanımlar.

İletişim yöntemini değiştirdiğimizde frontend aksiyonlarını yeniden implement etmek zorunda kalmamak, sistemin ileride genişletilebilmesini kolaylaştırır.

## Frontend tarafında Action Dispatcher Pattern

Backend tarafından oluşturulan aksiyon frontend’e ulaştığında bu işlemi gerçekleştirecek bir mekanizmaya ihtiyaç duyarız.

Burada Action Dispatcher adını verdiğim yapıyı kullanabiliriz.

Backend geliştiren kişilerin aşina olduğu Mediator veya Command Dispatcher yaklaşımlarına benzer bir sorumluluk üstlenir.

Üç temel bileşen bulunmaktadır:

- Action Registry: Uygulamanın desteklediği aksiyonları ve bunların handler’larını tanımlar.
- Action Dispatcher: Gelen aksiyonu doğrulayıp ilgili handler’a yönlendirir.
- Action Handler: Gerçek frontend işlemini gerçekleştirir.

```
UI Action
                    |
             Action Dispatcher
                    |
              Action Registry
                    |
      +-------------+-------------+
      |             |             |
 Order Handler User Handler Product Handler
      |
 Router / Filter State
      |
 Order List Screen
```

Örnek TypeScript sözleşmemiz şu şekilde olabilir.

```
interface UiAction {
    id: string;
    version: number;
    type: string;
    payload: unknown;
    expectedContextVersion?: number;
}
```

Frontend tarafından desteklenen aksiyonları bir registry içerisinde tanımlayabiliriz.

```
const registry = new Map([
    ["orders.list.open", openOrderListHandler],
    ["orders.detail.open", openOrderDetailHandler],
    ["orders.filters.update", updateOrderFiltersHandler]
]);
```

Dispatcher gelen aksiyonun karşılığını bulur.

```
async function dispatch(action: UiAction) {
    const handler = registry.get(action.type);
    if (!handler) {
        throw new Error("Unsupported action");
    }

    validateAction(action);
    validateContext(action);

    return await handler(action.payload);
}
```

TypeScript tipleri tek başına dışarıdan gelen JSON verisini doğrulamadığı için validateAction fonksiyonunun gerçek bir runtime validation mekanizması içermesi gerekir.

Aksiyonun tipi, sözleşme versiyonu ve parametre şeması kontrol edilmelidir. validateContext, beklenen UI bağlamı versiyonu verilmişse mevcut versiyonla eşleşmesini kontrol eder. Kullanıcının ilgili ekrana erişememesi durumunda handler çalıştırılmamalıdır.

Sipariş liste ekranını açan handler ise mevcut routing mekanizmasını kullanabilir.

```
async function openOrderListHandler(filters) {
    const params = new URLSearchParams();

    if (filters.status !== undefined) {
        params.set("status", filters.status);
    }
    if (filters.cancelledWithinHours !== undefined) {
        params.set(
            "cancelledWithinHours",
            String(filters.cancelledWithinHours)
        );
    }
    if (filters.orderCode !== undefined) {
        params.set("orderCode", filters.orderCode);
    }

    await navigateTo(`/orders?${params.toString()}`);
}
```

Bu örnekte filtrelerin URL üzerinden yönetildiğini ve handler çağrılmadan önce doğrulandığını varsaydım. Mevcut uygulama farklı bir state management yaklaşımı kullanıyorsa handler ilgili mekanizmayı çağırabilir.

Ekran açıldıktan sonra mevcut liste component’i filtreyi okuyarak kendi API’si üzerinden verilerini yükler.

Chat component’in sipariş liste ekranının nasıl çalıştığını bilmesi gerekmez.

```
const response = await aiService.chat(message);
showMessage(response.message);
for (const action of response.actions) {
    await dispatcher.dispatch(action);
}
```

Yarın uygulamaya yeni bir ekran eklendiğinde chat component’e yeni koşullar yazmak yerine ilgili aksiyonu ve handler’ı tanımlayabiliriz.

Dispatcher ise genel yapısını korur.

## Application Context: Yapay zekâ kullanıcının nerede olduğunu bilmeli

İlk senaryomuzda kullanıcı hangi ekranı görmek istediğini açıkça ifade etmişti.

Şimdi son 24 saat içinde iptal edilmiş siparişlerin listelendiğini varsayalım.

Kullanıcı şöyle bir talepte bulunuyor:

> *Bunlardan sadece bugün oluşturulanları göster.*

Bu cümlede hangi uygulama ekranından veya entity’den bahsedildiği açıkça belirtilmiyor.

Kullanıcı mevcut ekranı görerek konuşuyor. AI ise bulunduğu bağlamı bilmediği sürece talebi doğru yorumlayamayabilir.

Frontend, AI katmanına mevcut uygulama durumunu bildirebilir.

```
{
  "message": "Bunlardan sadece bugün oluşturulanları göster.",
  "context": {
    "screenId": "orders.list",
    "filters": {
      "status": "cancelled",
      "cancelledWithinHours": 24
    },
    "selectedEntity": null,
    "version": 12
  }
}
```

AI bu bilgiyi kullanarak mevcut filtreleri koruyan yeni bir aksiyon oluşturabilir.

```
{
  "id": "action-002",
  "version": 1,
  "type": "orders.filters.update",
  "expectedContextVersion": 12,
  "payload": {
    "createdOn": "today"
  }
}
```

Burada orders.filters.update aksiyonunun mevcut filtreleri birleştirerek güncellediğini varsayıyoruz. Böylece iptal durumu ve son 24 saat filtresi korunur; bunlara bugün oluşturulmuş olma koşulu eklenir. createdOn, uygulamanın belirlediği iş saat dilimine göre yorumlanır. Bu aksiyonun da ayrı bir tool şeması, runtime doğrulaması ve frontend handler’ı olmalıdır.

Context yalnızca ekran bilgisiyle sınırlı olmak zorunda değil. Seçili kayıt, açık sekme, modal durumu veya form üzerindeki kaydedilmemiş değişiklikler de gerektiğinde bu yapıya eklenebilir.

Ancak frontend’in bütün state’ini veya DOM içeriğini LLM’e göndermek doğru bir varsayılan yaklaşım olmaz.

İşlemin anlaşılması için gerekli minimum veriyi paylaşmak, hassas bilgilerin korunması ve context boyutunun yönetilmesi açısından daha sağlıklı.

Bir diğer konu ise context’in güncelliği.

Kullanıcı AI işlemi devam ederken başka bir ekrana geçebilir. Bu sırada oluşturulan bir aksiyon artık eski ekran bağlamına göre çalışıyor olabilir.

Context versiyonları sayesinde frontend, aksiyonun hangi uygulama durumu için üretildiğini kontrol edebilir ve gerektiğinde eski aksiyonu reddedebilir.

## Aksiyonların gerçekleştirilmesi ve sonuçların doğrulanması

Backend bir aksiyon oluşturduğunda uygulama üzerindeki işlem henüz tamamlanmış sayılmaz.

Örneğin sipariş liste ekranına yönlendirme başarılı olabilir ancak liste verilerini yükleyen API hata dönebilir.

Kullanıcı ilgili ekrana erişemeyebilir veya uygulamanın durumu işlem sırasında değişebilir.

Bu nedenle aksiyonun oluşturulmasıyla başarılı şekilde gerçekleştirilmesi iki farklı aşamadır.

Frontend aşağıdakine benzer bir execution result üretebilir.

```
{
  "actionId": "action-001",
  "status": "succeeded",
  "result": {
    "screenId": "orders.list",
    "filters": {
      "status": "cancelled",
      "cancelledWithinHours": 24
    },
    "dataLoaded": true
  }
}
```

Bu sonuç ancak ilgili ekranın açıldığı, filtrelerin uygulandığı ve veri yükleme işleminin başarıyla tamamlandığı doğrulandıktan sonra oluşturulmalıdır.

Başarısız bir aksiyon ise kontrollü bir hata sonucu döndürebilir.

```
{
  "actionId": "action-001",
  "status": "failed",
  "error": {
    "code": "FORBIDDEN_SCREEN"
  }
}
```

İlk aşamada bu sonuçları frontend içerisinde yönetebiliriz.

Ajanın gerçekleştirdiği işleme göre yeni kararlar vermesi gerekiyorsa execution result bilgisini backend’e geri gönderebiliriz.

Böylece daha karmaşık bir işlem akışı oluşturabiliriz.

```
Agent -> Frontend: Sipariş detayını aç.
Frontend -> Agent: Ekran hazır.
Agent -> Frontend: İndirim düzenleme alanını aç.
Frontend -> Agent: İndirim alanı hazır.
Agent -> Frontend: Formda 200 TL ek indirimi hazırla.
Frontend -> Agent: Form hazır.
```

Bu iki yönlü iletişim sayesinde ajan, frontend’in gerçek durumuna göre bir sonraki adımı belirleyebilir.

Özellikle birbirine bağımlı aksiyonlarda işlem sırası, timeout, iptal ve tekrar eden aksiyonların yönetilmesi gerekir.

Bir detay ekranı henüz yüklenmeden o ekrandaki form alanlarını doldurmaya çalışmak gibi durumlar, uygulama tarafından kontrollü şekilde ele alınmalıdır.

## Yapay zekâ yalnızca ekranları mı yönetmeli?

Şu ana kadar listeleme, filtreleme ve ekran navigasyonu üzerinde durduk.

Peki kullanıcı bir siparişe indirim eklemek istediğinde ne olacak?

Bu soru, Agentic UI mimarisinin iş operasyonlarına kadar genişletilip genişletilmeyeceğiyle ilgili.

Sipariş yönetimi uygulamasında aynı kayıt üzerinde üç farklı kullanıcı talebini ele alalım.

> *ORD-1042 numaralı siparişe indirim ekleyeceğim.*

> *ORD-1042 numaralı siparişe 200 TL ek indirim uygulamak için formu hazırla.*

> *ORD-1042 numaralı siparişe 200 TL ek indirim uygula.*

Bu talepler birbirine oldukça yakın görünse de aynı işlemi ifade etmiyor.

İlk talepte kullanıcı siparişin indirim düzenleme ekranına yönlendirilebilir.

İkinci talepte mevcut form açılıp 200 TL ek indirim tutarı doldurulabilir. Kullanıcı hazırlanan değişiklikleri inceleyip mevcut kaydetme mekanizmasını kullanır.

Üçüncü talep ise sistem durumunu değiştiren gerçek bir iş operasyonu içeriyor.

Bu farkları mimari olarak üç otonomi seviyesinde değerlendirebiliriz.

| Seviye | Davranış |
| --- | --- |
| Navigation | AI ilgili ekranı açar. |
| Assisted Execution | AI formu hazırlar, işlemi kullanıcı tamamlar. |
| Human-Approved Execution | AI işlemi hazırlar, kullanıcı onayından sonra backend operasyonu gerçekleştirilir. |

Hangi seviyelerin kullanılacağına uygulamanın risk profiline ve iş süreçlerine göre karar verilmelidir.

Her operasyonun aynı otonomi seviyesine sahip olması gerekmez.

Bir filtre uygulamak ile bir siparişin ödenecek tutarını değiştirmek aynı risk seviyesinde değildir.

Gerçek indirim işlemini gerçekleştirmek için AI’ın frontend üzerinde kaydet butonuna programatik olarak basmasını tercih etmem.

Mevcut backend command mekanizmasının kullanılması daha kontrollü bir yaklaşım sunar.

Frontend işlemi hazırlamak, değişiklikleri kullanıcıya göstermek ve onay almak için kullanılabilir. İş kuralları ve authorization kontrolleri backend’de uygulanmaya devam eder.

## Human-in-the-Loop ve güvenlik sınırları

Bir AI ajanına yeni araçlar tanımladığımızda, o ajanın gerçekleştirebileceği işlemlerin kapsamını da genişletmiş oluyoruz.

Özellikle kurumsal uygulamalarda bu kapsamın kontrol edilmesi gerekir.

Bir siparişe indirim ekleme örneğinde backend, işlemi doğrudan gerçekleştirmek yerine bekleyen bir command oluşturabilir.

```
{
  "id": "command-001",
  "status": "pending_approval",
  "type": "orders.discount.apply",
  "payload": {
    "orderId": "order-001",
    "amountMinor": 20000,
    "currency": "TRY"
  }
}
```

Bu örnekte order-001, ORD-1042 siparişinin dahili kimliğidir. amountMinor en küçük para birimini ifade eder: 20.000 kuruş, 200 TL’dir. Frontend kullanıcıya sipariş kodunu, 200 TL ek indirimi ve backend tarafından hesaplanan yeni toplam tutarı gösterir.

Kullanıcı açıkça onay verdiğinde backend’deki bekleyen işlem üzerinden command çalıştırılır.

```
POST /api/agent/commands/command-001/confirm
```

Burada onay mekanizmasının yalnızca frontend’deki bir butondan ibaret olmaması gerekir.

Backend, bekleyen command’ı kullanıcıya, oturuma, işlem parametrelerine ve belirli bir geçerlilik süresine bağlamalıdır.

Onay sonrasında kullanıcının yetkileri, siparişin güncel durumu, uygulanabilecek indirim sınırları, para birimi ve toplam tutar yeniden doğrulanmalıdır. Onaylanan değişiklik artık geçerli değilse işlem durdurulmalı ve kullanıcıya güncel bilgilerle yeniden onay sunulmalıdır. Aynı onayın tekrar kullanılması engellenmeli, eş zamanlı veya tekrar eden istekler güvenli şekilde yönetilmelidir.

LLM tarafından oluşturulan bir mesaj, kullanıcı onayı olarak kabul edilmemelidir.

Bu mimaride AI’ın önerdiği aksiyonlara da diğer dış girdiler gibi yaklaşmalıyız.

Geçersiz parametreler, yetkisiz işlemler veya prompt injection yoluyla tetiklenmeye çalışılan operasyonlar uygulamanın normal güvenlik sınırlarını aşamamalı.

Frontend tarafındaki yetki kontrolleri kullanıcı deneyimi açısından faydalıdır. Gerçek authorization kararları ise backend tarafından verilmelidir.

## Olasılıksal kararlar, kontrollü uygulama davranışları

Agentic UI geliştirirken karşılaştığımız temel mühendislik problemlerinden biri, LLM’lerin olasılıksal davranışları ile kurumsal uygulamalardan beklediğimiz güvenilirliği bir araya getirmektir.

Aynı kullanıcı talebi farklı zamanlarda farklı tool çağrılarına dönüşebilir. Model, bir talebi yanlış yorumlayabilir veya geçersiz parametreler üretebilir.

Bunun karşısında uygulamanın davranışlarını tamamen modelin kontrolüne bırakmak istemeyiz.

Bu nedenle modelin karar alanını tanımlanmış yeteneklerle sınırlandırıyoruz.

AI, kullanıcının talebini yorumlayarak bir aksiyon seçiyor. Aksiyonun implementasyonu ise bizim kontrolümüzde bulunan kod aracılığıyla gerçekleşiyor.

Örneğin orders.list.open aksiyonunun hangi route’u açacağı, hangi filtreleri kabul edeceği ve hangi güvenlik kontrollerinden geçeceği frontend uygulaması tarafından belirleniyor.

Modelin bu implementasyonu çalışma anında değiştirmesine izin vermiyoruz.

Bu yaklaşım modelin yanlış karar vermesini tamamen engellemez. Ancak yanlış bir kararın uygulama üzerinde kontrolsüz sonuçlar üretme ihtimalini azaltır.

AI kararlarının değerlendirilmesi ile uygulama davranışlarının doğrulanması da farklı test ihtiyaçları oluşturur.

Bir dispatcher’ın geçersiz aksiyonu reddettiğini klasik unit testlerle doğrulayabiliriz.

Modelin “Bunlardan sadece bugün oluşturulanları göster” talebinden doğru filtreleme aksiyonunu üretip üretmediğini ise değerlendirme veri setleri ve agent evaluation testleriyle incelememiz gerekir.

Production ortamında ayrıca aksiyonların gerçekleşme oranı, kullanıcı düzeltmeleri, hatalar, işlem süreleri ve token tüketimi gibi değerleri gözlemleyebiliriz.

AI’ın bir işlemi seçmiş olması ile uygulamanın o işlemi başarıyla gerçekleştirmiş olması ayrı ayrı ölçülmelidir.

## AG-UI, MCP ve WebMCP

Bu mimariyi araştırırken karşımıza birbiriyle ilişkili fakat farklı ihtiyaçları karşılayan protokoller çıkıyor.

![](../gorsel/agentic-ui-yapay-zeka-ile-kullanici-arayuzlerinin-yonetimi/4.webp)

Agentic UI kavramını doğrudan bu protokollerden herhangi biriyle eş anlamlı kullanmak doğru olmaz.

## MCP: Model Context Protocol

MCP, AI uygulamalarının harici araçlara, veri kaynaklarına ve sistemlere erişmesi için kullanılan bir protokoldür.

Örneğin ajanımızın müşteri bilgilerini sorgulaması, organizasyon verilerine erişmesi veya farklı bir servisin desteklediği bir aracı kullanması gerekiyorsa MCP değerlendirilebilir.

Mevcut backend tool’larımızla da benzer bir entegrasyon oluşturabiliriz. MCP’nin katkısı, bu etkileşimi ortak bir protokol üzerinden gerçekleştirmesidir.

## AG-UI: Agent–User Interaction Protocol

Agentic UI mimarimizde AI ajanı ile frontend arasında bir iletişim sözleşmesine ihtiyacımız vardı.

AG-UI bu ihtiyaca odaklanan event tabanlı bir protokoldür.

Agent çalışma durumu, tool çağrıları, streaming cevaplar ve state synchronization gibi konular için ortak bir iletişim modeli sunar.

Kendi geliştirdiğimiz UI Action Contract, basit kullanım senaryolarında yeterli olabilir.

Agent ve frontend arasındaki etkileşim karmaşıklaştığında, gerçekleştirilen işlemlerin iki yönlü takip edilmesi veya farklı AI altyapılarıyla ortak iletişim kurulması gerektiğinde AG-UI daha anlamlı bir seçenek haline gelebilir.

## WebMCP: Web Model Context Protocol

WebMCP, web uygulamalarının tarayıcı ortamında çalışan AI ajanlarına kendi işlevlerini yapılandırılmış araçlar olarak sunmasına yönelik gelişmekte olan bir web standardı önerisidir.

Örneğin uygulamamız sipariş listeleme, form hazırlama veya ekran navigasyonu işlemlerini WebMCP üzerinden uygun tarayıcı ajanlarına tanıtabilir.

Buradaki ihtiyaç, uygulamanın kendi AI asistanından farklı olabilir.

Kendi uygulamamızdaki chat paneli backend AI katmanımızla doğrudan iletişim kuruyorsa WebMCP kullanmak zorunda değiliz.

Gelecekte tarayıcı tabanlı ajanların uygulamamızın desteklenen yeteneklerini kullanabilmesini istediğimizde aynı aksiyon handler’larını bir WebMCP adaptörü üzerinden sunabiliriz.

```
              Uygulama içi AI Agent
                 |           |
                MCP       AG-UI / HTTP
                 |           |
          Backend Tools   Frontend
                             |
                      Action Registry
                             |
                      Action Handlers
                             |
                        WebMCP Adapter
                             |
                       Browser Agent
```

Bu protokollerin mimaride farklı görevleri var.

Özellikle yeni gelişen standartlara doğrudan bağımlı bir uygulama implementasyonu oluşturmak yerine uygulama yeteneklerini bağımsız tanımlamayı tercih ederim.

Böylece ihtiyaç duyulan protokol daha sonra bir adaptör üzerinden kullanılabilir.

## Mevcut uygulamalar Agentic UI mimarisine nasıl dönüştürülebilir?

Bir uygulamayı bu mimariye taşırken bütün ekranları ve iş operasyonlarını aynı anda AI kullanımına açmak zorunda değiliz.

Benim önerim, mevcut uygulamayı koruyarak küçük bir kullanım senaryosuyla başlamaktır.

**İlk adım: Uygulama yeteneklerini belirlemek.**

Mevcut ekranları ve desteklenen işlemleri inceleyin. Hangilerinin programatik olarak yönetilebildiğini, hangi filtrelerin bulunduğunu ve işlemlerin hangi yetkileri gerektirdiğini belirleyin.

**İkinci adım: Bir pilot senaryo seçmek.**

Bir liste ekranının doğal dil aracılığıyla açılması ve filtrelenmesi iyi bir başlangıç olabilir. Bu senaryo backend verisini değiştirmeden mimarinin temel bileşenlerini doğrulamanızı sağlar.

**Üçüncü adım: Tool tanımlarını oluşturmak.**

AI katmanına ilgili ekranın hangi parametrelerle kullanılabileceğini tanıtın. Mevcut bir AI framework’ünüz bulunuyorsa onun tool calling mekanizmasını değerlendirin.

**Dördüncü adım: UI Action Contract tasarlamak.**

Backend ile frontend arasında paylaşılacak aksiyon tiplerini, parametre şemalarını, versiyon bilgisini ve execution result sözleşmesini oluşturun.

**Beşinci adım: Frontend dispatcher geliştirmek.**

Gelen aksiyonları doğrulayan ve uygulamanın mevcut mekanizmalarına yönlendiren ortak bir execution noktası oluşturun.

**Altıncı adım: Application Context eklemek.**

AI’ın kullanıcının mevcut ekranını, filtrelerini ve gerekli durum bilgilerini anlayabilmesini sağlayın.

**Yedinci adım: Execution feedback oluşturmak.**

Bir aksiyonun doğru şekilde gerçekleştirilip gerçekleştirilmediğini takip edin. Gerekli durumlarda sonucu agent katmanına geri bildirin.

**Sekizinci adım: Kontrollü iş operasyonları eklemek.**

Form hazırlama, kullanıcı onayı ve backend command execution gibi yetenekleri, güvenlik sınırlarıyla birlikte geliştirin.

Sonrasında farklı uygulamalarda aynı yaklaşımın tekrarlandığını görüyorsanız registry, dispatcher, action contract ve context management gibi bileşenleri ortak bir framework altında toplayabilirsiniz.

Uygulamaya özel yetenekler ise ilgili modüllerin sorumluluğunda kalır.

Bu sayede yeni bir uygulamaya Agentic UI özellikleri kazandırmak için bütün altyapıyı yeniden geliştirmeniz gerekmez.

## Agentic UI’ın gelişim alanları

Mevcut ekranların yapay zekâ tarafından kullanılabilmesi, daha kapsamlı uygulama özelliklerinin geliştirilmesi için bir başlangıç oluşturabilir.

Örneğin bugün backend tarafında ve frontend tarafında aynı yetenekleri ayrı ayrı tanımlıyor olabiliriz.

İleride ortak capability sözleşmelerinden tool şemalarının üretilmesi veya mevcut uygulama yeteneklerinin dinamik olarak keşfedilmesiyle entegrasyon maliyetini azaltabiliriz.

Bir başka gelişim alanı Generative UI yaklaşımıdır.

Kullanıcı mevcut rapor ekranlarından birini açmak yerine verilerin farklı bir grafikle karşılaştırılmasını isteyebilir. AI, doğrulanmış verilere dayanarak uygulamanın izin verdiği hazır görsel bileşenleri seçebilir ve kullanıcıya ihtiyacına uygun bir görünüm sunabilir.

Çok adımlı iş operasyonları da bu mimarinin üzerine geliştirilebilir.

Örneğin bir kullanıcı şöyle bir talepte bulunabilir:

> *Teslimatı geciken siparişleri bul, uygun alternatif teslimat seçeneklerini hazırla ve operasyon yöneticisinin onayına gönder.*

Bu talep sipariş, stok ve lojistik servislerinden bilgi alınmasını, teslimat kurallarının değerlendirilmesini ve gerektiğinde insan onayının beklenmesini gerektirebilir.

Artık tek bir ekranın yönetilmesinden daha kapsamlı bir ajan orkestrasyonu söz konusudur.

Bu noktaya ilerlerken başlangıçta tanımladığımız güvenlik ve execution sınırlarının korunması gerekir. Birden fazla uygulamayla çalışabilen bir ajanın yetki alanı da uygulamaların mevcut erişim politikalarına göre sınırlandırılmalıdır.

## Sonuç

Agentic UI üzerine çalışırken beni en çok ilgilendiren konu, mevcut yazılım yatırımlarını koruyarak yeni bir etkileşim biçimi geliştirebilmek oldu.

Yıllardır geliştirdiğimiz API’ler, ekranlar, iş kuralları, routing mekanizmaları ve yetkilendirme altyapıları kullanılmaya devam edebilir.

Bunların üzerine, insanların doğal dilde ifade ettiği talepleri mevcut uygulama yetenekleriyle ilişkilendiren bir ajan katmanı ekleyebiliriz.

Elbette her işlemin doğal dil üzerinden gerçekleştirilmesi gerekmiyor. Bir butona basmanın daha hızlı olduğu durumlar var. Karmaşık veri girişlerinde geleneksel formlar daha uygun olabilir.

Bu nedenle Agentic UI’ın mevcut kullanıcı arayüzlerinin yerine geçmesinden çok, onlarla birlikte çalışmasını daha değerli buluyorum.

Kullanıcı bir işlemi manuel olarak gerçekleştirebilmeli, istediği noktada AI’dan yardım alabilmeli ve AI’ın hazırladığı işlemi inceleyip gerektiğinde değiştirebilmeli.

Yazılım mühendisliği açısından önümüzdeki çalışma alanlarından biri, bu iş birliğini mümkün kılacak güvenilir uygulama sözleşmeleri tasarlamak olacak.

Benim bu makalede ele aldığım yaklaşımın amacı da mevcut uygulamaların bu dönüşüme nasıl hazırlanabileceğini göstermek.

Bir uygulamanın doğal dili anlayabilmesi kadar, anladığı talebi güvenilir bir uygulama davranışına dönüştürebilmesi de önemli.

## Kaynaklar

- [Agent–User Interaction Protocol (AG-UI)](https://docs.ag-ui.com/introduction)
- [AG-UI Event Architecture](https://docs.ag-ui.com/concepts/events)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)
- [WebMCP — Chrome for Developers](https://developer.chrome.com/docs/ai/webmcp)
- [When to use WebMCP and MCP](https://developer.chrome.com/docs/ai/webmcp/compare-mcp)
- [Semantic Kernel — Plugins and Function Calling](https://learn.microsoft.com/semantic-kernel/concepts/plugins)

## Referans implementasyon

Makalede ele alınan Action Contract, Capability Registry, UI Action Dispatcher, Application Context ve Human-in-the-Loop yaklaşımlarının çalışan bir referans implementasyonunu açık kaynak bir GitHub projesi olarak hazırlamayı planlıyorum.
