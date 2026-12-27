import type { APIContext } from 'astro';
import { DILLER, adres } from '../diller';
import { yazilariGetir } from '../yazilar';

export async function GET({ site }: APIContext) {
  const adresler = await Promise.all(
    DILLER.map(async (d) => [adres(d, 'ana'), adres(d, 'hakkimda'), adres(d, 'hizmetler'), adres(d, 'cozumler'), adres(d, 'yazilar'), adres(d, 'iletisim'), ...(await yazilariGetir(d)).map((y) => y.adres)]),
  );
  const satirlar = adresler.flat().map((a) => `<url><loc>${new URL(a, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${satirlar}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
