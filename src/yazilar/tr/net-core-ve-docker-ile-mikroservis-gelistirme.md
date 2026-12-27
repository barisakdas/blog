---
baslik: ".NET Core ve Docker ile Mikroservislerin Geliştirilmesi ve Yayınlanması: Hızlı ve Güvenli Bir Yaklaşım"
tarih: 2023-05-06
ozet: "Mikroservisler, yazılım mimarisi alanında son yılların en popüler trendlerinden bir tanesi olmayı başardı."
konu: bulut
---

Mikroservisler, yazılım mimarisi alanında son yılların en popüler trendlerinden bir tanesi olmayı başardı. Bu yaklaşım, uygulamaları küçük, bağımsız, modüler hizmetlere bölerek geliştirmeyi kolaylaştırır. Böylece, ekipler daha hızlı ve daha esnek bir şekilde çalışabilirler. Ancak, mikroservislerin doğru bir şekilde yönetilmesi ve yayınlanması, bazı zorluklar doğurabilir.

Bu makalede, .NET Core ve Docker kullanarak mikroservislerin geliştirilmesi ve yayınlanması için hızlı ve güvenli bir yaklaşım sunmaya çalışacağız. İlk olarak, Docker’ın ne olduğunu ve nasıl çalıştığını anlatıp daha sonra, .NET Core ile bir mikroservis yazacak ve bu mikroservisi Docker üzerinde nasıl çalıştıracağımızı göstereceğiz. Son olarak, bu mikroservisi yayınlamak için kullanabileceğiniz farklı yöntemleri ele alacağız.

## 1. Docker Nedir ve Nasıl Çalışır?

Docker, uygulamaları sanal ortamda çalıştırmak için kullanılan açık kaynaklı bir platformdur. Bu platform, uygulamaların tüm bağımlılıklarını tek bir konteyner halinde paketlemeyi sağlar. Böylece, uygulamaların farklı ortamlarda çalıştırılması kolaylaşır. Örneğin, geliştirme, test ve üretim ortamlarında aynı konteyneri kullanabilirsiniz.

Docker, iki ana bileşenden oluşur: Docker Engine ve Docker Hub. Docker Engine, konteynerleri çalıştırmak için gerekli olan tüm araçları sağlar. Docker Hub ise, Docker konteynerlerinin paylaşılabildiği bir merkezi depodur.

## 2. .NET Core ile Mikroservis Yazma

.NET Core, Microsoft tarafından geliştirilen açık kaynaklı bir platformdur ve cross platform desteği sağlar. Bu platform üzerinde bir çok geliştirme seçeneğini bulabiliriz. Mikroservis bunlardan bir tanesidir.

Bir mikroservis oluşturmak için, öncelikle .NET Core SDK’yı yüklemeliyiz. Ardından, bir konsol uygulaması projesi oluşturabiliriz. Bu proje, mikroservisimizin temel yapısını sağlar.

```csharp
using System;

namespace Microservice
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello World!");
        }
    }
}
```

Yukarıdaki kod, basit bir “Hello World” mesajı yazdıran bir konsol uygulamasıdır.

## 3. Uygulamayı Docker İle Ayağa Kaldırma

Bu uygulamayı Docker üzerinde çalıştırmak için Dockerfile adında bir dosya oluşturmalıyız. Bu dosya, Docker konteynerlerinde çalıştırmak için gereken tüm adımları içerir.

Aşağıdaki kodu, “Hello World” uygulamamızı Docker konteynerinde çalıştırmak için kullanabilirsiniz:

```sql
FROM mcr.microsoft.com/dotnet/runtime:5.0 AS base
WORKDIR /app

FROM mcr.microsoft.com/dotnet/sdk:5.0 AS build
WORKDIR /src
COPY ["hello-world.csproj", ""]
RUN dotnet restore "./hello-world.csproj"
COPY . .
WORKDIR "/src/."
RUN dotnet build "hello-world.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "hello-world.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "hello-world.dll"]
```

Bu Dockerfile, önce .NET Core runtime’ı içeren bir taban görüntüsü (base) kullanarak bir çalışma ortamı oluşturur. Daha sonra, .NET Core SDK’yı içeren bir build görüntüsü (build) kullanarak uygulamamızı derler ve yayımlar. Son olarak, oluşturulan yayınlanmış uygulamayı çalıştırmak için base görüntüsünü (final) kullanır.

Dockerfile’ı oluşturduktan sonra, aşağıdaki adımları izleyerek Docker üzerinde uygulamayı çalıştırabilirsiniz:

1. Terminali açın ve uygulamanızın bulunduğu dizine gidin.
2. Dockerfile’ı bu dizine kaydedin.
3. Aşağıdaki komutu çalıştırın:

```
docker build -t hello-world .
```

Bu komut, Dockerfile'ı kullanarak bir görüntü (image) oluşturur ve etiketler (tag) hello-world olarak belirler. Daha sonra aşağıda verilen kod ile uygulamanızı ayağa kaldırmanız mümkün olacaktır.

```typescript
docker run hello-world
```

Bu komut, oluşturduğunuz görüntüyü bir konteyner olarak çalıştırır ve “Hello World” mesajını konsolda görüntüler.

Bu örnekte, basit bir “Hello World” uygulamasını Docker üzerinde çalıştırmayı öğrendik. Daha karmaşık uygulamaları Docker konteynerleriyle birlikte çalıştırmak için, Dockerfile’ı ve Docker Compose dosyalarınızı gerektiği gibi yapılandırmalısınız. Ayrıca, Kubernetes gibi konteyner orkestrasyon araçlarını kullanarak uygulamalarınızın dağıtımını otomatikleştirebilirsiniz.

Bununla birlikte birden fazla uygulamayı aynı anda ve aynı networkte ayağa kaldırmak için Dockercompose yapısını kullanabilirsiniz. Aşağıda basit bir dockercompose.yaml dosyası görebilirsiniz.

```yaml
version: '3'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "8080:80"
```

Bu dosya, tek bir mikroservisi (api) ve bu mikroservisin Dockerfile dosyasını içerir. Ayrıca, 8080 numaralı portu yerel 80 numaralı porta yönlendirmektedir.

Docker Compose dosyasını çalıştırmak için, terminalde projenin bulunduğu dizine gidin ve aşağıdaki komutu çalıştırın:

```typescript
docker-compose up
```

Bu komut, Docker Compose dosyasındaki tüm mikroservisleri ayağa kaldırır. Artık, mikroservislerimiz Docker üzerinde çalışır ve birbirleriyle iletişim kurabilirler.

## Sonuç

Sonuç olarak, .NET Core ve Docker kullanarak mikroservislerin hızlı ve güvenli bir şekilde geliştirilmesi ve yayınlanması mümkündür. Bu yaklaşım sayesinde, yazılım geliştirme süreci daha hızlı ve verimli hale gelirken, aynı zamanda dağıtım süreci daha güvenli ve esnek hale gelir. Ayrıca, mikroservislerin avantajları sayesinde, ölçeklenebilir ve esnek bir mimari oluşturulabilir, uygulama ömrü boyunca yönetim ve bakım kolaylaştırılabilir.

Bu makalede, .NET Core ve Docker teknolojileri hakkında bir genel bakış sağladık, ardından mikroservislerin nasıl geliştirilebileceğini ve Docker konteynerleri kullanarak nasıl dağıtılabileceğini gösterdik. Ayrıca, mikroservislerin avantajlarını ve kullanım senaryolarını örneklerle ele aldık. Umarız bu makale, .NET Core ve Docker kullanarak mikroservislerin geliştirilmesi ve yayınlanması hakkında genel bir anlayış sağlamıştır ve yazılım geliştirme sürecinde faydalı olmuştur.
