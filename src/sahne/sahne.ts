import {
  ACESFilmicToneMapping, Color, DirectionalLight, Group, MathUtils, Mesh, PCFShadowMap, PMREMGenerator, PerspectiveCamera,
  PlaneGeometry, Scene, ShadowMaterial, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { denizYap } from './deniz';
import { KALIN, KAT, KENAR, mahalleYap, maketYap, paketYap } from './maket';

const { clamp, damp, lerp, smoothstep } = MathUtils;

/**
 * Kaydırma 0'dan 4'e bir zaman çizgisine çevrilir:
 *   0 yalnız arayüz · 1 geçit · 2 servisler ve kuyruk · 3 veri, bütün katlar ayrık · 4 kapalı bina, mahallede
 * GELIS, arayüzden sonraki katların yola çıktığı an.
 */
const GELIS = [0.2, 0.95, 1.6, 2.4];
// zaman, üstten bakış açısı, ölçek
const CEKIM: [number, number, number][] = [
  [0, 0.98, 1.24], [1, 0.52, 1.0], [2, 0.44, 0.72], [3, 0.42, 0.62], [3.5, 0.46, 0.76], [4, 0.56, 0.47],
];
const SOGUK = new Color('#9fe6dc');
const ara = (t: number, k: 1 | 2) => {
  for (let i = 1; i < CEKIM.length; i++)
    if (t <= CEKIM[i][0]) return lerp(CEKIM[i - 1][k], CEKIM[i][k], smoothstep(t, CEKIM[i - 1][0], CEKIM[i][0]));
  return CEKIM.at(-1)![k];
};

export async function sahneKur(kap: HTMLElement) {
  const tuval = kap.querySelector('canvas')!;
  const paneller = [...kap.querySelectorAll<HTMLElement>('[data-isaret]')];
  const tekli = kap.dataset.gosteri === 'yazi';
  const yuzey = kap.dataset.gosteri === 'yuzey'; // su üstünde, şişeyle
  const salt = yuzey || kap.dataset.gosteri === 'deniz'; // maket yok, yalnızca arka plan
  const kayma = tekli ? (([...location.pathname].reduce((a, h) => (a * 31 + h.charCodeAt(0)) % 997, 7) / 997) * 2 - 1) * 5 : 0;
  const az = matchMedia('(prefers-reduced-motion: reduce)');
  const dar = matchMedia('(max-width: 800px)');

  const cizici = new WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' });
  cizici.autoClear = false;
  await document.fonts.load("600 100px 'Schibsted Grotesk Variable'", 'BĞİŞığş');
  cizici.toneMapping = ACESFilmicToneMapping;
  cizici.toneMappingExposure = 1.08;
  cizici.shadowMap.enabled = true;
  cizici.shadowMap.type = PCFShadowMap;

  const sahne = new Scene();
  const pm = new PMREMGenerator(cizici);
  sahne.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  sahne.environmentIntensity = 0.38;
  pm.dispose();
  const kamera = new PerspectiveCamera(24, 1, 1, 80);
  const BOY = 7; // z=0'da görünen yükseklik
  const uzak = BOY / 2 / Math.tan(MathUtils.degToRad(12));
  kamera.position.z = uzak;

  const gunes = new DirectionalLight('#fff0dc', 2.5);
  gunes.castShadow = true;
  gunes.shadow.mapSize.setScalar(dar.matches ? 1024 : 2048);
  gunes.shadow.bias = -0.0004;
  gunes.shadow.normalBias = 0.02;
  gunes.shadow.radius = 5;
  Object.assign(gunes.shadow.camera, { left: -4.3, right: 4.3, top: 4.3, bottom: -4.3, near: 1, far: 26 });
  const dolgu = new DirectionalLight('#ffd2a8', 0.5);
  dolgu.position.set(6, 1, 4);

  const denizCiz = denizYap();

  // yer > egim > (zemin, donen > parçalar)
  const yer = new Group(), egim = new Group(), donen = new Group();
  sahne.add(yer, dolgu);
  yer.add(egim, gunes, gunes.target);
  egim.add(donen);
  const golge = new ShadowMaterial({ color: '#04161c', opacity: 0 });
  const zemin = new Mesh(new PlaneGeometry(30, 30), golge);
  zemin.rotation.x = -Math.PI / 2;
  zemin.receiveShadow = true;
  egim.add(zemin);
  gunes.position.set(-5, 9, 7.5);

  // --- maket ve son panelde oturduğu mahalle
  const maket = maketYap();
  const mahalle = mahalleYap();
  const { p: paket, ray } = paketYap();
  const kose = KENAR / 2 + 0.1;
  ray.position.set(-kose, KAT * 2, kose);
  donen.add(maket.grup, mahalle.g, ray, paket);

  // --- yerleşim ve kaydırma
  let en = 1, boy = 1, hedefT = 0, t = -1, tasma = 0;
  let netlik = Math.min(devicePixelRatio, 1.75);
  let baslar: number[] = [];
  let acilisAlt = 0, acilisBoy = 1; // dar ekranda açılış yazısının altında kalan boşluk
  const olc = () => {
    const k = tuval.getBoundingClientRect();
    en = k.width; boy = k.height;
    cizici.setPixelRatio(netlik);
    cizici.setSize(en, boy, false);
    kamera.aspect = en / boy;
    kamera.updateProjectionMatrix();
    const ust = kap.getBoundingClientRect().top;
    baslar = paneller.map((p) => p.getBoundingClientRect().top - ust);
    const soz = paneller[0]?.querySelector('.soz');
    if (soz) {
      acilisAlt = soz.getBoundingClientRect().bottom - ust;
      acilisBoy = Math.max(110, paneller[0].getBoundingClientRect().height - acilisAlt);
    }
    kaydir();
  };
  let eskiIsaret = '', yeniIsaret = '', gecis = 1;
  const kaydir = () => {
    if (tekli) { hedefT = 4; yeniIsaret ||= paneller[0].dataset.isaret!; return; }
    const k = kap.getBoundingClientRect();
    const y = -k.top;
    if (yuzey) { hedefT = 0; return; }
    if (salt) { hedefT = 1.35 + clamp(y / Math.max(boy, k.height - boy), 0, 1) * 1.3; return; }
    const n = baslar.length - 1;
    let p = n;
    for (let i = 0; i < n; i++) if (y < baslar[i + 1]) { p = i + clamp((y - baslar[i]) / (baslar[i + 1] - baslar[i]), 0, 1); break; }
    hedefT = n ? (p / n) * 4 : 0;
    // Dar ekranda son panele gelince maket sayfayla birlikte yukarı gider, listenin üstünde kalmaz.
    tasma = dar.matches ? Math.max(0, Math.min(y, k.height - boy) - baslar[n]) : 0;
    const h = paneller[Math.round(p)].dataset.isaret!;
    if (h !== yeniIsaret) { eskiIsaret = yeniIsaret; yeniIsaret = h; gecis = eskiIsaret ? 0 : 1; if (!eskiIsaret) maket.isaret.ciz(h); }
  };

  // --- istek: karta basılır, bir paket binanın köşesinden veriye inip geri çıkar
  let basili = 0, istek = 9, sonraki = 1.5, zaman = 0;
  const gonder = () => { if (istek > 1.7) istek = 0; uyandir(2000); };
  kap.querySelectorAll('[data-istek]').forEach((a) => a.addEventListener('pointerenter', gonder));

  const imlec = { x: 0, y: 0 }, bakis = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || az.matches) return;
    imlec.x = (e.clientX / innerWidth) * 2 - 1;
    imlec.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const gelis = (b: number) => 1 - (1 - clamp((t - b) / 0.6, 0, 1)) ** 3;

  const kur = (dt: number) => {
    zaman += dt;
    const birden = az.matches || t < 0;
    t = birden ? hedefT : damp(t, hedefT, 7, dt);
    if (Math.abs(t - hedefT) < 0.0005) t = hedefT;
    const y = 1 - Math.exp(-dt * 4);
    bakis.x += (imlec.x - bakis.x) * y;
    bakis.y += (imlec.y - bakis.y) * y;
    cizici.clear();
    denizCiz(cizici, en, boy, t, az.matches ? 8 : zaman + 8, bakis, kayma, az.matches, yuzey);
    if (salt) return;
    kap.style.setProperty('--su', smoothstep(t, 0.4, 0.75).toFixed(3));
    cizici.clearDepth();
    if (gecis < 1) { gecis = birden ? 1 : Math.min(1, gecis + dt * 4.5); maket.isaret.ciz(yeniIsaret, eskiIsaret, gecis); }

    const kapanis = smoothstep(t, 3.1, 3.6);
    const oturma = dar.matches ? smoothstep(t, 3.78, 4) : smoothstep(t, 3.45, 3.95);
    if (oturma > 0.95 && !az.matches) {
      sonraki -= dt;
      if (sonraki < 0) { gonder(); sonraki = 2.6 + Math.random() * 2; }
    }
    istek += dt;
    basili = damp(basili, istek < 0.14 ? 1 : 0, istek < 0.14 ? 38 : 14, dt);
    maket.kart.position.y = -basili * 0.17;
    const gidis = clamp((istek - 0.1) / 1.5, 0, 1);
    paket.visible = kapanis > 0.98 && gidis > 0 && gidis < 1;
    const f = gidis < 0.5 ? smoothstep(gidis, 0, 0.45) : 1 - smoothstep(gidis, 0.55, 1);
    paket.position.set(-kose, KAT * 4 * (1 - f), kose);
    paket.rotation.y = gidis * 9;
    ray.visible = kapanis > 0.6;
    ray.scale.y = Math.max(0.001, smoothstep(kapanis, 0.6, 1));

    // Katlar aşağıdan sırayla gelir, sonunda üst üste oturur.
    const { katlar } = maket;
    const sal = az.matches ? 0 : 1 - kapanis;
    const tepe = lerp(katlar[0].acik, katlar[0].takili, kapanis);
    let enAlt = katlar[0].acik;
    katlar.forEach(({ nesne, takili, acik }, i) => {
      const g = i ? gelis(GELIS[i - 1]) : 1;
      nesne.visible = g > 0.001;
      nesne.position.y = lerp(acik - (1 - g) * 11, takili, kapanis) + Math.sin(zaman * 1.1 + i * 0.9) * 0.04 * sal;
      nesne.rotation.y = (1 - g) * 1.7;
      enAlt = Math.min(enAlt, lerp(katlar[0].acik, acik, g));
    });
    enAlt = lerp(enAlt, 0, kapanis);
    const akis = az.matches ? 0 : zaman;
    maket.akit(akis);
    mahalle.g.visible = oturma > 0.001;
    mahalle.g.position.y = -(1 - oturma) * 9;
    if (mahalle.g.visible) mahalle.akit(akis);

    // Kümenin ortası hep nesnenin yerinde dursun.
    const orta = lerp((tepe + enAlt) / 2, 1.35, oturma);
    donen.position.y = -orta;
    zemin.position.y = lerp(enAlt - KALIN - 0.45, -KALIN - 0.43, oturma) - orta;

    // Suya girince ışık soğur ve kısılır. Gölge yalnızca dibe oturunca düşer.
    const suda = smoothstep(t, 0.4, 1.2), derin = smoothstep(t, 1, 4);
    gunes.color.set('#fff0dc').lerp(SOGUK, suda * 0.55);
    gunes.intensity = lerp(2.5, 1.95, derin);
    dolgu.color.set('#ffd2a8').lerp(SOGUK, suda);
    golge.opacity = oturma * 0.4;

    egim.rotation.x = ara(t, 1) + bakis.y * 0.07;
    donen.rotation.y = (tekli ? 0.5 : lerp(0.2, 0.58, smoothstep(t, 0, 1.2)) + smoothstep(t, 1.4, 3) * 0.2 - smoothstep(t, 3.1, 4) * 0.28) + bakis.x * 0.16;
    egim.rotation.z = lerp(0.05, 0, smoothstep(t, 0, 0.8));

    const oran = en / boy, gorEn = BOY * oran;
    const d = dar.matches;
    let olcek = (tekli ? 0.43 : ara(t, 2)) * Math.min(1, gorEn / 11);
    let fx = tekli ? 0.75 : 0.725, fy = tekli ? 0.54 : lerp(0.52, 0.55, clamp(t, 0, 1));
    if (d && tekli) {
      olcek = 0.36 * Math.min(1, gorEn / 4.6);
      fx = 0.5;
      fy = 0.74;
    } else if (d) {
      // Dar ekran: açılışta yazının altında, panellerde sağdaki dar sütunda, son panelde başlığın altında.
      const yan = smoothstep(t, 0, 0.26), son = smoothstep(t, 3.78, 4);
      const acilis = Math.min(gorEn / 4.3, ((acilisBoy / boy) * BOY) / 3.5);
      olcek = lerp(lerp(acilis, gorEn * 0.085, yan), gorEn * 0.086, son);
      fx = lerp(lerp(0.5, 0.81, yan), 0.5, son);
      fy = lerp(lerp((acilisAlt + acilisBoy / 2) / boy, 0.53, yan), 0.68, son);
    }
    yer.scale.setScalar(olcek);
    yer.position.set((fx - 0.5) * gorEn, (0.5 - fy + tasma / boy) * BOY, 0);
    if (tasma > boy) return;
    cizici.render(sahne, kamera);
  };

  // --- döngü
  // Ekran kartı yetişemiyorsa çözünürlük kademe kademe düşer.
  let sayilan = 0, yavas = 0;
  const olcumle = (ms: number) => {
    if (ms > 100) return;
    if (ms > 23) yavas++;
    if (++sayilan < 60) return;
    if (yavas > 36 && netlik > 0.8) { netlik = Math.max(0.8, netlik * 0.82); cizici.setPixelRatio(netlik); }
    sayilan = yavas = 0;
  };
  let kare = 0, once = 0, gorunur = true, uyanik = 0;
  const dongu = (simdi: number) => {
    kare = 0;
    olcumle(simdi - once);
    const dt = Math.min((simdi - once) / 1000, 0.05);
    once = simdi;
    kur(dt);
    iste();
  };
  const iste = () => {
    if (kare || !gorunur || document.hidden) return;
    // Hareket azaltılmışsa yalnızca kaydırma sırasında çizilir.
    if (az.matches && performance.now() > uyanik) return;
    kare = requestAnimationFrame(dongu);
  };
  const uyandir = (ms = 300) => {
    uyanik = performance.now() + ms;
    if (!kare) once = performance.now();
    iste();
  };
  addEventListener('scroll', () => { kaydir(); uyandir(); }, { passive: true });
  new ResizeObserver(() => { olc(); kur(0); uyandir(); }).observe(kap);
  addEventListener('resize', () => { olc(); uyandir(); });
  new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) uyandir(); }).observe(kap);
  document.addEventListener('visibilitychange', () => uyandir());
  az.addEventListener('change', () => uyandir());

  olc();
  // Bütün parçalar bir kez çizilir, ilk kaydırmada takılma olmaz.
  denizCiz(cizici, en, boy, 0.5, 8, bakis);
  denizCiz(cizici, en, boy, 2, 8, bakis);
  maket.isaret.ciz(yeniIsaret);
  kur(0);
  kap.dataset.hazir = '';
  uyandir();
}
