---
baslik: "10 Adımda Yazılım Geliştirme Prensipleri — Kaliteyi Arttırın"
tarih: 2024-09-28
ozet: "Kodlama prensipleri, yazılım geliştirme sürecinde karşılaşılabilecek zorlukların üstesinden gelmek için oluşturulmuş rehber kurallardır."
konu: mimari
---

Kodlama prensipleri, yazılım geliştirme sürecinde karşılaşılabilecek zorlukların üstesinden gelmek için oluşturulmuş rehber kurallardır. Bu prensipler, projelerin uzun vadede sürdürülebilir olmasını sağlayarak kodun okunabilirliğini ve bakımını kolaylaştırır, yeni geliştiricilerin projeye adaptasyonunu hızlandırır ve yazılımın kalitesini artırır. Başlangıçta küçük görünen bir yazılım projesi bile zamanla büyüyüp karmaşıklaştıkça, bu prensipler projeyi yönetilebilir tutmak adına daha da önemli hale gelir.

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/1.webp)

Bu yazıda, yazılım dünyasında en çok kullanılan kodlama prensiplerini derinlemesine inceleyeceğiz. Yazılım geliştirme sürecinde karşılaşılan sorunları ve bu prensiplerin bu sorunlara nasıl çözümler sunduğunu anlayacağız. Daha da önemlisi, bu prensipleri gündelik yaşamdan örneklerle açıklayarak teorik bilgileri somutlaştıracağız.

Yazılım projelerinde karşılaşılan en büyük problemlerden biri, kodun zamanla karmaşıklaşması ve bir noktada artık kontrol edilemez hale gelmesidir. Bu durum, kodun daha önce yazılmış bölümlerinin yeniden düzenlenmesini, hataların giderilmesini ya da yeni özellikler eklenmesini zorlaştırır. Kodlama prensipleri, bu tür problemlerden kaçınmak için geliştiricilere yol gösterir. Örneğin, karmaşık ve tekrar eden kodlardan kaçınmak, kodun modüler ve kolayca anlaşılır olmasını sağlamak, en çok karşılaşılan sorunlardan bazılarını çözmeye yardımcı olabilir.

Kodlama prensipleri sadece birer kural olarak değil, yazılım mühendisliğinde kaliteyi artıran ve uzun vadeli başarıya katkı sağlayan stratejiler olarak düşünülmelidir. Tıpkı bir inşaat mühendisinin sağlam bir bina yapabilmesi için belirli mimari prensiplere bağlı kalması gerektiği gibi, bir yazılım mühendisinin de kaliteli ve sürdürülebilir bir yazılım geliştirebilmesi için bu prensiplere sadık kalması gerekir.

Bu makalede ele alacağımız prensipler arasında **SOLID** gibi yazılım dünyasında standart hale gelmiş kurallar, **KISS** ve **YAGNI** gibi basitlik ve gereklilik üzerine kurulu yaklaşımlar ve **DRY** gibi kod tekrarı sorunlarına çözüm sunan stratejiler yer alacak. Ayrıca yazılımın modülerliği, sorumlulukların ayrıştırılması ve kapsülleme gibi konuları da detaylandıracağız. Her bir prensibin hem yazılım dünyasındaki yerini hem de gerçek hayattaki karşılıklarını ele alarak, yazılım geliştiriciler için uygulanabilir pratikler sunacağız.

Bu prensipleri anlamak, sadece daha iyi kod yazmanızı sağlamaz, aynı zamanda projelerde karşılaşılan karmaşıklık, hata ve bakım maliyetlerini de azaltır. Yazılım geliştirme sürecinde kaliteli sonuçlar elde etmek, kodlama prensiplerini kavramak ve uygulamakla mümkün olur.

Aşağıda, yazılım geliştirmede sıkça karşılaşılan kodlama prensiplerini, günlük yaşamdan örneklerle ele alarak daha anlaşılır hale getireceğiz. Hem teorik açıdan güçlü hem de pratik olarak uygulanabilir bir yol haritası sunacağız.

## 1. SOLID: Yazılımın Mimari Temelleri

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/2.webp)

SOLID prensipleri, yazılım mühendisliği alanında kaliteli ve sürdürülebilir bir yapı oluşturmanın beş altın kuralı olarak bilinir. Her bir ilke, yazılımın modüler ve yeniden kullanılabilir olmasını sağlarken, aynı zamanda değişimlere karşı esneklik kazandırır.

- **Single Responsibility Principle (SRP — Tek Sorumluluk Prensibi):** Bu ilke, her sınıfın veya modülün yalnızca bir sorumluluğu olması gerektiğini belirtir. Örneğin, bir mağazada hem satış hem de envanter yönetimi yapmaya çalışan bir çalışan, işlerini iyi yapamaz. Aynı şekilde, bir sınıfın da çok fazla sorumluluğu olduğunda hem karmaşıklık artar hem de bakım zorlaşır.
- **Open/Closed Principle (OCP — Açık/Kapalı Prensibi):** Kodunuzu genişletmeye açık, fakat değiştirmeye kapalı tutun. Diyelim ki bir araba satın aldınız ve ileride arabaya eklemek istediğiniz özellikler var. Arabanızın kaputunu söküp motoru değiştirmek yerine, bir USB portu gibi kolayca takıp çıkarabileceğiniz ek parçalar eklemeyi tercih edersiniz. Yazılımda da, yeni özellikler eklerken mevcut kodu değiştirmemek önemlidir.
- **Liskov Substitution Principle (LSP — Liskov Yerine Geçme Prensibi):** Alt sınıfların, üst sınıfların yerine kullanılabilir olması gerekir. Bir elektronik cihaz üreticisi düşünün. Tüm cihazların aynı tip şarj cihazını desteklediği bir ortamda, her yeni model için ayrı bir şarj cihazı kullanmanız gerekmez. Aynı şekilde, bir sınıfın alt sınıfları da, temel sınıfın yerine kullanılabilmelidir.
- **Interface Segregation Principle (ISP — Arayüz Ayrımı Prensibi):** Büyük ve karmaşık arayüzlerden kaçının; bu arayüzleri daha küçük, amaca uygun parçalara ayırın. Örneğin, bir süpermarkette çalışan herkes tüm kasiyer, reyon sorumlusu ve güvenlik işlerini aynı anda yapmaya çalışsaydı, işler aksardı. Arayüzleri de, her bir işlevi kapsayacak şekilde bölmek, yazılımın daha yönetilebilir olmasını sağlar.
- **Dependency Inversion Principle (DIP — Bağımlılıkların Ters Çevrilmesi Prensibi):** Üst seviye modüller alt seviye modüllere bağımlı olmamalıdır; her ikisi de soyutlamalara (abstractions) bağımlı olmalıdır. Tıpkı bir otobüs terminalinin tüm otobüs firmaları için ortak bir bilet sistemi kullanması gibi, yazılımda da alt ve üst modüller arasında soyut bir arayüz kullanmak, esneklik kazandırır.

## 2. KISS: Basit Olan Her Zaman Daha Güzel

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/3.webp)

KISS (Keep It Simple, Stupid) prensibi, yazılımda karmaşıklıktan kaçınmayı ve mümkün olduğunca basit çözümler üretmeyi teşvik eder. Günlük hayatta da, bir işi yaparken en kısa ve etkili yolu seçmek, hem zaman kazandırır hem de işin kalitesini arttırır. Bir yol tarifini düşünün; eğer tarif fazla karmaşıksa ve çok fazla sapak içeriyorsa, kaybolma olasılığınız artar. Yazılımda da, basit ve anlaşılır kod yazmak, uzun vadede problemlerin önüne geçer.

## 3. YAGNI: İhtiyacın Olmayacak

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/4.webp)

YAGNI (You Aren’t Gonna Need It) prensibi, yazılım geliştirme sırasında gelecekte lazım olabileceğini düşündüğünüz özellikleri şimdiden yazmamanız gerektiğini vurgular. Hayatta da birçok zaman, bir işe başlarken fazla hazırlık yapmak yerine, sadece ihtiyaç duyduğunuz şeyleri yaparak daha verimli sonuçlar alabilirsiniz. Örneğin, bir tatile çıkarken yanınıza ihtiyaç duyacağınız minimum eşyayı almanız, yükünüzü hafifletir. Yazılımda da gereksiz özellikleri şimdiden eklemek, geliştirme sürecini karmaşıklaştırabilir.

## 4. DRY: Kendini Tekrar Etme

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/5.webp)

DRY (Don’t Repeat Yourself) prensibi, kodunuzu tekrar tekrar yazmaktan kaçınmayı öğütler. Bir yapboz yaparken aynı parçayı tekrar tekrar denemek yerine, her parçanın bir kez yerleştirilmesi gerektiğini düşünün. Aynı şekilde yazılımda da, aynı işlevi yerine getiren kod parçacıklarını sürekli kopyalamak yerine, fonksiyonlar ve metodlar oluşturarak tekrar kullanılabilir hale getirin.

## 5. Modularity: Böl, Yönet

Modülerlik, yazılımı parçalara ayırarak her parçayı bağımsız olarak yönetilebilir hale getirir. Tıpkı bir iş yerinde herkesin kendi uzmanlık alanına göre görev aldığı gibi, yazılımda da büyük görevler küçük ve bağımsız modüllere ayrılmalıdır. Modüler yapı, bir değişikliğin sadece ilgili modülü etkilemesini sağlar ve kodun yönetilebilirliğini arttırır.

## 6. Law of Demeter: Sadece Komşunla Konuş

Law of Demeter, nesnelerin sadece doğrudan tanıdığı diğer nesnelerle etkileşime girmesini savunur. Bir apartmanda her dairenin sadece yan komşusuyla konuşması gibi, yazılımda da sınıfların birbirleriyle minimum etkileşimde bulunması gerekir. Bu, karmaşıklığı azaltır ve kodun bağımsız olmasını sağlar.

## 7. Fail-Fast: Hataları Erken Yakala

Fail-Fast prensibi, sistemde bir hata meydana geldiğinde bu hatanın hemen fark edilmesi gerektiğini belirtir. Örneğin, bir uçağın kalkışı sırasında motor arızasını yerde fark etmek, havadayken fark etmekten çok daha güvenlidir. Yazılımda da hataların erken aşamada fark edilmesi, büyük problemler yaşanmasını engeller.

## 8. Separation of Concerns: Herkes İşini Yapsın

Separation of Concerns (SoC) prensibi, bir uygulamanın farklı görevlerinin ayrı bölümlere ayrılması gerektiğini savunur. Örneğin, bir futbol takımında kaleci sadece topu kurtarır, forvet ise gol atmaya çalışır. Yazılımda da veri tabanı işlemleri, iş mantığı ve kullanıcı arayüzü gibi farklı sorumluluklar ayrı katmanlarda yer almalıdır. Bu, kodun daha yönetilebilir ve test edilebilir olmasını sağlar.

## 9. Encapsulation: İçerideki Karmaşıklığı Gizle

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/6.webp)

Kapsülleme, bir nesnenin dışarıdan erişilebilirliğini sınırlandırarak, iç işleyişini gizler. Gerçek hayattan bir örnek verecek olursak; bir arabayı sürerken motorun nasıl çalıştığını bilmeniz gerekmez, sadece direksiyonu ve gaz pedalını kullanarak istediğiniz yere gidebilirsiniz. Yazılımda da, sınıfların iç yapısının dışarıya açılmaması, kodun güvenli ve yönetilebilir olmasını sağlar.

## 10. Refactoring: Eskisini Yenile, Daha İyisini Yap

![](../gorsel/10-adimda-yazilim-gelistirme-prensipleri-kaliteyi-arttirin/7.webp)

Refaktoring, yazılımda mevcut kodun iyileştirilmesi sürecidir. Örneğin, bir evin içini yeniden dekore ettiğinizi düşünün. Eski mobilyaları atmak yerine, onları restore ederek modern bir görünüme kavuşturabilirsiniz. Yazılımda da, var olan kodu performansı artırmak ya da daha okunabilir hale getirmek için refaktoring yaparak yenileyebilirsiniz.

## Sonuç

Kodlama prensipleri, yazılım geliştiricilerin daha verimli ve sürdürülebilir projeler üretmesini sağlar. Her prensip, kodunuzu daha temiz, esnek ve dayanıklı hale getirmek için önemli bir rol oynar. Gerçek hayattan basit örneklerle açıkladığımız bu prensipler, sadece teorik bilgiler değil, aynı zamanda günlük yazılım geliştirme hayatında da uygulanması gereken stratejilerdir. Unutmayın, kaliteli yazılım geliştirme, sağlam temeller üzerine inşa edilen bir yapıdır. Prensipler ise bu yapının temelleridir.

## Kaynaklar

1. **Robert C. Martin — Clean Code: A Handbook of Agile Software Craftsmanship**\
   Yazılım dünyasında kod yazma sanatını en iyi şekilde ele alan bu kitap, SOLID prensiplerini ve diğer kodlama prensiplerini anlamak ve uygulamak için harika bir kaynaktır.
2. **Martin Fowler — Refactoring: Improving the Design of Existing Code**\
   Refactoring sürecini ve kodun nasıl iyileştirileceğini anlatan bu kaynak, temiz kod yazma ve mevcut kodu optimize etme konusunda faydalıdır.
3. **Michael Feathers — Working Effectively with Legacy Code**\
   Bu kitap, eski kodlarla çalışırken karşılaşılan zorlukları ele alır ve kodlama prensiplerini mevcut projelere entegre etmek için stratejiler sunar.
4. **Robert C. Martin — The Principles of OOD (Object-Oriented Design)**\
   SOLID prensiplerinin ayrıntılı olarak anlatıldığı bu makale, nesne yönelimli tasarımın temel ilkelerini anlamak için harika bir referanstır.
5. **Steve McConnell — Code Complete: A Practical Handbook of Software Construction**\
   Yazılım tasarımı ve kodlama üzerine kapsamlı bir rehber. Yazılım projelerinde kaliteyi artırmaya yönelik pratik ipuçları sunar.
6. **Kent Beck — Test Driven Development: By Example**\
   Test odaklı geliştirme yaklaşımı ile birlikte yazılımda daha sürdürülebilir kod yazma yöntemlerini öğrenmek için faydalı bir kaynak.
7. **Eric Evans — Domain-Driven Design: Tackling Complexity in the Heart of Software**\
   Modülerlik ve yazılım tasarımında karmaşıklığı yönetmek üzerine kapsamlı bilgiler içerir. Domain-Driven Design kavramı üzerinden kodun yapısını iyileştirmeyi anlatır.
8. **Sandi Metz — Practical Object-Oriented Design in Ruby**\
   Ruby ile yazılmış olsa da, bu kitap yazılım tasarımı prensiplerini anlama ve uygulama konusunda oldukça değerli bir referanstır. Özellikle KISS, DRY gibi prensipleri derinlemesine ele alır.
9. **Uncle Bob’s Blog — The Clean Code Blog**\
   Robert C. Martin’in blog yazıları, yazılım geliştirme prensipleri üzerine düşünceler ve pratik ipuçları sunar.
