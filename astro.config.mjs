import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Yayın adresi. Site bir alt klasörden yayınlanacaksa (ör. GitHub Pages'te
// barisakdas.github.io/blog) aşağıdaki '/' yerine '/blog' yazmak yeterli.
const SITE = process.env.SITE ?? 'https://barisakdas.github.io';
const BASE = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ features: { gfm: { footnotes: { label: 'Dipnotlar', backLabel: 'Metne dön' } } } }),
    shikiConfig: { theme: 'github-light-high-contrast' },
  },
});
