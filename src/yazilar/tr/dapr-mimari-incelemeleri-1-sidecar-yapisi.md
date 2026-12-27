---
baslik: "DAPR Mimari İncelemeleri 1: Sidecar Yapısı"
tarih: 2025-06-09
ozet: "Mikroservis mimarisine adım atan herkesin karşılaştığı ilk gerçeklerden biri, servislerin birbirleriyle nasıl ve ne şekilde iletişim kuracağıdır."
konu: mimari
---

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/1.webp)

Mikroservis mimarisine adım atan herkesin karşılaştığı ilk gerçeklerden biri, servislerin birbirleriyle nasıl ve ne şekilde iletişim kuracağıdır. Bu yazıda, DAPR’ın kalbinde yatan “sidecar” mimarisine ulaşmadan önce, klasik mikroservis haberleşmesinin nasıl işlediğini, HTTP ve TLS düzeyinde neler yaşandığını, ardından da sidecar mimarisinin bu süreci nasıl dönüştürdüğünü adım adım inceleyeceğiz.

Amacımız, sadece ne olduğunu değil, *neden* böyle yapıldığını ve *nasıl* çalıştığını en ince detayına kadar anlamak.

## Klasik İki Mikroservisin Kubernetes Ortamında HTTPS ile Haberleşmesi

Düşünün ki Kubernetes ortamında iki bağımsız mikroservisimiz var: **ServiceA** ve **ServiceB**. Bunlar, aynı cluster altında ama farklı sorumluluklara sahip iki ayrı ekip tarafından geliştiriliyor. ServiceA, zaman zaman ServiceB’den veri almak zorunda. Bu klasik bir durumdur; örneğin bir sipariş servisi, kullanıcı bilgisi için kullanıcı servisine başvurur.

Kubernetes’in DNS hizmeti sayesinde ServiceA, ServiceB’ye `https://serviceb.default.svc.cluster.local/api/data` adresi üzerinden ulaşabilir. Ancak bu çağrı, basit bir GET isteği gibi görünse de, arka planda çok daha fazlası yaşanır. Çünkü HTTPS ile iletişim kurarken TLS protokolü devreye girer.

İlk olarak TCP bağlantısı kurulur. Bu bağlantı kurulduktan sonra “ClientHello” mesajı ile TLS el sıkışması başlar. Bu mesaj, ServiceA’nın desteklediği şifreleme algoritmaları, protokol sürümleri ve rastgele bir sayı gibi bilgileri içerir. Ardından ServiceB, “ServerHello” mesajıyla karşılık verir ve kendi sertifikasını sunar. Bu noktada ServiceA, ServiceB’nin kimliğini doğrular. Eğer sertifika geçerliyse, anahtar paylaşımı başlar. Session key üzerinden simetrik şifreleme kurulur ve şifreli veri aktarımı başlar.

Bu süreç sadece milisaniyeler sürse de, özellikle yüksek trafiğe sahip ortamlarda ciddi performans yükü oluşturur. Ayrıca sertifika yönetimi, güvenlik güncellemeleri, sürelerin kontrolü gibi operasyonel yükler de cabasıdır.

Üstelik HTTP protokolünün de kendine ait katmanları vardır. Header’lara authorization bilgisi koymak gerekir. Hata yönetimi için middleware yazmak, retry logic eklemek ve loglama yapmak zorunda kalırsınız. Yani basit bir veri alışverişi bile, arka planda çok ciddi bir altyapı eforu ister.

## Aynı Cluster İçerisinde HTTP ile Direkt İletişim

Aynı namespace içerisindeki servislerin HTTP üzerinden doğrudan iletişim kurması oldukça yaygındır. TLS olmadan yapılan bu iletişim, ilk bakışta işleri basitleştiriyor gibi görünür. Gerçekten de performans artar çünkü TLS el sıkışması yapılmaz, veri şifrelenmeden aktarılır ve ağ üzerinde daha az işlem yapılır. Ayrıca sertifika ile uğraşmazsınız, geliştirme süreci hızlı ilerler, debugging işlemleri daha kolay olur.

Ancak bu rahatlık bazı bedellerle gelir. Açık metinle veri taşındığı için araya giren biri veriye erişebilir. Kimlik doğrulama ve güvenlik katmanları devre dışı kalır. Zero-trust prensibine uymadığı için üretim ortamlarında pek önerilmez. Yani aslında kazandığınız her saniyenin karşılığında bazı riskleri göze almış olursunuz.

## Sidecar Mimarisi ile Tanışalım

### Sidecar Nedir?

Kubernetes, bir pod içerisinde birden fazla konteynerin aynı ağ ve dosya sistemi alanını paylaşarak çalışmasına olanak tanır. Bu özellik, uygulama konteynerlerinin yanında çeşitli destek görevlerini üstlenen yardımcı konteynerlerin konumlandırılmasına olanak sağlar. İşte bu yardımcı konteynerler “sidecar” olarak adlandırılır.

Sidecar konteyneri, ana uygulama konteynerine doğrudan müdahale etmeden, onun etrafında dolaşan altyapı süreçlerini yönetir. Bunlar arasında log toplama, konfigürasyon güncelleme, dış servislerle haberleşme, proxy yönlendirmesi, TLS sertifika yenileme, güvenlik kontrolleri ve hatta veri eşitleme gibi işlemler yer alır.

Örneğin, bir mikroservis uygulamasının yanına yerleştirilmiş bir sidecar, uygulamadan çıkan HTTP trafiğini alarak merkezi bir log sunucusuna yönlendirebilir. Veya bir başka örnekte, uygulama sadece localhost’a konuşurken sidecar, dış dünya ile olan bağlantıyı yönetebilir. Bu yapı hem uygulamanın sade kalmasını sağlar hem de tüm altyapı çözümlerinin dışarıdan kontrol edilebilir olmasını mümkün kılar.

Özellikle servis mesh mimarilerinde (örneğin Istio) veya DAPR gibi dağıtık uygulama altyapılarında sidecar mimarisi temel yapı taşlarından biridir. Bu model, altyapı kodunu uygulama kodundan ayırarak geliştiricilerin iş mantığına odaklanmasına olanak tanır. Kısacası sidecar, uygulamanızın yanında koşan, ama omuz omuza verdiğiniz bir yardımcı gibi davranır.

### DAPR Sidecar Nasıl Oluşur?

DAPR, Kubernetes ortamına Helm chart veya YAML manifest’leriyle kurulduğunda, sistemde bir dizi özel bileşen ayağa kalkar. Bu bileşenlerden biri de `dapr-sidecar-injector` adını taşıyan mutating admission webhook’tur. Bu yapı, Kubernetes API sunucusuna entegre olur ve gelen her pod oluşturma isteğini dinler.

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/2.webp)

Eğer bir pod tanımı içinde `dapr.io/enabled: "true"` etiketi varsa, bu webhook otomatik olarak devreye girer. Pod planlanmadan hemen önce, manifest’in içine bir adet DAPR sidecar konteyner tanımı enjekte edilir. Bu işlem tamamen otomatik gerçekleşir; ne uygulama geliştiricisinin ne de DevOps mühendisinin ekstra bir YAML düzenlemesi yapmasına gerek kalmaz. Sonuç olarak, her pod kendi uygulama konteyneri ile birlikte, ona hizmet edecek bir DAPR konteyneriyle beraber ayağa kalkar.

Bu DAPR sidecar konteyneri, belirli portları dinler (örneğin 3500 HTTP, 50001 gRPC) ve uygulamanın yanında sürekli çalışır. Aynı pod içinde yer aldıkları için uygulama ve sidecar konteyneri `localhost` üzerinden birbirleriyle haberleşebilir. Yani dış dünyaya çıkmadan, düşük gecikmeli ve güvenli bir etkileşim gerçekleşir.

Daha da önemlisi, bu yapı sadece bir iletişim aracı değil; aynı zamanda DAPR’ın telemetry, state management, pub/sub gibi tüm özelliklerini uygulamaya entegre etmek için bir taşıyıcı görevi görür. Sidecar, sizin yerinize servis keşfi yapar, mesajları sıraya koyar, state store’a kayıt yapar ve izleme araçlarına veri gönderir. Tüm bu işlemler, uygulamanın haberi bile olmadan arka planda gerçekleşir.

### Sidecar Arası İletişim Nasıl Kurulur?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/3.webp)

DAPR mimarisinde servisler doğrudan birbirleriyle değil, her birinin yanında yer alan sidecar konteynerleri aracılığıyla iletişim kurar. Bu yapı, uygulamalar arası doğrudan ağ trafiği kurmayı gereksiz hale getirir ve iletişimin kontrol edilebilir, güvenli ve standart bir yapı içinde gerçekleşmesini sağlar.

Uygulama, kendi sidecar’ına `localhost` üzerinden istek gönderir. Bu istek HTTP veya gRPC olabilir; tercih tamamen geliştiriciye bırakılır. Örnek olarak, ServiceA uygulaması aşağıdaki gibi bir HTTP isteği yapabilir:

```bash
POST http://localhost:3500/v1.0/invoke/serviceb/method/api/data
```

Bu istek, ServiceA’nın yanındaki DAPR sidecar tarafından karşılanır. Sidecar, `serviceb` adındaki hedef servisin nerede olduğunu, hangi IP ve port üzerinden erişilebileceğini öğrenmek için DAPR'ın merkezi kontrol düzlemiyle haberleşir. Burada Kubernetes DNS sistemi devre dışı kalır çünkü DAPR, kendi servis keşif altyapısını kullanır. Bu keşif işlemi, sistemdeki her sidecar'ın kendini kayıt ettiği **placement service** (DAPR scheduler) aracılığıyla yapılır.

Placement service, tüm cluster boyunca hangi uygulamanın hangi node’da hangi portta çalıştığını bilir ve bu bilgiyi tüm sidecar’lara anlık olarak iletir. Böylece ServiceA’nın sidecar’ı, ServiceB’nin sidecar’ına gRPC üzerinden güvenli bir çağrı yapar. Bu çağrı, doğrudan ServiceB’nin sidecar’ına yönlendirilir. Hedefteki sidecar, bu isteği alır ve ServiceB uygulamasına yönlendirir. Yanıt aynı yolu tersten takip ederek ServiceA uygulamasına ulaşır.

Bu yapı sayesinde servisler DNS’e veya IP’ye bağımlı olmadan sadece uygulama adı ile ulaşılabilir hale gelir. Ayrıca pod’lar yeniden başlatıldığında veya autoscaling ile yeni kopyalar geldiğinde, DAPR’ın control plane’i bu güncellemeleri dinamik olarak yönetir ve diğer sidecar’ları anında bilgilendirir.

İletişimin gRPC ile yapılması da bu sürecin verimliliğini artırır. gRPC, hem daha hızlı bağlantı kurar hem de daha az ağ yükü oluşturur. DAPR, bu bağlantıyı kendi içinde TLS ile otomatik olarak şifrelediği için hem güvenlik hem de performans açısından uygulamayı yormadan yüksek kalitede bir iletişim sağlar.

Bu isim çözümleme işlemini, DAPR’ın **placement service** (yerleşim hizmeti) üstlenir. Her DAPR sidecar, başlatıldığında bu servise kaydolur. Placement service ise ağdaki tüm sidecar’lara hangi uygulamanın nerede çalıştığı bilgisini periyodik olarak bildirir. Böylece ServiceA’daki DAPR, ServiceB’nin IP’sini ve portunu bilir, iletişimi doğrudan onun sidecar’ına gRPC ile kurar. Ardından hedef sidecar, bu çağrıyı kendi uygulamasına yönlendirir.

### Güvenlik ve Performans Avantajı Nereden Geliyor?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/4.webp)

DAPR sidecar mimarisi, yalnızca işlevsellik kazandırmakla kalmaz; aynı zamanda mikroservis iletişiminin en kritik noktalarında — güvenlik ve performans — ciddi avantajlar sunar. Bu avantajların kaynağını daha iyi anlamak için, kullanılan protokoller, veri iletim yolları ve sistemin genel davranışına daha yakından bakalım.

İlk olarak performans açısından: Sidecar’lar arası iletişim varsayılan olarak gRPC protokolü ile gerçekleşir. gRPC, HTTP/2 tabanlı, ikili veri formatı kullanan, düşük gecikmeli ve bant genişliğini minimumda tutan bir protokoldür. HTTP ile yapılan JSON tabanlı veri transferine kıyasla çok daha hafif olan gRPC, yoğun trafiğe sahip sistemlerde ağ yükünü hissedilir ölçüde azaltır. Özellikle mikroservisler arası binlerce çağrının yapıldığı ortamlarda, bu fark büyük kazanç sağlar.

Güvenlik tarafında ise DAPR, sidecar’lar arasında gerçekleşen her çağrıyı TLS ile şifreler. Bu şifreleme işlemi için geliştiricinin manuel olarak sertifika üretmesi, süresiyle ilgilenmesi ya da yenilemesi gerekmez. DAPR, kendi içerisinde çalışan bir **Certificate Authority (CA)** ve **Sentry** adındaki bileşeni aracılığıyla bu süreci otomatik olarak yürütür. Böylece her sidecar başlatıldığında kendisine geçici bir TLS sertifikası atanır ve iletişim yalnızca bu sertifikalarla doğrulanmış taraflar arasında gerçekleşir.

Bu yapı, zero-trust prensibine birebir uygundur. Aynı cluster içerisinde çalışan servisler bile, eğer DAPR üzerinden konuşmuyorlarsa, güvenli olarak kabul edilmezler. Her bağlantı, TLS handshake üzerinden doğrulanır ve sadece yetkili servislere çağrı yapılmasına izin verilir.

Bunun yanında, sidecar mimarisinin getirdiği soyutlama sayesinde uygulama kodu bu güvenlik katmanlarından tamamen izole kalır. Geliştirici, TLS, sertifika yönetimi, CA zincirleri gibi karmaşık detaylarla uğraşmak yerine sadece iş mantığına odaklanır.

Sonuç olarak, DAPR ile hem performans hem güvenlik kazanılır. gRPC ile daha az yük, TLS ile tam koruma ve tüm bunları merkezileştirilmiş bir yapı ile sağlayan mimari, modern mikroservis altyapılarında ihtiyaç duyulan dengeyi sağlar.

### Pod Ölürse Ne Olur?

![](../gorsel/dapr-mimari-incelemeleri-1-sidecar-yapisi/5.webp)

Kubernetes’in doğası gereği pod’lar sabit varlıklar değildir; bir node üzerindeki yoğunluk, güncelleme, hata veya yeniden başlatma işlemleri nedeniyle sıkça yeniden yaratılırlar. Bu durum, klasik mimarilerde servis keşfi ve bağlantı yönetimi açısından büyük sorunlara yol açabilirken, DAPR mimarisi bu süreci sorunsuz şekilde yönetir.

DAPR’da her sidecar, başlatıldığı anda kendi uygulama bilgilerini ve bağlantı detaylarını **placement service** adlı merkezi bir bileşene kaydeder. Bu yapı, DAPR control plane’in bir parçasıdır ve cluster içindeki tüm sidecar’ların dağılımını sürekli takip eder. Eğer bir pod ölürse, onun sidecar’ı da birlikte yok olur. Placement service bu durumu hemen fark eder ve diğer sidecar’lara bu uygulamanın artık erişilemez olduğunu bildirir.

Yeni bir pod başlatıldığında, DAPR sidecar otomatik olarak enjekte edilir ve yeniden placement service’e kaydolur. IP adresi, port bilgisi, uygulama adı gibi meta veriler güncellenir. Bu sayede sistemdeki diğer sidecar’lar, hedef servisin yeni konumunu öğrenir ve bir sonraki çağrıyı doğrudan doğruya yeni pod’a yönlendirir.

Bu yapı, statik IP ya da DNS adreslerine olan bağımlılığı ortadan kaldırır. Ayrıca DAPR’ın bu mimari sayesinde autoscaling gibi dinamik Kubernetes özellikleriyle de kusursuz bir uyumu sağlanmış olur. Bir servisin ölmesi, yeni kopyalarının başlatılması, sistemin diğer parçaları için kesintisiz şekilde yönetilir.

Kısacası, DAPR sidecar yapısı sayesinde sistem adeta kendi kendini tamir eden bir organizma gibi davranır: eski bağlantılar kapanır, yenileri anında kurulur — tümü arka planda, geliştiricinin fark etmesine bile gerek kalmadan.

Devamı gelecek… Bir sonraki bölümde: DAPR’ın **pub/sub**, **state management**, **bindings** gibi bileşenlerinin mimari detayları, component dosyalarının yönetimi ve Kubernetes üzerindeki kontrol düzlemleri detaylandırılacak.
