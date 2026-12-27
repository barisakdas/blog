---
baslik: "Mikroservis ve Modern Altyapı Dünyası 4: Veri Trafiği"
tarih: 2023-03-11
ozet: "Çok büyük sistemlerde veri trafiği nasıl yönetilir? GeoDNS ve Anycast IP."
konu: mimari
---

Bir önceki yazımıda servis odaklı mimari ile ilgili temel bilgiler vermeye çalışmıştık. Bu yazımızda ise ileride sıkça kullanacağımız bazı kavramlara değineceğiz.

## 1. Çok Büyük Sistemlerde Veri Trafiği Nasıl Yönetilir?

Bazı uygulamalar çok büyük bir kullanıcı havuzuna hizmet vermektedir. Bu tip uygulamalar dünyanın bir çok yerinde veri merkezleri kurarlar. Buradaki asıl amaç RTT(*Rounttrip Time*) süresi sorununa çözüm bulmaktır. Bunu da şu şekilde örnekleyelim. Örneğin çok popüler bir video izleme sitesine giriş yapmak için istek attınız. Ve yaptığınız bu istek arka planda bir ip ye karşılık gelen servise gidecek (DNS mantığının nasıl çalıştığını anlatmıştık).

Kullanıcılardan gelen istekleri tek bir servisin karşılayabilmesi gerçekten zor bir durum ortaya çıkarır ve yönetilemez bir trafiğe neden olur. Bu durumda bu gelen isteklerin ölçeklenebilmesi gereklidir. Bir kullanıcı istek yaptığında bu istek kendisine en yakın veri merkezindeki server servisine iletilmelidir ki en hızlı şekilde istenen içerik sunulabilsin. Bunuda kullanıcının ip sindeki ülke bilgisinden alarak yönetmek için bazı teknolojilerden bahsedeceğiz. Ama buradaki asıl amacımız yapılan isteğin size en yakındaki sunucudan cevaplanması ve bu sayede en hızlı şekilde cevap alabilmemiz.

## 2. GeoDNS Nedir?

GeoDNS, dns sorgularında ülkeye göre sonuç döndürmek için kullanılan bir servistir. Daha basitçe söylemek gerekirse konuma bağlı trafik yönetimi için kullanılır. Bir istek geldiğinde ilk olarak dns server üzerinden geçer. Her bir isteğe göre en yakındaki dns kaydına yönlendirme sağlanıyor.

![Ülkelere göre dns dağıtılması](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-4-veri-trafigi/1.webp)
*Ülkelere göre dns dağıtılması*

Bu sistem her ne kadar güzel gibi görünsede sorunlarla karşılaştığımızda eksikleri görülmektedir. Örneğin, büyük bir uygulama kullanıyoruz ve bu uygulamanın 5 ayrı ülkede veri merkezleri var. A ülkesinden gelen istek GeoDNS ile 2 numaralı veri merkezine yönlendiriliyor ve en hızlı hizmet sunulmuş oluyor. Eğer ki bu 2 numaralı veri merkezi hizmet veremez duruma geldiğinde uygulama geliştiricilerinin A ülkesindeki kullanıcıyı diğer 4 merkezden birisine yönlendirmesi gerekir. Bunu yapmak içinde dns kayıtlarının değiştirilmesi gerekiyor. Ama dns kayıtları bir çok yerde(servis sağlayıcı, taryıcı vb.) uzun süreler boyunca cache’lenebildiği için hizmet dışı kalan serverın yerine yenisini yönlendirmek pek mümkün olmuyor.

## 3. AnyCast IP Nedir?

AnyCast IP, GeoDNS’e alternatif olarak kullanılan tekniklerden birisidir. Amaç yine geodns te olduğu gibi kullanıcıyı en yakın servera yönlendirmektir. Anycast tekniğinde aynı [IP adresi](https://tr.wikipedia.org/wiki/IP_adresi) genellikle farklı coğrafi konumlardaki birden fazla [sunucuya](https://tr.wikipedia.org/wiki/Sunucu_%28bili%C5%9Fim%29) ya da cihaza atanır. Yönlendirme protokolleri bu IP hedefli istekleri kendi çalışma prensiplerine göre en iyi rotada bulunan sunucuya iletir.

![Anycast Yöntemi ile Dns Yönlendirme](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-4-veri-trafigi/2.webp)
*Anycast Yöntemi ile Dns Yönlendirme*

AnyCast IP tekniğinde herhangi bir sunucunun çökmesi durumunda dns değişikliği yapmak zorunda kalmazsınız. Çalışma mekanizması gereği kendi içerisinde kurduğu otonom internetlerin kendi aralarında yaptığı anlaşmaları güncelleyerek sorunu çözebilirsiniz. Daha fazla detaylı bilgi bizim kullanacağımız işlerde gerekli olmayacaktır. Ama yine de başka kaynaklardan detaylara erişebilirsiniz.

## 4. Hangi Tekniği Kullanmalıyız?

Büyük sistemler genelde bu iki tekniği aynı anda kullanmayı tercih ediyor. Birisi sorunu çözmezse diğeri işe yarayabilir mantığıyla.

Bu makalemizde büyük sistemlerdeki dns yönlendirme ve ölçeklemelere dair bir fikir oluşması açısından bilgi vermek istedik.
