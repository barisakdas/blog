import { render } from 'astro:content';
import type { Bolum, Kayit } from './arama';
import type { Dil } from './diller';
import { yazilariGetir } from './yazilar';

const duz = (s: string) =>
  s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[\^[^\]]+\]:?/g, '')
    .replace(/\*\*|__|`|\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const cumleAyir = new Intl.Segmenter('tr', { granularity: 'sentence' });

/** Markdown gövdesini bölümlere ve cümlelere ayırır. */
export function bolumle(govde: string, basliklar: { text: string; slug: string }[]): Bolum[] {
  const bolumler: Bolum[] = [{ cumleler: [], kod: '' }];
  let paragraf: string[] = [];
  let sira = 0;
  let cit = '';
  const kapat = () => {
    for (const { segment } of cumleAyir.segment(duz(paragraf.join(' ')))) {
      if (segment.trim().length > 2) bolumler.at(-1)!.cumleler.push(segment.trim());
    }
    paragraf = [];
  };
  for (const satir of govde.split(/\r?\n/)) {
    const c = satir.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (cit) {
      if (c && c[0] === cit[0] && c.length >= cit.length) cit = '';
      else bolumler.at(-1)!.kod += satir + '\n';
    } else if (c) {
      kapat();
      cit = c;
    } else if (/^#{1,6}\s/.test(satir)) {
      kapat();
      const b = basliklar[sira++];
      bolumler.push({ baslik: b?.text ?? duz(satir.replace(/^#+/, '')), capa: b?.slug, cumleler: [], kod: '' });
    } else if (!satir.trim()) {
      kapat();
    } else {
      const madde = satir.match(/^\s*(?:[-*+]|\d+[.)]|>)\s+(.*)/);
      if (madde) kapat();
      paragraf.push(madde ? madde[1] : satir);
    }
  }
  kapat();
  return bolumler;
}

/** Bir dildeki yazıların arama dizini. */
export const aramaKayitlari = async (dil: Dil): Promise<Kayit[]> =>
  Promise.all(
    (await yazilariGetir(dil)).map(async (y) => ({
      id: y.id,
      baslik: y.baslik,
      ozet: y.ozet,
      konu: y.konu,
      arama: y.arama,
      bolumler: bolumle(y.girdi.body ?? '', (await render(y.girdi)).headings),
    })),
  );
