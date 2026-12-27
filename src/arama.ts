import { KAVRAMLAR } from './kavramlar.ts';

/** Tarayıcıda çalışır, sunucu istemez. Yazıları soruya yakınlığına göre sıralar. */

export interface Bolum { baslik?: string; capa?: string; cumleler: string[]; kod: string }
export interface Kayit { id: string; baslik: string; ozet?: string; konu?: string; arama: string[]; bolumler: Bolum[] }
export interface Sonuc { id: string; puan: number; kapsam: number; cumle?: string; capa?: string }

const HARF: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
export const sadelestir = (s: string) =>
  s.normalize('NFC').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (h) => HARF[h]);

const BOS = new Set(
  `acaba ama ancak ara ariyorum aradigim bana ben beni benim bir biri biraz boyle bu bul bulmak buna bunu bunun cok cunku da daha de
  diye dair eden eder edilir edilen gibi gore goster hakkinda hangi hani her hic icin icinde ile ilgili ise istiyorum istiyom isterim
  kadar ki kim kimi konu konusunda konulu lazim makale makaleler makalesi mi mu nasil ne neden nedir neler nerede nereden neyi nicin
  niye o olan olarak oldu oldugunda olmali olur olsun on once onu sonra su sen senin seyi sey soyle tum var varmi ve veya ya yada yani
  yap yapmali yapmaliyim yapilir yaparim yapabilirim yapacagim yapmak yazi yazilar yazisi yazin yok zaman gerek gerekir gereken lutfen
  ogrenmek anlat anlatan bahseden bilgi the a an of to in is how what why do does i my for and or with
  you your when from about that this it can should would could which who where are be was were if by me post posts article articles find
  something anything want need looking look explain tell there have has had not after before`.split(/\s+/),
);

const KISA_EK = /^(?:[aeiu]|[iu]n|[iu]m|l[ae]r[iu]?n?|[dt][ae]n?)$/;
// Uzun ekler önce denenir. Kök en az dört harf kalır, "veri" ya da "test" bozulmaz.
const EKLER = `larindan lerinden larinda lerinde larinin lerinin larina lerine larini lerini abilir ebilir abilmek ebilmek iyorum uyorum
  acagim ecegim lardan lerden larda lerde larin lerin lara lere lari leri iyor uyor acak ecek mak mek makta mekte sinden sundan sinda sunda
  sinin sunun ndan nden indan inden undan unda inda inde imiz umuz iniz unuz dan den tan ten nin nun daki deki lar ler dir dur tir tur
  mis mus dik duk tik tuk arak erek yla yle siz suz da de ta te si su yi yu ya ye in un im um di du ti tu la le li lu i u a e`
  .split(/\s+/)
  .sort((a, b) => b.length - a.length);

export function kok(kelime: string) {
  let k = kelime;
  for (let tur = 0; tur < 3; tur++) {
    const ek = EKLER.find((e) => k.endsWith(e) && k.length - e.length >= 4);
    if (!ek) break;
    k = k.slice(0, -ek.length);
  }
  // kuyruk / kuyruğa, kitap / kitabı
  return k.length < 4 ? k : k.replace(/g$/, 'k').replace(/b$/, 'p').replace(/d$/, 't');
}

const kelimeler = (metin: string) => sadelestir(metin).match(/[a-z0-9]+/g) ?? [];
const kavramlar = KAVRAMLAR.map((g) => new RegExp(`(?<= )(?:${g.map((s) => (s.endsWith(' ') ? s : `${s}[a-z0-9]* `)).join('|')})`, 'g'));

/** Metinde geçen kavramlar ve kapladıkları kelime sıraları. */
function kavramBul(liste: string[]) {
  const metin = ` ${liste.join(' ')} `;
  return kavramlar.flatMap((r, no) =>
    [...metin.matchAll(r)].map((m) => {
      const bas = metin.slice(1, m.index).split(' ').length - 1;
      return { ad: `@${no}`, bas, son: bas + m[0].trim().split(' ').length };
    }),
  );
}

function terimler(metin: string) {
  const liste = kelimeler(metin);
  return [...liste.filter((k) => !BOS.has(k)).map(kok), ...kavramBul(liste).map((k) => k.ad)];
}

/** Sorudaki her birim ya bir kavramdır ya da tek kelime. */
function soruBirimleri(soru: string) {
  const liste = kelimeler(soru);
  const bulunan = kavramBul(liste);
  const kapali = new Set(bulunan.flatMap((k) => liste.map((_, i) => i).filter((i) => i >= k.bas && i < k.son)));
  const birimler = new Map<string, string[]>();
  for (const k of bulunan) {
    const kendi = liste.slice(k.bas, k.son).filter((x) => !BOS.has(x)).map(kok);
    birimler.set(k.ad, [...new Set([...(birimler.get(k.ad) ?? []), ...kendi])]);
  }
  liste.forEach((k, i) => {
    if (!kapali.has(i) && !BOS.has(k) && k.length > 1) birimler.set(kok(k), []);
  });
  return [...birimler].map(([ad, kendi]) => ({ ad, kendi }));
}

/** Tek harflik yazım hatası: eksik, fazla, yanlış ya da yer değiştirmiş harf. */
function birHarfFark(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

function yakinlik(soru: string, kelime: string) {
  if (soru === kelime) return 1;
  if (soru[0] === '@' || kelime[0] === '@') return 0;
  const kisa = Math.min(soru.length, kelime.length);
  if (kisa >= 4 && (soru.startsWith(kelime) || kelime.startsWith(soru))) return 0.7 * (kisa / Math.max(soru.length, kelime.length));
  // Kök üç harfliyse yalnızca bilinen bir ek kabul edilir: kod / koda / kodlar.
  if (kisa === 3) {
    const [k, u] = soru.length < kelime.length ? [soru, kelime] : [kelime, soru];
    if (u.startsWith(k) && KISA_EK.test(u.slice(3))) return 0.8;
  }
  return kisa >= 6 && birHarfFark(soru, kelime) ? 0.45 : 0;
}

/** Terimin torbadaki ağırlığı, benzer biçimleriyle birlikte. */
function agirlik(terim: string, torba: Map<string, number>) {
  let enIyi = 0;
  for (const [kelime, n] of torba) {
    const y = yakinlik(terim, kelime);
    if (y) enIyi = Math.max(enIyi, (y * n) / (n + 1.5));
  }
  return enIyi;
}

export function aramaKur(kayitlar: Kayit[]) {
  const belgeler = kayitlar.map((k) => {
    const torba = new Map<string, number>();
    const ekle = (metin: string, carpan: number) => {
      for (const t of terimler(metin)) torba.set(t, (torba.get(t) ?? 0) + carpan);
    };
    ekle(k.baslik, 5);
    k.arama.forEach((a) => ekle(a, 4));
    ekle(k.ozet ?? '', 2.5);
    ekle(k.konu?.replace(/-/g, ' ') ?? '', 2);
    // Uzun yazı yalnızca uzun olduğu için öne geçmesin.
    const uzunluk = k.bolumler.reduce((t, b) => t + b.cumleler.length, 0);
    const govde = 1 / Math.max(1, Math.sqrt(uzunluk / 30));
    for (const b of k.bolumler) {
      ekle(b.baslik ?? '', 2.5);
      b.cumleler.forEach((c) => ekle(c, govde));
      ekle(b.kod, govde / 2);
    }
    const cumleler = k.bolumler.flatMap((b) =>
      b.cumleler.map((c) => {
        const t = new Map<string, number>();
        terimler(c).forEach((x) => t.set(x, 1));
        return { cumle: c, capa: b.capa, torba: t };
      }),
    );
    return { kayit: k, torba, cumleler };
  });

  /** Soruda aranacak bir söz yoksa null döner. */
  return (soru: string): Sonuc[] | null => {
    const birimler = soruBirimleri(soru);
    if (!birimler.length) return null;

    const birimPuani = (b: (typeof birimler)[number], torba: Map<string, number>) =>
      agirlik(b.ad, torba) + (b.kendi.length ? (0.5 * b.kendi.reduce((t, x) => t + agirlik(x, torba), 0)) / b.kendi.length : 0);

    const tablo = belgeler.map((d) => birimler.map((b) => birimPuani(b, d.torba)));
    // Az yazıda geçen söz daha ayırt edicidir.
    const nadirlik = birimler.map((_, i) => {
      const n = tablo.filter((s) => s[i] > 0).length;
      return Math.log(1 + (belgeler.length - n + 0.5) / (n + 0.5)) + 0.2;
    });

    const sonuclar = belgeler.map((d, s) => {
      const kapsam = tablo[s].filter((p) => p > 0).length / birimler.length;
      const puan = tablo[s].reduce((t, p, i) => t + p * nadirlik[i], 0) * (0.4 + 0.6 * kapsam);
      let iyi: (typeof d.cumleler)[number] | undefined;
      let iyiPuan = 0;
      for (const c of d.cumleler) {
        const p = birimler.reduce((t, b, i) => t + birimPuani(b, c.torba) * nadirlik[i], 0);
        if (p > iyiPuan) [iyi, iyiPuan] = [c, p];
      }
      return { id: d.kayit.id, puan, kapsam, cumle: iyi?.cumle, capa: iyi?.capa };
    });
    const enYuksek = Math.max(...sonuclar.map((s) => s.puan), 0);
    return sonuclar.filter((s) => s.puan > 0 && s.puan >= enYuksek * 0.2).sort((a, b) => b.puan - a.puan);
  };
}

/** Alıntıyı, sorudaki sözler işaretli parçalara böler. */
export function isaretle(cumle: string, soru: string) {
  const aranan = soruBirimleri(soru);
  const kokler = aranan.flatMap((b) => (b.ad[0] === '@' ? b.kendi : [b.ad]));
  const parcalar = cumle.split(/([\p{L}\p{N}]+)/u);
  const sira = parcalar.map((_, i) => i).filter((i) => i % 2);
  const isaretli = new Set(sira.filter((i) => {
    const k = sadelestir(parcalar[i]);
    return !BOS.has(k) && kokler.some((s) => yakinlik(s, kok(k)) > 0);
  }));
  for (const k of kavramBul(sira.map((i) => sadelestir(parcalar[i])))) {
    if (aranan.some((b) => b.ad === k.ad)) sira.slice(k.bas, k.son).forEach((i) => isaretli.add(i));
  }
  return parcalar.map((metin, i) => ({ metin, vurgu: isaretli.has(i) })).filter((p) => p.metin);
}
