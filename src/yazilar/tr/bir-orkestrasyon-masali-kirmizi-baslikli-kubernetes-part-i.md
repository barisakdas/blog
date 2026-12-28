---
baslik: "Bir Orkestrasyon Masalı: Kırmızı Başlıklı Kubernetes (Part I)"
tarih: 2024-07-16
ozet: "Bir zamanlar, yazılım geliştirme dünyasında, devasa uygulamaların çalıştığı ve birbirinden bağımsız olarak yönetilen sunucuların hüküm sürdüğü bir diyar vardı."
konu: bulut
---

Bir zamanlar, yazılım geliştirme dünyasında, devasa uygulamaların çalıştığı ve birbirinden bağımsız olarak yönetilen sunucuların hüküm sürdüğü bir diyar vardı. Bu diyar, geliştiricilerin kabusları ve sistem yöneticilerinin bitmeyen mesaileriyle doluydu. Tam bu sırada, bu zorluğun ortasında, Kubernetes adında bir kahraman doğdu. İşte, Kubernetes’in destansı çıkış hikayesi ve modern yazılım dünyasını nasıl değiştirdiğine dair bir masal…

## Bölüm 1: Eski Dünyanın Zorlukları

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/1.webp)

### 1.1 Monolitik Uygulamalar ve Sabit Altyapılar

Bu masal diyarında, yazılım dünyasında uygulamalar genellikle monolitik yapıda inşa edilirdi. Bu devasa yazılım yığınları, tek bir kod tabanında birleşmiş pek çok farklı işlevi barındırırdı. Bir e-ticaret sitesi düşünün; ürün yönetimi, sipariş işleme, kullanıcı hesapları ve ödeme sistemleri gibi birçok işlev tek bir dev uygulamada toplanırdı. Bu tür monolitik uygulamalar, geliştirme ve bakım süreçlerini oldukça zorlaştırırdı.

Monolitik yapılar, geliştiricilerin üzerinde büyük bir yük oluştururdu. Uygulamanın bir bölümünde yapılan küçük bir değişiklik bile, tüm sistemi etkileyebilir ve geniş kapsamlı test gerektirebilirdi. Herhangi bir hata, tüm sistemi çökertebilir ve bu da kullanıcılar için büyük sorunlar yaratabilirdi. Geliştirme süreçleri yavaş ve hantal olurdu, çünkü her yeni özellik ya da düzeltme, büyük bir kod tabanında yapılmak zorundaydı.

### 1.2 Yüksek Donanım Maliyetleri

Bu devasa uygulamaların çalıştırılması için güçlü ve pahalı donanımlara ihtiyaç duyulurdu. Her yeni uygulama veya güncelleme, genellikle yeni sunucular ve donanım gerektirirdi. Bu da krallıklar için büyük maliyetler anlamına gelirdi. Üstelik, bu donanımların yönetimi ve bakımı da ayrı bir uzmanlık gerektirirdi. Veri merkezlerinin yönetimi, enerji tüketimi ve fiziksel güvenlik gibi konular, krallıklar için büyük bir operasyonel yük oluştururdu.

### 1.3 Manuel Dağıtım ve Yükseltme Süreçleri

Uygulamaların dağıtımı ve yükseltmeleri, genellikle manuel süreçlerle yapılırdı. Bu, insan hatalarına açık ve zaman alıcı bir süreçti. Bir uygulamanın yeni bir sürümünü yayına almak, günler hatta haftalar sürebilirdi. Herhangi bir sorun çıktığında, geri dönüş yapmak zor ve zahmetli olurdu. Manuel süreçler, hata olasılığını artırır ve geliştiricilerin sürekli olarak sistem üzerinde çalışmasını gerektirirdi.

Örneğin, bir finansal hizmetler krallığı, yeni bir bankacılık uygulamasını yayına almak istediğinde, sistem yöneticileri günlerce çalışarak sunucuları hazırlamak, yazılımları yüklemek ve konfigürasyonları yapmak zorunda kalırlardı. Bu süreçte, herhangi bir küçük hata, büyük sorunlara yol açabilir ve müşteri memnuniyetsizliğine neden olabilirdi.

### 1.4 Ölçeklenebilirlik Sorunları

Monolitik uygulamaların bir diğer büyük sorunu ise ölçeklenebilirlikti. Trafik arttığında veya talep patladığında, tüm uygulamanın performansı etkilenirdi. Uygulamayı ölçeklemek, genellikle yeni donanımlar eklemek anlamına gelirdi ki bu da maliyetli ve zaman alıcı bir süreçti. Ayrıca, tüm uygulamayı ölçeklemek zorunda kalmak, verimliliği düşürürdü. Örneğin, sadece bir ödeme hizmeti modülünün daha fazla kaynağa ihtiyacı olduğunda, tüm uygulamayı ölçeklemek zorunda kalmak, kaynak israfına yol açardı.

### 1.5 Bağımlılıklar ve Entegrasyon Zorlukları

Uygulamaların farklı bileşenleri arasında sıkı bağımlılıklar olurdu. Bu bağımlılıklar, geliştirme ve bakım süreçlerini daha da zorlaştırırdı. Bir bileşende yapılan değişiklik, diğer bileşenleri de etkileyebilir ve entegrasyon sorunlarına yol açabilirdi. Bu durum, özellikle büyük ve karmaşık sistemlerde ciddi sorunlar yaratırdı.

Bir sigorta krallığı vardı; poliçe yönetimi, hasar işleme ve müşteri yönetimi gibi farklı işlevleri entegre etmek zorunda olan bir sistem. Bu sistemde yapılan bir değişiklik, diğer tüm bileşenleri etkileyebilir ve ciddi entegrasyon sorunlarına yol açabilirdi.

## Bölüm 2: Kubernetes’in Doğuşu

Bu diyarın oldukça görkemli Google adında büyük bir teknoloji krallığı vardı. Bu krallık, dünyanın dört bir yanındaki kullanıcılarına hizmet sunmak için devasa veri merkezlerine sahipti. Ancak, bu veri merkezlerini yönetmek, devasa bir ejderhayı zapt etmek kadar zordu. Neyse ki, Google’ın bilgelerinden oluşan bir grup mühendis, Borg adını verdikleri bir orkestrasyon sistemi geliştirdi. Borg, Google’ın altyapısını yönetmeyi ve uygulamalarını daha verimli bir şekilde çalıştırmayı başardı. Ancak, bu güçlü araç sadece Google’ın sınırları içinde kullanılabiliyordu.

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/2.webp)

### 2.1 Google’ın Gizli Silahı: Borg

Google, Borg’u kullanarak büyük bir başarı elde etti. Borg, Google’ın devasa altyapısını yönetmek için geliştirdiği özel bir orkestrasyon sistemiydi. Borg, uygulamaların verimli bir şekilde dağıtılmasını, yönetilmesini ve ölçeklendirilmesini sağlıyordu. Bu sayede, Google mühendisleri uygulamalarını hızlı ve güvenilir bir şekilde çalıştırabiliyor, sistemlerini kolayca ölçekleyebiliyordu. Ancak, Borg kapalı bir sistemdi ve sadece Google’ın iç ihtiyaçlarına yönelik olarak tasarlanmıştı.

Borg’un gücü, Google’ın uygulamalarını dünya çapında hızlı ve güvenilir bir şekilde sunmasını sağlıyordu. Örneğin, YouTube’un bir videosunu izlediğinizde, Borg arka planda bu videoyu en hızlı şekilde size ulaştırmak için çalışıyordu. Ancak, bu gücün dış dünyaya açılması gerekiyordu.

### 2.2 Twitter’ın Tercihi: Mesos

Bu sırada, başka bir büyük teknoloji krallığı olan Twitter da kendi zorluklarıyla mücadele ediyordu. Twitter, dünya çapında milyonlarca kullanıcıya anlık mesajlar sunmak zorundaydı. Aradığı aracı, Kaliforniya Üniversitesi’nin Berkeley’deki bilgelerinin bir araştırma projesi olarak başlattığı Mesos’ta buldu. Mesos, büyük ölçekli uygulamaların yönetimini kolaylaştıran esnek ve güçlü bir araçtı. Twitter, 2010’da Mesos’u kullanmaya başladı ve servislerini onun üzerinde çalıştırmak için Aurora adında kendi aracını geliştirdi.

Mesos, Borg’un aksine dış dünyaya açıktı. Açık kaynaklı bir Apache projesiydi ve başka krallıklar da ondan yararlanıyordu. Örneğin, Airbnb büyük ölçekli veri işleme işlerini yürüten Hadoop ve Spark’ı Mesos üzerinde çalıştırıyordu. Google’ın bilgelerinin elinde ise yılların Borg tecrübesi vardı ve bu tecrübe hâlâ krallığın duvarları arkasındaydı.

### 2.3 Google’ın Yeni Vizyonu: Kubernetes

Google’ın bilgeleri, Borg’un gücünü daha geniş bir kitleye ulaştırmak için yeni bir proje başlatmaya karar verdiler. Bu yeni projenin adı, denizcilerin kılavuzu anlamına gelen “Kubernetes” olacaktı. Kubernetes, Borg’dan edindikleri tecrübelerle, ancak daha esnek ve kullanıcı dostu olacak şekilde tasarlandı. Kubernetes’in temel amacı, uygulamaların ve hizmetlerin taşınabilirliğini ve ölçeklenebilirliğini artırmaktı. Ve en önemlisi, Kubernetes açık kaynaklı olacaktı, böylece dünya çapındaki geliştiriciler projeye katkıda bulunabilecekti.

## Bölüm 3: Kubernetes’in Farklılıkları ve Yenilikleri

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/3.webp)

### 3.1 Yenilik Rüzgarları: Kubernetes’in Temel Farklılıkları

Bu süregelen yıllarda yazılım dünyasında, eski orkestrasyon sistemlerinin sınırları içerisinde yaşayan geliştiriciler vardı. Ancak, bir gün yeni bir kahraman doğdu: Kubernetes. Bu kahraman, yazılım dünyasında devrim yaratacak yenilikler getirdi ve geliştiricilerin hayatını kökten değiştirdi.

### 3.2 Açık Kaynak ve Topluluk Desteği

Kubernetes’in en büyük sihirlerinden biri, onun açık kaynaklı olmasıydı. Google, bu güçlü aracı dünyaya sunarak, binlerce geliştiricinin katkılarıyla onun büyümesine olanak tanıdı. Bu, Kubernetes’in hızla popülerleşmesine ve inovasyonun kapılarını açmasına sebep oldu. Topluluk desteği sayesinde, Kubernetes her geçen gün daha da güçlü ve esnek hale geldi.

### 3.3 Taşınabilirlik: Her Yerde Aynı Güç

Kubernetes, hiçbir bulut sağlayıcısına bağımlı değildi. Google Cloud, AWS, Azure gibi farklı platformlarda sorunsuzca çalışabiliyordu. Bu özellik, geliştiricilere büyük bir özgürlük sundu. Örneğin, bir oyun geliştirme krallığı, sunucularını hem kendi veri merkezinde hem de çeşitli bulut sağlayıcılarında çalıştırmak istediğinde, Kubernetes’in gücü sayesinde bu geçişleri kolayca yapabiliyordu. Böylece, oyun sunucuları her zaman en iyi performansı sergiliyor ve oyunculara kesintisiz bir deneyim sunuyordu.

### 3.4 Esneklik ve Mikro Hizmet Mimarisi

Kubernetes, mikro hizmet mimarisine dayalı uygulamaları kolayca yönetmeyi sağladı. Bu, uygulamaların daha modüler ve yönetilebilir olmasını sağladı. Bir sağlık teknolojisi krallığı, hastane yönetim sistemini mikro hizmet mimarisi ile geliştirdiğinde, her bir modülü bağımsız olarak güncelleyebiliyor ve yönetebiliyordu. Bu sayede, sistem her zaman en güncel ve güvenilir oluyordu.

### 3.5 Otomatik Ölçeklendirme ve Kendini İyileştirme

Kubernetes, yük arttığında otomatik olarak ölçeklenebiliyordu. Bu, uygulamaların performansını koruyarak, kullanıcı deneyimini iyileştiriyordu. Ayrıca, Kubernetes kendini iyileştirme yeteneklerine sahipti. Bir bileşen arızalandığında, Kubernetes otomatik olarak bu bileşeni yeniden başlatarak, sistemin sürekli çalışmasını sağlıyordu. Örneğin, büyük bir indirim kampanyası başlatan bir e-ticaret sitesi, Kubernetes sayesinde artan trafiği sorunsuzca yönetebiliyordu.

### 3.6 Konteynerleştirme: Uygulamaların Sihirli Kapsülleri

Kubernetes, konteyner teknolojisini kullanarak uygulamaların daha taşınabilir ve izolasyonlu hale gelmesini sağladı. Konteynerler, uygulamaları ve bağımlılıklarını bir arada tutarak, her ortamda aynı şekilde çalışabilmelerini sağladı. Bir finansal hizmetler krallığı, yeni bir ödeme sistemi geliştirdiğinde, bu sistemi konteynerler içinde paketleyerek her ortamda aynı şekilde çalıştırabiliyordu. Bu, geliştirme, test ve üretim ortamları arasında tutarlılığı sağladı ve hataları en aza indirdi.

### 3.7 Sürekli Entegrasyon ve Dağıtım (CI/CD)

Kubernetes, CI/CD süreçlerini daha verimli hale getirdi. Uygulamaların yeni sürümleri hızlıca yayına alınabilir ve geri dönüşler kolayca yapılabilirdi. Bu, geliştirme hızını artırdı ve hataların daha hızlı tespit edilip düzeltilmesini sağladı. Bir medya krallığı, haber uygulamasını sürekli güncelleyerek kullanıcılarına en yeni içerikleri sunmak istiyordu. Kubernetes sayesinde, geliştiriciler yeni özellikleri hızla test edebiliyor ve hatasız bir şekilde yayına alabiliyordu.

### 3.8 Kaynak Verimliliği: Akıllı Kaynak Yönetimi

Kubernetes, kaynakların daha verimli kullanılmasını sağladı. Uygulamalar, ihtiyaç duydukları kaynakları dinamik olarak alabilir ve serbest bırakabilirdi. Bu, maliyetlerin azaltılmasına ve performansın artırılmasına yardımcı oldu. Örneğin, büyük veri analizleri yapan bir reklam teknolojisi krallığı, Kubernetes sayesinde analiz işlemleri için gerekli kaynakları dinamik olarak ayarlayarak, maliyetlerini düşürdü ve performansını artırdı.

Böylece Kubernetes, yazılım dünyasında bir efsane haline geldi. Geliştiricilere sunduğu bu sihirli özellikler sayesinde, modern yazılım geliştirme dünyasında devrim yarattı ve yenilik rüzgarlarını estirdi.

## Bölüm 4: Kubernetes’in Yükselişi

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/4.webp)

### 4.1 Küçük Adımlarla Büyük Başarılar

Kubernetes, küçük adımlarla büyük başarılar elde etmeye başladı. 2013’ün sonbaharında, Google’ın Borg’u tanıyan küçük bir mühendis ekibi açık kaynaklı bir orkestrasyon sistemi için kolları sıvadı. 6 Haziran 2014’te Kubernetes’in ilk kodu GitHub’a gönderildi ve proje birkaç gün sonra dünyaya duyuruldu. Google kendi işlerini Borg ile yürütmeyi sürdürürken, Kubernetes baştan beri herkesin gözü önünde büyüdü. İlk kararlı sürüm olan 1.0, 21 Temmuz 2015’te yayımlandı. İşte bu adımlarla, Kubernetes’in büyülü yolculuğu gerçekten başladı.

### 4.2 Topluluk Desteği ve Hızlı Gelişim

Kubernetes’in açık kaynak olarak duyurulması, tüm krallıklarda büyük bir heyecan yarattı. Sihirli ellere sahip geliştiriciler, Kubernetes’in sağladığı esneklik ve taşınabilirlik özelliklerini keşfetmeye başladılar. Kubernetes, kısa sürede geniş bir bilgeler topluluğu tarafından benimsendi ve desteklendi. Bu topluluk, Kubernetes’e yeni özellikler ekleyerek ve hataları düzelterek projenin hızla gelişmesini sağladı.

Topluluğun katkıları, Kubernetes’in hızla olgunlaşmasına ve yeni yetenekler kazanmasına yardımcı oldu. Örneğin, Kubernetes’in ölçeklenebilirlik özellikleri, topluluğun katkılarıyla daha da geliştirildi. Otomatik iyileştirme yetenekleri, uygulamaların daha güvenilir ve dayanıklı olmasını sağladı. Bu, Kubernetes’in sadece büyük teknoloji devleri değil, aynı zamanda küçük ve orta ölçekli işletmeler tarafından da benimsenmesini sağladı.

### 4.3 Büyük Krallıkların Benimsemesi

Kubernetes, kısa sürede büyük krallıklar tarafından da benimsendi. Örneğin, IBM, Red Hat ve Microsoft gibi teknoloji krallıkları, Kubernetes’i kendi platformlarına entegre etmeye başladılar. Bu krallıklar, Kubernetes’in sağladığı esneklik ve taşınabilirlik sayesinde, müşterilerine daha iyi hizmetler sunabildiler.

IBM, Red Hat OpenShift adlı platformunda Kubernetes’i kullanarak müşterilerine daha güçlü ve esnek bir konteyner yönetim çözümü sundu. Microsoft, Azure Kubernetes Service (AKS) ile bulut tabanlı Kubernetes hizmetleri sunarak müşterilerinin uygulamalarını daha kolay ve hızlı bir şekilde yönetmelerini sağladı. Bu büyük krallıkların desteği, Kubernetes’in popülaritesini daha da artırdı ve dünya çapında yaygınlaşmasını sağladı.

### 4.4 Kullanım Alanlarının Genişlemesi

Kubernetes’in yükselişi, onun kullanım alanlarının da genişlemesini sağladı. Artık sadece web uygulamaları değil, veri işleme, makine öğrenimi, IoT ve daha birçok alanda Kubernetes kullanılmaya başlandı. Kubernetes’in esnek yapısı, farklı alanlarda ve farklı ihtiyaçlara uygun çözümler sunmasını sağladı.

Örneğin, bir finansal hizmetler krallığı, Kubernetes’i kullanarak büyük veri analizlerini ve makine öğrenimi modellerini daha verimli bir şekilde çalıştırabildi. Bu, krallığın müşterilerine daha hızlı ve doğru hizmetler sunmasını sağladı. Aynı şekilde, bir sağlık teknolojisi krallığı, Kubernetes sayesinde hasta verilerini güvenli bir şekilde yönetebildi ve analitik araçlarını daha etkili kullanabildi.

### 4.5 Teknoloji Dünyasında Standart Haline Gelmesi

Kubernetes, kısa sürede teknoloji dünyasında bir standart haline geldi. Artık, yeni bir uygulama geliştiren birçok krallık, Kubernetes’i tercih ediyordu. Bunun nedeni, Kubernetes’in sağladığı esneklik, ölçeklenebilirlik ve taşınabilirlik özellikleriydi. Kubernetes, geliştiricilerin uygulamalarını daha hızlı ve güvenilir bir şekilde dağıtmalarını sağladı.

Bununla birlikte, Kubernetes’in ekosistemi de hızla büyüdü. Helm, Istio, Prometheus gibi ünlü büyücüler, Kubernetes ile entegre olarak daha güçlü ve kapsamlı çözümler sunmaya başladı. Bu büyücüler, Kubernetes kullanıcılarının işlerini daha da kolaylaştırdı ve Kubernetes’in benimsenmesini artırdı.

### 4.6 Gerçek Dünya Örnekleri

Kubernetes’in başarısı, birçok gerçek dünya örneğiyle kanıtlandı. Örneğin, Airbnb, Kubernetes’i kullanarak dünya çapındaki kullanıcılarına hızlı ve güvenilir bir hizmet sunabildi. Airbnb’nin altyapısı, Kubernetes sayesinde büyük trafik dalgalanmalarına kolayca uyum sağlayabildi ve kullanıcı deneyimini iyileştirdi.

Benzer şekilde, Spotify, Kubernetes’i kullanarak müzik akış hizmetlerini daha verimli hale getirdi. Spotify’ın mühendisleri, Kubernetes sayesinde yeni özellikleri hızlıca test edebildi ve kullanıcılarına kesintisiz bir müzik deneyimi sunabildi.

### 4.7 Geleceğe Bakış

Kubernetes’in yükselişi, yazılım dünyasında büyük bir devrimin habercisiydi. Kubernetes, geliştiricilere ve krallıklara daha esnek, taşınabilir ve ölçeklenebilir çözümler sunarak, modern uygulama geliştirme ve dağıtım süreçlerini kökten değiştirdi. Kubernetes’in sunduğu yenilikler, yazılım dünyasında yeni bir çağ başlattı ve gelecekte daha da büyük başarılara imza atmasını sağladı.

## To Be Continued

![](../gorsel/bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-i/5.webp)

Hikayenin devamı için lütfen ikinci makaleye devam ediniz.

## Serideki Diğer Yazılar

- [Bir Orkestrasyon Masalı: Kırmızı Başlıklı Kubernetes (Part II)](../bir-orkestrasyon-masali-kirmizi-baslikli-kubernetes-part-ii/)
