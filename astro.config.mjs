import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Yayın adresi .github/workflows/yayin.yml dosyasından gelir. Bilgisayarda site kökten çalışır.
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
