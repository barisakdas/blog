---
baslik: "Konteynır Log & Monitoring"
tarih: 2024-02-20
ozet: "Bu yazımda sizlere bir uygulamanın loglarının ve metriklerinin konteynır dünyasına geçtikten sonra nasıl izlenebileceğini ve yorumlanabileceğini anlatmaya çalışacağım."
konu: bulut
---

Bu yazımda sizlere bir uygulamanın loglarının ve metriklerinin konteynır dünyasına geçtikten sonra nasıl izlenebileceğini ve yorumlanabileceğini anlatmaya çalışacağım.

Konteynır teknolojisi, modern yazılım geliştirmenin ve dağıtımının temel taşlarından biri haline geldi. Bu minik ve taşınabilir birimler, uygulamalarınızı her ortamda çalıştırmanıza olanak tanır. Fakat her güçlü araç gibi, konteynırlerın da etkin bir şekilde yönetilmesi ve izlenmesi gerekir. İşte tam da bu noktada konteynır log ve monitoring devreye giriyor.

### Log ve Monitoring Neden Önemlidir?

Loglama ve monitoring, modern yazılım sistemlerinin kritik bileşenleridir. Bu araçlar, sisteminizin işleyişi ve performansı hakkında derinlemesine bilgi sağlayarak, aşağıdakiler gibi birçok önemli fayda sunar:

**Sorun Giderme:**

- Hataları ve anomalileri hızlı bir şekilde tespit ve çözmenize yardımcı olur.
- Sorunların kaynağını ve etkisini belirlemenizi sağlar.
- Sorunların tekrarlanmasını önlemeniz için size bilgi verir.

**Performans Optimizasyonu:**

- Sisteminizin darboğazlarını belirlemenize yardımcı olur.
- Kaynak kullanımını ve darboğazları optimize etmenizi sağlar.
- Sisteminizin performansını ve yanıt süresini iyileştirmenize yardımcı olur.

**Güvenlik ve Uyumluluk:**

- Güvenlik ihlallerini ve izinsiz girişleri tespit etmenize yardımcı olur.
- Uyumluluk gerekliliklerine uymanızı sağlar.
- Güvenlik açıklarını ve riskleri belirlemenize yardımcı olur.

**Genel Görünürlük:**

- Sisteminizin genel durumu hakkında kapsamlı bir bakış açısı sağlar.
- Farklı bileşenler arasındaki ilişkileri ve bağımlılıkları anlamanıza yardımcı olur.
- Sisteminizin işleyişi hakkında bilinçli kararlar vermenizi sağlar.

![](../gorsel/konteynir-log-monitoring/1.webp)

### Bir konteynırın loglarını nasıl görebiliriz?

Konteynır dünyasında uygulamalarımız paketlenmiş şekilde bulunurlar. Bir konteynırın loglarını görmek aynı zamanda o konteynırı oluşturan uygulamanın loglarını da görmektir.

Docker ve Kubernetes üzerinde bir konteynır/pod oluşturarak bu uygulamalarımızın loglarını görmeye çalışalım.

### 1 — Docker konteynırının logları

Bu işlem için öncelikle bir konteynır oluşturmalı ve bunu izlemeliyiz. Aşağıdaki komut ile Docker üzerinde bir nginx uygulaması kuralım.

```bash
docker run -it --rm -p 8080:80 nginx
```

Bu komut bize bir konteynır oluşturacak ve id sini geri yazdıracaktır. Hemen ardından log komutları ile ilgili uygulamanın loglarını görebiliriz.

```bash
docker logs <container_id>
```

Her ne kadar kolay bir şekilde bu bilgilere erişmiş gibi görünsek bile aslında bazı durumlarda bu işlemlerden çok daha karmaşık ihtiyaçlarımız olabiliyor. Mesela bir konteynır içerisinde kurulu uygulamamız var ve bu uygulamanın logları bizim için hayati derecede önemli.

Konteynır mimarisi gereği uygulama tüm ihtiyaçları ve sahip oldukları ile beraber kurulur ve kaldırılır. Dolayısıyla eğer ki ekstra bir ayarlama yapmadıysanız uygulamanızın ölmesi ile birlikte o uygulamanın loglarıda gidecektir.

Peki bir uygulama ya da konteynır ölse bile loglarımızın kalmasını nasıl sağlarız?

Bir konteynır öldüğünde loglarınızı kaybetmemek için birden fazla yöntem mevcuttur. Loglarınızı kalıcı bir diske yazabilirsiniz. Ya da bir log toplama aracı ile çıkan her logu üçüncü parti bir uygulama üzerine taşıyabilirsiniz. Bu makalede biz en çok kullanılan yöntemlerden birini işleyeceğiz.

**Logları Kalıcı Bir Depolama Alanına Yazma:**

- **Docker Volume:** Logları `/var/log` dizini dışında bir Docker volume'e yazabilirsiniz. Volume'ler, konteynırden bağımsız olarak kalıcıdır.
- **Log Toplayıcı:** Fluentd, Graylog veya ELK Stack gibi bir log toplayıcı kullanarak logları merkezi bir konuma gönderebilirsiniz.

![](../gorsel/konteynir-log-monitoring/2.webp)

**Örnek:**

**Docker Volume Kullanarak:**

```bash
docker run -it --rm -v my-logs:/var/log nginx
```

Bu komut, `nginx` imajından bir konteynır çalıştırır ve logları `/my-logs` volume'e yazar.

**Log Toplayıcı Kullanarak:**

```bash
docker run -it --rm -e FLUENTD_ARGS="-q --input tail --tag docker --output elasticsearch" fluentd/fluentd:latest
```

Bu komut, `fluentd` imajından bir konteynır çalıştırır ve logları Elasticsearch'e gönderir.

Docker büyük işletmelerde kullanılamayacak kadar basit ve sade bir sistemdir. Docker üzerinde bir uygulama ağı oluşturacaksanız yönetimini tamamen sizin yapmanız gereklidir ve bu büyük sistemlerde oldukça zahmetli ve maliyetli olacaktır. Tabi bu ölçekte bir sistem için bir orkestrasyon toolu kullanmıyorsanız. Mesela Kubernetes gibi.

### 2 — Kubernetes pod logları

Kubernetes’te pod’lar, bir veya daha fazla konteynırden oluşan ve tek bir birim olarak yönetilen gruplardır. Her pod’un, uygulamanızın çalışmasıyla ilgili değerli bilgiler içeren kendi log dosyaları kümesi vardır. Bu loglar, hataları ve sorunları ayıklamak, performansı izlemek ve uygulamanızın genel durumunu anlamak için kritik öneme sahiptir.

Kubernetes üzerinde konteynırların dışını saran pod isminde bir komponent mevcuttur. Bu podlar aynı docker üzerinde olduğu gibi logları kendi içerisinde bir yerde toplar ve size sunarlar. Siz ise bu logları aşağıdaki kod yardımıyla görebilirsiniz. Bu komut size monitoring isimli namespacete bulunan nginx uygulamasının loglarını verir.

```bash
kubectl logs nginx -n monitoring
```

Pod logları, her bir satırın bir zaman damgası, log seviyesi (hata, uyarı, bilgi vb.) ve bir mesaj içeren metin formatında sunulur. Mesaj, hata mesajları, istisnalar ve uygulama tarafından yazdırılan diğer bilgiler içerebilir.

`kubectl logs` komutunu kullanarak pod loglarını filtreleyebilirsiniz. Örneğin, yalnızca hata mesajlarını görüntülemek için aşağıdaki komutu kullanabilirsiniz:

```bash
kubectl logs nginx -n monitoring --filter=level=error
```

Veya `kubectl logs` komutunun `-f` seçeneğini kullanarak pod loglarını gerçek zamanlı olarak takip edebilirsiniz:

```bash
kubectl logs nginx -n monitoring -f
```

Bazı durumlarda ise bu logları dışarıda bir dosyaya aktarmak gerekebilir. Pod loglarını bir dosyaya dışa aktarmak için `-o` seçeneğini kullanabilirsiniz:

```bash
kubectl logs nginx -n monitoring -o yaml > my-pod-logs.yaml
```

Bazı durumlarda pek önerilmese de bir podun içerisinde birden fazla konteynır olabilir. Bu ihtiyaçlara bağlı olarak doğru ya da yanlış olabilir. Ama yine de bu tip çoklu konteynır içeren podların loglarını izlemek için komuta logunu görmek istediğimiz konteynırın ismini vermek durumundayız. (Konteynır ismi `nginx01` olsun)

```bash
kubectl logs nginx -n monitoring -c nginx01
```

Büyük bir sistemimiz olduğunu ve yüzlerce konteynırımızın olduğunu varsayalım. Peki bu tip durumlarda logları nasıl göreceğiz? Her bir konteynırın içerisine girip tek tek bakmaya kalkarsak işin içinden çıkamayız. Bunun için bir çözüm üretebiliyor olmalıyız. Peki nedir bu çözüm?

Büyük bir sistemde yüzlerce konteynırınız olduğunda, her birinin loglarını tek tek görüntülemek imkansız hale gelir. Bu gibi durumlarda logları yönetmek ve analiz etmek için özel araçlara ve çözümlere ihtiyacınız vardır.

**Log Yönetimi Araçları:**

Logları yönetmek ve analiz etmek için birçok farklı araç mevcuttur. Bunlardan bazıları şunlardır:

- **Fluentd:** Kubernetes’te en yaygın kullanılan log toplama araçlarından biridir.
- **Logstash:** Fluentd’ye benzer bir araçtır.
- **Elasticsearch ve Kibana:** Birlikte kullanıldığında güçlü bir log toplama ve analiz platformu oluşturan iki open source aracıdır.
- **ELK Stack:** Elasticsearch, Logstash ve Kibana’nın bir araya getirilmesiyle oluşan bir log toplama ve analiz platformudur.

**Log Yönetimi Çözümleri:**

Logları yönetmek için aşağıdaki çözümleri kullanabilirsiniz:

- **Merkezi loglama:** Tüm logları merkezi bir konuma toplayın ve buradan analiz edin.
- **Dağıtılmış loglama:** Her konteynırin kendi loglarını depolamasına ve analiz etmesine izin verin.
- **Sidecar konteynır kullanma:** Her uygulama konteynırının yanında bir “sidecar” konteynırı çalıştırın. Sidecar konteynırı, uygulama konteynırınden logları toplar ve bunları merkezi bir log deposuna gönderir.

**Büyük Sistemlerde Log Görüntüleme:**

Büyük sistemlerde logları görüntülemek için aşağıdaki adımları izleyebilirsiniz:

1. **Log toplama aracını veya çözümünü seçin.**
2. **Logları merkezi bir konuma toplayın.**
3. **Logları analiz etmek için bir araç kullanın.**
4. **Logları görselleştirmek için bir panoya kullanın.**

**Örnek:**

Büyük bir web uygulamanız olduğunu varsayalım. Her uygulama, kendi log dosyalarını oluşturan bir Nginx ve bir uygulama konteynırından oluşur. Logları merkezi bir şekilde toplamak ve analiz etmek için Fluentd kullanabilirsiniz.

**Fluentd ile Log Toplama:**

1. Fluentd’yi bir DaemonSet veya Deployment olarak Kubernetes kümenize dağıtın.
2. Fluentd’yi, her uygulama konteynırından gelen logları toplamak için yapılandırın.
3. Fluentd’yi, logları Elasticsearch gibi merkezi bir log deposuna göndermek için yapılandırın.

**Logları Görüntüleme:**

1. Kibana’yı kullanarak logları görselleştirin.
2. Kibana panolarını kullanarak logları analiz edin.

![](../gorsel/konteynir-log-monitoring/3.webp)

### Bir konteynırın metriklerini nasıl görebiliriz?

Bu kavrama bakmadan önce metriklerin ne olduğunu anlamamız gerekli diye düşünüyorum.

Metrik, bir sistemin veya uygulamanın performansını ölçmek için kullanılan bir ölçü birimidir. Metrikler, CPU kullanımı, bellek kullanımı, disk I/O, ağ trafiği, gecikme süresi ve hata oranları gibi çeşitli şeyleri ölçebilir. Bir uygulama bir sisteme kurulduğunda ve çalışmaya başladığında o sistemden belli ölçülerde kaynaklar yer. Örneğin bir miktar CPU ve memory tüketiyor olsun. bu uygulamanın ne ölçüde kaynak tükettiğini görmemiz önemlidir. Çünkü tanımlayacağımız limitler ve kullanım izinleri bu metriklere uygun olmalıdır.

Örneğin 3GB memory tüketen bir uygulamayı 2GB memory’ye sahip bir ortamda kurmak çok mantıklı olmayacaktır. Veya kendisi için 100GB alan tanımlamakta hiç mantıklı değildir. Bu yüzden uygulamanın ihtiyaçlarını bilmek gerekir.

Diğer bir yandan uygulamanın metriklerini izlemek olası sorunların önüne geçebilmenize yardımcı olur. Mesela basit bir web uygulamasına sahip olduğunuzu düşünün. Veritabanından veri alıp html blokları içerisinde ekrana bassın. Uygulamayı çalıştırdığınızda gelen isteklere başarılı cevaplar verdiğini ve istediğimiz gibi çalıştığını kabul edelim. Tam mutlu olmamız için bir senaryo değil mi. Ama bir anda uygulamanın metriklerini kontrol etmek istedik ve gördüğümüzde şok olduk. Beklediğimizden onlarda kat fazla kaynak tüketiyor. Hata vermiyor belki ama maliyeti çok yüksek ve bir yerde patlama riski taşıyor. Bu durumda hemen kodları inceleriz ve nerede bu kadar kaynak harcadığını yakalar ve düzeltiriz.

Bu ve bunun gibi gerçek hayatta onlarca hatta yüzlerde örnek ile karşılaşmak mümkündür. O yüzden bir uygulamamız varsa onun metriklerini bilmek en az loglarını bilmek kadar önemlidir.

Peki uygulamaların metriklerini nasıl izler ve yönetiriz?

Uygulamaların metriklerini izlemek ve yönetmek, performanslarını optimize etmek ve hataları ayıklamak için önemlidir. Bunu yapmak için aşağıdaki adımları izleyebilirsiniz:

- **1. Doğru Metrikleri Tanımlayın:** İzlemeniz gereken metrikleri belirleyin. Bu, CPU kullanımı, bellek kullanımı, disk I/O, ağ trafiği, gecikme süresi ve hata oranları gibi şeyleri içerebilir.
- **2. Metrikleri Toplayın:** Seçtiğiniz metrikleri toplamak için bir araç kullanın. Prometheus, Heapster veya InfluxDB gibi birçok araç mevcuttur.
- **3. Metrikleri Depolayın:** Toplanan metrikleri depolamak için bir yer seçin. Bir zaman serisi veritabanı veya bir dosya sistemi kullanabilirsiniz.
- **4. Metrikleri Görselleştirin:** Metrikleri görselleştirmek için Grafana veya Kibana gibi bir araç kullanın. Bu, trendleri ve anomalileri belirlemenize yardımcı olacaktır.
- **5. Metrikleri İzleyin:** Metrikleri düzenli olarak izleyin ve herhangi bir sorun olup olmadığını kontrol edin.
- **6. Uyarılar Ayarlayın:** Sorunlar ortaya çıktığında uyarılar ayarlamak için bir araç kullanın. Bu, bir e-posta veya Slack mesajı gibi bir bildirim olabilir.

Yukarıda anlatılanları tasarlamak için açık kaynak kod dünyasında bize sunulan çok güzel yardımcı araçlar mevcuttur. Bu araçların bazılarını şu şekilde özetleyebiliriz:

- **Prometheus:** Kubernetes’te en yaygın kullanılan metrik toplama araçlarından biridir.
- **Grafana:** Prometheus tarafından toplanan metrikleri görselleştirmek için kullanılan bir panodur.
- **Heapster:** Kubernetes’te metrikleri toplamak ve görselleştirmek için kullanılan bir açık kaynaklı araçtır.
- **InfluxDB:** Zaman serisi verileri için tasarlanmış bir açık kaynaklı veritabanıdır.
- **Logstash:** Verileri toplamak, işlemek ve depolamak için kullanılan bir açık kaynaklı araçtır.

Benim şahsen en çok tercih ettiğim metrik izleme ve toplama araçlarım \`\` `Prometheus & Garafna` ikilisidir. Grafana prometheus üzerinde toplanan metrikleri size güzel ve kişiselleştirilebilir arayüzler ile sunar.

![](../gorsel/konteynir-log-monitoring/4.webp)

Doğru yapılandırılmış bir sistemde Grafana üzerinden kubernetesin tüm komponentlerini(cluster, node, namespace vs) ve konteynırlarınızın tüm kaynak tüketimlerini görebilirsiniz.

Bir sonraki makalemde bir uygulama için Observebility’nin tüm adımlarının nasıl kurulacağını anlatmayı düşünüyorum.

## Sonuç

Dağıtık sistemlerde konteynır tabanlı uygulamaların izlenmesi ve yönetimi, günümüzün karmaşık IT ortamlarında kritik önem taşımaktadır. Log ve metrikler, bu uygulamaların sağlıklı ve düzgün çalışmasını sağlamak için en önemli araçlardan biridir.

Loglar ve metrikler, uygulamanın durumunu ve performansını gösteren değerli bilgiler sunar. Bu bilgiler sayesinde problemleri hızlı bir şekilde teşhis edip çözmek, performansı optimize etmek ve uygulamayı daha iyi tanımak mümkün hale gelir. Log ve metriklerin etkin yönetimi, daha güvenilir, performanslı ve ölçeklenebilir uygulamalar geliştirmeyi sağlar.
