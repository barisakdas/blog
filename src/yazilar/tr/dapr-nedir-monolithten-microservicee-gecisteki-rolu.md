---
baslik: "DAPR Nedir? Monolith’ten Microservice’e Geçişteki Rolü"
tarih: 2025-06-06
ozet: "Yazılım dünyasında “monolith” dediğimiz kocaman, tek parça sistemlerden “microservice” gibi daha küçük ama bağımsız yapılara geçiş aslında sadece bir mimari değişiklik değil."
konu: mimari
---

Yazılım dünyasında “monolith” dediğimiz kocaman, tek parça sistemlerden “microservice” gibi daha küçük ama bağımsız yapılara geçiş aslında sadece bir mimari değişiklik değil. Bu, iş yapma biçiminin değişmesi, ekiplere daha fazla özgürlük tanıyan yepyeni bir düzen. Tabii bu yeni düzen beraberinde bazı sıkıntılar da getiriyor. Servisler arası iletişim, veri tutarlılığı, loglama, timeout ayarları derken işin rengi hızla değişiyor. Neyse ki, bu noktada devreye giren bir kurtarıcımız var: **DAPR (Distributed Application Runtime)**.

DAPR, mikroservis uygulamaları geliştirirken karşımıza çıkan birçok altyapısal yükü sırtlayan bir yardımcı. İşin güzel yanı, bunu öyle çok karmaşık hale getirmeden, geliştiriciyi yormadan yapması. Kodu elbette sizin yerinize yazmıyor ama sizi detaylarla boğulmaktan kurtarıyor. Saha temiz, top sizde.

![](../gorsel/dapr-nedir-monolithten-microservicee-gecisteki-rolu/1.webp)

## Monolith’ten Mikroservise Geçerken Karşımıza Neler Çıkıyor?

Başta her şey çok güzel başlıyor. “Koca uygulamayı bölelim, her birini ayrı servis yapalım” diyorsunuz. Ama iş pratiğe dökülünce işler karışıyor. Servislerin birbirini nasıl bulacağı meselesi, haberleşme protokolleri, güvenli bağlantılar, servis düşerse ne olacak gibi sorular ardı ardına gelmeye başlıyor.

Örneğin, diyelim ki bir kullanıcı sipariş veriyor. Bu işlem, aslında bir zincir: sipariş servisi, stok servisi, ödeme servisi, kargo servisi… Bu servislerin her biri bağımsız ama aynı zamanda birbiriyle konuşmak zorunda. Ya biri çökerse? Ya da ağda bir gecikme olursa? Bu tür durumlar için retry mekanizmaları, zaman aşımı yönetimi, event tabanlı mesajlaşma gibi yapıları kurmak gerekiyor. Üstelik bunu her serviste ayrı ayrı yapmak tam bir eziyete dönüşüyor.

## Mikroservisler Arası İletişim

İşte tam burada DAPR sahneye giriyor. Yanınızda çalışan ve arka planda size yardımcı olan bir yapı gibi düşünebilirsiniz onu. HTTP veya gRPC üzerinden sizinle konuşan ama kendisi aslında başka servislerle derin sohbetlere giren bir aracı.

DAPR ne yapar derseniz:

- Servislerin birbirini bulmasına yardım eder. Kendi içinde servis keşfi sistemi vardır.
- Pub/Sub sistemiyle olay tabanlı haberleşmeyi kolaylaştırır. Servislerin birbirinden haberdar olmasını sağlar.
- Durum yönetimi işini üzerine alır, Redis gibi sistemlerle entegre olur ve sizin için state yönetimini basitleştirir.
- Retry, timeout, circuit breaker gibi konularda sizi yormaz, hepsi yapılandırılabilir ve koddan bağımsızdır.
- Telemetri ve loglama işlerini otomatik olarak yürütür, siz sadece gözlem yaparsınız.

Ve güzeli şu ki: dil bağımsızdır. İster .NET yazın, ister Python ya da Go. DAPR hepsine eşit mesafededir. Bu da ekip içi çeşitliliği yönetmeyi kolaylaştırır.

## Servisler Arasındaki Akış Nasıl Kolaylaşır?

Şöyle bir senaryo düşünelim: Kullanıcı siteye giriyor, sepetine birkaç ürün atıyor ve ödeme ekranına geliyor. Siparişi verdiği anda sistemde arka arkaya işlemler tetikleniyor:

1. Sipariş servisi devreye giriyor ve veriyi işler.
2. Stok kontrolü yapılır, ürün gerçekten var mı bakılır.
3. Ödeme işlemi başlatılır ve ödeme alınır.
4. Kargo servisine bilgi verilir ve ürün yola çıkar.

Bu süreçte herhangi bir adımda sorun çıkarsa, tüm süreç sekteye uğrayabilir. İşte DAPR burada fark yaratıyor. Retry mekanizması sayesinde geçici sorunlarda tekrar deneme yapılabiliyor. Circuit breaker sistemiyle sürekli hata veren servisler izole edilebiliyor. Pub/sub mimarisiyle mesajlar kuyrukta tutuluyor, servis uygun hale geldiğinde otomatik olarak işleniyor.

Daha da önemlisi, geliştirici bu süreçlerin her birini tek tek kodlamak zorunda kalmıyor. Çünkü DAPR bu altyapıların çoğunu dışarıdan konfigüre edilebilir hale getiriyor.

## Sıradan Bir Kütüphane Değil, Mikroservis Dünyasının Ortak Dili

Mikroservis geliştirmenin en yorucu taraflarından biri, herkesin kendi yolunu çizmesidir. Bir ekip kendi servis keşif yapısını kurar, diğeri kendi log sistemini entegre eder, öbürü farklı bir pub/sub altyapısı kurar. Bu da projenin bir süre sonra yönetilemez hale gelmesine neden olur.

DAPR burada ortak bir dil oluşturuyor. Mesela bir servisin başka bir servisi çağırması mı gerekiyor? Sadece hedef servisin app id’sini bilmek yeterli. DAPR, aradaki yolu, güvenliği, retry’ları sizin için hallediyor. State management deseniz, DAPR sizin yerinize Redis veya Azure Cosmos DB gibi sistemlerle konuşuyor. Sizin yapmanız gereken sadece bu sistemlerin tanımını yapmak.

Yani evet, DAPR bir araç. Ama aynı zamanda mikroservis dünyasında düzeni sağlayan bir yapı taşı gibi de düşünebiliriz.

## Her Şeyi Göz Önünde Tutmak

Modern sistemlerde bir şeyler ters gittiğinde, geriye dönüp bakmak istersiniz. “Ne zaman çağrıldı bu servis?”, “Hangi servis hata verdi?”, “Performans ne durumda?” gibi sorular hep aklınızda olur. Bu sorulara cevap bulmak için genellikle detaylı loglama sistemlerine ihtiyaç duyarsınız.

DAPR bu süreci otomatikleştiriyor. Her çağrıyı izliyor, tracing bilgilerini topluyor ve Prometheus, Grafana, Application Insights gibi sistemlerle kolayca entegre olabiliyor. Artık siz sadece izlemekle yetiniyorsunuz. Kodlara ek bir şey yazmadan gözlem yapmak mümkün hale geliyor. Uçtan uca servis trafiğini görmek ve olayların izini sürmek için daha az efor harcıyorsunuz.

## Mikroservis Karmaşasını Basitleştirmenin Yolu

Mikroservisler gerçekten güçlü bir mimari yaklaşım. Ama her gücün bir bedeli vardır derler ya, burada da aynı durum geçerli. Yönetimi karmaşık, bakımı zahmetli ve standartlaşma zor. DAPR, bu karmaşıklığı ortadan kaldırmak için geliştirilmiş, hem sade hem de güçlü bir araç. Altyapı kodlarıyla boğuşmak yerine işinize odaklanmak istiyorsanız, farklı ekiplerin aynı sistemi kullanmasını kolaylaştırmak istiyorsanız, DAPR tam size göre.

Sonraki yazıda DAPR’ı alıp mimari derinliklerine ineceğiz. Özellikle Sidecar mimarisi ve DAPR’ın bunu nasıl kullandığını en ince ayrıntılarıyla anlatmaya çalışacağız. Ve bu işin nasıl yapılacağını birlikte göreceğiz. Takipte kalın!
