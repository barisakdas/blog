---
baslik: "Mikroservislerde Birim Test"
tarih: 2023-10-31
ozet: "Mikroservis mimarileri, yazılım geliştirmenin en popüler yaklaşımlarından biri haline gelmiştir."
konu: mimari
---

Mikroservis mimarileri, yazılım geliştirmenin en popüler yaklaşımlarından biri haline gelmiştir. Bu mimaride, yazılım, birbirinden bağımsız ve küçük hizmetler olarak bölünür. Bu hizmetler, birbirleriyle ağ üzerinden iletişim kurar.

Mikroservis mimarilerinde, birim testi, yazılımın en küçük birimlerinin, yani mikroservislerin doğruluğunu ve işlevselliğini doğrulamak için çok önemlidir. Birim testleri, mikroservislerin izole bir şekilde test edilmesini sağlar. Bu da, mikroservislerin birbirinden bağımsız olarak geliştirilmesini ve test edilmesini kolaylaştırır.

![](../gorsel/mikroservislerde-birim-test/1.webp)

## Birim Testleri Nasıl Yazılır?

Birim testleri, aşağıdaki üç aşamadan oluşur:

- Arrange: Bu aşamada, test edilecek mikroservisin kullanacağı kaynaklar hazırlanır. Örneğin, mikroservis bir veritabanı kullanıyorsa, bu aşamada veritabanı nesnesi oluşturulur.
- Act: Bu aşamada, test edilecek mikroservisin metodu çalıştırılır.
- Assert: Bu aşamada, mikroservisin metodunun çıktısı doğrulanır.

## Mikroservislerde Birim Testi Yazarken Dikkat Edilmesi Gerekenler

Mikroservislerde birim testi yazarken aşağıdaki noktalara dikkat etmek gerekir:

- Birim testleri, mikroservislerin iş mantığını test etmek için yazılmalıdır. Birim testleri, mikroservislerin altyapısını veya dış sistemlerle olan etkileşimini test etmek için kullanılmamalıdır.
- Birim testleri, mikroservislerin bağımsız bir şekilde test edilmesini sağlayacak şekilde yazılmalıdır. Birim testleri, mikroservislerin birbiriyle veya dış sistemlerle olan iletişimini gerektirmemelidir.
- Birim testleri, mikroservislerin tüm olası durumlarını kapsayacak şekilde yazılmalıdır. Birim testleri, mikroservislerin normal koşullarda ve hata koşullarında doğru şekilde çalıştığını doğrulamalıdır.

## Mocking ve Stubbing

Birim testlerinde, mikroservislerin dış sistemlerle olan etkileşimini simüle etmek için mocking ve stubbing teknikleri kullanılabilir.

- Mocking: Mocking, mikroservislerin dış sistemlerle olan etkileşiminin simüle edilmesi için kullanılan bir tekniktir. Mocking, birim testlerinin daha hızlı ve daha güvenilir olmasını sağlar. Örneğin, bir mikroservis bir veritabanı kullanıyorsa, bu mikroservisin veritabanı metodunu test etmek için veritabanı nesnesi yerine bir mock nesnesi kullanılabilir.
- Stubbing: Stubbing, birim testlerinde, mikroservislerin dış sistemlerden gelen yanıtların simüle edilmesi için kullanılan bir tekniktir. Stubbing, birim testlerinin daha gerçekçi olmasını sağlar. Örneğin, bir mikroservis bir API kullanıyorsa, bu mikroservisin API metodunu test etmek için API’dan gelen yanıtları simüle etmek için bir stub kullanılabilir.

## BDD (Behavior-Driven Development)

BDD (Behavior-Driven Development), birim testlerini davranış odaklı bir şekilde yazmak için kullanılan bir yaklaşımdır. BDD, birim testlerinin daha anlamlı ve okunaklı olmasını sağlar. BDD’de, birim testleri, “Gereksinimler” ve “Eylemler” olmak üzere iki bölümden oluşur.

- Gereksinimler: Gereksinimler, mikroservisin yapması gerekenleri tanımlayan ifadelerdir.
- Eylemler: Eylemler, mikroservisin bu gereksinimleri nasıl karşıladığını gösteren ifadelerdir.

## Mikroservislerde Birim Testi Yazmak İçin Bazı İpuçları

- Birim testlerini geliştirmeye başlamadan önce, mikroservisin iş mantığını iyice anlayın.
- Birim testlerini yazmak için bir plan yapın. Bu plan, test kapsamını ve test senaryolarını belirlemenize yardımcı olacaktır.
- Birim testlerini basit tutun. Birim testleri, mikroservisin tek bir işlevini test etmelidir.
- Birim testlerini düzenli olarak güncelleyin. Mikroserviste yapılan değişiklikleri yansıtmak için birim testlerini güncelleyin.

## Kod Örneği

```csharp
public class MyService
{
    public int Add(int a, int b)
    {
        return a + b;
    }
}
```

Bu metot için yazılmış bir birim testi aşağıdaki gibi olabilir:

```csharp
[Fact]
public void Add_ShouldReturnTheSumOfTwoNumbers()
{
    // Arrange
    int a = 1;
    int b = 2;

    // Act
    int result = MyService.Add(a, b);

    // Assert
    Assert.Equal(3, result);
}
```

u birim testi, `MyService.Add()` metodunun iki sayının toplamını döndürdüğüne dair bir doğrulama yapar.

Bu birim testi, aşağıdaki aşamalardan oluşur:

- Arrange: Bu aşamada, `MyService.Add()` metodunun kullanacağı değerler hazırlanır.
- Act: Bu aşamada, `MyService.Add()` metodu çalıştırılır.
- Assert: Bu aşamada, `MyService.Add()` metodunun çıktısı doğrulanır.

Bu birim testinde, `a` ve `b` değişkenleri, `MyService.Add()` metoduna gönderilecek değerlerdir. `Assert.Equal()` metodu, `MyService.Add()` metodunun çıktısının `3` değerine eşit olduğunu doğrular.

Bu birim testi, mikroservisin iş mantığını test eder. Mikroservisin altyapısı veya dış sistemlerle olan etkileşimi test etmez.

Bu birim testi, mikroservisin bağımsız bir şekilde test edilmesini sağlar. `MyService.Add()` metodu, bir veritabanı veya API ile etkileşime girmez.

Bu birim testi, mikroservisin tüm olası durumlarını kapsayacak şekilde yazılmıştır. `MyService.Add()` metodu, iki sayının toplamını döndürür. Bu durumda, bu birim testi, `a` ve `b` değişkenlerinin her biri için olası tüm değerleri kapsar.

## Mocking ve Stubbing Kullanımı

Mocking ve stubbing teknikleri, birim testlerini daha hızlı ve daha güvenilir hale getirmek için kullanılabilir.

Örneğin, bir mikroservis bir veritabanı kullanıyorsa, `MyService.Add()` metodunu test etmek için veritabanı nesnesi yerine bir mock nesnesi kullanılabilir. Bu, birim testinin veritabanına gerçek bir bağlantı yapmasına gerek kalmadan daha hızlı çalışmasını sağlar.

Ayrıca, mikroservis bir API kullanıyorsa, `MyService.Add()` metodunu test etmek için API'dan gelen yanıtları simüle etmek için bir stub kullanılabilir. Bu, birim testinin API'ya gerçek bir istek göndermesine gerek kalmadan daha güvenilir çalışmasını sağlar.

## BDD Kullanımı

BDD (Behavior-Driven Development), birim testlerini davranış odaklı bir şekilde yazmak için kullanılan bir yaklaşımdır. BDD, birim testlerinin daha anlamlı ve okunaklı olmasını sağlar.

BDD’de, birim testleri, “Gereksinimler” ve “Eylemler” olmak üzere iki bölümden oluşur.

Gereksinimler: Gereksinimler, mikroservisin yapması gerekenleri tanımlayan ifadelerdir.

Eylemler: Eylemler, mikroservisin bu gereksinimleri nasıl karşıladığını gösteren ifadelerdir.

Örneğin, `MyService.Add()` metodu için yazılmış bir BDD birim testi aşağıdaki gibi olabilir:

```csharp
[Fact]
public void Add_ShouldReturnTheSumOfTwoNumbers()
{
    // Given
    int a = 1;
    int b = 2;

    // When
    int result = MyService.Add(a, b);

    // Then
    Assert.Equal(3, result);
}
```

Bu birim testi, `MyService.Add()` metodunun iki sayının toplamını döndürdüğüne dair bir doğrulama yapar. Ancak, bu birim testi, BDD yaklaşımını kullanarak yazılmıştır.

## Mock Kütüphanesi Kullanarak Test Yazma

Mock kütüphaneleri, birim testleri yazarken kullanılan araçlardır. Mock kütüphaneleri, test edilecek kod için gerekli olan ancak gerçek dünyada erişilemeyen veya kontrol edilemeyen sistemleri veya kaynakları simüle etmek için kullanılır.

Mock kütüphaneleri, birim testlerinin daha hızlı ve daha güvenilir olmasını sağlar. Bunun nedeni, mock kütüphanelerinin, test edilen kodun gerçek dünyadaki sistemlerle veya kaynaklarla etkileşimini simüle ederek, test edilen kodun bu sistemlerden veya kaynaklardan bağımsız olarak doğru şekilde çalıştığını doğrulamasıdır.

Mock kütüphaneleri, çeşitli şekillerde kullanılabilir. Örneğin, bir mock kütüphanesi, bir veritabanı veya API gibi dış bir sistemi simüle etmek için kullanılabilir. Ayrıca, bir mock kütüphanesi, test edilmeyen bir kod parçasının davranışını simüle etmek için de kullanılabilir.

.NET için birçok farklı mock kütüphanesi mevcuttur. Bu kütüphaneler, farklı özellikler ve yetenekler sunar. Hangi mock kütüphanesini kullanacağınıza karar verirken, ihtiyaçlarınıza ve tercihlerinize göre seçim yapabilirsiniz.

Mock kütüphanelerinin faydaları

- Birim testlerinin daha hızlı ve daha güvenilir olmasını sağlar.
- Test edilen kodun gerçek dünyadaki sistemlerle veya kaynaklarla etkileşimini simüle ederek, test edilen kodun bu sistemlerden veya kaynaklardan bağımsız olarak doğru şekilde çalıştığını doğrular.
- Karmaşık test senaryolarını kolaylaştırmaya yardımcı olur.

Mock kütüphanelerinin dezavantajları

- Mock kütüphanelerinin kullanımının öğrenilmesi zaman alabilir.
- Mock kütüphaneleri, test edilen kodun gerçek dünyadaki performansını doğru olarak yansıtmayabilir.

## Örnek Kütüphaneler

*Moq:* Moq, .NET için en popüler mock kütüphanesidir. Güçlü, esnek ve kullanımı kolay bir kütüphanedir. Moq, mock nesnelerinin özelliklerini ve metodlarını ayarlamak için çeşitli yöntemler sunar.

*Castle Windsor:* Castle Windsor, .NET için eksiksiz bir test çerçevesidir. Mocking, stubbing ve parametreleştirme gibi çeşitli test tekniklerini destekler. Castle Windsor, büyük ölçekli projeler için uygun bir seçimdir.

*NSubstitute:* NSubstitute, .NET için güçlü ve esnek bir mock kütüphanesidir. Moq’a benzer özelliklere sahiptir, ancak daha da fazla özellik sunar. NSubstitute, özellikle karmaşık mock senaryoları için uygun bir seçimdir.

*FakeItEasy:* FakeItEasy, .NET için basit ve kullanımı kolay bir mock kütüphanesidir. Moq’a göre daha az özellik sunar, ancak kullanımı daha kolaydır. FakeItEasy, özellikle küçük ölçekli projeler için uygun bir seçimdir.

Kütüphanelerden birisi seçildikten sonra aşağıdaki adımları izleyerek test işlemlerinizi yapabilirsiniz.

## 1. Mock kütüphanesini yükleme

İlk olarak, kullanmak istediğiniz mock kütüphanesini yüklemeniz gerekir. Örneğin, `Moq` kütüphanesini yüklemek için aşağıdaki komutu kullanabilirsiniz:

```csharp
dotnet add package Moq
```

## 2. Mock nesnesi oluşturma

Mock nesnesi oluşturmak için, `Mock` sınıfını kullanabilirsiniz. Örneğin, aşağıdaki gibi bir mock nesnesi ile bir kitap respository servisi oluşturabilirsiniz:

```csharp
var _repository = new Mock<IBookRepository>();
```

Not: Bu durumu DI içerisinde kullandığınız interface sınıflarında da kullanabilirsiniz:

```csharp
private readonly Mock<IBookRepository> _repository;

public BookService(Mock<IBookRepository> repository)
  => _repository = repository;
```

## 3. Mock nesnesinin özelliklerini ayarlama

Mock nesnesinin özelliklerini ayarlamak için, `Setup()` metodunu kullanabilirsiniz. Örneğin, aşağıdaki gibi bir mock nesnesinin `Insert()` metodunun döndüreceği değeri ayarlayabilirsiniz:

```csharp
_repository.Setup(x => x.Insert(new Book { Title = "Test Book" }))
    .Returns(new Book { Id = 1 });
```

Bu kod, `Insert()` metoduna gönderilen `Book` nesnesinin `Title` özelliğinin "Test Book" değerine sahip olduğunu ve metodun `Book` nesnesi döndüreceğini ayarlar.

## 4. Mock nesnesini kullanmak

Mock nesnesini kullanmak için, `Mock` sınıfının `Call()` metodunu kullanabilirsiniz. Örneğin, aşağıdaki gibi bir mock nesnesinin `Insert()` metodunu çağırabilirsiniz:

```csharp
var book = _repository.Call(x => x.Insert(new Book { Title = "Test Book" }));
```

Bu kod, `Insert()` metodunu çağırır ve metodun döndürdüğü `Book` nesnesini `book` değişkenine atar.

## 5. Mock nesnesini test etmek

Mock nesnesini test etmek için, bir birim testi yazmanız gerekir. Bu birim testi, mock nesnesinin özelliklerini ve metodlarını doğrulamalıdır. Örneğin, aşağıdaki gibi bir birim testi yazabilirsiniz:

```csharp
[Fact]
public void AddBook_ShouldReturnTheBookId()
{
    // Mock nesnesini oluşturun
    var repository = new Mock<IBookRepository>();

    // Mock nesnesinin özelliklerini ayarlayın
    repository.Setup(x => x.Insert(new Book { Title = "Test Book" }))
        .Returns(new Book { Id = 1 });

    // Mock nesnesini kullanın
    var book = repository.Call(x => x.Insert(new Book { Title = "Test Book" }));

    // Mock nesnesinin özelliklerini doğrulayın
    Assert.Equal("Test Book", book.Title);
    Assert.Equal(1, book.Id);
}
```

Bu birim testi, `Insert()` metodunun döndürdüğü `Book` nesnesinin `Title` özelliğinin "Test Book" değerine sahip olduğunu ve `Id` özelliğinin 1 değerine sahip olduğunu doğrular.

Bu adımlarla, .NET 7'de hazır mock kütüphanelerini kullanarak mock nesneleri oluşturabilir ve bu nesneleri kullanarak birim testleri yazabilirsiniz.

.NET 7'de kullanılabilecek bazı hazır mock kütüphaneleri şunlardır:

- Moq: .NET için en popüler mock kütüphanesidir.
- Castle Windsor: .NET için eksiksiz bir test çerçevesidir.
- NSubstitute: .NET için güçlü ve esnek bir mock kütüphanesidir.
- FakeItEasy: .NET için basit ve kullanımı kolay bir mock kütüphanesidir.

Hangi mock kütüphanesini kullanacağınıza karar verirken, ihtiyaçlarınıza ve tercihlerinize göre seçim yapabilirsiniz.

## Sonuç

Mikroservislerde birim testi, yazılım geliştirme sürecinin önemli bir parçasıdır. Birim testleri, yazılımın kalitesini ve güvenilirliğini artırmaya yardımcı olur.

Bu makalede, mikroservislerde birim testi nasıl yazılır sorusunun cevabı verilmiştir. Ayrıca, mocking, stubbing ve BDD gibi tekniklerin kullanımı da tartışılmıştır.
