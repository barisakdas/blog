import type { Dil } from './diller';

export const SITE = {
  ad: 'Barış Akdaş',
  /** İletişim sayfasında görünür, form mesajı bu adrese yazar. */
  eposta: 'barisakdas00@gmail.com',
  /** Alt bölümde ve Hakkımda sayfasında listelenir. */
  hesaplar: [
    { ad: 'LinkedIn', adres: 'https://www.linkedin.com/in/barisakdas' },
    { ad: 'Medium', adres: 'https://medium.com/@barisakdas' },
    { ad: 'GitHub', adres: 'https://github.com/barisakdas' },
  ],
};

/** `unvan` ve `giris` ana sayfanın ilk ekranında, `aciklama` arama sonuçlarında görünür. */
export const TANITIM: Record<Dil, { unvan: string; giris: string; aciklama: string }> = {
  tr: {
    unvan: 'Yapay zekâ ve yazılım mimarı',
    giris: 'Yazılım ekiplerinin yapay zekâyla güvenle çalışabilmesi için ortak altyapılar ve mimari standartlar kuruyorum.',
    aciklama: 'Barış Akdaş, yapay zekâ ve yazılım mimarı. Yazılım mimarisi, yapay zekâ ile geliştirme, bulut ve DevOps üzerine yazılar.',
  },
  en: {
    unvan: 'AI & software architect',
    giris: 'I build the shared platforms and architecture standards that let software teams work safely with AI.',
    aciklama: 'Barış Akdaş, AI and software architect. Writing on software architecture, building with AI, cloud and DevOps.',
  },
};

/** Site alt klasörde yayınlansa da doğru çalışan bağlantı. */
export const yol = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');
