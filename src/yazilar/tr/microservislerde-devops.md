---
baslik: "Microservislerde DevOps"
tarih: 2024-01-20
ozet: "Günümüzde, yazılım geliştirme ve operasyon ekipleri arasındaki işbirliği giderek daha önemli hale geliyor."
konu: bulut
---

Günümüzde, yazılım geliştirme ve operasyon ekipleri arasındaki işbirliği giderek daha önemli hale geliyor. Bu işbirliği, geliştirme süreçlerini hızlandırmak, güvenilirlik ve performansı artırmak için kritik bir rol oynuyor. Microservis mimarisi, bu işbirliğini desteklemek ve büyük ölçekli uygulamalarda daha etkili olmak için geliştirilen bir yaklaşım olarak ön plana çıkıyor. Bu yazıda, Microservislerde DevOps’un ne olduğunu, neden önemli olduğunu ve nasıl uygulandığını keşfedeceğiz.

![](../gorsel/microservislerde-devops/1.webp)

## Microservis Nedir?

Microservis mimarisi, büyük monolitik uygulamaların yerine, küçük, bağımsız, ölçeklenebilir ve birbirleriyle entegre edilebilen servislerin kullanılmasını savunan bir yaklaşımdır. Her bir servis, belirli bir işlevselliği gerçekleştirir ve genellikle farklı programlama dilleri veya teknolojilerle geliştirilebilir. Bu, ekiplerin belirli bir servisi bağımsız olarak geliştirmelerine ve dağıtmalarına olanak tanır.

## DevOps Nedir?

DevOps, geliştirme (Development) ve operasyon (Operations) kelimelerinin birleşiminden oluşan bir kültür ve işbirliği modelidir. Bu model, yazılım geliştirme ve operasyon ekiplerinin bir araya gelerek sürekli entegrasyon, sürekli teslimat, ve sürekli dağıtım gibi pratikleri benimsemesini sağlar. Temel hedef, yazılımın daha hızlı ve güvenilir bir şekilde teslim edilmesidir.

![](../gorsel/microservislerde-devops/2.webp)

## Microservislerde DevOps Nasıl Uygulanır?

## Sürekli Entegrasyon ve Sürekli Teslimat (CI/CD)

*1. Sürekli Entegrasyon (CI)*

Sürekli Entegrasyon (Continuous Integration), yazılım geliştirme sürecindeki farklı parçaların sürekli olarak birleştirilip test edilmesini içeren bir uygulama geliştirme pratiğidir. Bu süreç, geliştiricilerin kodlarını sık sık birleştikleri ve bu birleştirmenin otomatik olarak test edildiği bir ortamı içerir. Temel hedef, geliştiricilerin kodlarını günlük veya daha sık aralıklarla birleştirmelerini teşvik ederek yazılım sürecinin sürekli olarak güncel ve işlevsel olmasını sağlamaktır.

Örnek: Diyelim ki bir e-ticaret uygulaması üzerinde çalışıyorsunuz ve yeni bir özellik eklemek istiyorsunuz. Bu özellik için bir geliştirici ekibi ve bir test ekibi bulunmaktadır. Her geliştirici, kendi özellik geliştirmesini tamamladığında, bu kodu paylaşılan bir depoya (repository) gönderir. CI süreci bu depodaki değişiklikleri algılar, otomatik olarak birleştirir ve ardından bir dizi otomatik testi çalıştırır. Eğer tüm testler başarılı olursa, bu kodun ana (master) dalına birleştirilmesine izin verilir. Bu, her geliştiricinin kodunun sürekli olarak entegre edilmesini sağlar.

*2. Sürekli Teslimat (CD)*

Sürekli Teslimat (Continuous Delivery), yazılım geliştirme sürecinin bir sonraki adımıdır. CI sürecinden geçen her değişiklik, otomatik testlerden başarıyla geçerse, bu değişikliklerin bir prodüksiyon ortamına sorunsuz bir şekilde teslim edilmesini içerir. Sürekli Teslimat, geliştirilen özelliklerin hızlı bir şekilde kullanıcılara ulaştırılmasını sağlar.

Örnek: E-ticaret uygulamasındaki yeni özellik, CI sürecinden başarıyla geçtikten sonra, bu özellik otomatik olarak prodüksiyon ortamına teslim edilir. Bu süreçte manuel bir müdahale olmaz. Kullanıcılar, bu yeni özelliği hemen kullanmaya başlayabilirler. Bu, geliştiricilerin ve operasyon ekibinin yazılımın canlı ortama sorunsuz bir şekilde teslim edilmesini otomatik olarak yönetmelerini sağlar.

Bu örnekler, Sürekli Entegrasyon ve Sürekli Teslimatın nasıl çalıştığını daha iyi anlamanıza yardımcı olabilir. Bu uygulamalar, yazılım geliştirme sürecini daha hızlı, güvenilir ve esnek hale getirerek ekipler arasındaki işbirliğini artırır.

![](../gorsel/microservislerde-devops/3.webp)

## Otomatikleştirme

Otomatikleştirme, yazılım geliştirme ve operasyon süreçlerinin tekrarlanabilir ve hata olasılığını azaltacak şekilde otomatik araçlar ve iş akışları ile yönetilmesidir. Bu, manuel işlemlerin azaltılması ve tekrar eden görevlerin otomatik hale getirilmesi yoluyla süreçlerin daha hızlı ve güvenilir hale gelmesini sağlar.

*1. Dağıtım Otomasyonu*

Otomatikleştirmenin önemli bir yönü, yazılımın geliştirme aşamasından prodüksiyon ortamına kadar olan dağıtım süreçlerinin otomatikleştirilmesidir. Bu, yazılımın hızlı bir şekilde canlıya alınmasını ve kullanıcılara sunulmasını sağlar.

Örnek: E-ticaret uygulamanızda bir güncelleme yapmak istediğinizi düşünün. Otomatikleştirilmiş bir dağıtım süreci, bu güncellemeyi test ortamından başlayarak otomatik olarak geçirir. Eğer güncelleme tüm testleri başarıyla geçerse, otomatik olarak prodüksiyon ortamına dağıtılır. Bu süreçte manuel bir müdahale gerekmez ve güncelleme hızlı bir şekilde kullanıcılara ulaşır.

![](../gorsel/microservislerde-devops/4.webp)

*2. Test Otomasyonu*

Yazılım geliştirme sürecinde yapılan testlerin birçoğu tekrarlanabilir nitelikte olabilir. Bu noktada test otomasyonu devreye girer. Test otomasyonu, kod değişikliklerini otomatik olarak test ederek hataların erken tespitini ve yazılımın kalitesini artırır.

Örnek: Bir mikroservisin kodunda bir değişiklik yapıldığında, test otomasyon araçları bu değişikliği algılar ve önceden tanımlanmış test senaryolarını otomatik olarak çalıştırarak kodun doğru çalışıp çalışmadığını kontrol eder. Eğer her şey yolunda giderse, bu değişiklik bir sonraki dağıtım sürecine entegre edilir.

![](../gorsel/microservislerde-devops/5.webp)

*3. Altyapı Otomasyonu*

Yazılım uygulamalarının çalışması için gerekli olan altyapıyı yönetmek de otomatikleştirmenin bir parçasıdır. Altyapı otomasyonu, sunucu konfigürasyonlarından ağ yapılandırmalarına kadar birçok görevi otomatikleştirerek hızlı ve güvenilir bir altyapı sağlar.

Örnek: Bir yeni mikroservis eklemek istediğinizde, altyapı otomasyon araçları bu servisin çalışması için gerekli olan sunucu kaynaklarını ve konfigürasyonları otomatik olarak oluşturabilir. Bu, yeni bir mikroservisin hızlı bir şekilde devreye alınmasını sağlar.

Bu örnekler, otomatikleştirmenin yazılım geliştirme sürecindeki çeşitli aşamalarda nasıl kullanılabileceğini gösterir. Otomatikleştirme, süreçleri hızlandırır, hataları minimize eder ve ekiplerin daha fazla odaklanmasına olanak tanır.

![](../gorsel/microservislerde-devops/6.webp)

## İzleme ve Geri Bildirim

İzleme ve geri bildirim, yazılım uygulamalarının performansını, güvenilirliğini ve kullanılabilirliğini değerlendirmek için kullanılan bir dizi araç ve süreçleri içerir. Bu, operasyon ekiplerinin uygulamanın canlı ortamdaki durumunu sürekli olarak gözlemlemelerine ve geliştirme ekiplerinin yazılımın performansını anlamalarına olanak tanır. İzleme ve geri bildirim, sorunların hızlı bir şekilde tespit edilmesini ve düzeltilmesini sağlar.

*1. Performans İzleme*

Performans izleme, uygulamanın hızını, tepki sürelerini ve kaynak kullanımını izlemeyi içerir. Bu, kullanıcı deneyimini etkileyen performans sorunlarını tespit etmek için önemlidir.

Örnek: E-ticaret uygulamanızdaki bir mikroservisin tepki sürelerini izleyerek, kullanıcıların taleplerine hızlı bir şekilde yanıt verip vermediğini değerlendirebilirsiniz. Eğer bir mikroservisin yanıt süreleri beklenenden uzunsa, bu durumu tespit ederek sorunu çözebilir ve kullanıcı deneyimini iyileştirebilirsiniz.

![](../gorsel/microservislerde-devops/7.webp)

*2. Hata İzleme*

Hata izleme, uygulamada meydana gelen hataları belirlemeyi ve bu hataların nedenlerini anlamayı içerir. Bu, yazılımın kararlılığını artırmak ve hataları hızlı bir şekilde gidermek için önemlidir.

Örnek: Bir kullanıcı bir ödeme işlemi sırasında bir hata alıyorsa, hata izleme araçları bu hatayı otomatik olarak tespit eder ve ilgili ekip üyelerine bildirim gönderir. Bu sayede ekip, hatayı hızlı bir şekilde anlar ve düzeltici önlemleri alabilir.

![](../gorsel/microservislerde-devops/8.webp)

*3. Kullanım İzleme*

Kullanım izleme, uygulamanın hangi özelliklerinin kullanıldığını ve hangi kullanıcıların uygulamayı ne sıklıkta kullandığını takip etmeyi içerir. Bu, popüler özellikleri belirlemek ve gereksiz özellikleri optimize etmek için kullanılır.

Örnek: E-ticaret uygulamanızda belirli bir ürün kategorisinin diğerlerine göre daha az ilgi gördüğünü fark ederseniz, bu kategori üzerinde yapılan işlemleri ve kullanıcı etkileşimlerini izleyerek, kullanıcıların neden bu kategoriyi tercih etmediklerini anlayabilir ve gerekirse iyileştirmeler yapabilirsiniz.

İzleme ve geri bildirim, ekiplere uygulamanın performansını sürekli olarak değerlendirme ve iyileştirme fırsatı sunar. Bu süreç, kullanıcı memnuniyetini artırmak, hataları hızlıca çözmek ve uygulamanın genel sağlığını güvence altına almak için kritiktir.

![](../gorsel/microservislerde-devops/9.webp)

## Örnek Senaryo: Bir E-Ticaret Uygulamasında Microservislerde DevOps

Diyelim ki bir e-ticaret şirketi, müşterilerine daha iyi bir alışveriş deneyimi sunmak amacıyla uygulamasını geliştirmek istiyor. Bu şirket, geliştirdiği e-ticaret uygulamasını Microservis mimarisi ile yeniden yapılandırmaya karar vermiştir. Bu süreçte, Microservislerde DevOps prensiplerini kullanarak yazılım geliştirme ve operasyon süreçlerini optimize etmeyi planlamaktadır.

*Adım 1: Sürekli Entegrasyon (CI)*

Geliştirici ekipleri, yeni bir özellik eklemeye karar verir. Örneğin, müşterilere ürün önerileri sunan bir özellik eklemek istiyorlar. Her geliştirici, bu özelliği kendi bağımsız mikroservisi üzerinde geliştirir. Geliştirme süreci boyunca her bir geliştirici, yazdığı kodları paylaşılan bir depoya düzenli olarak gönderir.

CI süreci bu depodaki her değişikliği algılar. Otomatik olarak başlatılan bir dizi test, yeni kodun eski kodlarla uyumlu olduğunu ve uygulamanın genel performansını etkilemediğini kontrol eder. Eğer testler başarılı olursa, bu yeni özellik içeren mikroservis ana koda entegre edilir.

*Adım 2: Sürekli Teslimat (CD)*

Başarıyla entegre edilen mikroservis, sürekli teslimat sürecine girer. Bu süreçte, mikroservis otomatik olarak canlı ortama teslim edilir. CD süreci, yeni özelliğin hemen kullanıma açılmasını sağlar. Bu sayede, müşterilere daha hızlı bir şekilde yeni özellikler sunulabilir.

*Adım 3: Otomatikleştirme*

Operasyon ekibi, altyapı otomasyonu araçları kullanarak bu yeni özelliği desteklemek için gerekli olan sunucu kaynaklarını ve konfigürasyonları otomatik olarak oluşturur. Bu sayede, yeni özellik canlıya alındığında altyapı otomatik olarak uyarlanır.

*Adım 4: İzleme ve Geri Bildirim*

Yeni özellik canlıya alındıktan sonra, performans izleme araçları kullanılarak bu özelliğin kullanımı ve etkileşimi izlenir. Müşterilerin yeni özelliği nasıl kullandığı, tepki süreleri ve olası hatalar sürekli olarak takip edilir. Bu bilgiler, geliştirici ve operasyon ekiplerine geri bildirim sağlar. Eğer bir sorun tespit edilirse, ekipler hızla müdahale edebilir ve gerekli düzeltmeleri yapabilir.

Bu senaryo, bir e-ticaret uygulamasında Microservislerde DevOps’un nasıl uygulanabileceğini göstermektedir. Bu yaklaşım, hızlı geliştirme, sürekli teslimat ve sürekli iyileştirme prensiplerini benimseyerek ekipler arasında işbirliğini artırır ve müşteri memnuniyetini maksimize eder.

## Sonuç

Microservislerde DevOps, yazılım geliştirme ve operasyon ekipleri arasında işbirliğini artıran, sürekli iyileştirme prensiplerini benimseyen ve hızlı teslimatı hedefleyen bir yaklaşımdır. Bu makalede, bir e-ticaret uygulaması üzerinden Microservislerde DevOps’u anlatan bir senaryo üzerinden bu konseptin nasıl çalıştığını gördük. Sürekli entegrasyon, sürekli teslimat, otomatikleştirme ve izleme gibi prensipler, yazılım süreçlerini optimize etmek ve uygulamanın güvenilirliğini artırmak için kullanılır.

Microservislerde DevOps’un benimsenmesi, ekiplerin daha hızlı yanıt vermesini, hataların hızla düzeltilmesini ve müşteri taleplerine daha çabuk cevap verilmesini mümkün kılar. Bu yaklaşımın başarılı bir şekilde uygulanması, iş süreçlerini daha etkili ve verimli hale getirir, aynı zamanda yazılım uygulamalarının daha güvenilir olmasına katkıda bulunur.

## Kaynaklar

1. Fowler, M. (2014). “Microservices: A Definition of This New Architectural Term.” [https://martinfowler.com/articles/microservices.html](https://martinfowler.com/articles/microservices.html)
2. Humble, J., & Farley, D. (2011). “Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation.” Addison-Wesley.
3. Kim, G., Debois, P., Willis, J., & Humble, J. (2016). “The DevOps Handbook: How to Create World-Class Agility, Reliability, & Security in Technology Organizations.” IT Revolution Press.

Bu kaynaklar, Microservislerde DevOps konseptini daha derinlemesine anlamak ve bu yaklaşımı uygulamak isteyenler için faydalı bilgiler sunmaktadır.
