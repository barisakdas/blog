---
baslik: "Mikroservis ve Modern Alt Yapı Dünyasına Giriş"
tarih: 2023-03-11
ozet: "Bu yazı serisinde yazılım dünyasında büyük sistemlerin nasıl çalıştığını, kurulurken nerelere dikkat edildiğini ve ne gibi detayların önem arz ettiğini sizlerle paylaşmaya çalışacağım."
konu: mimari
---

Bu yazı serisinde yazılım dünyasında büyük sistemlerin nasıl çalıştığını, kurulurken nerelere dikkat edildiğini ve ne gibi detayların önem arz ettiğini sizlerle paylaşmaya çalışacağım.

Öncelikle bir projeye başlarken mimariye nasıl karar verileceğini seçmek işin en önemli kısmını oluşturuyor. Monolit dediğimiz, tek bir solution altında kuracağımız bir mimari mi seçeceğiz yoksa birden fazla küçük projelerin belirli yollarla beraber çalıştığı mikroservis yapısını mı. Bu mimariler seçilirken doğru ve yanlış yoktur. Yani projeler mutlaka mikroservislerden oluşması gerekiyor gibi bir kanaate girmek çok da doğru bir yaklaşım değildir. Asıl dikkat edilmesi gereken şey projemizin büyüklüğü ve içeride kullanacağımız komponentlerin birbirlerine ne kadar bağlı olduğudur. Bir proje tek bir yapıyı basitçe taşıyacak ve detaylıca bölünemeyecek gibiyse, yani birden fazla servise parçalanamayacak kadar ilişkiler birbirine bağlı ise ve çok büyük bir proje değilse mimari seçiminde monolit bir mimari kurmak mantıklı olabilir. Çünkü mikroservis mimarisi ileride anlatacağımız gibi kolaylıklar getirirken yönetimini de monolite göre biraz daha karmaşık hale getirecektir.

![Monolit — Mikroservis Mimarileri](../gorsel/mikroservis-ve-modern-alt-yapi-dunyasina-giris/1.webp)
*Monolit — Mikroservis Mimarileri*

## Modern Altyapı Kavramı Nedir? Neleri İçerir?

Modern altyapı dediğimiz kavram aslında günümüzde büyük şirketlerin ve büyük web sitelerinin kullandığı mimarilerin genel adıdır. Modern altyapı kavramlarına başlamak için bilmemiz gereken ilk detay bu yapının bileşenleridir. Modern altyapının temelini mikroservisler oluşturmaktadır. Daha sonrasındaki konteynır(container), kubernetes, serverless ve devops gibi kültürel kavramlar aslında bizi mikroservis dünyasına daha hızlı adapte etmek ve işlerimizi kolaylaştırmak için ortaya çıkmış kavramlardır. Günün sonunda amacımız bulut üzerinde çalışan bir altyapı oluşturmak. Bulut sistemler aslında ülkemizde çokça anlaşılan ve tam anlamıyla kullanılan bir kavram değil ne yazık ki. Bir çok alanda sadece hosting için kullanılıyor olsada bulut sistemlerin gücü bunlarla sınırlı değil. Modern altyapıyı çalıştırabilir halde tutabilmek için DevOps ve SRE kültürlerini de iyi bilmek gereklidir.

## Client — Server Kavramı Nedir?

Mikroservis mimarilerine başlarken öğrenmemiz gereken en önemli başlangıç noktası Client-Server yapısıdır. Client-Server yapısı bir istek alan ve istek alan en az iki servisten oluşmaktadır. Örneğin siz herhangi bir websitesinde bir arama yaptığınızda siz client websitesi ise server durumunda hizmet verir. Client ve Server arasındaki temel fark ise request-reponse(talep-cevap) ilişkisidir. Eğer ki bir servis request oluşturup bu requesti başka bir servise gönderiyorsa burada client olarak çalışıyor demektir. Diğer bir yandan bir servis request alıp geriye response dönüyorsa da server olarak hizmet veriyor demektir. Burada server dediğimiz kavramları donanımsal server olarak nitelendirmemize gerek yoktur. Yani illa bir server makinesi olması gerekmeden herhangi bir uygulama bile server olabilir. Lakin yine de client ve server kavramları birbirinden bu kadar keskin ayrılmıyor. Yani bir servis aynı zamanda hem client hemde server olarak hizmet verebilir. Örneğin ileride sıkça değineceğimiz BFF yapısında bunu sıkça görebiliriz. Ya da daha basitçe açıklamak gerekirse sizin bir bilgiye edinmek için gittiğiniz web sitesi arayüzü sizden gelen requesti arkada çalışan servise gönderdiği için client durumunda çalışır. Requesti alan server servisi ise herhangi bir şey için başka bir servise istek atıp cevap alıyorsa bu ilişkide de client olarak hizmet verir. Yani kullanıcının tek bir istek silsilesinde bir servis hem client hemde server olarak çalışabilir. Büyük mimarilerde çok sık karşılaştığımız bu durum bize server ve client’ın keskin çizgilerle ayrılmadığını gösterir. Basitçe Client-Server yapısını bu şekilde izah edebiliriz.

![Client-Server Modeli](../gorsel/mikroservis-ve-modern-alt-yapi-dunyasina-giris/2.webp)
*Client-Server Modeli*

## Server Uygulamasına İstek Nasıl Yapılır?

Client olarak hizmet veren bir servis server hizmeti veren bir diğer servise bağlanacağı zaman o servisin aslında nerede olduğunu, nerede çalıştığını, ip adresleri üzerinden bilebilir. Bir istek attığınızda doğru yere gitmesini sağlayan bu ip adresleri ile sizin servisinizi buluşturan yapıya ise DNS denir. Detaylıca DNS nedir ya da internet nasıl çalışır gibi kavramlara daha sonraki başka makalelerde girmeyi hedefliyorum.

Günün sonunda bir client uygulaması servis adresine istek atar ve o servis adresi arka tarafta bir ip adresine yönlendirilir. Böyle istek doğru servera iletilmiş olur.

![](../gorsel/mikroservis-ve-modern-alt-yapi-dunyasina-giris/3.webp)

## Haberleşme Protokolleri Nelerdir?

Birden fazla servisin birbirleri ile konuştuğundan, istek atıp cevap aldığından bahsettik. Birbirlerini nasıl tanıdıklarını, dns in ne olduğunu basitçe anlattık. Şimdi ise sıkça karşımıza çıkan bu servislerin hangi protokolleri kullanarak haberleştiklerinden bahsedelim.

Network protokolleri dediğimiz bu kavramlar aslında bir ağ üzerindeki servislerin(bilgisayar da diyebilirsiniz) iletişimini yöneten kurallar dizisidir. İki servisin bir ağ üzerinde aynı dili konuşmadan iletişim kurma şansı yoktur. Ve bu servisler için ortak bir protokol uygulanması gerekliliği vardır. Çünkü her servisin kendine ait kuralları olsaydı diğer servisler ile haberleşmesi mümkün olamayacaktı. O yüzden ortak bir kural setleri oluşturuldu ve tüm servislerin ortak bir platformda buluşmasını sağlandı. OSI (Open System Interconnection) protokolleri 7 katmandan oluşmakta ve uluslararası olarak en çok kabul edilen protokoller durumundadır.

![](../gorsel/mikroservis-ve-modern-alt-yapi-dunyasina-giris/4.webp)

OSI’ın katmanlarında bizi asıl ilgilendiren detay 7. katman ve bu katmanın bağlı olduğu 3–4. katmanlar. 7. katman uygulama katmanı olarak isimlendirilir ve onun için hazırlanmış protokoller bulunur. Örneğin http, ftp, smtp vb. 3 ve 4. katmanları ise sırasıyla network ve tranport protokollerini barındırır. (tcp, udp gibi.)

Uygulama katmanına geri dönersek bir çok uygulamanın haberleşme altyapısı olan http yi görebiliriz. Http tcp üzerine kurulmuş bir protokoldür. Diğer bir protokol ise hem tcp hemde udp üzerine kurulu olan ve asıl işi client ve serverlar arasında bir protokol uygulamak olan DNS protokolüdür.

Bu uygulama protokolleri üzerine de protokoller inşa etmek mümkündür. Örneğin http protokolü üzerine inşa edilen grpc gibi.

Uygulama katmanında şuan için işimize yarayacak bilgiler bunlar. Mikroservislerin haberleşmesinde, dataların taşınmasında kullanılacak bu protokolleri bilmemiz daha sonra kuracağımız sistemleri anlamamız açısından oldukça önemlidir.

Bu yazımızda altyapı mimarilerine giriş yaptık. Server-Client yapısını, isteklerin nasıl gittiğini, servislerin birbirini nasıl tanıdığını ve haberleşme için kullanılan protokolleri anlattık. Bir sonraki yazımızda ise mikroservis haberleşmesinin güvenliği(tls, https) gibi konularla başlayarak altyapı üzerinde devam edeceğiz.
