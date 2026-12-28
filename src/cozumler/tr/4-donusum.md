---
baslik: Monolitten mikroservislere
kod: donusum
hizmet: danismanlik
ozet: Eski sistemlerin Azure üzerinde konteyner olarak çalışan servislere dönüştürülmesi.
rol: Dönüşümlerden birini baştan sona yönettim
teknoloji: Azure Kubernetes Service, Docker, .NET
cizim:
  - { ad: Önce, kutular: [Monolit uygulama] }
  - { ad: Azure Kubernetes Service, kutular: [Mikroservis, Mikroservis, Mikroservis, Mikroservis], vurgu: true }
---

#### Sorun

Monolit bir uygulamada küçük bir değişiklik için bile bütün uygulamayı yeniden dağıtmak gerekir. Parçalar ayrı ayrı ölçeklenemez.

#### Çözüm

En az üç eski sistem, Azure Kubernetes Service üzerinde çalışan mikroservislere dönüştürüldü. Bunlardan biri tek başına en az dört servise ayrıldı. Dönüşümlerden birini baştan sona ben yönettim, geliştirmede yapay zekâdan yararlandım.

#### Sonuç

Baştan sona yönettiğim sistem canlıda. Kalan eski projelerde ekiplere kurumsal standartlar, skill'ler ve ajanlarla yol gösteriyorum.
