---
baslik: "RAG Nedir ve Neden Birçok Kurumda Bekleneni Vermez?"
tarih: 2026-01-11
ozet: "RAG kavramı son dönemde kurumsal projelerin merkezine yerleşti."
konu: yapay-zeka
ceviri: what-is-rag-and-why-does-it-fall-short
---

RAG kavramı son dönemde kurumsal projelerin merkezine yerleşti.\
Kurumlardaki beklenti basit: elimde yıllardır biriken dökümanlar, süreç tarifleri ve bilgi birikimi var; ben bunu çalışanlara daha hızlı, daha doğru iletmek istiyorum. Bu noktada RAG sahneye çıkıyor.

![](../gorsel/rag-nedir-ve-neden-bircok-kurumda-bekleneni-vermez/1.webp)

Basit tanımıyla başlayalım.

RAG, büyük dil modellerinin bilmediği kurumsal bilgiyi kullanması için geliştirilen bir yaklaşım. LLM’ler, ne kadar etkileyici olsalar da sizin dokümantasyonunuzu, iş akışlarınızı, ürün terminolojisini veya kurumsal jargonunuzu doğal olarak bilmezler. Bu bilgi, modelin parametrelerinin içinde yoktur. Onlara erişebilmesi için ya yeniden eğitmeniz gerekir — ki zaman, maliyet ve veri gereksinimi açısından çoğu kurumda uygulanabilir değildir — ya da bilgiyi dışarıdan getirirsiniz.

RAG ikinci yolu tercih eder. Modeli eğitmek yerine, soru soran kişinin ihtiyacına göre dokümanlardan ilgili bölümleri bulup modele taşırsınız. Model de bu bölümlere bakarak yanıt üretir. Yani RAG’in yaptığı şey, bilginin parametrelerde saklanmasını değil, **sorgu anında bağlam olarak eklenmesini** sağlamaktır.

Bu sistem temelde “doküman arşivim var, çalışanlar aramasın, model bulsun” ihtiyacına hizmet eder. Bir anlamda kurum içi Google ile akıllı özetleyiciyi bir araya getirir: önce arar, sonra yorumlar.

Kağıt üzerinde kulağa kolay geliyor. Ancak uygulamada işler genelde beklenildiği kadar düzgün ilerlemiyor. Çünkü RAG bir model özelliği değildir; **iç içe geçmiş bir süreçtir**:

- Bilginin nasıl derlendiği,
- Nasıl ayıklandığı,
- Nasıl parçalara bölündüğü,
- Nasıl temsil edildiği,
- Nasıl arandığı,
- Nasıl sürdürüldüğü

gibi kritik aşamalar eder rol oynar. Bu aşamalardan biri zayıf olduğunda sistemin tamamı etkilenir.

![](../gorsel/rag-nedir-ve-neden-bircok-kurumda-bekleneni-vermez/2.webp)

RAG’in iyi işlediği senaryolarda kullanıcı, sorusuna birkaç saniyede cevap alır. Kötü kurulduğunda ise aynı kullanıcı yanlış veya eksik cevap alır, sisteme güven kaybeder ve en sonunda “arama sayfasına geri döneyim” noktasına gelir.

RAG’in gücü tam olarak buradadır:\
Modeli daha akıllı yapmaz, **doğru bilgiye erişmesini sağlar**. Bu ayrımı anlamak, doğru uygulamanın anahtarıdır.

### Neden LLM bilgiye sahip değildir,

ChatGPT veya başka bir büyük dil modeli, ilk bakışta her şeyi biliyormuş gibi davranır. Sorularınıza doğal, akıcı ve çoğu zaman şaşırtıcı derecede tutarlı cevaplar verir. Bu yüzden kullanıcıların aklında şu yanlış varsayım hızla oluşur:\
“Model zaten bilgili, bizim belgeleri de bilir.”

Gerçekte olan bunun tam tersidir. LLM’ler internet, kitaplar, makaleler ve genel bilgi üzerinden eğitilen modellerdir. Sizin kurum stratejinizi, fiyatlandırma politikanızı, departman süreçlerinizi ya da yeni yürürlüğe giren iş akışını bilmeleri imkansızdır. Çünkü bunlar eğitim zamanında modele gösterilmemiştir. Modelin bilmediği bilgi, parametrelerinde yer almaz.

Bu farkı net koymak önemli:\
LLM’ler bilgi **keşfetmez**, kendilerine verilen bilgi üzerinden **çıkarım yapar**.

![](../gorsel/rag-nedir-ve-neden-bircok-kurumda-bekleneni-vermez/3.webp)

İşte RAG burada devreye girer. Modeli yeniden eğitmek yerine, modelin eksik olduğu alanı dışarıdan besleriz. Bu da üç temel adımdan oluşur.

### Önce dokümanları toplarsınız.

Genelde burada işler ilk kez kırılmaya başlar, çünkü kurum içi bilgi nadiren tek bir yerde durur. PDF’ler, Word dosyaları, SharePoint klasörleri, ERP ekran çıktıları, e‐maillerden türeyen politikalar… Bu kaynaklar aynı konuda farklı şeyler söyleyebilir, farklı formatlarda olabilir ve çoğu zaman güncellik problemi taşır.\
RAG’in ilk adımı bu bilginin bir araya getirilmesidir.

### Sonra bu içerikleri metne çevirirsiniz.

Makine için anlamlı olan düz metindir. Bu noktada tablo formatı, madde listeleri, inline notlar ve görseller kaybolabilir — bu da sonradan RAG’in zayıf çalışmasına neden olan detaylardan biridir.

### Bir sonraki kritik adım dokümanları parçalara bölmektir.

Çünkü bir model, on binlerce kelimelik belgeleri ham haliyle işleyemez.\
Belgeler akla yatkın boyutlarda bölünür ve her parça anlamı temsil eden bir vektöre dönüştürülür. Bu, sistemin “ne anladığını” sayısal bir forma taşıma aşamasıdır.

Sonra kullanıcıdan bir soru gelir. O soru da bir vektöre dönüştürülür ve sistem şu soruyu sorar:

> *“Bu vektöre en yakın içerik hangisi?”*

Tam da burada RAG’in kaderi belirlenir. Getirilen içerik doğruysa, model net ve güvenilir bir cevap üretir. Getirilen içerik yanlışsa, karmaşık bir problemle karşı karşıya kalırsınız:\
Model, soruyu doğru anlamış olsa bile elindeki malzeme yanlış olduğu için yanıt da yanlış olur.

Bu yüzden çoğu başarısız RAG örneği ilk bakışta “model kötü” görüntüsü verir, ama asıl hata retrieval katmanındadır.

### Bir başka önemli nokta da şu:

RAG sisteminin doğruluğu, modelin parametrelerinden ziyade kurumunuzun bilgi düzenine ve süreç disiplinine dayanır. Belgeler dağınıksa, süreçler değişiyor ama dökümanlar güncellenmiyorsa, ayrıştırma mantığı bağlama saygı göstermiyorsa veya embedding modeli kurumsal terminolojiyi anlamıyorsa; sistem ne kadar iyi kurulmuş olursa olsun kullanıcı beklentisini karşılamaz.

Dolayısıyla RAG’i anlamak, modele “şirket dokümanlarını da oku” demekten çok daha fazlasıdır. Burada asıl çözülmesi gereken problem bilgi mimarisidir: Bilgi nerede yaşıyor, nasıl temsil ediliyor, ne kadar güncel, kimin sorumluluğunda ve nasıl geri besleniyor?

Bu sorular yanıtlandıkça RAG’in çalışma kalitesi netleşir.

Diyelim ki dokümanlarınızın içinde bolca görsel var ve siz bu görsellerin içerdiği anlamı metne dönüştürmeden vektörlemeye geçtiniz. Amacınız basit olabilir: PDF’i parser’dan geçir, metin olarak çıkanları al ve devam et. Ama prosedür örnekleri, ekran görüntüleri veya iş adımları görsel olarak anlatılıyorsa, modelin erişebileceği içerik bir anda kopmaya başlar.

Örneğin teknik destek süreçlerinde adım adım gösterilen bir ekran, parser tarafından tamamen yok sayılabilir. Bu durumda modelde aynı süreç metin olarak belki hiç yer almaz. Kullanıcı “fatura iadesi hangi menüden başlatılır?” diye sorduğunda model yanıt veremez. Cevap gelmezse kullanıcı memnuniyetsiz olur, yanlış gelirse güven kaybeder. Burada sistemde eksik olan şey teknoloji değil, **görsel bilgiyi tekstleştirme** adımıdır.

### Başka bir örnek düşünün:

Dokümanlarınızda tablolar var — ürün tipleri, fiyat aralıkları, koşullara bağlı istisnalar… Tablolar düz metne indirgenirken sütun ilişkileri kaybolabilir. “Ürün tipi A için koşul X geçerlidir, ürün tipi B için koşul Y” gibi net ayrımlar model için birbirine karışır. Bu kez kullanıcı “hangi araç sınıfı için indirim uygulanır?” diye sorar ve sistem doğru metni yanlış bağlamda yorumlar. Çünkü o ayrım artık embed edilmiş içerikte görünür değildir.

### Bir başka klasik hata şu:

Tüm dokümanları birebir içerikleriyle aldığınızı varsayalım ama isimlendirmesi, sürümü veya geçerlilik tarihi metinde yer almıyor. Bu durumda aynı prosedürün iki farklı sürümü sisteme girebilir ve birbirinden bağımsız iki doğru gibi davranır. RAG, hangisinin geçerli olduğunu bilmez; skor olarak en yakın olanı getirir. Kullanıcıya yanlış tarihli süreç döner, RAG çalışıyormuş gibi görünür ama kurumsal doğruluk kaybolmuş olur.

### Daha da gerçekçi bir senaryo:

Bir işlem akışı bir Word dokümanında “Madde 1 → Madde 2 → Madde 3” şeklinde ilerler. Siz bunu satır sınırlı chunk’a böldüğünüzde Madde 1 ayrı, Madde 2 ayrı bölüme düşer ama Madde 3 belki tamamen bambaşka içeriğe kayar. Model bu parçaları birbirinden bağımsız birer bilgi olarak görür. Kullanıcıya cevabı verirken bu maddeleri aynı bağlamda değil, “yakın kelimeler içeren iki farklı paragraf” olarak işleyebilir. Dolayısıyla doğru cevaplar bile yapısal bütünlük olmadan sunulur.

### Sık karşılaşılan bir başka durum da şöyle ortaya çıkar:

Sistem mükemmel şekilde kurulmuştur ama embed edilen metnin içinde yazım hataları, kısaltmalar, tutarsız terimler veya eski terminoloji vardır. Bir bölüm “CRM” derken diğer bölüm “müşteri yönetimi sistemi” diyorsa, embedding tarafında bunlar aynı kavram olarak algılanmayabilir. Siz “CRM’den açılan talep nasıl ilerler?” diye sorduğunuzda sistem size bambaşka bir sürecin parçasını dönebilir. Bu, LLM’in soruyu anlamadığı için değil, **embedding ortamının kurumun dilini tutarlı temsil etmediği için** olur.

### Biraz daha uç bir örnek:

Sistemi test ederken çok doğru çalışır, çünkü test eden kişi süreçleri zaten bilmektedir ve soruları doğru kelimelerle sorar. Gerçek kullanıcılar ise kendi ifadeleriyle sorar:

> “Kiralama iptali nasıl oluyor?”\
> “Kira bozulunca depozito ne oluyor?”\
> “Hatalı kesilen fatura kime gider?”

Eğer embed edilen içerikte “*sözleşme feshi*”, “*teminat iadesi*” veya “*düzeltme faturası*” gibi teknik terimler yer alıyorsa, kelime eşleşmesi kırılabilir. RAG’in retrieval katmanı bu iki dil arasındaki farkı doğal olarak kapatamaz. Kullanıcı memnun olmadan ayrılır — sistem çalışıyordur ama **kurum içi semantik boşluk** doldurulmamıştır.

### Ve belki de en dikkat çekici nokta:

Tüm bu hatalar ilk bakışta fark edilmez. Model çoğu durumda “bir şey söyler” ve ekip bunun iyi olduğunu varsayar. RAG’in doğasındaki risk şudur:

> **Sistem sessizce yanlış çalışabilir.**

Diyelim ki RAG sisteminizi kurdunuz. Dokümanlar embed edildi, index oluşturuldu, chatbot ya da arama API’si yayına alındı. İlk günlerde her şey yolunda gider. Hatta ekip içinde küçük bir gurur bile doğar:

> *“Dokümanları açmak yerine buraya soruyorum, cevabı alıyorum.”*

Sonra birkaç hafta geçer. Sistem hâlâ çalışıyordur ama cevaplar ufak ufak kaymaya başlar. Kullanıcı şöyle bir şey söyler:

> *“Bu bilgiler biraz eski gibi.”*

Sonra başka biri:

> *“Bu adım artık böyle değil.”*

En son destek ekibinden biri dayanamayıp şu cümleyi kurar:

> *“Bunu güncelledik, sistem niye hâlâ eski süreci söylüyor?”*

Bu nokta kritik dönemeçtir. Çünkü sorun çoğu kişinin aklına gelmeyen yerden çıkar: **Embedding deposu artık güncel değildir.**

Şirketlerde süreçler yaşayan birer organizma gibidir:

- fiyat değişir,
- akış yeniden tasarlanır,
- yeni istisnalar eklenir,
- eski prosedür kaldırılır,
- isimler güncellenir.

Bilgi değişir ama sistemin buna dair tek bir farkındalığı yoktur.

RAG’in doğası gereği embed edilen bilgi *sabitlenmiştir*. Model geçmişi bilmez; embed edilen metni tekrar okumaz. Siz belgeleri güncelleseniz bile embed deposu hâlâ eskidir.

Yani RAG bir kez kurulumla biten bir sistem değildir.

Eğer doküman değiştikçe gömülen içerik güncellenmezse, sistem “*yalan söylemeye*” başlar — kimsenin kötü niyeti olmadan.

Özellikle sessiz risk şudur:\
Sistem yanlış bilgi verdiğini belli etmez. Bir cevap döndürür ve bunu özgüvenle yapar. Kullanıcı da bunu doğru sanıp işlem yapar.

Birkaç ay içinde çok doğal bir dönüşüm yaşanır:\
Sistemin kullanım oranı düşer, insanlar tekrar eski yöntemlere döner, ve proje kapanmasa bile “**raf projesi**” kategorisine kayar.

Teknik olarak sistem çökmediği halde pratikte ölmüştür.

Bunun sebebi yazılım değil, RAG’in doğasına uygun bakım yapılmamasıdır.

Genellikle bu aşamada şu iç sorgular başlar:

- “Bunu nasıl güncelleyeceğiz?”
- “Her belge değiştiğinde embed mi alacağız?”
- “Kim takip edecek?”
- “Kaç dakikalık iş?”

Bu soruların hiçbirine teknoloji net cevap vermez, çünkü bu nokta teknik değil **operasyonel** bir meseledir. Kimse embed deposunun bakımını üzerine almamışsa, sorumluluk boşluğa düşer. Sistem kendi kendine bayatlar.

Buradaki asıl yanılgı:\
RAG’in bilgi otomasyon sistemi zannedilmesidir.

Gerçekte RAG, mevcut bilginin aynasını tutar. Aynaya bakan kişi saçını keserse aynaya de yansır, ama saç kesilmezse her zaman aynı görünür.

Şirket bilgisinin değişme hızı ne kadarsa, embedding güncelleme ihtiyacı da o kadardır.

Bunu yasadan daha net söylemek zor:\
**Sabit embedding, değişen dünyaya uymaz.**

## Retrieval Katmanında Sessizce Kırılan Noktalar

Diyelim ki sisteminizde dokümanlar gayet düzgün embed edildi, parçalama da mantıklı yapıldı.\
 Ama arama tarafında top-k değerini varsayılan bıraktınız.\
 Örneğin sistem sadece en yakın üç parçayı getiriyor.\
 Bazı sorular gerçekten üç parçayla yanıtlanabilir ama bazıları geniş bağlam ister.\
 Bu durumda sistem yalnızca yüzeye yakın bilgileri getirir, kritik detaylar gömülü kalır.\
 Model cevap verir ama eksik olur.\
 Kullanıcı fark etmezse yanlış iş yapar, fark ederse “bot yarım bilgi veriyor” der.

Başka bir ihtimali düşünün:\
 Dokümanlar aynı konuya birkaç farklı açıdan değiniyor.\
 Siz de index kurarken herhangi bir reranking mantığı eklemediniz.\
 Sistem önce semantik olarak yakın olan parçayı getirir ama belki asıl güncel olan veya asıl bağlamı barındıran parça listenin alt sıralarında kalmıştır.\
 RAG görünürde doğru çalışır ama modeli yanlış bağlama iter.\
 Bu da hatayı model üzerinden değil, sessizce retrieval üzerinden üretir.

Retrieval tarafının en can sıkıcı yanı şudur:\
 Yanlış yaptığını göstermez.\
 Bir sonuç getirir ve siz de doğal olarak “demek ki bu en ilgili parçaymış” dersiniz.\
 Arka plandaki scoring ve sıralama stratejisi doğru tasarlanmadığında\
 sistem “çalışıyor ama yanlış” moduna girer — en tehlikeli mod budur.

## Geri Bildirim Döngüsü Olmazsa Sistem Zamanla Kötüleşir

Diyelim ki sistem bir soruya yanlış cevap verdi. Kullanıcı bunu fark etti, kendi departmanındaki kişiye sorarak doğrusunu öğrendi ve işine devam etti. Buraya kadar sorun yok gibi görünür — iş tamamlandı.

Ama çevrim burada kopar.

Çünkü kullanıcı sisteme geri bildirim vermez. Sistem de yanlış yanıt ürettiğini bilmez. Bu bilgi embedding deposunda durmaya devam eder. Sonra başka biri aynı soruyu sorduğunda sistem aynı hatayı tekrar eder. Bir süre sonra kullanıcılar şunu söylemeye başlar:

> *“Bu sistem ilk gün çalışıyordu ama artık güvenmiyorum.”*

RAG, yanlış yanıt verdiğini kendi kendine fark edemez. Yanlış embedding’i çıkarmak için bir mekanizma, cevap değerlendirme için bir geri bildirim yüzeyi ve değişiklikleri işlemek için bir süreç yoksa sistem sabit kalır — şirket bilgisi değişirken.

Bir süre sonra fark edilir ki sistem çökmedi, ama embedded bilgi eskidi, kullanıcı güveni kırıldı, ve insanlar tekrar eski yöntemlere döndü.

Bu durumda sorun teknoloji değil, bakım kültürüdür.

## Sonuç

RAG, kurumlardaki bilgi yükünü hafifletmek için gerçekten güçlü bir araç. Ama iyi sonuç almak; modeli çalıştırmaktan daha fazlasını gerektiriyor.

Doğru parçalama yapılmadığında, yanlış embedding seçildiğinde veya retrieval varsayılan bırakıldığında sistem sessizce yanlış çalışmaya başlıyor Bilgi güncellenip sisteme geri akmadığında ise zamanla tamamen güven kaybediyor.

Bu yüzden RAG’den beklenen verimi almak, tek seferlik bir kurulum değil, sürekli düzenlenen ve beslenen bir süreç.

Kısacası mesele *AI’nin gücü* değil; doğru bilginin doğru şekilde işlenmesi, aranması ve yaşatılması.

Bu yaklaşım oturduğunda, RAG bir “deneme projesi” olmaktan çıkıp gerçek bir kurumsal yeteneğe dönüşüyor.

Ve son olarakta şununla kapatabilirim makalemi:

> <strong>*RAG’ı çalıştırmak mümkün, ama sürdürülebilir yapmak ayrı bir iştir.*</strong>
