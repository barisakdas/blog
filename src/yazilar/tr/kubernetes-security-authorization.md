---
baslik: "Kubernetes Security: Authorization"
tarih: 2024-06-07
ozet: "Kimliği doğrulanan kullanıcı ne yapabilir? RBAC, ABAC ve diğer yetkilendirme yöntemleri, örnek tanımlarla."
konu: bulut
---

Kubernetes artık modern yazılım geliştirme ve dağıtım süreçlerinde olmazsa olmaz bir parça haline geldi, değil mi? Bu platform, container tabanlı uygulamaların yönetimi ve orkestrasyonunda gerçekten güçlü araçlar sunuyor. Ama tabii, güvenlik meselesi de cabası. Kubernetes güvenliği, işte o platformda koşturduğumuz uygulamaların korunması, saldırılara karşı sağlam olması açısından gerçekten hayati önem taşıyor. Yani, veri sızıntılarından tutun da yetkisiz erişime kadar, potansiyel tehlikeleri bertaraf etmek için kritik bir rol oynuyor.

![](../gorsel/kubernetes-security-authorization/1.webp)

Kubernetes güvenliği, hem cluster düzeyinde hem de uygulama seviyesinde önemli yapılar içeriyor. İlk olarak, cluster düzeyinde, kimlik doğrulama ve erişim kontrolü gibi temel güvenlik önlemleri bulunuyor. Ayrıca, ağ politikaları ve izolasyon da bu düzeyde büyük rol oynuyor. Öte yandan, uygulama düzeyinde, güvenlik konteyner seviyesinde sağlanır. Bu, güvenlik yamaları, ayrıcalıkların sınırlanması ve güvenli imajlar kullanımını içerir. Böylece, her iki seviyede de, Kubernetes’in güvenliğini sağlamak için kritik önlemler alınmış olur. Yani özetle, Kubernetes’in güvenlik mekanizmaları çok önemli. Bir nevi, evinizi güvende tutmak için kullandığınız kapı kilidi gibi düşünebilirsiniz.

Kubernetes’de bulunan temel güvenlik yapılarından bahsetmek gerekirse;

1. Authentication (Kimlik Doğrulama): Kimlik doğrulama yapısı güvenlik sistemlerinde ilk adım olarak bizi karşılıyor. Adeta evinize gelen misafirlerin kimliklerini kontrol etmek gibi. Yani, hangi kullanıcı veya hizmetin ne yapabileceğini anlamak için önce kimliklerini doğruluyoruz. Bu doğrulama işlemleri için desteklenen bir takım mekanizmalar vardır. Örneğin: statik token, basit hizmet hesapları, sertifika tabanlı kimlik doğrulama ve harici kimlik doğrulama sağlayıcıları gibi.
2. Authorization (Yetkilendirme): Kimlik doğrulaması tamamlandıktan sonra yetkilendirme geliyor. Bu, evin içinde kimin nereye gidebileceğini belirlemek gibi bir şey. Örneğin, misafirlere oturma odasına gitmelerine izin verebiliriz ama yatak odasına girmelerine izin vermeyebiliriz. Gelen misafirlerimize tanımlayacağımız kişi bir takım politikalar ile nasıl bir yetkilendirmeye sahip olabileceğini gösteririz. Bu politikaların bazıları şu şekildedir: Role-Based Access Control (RBAC), Attribute-Based Access Control (ABAC) ve Node authorization.
3. Admission Controllers: Bir de Admission Controllers var ki, bu da adeta evinizdeki güvenlik kamerası gibi düşünülebilir. Yani, gelen talepleri önce kontrol eder, zararlı olabileceklerini tespit eder ve gerekirse reddeder.
4. Network Policies: Network Policies de önemli. Bu, evinizde hangi odalar arasında ne tür iletişim olacağını belirlemek gibi. Örneğin, yemek odasıyla banyo arasında iletişime izin vermemek gibi düşünebilirsiniz. Böylece potansiyel zararlı dedikoduları sınırlayabiliriz :)
5. Pod Security Policies (PSP): Pod Security Policies, adeta konteynerlerinizin içindeki değerli eşyaları saklamak için koyduğunuz kurallar gibi. Mesela, kimin hangi eşyalara ulaşabileceğini belirlemek gibi. Örneğin, root olarak çalışan konteynerleri engelleyebilir veya konteynerlerin host sistem dosyalarına erişimini kısıtlayabilir.
6. Secrets Management: Secrets Management ise, evinizdeki gizli dolabınız gibi düşünebilirsiniz. Yani, hassas bilgileri güvenli bir şekilde saklamak için kullanılır. Bu sayede hassas bilgileri (örneğin, API anahtarları, şifreler) gelen misafirlerin yaramaz çocuklarından saklayabilirsiniz.
7. Service Accounts: Biraz farklı bir açıdan bakalım: Kubernetes’in “Service Accounts” yani “Hizmet Hesapları” denen bir özelliği var. Bu hesaplar, sanki o uygulama veya pod kendi ismini kullanıyormuş gibi, Kubernetes’in içinde işlerini halletmeleri için kullanılıyor. Yani, şöyle düşünün; evinize gelen bir misafirin kapıda kendini tanıtması gibi, bu hesaplar da Kubernetes’e gelen pod ve uygulamaların kendilerini tanıtması için kullanılıyor. İlginç olan şu ki, bu hesaplar genellikle insanlar tarafından değil, sanki o pod’lar kendi aralarında konuşuyorlarmış gibi, yazılımlar tarafından kullanılıyor. Bu da aslında sistemin daha düzenli ve güvenli çalışmasını sağlıyor, çünkü her uygulamanın kendi ayrı kimliği ve izinleri oluyor böylece karışıklıkları ve güvenlik risklerini önlemiş oluyoruz.
8. TLS for Secure Communication: Kubernetes içindeki parçalar ve uygulamalar arasındaki iletişimde, hatta kullanıcılarla olan iletişimde bile, veriler şifreleniyor. Yani, tam olarak evinizdeki iletişim telefonunuzun şifrelenmesi gibi düşünebilirsiniz. Bu sayede, bilgilerinizin gizli kalması ve verilerin sağlam kalması sağlanıyor. Çünkü kimse araya girip o konuşmaları dinleyemez veya verileri değiştiremez. İşte, bu özellik aslında güvenliğin temel taşlarından biri.

İşte, bu güvenlik mekanizmaları, Kubernetes’i güvende tutmak için kritik öneme sahip. Her biri, sanki evinizi güvende tutmak için koyduğunuz önlemler gibi, bir araya gelerek daha güvenli bir Kubernetes ortamı oluşturuyor.

![](../gorsel/kubernetes-security-authorization/2.webp)

## Authorization Yapısı

### Neden Authorization Kullanılır?

Şimdi, biraz daha authorization yani yetkilendirme yapısının detaylarını açıklayalım. Yani, kimlik doğrulaması yapılmış kullanıcıların veya servislerin Kubernetes cluster’ında hangi işlemleri gerçekleştirebileceğini belirler. Bu, sanki evinizdeki odaları kimin kullanabileceğini ve hangi eylemleri yapabileceğini belirleyen bir sistem gibi düşünebilirsiniz. Yani, sadece yetkili kişilerin belirli işlemleri yapabilmesine izin verir.

### Ne İşe Yarar?

Bu yetkilendirme işlemi, aslında sistemin üzerinde bir nevi nöbetçi bekçi gibi durur. Yani, belirli bir kullanıcının hangi kaynaklarla etkileşime girebileceğini ve bu kaynaklar üzerinde ne tür işlemler yapabileceğini tanımlar. Bu da aslında evinizi veya ofisinizi koruyan bir güvenlik görevlisi gibi düşünülebilir. Ve tabii ki, her kullanıcının rolüne ve sorumluluklarına göre ayarlanabilir, böylece her kullanıcıya gerektiği kadar erişim izni verilir. İşte, bu yetkilendirme sistemi, Kubernetes’in güvenliğini sağlayan önemli bir parça.

### Authorization Türleri

Kubernetes’in sunduğu çeşitli yetkilendirme modelleri var:

- *Role-Based Access Control (RBAC)*: En yaygın kullanılan modeldir. Bu adeta evinizdeki anahtarlıklara benzer. Kullanıcıları ve grupları rollerle ilişkilendirerek, bu rollerin belirli izinlere sahip olmasını sağlar. Yani, her bir kişinin veya grubun hangi kapıları açabileceğini ve ne tür işlemler yapabileceğini belirler.
- Attribute-Based Access Control (ABAC): Bu da kullanıcıların özelliklerine dayalı olarak erişim kontrolü sağlar. Yani, adeta her kullanıcının kimlik kartındaki özelliklere bakarak hangi kapıları açabileceğini belirler.
- Node Authorization: Bu biraz farklı bir şey. Bu adeta evinizin güvenlik kameraları gibi düşünebilirsiniz. Bir kubelet’in, sadece kendi node’una ait nesnelere erişimine izin verir. Yani, her bir node’un kendi alanında kalmasını sağlar.
- Webhook: Bu da harici bir servise HTTP çağrısı yaparak, gelen talebin yetkilendirilip yetkilendirilmediğine karar verir. Yani, adeta evinizin dışında bir güvenlik servisi gibi düşünebilirsiniz. Her gelen ziyaretçinin kimlik kontrolünü yapar.

İşte, bu farklı yetkilendirme modelleri, Kubernetes ortamında güvenliği sağlamak için önemli bir role sahip.

## 1. Role-Based Access Control (RBAC) Nedir?

RBAC, Kubernetes güvenlik sistemi içinde, kullanıcıların ve grupların yetkilerini yönetmek için kullanılan güçlü ve esnek bir modeldir. RBAC, adeta bir iş yerindeki pozisyonlara benzer roller tanımlayarak, bu rollere çeşitli izinler atar ve bu izinlerle kullanıcıların ne yapabileceğini kontrol eder. Yani, adeta her bir kullanıcıya hangi kapıları açabileceğini belirleyen bir sistemdir. Kubernetes içinde RBAC, API seviyesinde çalışır ve nesneler üzerindeki işlemleri kontrol eden bir dizi politikaya dayanır.

### RBAC’ın Temel Bileşenleri

RBAC sistemi dört ana bileşene dayanır:

1. Role:Belirli bir namespace içinde geçerli olan izinler kümesi. Yani, adeta her bir departmanda hangi işlerin yapılabileceğini belirleyen kurallar gibi düşünebiliriz.
2. ClusterRole: Tüm cluster boyunca geçerli olan izinler kümesi. Yani, adeta şirket genelinde hangi işlerin yapılabilir olduğunu belirleyen genel kurallar gibi düşünebiliriz.
3. RoleBinding: Bir role veya ClusterRole’u belirli kullanıcılara, gruplara veya servis hesaplarına bağlar. Yani, adeta her bir kullanıcının hangi rolde olduğunu belirleyen bir sistem.
4. ClusterRoleBinding: Bir ClusterRole’u cluster genelindeki kullanıcılara, gruplara veya servis hesaplarına bağlar. Yani, adeta şirket genelinde hangi rolde kimin olduğunu belirleyen bir sistem.

### Nasıl Çalışır?

RBAC, izinleri, `verbs`(işlemler), `resources` (kaynaklar) ve `apiGroups`(API grupları) üzerinden tanımlar. Verbs, kullanıcıların kaynaklar üzerinde gerçekleştirebileceği işlemleri ifade eder (örneğin, bir dosyayı açmak, bir dosyayı kapatmak, vb.). Resources, korunacak Kubernetes API nesneleridir (örneğin, pods, services, nodes). ApiGroups, Kubernetes API’nin çeşitli bölümlerini gruplar halinde sınıflandırır (örneğin, [rbac.authorization.k8s.io](http://rbac.authorization.k8s.io)). Yani, adeta her bir kullanıcının hangi işlemleri yapabileceğini ve hangi kaynaklara erişebileceğini belirleyen bir sistem.

### Örnek: Bir Role ve RoleBinding Yaratmak

Öyleyse bir Role ve RoleBinding oluşturmayı düşünelim. Mesela, bir “developer” rolü yaratalım ve bu role bağlı kullanıcıları tanımlayalım. Developer rolü, sadece belirli bir namespace içindeki pod’ları listelemek ve görmek için yetki verir. Yani, adeta bir geliştiriciye sadece kendi çalışma alanındaki dosyaları görmesine izin veren bir sistem gibi düşünebiliriz.

Öncelikle, bir Role oluşturmalıyız. Bu, adeta bir iş yeri kuralları gibi düşünebiliriz. Belirli bir namespace içinde geçerli olan izinler kümesini belirtir.

```yaml
# Rol Oluşturma
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: development
  name: developer-role
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "list"]
```

Bu Role, “development” namespace’indeki pod’ları listeleme ve görme izni verir. Yani, adeta bir geliştiricinin sadece kendi çalışma ortamındaki dosyaları görmesine izin verir.

Bu Role’u bir kullanıcıya atamak için ise RoleBinding kullanırız.

```yaml
# Oluşturulmuş rolü kullanıcıya atama
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: developer-role-binding
  namespace: development
subjects:
- kind: User
  name: example-user
  apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: Role
  name: developer-role
  apiGroup: rbac.authorization.k8s.io
```

Bu yapı, “example-user” adlı kullanıcının “development” namespace’inde yalnızca pod’ları listelemesine ve görmesine izin verir. Yani, adeta bir geliştiricinin sadece kendi alanındaki dosyaları görmesini sağlayan bir sistem gibi düşünebiliriz.

### RBAC’ın Önemi

Biraz da RBAC’ın önemi hakkında konuşalım. RBAC, Kubernetes güvenliği için hayati bir öneme sahiptir, çünkü:

- En Az Ayrıcalık İlkesi: RBAC, kullanıcılara sadece ihtiyaç duydukları kadar izin vererek güvenlik risklerini en aza indirir. Bu, adeta bir evin anahtarlarını sadece ihtiyacı olan kişilere vermek gibi düşünülebilir. Herkesin sadece kendi alanında yapması gereken işlere izin verir.
- Yönetim Kolaylığı: RBAC, karmaşık erişim politikalarını basit ve anlaşılır roller aracılığıyla yönetmeyi sağlar. Yani, adeta bir şirketteki departmanların belirli işlerle ilgilenmesi gibi düşünebiliriz. Her departman kendi alanında yetkilendirilir ve yönetilir.
- Esneklik ve Ölçeklenebilirlik: RBAC, farklı kullanıcı ve gruplara çeşitli erişim seviyeleri tanımlayarak esneklik sağlar. Bu da büyük ve çeşitli ortamlarda kolay yönetim sağlar. Yani, adeta bir şirketin büyüdükçe departmanlarını ve çalışanlarını yönetebilmesi gibi düşünebiliriz. Herkesin yetkileri ve sorumlulukları belirlidir ve bu da sistemin ölçeklenebilir olmasını sağlar.

## 2. Attribute-Based Access Control (ABAC) Nedir?

Attribute-Based Access Control (ABAC) nedir gelin birlikte bakalım. ABAC, güvenlik modeli olarak, kullanıcılara, gruplara ve kaynaklara atanmış özelliklere (attributes) dayalı olarak erişim kontrolünü sağlar. Bu demek oluyor ki, adeta herkesin üzerinde bir etiket var ve bu etiketlere göre kimin neye erişebileceği belirleniyor.

### ABAC’ın Temel Bileşenleri

ABAC sistemi, erişim kontrol kararlarını belirlemek için çeşitli özellikler kullanır:

- Subject Attributes: Kullanıcıların özelliklerini içerir. Mesela, hangi departmanda oldukları, hangi rollere sahip oldukları gibi.
- Resource Attributes: Kaynakların özelliklerini içerir. Örneğin, bir dosyanın hassasiyeti veya kimin tarafından oluşturulduğu gibi.
- Action Attributes: Kullanıcıların kaynaklar üzerinde gerçekleştirebileceği eylemleri belirtir. Mesela, okuma, yazma, silme gibi.
- Environment Attributes: Çevresel faktörleri içerir. Örneğin, istek zamanı veya kullanıcının ağ konumu gibi.

ABAC, bu özellikleri değerlendirerek erişim kararlarını dinamik olarak belirler. Örneğin, eğer bir kullanıcı finans departmanında çalışıyorsa, finansal raporları görüntüleme yetkisine sahip olabilir.

Bu da demek oluyor ki, ABAC daha esnek ve detaylı bir erişim kontrolü sağlar. Herkesin erişim yetkisi, sahip olduğu özelliklere göre belirlenir.

### Nasıl Çalışır?

ABAC’ın nasıl çalıştığını anlamak gerçekten önemlidir. ABAC, önceden belirlenmiş politikalara dayanarak, kullanıcıların ve kaynakların özelliklerini değerlendirir ve buna göre erişim izni verir veya reddeder. Yani, adeta bir bilet kontrolünde olduğu gibi, herkesin üzerindeki etiketlere bakar ve ona göre içeri girmesine izin verir veya vermeme kararı alır. Örneğin, eğer bir kullanıcı “finans” departmanında çalışıyorsa, finansal raporları görüntüleme yetkisine sahip olabilir.

### ABAC’ın Kubernetes’teki Kullanımı

Kubernetes’teki ABAC kullanımı biraz karmaşıktır. Kubernetes, sürüm 1.8'den itibaren ABAC modelini desteklemektedir, ancak genellikle RBAC’ın tercih edilmesinin nedeni, ABAC’ın daha karmaşık ve yönetilmesinin zor olmasıdır. ABAC kullanımı için, politikalar genellikle JSON formatında bir dosyada tanımlanır. Her politika, kullanıcılar, gruplar, kaynaklar ve namespace’ler üzerinden izinleri belirler. Ancak, bu yaklaşım genellikle daha karmaşık ve esnek olduğu için, birçok organizasyon RBAC’ı tercih etmektedir.

### Örnek ABAC Politikası

ABAC politikasının basit bir örneğini beraber yapmayı deneyelim. Bir politika oluşturalım ve bu politika, kullanıcının adı “Alice” olan ve “project” adlı bir namespace’te bulunan “pods” kaynaklarına sadece okuma yetkisi versin.

```json
// Kubernetes ABAC politikaları genellikle JSON formatında tanımlanır
{
  "apiVersion": "abac.authorization.kubernetes.io/v1beta1",
  "kind": "Policy",
  "spec": {
    "user": "alice",
    "namespace": "project",
    "resource": "pods",
    "apiGroup": "",
    "nonResourcePath": "*",
    "readonly": true
  }
}
```

Kubernetes’te ABAC politikaları genellikle JSON formatında tanımlanır. Bu politika dosyası, kullanıcı adı, namespace, kaynak türü ve erişim yetkilerini belirtir. Bu örnekte, “readonly” (yalnızca okuma) yetkisi ayarlanmıştır, bu da Alice’in bu namespace’teki pod’ları sadece okuyabileceği anlamına gelir.

## 3. Node Authorization Nedir?

Node Authorization, Kubernetes’in önemli bir güvenlik özelliğidir çünkü API’ye yapılan isteklerin hangi düğüm tarafından yapıldığını değerlendirir. Bu, her düğümün yalnızca kendi üzerindeki kaynaklara erişebileceğini sağlar, böylece izinsiz erişimleri engeller ve genel güvenliği artırır.

### Nasıl Çalışır?

Node Authorization nasıl çalışır diye merak ediyorsan, düşün bir kere. Her düğüm, API’ye erişim sağladığında, API server’ı bu isteğin kaynağını değerlendirir. Eğer bir kubelet, yani bir Kubernetes düğümü, API’ye bir istek yapıyorsa, bu isteğin sadece o düğümle ilişkili kaynaklara yönelik olup olmadığını kontrol eder. Yani, her düğüm yalnızca kendi üzerindeki pod’lar ve diğer kaynaklara erişebilir.

### Node Authorization Kuralları

Node Authorization kuralları da oldukça net. Bir kubelet sadece kendisine ait pod’lar, node kaynakları ve bu nesnelerle ilişkili event’lar üzerinde değişiklik yapabilir. Başka bir düğümün kaynaklarına müdahale etmek gibi bir lüksü yok. Ayrıca, her düğüm sadece kendi üzerindeki pod’ları ve node’unda çalışan pod’ları okuyabilir. Başka bir düğümün pod’larına sızma girişimleri engellenir, bu da genel güvenliği sağlar.

### Node Authorization’un Kullanımı

Node Authorization’u kullanmak, Kubernetes cluster’ınızın güvenliğini artıran önemli bir adımdır. API sunucusunun yapılandırması sırasında `--authorization-mode=Node`seçeneğini eklemek, bu güvenlik mekanizmasını etkinleştirir. Böylece, her bir düğümün yalnızca kendi kaynaklarına erişebileceği ve diğer düğümlere müdahale edemeyeceği sağlanır.

```bash
kube-apiserver \
  --authorization-mode=Node,RBAC \
  --other-options=<other-configurations> \
  ...
```

### Yapılandırma Dosyası Kullanımı

Eğer Kubernetes cluster’ınızı yönetmek için kubeadm gibi bir araç kullanıyorsanız, API server yapılandırmaları genellikle bir yapılandırma dosyası aracılığıyla yapılır. Bu durumda, API sunucusu için gerekli parametreler bir YAML dosyasında tanımlanabilir. Örnek bir yapılandırma şu şekilde olabilir:

```yaml
apiVersion: kubeadm.k8s.io/v1beta2
kind: ClusterConfiguration
kubernetesVersion: "v1.20.0"
controlPlaneEndpoint: "my-cluster-control-plane:6443"
apiServer:
  extraArgs:
    authorization-mode: "Node,RBAC"
```

Bu yapılandırma, `kubeadm` aracı kullanılarak cluster kurulumu yapılırken uygulanabilir ve Kubernetes API sunucusunun `Node` ve `RBAC` yetkilendirme modları ile çalışmasını sağlar.

### Güvenlik ve İzolasyon

Node Authorization, Kubernetes cluster’ında güvenlik ve izolasyonu artırır. Her bir düğümün yalnızca kendi kaynakları üzerinde işlem yapabilmesi, olası güvenlik tehditlerinin sınırlı kalmasını sağlar. Bu da cluster’ın genel güvenliğini sağlamak için önemlidir, çünkü bir düğümün tehlikeye girmesi durumunda diğer düğümler veya bütün sistem etkilenmez.

## 4. Webhook Authorization Modeli Nedir?

Webhook authorization modeli, Kubernetes’in yetkilendirme sistemine esneklik ve özelleştirme imkanı sunan bir yapıdır. Bu model, API isteklerinin doğrulama ve yetkilendirme sürecini genişletmek için harici bir servis kullanır. Bir şirket, özel güvenlik gereksinimlerine uygun olarak özelleştirilmiş yetkilendirme mantığını uygulamak istediğinde webhook authorization modelini tercih edebilir.

### Nasıl Çalışır?

Haydi, bu süreci bir örnekle açıklayalım.

Diyelim ki bir şirket, Kubernetes cluster’ında hassas verilere erişimi sıkı bir şekilde kontrol etmek istiyor. Bu durumda, her API isteği geldiğinde, isteğin yetkilendirilip yetkilendirilmeyeceğini belirleyen özel bir yetkilendirme mantığına ihtiyaçları olabilir. İşte burada webhook authorization modeli devreye girer.

Şirket, Kubernetes API sunucusu ile entegre edilmiş bir webhook servisi oluşturur. Bu servis, gelen API isteklerini analiz eder, kullanıcı kimliklerini ve talep edilen işlemleri değerlendirir ve özel güvenlik politikalarına göre karar verir. Örneğin, bir kullanıcının belirli bir zaman dilimi içinde sadece belirli bir bölümdeki verilere erişim izni olabilir.

### İş Akışı:

Bir API isteği gönderildiğinde, API sunucusu bu isteği webhook servisine yönlendirir. Webhook servisi, isteği inceleyerek kullanıcının yetkilerini ve politikalara uygunluğunu kontrol eder. Eğer kullanıcı isteği işlemeye yetkiliyse, servis API sunucusuna bir onay yanıtı gönderir ve istek işlenir. Ancak, eğer istek reddedilmelidir, webhook servisi API sunucusuna bir reddetme yanıtı gönderir ve istek işlenmez.

Bu şekilde, webhook authorization modeli, Kubernetes cluster’ında özelleştirilmiş ve dinamik yetkilendirme mantığının uygulanmasını sağlar. Bu da şirketin hassas verilere erişimi sıkı bir şekilde kontrol etmesine ve güvenliğini sağlamasına yardımcı olur.

### Webhook Authorization Yapılandırması

Webhook authorization’ı etkinleştirmek için, Kubernetes API sunucusu yapılandırılmalıdır. Bu, genellikle `--authorization-mode` parametresine `Webhook` değerinin eklenmesi ve webhook ile ilgili diğer yapılandırmaların belirtilmesi ile yapılır.

### Örnek API Sunucusu Yapılandırması:

```bash
kube-apiserver \
  --authorization-mode=Webhook \
  --authorization-webhook-config-file=/etc/kubernetes/webhook-config.yaml \
  --other-options=<other-configurations>
```

`--authorization-webhook-config-file` parametresi ile webhook yapılandırma dosyasının yolunu belirtiyoruz. Bu dosyaya webhook servisinin URL'si ve diğer iletişim detaylarını ekliyoruz.

### Webhook Yapılandırma Dosyası Örneği:

```yaml
# webhook-config.yaml
apiVersion: v1
kind: Config
clusters:
- name: webhook
  cluster:
    certificate-authority: /path/to/ca.pem
    server: https://webhook-server.local/webhook
contexts:
- context:
    cluster: webhook
    user: ""
  name: webhook
current-context: webhook
users: []
```

### Webhook’un Avantajları ve Dezavantajları

Avantajlar:

- Esneklik: Karmaşık yetkilendirme kurallarını destekler ve özelleştirilebilir.
- Dinamiklik: Canlı sistemlerde güvenlik politikalarını kolaylıkla güncelleyebilir.

Dezavantajlar:

- Performans: Her API isteği için harici bir HTTP çağrısı gerekir, bu da gecikmelere yol açabilir.
- Güvenilirlik: Harici servisin sürekli olarak erişilebilir ve güvenilir olması gerekir.

## Sonuç

Sonuç olarak, Kubernetes’te authorization, sistemin güvenliğini sağlamak için kritik bir rol oynar. Doğru şekilde yapılandırılmış yetkilendirme mekanizmaları, kullanıcıların yalnızca yetkileri çerçevesinde hareket etmelerini sağlar, böylece güvenlik riskleri minimize edilir. Gelecekte, Kubernetes’in yetkilendirme yeteneklerinin daha da gelişmesi bekleniyor. Bu, yönetimi daha kolay hale getirirken güvenlik seviyesini de artırır.

## Kaynaklar

1. Kubernetes resmi dokümantasyonu (Authorization): [Kubernetes.io](https://kubernetes.io/docs/reference/access-authn-authz/authorization/) — Authorization
2. Kubernetes resmi dokümantasyonu (RBAC): [Kubernetes.io](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) — Using RBAC
3. Kubernetes resmi dokümantasyonu (ABAC): [Kubernetes.io](https://kubernetes.io/docs/reference/access-authn-authz/abac/) — Using ABAC
4. Kubernetes resmi dokümantasyonu (Node Auth.): [Kubernetes.io — Using Node Authorization](https://kubernetes.io/docs/reference/access-authn-authz/node/)
5. Kubernetes resmi dokümantasyonu (Webhook): [Kubernetes.io](https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/) — Webhook
6. “Kubernetes Security” — Kitap: Liz Rice ve Michael Hausenblas
7. “Kubernetes Up & Running” — Kelsey Hightower, Brendan Burns, Joe Beda

## Serideki Diğer Yazılar

- [Kubernetes Security: Authentication](../kubernetes-security-authentication/)
- [Kubernetes Security: Admission Controller](../kubernetes-security-admission-controller/)
- [Kubernetes Security: Network Policies](../kubernetes-security-network-policies/)
- [Kubernetes Security: Pod Security Policies](../kubernetes-security-pod-security-policies-psp/)
- [Kubernetes Security: Secret Management](../kubernetes-security-secrets-management/)
- [Kubernetes Security: Service Accounts](../kubernetes-security-service-account/)
- [Kubernetes Security: Güvenli İletişim için TLS](../kubernetes-security-guvenli-iletisim-icin-tls/)
