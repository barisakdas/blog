---
baslik: "Mikroservis ve Modern Altyapı Dünyası 5: Ölçekleme"
tarih: 2023-03-11
ozet: "Dikey ve yatay ölçekleme arasındaki fark, hangisinin ne zaman tercih edileceği."
konu: mimari
---

Bir önceki yazımıda büyük servislerde dns ölçeklemeleri için kullanılan tekniklere örnek vermeye çalışmıştık. Bu yazımızda ise ileride sıkça kullanacağımız bazı kavramlara değineceğiz.

## 1. Altyapı Ölçekleme Nedir?

Günümüzde teknoloji geliştikçe uygulamalara erişim eskiye oranla çok daha hızlı artmaya başladı. Bir çok büyük teknoloji firması ürünlerini daha fazla kullanıcıya en optimal hızlarda sunmaya çalışıyor. Bu işlemler sırasında uygulamaların da gereksinimleri aynı oranda belkide daha fazla artmaya başladı. Bu gibi durumlarda uygulamalar için istenen ek isteklerin geliştirilmesi zor bir hale gelmeye başlar. Bu esnekliğin kaybolduğu çizgi artık ölçeklenebilirliğin sınırı kabul edilir. İstekler istendiği kadar hızlı cevaplanamaz, geliştirme maliyetleri normalin üstüne çıkar ve yönetme ile ilgili sorunlar ile karşı karşıya kalındığında çalışan sistem üzerinde bir takım değişiklikler yapmak mecburi hale gelir. Bu değişiklikler yazılım dünyasında ölçekleme olarak adlandırılır.

## 2. Ölçekleme Tipleri Nelerdir?

Yukarıda anlattığımız sorunları yaşayan uygulamalar ya da projeler günün sonunda bir takım çözümler üretme yoluna girerler. Ellerindeki sistemi bir çok parametreye bağlı olarak güçlendirmek için stratejiler ortaya koyabilirler. Genel olarak iki tip ölçekleme modeli tercih edilir. Yatay ölçekleme, dikey ölçekleme. Bu modellerden birisi seçilirken doğru ya da yanlış kavramı yoktur. Eldeki şartlara en uygun şekilde bir model seçilmelidir. Bazı durumlarda yatay, bazı durumlarda ise dikey ölçekleme modelinin kullanılması daha doğrudur.

## 3. Dikey Ölçekleme Nedir?

Dikey ölçekleme modeli, uygulamanızın çalıştığı makineye daha fazla kaynak ekleme veya daha büyük makineler kullanılmasını savunan bir ölçekleme modelidir. Kullanılan makineye genellikle cpu, disk gibi donanımlar eklenerek büyütülebilmesi veya büyütülme işlemi yapılamayacak şartlar varsa daha büyük bir makine tercih edilmesi gerektiğine dikkat çeken bir modeldir. Eğer ki bulut ortamlarda çalışıyorsanız daha yüksek özelliklerde bir makine seçmek de yine bir dikey ölçekleme işlemidir.

Dikey ölçekleme modelinin getirdiği bazı problemler mevcuttur. En başta arttırılacak olan donanımların maliyeti. Çünkü donanım yükseltmek maliyetli bir işlemdir. Buna rağmen bir çok endüstride ciddi olarak tercih edilebildiğini görebilirsiniz.

## 4. Yatay Ölçekleme Nedir?

Yatay ölçekleme modeli, uygulamanızın çalıştığı makine sayısının arttırılmasını veya uygulamanın replikalarının(kopyalarının) saysısının arttırılmasını savunan modeldir. Bu modelde asıl yapılan iş klonlama işlemidir.

![Yatay ve Dikey Ölçekleme](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-5-olcekleme/1.webp)
*Yatay ve Dikey Ölçekleme*

## 5. Ölçekleme Modelleri Nasıl Tercih Edilir?

Model tercihi sırasında karar mekanizmasının ilgilendiği en önemli parametrelerden birisi maliyettir. Yani eğer ki sizin sisteminizin istenen aşamaya gelmesi için gereken donanım maliyeti geliştirici maliyetinden fazla ise yatay ölçeklemeyi tercih etmek daha mantıklı bir senaryo gibi görünebilir. Ama tabi sistem büyümeye devam ettiği sürece bu model ne kadar sürdürülebilirdir bu da bir diğer kriter. Fiziksel büyümenin bir sınırının olduğunu bilmek ve buna uygun karar almak gereklidir. Eğer ki uygulamanız bir fiziksel sunucularda barındırılıyorsa eklenecek donanımlar size kısa bir süre için rahatlama sağlayacaktır. Yani bir kaç donanım ekleme işleminden sonra uygulamanız hızlanıyorsa yapılan iş mantıklıdır. Ama yinede bu donanımların temin edilmesi, parçaların arasındaki uyum gibi parametrelerde işin içine girebilmektedir. Farz edelim ki bulut ortamında çalışan bir uygulamanız var. Bulut ortamı size fiziksel ortamlarda daha fazla esneklik ve seçenek tanıyor olsa bile ne yazık ki onunda bir sınırı var. Mesela 100 ve üzerinde çekirdek üzerinde bir cpu talebiniz varsa bunu bulut ortamda bulmanız günümüz şartlarında ne yazık ki mümkün değil(*En fazla 96 çekirdek var*). Bunu fiziksel ortamda bulmak şuan ki teknolojide buluta oranla çok daha düşük bir ihtimal. Hatta bilinen kaynakların böyle bir desteği vermesi mümkün değildir. Ama yinede bu sınırlara çıkılmadan yapılacak dikey arttırımlar size geliştirme maliyetinin üstünde bir fiyat çıkartıyorsa ve yönetimsel olarak sınırların uygulamanız için yeterli olduğuna karar veriyorsanız yatay ölçekleme modeli tam da size göre bir model olabilir. Genelde büyük ve karmaşık uygulamalarda sıkça tercih edildiğini görebilirsiniz.

Ama çok büyük sistemlerde ve anlık trafiği çok fazla olan bir uygulamaya sahip olduğunuzu düşünelim. Bir ölçekleme modeline karar vermeniz gerektiğinin farkındasınız ama uygulamanız o kadar kapsamlı ve büyük ki küçük parçalara ayırmak ya da kodu inceleyip optimize etme işlemiz çok büyük maliyetlere mal oluyorsa burada artık -sınırlar dahilinde- dikey ölçeklemenin size daha makul göründüğünü söyleyebiliriz.

Günün sonunda bir çok şirket kendi içlerindeki bir çok parça için iki modeli de kullanmaktadır. Ülkemizde ise döviz kurununda önemli olduğunu unutmamak gereklidir :)

Bu yazımızda altyapımızı nasıl ölçekleyebileceğimizi ve ölçekleme modellerini anlattık. Bir sonraki yazımızda container mimarisine giriş yapacağız.
