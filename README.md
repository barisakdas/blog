# Barış Akdaş, blog

Markdown dosyalarından üretilen kişisel teknoloji blogu. Astro ile derlenir, çıktısı düz HTML'dir. Ana sayfadaki yazılım mimarisi maketi three.js ile çizilir ve sayfa kaydıkça kat kat kurulurken kamera su yüzeyinden deniz dibine iner.

## Çalıştırma

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne yayın çıktısı
```

Node 22.23.4 veya üstü gerekir.

## Yayın

`main` dalına her gönderimde GitHub Actions siteyi derler ve https://barisakdas.github.io/blog/ adresinde yayınlar.

## Yazı ekleme

Türkçe yazı `src/yazilar/tr`, İngilizce yazı `src/yazilar/en` klasörüne konur. Yazı yalnızca kendi dilindeki listede, aramada ve RSS'te görünür:

```md
---
baslik: İlk denemem
tarih: 2027-01-15
ozet: Aramalarda ve RSS'te görünen cümle.
konu: mimari
isaret: v1
taslak: true
---

Yazının kendisi.
```

| Alan | Zorunlu | Açıklama |
| --- | --- | --- |
| `baslik` | evet | |
| `tarih` | evet | `yıl-ay-gün` |
| `ozet` | hayır | Arama sonuçlarında ve RSS'te görünür |
| `konu` | hayır | `mimari`, `yapay-zeka`, `bulut`, `oyun`. Listedeki kutuya konunun simgesi gelir. Simgeler: `src/layouts/KonuSimgesi.astro` |
| `ceviri` | hayır | Yazının öteki dildeki dosya adı, `.md` olmadan. İki yazıdan birine yazmak yeter, sayfalar birbirine bağlanır |
| `arama` | hayır | Yazıda geçmeyen ama okurun arayabileceği sözler: `[rollback, eski sürüme dönmek]` |
| `isaret` | hayır | 3D maketteki turuncu kartın üstündeki işaret, en çok 4 karakter. Yoksa başlığın ilk harfi |
| `taslak` | hayır | `true` ise yalnızca `npm run dev` sırasında görünür |

Dosya adı adres olur: `tr/ilk-denemem.md` → `/yazi/ilk-denemem/`, `en/my-first.md` → `/en/post/my-first/`. Görseller yazının yanına konup `![açıklama](./foto.jpg)` ile çağrılır.

## Arama

`/yazilar/` ve `/en/posts/` sayfalarındaki arama tarayıcıda çalışır, sunucu ya da API anahtarı istemez. Soru cümlesindeki boş sözleri atar, Türkçe ekleri ayıklar, Türkçe karaktersiz yazımı ve küçük yazım hatalarını tanır, sonra yazıları puanlar.

Anlamı bir dil modeli gibi çıkarmaz. "rollback" ile "geri alma" gibi karşılıkları `src/kavramlar.ts` dosyasından bilir. Bir yazı beklediğin soruda çıkmıyorsa karşılığı oraya ya da yazının `arama` alanına ekle.

## Ana sayfa bölümleri

Menüdeki sayfaların her biri için bir bölüm var, metinleri `src/paneller/tr` ve `src/paneller/en` klasörlerinde. Dosya adının başındaki sayı sırayı belirler. Başlık menüden, altındaki bağlantılar o sayfanın içeriğinden gelir (yazılarda son üç yazı).

## Değiştirilecek yerler

- Ad, unvan, açılış cümlesi, hesap bağlantıları: `src/site.ts`
- Hakkımda sayfası: `src/hakkimda/tr.md` ve `src/hakkimda/en.md`. Deneyim, eğitim ve teknolojiler dosyanın başındaki alanlarda, fotoğraf aynı klasörde
- Hizmetler: `src/hizmetler/tr` ve `src/hizmetler/en`. `kod` alanı iki dilde aynı olmalı, simge ve iletişim formundaki konu ona göre seçilir
- Örnek çözümler: `src/cozumler/tr` ve `src/cozumler/en`. Hizmetler sayfasında, `hizmet` alanındaki hizmetin altında görünür. `cizim` alanı mimari çizimi oluşturur, `vurgu: true` olan kat turuncu görünür
- İletişim adresi: `src/site.ts` içindeki `eposta`. Site sunucusuz olduğu için form ziyaretçinin mail uygulamasını hazır metinle açar
- Düğme ve menü yazıları, sayfa adresleri: `src/diller.ts`
- Logo: `src/logo.svg`. Değiştirince `node araclar/gorseller.mjs` ikonları ve paylaşım görselini yeniden üretir (Chrome gerekir)
- Yayın adresi: `.github/workflows/yayin.yml` içindeki `SITE` ve `BASE_PATH`
- Renkler ve yazı tipleri: `src/styles/genel.css`
- 3D sahnenin akışı: `src/sahne/sahne.ts`, maketin katları: `src/sahne/maket.ts`, arka plandaki deniz: `src/sahne/deniz.ts`
