/* Dönen disk panosu: her hücre bir disktir, durumu değişince kendi ekseninde döner. */
const $ = (s) => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#0f4334', '#e6f1da', '#ffc53d', '#50e2a8'];

class Board {
  constructor(canvas, fit) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.fit = fit;
    this.tick = this.tick.bind(this);
    new ResizeObserver(() => this.size()).observe(canvas);
  }
  size() {
    const w = this.c.clientWidth, h = this.c.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.c.width = w * dpr; this.c.height = h * dpr; this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [fc, fr] = this.fit;
    this.s = Math.min(w / fc, h / fr);
    this.cols = Math.ceil(w / this.s); this.rows = Math.ceil(h / this.s);
    // Tasarım alanı tam ortalansın diye çift/tek eşitliği korunur
    if ((this.cols - fc) % 2) this.cols++;
    if ((this.rows - fr) % 2) this.rows++;
    this.ox = (w - this.cols * this.s) / 2; this.oy = (h - this.rows * this.s) / 2;
    this.dx = (this.cols - fc) / 2; this.dy = (this.rows - fr) / 2;
    const n = this.cols * this.rows;
    this.now = new Uint8Array(n); this.to = new Uint8Array(n); this.p = new Float32Array(n).fill(1); this.at = new Float64Array(n);
    this.w = w; this.h = h; this.redraw = true;
    if (this.onsize) this.onsize();
    this.run();
  }
  // fn(x, y) tasarım alanı koordinatında renk döndürür; delay(x, y) dalgayı belirler
  show(fn, delay) {
    if (!this.cols) return;
    const t = performance.now();
    for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) {
      this.set(y * this.cols + x, fn(x - this.dx, y - this.dy) || 0, calm || !delay ? t : t + delay(x, y));
    }
    this.run();
  }
  set(i, v, at) {
    if (this.to[i] === v) return;
    if (this.p[i] < 1 && performance.now() > this.at[i] && this.p[i] > .5) this.now[i] = this.to[i];
    this.to[i] = v; this.at[i] = at; this.p[i] = calm ? 1 : 0;
    if (calm) { this.now[i] = v; this.redraw = true; }
  }
  run() { if (!this.raf) { this.raf = requestAnimationFrame(this.tick); } }
  tick(t) {
    const { g, s, cols, rows } = this; let busy = false;
    if (this.redraw) g.clearRect(0, 0, this.w, this.h);
    for (let i = 0; i < cols * rows; i++) {
      const moving = this.p[i] < 1;
      if (moving && t < this.at[i]) { busy = true; if (!this.redraw) continue; }
      else if (moving) { this.p[i] = Math.min(1, (t - this.at[i]) / 280); busy = true; if (this.p[i] === 1) this.now[i] = this.to[i]; }
      else if (!this.redraw) continue;
      const x = this.ox + (i % cols) * s, y = this.oy + Math.floor(i / cols) * s, p = this.p[i];
      if (!this.redraw) g.clearRect(x, y, s, s);
      g.fillStyle = COLORS[p > .5 ? this.to[i] : this.now[i]];
      g.beginPath();
      g.ellipse(x + s / 2, y + s / 2, Math.max(.3, s * .42 * Math.abs(Math.cos(Math.PI * p))), s * .42, Math.PI / 4, 0, 7);
      g.fill();
    }
    this.redraw = false;
    this.raf = busy ? requestAnimationFrame(this.tick) : 0;
  }
}

/* 5×7 harfler; İ ve Ö'nün noktaları iki satır yukarıda */
const F = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  D: '11110 10001 10001 10001 10001 10001 11110', E: '11111 10000 10000 11110 10000 10000 11111',
  F: '11111 10000 10000 11110 10000 10000 10000', G: '01111 10000 10000 10011 10001 10001 01111',
  H: '10001 10001 10001 11111 10001 10001 10001', I: '111 010 010 010 010 010 111',
  K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 11001 10101 10101 10011 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', R: '11110 10001 10001 11110 10100 10010 10001',
  S: '01111 10000 10000 01110 00001 00001 11110', U: '10001 10001 10001 10001 10001 10001 01110',
  Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  '.': '0 0 0 0 0 0 1',
};
const BASE = { 'İ': ['I', [1]], 'Ö': ['O', [1, 3]] };
function words(lines, W, H) {
  const on = new Map(), high = lines.length * 9 + (lines.length - 1);
  lines.forEach((line, l) => {
    const gl = [...line].map((ch) => { const b = BASE[ch] || [ch, []]; return { r: F[b[0]].split(' '), m: b[1], dot: ch === '.' }; });
    let x = Math.floor((W - gl.reduce((n, q) => n + q.r[0].length + 1, -1)) / 2);
    const y = Math.floor((H - high) / 2) + l * 10 + (lines.length > 1 ? 2 : 1);
    gl.forEach((q) => {
      q.r.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') on.set(`${x + i},${y + j}`, q.dot ? 2 : 1); }));
      q.m.forEach((i) => on.set(`${x + i},${y - 2}`, 2));
      x += q.r[0].length + 1;
    });
  });
  return (x, y) => on.get(`${x},${y}`) || 0;
}

/* Giriş panosu */
const W = 43, H = 21, NAME = ['YASİN', 'ÖZDEMİR'];
const wall = new Board($('#wall'), [W, H]);
let picture = words(NAME, W, H), back = 0;
const sweep = (x, y) => x * 14 + y * 9;
wall.onsize = () => wall.show(picture, sweep);
const say = (lines) => { picture = words(lines, W, H); wall.show(picture, sweep); };
document.querySelectorAll('.names a').forEach((a) => {
  const on = () => { clearTimeout(back); say([a.dataset.word]); };
  const off = () => { clearTimeout(back); back = setTimeout(() => say(NAME), 350); };
  a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(); });
  a.addEventListener('pointerleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off);
});
// İşaretçinin geçtiği diskler çevrilir, sonra yazıya döner
const stir = (e) => {
  if (calm || !wall.cols) return;
  const r = wall.c.getBoundingClientRect(), cx = (e.clientX - r.left - wall.ox) / wall.s, cy = (e.clientY - r.top - wall.oy) / wall.s;
  for (let y = Math.floor(cy) - 2; y <= cy + 2; y++) for (let x = Math.floor(cx) - 2; x <= cx + 2; x++) {
    if (x < 0 || y < 0 || x >= wall.cols || y >= wall.rows || Math.hypot(x + .5 - cx, y + .5 - cy) > 1.7) continue;
    const i = y * wall.cols + x;
    wall.set(i, picture(x - wall.dx, y - wall.dy) ? 2 : 3, performance.now());
    clearTimeout(wall['t' + i]);
    wall['t' + i] = setTimeout(() => { if (i < wall.to.length) { wall.set(i, picture(x - wall.dx, y - wall.dy), performance.now()); wall.run(); } }, 650);
  }
  wall.run();
};
wall.c.addEventListener('pointermove', stir); wall.c.addEventListener('pointerdown', stir);

/* Ürün sahneleri, 24×24 */
const ring = (x, y) => Math.hypot(x - 11.5, y - 11.5);
const SCENES = {
  islo(x, y, t) {
    if (y === 5) return 1;
    if (y < 5 || y > 14 || x < 3 || x > 20 || (y === 14 && (x < 5 || x > 18)) || (y === 13 && (x < 4 || x > 19))) return 0;
    if (x >= 5 && x <= 8 && y >= 8 && y <= 11) return 2;
    const k = (x - 11) / 2;
    if (x >= 11 && x <= 17 && k % 1 === 0) return Math.abs(y - 9.5) < 1 + 2 * Math.abs(Math.sin(t * .55 + k * 1.7)) ? 3 : 1;
    return 1;
  },
  ferah(x, y, t) {
    const r = ring(x, y);
    if (r > 11 || r < 7) return 0;
    const a = (Math.atan2(x - 11.5, 11.5 - y) / (2 * Math.PI) + 1) % 1, k = t % 40, end = .92 - Math.max(0, Math.min(12, k - 12)) * .025;
    return a < end ? (a > .62 ? 2 : 1) : 0;
  },
  leadra(x, y, t) {
    const c = Math.floor((x - 1) / 6), i = (x - 1) % 6, at = Math.floor(t / 5) % 4;
    if (x < 1 || x > 23 || i > 4) return 0;
    const top = 18 - c * 4;
    if (y >= top && y < 22) return 1;
    return c === at && y >= top - 4 && y < top - 1 ? 2 : 0;
  },
  bellek(x, y, t) {
    const r = ring(x, y);
    if (r > 9 && r < 11 && !(x > 14 && y > 14 && x - y < 5)) return 1;
    if (r > 2.8 && r < 5) return t % 10 < 5 ? 2 : 1;
    if ((x === 16 || x === 17) && y > 7 && y < 16) return 1;
    return (y === 15 || y === 16) && x > 16 && x < 21 ? 1 : 0;
  },
  guard(x, y, t) {
    const h = y < 12 ? 9 : 9 - (y - 12) * .9;
    if (y < 2 || y > 21 || Math.abs(x - 11.5) > h) return 0;
    const n = Math.min(14, t % 26);
    const d = x >= 7 && x <= 9 ? x + 4 : x >= 10 && x <= 16 ? 22 - x : -9;
    return (y === d || y === d - 1) && x - 7 < n ? 0 : 1;
  },
};
const stage = new Board($('#stage'), [28, 28]);
let scene = 'islo', beat = 0, seen = false, hold = 0;
const act = (delay) => stage.show((x, y) => SCENES[scene](x - 2, y - 2, calm ? 14 : beat), delay);
stage.onsize = () => act();
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting && e.target.dataset.scene !== scene) { scene = e.target.dataset.scene; beat = 0; hold = performance.now() + 900; act((x, y) => (x + y) * 11); }
}), { rootMargin: '-55% 0px -44% 0px' });
document.querySelectorAll('article').forEach((a) => io.observe(a));
new IntersectionObserver((es) => { seen = es[0].isIntersecting; }).observe(stage.c);
if (!calm) setInterval(() => { if (seen && !document.hidden && performance.now() > hold) { beat++; act(); } }, 170);

/* Fotoğraf: parlaklık disk boyutuna çevrilir; dokununca gerçeği görünür */
const btn = $('#photo'), face = $('#face'), pic = btn.querySelector('img');
function halftone() {
  const w = face.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2), n = w < 500 ? 58 : 76;
  if (!w || !pic.naturalWidth) return;
  const s = document.createElement('canvas'); s.width = s.height = n;
  const q = s.getContext('2d', { willReadFrequently: true }), N = pic.naturalWidth;
  q.drawImage(pic, N * .24, N * .13, N / 2, N / 2, 0, 0, n, n);
  const d = q.getImageData(0, 0, n, n).data, g = face.getContext('2d'), k = w * dpr / n;
  face.width = face.height = w * dpr;
  g.fillStyle = '#062a20'; g.fillRect(0, 0, face.width, face.height);
  for (let i = 0; i < n * n; i++) {
    const [r, G, b] = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], L = (.3 * r + .59 * G + .11 * b) / 255;
    const leaf = G > r + 6 && G > b + 14;
    g.fillStyle = leaf ? '#1d6a50' : '#e6f1da';
    g.beginPath(); g.arc((i % n + .5) * k, (Math.floor(i / n) + .5) * k, k * .5 * Math.min(1, Math.pow(L, leaf ? .9 : .8) * 1.1), 0, 7); g.fill();
  }
}
if (pic.complete) halftone(); else pic.addEventListener('load', halftone);
new ResizeObserver(halftone).observe(btn);

/* Dil */
const tr = new Map(); let en = false;
const swap = (on) => {
  en = on; document.documentElement.lang = on ? 'en' : 'tr';
  document.querySelectorAll('[data-en]').forEach((e) => { if (!tr.has(e)) tr.set(e, e.textContent); e.textContent = on ? e.dataset.en : tr.get(e); });
  document.querySelectorAll('[data-en-alt]').forEach((e) => { e.dataset.tr ??= e.alt; e.alt = on ? e.dataset.enAlt : e.dataset.tr; });
  $('#lang').textContent = on ? 'Türkçe' : 'English'; $('#lang').lang = on ? 'tr' : 'en';
  label();
};
function label() { const p = btn.getAttribute('aria-pressed') === 'true'; btn.setAttribute('aria-label', en ? (p ? 'Hide the photo' : 'Show the photo') : (p ? 'Fotoğrafı gizle' : 'Fotoğrafı göster')); }
btn.addEventListener('click', () => { btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true')); label(); });
$('#lang').addEventListener('click', () => { swap(!en); try { localStorage.setItem('yo-lang', en ? 'en' : 'tr'); } catch {} });
let saved; try { saved = localStorage.getItem('yo-lang'); } catch {}
if ((saved || navigator.language || 'tr').slice(0, 2) !== 'tr') swap(true);
