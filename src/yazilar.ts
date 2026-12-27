import { getCollection } from 'astro:content';
import { DILLER, METIN, adres, type Dil } from './diller';

const slug = (id: string) => id.slice(id.indexOf('/') + 1);

/** Bir dildeki yazılar, yeniden eskiye. Taslaklar yalnızca `npm run dev` sırasında görünür. */
export async function yazilariGetir(dil: Dil) {
  const hepsi = await getCollection('yazilar', ({ data }) => import.meta.env.DEV || !data.taslak);
  const buDilde = hepsi.filter((y) => y.id.startsWith(`${dil}/`));
  const oteki = DILLER.find((d) => d !== dil)!;
  const otekiler = hepsi.filter((y) => y.id.startsWith(`${oteki}/`));
  for (const y of buDilde) {
    if (y.data.ceviri && !hepsi.some((o) => o.id === `${oteki}/${y.data.ceviri}`) && !import.meta.env.DEV)
      console.warn(`${y.id}: "ceviri" alanındaki ${oteki}/${y.data.ceviri} yayında değil.`);
  }
  buDilde.sort((a, b) => a.data.tarih.getTime() - b.data.tarih.getTime() || a.id.localeCompare(b.id));
  return buDilde
    .map((girdi) => {
      const id = slug(girdi.id);
      const es = otekiler.find((o) => slug(o.id) === girdi.data.ceviri || o.data.ceviri === id);
      return {
        girdi,
        ...girdi.data,
        id,
        isaret: girdi.data.isaret ?? [...girdi.data.baslik.trim()][0].toLocaleUpperCase(dil),
        adres: adres(dil, 'yazi', `${id}/`),
        /** Çevirisi varsa öteki dildeki adresi. */
        ceviri: es && { dil: oteki, adres: adres(oteki, 'yazi', `${slug(es.id)}/`) },
        dakika: Math.max(1, Math.round((girdi.body ?? '').split(/\s+/).length / 200)),
      };
    })
    .reverse();
}

const sirali = <T extends { id: string }>(liste: T[]) => liste.sort((a, b) => a.id.localeCompare(b.id, 'tr', { numeric: true }));
export const panelleriGetir = async (dil: Dil) => sirali(await getCollection('paneller', (p) => p.id.startsWith(`${dil}/`)));
export const hizmetleriGetir = async (dil: Dil) => sirali(await getCollection('hizmetler', (h) => h.id.startsWith(`${dil}/`)));
export const cozumleriGetir = async (dil: Dil) => sirali(await getCollection('cozumler', (i) => i.id.startsWith(`${dil}/`)));

export const tarihYaz = (t: Date, dil: Dil) =>
  t.toLocaleDateString(METIN[dil].yerel, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Uzun başlık küçük puntoyla dizilsin diye. */
export const boySinifi = (b: string) => (b.length <= 16 ? 'kisa' : b.length <= 34 ? 'orta' : 'uzun');
