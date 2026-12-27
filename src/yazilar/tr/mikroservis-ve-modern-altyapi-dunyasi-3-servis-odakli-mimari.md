---
baslik: "Mikroservis ve Modern Altyapı Dünyası 3: Servis Odaklı Mimari"
tarih: 2023-03-11
ozet: "Servis odaklı mimari nedir, neden doğdu ve ne kazandırır?"
konu: mimari
---

Bir önceki yazımızda bir isteğin nasıl daha güvenli hale getirileceği ve istek ve cevabın nasıl bir yol haritasına sahip olduğunu basit hatlarıyla anlatmaya çalışmıştık. Bu yazımızda ise artık daha çok servis odaklı mimarilere giriş yapacağız.

## 1. Servis Odaklı Mimari Nedir?

İlk yazımızda yazılım ve projelerin başlangıcında mimarilerin nasıl seçildiğine biraz giriş yapmıştık. Bir projeye başlanırken monolit ya da mikroservis mimarilerinden birisi tercih edilebilir demiştik. Peki mikroservis mimarisi tam olarak bize ne anlatıyor. Ya da bir servis mimarisinin tam karşılığı nedir şimdi de biraz ona bakalım.

Servis odaklı mimari bir sistemi tek bir çatı altında kurmaktan ziyade istenen hedefler ve amaçlar doğrultusunda daha küçük projeler kullanarak oluşturmayı hedefleyen mimari çeşididir. Her servis kendine özel bir iş mantığı sunar ve diğer servislere teknik olarak bağımlılıktan kaçınır. Dil veya teknolojik olarak servislerin özgür olması hedeflenir. Bölünerek oluşturulan bu sistemler daha sonra istendiği takdirde diğerleirnden bağımsız olarak istenen yerlerde kullanılabilir veya kurulabilirler.

Örneğin bir A uygulamamız olsun. Uygulamaya girerken kimlik denetim mekanizmamızın çalışması istiyoruz. Uygulamamızın diğer kodlarının yanısıra onlardan bağımsız çalışan kimlik deneyim kodlarımızın aynı çatı altında bulunduğunu düşünelim. Daha sonra bazı ihtiyaçlardan dolayı bir B uygulaması geliştirmemiz gerekti ve yine bu uygulamaya erişmek için kimlik denetim sistemine ihtiyacımız oluştu. Bu uygulamada bu sistemin çalışması için A uygulamasındaki kimlik denetim kodlarının aynısını (veya benzerini) B uygulamasının içine de eklememiz gerekiyor. Bunu daha sonra artacak her uygulamada yapmamız gerektiğini düşünürsek kod yazmak açısından olumsuz bir görüntü olacağı aşikardır. Hatta bu kodlarda yapacağımız temel bir değişiklik için tüm uygulamalara gidip aynı yerde değişiklikler yapamız gerekmektedir.

Ama yukarıdaki senaryoda kullandığımız kimlik denetim kodlarımız tek başına bir servis olarak çalışıyor olsaydı hem A hemde B uygulamaları ile iletişime geçerek sorunsuz çalışabilirdi. Hemde bağımsız olduğu için yapılacak geliştirmeler diğer uygulamaları olumsuz etkilemiyor olurdu.

Hatta ve hatta programlama dili ve teknoloji olarak da diğer uygulamalara bağımlı olmadığı için rahatlıkla değişikliğe gidilebilir veya iyileştirmeler yapılabilirdi.

Servis odaklı mimari tam olarak bize bunu sunuyor. Yani servislerin iş mantıklarını ve amaçlarını koruyacak küçük servisler halinde hazırlanmalarına ve kendi içlerinde protokoller ile haberleşmelerine olanak sağlanmasının gerekliliklerini aktarıyor.

![Servis Odaklı Mimari](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-3-servis-odakli-mimari/1.webp)
*Servis Odaklı Mimari*

## 2. Servis Odaklı Mimarinin Temelinde Neler Var?

SOA mimarisi uygulama seviyesinden daha ziyade kurumsal seviyelerde kullanılan bir mimaridir. Basitçe geliştirilecek bir uygulamayı SOA mimarisi kullanarak geliştirmek bazı durumlarda artılarından daha fazka eksi durum ortaya çıkarabilecektir.

SOA mimarisi projeler hazırlanırken kullanılacak tekniklere, teknolojilere veya uygulamalara karışmaz. Daha çok servisler ya da sistemler arasındaki ilişkilere vurgu yapar.

## 3. Servis Odaklı Mimari Neden Doğdu?

Teknolojinin gelişmesi ve sistemlerin daha fazla karmaşıklaşması ile yazılımda da projeler daha komplike haller almaya başladı. Hatta bazı noktalarda projelerin içindeki parçalar o kadar ayrık duruma geldi ki birlikte çalışmaları bile sorun olmaya başladı.

Doğal olarak karmaşıklaşan sistemlerin konumlandırılmaları, soyutlanmaları ve esneklikleri kaybolur durumlara gelmişti. Sürekli karmaşıklaşmaya devam eden sistemleri mühendislik sistemlemeleri ile modellemek ve oluşan sorunların çözülmesi gerekliydi.

Tamda bu sırada artık yazılım dünyasının yaşadığı bu sorunlara bir çözüm gerekliyken servis odaklı mimari ortaya çıkmıştır.

## 4. Servis Odaklı Mimari Nasıl Doğdu?

2000'li yılların başlarında büyük çaplı uygulamalar birden fazla iş hizmetini bir arada barındıran uygulamalardan oluşuyordu. Dolayısıyla kod tekrarı ve performans sorunları çok sık karşılaşılan bir durum haline gelmişti. Yaşanan sorunların çözülme hızları düşüyor, maliyetler artıyor. Sorunun giderilme süresi uygulamaların kullanılmasını olumsuz etkiliyordu. Aynı zamanda geliştiriciler açısından da yeni bir özellik eklemek veya var olan sistemi güncellemek çok daha zor bir hal almaya başlamıştı. Birçok alanda performansı ile kullanıcılara hizmet veren işletmeler artık büyük bir sorunla karşı karşıya kalmıştı. Sadece geliştirme veya son kullanıcının yaşadığı sorundan ziyade uygulamanın taşınması da büyük dertler açıyordu. Bulut mimarisinin gelişmesine ayak uydurmak isteyen uygulama sahipleri uygulamalarının taşınması sırasında bazı sorunlar ile karşı karşıya kalmıştı.

Peki ne oldu da SOA doğdu? Yazılım dünyasının büyük bir kısmı bu sorunlarla boğuşurken bir kısmı da bu sorunun çözülmesi için çabalamaya başlamıştı. SOA terimi ilk olarak 1996 da kullanılan ama daha sonradan tekrarlanan ihtiyaçların ortaya çıkarılması, mevcuttaki teknolojilerin avantajlarının hesaplanması ve daha önce yaşananlardan çıkarılan dersler ile birlikte teknoloji ve dil bağımsız bir sistem öneren ve yazılım dünyasında bir evrime yol açan seçenek oldu.

## 5. Servis Odaklı Mimarinin Temelinde Neler Var?

Servis Odaklı Mimari; bir uygulama önyüzü, servis, repository (servis muhafazası) ve servis bus (veri yolu) temel yapı taşlarına dayanan bir yazılım mimarisidir. SOA’nın temel bileşenleri şu şekildedir:

![SOA nın Temel Elementleri](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-3-servis-odakli-mimari/2.webp)
*SOA nın Temel Elementleri*

`»` **Application Frontend (Uygulama Önyüzü):** Veriyi son kullanıcılara aktaran aktif SOA öğesidir. Kurumsal sistemin tüm faaliyetlerini başlatır ve kontrol eder. Web uygulaması ya da GUI’ye sahip bir uygulama örnek olarak verilebilir.

`»` **Service (Servis):** üst düzey bir iş konseptini kapsayan bir yazılım bileşenidir.

`»` **Contract (Anlaşma):** Servislerin amacı, işlevselliği, kısıtlamaları ve kullanımına ilişkin bir tanımlama sağlar.

`»` **Interface (Arayüz):** Bir servisin sağladığı fonksiyonun bunu kullanacak istemcilerin bağlanıp kullanabilmesi için sağlanan yöntemdir. Bir servisin metodu olabileceği gibi komut satırı da olabilir.

`»` **Implementation (Uygulama):** Servisin uygulaması, gerekli iş mantığını ve uygun verileri sağlar. Program, konfigürasyon, veri ve veritabanları gibi bir veya daha fazla yapıt içerir.

`»` **Service Repository (Servis Deposu):** Servislerin keşfedilmesini kolaylaştırmak için servisleri ve operasyon, erişim hakları, sahip, nitelikler vb. özelliklerini kaydeder.

`»` **Service Bus (Servis Veri Yolu):** Uygulamaları ve servisleri entegre etmek için kullanılan esnek bir altyapıdır. Mesajları yönlendirir. Servisler arasındaki etkileşimi yönlendirir. Mediation ve güvenlik gibi özellik sağlar. Business event adı verilen olayları yönetir ve iletir.

## 6. Servis Odaklı Mimarinin Faydaları Nelerdir?

Servis odaklı mimarilerin tüm sürecin tek bir birim olarak çalıştığı monolit mimarilere oranla avantajlarının bazılarını şu şekilde sıralayabiliriz.

- Ortaya çıkan servislerin birbirinden ve kullanılan teknolojilerden bağımsız olması,
- Daha hızlı ve temiz kod yazabilme
- Güncelleme, hata düzeltme ve yeni özellik ekleme sırasında hız ve kaynak tasarrufu,
- Servisler arasındaki uyum sayesinde daha kolay çalışabilen sistemler,
- Ortak veri tabanları yerine ayrık veri tabanlarının gelmesi,
- Servislerin ölçeklenebilmesi.

Bu yazımızda servis odaklı mimari ile ilgili temel bilgiler vermeye çalıştık. Bir sonraki yazımızda servis isteklerinin ve dns yapısının nasıl ölçeklendiğini anlatmaya çalışacağız.
