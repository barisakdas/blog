---
baslik: "Kubernetes Security: Authentication"
tarih: 2024-05-13
ozet: "Kubernetes kimlik doğrulaması: kullanılan yöntemler ve kubeconfig dosyasının yapısı."
konu: bulut
---

Kubernetes artık modern yazılım geliştirme ve dağıtım süreçlerinde olmazsa olmaz bir parça haline geldi, değil mi? Bu platform, container tabanlı uygulamaların yönetimi ve orkestrasyonunda gerçekten güçlü araçlar sunuyor. Ama tabii, güvenlik meselesi de cabası. Kubernetes güvenliği, işte o platformda koşturduğumuz uygulamaların korunması, saldırılara karşı sağlam olması açısından gerçekten hayati önem taşıyor. Yani, veri sızıntılarından tutun da yetkisiz erişime kadar, potansiyel tehlikeleri bertaraf etmek için kritik bir rol oynuyor.

![](../gorsel/kubernetes-security-authentication/1.webp)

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

![](../gorsel/kubernetes-security-authentication/2.webp)

## Kubernetes Authentication Yapısı

### Neden Authentication Kullanılır?

Hadi bu konuyu biraz daha samimi bir dille açalım. Yani, authentication denen olay, Kubernetes’te birisinin ya da bir servisin kim olduğunu doğrulamak için kullanılıyor. Bu aslında evinizin kapısını çalan bir misafirin kimlik kartını kontrol etmek gibi bir şey. Özellikle de herhangi bir erişim talebi olduğunda, bu işlem çok önemli. Çünkü authentication olmadan, yani kimlik doğrulama yapılmadan, Kubernetes API’sine erişmek pek de güvenli olmaz. Bir nevi kapıları kilitli olmayan bir ev gibi düşünebilirsiniz, herkes istediği gibi içeri girebilir. Tabii ki bu da ciddi güvenlik açıklarına yol açabilir.

### Ne İşe Yarar?

Authentication aslında güvenliğin temel taşı ve ilk adımı diyebiliriz. Kimlik doğrulama sağlandıktan sonra, kullanıcının ne yapabileceği de değerlendirilir. Yani, aslında bu adım, evinizde hangi odalara misafirlerin girebileceğini belirlemek gibi bir şey. Öyle değil mi?

### Authentication Türleri

Konuyu biraz daha sıcak bir dille anlatacak olursak: Kubernetes’te birkaç farklı kimlik doğrulama yöntemi var. Mesela, ilk olarak “Statik Token File” denen bir şey var. Bu, adeta evinizin anahtarını komşunuzun kapısının altına bırakmak gibi. Yani, bir dosyada saklanan token’lar aracılığıyla kimlik doğrulama yapılıyor.

Sonra, “Client Certificates” denen bir yöntem var. Bu, adeta evinizin kapısında kullandığınız anahtar gibi düşünebilirsiniz. Kullanıcılar veya servisler, TLS sertifikaları kullanarak kimliklerini doğruluyorlar. Yani, adeta o kapının özel bir anahtarı gibi.

Bir de “Basic Authentication” var. Bu, adeta evinizin kapısını kilitlemek gibi bir şey. Kullanıcı adı ve şifre ile doğrudan kimlik doğrulama yapılıyor. Yani, kapıyı açmak için doğru anahtarı kullanmak gerekiyor.

“Service Account Tokens” ise daha farklı bir şey. Bu, adeta evinizdeki güvenlik sistemi gibi düşünebilirsiniz. Kubernetes API’leriyle etkileşimde bulunan pod’lar için otomatik olarak yönetilen token’lar kullanılıyor.

Ve son olarak, “Third-Party Authentication” denen bir yöntem var. Bu, adeta misafirlerinizi evinize davet etmek gibi. Yani, OpenID Connect (OIDC), LDAP gibi harici kimlik doğrulama servisleri kullanılıyor. İşte, bu yöntemlerin her biri farklı bir güvenlik katmanı sağlıyor, böylece Kubernetes ortamını daha güvenli hale getiriyor.

## Kubernetes Kimlik Doğrulama ve Kubeconfig Yapısı

Kubernetes cluster’ına erişirken, önemli bir parça var: kubeconfig dosyası. Bu dosya, adeta evinizin anahtarlık dolabı gibi düşünebilirsiniz. İçinde, kullanıcılar, context’ler ve cluster’larla ilgili nasıl yönetileceğini tanımlayan bilgiler var.

Aslında, bu dosya, kubectl gibi araçların Kubernetes ile iletişim kurabilmesi için bir nevi rehber görevi görüyor. İçinde, bağlantı bilgileri, kimlik doğrulama bilgileri ve hangi context’in veya cluster’ın kullanılacağı gibi bilgiler bulunuyor.

Yani, bu dosya aslında bize, Kubernetes dünyasında gezinirken haritayı ve anahtarları sağlıyor diyebiliriz. Bu sayede, her şey daha düzenli ve kolay oluyor. İşte, bu küçük dosya, aslında Kubernetes dünyasında büyük bir role sahip.

### Kubeconfig Dosyasında Temel Bileşenler

Kubeconfig dosyası dediğimiz şey aslında birkaç önemli bileşeni içeriyor. Bir nevi, evinizin anahtarlık dolabında sakladığınız önemli eşyalar gibi düşünebilirsiniz.

İlk olarak, “Clusters” yani “Küme” kısmı var. Bu, adeta evinizin adresini ve güvenlik sistemini içeren bilgiler gibi. Yani, kubectl gibi araçlar hangi Kubernetes kümesi ile iletişim kuracaklarını buradan öğreniyorlar.

Sonra, “Users” yani “Kullanıcılar” kısmı var. Burası da adeta kimlik kartlarınızın ve anahtarlarınızın saklandığı yer gibi. Bu bölümde, farklı kimlik doğrulama yöntemlerine ait bilgiler bulunur. Yani, sertifikalar, token’lar, hatta kullanıcı adı ve şifre gibi bilgiler burada yer alır.

Ve son olarak, “Contexts” yani “Bağlamlar” kısmı var. Bu da adeta sizin hangi evde, hangi odada olduğunuzu belirten bir işaret gibi düşünebilirsiniz. Bir context, bir kullanıcıyı, bir kümeyi ve varsayılan olarak kullanılacak namespace’i ilişkilendirir. Yani, sizin farklı cluster’lar ve namespace’ler arasında kolayca geçiş yapmanızı sağlar.

İşte, bu bileşenler bir araya gelerek kubeconfig dosyasını oluşturuyorlar ve Kubernetes dünyasında gezinmeyi daha kolay ve güvenli hale getiriyorlar.

### Kubeconfig Örneği ve Uygulama

Diyelim ki, bir geliştirici hem test hem de üretim ortamlarına sahip bir Kubernetes cluster’ını yönetiyor. Bu durumda, her iki ortam için ayrı context’ler tanımlayabiliriz.

Şimdi, basit bir kubeconfig dosyasına bir göz atalım:

```yaml
apiVersion: v1
kind: Config
clusters:
- name: development-cluster
  cluster:
    server: https://dev.example.com
    certificate-authority: /path/to/ca.pem
users:
- name: dev-user
  user:
    client-certificate: /path/to/dev.crt
    client-key: /path/to/dev.key
contexts:
- name: dev-context
  context:
    cluster: development-cluster
    user: dev-user
    namespace: development
current-context: dev-context
```

Bu dosyada, `development-cluster`adında bir Kubernetes cluster’ı, `dev-user` adında bir kullanıcı ve `dev-context`adında bir context tanımlanmış. Geliştirici kubectl komutlarını çalıştırdığında, bu context otomatik olarak development-cluster üzerinde dev-user kimliği ile işlem yapılmasını sağlar.

Kubeconfig dosyası, Kubernetes dünyasındaki güvenlik ve erişim yönetiminin kalbidir diyebiliriz. Kullanıcıların farklı Kubernetes cluster’larına ve farklı erişim seviyelerine kolayca erişmelerini sağlar. Gelecekte, daha karmaşık ve dinamik kimlik doğrulama ve erişim senaryolarının yönetilmesi için Kubeconfig yapısının geliştirilmesi bekleniyor. Bu, kullanıcıların daha güvenli ve verimli bir şekilde çalışmasını sağlarken, Kubernetes güvenlik standartlarını da güçlendirir.

## Örnekler ve Uygulamalar

Örneğin, bir geliştirme ekibi Kubernetes cluster’ını kullanıyor. Her bir ekip üyesi için, rollerine ve sorumluluklarına uygun erişim sağlamak önemlidir. Bunun için, client certificates yani istemci sertifikaları kullanılabilir. Bu sertifikalar, kullanıcıların kimliklerini doğrulamak ve onlara uygun erişim seviyelerini tanımlamak için kullanılır. Yani, adeta her bir ekip üyesinin elindeki anahtarlar gibi düşünebilirsiniz. Kimin hangi kapıyı açabileceğini belirlerler.

Başka bir senaryoda ise, bir uygulama Kubernetes içinde çalışırken harici bir veritabanına erişim gerekebilir. İşte burada, bir service account yani hizmet hesabı kullanarak ve bu hesaba ait otomatik yönetilen token’lar aracılığıyla güvenli bir şekilde kimlik doğrulaması gerçekleştirilebilir. Yani, adeta uygulamanın kendi özel anahtarını kullanarak dışarıdaki bir kapıyı açması gibi düşünebiliriz. Bu da işlerin daha güvenli ve düzenli olmasını sağlar.

## Sonuç

Kubernetes authentication yani kimlik doğrulama, sanki evinizdeki anahtar gibi, güvenli bir cluster operasyonunun temel taşıdır. Bu, sadece doğru kişilerin ve servislerin uygun erişim seviyeleri ile sisteme erişebilmesini sağlar. Yani, adeta evinizde sadece sizin veya ailenizin anahtarlarının işe yaraması gibi düşünebilirsiniz. Bu da verilerinizi ve sisteminizi korur.

Gelecekte, Kubernetes’in kimlik doğrulama mekanizmalarının daha da gelişeceğini ve daha güçlü güvenlik protokolleri ile entegre olacağını düşünebiliriz. Yani, adeta evinizin güvenlik sisteminin daha da akıllanıp, daha güçlü hale gelmesi gibi. Sonuç olarak, Kubernetes hem daha güvenli hem de daha kullanışlı bir platform haline gelecek.

### Kaynaklar

1. Kubernetes resmi dokümantasyonu: Kubernetes.io
2. “Kubernetes Security” — Book by Liz Rice and Michael Hausenblas

## Serideki Diğer Yazılar

- [Kubernetes Security: Authorization](../kubernetes-security-authorization/)
- [Kubernetes Security: Admission Controller](../kubernetes-security-admission-controller/)
- [Kubernetes Security: Network Policies](../kubernetes-security-network-policies/)
- [Kubernetes Security: Pod Security Policies](../kubernetes-security-pod-security-policies-psp/)
- [Kubernetes Security: Secret Management](../kubernetes-security-secrets-management/)
- [Kubernetes Security: Service Accounts](../kubernetes-security-service-account/)
- [Kubernetes Security: Güvenli İletişim için TLS](../kubernetes-security-guvenli-iletisim-icin-tls/)
