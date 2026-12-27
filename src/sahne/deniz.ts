/**
 * Arka plandaki dünya: gökyüzü, su yüzeyi, derinlik ve deniz dibi. Kaydırdıkça kamera içinden geçer.
 * Gökyüzü ve su tek bir gölgelendiriciyle hesaplanır, geri kalanı sisle o renge karışan basit parçalardır.
 */
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry,
  DirectionalLight, DoubleSide, Euler, ExtrudeGeometry, FrontSide, Group, HemisphereLight, IcosahedronGeometry, InstancedMesh, LatheGeometry, MathUtils,
  Matrix4, Mesh, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Points, Quaternion, Scene, ShaderMaterial, Shape,
  TubeGeometry, Vector2, Vector3, type WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { lerp, smoothstep, degToRad } = MathUtils;
const DIP = -60;
// zaman, kamera yüksekliği, bakış açısı (yukarı artı)
const YOL: [number, number, number][] = [
  [0, 5, 0.2], [0.3, 2.3, 0.13], [0.55, -2.3, 0.02], [0.8, -6, 0], [1.6, -18, -0.03], [2.4, -31, -0.05], [3.2, -44, -0.07], [4, -53.5, -0.13],
];
const yolda = (t: number, k: 1 | 2) => {
  for (let i = 1; i < YOL.length; i++) if (t <= YOL[i][0]) return lerp(YOL[i - 1][k], YOL[i][k], (t - YOL[i - 1][0]) / (YOL[i][0] - YOL[i - 1][0]));
  return YOL.at(-1)![k];
};

/** Her açılışta aynı dünya kurulsun diye sabit tohumlu rastgelelik. */
const zarYap = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let x = Math.imul(s ^ (s >>> 15), 1 | s);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};

// Camın hemen önündeki su çizgisi: dalarken ekranı aşağıdan yukarı geçer. Artıysa o nokta havada.
const CIZGI = /* glsl */ `
  float suCizgisi(vec3 d, float y, float T) { return y + d.y * 1.8 + sin(d.x * 7. + T * 1.4) * .07 + sin(d.x * 17. - T * 2.) * .025; }`;

const SU = /* glsl */ `
  uniform float uT, uY;
  float kar(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float gurultu(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(kar(i), kar(i + vec2(1, 0)), f.x), mix(kar(i + vec2(0, 1)), kar(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 derinlik(float y) {
    vec3 c = mix(vec3(.13, .46, .46), vec3(.055, .28, .33), smoothstep(0., 20., -y));
    return mix(c, vec3(.03, .125, .17), smoothstep(16., 54., -y));
  }
  vec3 su(vec3 d, float y) {
    vec3 c = derinlik(y + d.y * 16.);
    // yüzeyden süzülen ışık demetleri
    float u = d.x / (d.y + 1.3) + d.y * .22;
    float s = gurultu(vec2(u * 9. + uT * .05, uT * .07)) * gurultu(vec2(u * 23. - uT * .04, 3.));
    return c + vec3(.42, .62, .5) * smoothstep(.22, .75, s) * smoothstep(-.25, .6, d.y) * exp(y / 26.) * .75;
  }`;

const ARKA = /* glsl */ `
  varying vec3 vD;
  uniform vec2 uGunes;
  const vec3 KREM = vec3(.973, .925, .851), UFUK = vec3(.953, .757, .545);
  void main() {
    vec3 d = normalize(vD), c;
    float cizgi = suCizgisi(d, uY, uT);
    if (cizgi > 0.) {
      c = mix(UFUK, KREM, smoothstep(0., .3, d.y));
      vec3 g = normalize(vec3(uGunes, -1.));
      float a = acos(clamp(dot(d, g), -1., 1.));
      c = mix(c, vec3(.965, .62, .38), smoothstep(.135, .132, a));
      c = mix(c, KREM, .35 * smoothstep(.5, .13, a) * step(.133, a));
      if (d.y < 0.) {
        float uz = max(uY, .2) / -d.y;
        vec2 p = d.xz * uz;
        float n = gurultu(p * vec2(.22, .8) + vec2(uT * .15, uT * .4)) * .6 + gurultu(p * vec2(.7, 2.2) - vec2(uT * .2, 0.)) * .4;
        vec3 w = mix(vec3(.10, .38, .40), vec3(.21, .55, .52), smoothstep(.3, .7, n));
        w = mix(w, vec3(.98, .84, .64), smoothstep(.66, .72, n) * smoothstep(.3, .0, abs(d.x / -d.z - uGunes.x)) * .9);
        c = mix(w, mix(UFUK, vec3(.36, .58, .54), .45), smoothstep(25., 260., uz) * .8);
      }
    } else {
      c = su(d, min(uY, 0.));
      if (d.y > 0.) {
        float uz = max(-uY, .2) / d.y;
        vec2 p = d.xz * uz;
        float n = abs(gurultu(p * .5 + uT * .25) - .5) + abs(gurultu(p * .9 - uT * .2) - .5);
        c += vec3(.5, .62, .48) * smoothstep(.3, .02, n) * exp(-uz * .055) * .8;
      }
    }
    c += .45 * smoothstep(.05, .0, abs(cizgi)) * smoothstep(2.4, 1.2, abs(uY));
    gl_FragColor = vec4(c + (kar(gl_FragCoord.xy * .017) - .5) / 160., 1.);
  }`;

export function denizYap() {
  const zar = zarYap(7);
  const arasi = (a: number, b: number) => a + zar() * (b - a);
  const ortak = { uT: { value: 0 }, uY: { value: 5 }, uSis: { value: 0.022 } };
  const sahne = new Scene();
  const kamera = new PerspectiveCamera(50, 1, 0.3, 400);
  kamera.rotation.order = 'YXZ';

  const gun = new HemisphereLight('#d9fff0', '#1b4a50', 2.3);
  const isik = new DirectionalLight('#fff0d8', 2.2);
  isik.position.set(4, 10, 5);
  sahne.add(gun, isik);

  // --- gökyüzü ve su
  const tersi = { uTers: { value: new Matrix4() }, uDon: { value: new Matrix4() }, uGunes: { value: new Vector2() } };
  const arka = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: { ...ortak, ...tersi }, depthTest: false, depthWrite: false,
      vertexShader: `uniform mat4 uTers, uDon; varying vec3 vD;
        void main() { vD = mat3(uDon) * (uTers * vec4(position.xy, 1., 1.)).xyz; gl_Position = vec4(position.xy, 1., 1.); }`,
      fragmentShader: SU + CIZGI + ARKA,
    }),
  );
  arka.frustumCulled = false;
  arka.renderOrder = -1;
  sahne.add(arka);

  const alt = new Group(), hava = new Group();
  sahne.add(alt, hava);

  /** Uzaklaştıkça arkasındaki suyun rengine karışan malzeme. */
  const suda = (renk: string, ek: { kose?: string; isilti?: string; cift?: boolean; duz?: boolean } = {}) => {
    const m = new MeshLambertMaterial({ color: renk, flatShading: ek.duz ?? true, side: ek.cift ? DoubleSide : FrontSide });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, ortak);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uT; varying vec3 vP, vN; varying vec2 vK;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec4 dp = vec4(0., 0., 0., 1.);
          #ifdef USE_INSTANCING
            dp = instanceMatrix * dp;
          #endif
          ${ek.kose ?? ''}`)
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 wp = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vP = (modelMatrix * wp).xyz; vN = normal; vK = uv;`);
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform float uSis; varying vec3 vP, vN; varying vec2 vK;\n${SU}`)
        .replace('#include <emissivemap_fragment>', ek.isilti ?? '')
        .replace('#include <fog_fragment>', `vec3 yon = vP - cameraPosition; float uzk = length(yon);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, su(yon / uzk, uY), 1. - exp(-pow(uzk * uSis, 2.)));`);
    };
    m.customProgramCacheKey = () => JSON.stringify(ek);
    return m;
  };

  const M = new Matrix4(), P = new Vector3(), Q = new Quaternion(), S = new Vector3(), A = new Euler(), C = new Color();
  const cogalt = (geo: BufferGeometry, mal: MeshLambertMaterial, n: number, yap: (i: number) => void, renkler?: string[]) => {
    const m = new InstancedMesh(geo, mal, n);
    for (let i = 0; i < n; i++) {
      S.set(1, 1, 1);
      A.set(0, 0, 0);
      yap(i);
      m.setMatrixAt(i, M.compose(P, Q.setFromEuler(A), S));
      if (renkler) m.setColorAt(i, C.set(renkler[Math.floor(zar() * renkler.length)]));
    }
    m.frustumCulled = false;
    alt.add(m);
    return m;
  };
  /** Kameranın geçtiği orta koridoru boş bırakan yer. */
  const kenarda = (ic: number, dis: number) => arasi(ic, dis) * (zar() < 0.5 ? -1 : 1);

  // --- sunucu kuleleri: raf çizgileri ve yanıp sönen ışıklar
  cogalt(
    new BoxGeometry(1, 1, 1),
    suda('#ffffff', {
      isilti: `
        if (abs(vN.y) < .5) {
          float yan = abs(vN.x) > .5 ? vP.z : vP.x;
          float raf = vP.y / 1.5, r = fract(raf);
          diffuseColor.rgb *= mix(.45, 1., smoothstep(.0, .06, r) * smoothstep(1., .94, r));
          vec2 h = vec2(floor(yan / .5), floor(raf));
          float o = kar(h + floor(vP.xz / 40.) * 7.);
          float led = step(.86, o) * step(.35, r) * step(r, .6) * step(.25, fract(yan / .5)) * step(fract(yan / .5), .75);
          totalEmissiveRadiance += led * mix(vec3(3., .75, .2), vec3(2.6, 1.9, 1.), step(.95, o)) * (.45 + .55 * step(.3, fract(o * 37. + uT * (.1 + o * .3))));
        }`,
    }),
    46,
    (i) => {
      const boy = arasi(16, 54), en = arasi(4, 8);
      P.set(kenarda(15, 26 + (i % 4) * 14), DIP + boy / 2 - 1, arasi(-22, -150));
      S.set(en, boy, en * arasi(0.7, 1.2));
      A.y = arasi(-0.25, 0.25);
    },
    ['#2f6368', '#3b7a78', '#5c3a2a', '#28525a', '#8a5a34'],
  );

  // --- kuleler arasındaki kablolar, içlerinden istek geçer
  const kablo = suda('#1c3b40', {
    duz: false,
    isilti: 'float n = fract(vK.x * 5. - uT * .22); totalEmissiveRadiance += vec3(4., 1.1, .3) * smoothstep(.93, .985, n) * step(n, .99);',
  });
  for (let i = 0; i < 9; i++) {
    const y = lerp(-11, -50, i / 8), z = -34 - i * 8.5, e = arasi(-5, 5);
    const egri = new CatmullRomCurve3([-60, -24, 0, 26, 62].map((x, j) => new Vector3(x, y + [e, 2, -3.2, 1.5, -e][j], z + arasi(-5, 5))));
    alt.add(new Mesh(new TubeGeometry(egri, 60, 0.13, 6), kablo));
  }

  // --- deniz dibi
  const tepe = (x: number, z: number) => Math.sin(x * 0.11 + z * 0.05) * 1.1 + Math.sin(z * 0.17 - x * 0.04) * 0.8 + Math.max(0, Math.abs(x) - 16) * 0.09;
  const kum = new PlaneGeometry(260, 240, 70, 64).rotateX(-Math.PI / 2);
  const kp = kum.attributes.position;
  for (let i = 0; i < kp.count; i++) kp.setY(i, tepe(kp.getX(i), kp.getZ(i) - 100) + arasi(-0.25, 0.25));
  kum.computeVertexNormals();
  const zemin = new Mesh(kum, suda('#c99a62'));
  zemin.position.set(0, DIP, -100);
  alt.add(zemin);
  const dipte = (ic: number, dis: number, z0: number, z1: number, gomme = 0) => {
    P.set(kenarda(ic, dis), 0, arasi(z0, z1));
    P.y = DIP + tepe(P.x, P.z) - gomme;
  };

  const dal = (boy: number, r: number, x: number, z: number, ex: number, ez: number) =>
    new CylinderGeometry(r * 0.55, r, boy, 6).translate(0, boy / 2, 0).rotateX(ex).rotateZ(ez).translate(x, 0, z);
  const mercan = mergeGeometries([
    dal(2.4, 0.26, 0, 0, 0, 0), dal(1.9, 0.22, 0.2, 0, 0.1, -0.5), dal(1.8, 0.22, -0.2, 0.1, -0.1, 0.55), dal(1.4, 0.2, 0, 0.3, 0.6, 0.1), dal(1.5, 0.2, 0.1, -0.3, -0.6, -0.15),
  ]);
  cogalt(mercan, suda('#ffffff'), 130, () => {
    dipte(5, 40, -52, -130, 0.1);
    S.setScalar(arasi(0.5, 1.7));
    A.y = zar() * 6;
  }, ['#f0653a', '#f58f6b', '#f7dcc0', '#e2a25a', '#c9432a']);
  cogalt(new IcosahedronGeometry(1, 1), suda('#4d6b68'), 70, () => {
    dipte(7, 60, -40, -140, 0.4);
    S.set(arasi(0.8, 4), arasi(0.6, 2.6), arasi(0.8, 3.4));
    A.y = zar() * 6;
  });
  // batık konteynerler
  cogalt(new BoxGeometry(5, 2.1, 2.1), suda('#ffffff', { isilti: 'if (abs(vN.y) < .5) diffuseColor.rgb *= .72 + .28 * step(.5, fract(vK.x * 12.));' }), 16, () => {
    dipte(9, 34, -62, -115, -0.5);
    A.set(arasi(-0.3, 0.3), zar() * 6, arasi(-0.25, 0.25));
  }, ['#e4572b', '#2f7d6b', '#cf8a45', '#f0e0c8']);
  // yosun
  cogalt(
    new PlaneGeometry(0.55, 1, 1, 10).translate(0, 0.5, 0),
    suda('#ffffff', { cift: true, duz: false, kose: 'float b = position.y; transformed.x += (sin(b * 5. + uT * .9 + dp.x) * 1.1 + sin(uT * .5 + dp.z)) * b * b; transformed.x *= 1.;' }),
    110,
    () => {
      dipte(6, 46, -48, -125, 0.2);
      S.set(1, arasi(5, 17), 1);
      A.y = arasi(-0.8, 0.8);
    },
    ['#3f8a63', '#2f7055', '#7d9a4e'],
  );

  // --- balık sürüleri
  const ucgen = (...n: number[]) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(n), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array((n.length / 3) * 2), 2));
    g.computeVertexNormals();
    return g;
  };
  const govde = new IcosahedronGeometry(0.5, 1).scale(0.36, 0.72, 1.5);
  const kuyruk = ucgen(0, 0, -0.6, 0, 0.5, -1.25, 0, 0, -1, 0, 0, -0.6, 0, 0, -1, 0, -0.5, -1.25);
  const balik = mergeGeometries([govde, kuyruk]);
  const salla = 'transformed.x += sin(position.z * 2.6 + uT * 9. + dp.x) * .16 * (.6 - position.z);';
  // orta y, orta z, yarıçap, hız, adet, renk
  const suruler = ([
    [-9.5, -36, 14, 0.18, 28, '#f58f6b'], [-21, -46, 15, -0.15, 30, '#e59a55'], [-34, -60, 14, 0.17, 26, '#f0b05e'], [-48, -78, 13, -0.16, 22, '#f0653a'],
  ] as const).map(([y, z, r, hiz, n, renk]) => {
    const m = new InstancedMesh(balik, suda(renk, { cift: true, kose: salla }), n);
    m.frustumCulled = false;
    alt.add(m);
    const yer = Array.from({ length: n }, () => [arasi(0, 1.5), arasi(-2.6, 2.6), arasi(-3, 3), arasi(0.55, 1.05)]);
    return (T: number) => {
      yer.forEach(([a, dy, dr, b], i) => {
        const o = T * hiz + a * Math.sign(hiz);
        P.set(Math.cos(o) * (r + dr) + 10, y + dy + Math.sin(T * 0.7 + i) * 0.4, z + Math.sin(o) * (r + dr) * 0.7);
        A.set(0, Math.atan2(-Math.sin(o) * Math.sign(hiz), Math.cos(o) * 0.7 * Math.sign(hiz)), 0);
        m.setMatrixAt(i, M.compose(P, Q.setFromEuler(A), S.setScalar(b)));
      });
      m.instanceMatrix.needsUpdate = true;
    };
  });

  // --- balina, uzaktan geçer
  const profil = [[0, -8], [0.35, -7], [0.8, -5], [1.5, -2], [2, 1], [2.1, 3.5], [1.75, 5.6], [1, 7], [0, 7.6]].map(([x, y]) => new Vector2(x, y));
  const yassi = (g: BufferGeometry) => { g.deleteAttribute('normal'); g.computeVertexNormals(); return g; };
  const balina = new Mesh(
    mergeGeometries([
      yassi(new LatheGeometry(profil, 14).rotateX(Math.PI / 2).scale(1, 0.86, 1).toNonIndexed()),
      ucgen(0, 0, -7, 3.2, 0, -9.6, 0.4, 0, -8.7, 0, 0, -7, -0.4, 0, -8.7, -3.2, 0, -9.6),
      ucgen(1.7, -0.7, 3.6, 5.2, -1.8, 0.4, 1.7, -0.7, 1.7, -1.7, -0.7, 3.6, -1.7, -0.7, 1.7, -5.2, -1.8, 0.4),
      ucgen(0, 1.5, -2, 0, 2.5, -3.6, 0, 1.1, -3.6),
    ]),
    suda('#4b8288', {
      cift: true,
      kose: 'transformed.y += sin(uT * 1.1 + position.z * .22) * .055 * pow(max(0., 4. - position.z), 1.5) * .6;',
      isilti: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.85, .76, .6), smoothstep(-.25, -.6, vN.y));',
    }),
  );
  balina.frustumCulled = false;
  balina.scale.setScalar(1.35);
  alt.add(balina);

  // --- kabarcıklar ve planktonlar: kameranın çevresinde hep akar, ilerliyormuş hissini bunlar verir
  const N = 620;
  const nokta = new BufferGeometry();
  nokta.setAttribute('position', new BufferAttribute(Float32Array.from({ length: N * 3 }, () => zar() * 40), 3));
  nokta.setAttribute('boy', new BufferAttribute(Float32Array.from({ length: N }, (_, i) => (i % 9 ? arasi(0.03, 0.09) : arasi(0.15, 0.42))), 1));
  const kabarcik = new Points(nokta, new ShaderMaterial({
    uniforms: { ...ortak, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uT, uPx; attribute float boy; varying float vB, vA;
      void main() {
        vec3 p = position + vec3(sin(uT * .6 + position.y) * .5, uT * (.25 + boy * 3.), uT * 1.5);
        p = mod(p - cameraPosition, 40.) - 20.;
        vec4 v = viewMatrix * vec4(p + cameraPosition, 1.);
        vB = boy; vA = smoothstep(20., 9., length(p)) * smoothstep(.6, 2.5, -v.z);
        gl_Position = projectionMatrix * v; gl_PointSize = max(1.5, boy * uPx / -v.z);
      }`,
    fragmentShader: `varying float vB, vA;
      void main() {
        vec2 q = gl_PointCoord * 2. - 1.; float r = length(q); if (r > 1.) discard;
        float a = vB < .12 ? (1. - r) * .75 : smoothstep(.6, .95, r) * smoothstep(1., .93, r) * .75 + .07 + smoothstep(.3, .1, length(q - vec2(-.35, -.4))) * .7;
        gl_FragColor = vec4(vec3(.72, .92, .84) * a * vA, 1.);
      }`,
  }));
  kabarcik.frustumCulled = false;
  alt.add(kabarcik);

  // --- yüzey: bulutlar ve konteyner gemisi
  const havada = (m: MeshLambertMaterial) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, ortak);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvP = (modelMatrix * vec4(transformed, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uT, uY; varying vec3 vP;${CIZGI}`)
        .replace('#include <clipping_planes_fragment>', 'if (suCizgisi(normalize(vP - cameraPosition), uY, uT) < 0.) discard;');
    };
    return m;
  };
  const pamuk = havada(new MeshLambertMaterial({ color: '#fffaf0', emissive: '#f3d9b8', emissiveIntensity: 0.45, flatShading: true }));
  const bulutlar = Array.from({ length: 8 }, (_, i) => {
    const g = mergeGeometries(Array.from({ length: 5 }, (_, j) =>
      new IcosahedronGeometry(1, 1).scale(arasi(3, 5), arasi(1.2, 2.3), 2.5).translate((j - 2) * 3.4, arasi(-0.3, 1) - Math.abs(j - 2) * 0.5, arasi(-1, 1))));
    const b = new Mesh(g, pamuk);
    b.position.set(0, arasi(22, 50), arasi(-110, -150));
    b.scale.setScalar(arasi(0.7, 1.3));
    hava.add(b);
    return b;
  });
  const gemi = new Group();
  const kutu = (en: number, boy: number, der: number, x: number, y: number, z: number, renk: string) => {
    const m = new Mesh(new BoxGeometry(en, boy, der), havada(new MeshLambertMaterial({ color: renk })));
    m.position.set(x, y, z);
    gemi.add(m);
  };
  const tekne = (alt: number, ust: number, on: number, der: number, renk: string) => {
    const s = new Shape([[-13, alt], [13 + on * alt, alt], [13 + on * ust, ust], [-13.6, ust]].map(([x, y]) => new Vector2(x, y)));
    const m = new Mesh(new ExtrudeGeometry(s, { depth: der, bevelEnabled: false }).translate(0, 0, -der / 2), havada(new MeshLambertMaterial({ color: renk })));
    gemi.add(m);
  };
  tekne(0.4, 2.4, 1.3, 5, '#3b2016');
  tekne(-0.6, 0.4, 1.3, 4.9, '#e4572b');
  kutu(2.6, 5, 4, -10.5, 4.8, 0, '#f8ecd9');
  ['#e4572b', '#2f7d6b', '#cf8a45', '#f0e0c8', '#e4572b', '#cf8a45', '#2f7d6b', '#5c3a2a', '#e4572b'].forEach((r, i) =>
    kutu(4.6, 1.8, 4, -5.5 + (i % 4) * 4.9, 3.2 + Math.floor(i / 4) * 1.9, 0, r));
  hava.add(gemi);

  // --- iletişim sayfası: suda yüzen, içinde mektup olan şişe
  const sise = new Group();
  const parca = (g: BufferGeometry, renk: string, saydam = 1) => {
    const m = havada(new MeshLambertMaterial({ color: renk, transparent: saydam < 1, opacity: saydam, depthWrite: saydam === 1, emissive: renk, emissiveIntensity: 0.18 }));
    sise.add(new Mesh(g, m));
  };
  parca(new CylinderGeometry(0.62, 0.62, 3, 14).translate(0, -0.2, 0), '#fff3da');
  parca(new CylinderGeometry(0.66, 0.66, 0.32, 14).translate(0, -0.2, 0), '#e4572b');
  parca(new CylinderGeometry(0.42, 0.36, 0.9, 12).translate(0, 4.1, 0), '#a8691f');
  parca(new LatheGeometry([[0, -2.3], [1.05, -2.3], [1.2, -2.05], [1.2, 1.3], [1.05, 1.9], [0.5, 2.6], [0.45, 3.7], [0.58, 3.75], [0.58, 4], [0.42, 4]].map(([x, y]) => new Vector2(x, y)), 18), '#7fd0b4', 0.5);
  hava.add(sise);

  /** t: 0 yüzeyin üstü, 4 deniz dibi. kayma: yazı sayfalarında dipte başka bir nokta. */
  return (cizici: WebGLRenderer, en: number, boy: number, t: number, T: number, bakis: { x: number; y: number }, kayma = 0, durgun = false, siseli = false) => {
    const y = yolda(t, 1) + (durgun ? 0 : Math.sin(T * 0.5) * 0.22);
    ortak.uT.value = T;
    ortak.uY.value = y;
    // Yüzeyin hemen altında su bulanık başlar, parçalar yavaşça belirir.
    ortak.uSis.value = lerp(0.075, 0.021, smoothstep(-y, 0, 5));
    alt.visible = y < 0;
    hava.visible = y > -1.8;
    gun.intensity = lerp(2.5, 1.55, smoothstep(-y, 0, 50));
    isik.intensity = lerp(2.4, 1.2, smoothstep(-y, 0, 50));

    kamera.fov = en < boy ? 62 : 50;
    kamera.aspect = en / boy;
    kamera.position.set(kayma + bakis.x * 1.1, y, -t * 12);
    kamera.rotation.set(
      yolda(t, 2) - bakis.y * 0.05 + (durgun ? 0 : Math.sin(T * 0.31) * 0.012),
      -bakis.x * 0.07 + (durgun ? 0 : Math.sin(T * 0.17) * 0.03),
      durgun ? 0 : Math.sin(T * 0.23) * 0.018,
    );
    kamera.updateProjectionMatrix();
    // Güneş, geniş ekranda yazı ile maketin arasında, telefonda maketin sağ üstünde batar.
    if (en < boy) tersi.uGunes.value.set(0.2, 0.16);
    else tersi.uGunes.value.set(-0.1 * Math.tan(degToRad(25)) * kamera.aspect, 0.13);
    kamera.updateMatrixWorld();
    tersi.uTers.value.copy(kamera.projectionMatrixInverse);
    tersi.uDon.value.copy(kamera.matrixWorld);
    kabarcik.material.uniforms.uPx.value = (boy * cizici.getPixelRatio()) / Math.tan(degToRad(kamera.fov / 2)) / 2;

    if (alt.visible) {
      suruler.forEach((s) => s(T));
      const o = ((T * 0.011 + 0.36) % 1) * 2 - 1;
      balina.position.set(o * 75, -25 + Math.sin(T * 0.25) * 1.5, -66 + o * 10);
      balina.rotation.set(0, Math.PI / 2 - 0.12, Math.sin(T * 0.3) * 0.05);
    }
    if (hava.visible) {
      bulutlar.forEach((b, i) => (b.position.x = 6 + i * 12 + Math.sin(T * 0.03 + i * 2) * 7));
      gemi.position.set(-4 + T * 0.12, Math.sin(T * 0.8) * 0.18, -118);
      sise.visible = siseli;
      const dar = en < boy;
      sise.position.set(dar ? 1.5 : -kamera.aspect * 11.6, 0.3 + Math.sin(T * 1.1) * 0.22, dar ? -24 : -34);
      sise.rotation.set(0.15, 0.3 + Math.sin(T * 0.3) * 0.2, -1.02 + Math.sin(T * 0.9) * 0.09);
      gemi.rotation.z = Math.sin(T * 0.6) * 0.012;
    }
    cizici.render(sahne, kamera);
  };
}
