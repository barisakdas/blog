import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const harfler: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

/** "tr/Yağmurlu Gün.md" -> "tr/yagmurlu-gun". Klasör adı dildir. */
const adres = (dosya: string) =>
  dosya
    .replace(/\.md$/, '')
    .normalize('NFC')
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (h) => harfler[h])
    .replace(/[^a-z0-9/]+/g, '-')
    .replace(/^-|-$|(?<=\/)-|-(?=\/)/g, '');

const yazilar = defineCollection({
  loader: glob({ base: './src/yazilar', pattern: '{tr,en}/*.md', generateId: ({ entry }) => adres(entry) }),
  schema: z.object({
    baslik: z.string(),
    tarih: z.coerce.date(),
    ozet: z.string().optional(),
    taslak: z.boolean().default(false),
    /** Listedeki kutunun simgesini belirler. */
    konu: z.string().optional(),
    /** Yazının öteki dildeki karşılığı: o dosyanın `.md` olmadan adı. İki yazıdan birinde olması yeter. */
    ceviri: z.string().optional(),
    /** Yazıda geçmeyen ama okurun arayabileceği sözler. */
    arama: z.array(z.string()).default([]),
    /** 3D arayüzdeki turuncu kartın üstünde yazan harf ya da kısa işaret. */
    isaret: z.coerce.string().max(4).optional(),
  }),
});

/** Ana sayfanın tam ekran bölümleri: menüdeki sayfalar. Dosya adının başındaki sayı sırayı belirler. */
const paneller = defineCollection({
  loader: glob({ base: './src/paneller', pattern: '{tr,en}/*.md' }),
  schema: z.object({
    /** Bölümün anlattığı sayfa. Başlık ve bağlantılar buna göre gelir. */
    sayfa: z.enum(['hakkimda', 'hizmetler', 'yazilar', 'iletisim']),
    isaret: z.coerce.string().max(4),
  }),
});

const hakkimda = defineCollection({
  loader: glob({ base: './src/hakkimda', pattern: '{tr,en}.md' }),
  schema: z.object({
    baslik: z.string(),
    kunye: z.array(z.object({ ad: z.string(), deger: z.string() })),
    odak: z.array(z.object({ ad: z.string(), metin: z.string() })),
    deneyim: z.array(z.object({ gorev: z.string(), alan: z.string(), yil: z.string(), isler: z.array(z.string()) })),
    egitim: z.array(z.object({ ad: z.string(), okul: z.string(), yil: z.string(), not: z.string().optional() })),
    teknoloji: z.array(z.object({ ad: z.string(), liste: z.string() })),
  }),
});

/** Hizmetler sayfası. Dosya adının başındaki sayı sırayı belirler. */
const hizmetler = defineCollection({
  loader: glob({ base: './src/hizmetler', pattern: '{tr,en}/*.md' }),
  schema: z.object({
    baslik: z.string(),
    /** İki dilde aynıdır. İletişim formunda konuyu seçer, simgeyi belirler. */
    kod: z.string(),
    kapsam: z.array(z.string()),
  }),
});

/** Hizmetler sayfasında ilgili hizmetin altındaki örnek çözümler. Dosya adının başındaki sayı sırayı belirler. */
const cozumler = defineCollection({
  loader: glob({ base: './src/cozumler', pattern: '{tr,en}/*.md' }),
  schema: z.object({
    baslik: z.string(),
    /** İki dilde aynıdır, bağlantıda görünür: /hizmetler/#ai-gateway */
    kod: z.string(),
    /** İlgili hizmetin `kod` alanı. */
    hizmet: z.string(),
    ozet: z.string(),
    rol: z.string(),
    teknoloji: z.string(),
    cizim: z.array(z.object({ ad: z.string(), kutular: z.array(z.string()), vurgu: z.boolean().optional() })),
  }),
});

export const collections = { yazilar, paneller, hakkimda, hizmetler, cozumler };
