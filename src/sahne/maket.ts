/**
 * Yazılım mimarisi maketi: her kat sistemin bir katmanı.
 * Yukarıdan aşağı client, gateway, server, queue, database.
 */
import {
  CanvasTexture, CylinderGeometry, DoubleSide, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  PlaneGeometry, SRGBColorSpace, SphereGeometry, TorusGeometry, type BufferGeometry, type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const YAZI_TIPI = "'Schibsted Grotesk Variable', sans-serif";
/** Kat döşemesinin kenarı, kalınlığı ve kapalı haldeki kat yüksekliği. */
export const KENAR = 2.7, KALIN = 0.22, KAT = 1.08;

const mat = (color: string, roughness = 0.5, clearcoat = 0.15) => new MeshPhysicalMaterial({ color, roughness, clearcoat, clearcoatRoughness: 0.5 });
const M = {
  krem: mat('#efdfc6'), beyaz: mat('#faf3e6', 0.45), kahve: mat('#4a2a1c', 0.45), ahsap: mat('#c08244', 0.55),
  turuncu: mat('#d8401a', 0.42, 0.3), yesil: mat('#2a6b58', 0.5),
  altin: new MeshStandardMaterial({ color: '#e2ab4f', metalness: 1, roughness: 0.28 }),
  cam: new MeshPhysicalMaterial({ color: '#fff4e0', roughness: 0.08, transparent: true, opacity: 0.26, clearcoat: 1, depthWrite: false }),
};

/** İnce parçaların gölgesi eksik çıkmasın diye iki yüz de sayılır. Cam gölge düşürmez. */
export function golgele(kok: Group) {
  kok.traverse((n) => {
    if (!(n instanceof Mesh)) return;
    n.receiveShadow = true;
    n.castShadow = n.material !== M.cam;
    (n.material as Material).shadowSide = DoubleSide;
  });
}

const koy = (g: Group, geo: BufferGeometry, m: Material, x: number, y: number, z: number) => {
  const n = new Mesh(geo, m);
  n.position.set(x, y, z);
  g.add(n);
  return n;
};
/** Alt yüzü y'de duran, köşeleri yumuşak kutu. */
const kutu = (g: Group, m: Material, en: number, boy: number, derin: number, x: number, y: number, z: number, r = 0.03) =>
  koy(g, new RoundedBoxGeometry(en, boy, derin, 3, Math.min(r, en / 2.01, boy / 2.01, derin / 2.01)), m, x, y + boy / 2, z);
const silindir = (g: Group, m: Material, r: number, boy: number, x: number, y: number, z: number) =>
  koy(g, new CylinderGeometry(r, r, boy, 36), m, x, y + boy / 2, z);

function doku(en: number, boy: number) {
  const t = document.createElement('canvas');
  t.width = en; t.height = boy;
  const d = new CanvasTexture(t);
  d.colorSpace = SRGBColorSpace;
  d.anisotropy = 8;
  return { c: t.getContext('2d')!, d };
}

/** Döşeme, iki görünen kenarında adı, altında dört ayağı. */
function kat(ad: string, zemin: Material, yazi: string, ayak = true) {
  const g = new Group();
  kutu(g, zemin, KENAR, KALIN, KENAR, 0, -KALIN, 0, 0.05);
  const { c, d } = doku(1024, 80);
  c.font = `700 58px ${YAZI_TIPI}`;
  c.fillStyle = yazi;
  c.textBaseline = 'middle';
  c.letterSpacing = '5px';
  c.fillText(ad, 6, 43);
  const etiket = new MeshStandardMaterial({ map: d, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
  const geo = new PlaneGeometry(2.2, 2.2 * 80 / 1024);
  const on = koy(g, geo, etiket, -0.1, -KALIN / 2, KENAR / 2 + 0.003);
  const sol = koy(g, geo, etiket, -KENAR / 2 - 0.003, -KALIN / 2, -0.1);
  sol.rotation.y = -Math.PI / 2;
  on.userData.duz = sol.userData.duz = true;
  if (ayak)
    for (const x of [-1, 1]) for (const z of [-1, 1])
      silindir(g, M.kahve, 0.05, KAT - KALIN, x * (KENAR / 2 - 0.13), -KAT, z * (KENAR / 2 - 0.13));
  return g;
}

/** Turuncu kartın üstündeki işaret. */
function isaretCizici() {
  const B = 512;
  const { c, d } = doku(B, B);
  const bas = (s: string, alfa: number) => {
    if (!s || alfa <= 0) return;
    const uz = [...s].length;
    c.globalAlpha = alfa;
    c.fillStyle = '#fff3df';
    c.textAlign = 'center';
    let punto = B * (uz === 1 ? 0.72 : 0.5);
    c.font = `700 ${punto}px ${YAZI_TIPI}`;
    const en = c.measureText(s).width;
    if (en > B * 0.8) { punto *= (B * 0.8) / en; c.font = `700 ${punto}px ${YAZI_TIPI}`; }
    const o = c.measureText(s);
    c.fillText(s, B / 2, B / 2 + (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2);
    c.globalAlpha = 1;
  };
  return {
    doku: d,
    ciz(yeni: string, eski = '', gecis = 1) {
      c.clearRect(0, 0, B, B);
      bas(eski, 1 - gecis);
      bas(yeni, gecis);
      d.needsUpdate = true;
    },
  };
}

/** Tarayıcı penceresi: başlık çubuğu, yan menü, turuncu kart, içerik satırları. */
function arayuz() {
  const g = kat('CLIENT', M.beyaz, '#4a2a1c');
  kutu(g, M.kahve, 2.44, 0.1, 0.34, 0, 0, -1.05, 0.04);
  for (const [i, m] of [M.turuncu, M.ahsap, M.krem].entries()) {
    const top = koy(g, new SphereGeometry(0.068, 20, 14), m, -1.07 + i * 0.2, 0.1, -1.05);
    top.scale.y = 0.6;
  }
  kutu(g, M.krem, 1.35, 0.05, 0.16, 0.36, 0.09, -1.05, 0.03);
  kutu(g, M.krem, 0.56, 0.09, 1.96, -0.94, 0, 0.2, 0.04);
  for (let i = 0; i < 5; i++) kutu(g, i === 1 ? M.turuncu : M.ahsap, i % 2 ? 0.36 : 0.28, 0.04, 0.09, -0.94 - (i % 2 ? 0 : 0.04), 0.08, -0.55 + i * 0.27, 0.02);
  const kart = new Group();
  kutu(kart, M.turuncu, 1.2, 0.26, 1.2, 0, 0, 0, 0.08);
  const isaret = isaretCizici();
  const yuz = koy(kart, new PlaneGeometry(1, 1), new MeshStandardMaterial({ map: isaret.doku, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.263, 0);
  yuz.rotation.x = -Math.PI / 2;
  yuz.userData.duz = true;
  kart.position.set(0.1, 0, -0.16);
  g.add(kart);
  kutu(g, M.ahsap, 0.42, 0.13, 0.55, 0.99, 0, -0.485, 0.04);
  kutu(g, M.yesil, 0.42, 0.2, 0.55, 0.99, 0, 0.165, 0.04);
  for (const [i, en] of [1.7, 1.35].entries()) kutu(g, M.krem, en, 0.07, 0.15, -0.5 + en / 2, 0, 0.71 + i * 0.27, 0.03);
  return { g, kart, isaret };
}

/** Tek giriş, kapı, üç çıkış. */
function gecit() {
  const g = kat('GATEWAY', M.ahsap, '#2a1209');
  for (const x of [-0.52, 0.52]) kutu(g, M.krem, 0.26, 0.5, 0.42, x, 0, 0, 0.04);
  kutu(g, M.turuncu, 1.5, 0.2, 0.52, 0, 0.5, 0, 0.05);
  const serit = (en: number, der: number, x: number, z: number) => kutu(g, M.altin, en, 0.035, der, x, 0, z, 0.015);
  serit(0.12, 1.24, 0, 0.62);
  serit(0.12, 0.62, 0, -0.32);
  serit(1.92, 0.12, 0, -0.62);
  for (const x of [-0.9, 0, 0.9]) { serit(0.12, 0.6, x, -0.92); silindir(g, M.kahve, 0.14, 0.09, x, 0, -1.1); }
  silindir(g, M.kahve, 0.16, 0.1, 0, 0, 1.1);
  return g;
}

/** Oluklu yük konteyneri. */
function konteyner(g: Group, m: Material, x: number, y: number, z: number, don = false) {
  const k = new Group();
  kutu(k, m, 0.9, 0.36, 0.42, 0, 0, 0, 0.02);
  const oluk = new RoundedBoxGeometry(0.045, 0.28, 0.47, 1, 0.01);
  for (let i = 0; i < 8; i++) koy(k, oluk, m, -0.36 + i * 0.103, 0.18, 0);
  k.position.set(x, y, z);
  if (don) k.rotation.y = Math.PI / 2;
  g.add(k);
}

function servisler() {
  const g = kat('SERVER', M.krem, '#4a2a1c');
  konteyner(g, M.turuncu, -0.7, 0, 0.88);
  konteyner(g, M.kahve, 0.42, 0, 0.88);
  konteyner(g, M.yesil, -0.6, 0.37, 0.88);
  konteyner(g, M.ahsap, -0.88, 0, -0.2, true);
  konteyner(g, M.beyaz, 0.05, 0, -0.1);
  konteyner(g, M.turuncu, 0.95, 0, -0.15, true);
  konteyner(g, M.kahve, -0.5, 0, -0.98);
  konteyner(g, M.yesil, 0.6, 0, -0.98);
  for (const z of [0.4, -0.55]) kutu(g, M.altin, 2.1, 0.03, 0.08, 0, 0, z, 0.012);
  return g;
}

/** Cam borularda akan mesajlar. */
function kuyruk() {
  const g = kat('QUEUE', M.kahve, '#f8ecd9');
  const mesajlar: { n: Mesh; z: number; faz: number; yon: number }[] = [];
  const boru = new CylinderGeometry(0.21, 0.21, 2.2, 36, 1, true).rotateZ(Math.PI / 2);
  const halka = new TorusGeometry(0.215, 0.04, 12, 36).rotateY(Math.PI / 2);
  const top = new RoundedBoxGeometry(0.2, 0.2, 0.2, 3, 0.05);
  [0.78, 0, -0.78].forEach((z, s) => {
    koy(g, boru, M.cam, 0, 0.36, z);
    for (const x of [-1.1, -0.37, 0.37, 1.1]) koy(g, halka, M.altin, x, 0.36, z);
    for (const x of [-0.74, 0.74]) kutu(g, M.krem, 0.12, 0.16, 0.3, x, 0, z, 0.02);
    const adet = [5, 3, 4][s];
    for (let i = 0; i < adet; i++)
      mesajlar.push({ n: koy(g, top, i % 3 === 1 ? M.krem : M.turuncu, 0, 0.36, z), z, faz: i / adet + s * 0.13, yon: s === 1 ? -1 : 1 });
  });
  const akit = (t: number) => {
    for (const m of mesajlar) {
      const f = (((m.faz + t * 0.085) % 1) + 1) % 1;
      m.n.position.x = m.yon * (f * 2 - 1) * 1.02;
      m.n.rotation.x = f * 5;
      // Borunun ucunda belirip kaybolurken küçülür.
      m.n.scale.setScalar(Math.min(1, f * 12, (1 - f) * 12));
    }
  };
  akit(0);
  return { g, akit };
}

function veritabani(g: Group, m: Material, x: number, z: number, r: number, adet: number, y = 0) {
  for (let i = 0; i < adet; i++) {
    silindir(g, m, r, 0.19, x, y + i * 0.235, z);
    if (i < adet - 1) silindir(g, M.altin, r * 0.93, 0.05, x, y + 0.188 + i * 0.235, z);
  }
}

function veri() {
  const g = kat('DATABASE', M.yesil, '#f8ecd9', false);
  veritabani(g, M.krem, -0.55, 0.4, 0.55, 3);
  veritabani(g, M.turuncu, 0.68, 0.62, 0.42, 2);
  veritabani(g, M.ahsap, 0.5, -0.6, 0.48, 3);
  veritabani(g, M.beyaz, -0.72, -0.8, 0.32, 2);
  return g;
}

export function maketYap() {
  const ust = arayuz(), boru = kuyruk();
  const grup = new Group();
  // takili: bina halindeki yeri, acik: katlar ayrılmışken
  const ARALIK = 1.72;
  const katlar = [ust.g, gecit(), servisler(), boru.g, veri()].map((nesne, i) => {
    golgele(nesne);
    grup.add(nesne);
    return { nesne, takili: (4 - i) * KAT, acik: (4 - i) * ARALIK };
  });
  grup.traverse((n) => { if (n.userData.duz) n.castShadow = false; });
  return { grup, katlar, kart: ust.kart, isaret: ust.isaret, akit: boru.akit };
}

/** Son panelde binanın oturduğu mahalle: aynı dilden konuşan başka sistemler. */
export function mahalleYap() {
  const g = new Group();
  const y = -KALIN;
  kutu(g, M.ahsap, 9.2, 0.42, 7, 0, y - 0.42, 0, 0.14);
  kutu(g, M.kahve, 8.7, 0.04, 6.5, 0, y - 0.02, 0, 0.02);
  const z0 = y + 0.02;
  const yol = (en: number, der: number, x: number, z: number) => kutu(g, M.altin, en, 0.03, der, x, z0, z, 0.012);
  yol(8, 0.08, 0, 1.78); yol(8, 0.08, 0, -1.78);
  yol(0.08, 5.8, -2.02, 0); yol(0.08, 5.8, 2.02, 0);
  const kule = (x: number, z: number, en: number, der: number, kat: number, m1: Material, m2: Material) => {
    for (let i = 0; i < kat; i++) {
      kutu(g, m1, en, 0.13, der, x, z0 + i * 0.52, z, 0.03);
      kutu(g, m2, en * 0.78, 0.39, der * 0.78, x, z0 + 0.13 + i * 0.52, z, 0.03);
    }
    kutu(g, m1, en, 0.13, der, x, z0 + kat * 0.52, z, 0.03);
  };
  kule(-3.2, -2.5, 1.5, 1.0, 5, M.krem, M.kahve);
  kule(0, -2.6, 2.4, 0.9, 3, M.beyaz, M.ahsap);
  kule(3.2, -2.5, 1.4, 1.1, 6, M.krem, M.turuncu);
  kule(3.2, 0.7, 1.4, 1.3, 2, M.beyaz, M.yesil);
  kule(-3.25, -0.7, 1.5, 1.2, 2, M.beyaz, M.ahsap);
  const db = new Group();
  veritabani(db, M.krem, -3.2, 0.85, 0.55, 3, z0);
  veritabani(db, M.yesil, 3.2, -0.85, 0.52, 2, z0);
  g.add(db);
  konteyner(g, M.turuncu, -3.4, z0, 2.5); konteyner(g, M.krem, -2.45, z0, 2.5); konteyner(g, M.yesil, -3, z0 + 0.37, 2.5);
  kule(-0.3, 2.55, 1.7, 0.8, 1, M.krem, M.kahve);
  veritabani(g, M.turuncu, 1.3, 2.55, 0.42, 2, z0);
  konteyner(g, M.beyaz, 2.7, z0, 2.5); konteyner(g, M.kahve, 3.7, z0, 2.5);
  // yollarda gezen paketler
  const paketler = Array.from({ length: 6 }, (_, i) => koy(g, new RoundedBoxGeometry(0.17, 0.17, 0.17, 2, 0.04), M.turuncu, 0, z0 + 0.12, i));
  golgele(g);
  const akit = (t: number) => paketler.forEach((p, i) => {
    const f = ((t * 0.09 + i / 6) % 1) * 2 - 1;
    if (i % 2) p.position.set(f * 4, z0 + 0.12, i === 1 ? 1.78 : i === 3 ? -1.78 : 1.78);
    else p.position.set(i === 0 ? -2.02 : 2.02, z0 + 0.12, (i === 4 ? -f : f) * 2.9);
  });
  akit(0);
  return { g, akit };
}

export const paketYap = () => {
  const p = new Mesh(new RoundedBoxGeometry(0.24, 0.24, 0.24, 3, 0.06), M.turuncu);
  p.castShadow = true;
  const ray = new Mesh(new CylinderGeometry(0.028, 0.028, KAT * 4 + 0.1, 12), M.altin);
  ray.castShadow = true;
  return { p, ray };
};
