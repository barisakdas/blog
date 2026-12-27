/** Bazı mail uygulamaları (özellikle Windows'ta) bundan uzun bağlantıyı açmaz. */
const SINIR = 1900;

/** Hazır konulu ve metinli mail bağlantısı. Metin sığmazsa sonu "…" ile kesilir, tamamı kopyalama düğmesindedir. */
export function mailto(adres: string, konu: string, metin: string) {
  const bas = `mailto:${adres}?subject=${encodeURIComponent(konu)}&body=`;
  const govde = (m: string) => bas + encodeURIComponent(m.replace(/\r?\n/g, '\r\n'));
  if (govde(metin).length <= SINIR) return govde(metin);
  const harfler = [...metin];
  let alt = 0, ust = harfler.length;
  while (alt < ust) {
    const orta = Math.ceil((alt + ust) / 2);
    if (govde(harfler.slice(0, orta).join('') + '…').length <= SINIR) alt = orta;
    else ust = orta - 1;
  }
  return govde(harfler.slice(0, alt).join('') + '…');
}
