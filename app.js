import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

/* ---------- Data ---------- */
const TYPES = {
  rose:     { name: 'Mawar',         colors: ['#e7798f', '#b3243f', '#fffaf5', '#f4b48f', '#c7aee0'], scale: 1.5 },
  tulip:    { name: 'Tulip',         colors: ['#f3a6b6', '#e8543f', '#ffd166', '#fffaf5', '#b98ad6'], scale: 1.3 },
  daisy:    { name: 'Daisy',         colors: ['#ffffff', '#f7c6cf', '#fde3a7'], scale: 1.4 },
  lily:     { name: 'Lily',          colors: ['#fffaf5', '#f7c6cf', '#f4b48f'], scale: 1.35 },
  lavender: { name: 'Lavender',      colors: ['#9b7fd1', '#6f6fd6', '#c7aee0'], scale: 1.3 },
  baby:     { name: "Baby's breath", colors: ['#ffffff', '#f7c6cf'], scale: 1.6 },
  sunflower:{ name: 'Matahari',      colors: ['#f6c431', '#f29b30', '#e8543f'], scale: 1.35 },
  peony:    { name: 'Peony',         colors: ['#f4b6c2', '#fffaf5', '#e7798f', '#c8506e'], scale: 1.45 },
  carnation:{ name: 'Anyelir',       colors: ['#e8546b', '#f7c6cf', '#fffaf5', '#f4b48f'], scale: 1.35 },
  hydrangea:{ name: 'Hortensia',     colors: ['#9fb4e8', '#c7aee0', '#f7c6cf', '#fffaf5'], scale: 1.4 },
  orchid:   { name: 'Anggrek',       colors: ['#f3c8e3', '#fffaf5', '#b98ad6'], scale: 1.3 },
  gerbera:  { name: 'Gerbera',       colors: ['#f2734f', '#f6c431', '#f08aa8', '#e8543f'], scale: 1.3 },
  cosmos:   { name: 'Kosmos',        colors: ['#f3a6c8', '#fffaf5', '#c8506e'], scale: 1.25 },
  ranunculus:{ name: 'Ranunculus',   colors: ['#f7b39a', '#f4b6c2', '#fffaf5', '#f6c431'], scale: 1.35 },
  calla:    { name: 'Calla lily',    colors: ['#fffaf5', '#f4d35e', '#7b2d5b'], scale: 1.25 },
  krisan:   { name: 'Krisan',        colors: ['#fffaf5', '#f6c431', '#c7aee0', '#f08aa8'], scale: 1.3 },
  sakura:   { name: 'Sakura',        colors: ['#f7c6cf', '#fffaf5', '#f3a6b6'], scale: 1.2 },
  freesia:  { name: 'Freesia',       colors: ['#f6d55c', '#fffaf5', '#c7aee0', '#f3a6b6'], scale: 1.25 },
  eucalyptus:{ name: 'Eucalyptus',   colors: ['#8fae9c', '#6f8f86', '#a9bfa4'], scale: 1.15 },
  anemone:  { name: 'Anemone',       colors: ['#fffaf5', '#c8506e', '#9b7fd1', '#e8543f'], scale: 1.3 },
  poppy:    { name: 'Poppy',         colors: ['#e8543f', '#f29b30', '#f7c6cf', '#fffaf5'], scale: 1.3 },
  camellia: { name: 'Kamelia',       colors: ['#d94a6a', '#f4b6c2', '#fffaf5'], scale: 1.35 },
  dahlia:   { name: 'Dahlia',        colors: ['#c8506e', '#f29b30', '#f3a6c8', '#7b2d5b'], scale: 1.4 },
  magnolia: { name: 'Magnolia',      colors: ['#fff6f0', '#f3c8d8', '#c7aee0'], scale: 1.3 },
  lisianthus:{ name: 'Lisianthus',   colors: ['#b98ad6', '#fffaf5', '#f4b6c2', '#e8e0a8'], scale: 1.3 },
  jasmine:  { name: 'Melati',        colors: ['#ffffff', '#fff3d6'], scale: 1.3 },
  forgetmenot:{ name: 'Forget-me-not', colors: ['#7fb3e8', '#f3a6c8', '#fffaf5'], scale: 1.35 },
  fern:     { name: 'Pakis',         colors: ['#5f8a4f', '#7fa86f', '#4f7a63'], scale: 1.1 },
  cotton:   { name: 'Kapas',         colors: ['#ffffff', '#f6efe6'], scale: 1.3 },
  leaf:     { name: 'Daun',          colors: ['#7fa86f', '#9cbf9a', '#5f8a73'], scale: 1.1 },
};
const GROUPS = [
  ['Bunga utama', ['rose', 'peony', 'tulip', 'lily', 'sunflower', 'hydrangea', 'gerbera', 'calla', 'carnation', 'ranunculus', 'anemone', 'poppy', 'camellia', 'dahlia', 'magnolia', 'lisianthus']],
  ['Bunga kecil & manis', ['daisy', 'cosmos', 'orchid', 'krisan', 'freesia', 'sakura', 'lavender', 'jasmine', 'forgetmenot']],
  ['Pengisi & daun', ['baby', 'eucalyptus', 'fern', 'cotton', 'leaf']],
];
const WRAPS = [
  { name: 'Putih', color: '#f6f2ee' },
  { name: 'Pink', color: '#f6c9d2' },
  { name: 'Kraft', color: '#d8b48a' },
  { name: 'Lilac', color: '#d9cdee' },
  { name: 'Sage', color: '#c9d8c2' },
  { name: 'Biru', color: '#c9dcef' },
  { name: 'Merah', color: '#a8283d' },
  { name: 'Hitam', color: '#2b2530' },
];
const RIBBONS = ['#f2a7b8', '#c8506e', '#fffaf5', '#d4af6a', '#9b7fd1', '#7fb3d5', '#2b2530'];
const OLD_WRAP = { putih: '#f6f2ee', pink: '#f6c9d2', kraft: '#d8b48a', hitam: '#2b2530' };
const MAX_EACH = 12;
// Fitur tersembunyi: kartu ucapan dan link + QR code. Ubah ke true untuk menampilkan,
// atau buka halaman dengan #fitur di akhir alamat untuk mencobanya.
const FEATURES = { card: false, share: false };
if (location.hash === '#fitur') { FEATURES.card = true; FEATURES.share = true; }

const defaults = () => ({
  counts: Object.fromEntries(Object.keys(TYPES).map((k) => [k, 0])),
  colors: Object.fromEntries(Object.entries(TYPES).map(([k, t]) => [k, t.colors[0]])),
  wrap: WRAPS[0].color, ribbon: RIBBONS[0], seed: 3, mode: 'day',
  to: 'Sayangku', msg: 'Setiap kelopak ini untukmu.',
});
let state = defaults();
try {
  const saved = JSON.parse(localStorage.getItem('rangkaikasih') || 'null');
  // Buket selalu mulai kosong; yang diingat hanya tema.
  if (saved && saved.mode) state.mode = saved.mode;
} catch (e) { /* ignore */ }
const shared = (() => {
  const code = new URLSearchParams(location.search).get('b') || (location.hash.startsWith('#b-') ? location.hash.slice(3) : '');
  if (!code) return null;
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0))));
  } catch (e) { return null; }
})();
if (shared) {
  const counts = Object.fromEntries(Object.keys(TYPES).map((k) => [k, 0]));
  Object.assign(counts, shared.c || {});
  state = { ...state, counts, colors: { ...state.colors, ...(shared.k || {}) }, wrap: shared.w || state.wrap, ribbon: shared.r || state.ribbon, seed: shared.s ?? state.seed, mode: shared.m === 'n' ? 'night' : 'day', to: shared.t || '', msg: shared.g || '' };
}
for (const k of Object.keys(TYPES)) {
  const n = Number(state.counts[k]);
  state.counts[k] = Number.isFinite(n) ? Math.max(0, Math.min(12, Math.round(n))) : 0;
  if (!/^#[0-9a-f]{6}$/i.test(state.colors[k] || '')) state.colors[k] = TYPES[k].colors[0];
}
if (OLD_WRAP[state.wrap]) state.wrap = OLD_WRAP[state.wrap];
// Mode tampilan (?lihat) selalu terang supaya menyatu dengan halaman confess yang berlatar pink.
if (new URLSearchParams(location.search).has('lihat')) state.mode = 'day';
if (location.hash === '#malam') state.mode = 'night';
if (location.hash === '#senja') state.mode = 'day';
const persist = () => { try { localStorage.setItem('rangkaikasih', JSON.stringify(state)); } catch (e) { /* ignore */ } };

/* ---------- Helpers ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeBack = (t) => { const c = 1.6; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const hash = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; };
const $ = (id) => document.getElementById(id);

/* ---------- Renderer ---------- */
const stage = $('stage');
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 1.2, 8.6);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0.15, 0);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 4;
controls.maxDistance = 13;
controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
controls.autoRotateSpeed = 1.1;
let resumeTimer, dragging = false, baseDist = 8.6;
controls.addEventListener('start', () => { dragging = true; fitUntil = 0; controls.autoRotate = false; clearTimeout(resumeTimer); });
controls.addEventListener('end', () => {
  dragging = false;
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(() => { controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; }, 5000);
});

const resizer = new ResizeObserver(() => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  baseDist = w / h < 0.8 ? 10.5 : 8.6;
  camera.position.setLength(baseDist * (0.86 + 0.14 * sizeK));
  camera.updateProjectionMatrix();
});
resizer.observe(stage);

/* ---------- Lights ---------- */
const hemi = new THREE.HemisphereLight(0xfff4f2, 0xe9c9c9, 1.3);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe6d6, 2.2);
sun.position.set(1.5, 8, 2.5);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
sun.shadow.bias = -0.0006;
scene.add(sun);
const fill = new THREE.DirectionalLight(0xffd0dc, 0.6);
fill.position.set(-4, 2, -3);
scene.add(fill);
const glow = new THREE.PointLight(0xff9fc8, 0, 7);
glow.position.set(0, 1.4, 1.6);
scene.add(glow);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.08 }));
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.86;
ground.receiveShadow = true;
scene.add(ground);

/* ---------- Materials ---------- */
const petalMat = (color) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.55, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xffffff),
  side: THREE.DoubleSide,
});
const mats = Object.fromEntries(Object.keys(TYPES).map((k) => [k, petalMat(state.colors[k])]));
mats.leaf.sheen = 0.3;
mats.orchidLip = petalMat('#b3366b');
const matStem = new THREE.MeshStandardMaterial({ color: 0x6f9a5d, roughness: 0.7 });
const matCenter = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.9 });
const matBranch = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.9 });
const matDark = new THREE.MeshStandardMaterial({ color: 0x1f1a24, roughness: 0.8 });
const matSunCenter = new THREE.MeshStandardMaterial({ color: 0x4a2f19, roughness: 1 });
const matStamen = new THREE.MeshStandardMaterial({ color: 0xd9772b, roughness: 0.6 });
const matPaper = new THREE.MeshStandardMaterial({ color: 0xf6f2ee, roughness: 0.92, side: THREE.DoubleSide });
const matRibbon = new THREE.MeshPhysicalMaterial({ color: RIBBONS[0], roughness: 0.35, sheen: 1, sheenColor: new THREE.Color(0xffffff), side: THREE.DoubleSide });

/* ---------- Geometry builders ---------- */
// A petal: flat sheet, base at origin, pointing +Y. cup < 0 bends the edges inward, curl > 0 bends the tip outward.
function petalGeo(w, h, cup, curl, pointy = 0.85, ruffle = 0) {
  const g = new THREE.PlaneGeometry(w, h, 10, 12);
  g.translate(0, h / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    const v = y / h, u = x / (w / 2);
    const f = Math.pow(Math.sin(Math.PI * (0.12 + pointy * v)), 0.55) || 0;
    p.setX(i, x * f);
    p.setZ(i, cup * u * u * w * 0.5 + curl * v * v * h + ruffle * Math.sin(u * 9 + v * 4) * v * v);
  }
  g.computeVertexNormals();
  return g;
}
const ROSE = Array.from({ length: 18 }, (_, i) => {
  const t = i / 17;
  return { geo: petalGeo(0.16 + 0.3 * t, 0.2 + 0.26 * t, -0.9 + 0.4 * t, 0.05 + 0.28 * t, 0.74), tilt: 0.1 + 1.2 * Math.pow(t, 1.5) };
});
const TULIP = petalGeo(0.34, 0.6, -1.1, 0.04, 0.8);
const DAISY = petalGeo(0.09, 0.42, -0.25, -0.04, 0.9);
const LILY = petalGeo(0.22, 0.62, -0.5, 0.38, 0.95);
const LEAF = petalGeo(0.34, 1.05, -0.35, 0.28, 0.95);
const SUNP = petalGeo(0.12, 0.4, -0.3, -0.03, 0.9);
const PEONY = Array.from({ length: 30 }, (_, i) => {
  const t = i / 29;
  return { geo: petalGeo(0.2 + 0.24 * t, 0.18 + 0.2 * t, -1.0 + 0.3 * t, 0.06 * t, 0.7), tilt: 0.15 + 1.05 * Math.pow(t, 1.2) };
});
const CARN = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;
  return { geo: petalGeo(0.16 + 0.12 * t, 0.16 + 0.12 * t, -0.5, 0.1 * t, 0.68, 0.035), tilt: 0.3 + 1.0 * t };
});
const ORCH = petalGeo(0.22, 0.3, -0.15, 0.05, 0.78);
const ORCH_LIP = petalGeo(0.14, 0.18, -0.9, 0.12, 0.7);
const GERB = petalGeo(0.1, 0.46, -0.2, -0.02, 0.92);
const COSMOS = petalGeo(0.22, 0.4, -0.25, 0, 0.8);
const RANUN = Array.from({ length: 44 }, (_, i) => {
  const t = i / 43;
  return { geo: petalGeo(0.13 + 0.15 * t, 0.12 + 0.1 * t, -1.1, 0.02, 0.7), tilt: 0.2 + 1.15 * Math.pow(t, 1.1) };
});
const CALLA = petalGeo(0.3, 0.5, -3.6, 0.14, 0.85);
const KRIS = petalGeo(0.045, 0.24, -0.7, 0.02, 0.9);
const SAK = petalGeo(0.075, 0.085, -0.3, 0.02, 0.7);
const FREE = petalGeo(0.06, 0.14, -0.6, 0.15, 0.8);
const COIN = petalGeo(0.19, 0.19, -0.2, 0, 0.62);
const ANEM = petalGeo(0.26, 0.3, -0.35, 0.02, 0.72);
const POPPY = petalGeo(0.42, 0.42, -0.8, 0.05, 0.7, 0.03);
const KAM = [0, 1, 2].map((r) => petalGeo(0.18 + 0.08 * r, 0.18 + 0.06 * r, -0.4, 0.02, 0.7));
const DAHL = Array.from({ length: 48 }, (_, i) => {
  const t = i / 47;
  return { geo: petalGeo(0.08 + 0.05 * t, 0.16 + 0.13 * t, -0.9, 0.06, 0.9), tilt: 0.1 + 1.35 * t };
});
const MAG = petalGeo(0.3, 0.55, -0.9, 0.08, 0.82);
const LISI = petalGeo(0.34, 0.42, -0.9, 0.12, 0.72, 0.04);
const JAS = petalGeo(0.05, 0.1, -0.2, 0.02, 0.85);
const FMN = petalGeo(0.05, 0.05, -0.2, 0, 0.6);
const LEAFLET = petalGeo(0.06, 0.2, -0.3, 0.05, 0.9);
const SEPAL = petalGeo(0.08, 0.13, -0.5, 0.1, 0.8);
const BALL = new THREE.SphereGeometry(1, 12, 8);
const STAMEN = new THREE.CylinderGeometry(0.006, 0.006, 1, 5).translate(0, 0.5, 0);
const STEM = new THREE.CylinderGeometry(0.014, 0.018, 1, 6).translate(0, 0.5, 0);

function buildHead(type, seed) {
  const g = new THREE.Group();
  const petals = [];
  const m = mats[type];
  const add = (geo, ang, tilt, y = 0, mat = m) => {
    const piv = new THREE.Group();
    piv.rotation.y = ang;
    piv.position.y = y;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.rotation.x = tilt;
    piv.add(mesh);
    g.add(piv);
    petals.push({ m: mesh, tilt });
  };
  const addTo = (parent, geo, ang, tilt) => {
    const piv = new THREE.Group();
    piv.rotation.y = ang;
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = true;
    mesh.rotation.x = tilt;
    piv.add(mesh);
    parent.add(piv);
    petals.push({ m: mesh, tilt });
  };
  const rod = (len, mat, r = 0.012) => {
    const c = new THREE.Mesh(STEM, mat);
    c.scale.set(r / 0.016, len, r / 0.016);
    return c;
  };
  const ball = (r, x, y, z, mat, sy = 1) => {
    const b = new THREE.Mesh(BALL, mat);
    b.scale.set(r, r * sy, r);
    b.position.set(x, y, z);
    b.castShadow = true;
    g.add(b);
  };
  switch (type) {
    case 'rose':
      ROSE.forEach((p, i) => add(p.geo, i * 2.4 + seed * 6, p.tilt, 0.012 * i / 17));
      ball(0.05, 0, 0.1, 0, m, 1.5);
      break;
    case 'tulip':
      for (let i = 0; i < 6; i++) add(TULIP, i * Math.PI / 3 + (i % 2) * 0.2, i % 2 ? 0.26 : 0.16);
      break;
    case 'daisy':
      for (let i = 0; i < 22; i++) add(DAISY, i * (Math.PI * 2 / 22), 1.32 + (i % 2) * 0.08);
      ball(0.085, 0, 0.02, 0, matCenter, 0.45);
      break;
    case 'lily':
      for (let i = 0; i < 6; i++) add(LILY, i * Math.PI / 3, i % 2 ? 0.95 : 0.8);
      for (let i = 0; i < 6; i++) {
        const piv = new THREE.Group();
        piv.rotation.set(0.35, i * Math.PI / 3 + 0.5, 0, 'YXZ');
        const s = new THREE.Mesh(STAMEN, matStem);
        s.scale.y = 0.32;
        piv.add(s);
        const tip = new THREE.Mesh(BALL, matStamen);
        tip.scale.set(0.018, 0.03, 0.018);
        tip.position.y = 0.32;
        piv.add(tip);
        g.add(piv);
      }
      break;
    case 'lavender':
      for (let k = 0; k < 30; k++) {
        const h = k / 29, a = k * 2.4;
        ball(0.034 * (1 - 0.45 * h), Math.cos(a) * 0.04 * (1 - h * 0.5), h * 0.6, Math.sin(a) * 0.04 * (1 - h * 0.5), m, 1.3);
      }
      break;
    case 'baby':
      for (let k = 0; k < 18; k++) {
        const a = hash(seed + 'a' + k) * Math.PI * 2, e = hash(seed + 'e' + k) * 1.2, r = 0.1 + hash(seed + 'r' + k) * 0.12;
        ball(0.026, Math.cos(a) * Math.sin(e) * r, Math.cos(e) * r, Math.sin(a) * Math.sin(e) * r, m);
      }
      break;
    case 'leaf':
      add(LEAF, 0, 0.05);
      break;
    case 'gerbera':
      for (let i = 0; i < 36; i++) add(GERB, i * (Math.PI * 2 / 18) + (i >= 18 ? 0.17 : 0), i >= 18 ? 1.22 : 1.42, i >= 18 ? 0.01 : 0);
      ball(0.08, 0, 0.02, 0, matSunCenter, 0.45);
      break;
    case 'cosmos':
      for (let i = 0; i < 8; i++) add(COSMOS, i * Math.PI / 4, 1.3);
      ball(0.05, 0, 0.02, 0, matCenter, 0.6);
      break;
    case 'ranunculus':
      RANUN.forEach((p, i) => add(p.geo, i * 2.4 + seed * 6, p.tilt));
      break;
    case 'calla': {
      add(CALLA, 0, 0.28);
      const sp = rod(0.32, matCenter, 0.02);
      sp.position.z = 0.05;
      sp.rotation.x = 0.15;
      g.add(sp);
      break;
    }
    case 'krisan':
      for (let i = 0; i < 70; i++) add(KRIS, i * 2.39996, 0.08 + 1.5 * (i / 69));
      break;
    case 'sakura': {
      const br = rod(0.5, matBranch, 0.014);
      br.rotation.z = 0.25;
      g.add(br);
      [[-0.06, 0.18, 0.02], [0.03, 0.3, -0.03], [-0.1, 0.42, 0.04], [0.08, 0.12, 0.05]].forEach(([x, y, z], j) => {
        const bl = new THREE.Group();
        bl.position.set(x, y, z);
        bl.rotation.set(0.3 * (j - 1.5), j * 1.3, 0.4 * (j % 2 ? 1 : -1));
        for (let q = 0; q < 5; q++) addTo(bl, SAK, q * (Math.PI * 2 / 5), 1.25);
        const c = new THREE.Mesh(BALL, matStamen);
        c.scale.setScalar(0.014);
        bl.add(c);
        g.add(bl);
      });
      break;
    }
    case 'freesia': {
      const arc = rod(0.4, matStem, 0.01);
      arc.rotation.z = -0.5;
      g.add(arc);
      for (let j = 0; j < 4; j++) {
        const tr = new THREE.Group();
        const u = j / 3;
        tr.position.set(0.2 * u + 0.02, 0.1 + 0.25 * u, 0);
        tr.rotation.set(0, 0, -0.9 - 0.3 * u);
        tr.scale.setScalar(1 - u * 0.35);
        for (let q = 0; q < 5; q++) addTo(tr, FREE, q * (Math.PI * 2 / 5), 0.5);
        g.add(tr);
      }
      break;
    }
    case 'eucalyptus': {
      g.add(rod(0.75, matStem, 0.01));
      for (let j = 0; j < 7; j++) {
        const y = 0.06 + j * 0.1;
        for (const sgn of [0, Math.PI]) {
          const piv = new THREE.Group();
          piv.position.y = y;
          piv.rotation.y = sgn + j * 0.9;
          const mesh = new THREE.Mesh(COIN, m);
          mesh.castShadow = true;
          mesh.rotation.x = 0.95;
          mesh.scale.setScalar(1 - j * 0.07);
          piv.add(mesh);
          g.add(piv);
          petals.push({ m: mesh, tilt: 0.95 });
        }
      }
      break;
    }
    case 'anemone':
      for (let i = 0; i < 6; i++) add(ANEM, i * Math.PI / 3, 1.15);
      ball(0.06, 0, 0.03, 0, matDark, 0.7);
      break;
    case 'poppy':
      for (let i = 0; i < 4; i++) add(POPPY, i * Math.PI / 2 + 0.3, i % 2 ? 0.8 : 0.65);
      ball(0.06, 0, 0.05, 0, matSunCenter, 0.8);
      break;
    case 'camellia':
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) add(KAM[r], i * Math.PI / 3 + r * 0.5, 0.45 + 0.42 * r, 0.02 * (2 - r));
      ball(0.04, 0, 0.06, 0, matCenter);
      break;
    case 'dahlia':
      DAHL.forEach((p, i) => add(p.geo, i * 2.39996, p.tilt));
      break;
    case 'magnolia':
      for (let i = 0; i < 7; i++) add(MAG, i * (Math.PI * 2 / 7), i % 2 ? 0.6 : 0.42);
      break;
    case 'lisianthus':
      for (let i = 0; i < 5; i++) add(LISI, i * (Math.PI * 2 / 5) + seed, 0.55);
      ball(0.035, 0, 0.12, 0, matCenter, 1.6);
      break;
    case 'jasmine':
    case 'forgetmenot': {
      const many = type === 'jasmine' ? 5 : 8;
      for (let j = 0; j < many; j++) {
        const a = hash(seed + 'j' + j) * Math.PI * 2, r = 0.04 + hash(seed + 'k' + j) * 0.12;
        const fl = new THREE.Group();
        fl.position.set(Math.cos(a) * r, 0.04 + hash(seed + 'h' + j) * 0.1, Math.sin(a) * r);
        fl.rotation.set(Math.sin(a) * r * 3, 0, -Math.cos(a) * r * 3);
        for (let q = 0; q < 5; q++) addTo(fl, type === 'jasmine' ? JAS : FMN, q * (Math.PI * 2 / 5), 1.3);
        const c = new THREE.Mesh(BALL, matCenter);
        c.scale.setScalar(0.012);
        fl.add(c);
        g.add(fl);
      }
      break;
    }
    case 'fern':
      g.add(rod(0.85, matStem, 0.008));
      for (let j = 0; j < 14; j++) {
        const y = 0.05 + j * 0.058;
        for (const side of [0, Math.PI]) {
          const piv = new THREE.Group();
          piv.position.y = y;
          piv.rotation.y = side + Math.PI / 2;
          const mesh = new THREE.Mesh(LEAFLET, m);
          mesh.castShadow = true;
          mesh.rotation.x = 1.15;
          mesh.scale.setScalar(1 - j * 0.055);
          piv.add(mesh);
          g.add(piv);
          petals.push({ m: mesh, tilt: 1.15 });
        }
      }
      break;
    case 'cotton':
      for (let i = 0; i < 5; i++) {
        const piv = new THREE.Group();
        piv.rotation.y = i * (Math.PI * 2 / 5);
        const sp = new THREE.Mesh(SEPAL, matBranch);
        sp.rotation.x = 1.75;
        piv.add(sp);
        g.add(piv);
      }
      [[0, 0.1, 0], [0.06, 0.07, 0.04], [-0.06, 0.07, 0.03], [0, 0.07, -0.06]].forEach(([x, y, z]) => ball(0.075, x, y, z, m));
      break;
    case 'sunflower':
      for (let i = 0; i < 26; i++) add(SUNP, i * (Math.PI * 2 / 13) + (i >= 13 ? 0.24 : 0), i >= 13 ? 1.2 : 1.42, i >= 13 ? 0.01 : 0);
      ball(0.13, 0, 0.03, 0, matSunCenter, 0.38);
      break;
    case 'peony':
      PEONY.forEach((p, i) => add(p.geo, i * 2.4 + seed * 6, p.tilt));
      break;
    case 'carnation':
      CARN.forEach((p, i) => add(p.geo, i * 2.4 + seed * 6, p.tilt, 0.02));
      break;
    case 'hydrangea':
      for (let k = 0; k < 46; k++) {
        const e = Math.acos(1 - (k + 0.5) / 46 * 0.9), a = k * 2.39996;
        const x = Math.sin(e) * Math.cos(a), y = Math.cos(e), z = Math.sin(e) * Math.sin(a);
        const f = new THREE.Group();
        f.position.set(x * 0.2, y * 0.2 - 0.04, z * 0.2);
        f.lookAt(x * 2, y * 2 - 0.04, z * 2);
        for (let q = 0; q < 4; q++) {
          const b = new THREE.Mesh(BALL, m);
          b.scale.set(0.03, 0.02, 0.008);
          b.position.set(Math.cos(q * Math.PI / 2) * 0.025, Math.sin(q * Math.PI / 2) * 0.025, 0);
          b.rotation.z = q * Math.PI / 2;
          f.add(b);
        }
        g.add(f);
      }
      break;
    case 'orchid':
      [[0, 0, 0], [0.12, -0.2, 0.06], [-0.1, -0.38, 0.05]].forEach(([ox, oy, oz], j) => {
        const fl = new THREE.Group();
        fl.position.set(ox, oy, oz);
        fl.rotation.x = 1.1;
        fl.scale.setScalar(1 - j * 0.15);
        for (let i = 0; i < 5; i++) {
          const piv = new THREE.Group();
          piv.rotation.y = i * (Math.PI * 2 / 5);
          const mesh = new THREE.Mesh(ORCH, m);
          mesh.rotation.x = 1.45;
          piv.add(mesh);
          fl.add(piv);
          petals.push({ m: mesh, tilt: 1.45 });
        }
        const lip = new THREE.Mesh(ORCH_LIP, mats.orchidLip);
        lip.rotation.x = 1.0;
        fl.add(lip);
        g.add(fl);
      });
      break;
  }
  return { g, petals };
}

/* ---------- Wrapping paper + ribbon ---------- */
const TIE = new THREE.Vector3(0, -0.55, 0);
const bq = new THREE.Group();
scene.add(bq);

function paperSheet(rTop, rBot, height, yCenter, thetaStart, thetaLen, wave) {
  const g = new THREE.CylinderGeometry(rTop, rBot, height, 72, 14, true, thetaStart, thetaLen);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const th = Math.atan2(x, z), r = Math.hypot(x, z);
    const v = (y + height / 2) / height;
    const k = 1 + 0.045 * Math.sin(th * 11) * v;
    p.setXYZ(i, Math.sin(th) * r * k, y + yCenter + wave * Math.sin(th * 4) * v * v, Math.cos(th) * r * k);
  }
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, matPaper);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
const wrapG = new THREE.Group();
wrapG.position.copy(TIE);
bq.add(wrapG);
const ty = -TIE.y;
wrapG.add(paperSheet(1.25, 0.16, 1.6, 0.25 + ty, 0.55, Math.PI * 2 - 1.1, 0.1));      // back sheet, open at the front
wrapG.add(paperSheet(0.85, 0.165, 1.0, -0.05 + ty, -1.35, 2.7, 0.06));                // front sheet, lower
wrapG.add(paperSheet(0.165, 0.34, 1.3, -1.2 + ty, 0, Math.PI * 2, 0));                 // sleeve under the tie
let sizeK = 1, sizeTarget = 1, fitUntil = 0;

const bow = new THREE.Group();
bow.position.set(0, 0, 0.2);
const band = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.03, 10, 40), matRibbon);
band.rotation.x = Math.PI / 2;
band.position.set(0, 0, 0);
wrapG.add(band);
const loopGeo = new THREE.TorusGeometry(0.15, 0.03, 10, 32);
[-1, 1].forEach((s) => {
  const loop = new THREE.Mesh(loopGeo, matRibbon);
  loop.scale.set(1, 0.55, 0.5);
  loop.position.x = s * 0.15;
  loop.rotation.z = s * 0.35;
  loop.castShadow = true;
  bow.add(loop);
  const tailGeo = new THREE.PlaneGeometry(0.08, 0.8, 1, 10).translate(0, -0.4, 0);
  const tp = tailGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) { const y = tp.getY(i); tp.setZ(i, 0.06 * Math.sin(y * 7 + s)); }
  tailGeo.computeVertexNormals();
  const tail = new THREE.Mesh(tailGeo, matRibbon);
  tail.position.x = s * 0.04;
  tail.rotation.z = s * 0.18;
  tail.castShadow = true;
  bow.add(tail);
});
const knot = new THREE.Mesh(BALL, matRibbon);
knot.scale.set(0.055, 0.05, 0.045);
bow.add(knot);
wrapG.add(bow);

/* ---------- Flower items ---------- */
const UP = new THREE.Vector3(0, 1, 0);
const items = new Map();
const clock = new THREE.Clock();

function makeItem(key, type) {
  const grp = new THREE.Group();
  grp.position.copy(TIE);
  const stem = new THREE.Mesh(STEM, type === 'leaf' ? mats.leaf : matStem);
  stem.castShadow = true;
  grp.add(stem);
  const seed = hash(key);
  const { g, petals } = buildHead(type, seed);
  const head = new THREE.Group();
  head.add(g);
  g.rotation.y = seed * Math.PI * 2;
  grp.add(head);
  bq.add(grp);
  const it = { key, type, grp, stem, head, petals, born: clock.elapsedTime, L: 1, tL: 1, tq: new THREE.Quaternion(), fresh: true, phase: seed * 10, dying: 0 };
  items.set(key, it);
  return it;
}

function setTarget(it, p) {
  const d = p.clone().sub(TIE);
  it.tL = d.length();
  it.tq.setFromUnitVectors(UP, d.normalize());
  if (it.fresh) { it.L = it.tL; it.grp.quaternion.copy(it.tq); it.fresh = false; }
}

function layout() {
  const want = [];
  for (const t of Object.keys(TYPES)) for (let i = 0; i < state.counts[t]; i++) want.push({ key: `${t}-${i}`, type: t });
  const keys = new Set(want.map((w) => w.key));
  for (const it of items.values()) if (!keys.has(it.key) && !it.dying) it.dying = clock.elapsedTime;
  for (const w of want) {
    const ex = items.get(w.key);
    if (!ex) makeItem(w.key, w.type);
    else if (ex.dying) { ex.dying = 0; ex.born = clock.elapsedTime; }
  }
  const flowers = want.filter((w) => w.type !== 'leaf').sort((a, b) => hash(a.key + state.seed) - hash(b.key + state.seed));
  const n = flowers.length;
  const k = clamp(0.45 + 0.55 * Math.sqrt(n / 12), 0.55, 1.6);
  sizeTarget = k;
  fitUntil = clock.elapsedTime + 1.6;
  const hk = 0.7 + 0.3 * k;
  const R = n <= 1 ? 0 : Math.max(0.12, 1.08 * k - 0.15);
  flowers.forEach((w, i) => {
    const r = n === 1 ? 0 : R * Math.sqrt((i + 0.5) / n);
    const a = i * 2.39996 + state.seed;
    const jy = (hash(w.key + 'y') - 0.5) * 0.14;
    const y = TIE.y + (1.75 + 0.36 * (1 - (R ? (r / R) ** 2 : 0)) + jy + (w.type === 'lavender' ? 0.12 : 0) + (w.type === 'baby' ? -0.04 : 0)) * hk;
    setTarget(items.get(w.key), new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)));
  });
  const leaves = want.filter((w) => w.type === 'leaf');
  leaves.forEach((w, j) => {
    const a = (j / leaves.length) * Math.PI * 2 + 0.4;
    setTarget(items.get(w.key), new THREE.Vector3(Math.cos(a) * 1.15 * k, TIE.y + 1.3 * hk, Math.sin(a) * 1.15 * k));
  });
  $('total').textContent = want.length;
  $('empty').hidden = want.length > 0;
}

/* ---------- Ambient effects ---------- */
const drift = new THREE.Group();
scene.add(drift);
const driftGeo = petalGeo(0.07, 0.09, -0.6, 0.05);
const driftMat = new THREE.MeshStandardMaterial({ color: 0xf2a7b8, roughness: 0.6, side: THREE.DoubleSide });
const drifters = Array.from({ length: 40 }, () => {
  const m = new THREE.Mesh(driftGeo, driftMat);
  m.position.set((Math.random() - 0.5) * 7, Math.random() * 5 - 2, (Math.random() - 0.5) * 5 - 0.5);
  m.rotation.set(Math.random() * 6, Math.random() * 6, 0);
  m.userData = { v: 0.12 + Math.random() * 0.2, s: Math.random() * 2 + 0.5, ph: Math.random() * 6 };
  drift.add(m);
  return m;
});

const glowTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.3, 'rgba(255,240,190,.8)');
  gr.addColorStop(1, 'rgba(255,220,150,0)');
  x.fillStyle = gr;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const FLY_N = 70;
const flyBase = new Float32Array(FLY_N * 3);
for (let i = 0; i < FLY_N; i++) {
  flyBase[i * 3] = (Math.random() - 0.5) * 7;
  flyBase[i * 3 + 1] = Math.random() * 4.5 - 1.6;
  flyBase[i * 3 + 2] = (Math.random() - 0.5) * 5;
}
const flyGeo = new THREE.BufferGeometry();
flyGeo.setAttribute('position', new THREE.BufferAttribute(flyBase.slice(), 3));
const flyMat = new THREE.PointsMaterial({ size: 0.14, map: glowTex, color: 0xffe39a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
const flies = new THREE.Points(flyGeo, flyMat);
scene.add(flies);

/* ---------- Theme ---------- */
function applyMode() {
  const night = state.mode === 'night';
  document.documentElement.dataset.mode = state.mode;
  $('mode').setAttribute('aria-pressed', String(night));
  $('mode-label').textContent = night ? 'Mode senja' : 'Mode malam';
  hemi.color.set(night ? 0x8a78b8 : 0xfff4f2);
  hemi.groundColor.set(night ? 0x1a1428 : 0xe9c9c9);
  hemi.intensity = night ? 1.1 : 1.3;
  sun.color.set(night ? 0xbfcaff : 0xffe6d6);
  sun.intensity = night ? 1.2 : 2.2;
  fill.color.set(night ? 0xb48cff : 0xffd0dc);
  glow.intensity = night ? 3.5 : 0;
  ground.material.opacity = night ? 0.2 : 0.08;
  applyLooks();
  drift.visible = !night;
  flies.visible = night;
}

/* ---------- UI ---------- */
const ICON = {
  rose: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="${c}"/><circle cx="20" cy="20" r="10" fill="${c}" style="filter:brightness(.82)"/><path d="M15 20a5 5 0 0 1 10 0a3 3 0 0 1-6 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/></svg>`,
  tulip: (c) => `<svg viewBox="0 0 40 40"><path d="M20 26v12" stroke="#6f9a5d" stroke-width="2.5"/><path d="M10 10l5 6 5-9 5 9 5-6v10a10 10 0 0 1-20 0z" fill="${c}"/></svg>`,
  daisy: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#e3cfd3" stroke-width=".8">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="20" cy="9" rx="3" ry="8" transform="rotate(${i * 30} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#f2c230"/></svg>`,
  lily: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#e3c3b0" stroke-width="1.2"><path d="M20 3l4 15-4 4-4-4z"/><path d="M37 20l-15 4-4-4 4-4z"/><path d="M20 37l-4-15 4-4 4 4z"/><path d="M3 20l15-4 4 4-4 4z"/></g><circle cx="20" cy="20" r="3" fill="#d9772b"/></svg>`,
  lavender: (c) => `<svg viewBox="0 0 40 40"><path d="M20 38V14" stroke="#6f9a5d" stroke-width="2"/><g fill="${c}">${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${i % 2 ? 23 : 17}" cy="${6 + i * 3.2}" rx="3.2" ry="2.4"/>`).join('')}</g></svg>`,
  baby: (c) => `<svg viewBox="0 0 40 40"><path d="M20 38V22M20 22l-8-8M20 22l8-9M20 22v-10" stroke="#6f9a5d" stroke-width="1.5"/><g fill="${c}" stroke="#d9a3ae" stroke-width=".8"><circle cx="12" cy="12" r="4"/><circle cx="28" cy="11" r="4"/><circle cx="20" cy="9" r="4"/><circle cx="8" cy="18" r="3"/><circle cx="32" cy="18" r="3"/></g></svg>`,
  sunflower: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}">${Array.from({ length: 14 }, (_, i) => `<ellipse cx="20" cy="8" rx="3.4" ry="7" transform="rotate(${i * 25.7} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="7" fill="#4a2f19"/></svg>`,
  peony: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="16" fill="${c}"/><g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"><path d="M9 20c3-7 19-7 22 0"/><path d="M12 25c4-6 12-6 16 0"/><path d="M15 17c3-4 7-4 10 0"/></g></svg>`,
  carnation: (c) => `<svg viewBox="0 0 40 40"><path d="M20 30v9" stroke="#6f9a5d" stroke-width="2.5"/><path d="M6 18l3-6 3 4 3-7 3 5 2-6 2 6 3-5 3 7 3-4 3 6-3 8a11 11 0 0 1-22 0z" fill="${c}"/></svg>`,
  hydrangea: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#fff" stroke-opacity=".6">${[[13,13],[22,10],[30,15],[10,22],[19,20],[28,24],[15,29],[24,30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5"/>`).join('')}</g></svg>`,
  orchid: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#d9a3c6" stroke-width=".8"><ellipse cx="20" cy="9" rx="5" ry="8"/><ellipse cx="9" cy="20" rx="8" ry="6"/><ellipse cx="31" cy="20" rx="8" ry="6"/><ellipse cx="13" cy="30" rx="5" ry="6" transform="rotate(30 13 30)"/><ellipse cx="27" cy="30" rx="5" ry="6" transform="rotate(-30 27 30)"/></g><path d="M16 22q4 8 8 0z" fill="#b3366b"/></svg>`,
  gerbera: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}">${Array.from({ length: 16 }, (_, i) => `<ellipse cx="20" cy="8" rx="2.4" ry="8" transform="rotate(${i * 22.5} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5.5" fill="#4a2f19"/></svg>`,
  cosmos: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#e3c3cf" stroke-width=".8">${Array.from({ length: 8 }, (_, i) => `<path d="M20 20l-5-13q5-3 10 0z" transform="rotate(${i * 45} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="4" fill="#f2c230"/></svg>`,
  ranunculus: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="${c}"/><g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"><circle cx="20" cy="20" r="12"/><circle cx="20" cy="20" r="8"/><circle cx="20" cy="20" r="4"/></g></svg>`,
  calla: (c) => `<svg viewBox="0 0 40 40"><path d="M20 26v12" stroke="#6f9a5d" stroke-width="2.5"/><path d="M12 6c10 0 18 6 16 14s-8 8-10 6S10 16 12 6z" fill="${c}" stroke="#d8c9a8"/><path d="M19 10l3 12" stroke="#f2c230" stroke-width="3"/></svg>`,
  krisan: (c) => `<svg viewBox="0 0 40 40"><g stroke="${c}" stroke-width="2.4">${Array.from({ length: 24 }, (_, i) => `<path d="M20 20L20 ${i % 2 ? 6 : 9}" transform="rotate(${i * 15} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="${c}"/></svg>`,
  sakura: (c) => `<svg viewBox="0 0 40 40"><path d="M6 36L30 8" stroke="#6b4a35" stroke-width="2"/><g fill="${c}" stroke="#e3a6b6" stroke-width=".6">${[[14, 26], [24, 14], [28, 26]].map(([x, y]) => Array.from({ length: 5 }, (_, i) => `<circle cx="${x}" cy="${y - 4}" r="3" transform="rotate(${i * 72} ${x} ${y})"/>`).join('')).join('')}</g></svg>`,
  freesia: (c) => `<svg viewBox="0 0 40 40"><path d="M8 36C10 20 18 12 32 10" stroke="#6f9a5d" stroke-width="2"/><g fill="${c}" stroke="#d8c48a" stroke-width=".8"><path d="M14 20l-6-4 2-5 7 4z"/><path d="M20 14l-4-6 4-3 4 6z"/><path d="M27 12l0-7 5 0-1 7z"/></g></svg>`,
  eucalyptus: (c) => `<svg viewBox="0 0 40 40"><path d="M20 38V4" stroke="#6f9a5d" stroke-width="1.5"/><g fill="${c}">${[8, 15, 22, 29].map((y, i) => `<circle cx="${i % 2 ? 26 : 14}" cy="${y}" r="5"/><circle cx="${i % 2 ? 14 : 26}" cy="${y + 3}" r="4.5"/>`).join('')}</g></svg>`,
  anemone: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#ddd0d8" stroke-width=".8">${Array.from({ length: 6 }, (_, i) => `<circle cx="20" cy="9" r="8" transform="rotate(${i * 60} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#1f1a24"/></svg>`,
  poppy: (c) => `<svg viewBox="0 0 40 40"><path d="M20 28v11" stroke="#6f9a5d" stroke-width="2.5"/><path d="M6 14c4-8 10-8 14-4 4-4 10-4 14 4-2 10-8 15-14 15S8 24 6 14z" fill="${c}"/><circle cx="20" cy="15" r="3.5" fill="#4a2f19"/></svg>`,
  camellia: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#fff" stroke-opacity=".5">${Array.from({ length: 6 }, (_, i) => `<circle cx="20" cy="9" r="8" transform="rotate(${i * 60} 20 20)"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<circle cx="20" cy="14" r="5" transform="rotate(${i * 60 + 30} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="3" fill="#f2c230"/></svg>`,
  dahlia: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#fff" stroke-opacity=".5" stroke-width=".6">${Array.from({ length: 16 }, (_, i) => `<path d="M20 20l-3-14h6z" transform="rotate(${i * 22.5} 20 20)"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<path d="M20 20l-2-8h4z" transform="rotate(${i * 36 + 10} 20 20)"/>`).join('')}</g></svg>`,
  magnolia: (c) => `<svg viewBox="0 0 40 40"><path d="M20 30v9" stroke="#6b4a35" stroke-width="2.5"/><g fill="${c}" stroke="#e0c9d4"><path d="M20 30C10 26 8 14 12 6c6 4 8 14 8 24z"/><path d="M20 30c10-4 12-16 8-24-6 4-8 14-8 24z"/><path d="M20 30c-4-8-4-18 0-26 4 8 4 18 0 26z"/></g></svg>`,
  lisianthus: (c) => `<svg viewBox="0 0 40 40"><path d="M20 30v9" stroke="#6f9a5d" stroke-width="2.5"/><path d="M8 10c3 3 6 2 8-1 2 3 6 3 8 0 2 3 5 3 8 1-1 12-6 20-12 20S9 22 8 10z" fill="${c}" stroke="#e0d0e8"/></svg>`,
  jasmine: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}" stroke="#d8d0b8" stroke-width=".8">${[[13, 14], [27, 13], [20, 27]].map(([x, y]) => Array.from({ length: 5 }, (_, i) => `<ellipse cx="${x}" cy="${y - 5}" rx="2.4" ry="5" transform="rotate(${i * 72} ${x} ${y})"/>`).join('')).join('')}</g></svg>`,
  forgetmenot: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}">${[[12, 12], [26, 10], [20, 22], [10, 28], [30, 26]].map(([x, y]) => Array.from({ length: 5 }, (_, i) => `<circle cx="${x}" cy="${y - 3}" r="2.6" transform="rotate(${i * 72} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="1.4" fill="#f2c230"/>`).join('')}</g></svg>`,
  fern: (c) => `<svg viewBox="0 0 40 40"><path d="M20 38V3" stroke="#4f7a3f" stroke-width="1.5"/><g fill="${c}">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${20 - (11 - i)}" cy="${34 - i * 4}" rx="${10 - i}" ry="1.8" transform="rotate(-20 20 ${34 - i * 4})"/><ellipse cx="${20 + (11 - i)}" cy="${34 - i * 4}" rx="${10 - i}" ry="1.8" transform="rotate(20 20 ${34 - i * 4})"/>`).join('')}</g></svg>`,
  cotton: (c) => `<svg viewBox="0 0 40 40"><path d="M20 30v9" stroke="#6b4a35" stroke-width="2.5"/><path d="M8 26l6-2 6 4 6-4 6 2-4 6H12z" fill="#6b4a35"/><g fill="${c}" stroke="#ddd" stroke-width=".8"><circle cx="14" cy="18" r="7"/><circle cx="26" cy="18" r="7"/><circle cx="20" cy="12" r="7"/></g></svg>`,
  leaf: (c) => `<svg viewBox="0 0 40 40"><path d="M8 32C12 18 22 10 34 8C30 20 22 30 8 32z" fill="${c}"/><path d="M8 32L30 12" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/></svg>`,
};

function renderPicker() {
  $('list').innerHTML = GROUPS.map(([title, keys]) => `<h3 class="group">${title}</h3>` + keys.map((k) => [k, TYPES[k]]).map(([k, t]) => `
    <div class="row" data-t="${k}">
      <span class="ico">${ICON[k](state.colors[k])}</span>
      <b>${t.name}</b>
      <div class="qty"><button type="button" class="minus" aria-label="Kurangi ${t.name}">−</button><output>${state.counts[k]}</output><button type="button" class="plus" aria-label="Tambah ${t.name}">+</button></div>
      <div class="dots">${t.colors.map((c) => `<button type="button" class="dot${c === state.colors[k] ? ' on' : ''}" style="--c:${c}" data-c="${c}" aria-label="Warna ${t.name} ${c}"></button>`).join('')}${custom(state.colors[k], t.colors, 'flower-' + k, 'Warna ' + t.name + ' sendiri')}</div>
    </div>`).join('')).join('');
}
function custom(cur, presets, id, label) {
  const on = !presets.includes(cur);
  return `<label class="pick${on ? ' on' : ''}" title="${label}" style="--c:${on ? cur : 'transparent'}"><input type="color" data-pick="${id}" value="${cur}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></label>`;
}
function renderSide() {
  $('wraps').innerHTML = WRAPS.map((w) => `<button type="button" class="dot${w.color === state.wrap ? ' on' : ''}" data-w="${w.color}" style="--c:${w.color}" aria-label="Pembungkus ${w.name}" title="${w.name}"></button>`).join('') + custom(state.wrap, WRAPS.map((w) => w.color), 'wrap', 'Warna pembungkus sendiri');
  $('ribbons').innerHTML = RIBBONS.map((c) => `<button type="button" class="dot${c === state.ribbon ? ' on' : ''}" data-r="${c}" style="--c:${c}" aria-label="Pita ${c}"></button>`).join('') + custom(state.ribbon, RIBBONS, 'ribbon', 'Warna pita sendiri');
}
document.addEventListener('input', (e) => {
  const id = e.target.dataset && e.target.dataset.pick;
  if (!id) return;
  const v = e.target.value;
  if (id === 'wrap') state.wrap = v;
  else if (id === 'ribbon') state.ribbon = v;
  else state.colors[id.slice(7)] = v;
  e.target.parentElement.style.setProperty('--c', v);
  applyLooks(); persist();
});
document.addEventListener('change', (e) => {
  const id = e.target.dataset && e.target.dataset.pick;
  if (!id) return;
  if (id.startsWith('flower-')) renderPicker(); else renderSide();
});
function applyLooks() {
  const night = state.mode === 'night';
  for (const k of Object.keys(TYPES)) { mats[k].color.set(state.colors[k]); mats[k].emissive.copy(mats[k].color).multiplyScalar(night ? (k === 'leaf' ? 0.25 : 0.12) : 0.03); }
  matStem.emissive.set(night ? 0x22381c : 0x000000);
  matPaper.color.set(state.wrap);
  const lum = matPaper.color.r * 0.3 + matPaper.color.g * 0.59 + matPaper.color.b * 0.11;
  matPaper.emissive.copy(matPaper.color).multiplyScalar(lum < 0.15 ? 0.05 : 0.22);
  matRibbon.color.set(state.ribbon);
  $('tag-to').textContent = 'Untuk ' + (state.to || '…');
  $('tag-msg').textContent = state.msg || '';
}

$('list').addEventListener('click', (e) => {
  const row = e.target.closest('.row');
  if (!row) return;
  const t = row.dataset.t;
  if (e.target.closest('.pick')) return;
  const dot = e.target.closest('.dot');
  if (dot) { state.colors[t] = dot.dataset.c; applyLooks(); renderPicker(); persist(); return; }
  if (e.target.closest('.plus')) state.counts[t] = Math.min(MAX_EACH, state.counts[t] + 1);
  else if (e.target.closest('.minus')) state.counts[t] = Math.max(0, state.counts[t] - 1);
  else return;
  row.querySelector('output').textContent = state.counts[t];
  layout(); persist();
});
$('wraps').addEventListener('click', (e) => {
  const b = e.target.closest('[data-w]');
  if (!b) return;
  state.wrap = b.dataset.w; applyLooks(); renderSide(); persist();
});
$('ribbons').addEventListener('click', (e) => {
  const b = e.target.closest('[data-r]');
  if (!b) return;
  state.ribbon = b.dataset.r; applyLooks(); renderSide(); persist();
});
$('to').value = state.to;
$('msg').value = state.msg;
$('to').addEventListener('input', (e) => { state.to = e.target.value; applyLooks(); persist(); });
$('msg').addEventListener('input', (e) => { state.msg = e.target.value; applyLooks(); persist(); });
$('mode').addEventListener('click', () => { state.mode = state.mode === 'night' ? 'day' : 'night'; applyMode(); persist(); });
$('shuffle').addEventListener('click', () => {
  state.seed = Math.floor(Math.random() * 1000);
  for (const k of Object.keys(TYPES)) {
    const t = TYPES[k];
    state.colors[k] = t.colors[Math.floor(Math.random() * t.colors.length)];
    const max = k === 'leaf' ? 6 : k === 'baby' ? 4 : 2;
    state.counts[k] = Math.floor(Math.random() * (max + 1));
  }
  if (Object.values(state.counts).reduce((a, b) => a + b, 0) < 4) state.counts.rose = 3;
  state.wrap = WRAPS[Math.floor(Math.random() * WRAPS.length)].color;
  state.ribbon = RIBBONS[Math.floor(Math.random() * RIBBONS.length)];
  applyLooks(); renderPicker(); renderSide(); layout(); persist();
});

/* ---------- Save as image ---------- */
function wrapText(ctx, text, maxW) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}
$('save').addEventListener('click', async () => {
  try { await document.fonts.load('italic 500 52px "Playfair Display"'); } catch (e) { /* ignore */ }
  renderer.render(scene, camera);
  const night = state.mode === 'night';
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(W / 2, H * 0.38, 50, W / 2, H * 0.45, H * 0.8);
  gr.addColorStop(0, night ? '#2c2142' : '#f8d9dc');
  gr.addColorStop(1, night ? '#14121f' : '#fdf1ef');
  x.fillStyle = gr;
  x.fillRect(0, 0, W, H);
  const s = Math.min(W / canvas.width, (H * (FEATURES.card ? 0.74 : 0.86)) / canvas.height);
  const dw = canvas.width * s, dh = canvas.height * s;
  x.drawImage(canvas, (W - dw) / 2, 30, dw, dh);
  x.textAlign = 'center';
  if (FEATURES.card) {
    x.fillStyle = night ? '#f6c1d8' : '#a8385a';
    x.font = '800 30px Nunito, sans-serif';
    x.fillText('Untuk ' + (state.to || ''), W / 2, H - 250);
    x.fillStyle = night ? '#efe7f3' : '#4a2530';
    x.font = 'italic 500 52px "Playfair Display", serif';
    wrapText(x, state.msg || '', W - 160).forEach((l, i) => x.fillText(l, W / 2, H - 180 + i * 62));
  } else {
    x.fillStyle = night ? '#f6c1d8' : '#a8385a';
    x.font = '700 44px "Playfair Display", serif';
    x.fillText('RangkaiKasih', W / 2, H - 90);
  }
  const url = c.toDataURL('image/png');
  $('shot-img').src = url;
  $('shot-dl').href = url;
  $('shot').showModal();
});
$('shot-close').addEventListener('click', () => $('shot').close());

/* ---------- Share link + QR (hidden unless FEATURES.share) ---------- */
function shareCode() {
  const c = {}, k = {};
  for (const t of Object.keys(TYPES)) if (state.counts[t]) { c[t] = state.counts[t]; k[t] = state.colors[t]; }
  const data = { c, k, w: state.wrap, r: state.ribbon, s: state.seed, m: state.mode === 'night' ? 'n' : 'd' };
  if (FEATURES.card) { data.t = state.to; data.g = state.msg; }
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function openShare(url, title, text) {
  $('share-title').textContent = title;
  $('share-text').textContent = text;
  $('share-url').value = url;
  try {
    const qr = window.qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    $('qr-img').src = qr.createDataURL(6, 2);
  } catch (e) { $('qr-img').removeAttribute('src'); }
  $('share-dlg').showModal();
}
$('share').addEventListener('click', () => {
  openShare(location.origin + location.pathname + '?b=' + shareCode(), 'Kirim buket ini', 'Pindai QR code atau kirim link ini. Buketnya akan terbuka persis seperti yang kamu susun.');
});
// Hadiah (halaman confess): buket ini dibawa ke halaman "Where my heart blooms" (confess/bunga/).
$('confess').addEventListener('click', () => {
  if (!Object.values(state.counts).some((n) => n > 0)) {
    $('empty').animate([{ transform: 'translateX(-50%) scale(1)' }, { transform: 'translateX(-50%) scale(1.08)' }, { transform: 'translateX(-50%) scale(1)' }], { duration: 500 });
    return;
  }
  const url = new URL('confess/bunga/?b=' + shareCode(), location.href).href;
  openShare(url, 'Hadiahmu siap 🎁', 'Kirim link ini ke orang spesialmu. Buket rakitanmu akan menunggunya di sana.');
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('share-url').value); $('copy').textContent = 'Tersalin!'; }
  catch (e) { $('share-url').select(); $('copy').textContent = 'Salin manual'; }
  setTimeout(() => { $('copy').textContent = 'Salin link'; }, 2000);
});
$('share-close').addEventListener('click', () => $('share-dlg').close());

/* ---------- Kuncup lalu mekar (?tutup=1), dipakai halaman confess/bunga ---------- */
// Bunga mulai kuncup dan baru mekar setelah halaman induk mengirim pesan 'rk-mekar'.
const HOLD = new URLSearchParams(location.search).has('tutup');
let bloomAt = Infinity;
addEventListener('message', (e) => {
  if (e.origin === location.origin && e.data === 'rk-mekar' && bloomAt === Infinity) bloomAt = clock.getElapsedTime();
});

/* ---------- Loop ---------- */
let lastT = 0;
function tick() {
  const t = clock.getElapsedTime();
  const dt = Math.min(0.05, t - lastT);
  lastT = t;
  for (const it of items.values()) {
    const age = t - it.born;
    let s = easeBack(clamp(age / 1.1));
    if (it.dying) {
      const d = clamp((t - it.dying) / 0.45);
      s *= 1 - d;
      if (d >= 1) { bq.remove(it.grp); items.delete(it.key); continue; }
    }
    it.L += (it.tL - it.L) * 0.08;
    it.grp.quaternion.slerp(it.tq, 0.08);
    const grow = Math.max(0.001, easeOut(clamp(age / 0.7)));
    it.stem.scale.set(1, it.L * grow, 1);
    it.head.position.y = it.L * grow;
    const oa = HOLD ? t - bloomAt - (it.phase % 1) * 0.8 : age - 0.25;
    const bud = HOLD ? 0.7 + 0.3 * easeOut(clamp(oa / 1.6)) : 1;
    it.head.scale.setScalar(TYPES[it.type].scale * Math.max(0.001, s) * bud);
    const open = ((HOLD ? 0.04 : 0.3) + (HOLD ? 0.96 : 0.7) * easeOut(clamp(oa / (HOLD ? 1.6 : 1.3)))) * (1 + 0.03 * Math.sin(t * 1.4 + it.phase));
    for (const p of it.petals) p.m.rotation.x = p.tilt * open;
  }
  sizeK += (sizeTarget - sizeK) * 0.06;
  wrapG.scale.set(sizeK, 0.7 + 0.3 * sizeK, sizeK);
  if (t < fitUntil && !dragging) {
    const want = baseDist * (0.86 + 0.14 * sizeK);
    camera.position.setLength(camera.position.length() + (want - camera.position.length()) * 0.06);
  }
  bq.rotation.z = Math.sin(t * 0.6) * 0.012;
  if (drift.visible) {
    for (const m of drifters) {
      const u = m.userData;
      m.position.y -= u.v * dt;
      m.position.x += Math.sin(t * u.s + u.ph) * 0.003;
      m.rotation.x += 0.01 * u.s;
      m.rotation.z += 0.007 * u.s;
      if (m.position.y < -2) m.position.y = 3;
    }
  }
  if (flies.visible) {
    const p = flyGeo.attributes.position;
    for (let i = 0; i < FLY_N; i++) {
      p.setXYZ(i, flyBase[i * 3] + Math.sin(t * 0.5 + i) * 0.25, flyBase[i * 3 + 1] + Math.sin(t * 0.7 + i * 1.7) * 0.2, flyBase[i * 3 + 2] + Math.cos(t * 0.4 + i) * 0.25);
    }
    p.needsUpdate = true;
    flyMat.opacity = 0.65 + 0.35 * Math.sin(t * 2.2);
  }
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

$('card-tag').hidden = !FEATURES.card;
$('card-box').hidden = !FEATURES.card;
$('share').hidden = !FEATURES.share;
renderPicker();
renderSide();
applyLooks();
applyMode();
layout();
$('loading').remove();
tick();
