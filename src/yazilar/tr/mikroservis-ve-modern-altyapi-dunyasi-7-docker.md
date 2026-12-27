---
baslik: "Mikroservis ve Modern Altyapı Dünyası 7: Docker"
tarih: 2023-03-11
ozet: "Docker image, Docker Compose ve Docker Registry kavramları."
konu: bulut
---

Bir önceki yazımızda konteynır mimarisinin temellerini anlatmaya çalışmıştık. Konteynır teknolojisine doğrudan girmeden önce bilinmesi gerektiğini düşündüğüm bir çok detaya yer vermeye çalıştım. Bu yazımızda ise popüler container runtime araçlarından olan Docker hakkında bilgiler vermeyi amaçlıyorum.

## 1. Docker Nedir?

Konteynır mimarisinde bir linux işletim sistemi çekirdeği üzerinde konteynırların nasıl oluşutulduğunu anlatmıştık. Bu konteynır oluşturma işlemlerini bizim yerimize yapan `container runtime` uygulamaları mevcuttur. Docker bu container runtime uygulamarının en popüler ve gelişmiş olanlarından bir tanesidir.

Docker projelerden imagelar hazırlamak, imageları deploy etmek, container oluşturmak gibi bir çok işlemi kolaylıkla yapmamızı sağlayan ve günün sonunda bir işlem olarak çalışan bir uygulamadır.

Docker komutlarını tek tek açıklamak uzun sürecektir. Ama sizler için bir kaç önemli docker komutunu açıklayabiliriz. Öncelikle terminalinize `docker help` yazdığınızda aşağıda da göreceğiniz gibi docker sizlere tüm komutları yanlarında açıklamalarıyla getirecektir.

![Docker İçerisindeki Bazı Komutlar](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-7-docker/1.webp)
*Docker İçerisindeki Bazı Komutlar*

En sık kullandığımız bazı komutlar şunlardır.

- RUN: Konteynırları ayağa kaldırmak için kullanılır,
- BUILD: Bir uygulamanın image ını almak için kullanılır,
- LOGS: Konteynır içerisindeki logları görebilmemizi sağlar,
- RM: Konteynırları silmemizi sağlar,
- RMI: Image ları silmek için kullanırız,
- IMAGES: İçerideki image ları listeler
- EXEC: Bir konteynırın içerisine girmemizi sağlar.

## 2. Docker Image Kavramı Nedir?

Image kavramı basitçe anlatılmak gerekirse, bir uygulamayı ayağa kaldırırken kullanmamız gereken kütüphane, başka bir uygulama gibi ihtiyacımız olan şeyler varsa bunları tek bir seferde uygulamamızla beraber kurmamızı sağlayan yapılardır. Aslında arka planda linuxun sıkıştırılmış dosyaları olarak tutulur. Docker bu image dosyalarını kendi bildiği gibi okuyabilir ve yazabilir olduğundan basit komutlarla uygulamaları image haline getirebilir veya image lardan yeni uygulamalar deploy edebilirsiniz.

## 3. Docker Image Nasıl Oluşturulur?

Docker üzerinde image üretebilmek için bazı yollar mevcuttur. Öğreğin bir projeyi Dockerfile yardımıyla hızlıca image haline getirebilirsiniz. Bir dockerfile dosyasını Docker uygulaması anlayacak ve size bir uygulama image dosyası oluşturacaktır. Dockerfile dosyası bir uygulamanın nasıl inşa edileceğini anlattığımız kod satırlarıdır diyebiliriz.

![Bir Node.Js uygulaması için Dockerfile Örneği](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-7-docker/2.webp)
*Bir Node.Js uygulaması için Dockerfile Örneği*

Dockerfile dosyası oluştururken öncelikle ilk satıra uygulamamızın çalışması için gereken base image ismini yazıyoruz. Buradaki base image bizim çalışacağımız ortamı ve gereklilikleri bizim yerimize container içine ekleyecektir. `hub.docker.com` adresinden tüm resmi image ları ve taglarını görebilirsiniz. Her bir base image üzerine kurulan imagelar katmanlar şeklinde yükselerek başka bir projede base image olarak kullanılabilir.

Örnekte göreceğiniz gibi bir Node.Js uygulamamız var ve bu uygulama base olarak node:17-alpine image ını kullanıyor.

İkinci satırda uygulamamızın klasör yapısını içinde barındıracağı bir `app` isimli klasör oluşturuyoruz. Hemen ardından istediğimiz dosyayı(örnekte package\*json dosyaları alınmış) bu ilgili klasöre kopyalayan komutu göreceksiniz. Hemen ardından bizim package.json dosyamızda yer alan ve projenin çalışması için kurulması gereken kütüphaneleri çalıştıracak bir komutu görebilirsiniz. Bu RUN komutu bizim terminal üzerinde çalıştırdığımız herhangi bir komutu rahatlıkla çalıştırmamızı sağlayacaktır.

Daha sonra projemizdeki tüm komutları ilgili klasöre kopyalayabilmek için `COPY . .` komutunu kullanıyoruz. Buradaki ilk nokta bizim içinde bulunduğumuz klasörede yer alan tüm dosyaları taşımak/kopyalamak istediğimiz anlamına geliyor. Diğer nokta ise yeni oluşturduğumuz klasörün içerisine göndereceğimizi yani hedef dosya yolunu gösteriyor.

Gereklilikleri ve dosyaları hazırladığımıza göre projemizi çalıştıracak komutu RUN komutumuz ile kullnabiliriz. Bu sayede işlemlerimiz bittiğinde projemiz çalışabilecektir. En alttaki CMD komutu bizim hangi dosyası çalıştıracağımızı gösteriyor. index.js dosyası açılışta kullanılacak ilk dosya olacağından onun ismini oraya yazıyoruz.

## 4. Docker Compose Kavramı Nedir?

Docker ile konteynır oluşturmanın bir diğer yoluda compose yaml dosyalarını kullanmaktır. Yaml kavramını bilmeyenler için json ve xml gibi bir formatlayıcı olarak düşünebilirsiniz. Çok daha kolay, veri tiplerini otomatik olarak algılayan ve dil bağımsız bir yazım şeklidir. Dosya uzantısı olarak .yaml veya .yml olarak görebilirsiniz.

Yine bir örnek compose dosyası alalım ve üstünden devam edelim.

![Redis ve Web Uygulaması için DockerCompose Örneği](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-7-docker/3.webp)
*Redis ve Web Uygulaması için DockerCompose Örneği*

Bir compose.yaml dosyası oluşturacağımız zaman ilk dikkat etmemiz gereken şey derleme sırasında nasıl bir yapı kullanacağı gösterdiğimiz `version` tag idir. Bu version yaml formatının anlaşılmasını sağlar.

Diğer bir önemli nokta ise yaml dosyalarında iç içe bazı veriler yazmanız için boşluklara dikkat etmeniz gereklidir. Yani json dosyalarındaki gibi limitsiz olarak boşluk kullanmayız.

Daha sonrasında yaml içerisinde kullanmayı planladığımız servisleri içeriye yazıyoruz. Service komutunu version ile aynı seviyede yazdıktan sonra 2 tane boşluk bırakarak içerisine bir veri ekliyoruz. İlk oluşmasını istediğimiz servisi örnekte `web` olduğunu görebilirsiniz. Daha sonra o web servisi için yazmamız gereken propertyleri yazıyoruz. Build, ports, volumes gibi kavramları ekleyebilirsiniz. Daha sonrasında web ile aynı seviyede diğer servislerimizi aynı formatta yazıyoruz.

Hazırladığımız bir compose.yaml dosyasını çalıştırmak için docker üzerindeki `docker-compose up ./app` komutunu çalıştırabilirsiniz. Bu komut eğer ki oluşturmadıysanız sizin uygulamalarınıza özel bir network oluşturacak ve daha sonrasında sizden yaml içerisinde gelen ayarlar ile istediğiniz uygulamaları oluşturacaktır.

Eğer ki işlemleriniz bitti ve compose ile oluşturduğunuz her şeyi silmek istiyorsanız ise `docker-compose down ./app` diyerek app klasörü içerisindeki compose.yaml ile gelen uygulama ve networkleri silebilirsiniz.

## 5. Docker Registry Nedir?

Konteynır mimarisi kullandığımızda ürettiğimiz farklı image dosyalarını bir yerde tutmak ve versiyonlamak isteriz. Bu imageları tutmamızı sağlayan yapılara *image reposiyory* denir. Docker kendi üzerinde image dosyalarını tutmak için default olarak `hub.docker.com` image repository sini kullanmaktadır. Bu image repositoryler içerisinde profesyonel ve amatör tüm image larınızı ekleyebilir veya işinize yaran image dosyasını istediğiniz tag ile kullanabilirsiniz.

![Docker Hub Üzerinde Ngix Image Bilgileri](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-7-docker/4.webp)
*Docker Hub Üzerinde Ngix Image Bilgileri*

Bu yazımızda günümüzde bir yazılım geliştirisinin mutlaka bilmesi gereken bir konteynır runtime uygulaması olan Docker’dan bahsettik. Bir sonraki makalemizde konteynır yönetiminde yaşanan durumları anlatmaya çalışacağız.
