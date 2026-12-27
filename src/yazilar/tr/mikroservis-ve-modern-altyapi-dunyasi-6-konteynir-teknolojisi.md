---
baslik: "Mikroservis ve Modern Altyapı Dünyası 6: Konteynır Teknolojisi"
tarih: 2023-03-11
ozet: "Konteynır teknolojisi nasıl geldi, namespace ve kaynak kısıtlaması nedir, sanal makineden farkı ne?"
konu: bulut
---

Bir önceki yazımızda altyapımızı nasıl ölçekleyebileceğimizi ve ölçekleme modellerini anlatmıştık. Bu yazımızda ise konteynır mimarisine detaylıca bir bakış atacağız. Bu mimariyi anlamamız için gereken bazı adımların detaylarını ve öncelerini anlatmaya çalışacağız. Bu yüzden direkt olarak konteynır ürünlerine bu yazıda geçmeyeceğimizi belirtmek isterim. Bu yazı biraz daha bu teknolojinin temeline inmek isteyenlere yol göstermeyi amaçlamaktadır.

## 1. Konteynır Nedir?

Eğer ki konteynır mimarisi hakkında hiç fikriniz yoksa *Ahmet Alp Balkan*’ın da anlattığı gibi şu şekilde örnek verebiliriz. \`*İphone telefonlarının içerisindeki uygulamalar nasıl bir sandbox içinde çalışıyorsa konteynırlarda aslında linux içerisinde tam olarak o şekilde çalışıyor.*\`

Konteynır dediğimiz kavram günün sonunda linux işletim sistemi üzerinde çalışan izole edilmiş bir processten ibaret. Bu izolasyonun nasıl sağlandığını aşağıda detaylıca anlatmaya çalışacağız.

## 2. Konteynır Teknolojisi Nasıl Geldi?

Konteynır mimarisinin kullanılmasının altında bir çok geçerli sebepler vardır. Ama asıl önemli olan soru neden böyle bir sisteme ihtiyacımız olduğudur. Normalde herhangi bir makinede bir uygulamanın çalışması demek o uygulamadaki kodların donanım ile haberleşmesi ve donanımları yönetmesi ile ortaya çıkar. Örnek vermek gerekirse bir medya oynatıcı uygulaması kullanıyorsak ya da geliştiriyorsak şunu biliriz ki bu uygulama makinenin ses ile ilgili donanımlarını harekete geçirir veya durdurur. Lakin bu kodları yazmak ve bu yönetimi sağlamak epeyce zahmetli ve karmaşık bir işlemdir. Yıllar içerisinde bu zahmetten bizi kurtaracak işletim sistemi denen sistemler geliştirilmiştir. Bu sistemin asıl amacı üstünde çalışacak olan yazılımla konuşarak donanımı yönetme misyonunu sahiplenmesidir. Böylece geliştirici donanımlar ile ilgili kodları geliştirmek zorunda kalmayacak.

Bir uygulama oluşturduk ve bu uygulamanın kullanılabilmesi için şu adımlara ihtiyacımız var. Bir fiziksel ya da sanal bir makine aldık. Üzerine bir işletim sistemi kurduk ve bu uygulamamızı burada çalışır hale getirdik. Zamanla bizim ikinci bir uygulamaya ihtiyacımız olduğunda aslında şu şekilde yaparak kullanabiliriz. İşletim sistemi kurduğumuz makine üzerine ikinci uygulamamızı çalışır konuma getirir ve kullanımına hızlıca başlayabiliriz. Ama bu durumda bu iki uygulama aynı sistemi paylaşacağından dolayı hem kaynak tüketimi, hem veri güvenliği gibi izole edilmesi gereken konuların getirdiği sorunlarla karşı karşıya kalırız. Bu durumda hemen yeni bir makine, yeni bir işletim sistemi ve hoop uygulama diğerinden izole şekilde kullanıma hazır. Uygulamalarımızın sayısı arttıkça bu yöntemi devam ettirmek zorunda kalacağımız aşikar. Her seferinde bir makine -*burada bir fiziksel makine üzerine birden fazla sanal makine de kurulabilir ama o da benzer işlemlerdir*- ve yeni bir işletim sistemi oluşturarak uygulamalarımızı izole olarak çalıştırabiliriz. Onlarca uygulamaya sahip olduğumuz senaryoda ise onlarca sayıda işletim sistemine sahip olan makineler kullanmamız ve bunları yönetmemiz gerektiğini rahatça anlayabiliriz.

O zaman aynı işletim sistemi içerisinde uygulamalarımızı izole olarak çalıştırabilseydik bu makineleri her seferinde oluşturmaya ihtiyacımız olmayacaktı. Geride bıraktığımız yıllarda Linux işletim sisteminin çekirdeğine iki özellik eklendi. Namespaces ve CGroups. Bu özelliklere biraz değinmemiz lazım.

## 2. Namespaces Özelliği Nedir?

Linux işletimin sisteminin temelinde konteynır diye bir kavram yoktur. Yani linux işletim sistemi olarak aslında bir konteynır mimarisi içermez. Bu sistemin yani konteynırların linux içerisinde çalışmasını sağlayan en önemli parçalarda birisi de namespaces özelliğidir. Linux bir işletim sistemi olduğu için içerisinde birden fazla process çalışabilir. Bir process yani işlemin nereleri görebileceğine karar veren yapıya `namespacing` yapısı denir. Bu yapı bir işlemin üzerinde çalıştığı işletim sistemine ait bilgileri, dosyaları veya diğer çalışan işlemleri görememesi ve onlara erişmemesini sağlar. Bunun mümkün olabilmesi içinde iki ayrı yardımcı teknoloji kullanmaktadır.

- Chroot
- UnShare

Bu teknolojilere biraz değinmemiz gerekirse, chroot teknolojisi tanımlandığı işleme bir üst klasör yapısı gösterir. Yani ulaşabileceği en üst klasör dizinini belirtir ev işlemin daha üstündeki bir klasör yapısına erişmesine engel olur. Yaklaşık 40–50 yıl önce linux işletim sistemine eklenmiş baya yaşlı bir teknolojidir.

Bir diğer arkadaşımız olan unshare teknolojisi ise chroota oranla çok daha sonra ortaya çıkan ve linux işletim sistemine özel olan bir teknolojidir. İşletim sistemi üzerinde bir işlem başlatıldığında bu işlemin erişim ve yönetim güçlerini kısıtlamaya yaran bir teknolojidir. Örnek vermek gerekirse bir A işleminin oluşturulduğunu varsayalım. Bu A işleminin diğer işlemleri görmemesini ve onlara erişmemesini, donanımlara erişmemesini ve onlar ile iletişime geçmemesini, işletim sistemine ait dosyalar gibi bir çok ilgisi dışındaki yerleri görememesini ve erişememesini sağlayan, bu kısıtları oluşturan teknolojidir. Bir işlemi unshare özelliğinden geçirirseniz o işlemi ana işlemden farklı bir namespace içerisinde çalıştırmış olursunuz.

Bu yapının asıl amacı oluşturulan işlemlerin aynı işletim sistemindeki diğer işlemlere zarar vermesinin önüne geçmek.

## 3. Kaynak Kısıtlaması Nedir?

Bir işletim sistemi üzerinde siz bir işlem çalıştırdığınızda bu işlem üzerinde bulunduğu makinenin kaynaklarını kullanmaya başlar. Öyle ki işlemin hacmi büyüdükçe, daha fazla kaynağa ihtiyaç duydukça donanımın daha fazla kaynağını hiç sormadan harcayabilir. Bir işlemin ne kadar network ya da ne kadar cpu harcayacağını belirlemezdiniz. Ta ki bu teknolojiye kadar.

CGroups(control groups) dediğimiz kontrol grupları sayesinde her bir işlemin kullanacağı kaynaklara sınır ve limit getirebiliyoruz. Hatta hangi işlemin ne kullandığını izleyebiliyoruz.

Linux üzerinde bu özellikler sayesinde konteynır mimarisini kullanabilirsiniz.

## 4. Konteynırların Faydaları Nelerdir?

Konteynır teknolojisi hayatımıza girdiğinden beri bir çok alanda işlerimizi kolaylaştırmış ve fayda sağlamıştır. Bunların bir kaçına şu şekilde örnek verebiliriz.

- İzolasyon: Bir konteynır çalıştığı ortamdaki diğer konteynırlardan tamamen izole bir şekilde çalışabilir. Bu da size diğer konteynırlardan ve işletim sisteminden bağımsız hale gelir. Yani konteynırın ihtiyacı olan her şey işletim sistemine değil yine o konteynırın içerisine kurulur. Böylece işletim sistemi ile arasındaki versiyon sorunu gibi sorunlardan kurtulunmuş olur.
- Tekrarlanabilirlik: Bir konteynır tüm ihtiyaçlarını yanında getirdiği ve işletim sisteminden bağımsız çalıştığı için rahatlıkla başka makinelere de kurulumu sağlanabilir. Bu kurulan her bir uygulama diğerleriyle birebir olarak aynı şekilde çalışır. Bu da bize çok hızlı şekilde bir yatay ölçekleme fırsatı sunar.
- Güvenlik: Chroot ve Unshare özellikleri sayesinde oluşan her konteynır diğer konteynırlara erişemez ve onlara zarar veremez.

## 5. Kontaynır ve Sanal Makine Arasındaki Farklar Nelerdir?

Konteynır teknolojisi ve sanal makine teknolojisinin bir çok amacı aslında ortaktır. Öyle ki izole edilmiş işlemleri oluşturmak için ister bir sanal makine ve üzerine işletim sistemi kurun isterseniz bir konteynır olarak çalıştırın iki durumda da izolasyonu sağlamış olacaksınız. Peki bu durumda bu iki teknolojiyi birbirinden ayıran özellikler nelerdir?

Bu iki teknoloji en temelde işletim sistemi konusunda ayrışırlar.

- İşletim Sistemi: Sanal makineler günün sonunda yeni bir makinedir ve uygulamaların çalışabilmesi için bir işletim sistemine ihtiyaç duyarlar. Bir sanal makine üzerine kurulduğu fiziksel makinenin işletim sistemine bağlı kalmak zorunda değildir. Kendi işletim sistemi ile artık kendi başına bir makine olarak hayata devam eder. Konteynırlar ise bir işletim sistemine sahip değildir. Üzerinde çalıştığı sanal veya fiziksel makinenin işletim sistemine göre hareket ederler. Yani üzerinde bulunduğu işletim sistemlerinden daha farklı bir işletim sistemine ait konteynırları kullanamayız. İçlerinde işletim sistemi bulunmadığı gibi genelliklte tek bir işlemden oluşan yapılar olarak çalışırlar.
- Kaynak Kullanımı: Her bir sanal makine oluşturulurken disk, cpu ve ram gibi donanımlara karar verilerek oluşturulur. Ve daha sonra bunların üzerinde değişiklik yapmak çok zordur. Ve bu kaynakları kullansa da kullanmasa da ana makine üzerinde rezerve eder. Yani ana makine bu kaynakları kullanamaz. Ama konteynırlar üstüne kurulu olduğu makinenin kaynaklarını kullanır ve sadece kullandığı kadarını harcarlar. Yani bir rezervasyon işlemi yapmazlar. Bu durumda da ana makine kendi kaynaklarını daha fazla kullanabilmektedir.
- Güvenlik: Sanal makineler konteynırlara oranla daha güvenlidir. Tamamen bağımsız kaynak ve işletim sistemi yönetimi sayesinde daha sağlam ve net bir izolasyon sağlayabilirler. Teoride ve pratikte konteynırlar üzerinde güvenlik açıkları olduğu görülmüştür.

## 6. Konteynırlar Nasıl Kullanılır?

Bir işletim sistemi üzerinde bir konteynır oluşturmak için işletim sistemini çekirdeği ile iletişime geçerek bir izole işlem oluşturmak gereklidir. Bunu yapmamızı sağlayan çeşitli arayüz teknolojileri bulunmaktadır. Bu teknolojilere *container runtime* teknolojileri denir. Docker, containderd gibi popüler arayüz teknolojileri bize konteynır oluşturma ve yönetme konusunda destek olurlar. Bu teknolojiler işletim sistemi üzerinde bir program olarak çalışır ve bizden gelen istekleri çekirdeğe ileterek istediğimiz konteynırı oluşturmamızı sağlar.

Bu yazımızda konteynır mimarisinin temellerini anlatmaya çalıştık. Konteynır teknolojisine doğrudan girmeden önce bilinmesi gerektiğini düşündüğüm bir çok detaya yer vermeye çalıştım. Bir sonraki yazımızda popüler container runtime araçlarından olan Docker hakkında bilgiler vereceğiz.
