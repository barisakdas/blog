import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { adres, type Dil } from './diller';
import { SITE, TANITIM } from './site';
import { yazilariGetir } from './yazilar';

export async function akis(dil: Dil, context: APIContext) {
  return rss({
    title: SITE.ad,
    description: TANITIM[dil].aciklama,
    site: new URL(adres(dil, 'ana'), context.site).href,
    items: (await yazilariGetir(dil)).map((y) => ({ title: y.baslik, pubDate: y.tarih, description: y.ozet, link: y.adres })),
    customData: `<language>${dil}</language>`,
  });
}
