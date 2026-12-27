// src/logo.svg dosyasından site ikonlarını ve paylaşım görselini üretir: node araclar/gorseller.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const isaret = readFileSync('src/logo.svg', 'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
/** Sekmede açık ve koyu temada da görünsün diye turuncu zemin üstünde tek renk. */
const kutu = (kose) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${kose}" fill="#e4572b"/><g transform="translate(6.4 6.4) scale(.8)">${isaret.replace(/ class="[^"]*"/g, '').replace(/#[0-9a-f]{6}/g, '#fff6e6')}</g></svg>\n`;
const png = (svg, n, dosya) => sharp(Buffer.from(svg), { density: 72 * (n / 64) * 2 }).resize(n, n).png().toFile(`public/${dosya}`);

writeFileSync('public/ikon.svg', kutu(14));
await png(kutu(14), 32, 'ikon-32.png');
await png(kutu(14), 512, 'ikon-512.png');
await png(kutu(0), 180, 'apple-touch-icon.png'); // iOS köşeleri kendisi yuvarlar

// Paylaşım görseli, sitenin kendi yazı tipi çıksın diye Chrome ile çizilir.
const gecici = mkdtempSync(join(tmpdir(), 'paylasim-'));
const font = (alt) => pathToFileURL(resolve(`node_modules/@fontsource-variable/roboto-serif/files/roboto-serif-${alt}-wdth-normal.woff2`)).href;
writeFileSync(
  join(gecici, 'p.html'),
  `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: R; src: url(${font('latin')}); font-weight: 100 900; font-stretch: 50% 150%; }
  @font-face { font-family: R; src: url(${font('latin-ext')}); font-weight: 100 900; font-stretch: 50% 150%; unicode-range: U+0100-02BA, U+1E00-1E9F; }
  body { margin: 0; } svg { display: block; }
  .ad { font: 800 176px R; font-stretch: 58%; } .unvan { font: 700 46px R; font-stretch: 80%; }
  </style>
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x2="0" y2="1"><stop stop-color="#f8ecd9"/><stop offset="1" stop-color="#f3c18b"/></linearGradient>
    <linearGradient id="s" x2="0" y2="1"><stop stop-color="#1f7070"/><stop offset="1" stop-color="#08202a"/></linearGradient>
  </defs>
  <path fill="url(#g)" d="M0 0h1200v630H0z"/>
  <path fill="url(#s)" d="M0 462c150-60 300-55 450-10s290 55 440 8 210-40 310-14v184H0z"/>
  <path fill="none" stroke="#fff6e6" stroke-width="7" d="M0 462c150-60 300-55 450-10s290 55 440 8 210-40 310-14"/>
  <g transform="translate(745 60) scale(5.6)">${isaret}</g>
  <g class="ad" fill="#3b2016"><text x="76" y="182">BARIŞ</text><text x="76" y="372">AKDAŞ</text></g>
  <text class="unvan" x="80" y="560" fill="#f8ecd9">AI &amp; Software Architect</text>
</svg>`,
);
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
execFileSync(chrome, ['--headless=new', '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=3000',
  `--user-data-dir=${join(gecici, 'profil')}`, `--screenshot=${join(gecici, 'p.png')}`, pathToFileURL(join(gecici, 'p.html')).href], { stdio: 'ignore' });
await sharp(join(gecici, 'p.png')).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ palette: true, quality: 90 }).toFile('public/paylasim.png');
