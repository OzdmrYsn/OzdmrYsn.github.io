/* Karanlıkta duran MacBook: kaydırdıkça kapağı açılır, kamera dolaşır, ekranda ürünler değişir. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('film'), film = document.querySelector('.film'), title = document.getElementById('name');
const shots = [...document.querySelectorAll('.shot')];
const words = shots.map((s) => s.querySelector('.text') || s.querySelector('p'));
const gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
gl.setPixelRatio(Math.min(devicePixelRatio, 2));
gl.toneMapping = THREE.ACESFilmicToneMapping;
document.documentElement.classList.add('three');

const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
const pm = new THREE.PMREMGenerator(gl);
scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .16;
const rim = new THREE.DirectionalLight('#dfe6ff', 2.2); rim.position.set(-4, 3, -5); scene.add(rim);
const edge = new THREE.DirectionalLight('#ffffff', .7); edge.position.set(5, 2.5, 1); scene.add(edge);

/* ---- Gövde ---- */
const W = 3.2, D = 2.22, metal = new THREE.MeshStandardMaterial({ color: '#8d9096', metalness: 1, roughness: .36 });
const black = new THREE.MeshStandardMaterial({ color: '#060607', metalness: .1, roughness: .55 });
const mac = new THREE.Group(); scene.add(mac);
const add = (geo, mat, x, y, z, parent = mac) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
add(new RoundedBoxGeometry(W, .1, D, 6, .045), metal, 0, -.05, 0);
add(new RoundedBoxGeometry(2.76, .008, 1.06, 3, .004), black, 0, .001, -.33);
add(new RoundedBoxGeometry(1.16, .006, .72, 3, .003), new THREE.MeshStandardMaterial({ color: '#7c7f85', metalness: .9, roughness: .3 }), 0, .001, .66);
const rows = [[14, .1], [14, .165], [14, .165], [13, .165], [12, .165], [0, .165]], keys = [];
let kz = -.8;
rows.forEach(([n, h]) => {
  const span = 2.68, w = n ? Array(n).fill(span / n) : [.19, .19, .19, .24, 1.04, .24, .19, .4];
  let x = -span / 2; w.forEach((v) => { keys.push([x + v / 2, kz + h / 2, v - .022, h - .022]); x += v; }); kz += h;
});
const km = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, .08), new THREE.MeshStandardMaterial({ color: '#0c0c0e', roughness: .82 }), keys.length);
const M = new THREE.Matrix4(); keys.forEach(([x, z, w, d], i) => km.setMatrixAt(i, M.makeScale(w, .018, d).setPosition(x, .012, z)));
mac.add(km);

/* ---- Kapak ve ekran ---- */
const SW = 3.06, SH = SW * .625, LH = SH + .15, lid = new THREE.Group();
lid.position.set(0, .012, -D / 2 + .03); mac.add(lid);
add(new RoundedBoxGeometry(W, LH, .05, 6, .024), metal, 0, LH / 2, -.026, lid);
add(new RoundedBoxGeometry(W - .03, LH - .03, .006, 4, .003), black, 0, LH / 2, .001, lid);
RectAreaLightUniformsLib.init();
const glow = new THREE.RectAreaLight('#fff', 0, SW, SH); glow.position.set(0, LH / 2, .02); glow.rotation.y = Math.PI; lid.add(glow);

/* ---- Ekran görüntüleri: gerçek uygulama ekranları ve çizimler ---- */
const X = 1920, Y = 1200;
const pic = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
function screen(paint) {
  const c = document.createElement('canvas'); c.width = X; c.height = Y;
  const g = c.getContext('2d'); paint(g);
  g.fillStyle = '#000'; g.beginPath(); g.roundRect(X / 2 - 128, -20, 256, 58, 16); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = gl.capabilities.getMaxAnisotropy();
  return t;
}
const wall = (g, base, blobs) => {
  g.fillStyle = base; g.fillRect(0, 0, X, Y);
  blobs.forEach(([x, y, r, c]) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, X, Y); });
};
const box = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const type = (g, s, x, y, size, c, w = 600, a = 'left') => { g.font = `${w} ${size}px "Mona Sans", sans-serif`; g.textAlign = a; g.fillStyle = c; g.fillText(s, x, y); };

const art = [
  () => screen((g) => wall(g, '#e9ecf5', [[300, 1100, 1300, '#8fa4ff'], [1700, 1000, 1200, '#ffb08a'], [960, 100, 900, '#ffffff']])),
  async () => { const i = await pic('img/islo.webp?v=2'); return screen((g) => { wall(g, '#0a2a78', [[300, 1150, 1300, '#2f7bff'], [1750, 900, 1100, '#7a4dff'], [1000, 1250, 700, '#8fd0ff']]); if (i) g.drawImage(i, X / 2 - 720, 0, 1440, 1440 * i.height / i.width); }); },
  async () => { const i = await pic('img/ferah.webp'); return screen((g) => { wall(g, '#0b5f63', [[200, 200, 1200, '#5fe0c8'], [1700, 1200, 1200, '#0a8fa8']]); g.shadowColor = '#0009'; g.shadowBlur = 80; g.shadowOffsetY = 40; if (i) { box(g, 210, 105, 1500, 991, 22, '#222'); g.shadowColor = '#0000'; g.save(); g.beginPath(); g.roundRect(210, 105, 1500, 991, 22); g.clip(); g.drawImage(i, 210, 105, 1500, 991); g.restore(); } g.shadowColor = '#0000'; }); },
  async () => { const i = await pic('img/leadra.webp'); return screen((g) => { g.fillStyle = '#0b2e33'; g.fillRect(0, 0, X, Y); if (i) g.drawImage(i, 0, 40, X, Y - 40); g.fillStyle = '#000'; g.fillRect(0, 0, X, 40); }); },
  () => screen((g) => {
    wall(g, '#120a06', [[960, 1300, 1100, '#7a2c08']]);
    box(g, 250, 170, 440, 560, 28, '#ff7a2b'); g.fillStyle = '#ffd9a8'; g.beginPath(); g.arc(470, 400, 130, 0, 7); g.fill(); g.fillStyle = '#3a1204'; g.fillRect(250, 560, 440, 40); type(g, 'acme', 290, 690, 64, '#3a1204', 750);
    box(g, 740, 170, 440, 560, 28, '#3b1a4a'); g.fillStyle = '#ff9d5c'; g.beginPath(); g.arc(960, 560, 190, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(925, 350); g.lineTo(925, 450); g.lineTo(1010, 400); g.fill();
    box(g, 1230, 170, 440, 560, 28, '#f6efe8'); type(g, 'Yeni sezon,', 1270, 270, 46, '#1c120b'); type(g, 'aynı özen.', 1270, 328, 46, '#1c120b'); [420, 470, 520, 570].forEach((y, k) => box(g, 1270, y, k === 3 ? 200 : 350, 16, 8, '#d9cbbd'));
    box(g, 250, 840, 1420, 150, 40, '#2a1a12'); type(g, '@acme', 310, 932, 48, '#ff9d5c', 700); type(g, 'bahar koleksiyonu için 9 saniyelik video', 510, 932, 48, '#f6efe8', 450); g.fillStyle = '#ff7a2b'; g.beginPath(); g.arc(1585, 915, 46, 0, 7); g.fill();
    g.strokeStyle = '#120a06'; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(1585, 936); g.lineTo(1585, 895); g.moveTo(1566, 913); g.lineTo(1585, 894); g.lineTo(1604, 913); g.stroke();
  }),
  () => screen((g) => {
    wall(g, '#0c0a08', [[960, 1200, 1000, '#5a3406']]);
    type(g, 'Giriş kodunuz hazır', X / 2, 400, 72, '#fff3e2', 650, 'center');
    [...'K7M4R'].forEach((ch, i) => { box(g, 385 + i * 238, 500, 198, 250, 34, '#241a10'); type(g, ch, 484 + i * 238, 680, 150, '#ffb347', 650, 'center'); });
    box(g, 385, 830, 1150, 14, 7, '#2e2318'); box(g, 385, 830, 760, 14, 7, '#ffb347');
    type(g, 'Kod 13 saniye sonra gizlenecek', X / 2, 930, 42, '#b8a58c', 450, 'center');
  }),
];
const TINT = ['#dfe5ff', '#4f86ff', '#48d6c4', '#9fd0d0', '#ff8a45', '#ffa63d'];
const planes = art.map((_, i) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0, toneMapped: false }));
  m.position.set(0, LH / 2, .006 + i * .0006); lid.add(m); return m;
});
document.fonts.load('600 40px "Mona Sans"').catch(() => {}).then(() => art.forEach(async (f, i) => {
  const t = await f(); planes[i].material.map = t; planes[i].material.color.set('#fff'); planes[i].material.needsUpdate = true; dirty = true;
}));

/* ---- Zemin: yalnızca ekranın ışığını yakalar ---- */
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshPhysicalMaterial({ color: '#1b1b1d', roughness: 1, specularIntensity: 0, transparent: true, envMapIntensity: 0 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -.102; 
const fade = document.createElement('canvas'); fade.width = fade.height = 256;
{ const g = fade.getContext('2d'), q = g.createRadialGradient(128, 128, 6, 128, 128, 62); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }
floor.material.alphaMap = new THREE.CanvasTexture(fade); scene.add(floor);

/* ---- Kurgu: her bölüm için kamera [açı, yükseklik, uzaklık], bakılan yükseklik, kapak açısı ---- */
const CUT = [
  { a: 0, e: 11, r: 7.6, y: .12, lid: 30 },
  { a: -14, e: 9, r: 6.5, y: 1.05, lid: 108 },
  { a: 20, e: 12, r: 6.6, y: .92, lid: 110 },
  { a: -7, e: 7, r: 6.5, y: .98, lid: 106 },
  { a: 26, e: 18, r: 6.8, y: .8, lid: 112 },
  { a: -22, e: 5, r: 6.6, y: .9, lid: 104 },
];
const mix = (a, b, t) => a + (b - a) * t, clamp = (v) => Math.max(0, Math.min(1, v)), ease = (t) => t * t * (3 - 2 * t);
let vw = 1, vh = 1, small = false, dirty = true, live = true, pos = 0, mx = 0, my = 0, tx = 0, ty = 0, born = 0;
function size() {
  vw = canvas.clientWidth; vh = canvas.clientHeight; small = innerWidth <= 820;
  gl.setSize(vw, vh, false); cam.aspect = vw / vh; dirty = true;
}
new ResizeObserver(size).observe(canvas);
// Bölümün ortası ekranın ortasına geldiğinde o bölümün karesi tam oturur
function progress() {
  const mid = scrollY + vh / 2, c = shots.map((s, i) => film.offsetTop + s.offsetTop + (i ? s.offsetHeight / 2 : vh / 2));
  if (mid <= c[0]) return 0;
  for (let i = 1; i < c.length; i++) if (mid < c[i]) return i - 1 + ease(clamp(((mid - c[i - 1]) / (c[i] - c[i - 1]) - .18) / .64));
  return c.length - 1;
}
function frame(now) {
  requestAnimationFrame(frame);
  if (!live || !vw) return;
  born ||= now;
  const goal = progress(), intro = calm ? 1 : 1 - Math.pow(1 - clamp((now - born - 250) / 2200), 3);
  const k = calm ? 1 : .11;
  pos += (goal - pos) * k; mx += (tx - mx) * .06; my += (ty - my) * .06;
  if (!dirty && intro === 1 && Math.abs(goal - pos) < 1e-4 && Math.abs(tx - mx) + Math.abs(ty - my) < 1e-3) return;
  dirty = false;
  const i = Math.min(CUT.length - 2, Math.floor(pos)), t = pos - i, A = CUT[i], B = CUT[i + 1], v = (n) => mix(A[n], B[n], t);
  const side = clamp(pos), far = small ? Math.max(1, 1.05 / cam.aspect) : Math.max(1, 1.5 / cam.aspect) * mix(1, 1.08, side);
  const a = THREE.MathUtils.degToRad(v('a') + mx * 4), e = THREE.MathUtils.degToRad(v('e') + my * 2.5), r = v('r') * far, y = v('y');
  cam.position.set(Math.sin(a) * Math.cos(e) * r, y + Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r);
  cam.lookAt(0, y, -.35 * side);
  const sx = small ? 0 : -.185 * side, sy = small ? mix(-.12, .22, side) : mix(-.17, 0, side);
  cam.setViewOffset(vw, vh, sx * vw, sy * vh, vw, vh);
  const open = mix(2, v('lid'), intro);
  lid.rotation.x = THREE.MathUtils.degToRad(90 - open);
  planes.forEach((p, n) => { p.material.opacity = n === 0 ? intro : clamp((pos - n + .62) / .24); p.visible = p.material.opacity > 0; });
  glow.color.set(TINT[i]).lerp(new THREE.Color(TINT[i + 1]), clamp((t - .38) / .24)); glow.intensity = intro * mix(4.2, 3.4, side);
  const gone = clamp(pos * 2.2);
  title.style.opacity = String((1 - gone) * intro); title.style.transform = `translateY(${-gone * 8}vh) scale(${mix(.96, 1, intro)})`;
  words.forEach((w, n) => { const o = 1 - clamp((Math.abs(pos - n) - (n ? .22 : .1)) / .22); w.style.opacity = String(n ? o : o * intro); w.style.pointerEvents = o > .5 ? '' : 'none'; });
  gl.render(scene, cam);
}
addEventListener('pointermove', (e) => { if (!calm && e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } });
new IntersectionObserver((e) => { live = e[0].isIntersecting; dirty = true; }).observe(film);
requestAnimationFrame(frame);
