---
baslik: "Mikroservis ve Modern Altyapı Dünyası 2: Mikroservisler Arası Haberleşme"
tarih: 2023-03-11
ozet: "Haberleşme güvenliği, TLS ve bir isteğin izlediği yol."
konu: mimari
---

Daha önceki yazımızda modern altyapı dünyasına basitçe bir giriş yapmış ve bazı kavramları açıklamıştık. Buradan bir önceki makalemize ulaşabilirsiniz.

## 1. Haberleşme Güvenliği Nedir?

Servislerin haberleşmesi konusunda iki tip güvenlik sorunu vardır. Bunlar servislerin arasındaki haberleşmenin güvenliği ve hangi servislerin hangi servislerle haberleşme yapabileceğinin belirlendiği güvenliklerdir.

Örneğin siz bir client üzerinden server servisine istek gönderdiniz. Ve bu isteğe yolda kötü niyetli birisi erişip isteğinizi okumak istedi (*Man-in-the-Middle*). Bu tip durumlarda araya girebilen herkes bu isteği ve dönen cevabı rahatlıkla okuyabilir. Ya da diğer bir açıdan bakacak olursak, sizin bir client servisiniz bir server servisinize istek atarak bazı bilgiler ediniyor olsun. Peki sizinkinden başka bir client servisi de aynı şekilde sizin server servisinize istek atarsa server servisiniz o isteğe de cevap verecek mi? Ya da vermeli midir.

Bu tip haberleşme güvenliğini tehlikeye sokan durumları çözmek için bazı şifreleme sistemleri geliştirilmiştir. Bu şifrelemeyi sağlayan arkadaşın adı ise TSL (*Transport Layer Security*). Tls basitçe anlatmak gerekirse iki çeşit hizmet sunuyor. Servisler arasındaki trafiği şifreleme ve servislerin kimliklerini doğrulama.

Tls client servisinden çıkan ve server servisine giden, ya da tam tersi, trafiği şifreliyor ve araya girilse bile bu şifre algoritması bilinmediği için okunamıyor. Ve sizi herhangi bir servise erişmek istediğinizde bu servisin kimliğini bilebiliyorsunuz. Yani başka bir servis sizi aldatamıyor.

![Client — Server Arasında TLS](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-2-haberlesme/1.webp)
*Client — Server Arasında TLS*

## 2. Güvenli İletişim Nasıl Sağlanıyor?

Güvenliğimizi sağlayan Tls protokolü en temelde iki şekilde kullanılmaktadır.

İlk şekli bir client servisinin herhangi bir server servisi üzerine yaptığı trafiği public olsa bile şifreleyerek bilgilerin güvenliğini sağlar.

Diğer şekil ise servislerin arasındaki iletişimi karşılıklı olarak şifreler ve bu sayede servisler gelen isteğin kimden geldiğini görebilir. Örneğin bir A servisimiz ve B servisimiz C servisine istek atıyor olsun. Eğer ki bu servislerden herhangi birisi diğer iki servis arasındaki iletişimi veya trafiği görebiliyorsa burada size bir güvenlik açığı doğacaktır. Bu güvenlik açığı için servislerin halka açık (public) olmasına gerek yoktur. Dışarıya kapalı herhangi bir makinede bile beraber barındıklarını düşünürsek bu senaryo gerçekleşebilecektir. Bu durumda ise Tls her servisin kendi arasındaki iletişimini güvenli hale getirmek için isteklerin kimden geldiğini anlayabileceği bir yapı ortaya koyuyor. Bu yapı sayesinde A servisinden istek alan B servisi isteğin kimden geldiğini anlayabiliyor. Buna görede cevap verip vermeyeceğine karar verebilir. Bu yapıya da *\`Mutual Tls\`* denmektedir.

Burada artık hiçbir servis arasında Tls olmadan trafiğin olması kabul edilebilir değildir. Bu yüzden tüm mimarilerde güvenliği ön plana almak ve Tls protokolünü kullanmak zorundayız.

Tls in nasıl kurulduğu, nasıl yönetildiği ve zorlukları ile ilgili daha sonra başka bir makalede detaylarını anlatabiliriz. Ama şimdilik basitçe bu kavramları bilmek yeterli olacaktır.

![Mutual TLS](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-2-haberlesme/2.webp)
*Mutual TLS*

## 3. Haberleşmenin Yol Haritası Nedir?

Biz client servisimizden herhangi bir server servisine bir istek attığımızda arka planda çalışan bazı işlemler olur. Burada Roundtrip ve Handshake gibi kavramlara aşina olmak bizim haberleşme sistemini daha iyi anlamamız açısından önem arz etmektedir.

Rountrip kavramı aslında ağda iki uç nokta arasındaki iletişimi gösteren bir konsepttir. Bir noktadan diğer noktaya giden istek ve aynı yerden istek atan noktaya dönen talep sistemine rountrip denir. Bu istekler paketler üzerinden yapılır. Yani siz istek atarken bir paket gönderirsiniz ve size geri dönüşte yine bir paket döner. Bu olayın gerçekleşme süresine ise *Roundtrip Time* denir. Bir rountripi gözlemlemek için `ping` komutunu kullanabiliriz. Örneğin ulaşmak istediğimiz bir adrese ping isteğinde bulunursak bize bir süre dönecektir. Bu dönen süre gönderdiğimiz paketin karşıya ulaşma ve oradan geri dönme süresidir. Genellikle paketler gittikleri yollardan geri döndükleri için süreler giderken ve gelirken eşit olurlar.

Handshake dediğimiz kavram ise TCP konusunda çok sık kullanılan ve karşımıza çıkan bir kavramdır. Daha kolay anlaşılması açısından bir örnek ile açıklayalım.

Client servisi tarafından server servisine bir istek atılmak isteniyor. Roundtrip kavramını açıklarken bu isteklerin gidip gelen paketler olduğunu anlatmıştık. Fakat herhangi bir nedenden ötürü client servisinin isteği server servisine ulaşamayabilir. Ya da ulaşsa bile paketi gönderemeyebilir. Ulaşıp paketi de gönderdiğini farz edelim. Bu defa da server servisinden size bir paket gelmemiş olabilir. Bu gibi durumların önüne geçmek ve gereken kontrollerin eksiksiz sağlanması için 3 ayrı protokol ile iletişimin sağlıklı olması sağlanabilir. Bu yönteme *Three Way Handshake* denir.

![TCP 3 Way Handshake](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-2-haberlesme/3.webp)
*TCP 3 Way Handshake*

## 3. Rountrip Süreleri Nasıl Kısaltılıyor?

Google gibi büyük istekler alan şirketler(facebook vb.) dünyanın bir çok bölgesine kurduğu network noktaları ile (*Edge PoP denilen merkezler*) rountriplerin sisteme eklediği bağımlılıkları ortadan kaldırıyor. Bu işlemi bir örnek ile açıklayalım. Türkiye üzerindeki bir A servisi ABD üzerindeki bir B servisine istek atsın ve bu B servisine paketlerin gidip gelme süresi 100\*2 den 200 ms olsun. 3 Way Handshake yönteminde bu istek 3 defa tekrarlanacak ve toplamda 600 ms lik bir süre ortaya çıkacaktır. Bunun yerine B servisi Türkiyeye daha yakın bir alana bir Edge PoP noktası yerleştirir ve Tcp ve Tls isteklerinin bu noktaya gitmesini sağlar. Bu nokta Türkiyedeki A servisine daha yakın olduğu için gidip gelme süresi çok daha kısalır. Tcp ve Tls handshake işlemleri tamamlandıktan sonra A servisi doğrudan ABD üzerindeki B servisine gidip veriyi alabilir. Bu sayede toplam süre çok daha kısalmış olur.

![Google Edge PoP’ları](../gorsel/mikroservis-ve-modern-altyapi-dunyasi-2-haberlesme/4.webp)
*Google Edge PoP’ları*

## Sonuç

Bu yazımızda bir isteğin nasıl daha güvenli hale getirileceği ve istek ve cevabın nasıl bir yol haritasına sahip olduğunu basit hatlarıyla anlatmaya çalıştık. Bir sonraki yazımızda mikroservis mimarisine daha yakından bakmak ile ilgili bilgiler aktarmaya çalışacağız.
