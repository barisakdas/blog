---
baslik: AI Gateway
kod: ai-gateway
hizmet: destekli-mimari
ozet: Ekiplerin ve ajanların dil modellerine tek noktadan, denetimli biçimde erişmesi.
rol: Tasarım ve kurulum. AI Gateway'in sorumluluğu bende.
teknoloji: Azure API Management, Azure AI Foundry
cizim:
  - { ad: Kullananlar, kutular: [Yazılım ekipleri, AI ajanları] }
  - { ad: AI Gateway, kutular: [Azure API Management], vurgu: true }
  - { ad: Azure AI Foundry, kutular: [Dil modelleri] }
---

#### Sorun

Her ekip dil modeline kendi anahtarıyla bağlanırsa kimin hangi modeli kullandığı görülmez. Erişim kuralları da her uygulamada yeniden yazılır.

#### Çözüm

Azure API Management üzerinde merkezi bir AI Gateway kurdum. Modeller Azure AI Foundry'de çalışıyor, ekipler ve ajanlar onlara AI Gateway üzerinden erişiyor.

#### Sonuç

Model erişim kuralları tek yerden yönetiliyor. Ekipler de ajanlar da modellere aynı noktadan bağlanıyor.
