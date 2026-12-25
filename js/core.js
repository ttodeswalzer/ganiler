'use strict';
/* GANİLER — çekirdek: sabitler, matematik, renk, ayarlar, girdi */

const VW = 1280, VH = 720;          // mantıksal ekran
const FLOOR = 634;                  // dövüşçülerin ayak hizası
const STAGE_W = 1900;               // harita genişliği
const PPC = 1.82;                   // piksel / santimetre
const TAU = Math.PI * 2, D2R = Math.PI / 180;

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const irnd = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sgn = v => v < 0 ? -1 : 1;
const easeOut = t => 1 - (1 - t) * (1 - t);
const easeIn = t => t * t;
const easeIO = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const easeBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// Tohumlu rastgele: haritalar her açılışta aynı görünsün
function seeded(s) {
  return function () {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* ---------- renk ---------- */
function rgbOf(h) {
  h = h.slice(1);
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h.slice(0, 6), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function mix(a, b, t) {
  const p = rgbOf(a), q = rgbOf(b);
  let s = '#';
  for (let i = 0; i < 3; i++) s += Math.round(lerp(p[i], q[i], t)).toString(16).padStart(2, '0');
  return s;
}
const alpha = (h, a) => { const c = rgbOf(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
const _tones = {};
// b: ana renk, s: gölge, h: ışık, l: çizgi
function tone(c, far) {
  const k = c + (far ? 'f' : '');
  let t = _tones[k];
  if (!t) {
    const b = far ? mix(c, '#1a1030', .24) : c;
    t = _tones[k] = { b, s: mix(b, '#180a26', .36), h: mix(b, '#fff2d8', .26), l: mix(b, '#10060f', .68) };
  }
  return t;
}

/* ---------- çizim yardımcıları ---------- */
function rr(c, x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function poly(c, pts) {
  c.beginPath();
  c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
}
function fillPoly(c, col, pts) { c.fillStyle = col; poly(c, pts); c.fill(); }
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
function dot(c, col, x, y, r) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
function oval(c, x, y, rx, ry, a = 0) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); }
function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
// noktalardan geçen yumuşak kapalı/açık eğri
function smooth(c, pts, closed) {
  const n = pts.length;
  c.beginPath();
  if (closed) {
    const l = pts[n - 1], f = pts[0];
    c.moveTo((l[0] + f[0]) / 2, (l[1] + f[1]) / 2);
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
  } else {
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const ex = i === n - 2 ? q[0] : (p[0] + q[0]) / 2, ey = i === n - 2 ? q[1] : (p[1] + q[1]) / 2;
      c.quadraticCurveTo(p[0], p[1], ex, ey);
    }
  }
}
function vgrad(c, y0, y1, ...stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (stops.length - 1), s));
  return g;
}
function mkCanvas(w, h) {
  const k = document.createElement('canvas');
  k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h));
  return k;
}

/* ---------- ayarlar ---------- */
const DEFAULT_KEYS = [
  { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'],
    lp: ['KeyR'], hp: ['KeyT'], sp: ['KeyY'], lk: ['KeyF'], hk: ['KeyG'], su: ['KeyH'], bl: ['Space'], tg: ['KeyE'] },
  { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'],
    lp: ['Numpad4', 'KeyI'], hp: ['Numpad5', 'KeyO'], sp: ['Numpad6', 'KeyP'],
    lk: ['Numpad1', 'KeyK'], hk: ['Numpad2', 'KeyL'], su: ['Numpad3', 'Semicolon'], bl: ['Numpad0', 'KeyJ'], tg: ['Numpad7', 'KeyU'] },
];
const cloneKeys = k => k.map(o => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, v.slice()])));
const Settings = { diff: 1, rounds: 2, time: 99, music: 6, sfx: 8, voice: 1, shake: 1, ritim: 1, hi: 50000, hikaye: 0, keys: cloneKeys(DEFAULT_KEYS) };
const Store = {
  key: 'ganiler.ayar.v1',
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(this.key) || 'null');
      if (d) for (const k in Settings) if (d[k] !== undefined) Settings[k] = d[k];
      // eski kayıtlarda olmayan tuşları (blok) ekle, dolu tuşların üstüne yazma
      const used = new Set(Settings.keys.flatMap(o => Object.values(o).flat()));
      Settings.keys.forEach((o, i) => { for (const a in DEFAULT_KEYS[i]) if (!o[a]) { const q = DEFAULT_KEYS[i][a].filter(k => !used.has(k)); o[a] = q.length ? q : ['KeyE', 'KeyQ', 'KeyC', 'KeyV', 'KeyB', 'KeyN'].filter(k => !used.has(k)).slice(0, 1); o[a].forEach(k => used.add(k)); } });
    } catch (e) { /* tarayıcı saklamaya izin vermiyor: varsayılanlarla devam */ }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) Settings.shake = 0;
  },
  save() { try { localStorage.setItem(this.key, JSON.stringify(Settings)); } catch (e) { /* önemsiz */ } },
};

/* ---------- girdi ---------- */
const B_UP = 1, B_DN = 2, B_LT = 4, B_RT = 8, B_LP = 16, B_HP = 32, B_LK = 64, B_HK = 128, B_SP = 256, B_SU = 512, B_ST = 1024, B_BL = 2048, B_TG = 4096;   // B_TG: takım maçında dövüşçü değiştir
const ACT = { up: B_UP, down: B_DN, left: B_LT, right: B_RT, lp: B_LP, hp: B_HP, lk: B_LK, hk: B_HK, sp: B_SP, su: B_SU, bl: B_BL, tg: B_TG };
const ACT_LIST = ['up', 'down', 'left', 'right', 'lp', 'hp', 'sp', 'lk', 'hk', 'su', 'bl', 'tg'];
const ACT_NAME = { up: 'ZIPLA', down: 'EĞİL', left: 'SOL', right: 'SAĞ', lp: 'HAFİF YUMRUK', hp: 'SERT YUMRUK', sp: 'ÖZEL GÜÇ', lk: 'HAFİF TEKME', hk: 'SERT TEKME', su: 'SÜPER', bl: 'BLOK', tg: 'DEĞİŞTİR' };

const Input = {
  held: new Set(), tapped: new Set(), touch: 0, touchTap: 0,
  bits: [0, 0], prev: [0, 0], press: [0, 0], raw: [0, 0], yon: [0, 0], yonB: [0, 0],   // yon: yeni basılanlar, ama 2. oyuncunun tuşları 1. oyuncuya karışmaz (ritim.js)
  menu: { up: 0, down: 0, left: 0, right: 0, ok: 0, back: 0, start: 0 },
  rep: {}, codes: new Set(), lastCode: null, anyKey: 0, capture: null, solo: true, padCount: 0,
  mouse: { x: -1, y: -1, click: false, moved: false },

  init(canvas) {
    const block = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab', 'Enter', 'Backspace', 'Quote', 'Slash']);
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (block.has(e.code) || e.code.startsWith('Numpad') || e.code.startsWith('Key')) e.preventDefault();
      if (e.repeat) return;
      this.held.add(e.code); this.tapped.add(e.code); this.lastCode = e.code; this.anyKey = 1;
      Audio2.unlock();
    });
    addEventListener('keyup', e => this.held.delete(e.code));
    addEventListener('blur', () => { this.held.clear(); this.touch = 0; });
    const pos = e => {
      const r = canvas.getBoundingClientRect();
      this.mouse.x = (e.clientX - r.left) / r.width * VW;
      this.mouse.y = (e.clientY - r.top) / r.height * VH;
    };
    canvas.addEventListener('pointermove', e => { pos(e); this.mouse.moved = true; });
    canvas.addEventListener('pointerdown', e => { pos(e); this.mouse.click = true; this.mouse.moved = true; Audio2.unlock(); window.focus(); });
  },

  pads() {
    let g = [];
    try { g = [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter(p => p && p.connected); } catch (e) { /* izin yok */ }
    this.padCount = g.length;
    return g.map(p => {
      const b = i => p.buttons[i] && p.buttons[i].pressed;
      let v = 0;
      if (b(12) || p.axes[1] < -.5) v |= B_UP;
      if (b(13) || p.axes[1] > .5) v |= B_DN;
      if (b(14) || p.axes[0] < -.5) v |= B_LT;
      if (b(15) || p.axes[0] > .5) v |= B_RT;
      if (b(2)) v |= B_LP; if (b(3)) v |= B_HP; if (b(0)) v |= B_LK; if (b(1)) v |= B_HK;
      if (b(5)) v |= B_SP; if (b(7)) v |= B_SU; if (b(4) || b(6)) v |= B_BL;
      if (b(9)) v |= B_ST; if (b(8)) v |= B_TG;
      return v;
    });
  },

  poll() {
    const on = c => this.held.has(c) || this.tapped.has(c);
    const kb = [0, 1].map(i => {
      let v = 0;
      for (const a in ACT) if (Settings.keys[i][a].some(on)) v |= ACT[a];
      return v;
    });
    const pad = this.pads(); this.padBits = pad.reduce((a, v) => a | v, 0);
    const t = this.touch | this.touchTap;
    this.touchTap = 0;
    this.prev[0] = this.bits[0]; this.prev[1] = this.bits[1];
    if (this.solo) {
      this.bits[0] = kb[0] | kb[1] | (pad[0] || 0) | (pad[1] || 0) | t;
      this.bits[1] = 0;
    } else {
      // iki oyuncu: tek kol varsa 2. oyuncuya, iki kol varsa sırayla
      this.bits[0] = kb[0] | t | (pad.length > 1 ? pad[0] : 0);
      this.bits[1] = kb[1] | (pad.length > 1 ? pad[1] : pad[0] || 0);
    }
    for (let i = 0; i < 2; i++) this.press[i] = this.bits[i] & ~this.prev[i];
    // tek oyunculuda menü ve dövüş iki tuş takımını da kabul eder; ritim ve fatality yalnızca 1. oyuncununkini (WASD, kol, çubuk)
    const kendi = this.solo ? [kb[0] | (pad[0] || 0) | (pad[1] || 0) | t, 0] : this.bits;
    for (let i = 0; i < 2; i++) { this.yon[i] = kendi[i] & ~this.yonB[i]; this.yonB[i] = kendi[i]; }

    // menü girdisi (basılı tutunca tekrar eder)
    const all = kb[0] | kb[1] | (pad[0] || 0) | (pad[1] || 0) | t;
    const m = this.menu, hold = {
      up: all & B_UP, down: all & B_DN, left: all & B_LT, right: all & B_RT,
      ok: (all & (B_LP | B_HP | B_LK | B_SP | B_ST)) || on('Enter') || on('Space') || on('NumpadEnter'),
      back: pad.some(v => v & B_HK) || on('Escape') || on('Backspace'),
      start: (all & B_ST) || on('Enter') || on('Escape'),
    };
    for (const k in hold) {
      const n = hold[k] ? (this.rep[k] || 0) + 1 : 0;
      this.rep[k] = n;
      const dir = k === 'up' || k === 'down' || k === 'left' || k === 'right';
      m[k] = n === 1 || (dir && n > 22 && n % 6 === 0) ? 1 : 0;
    }
    this.any = this.anyKey || this.mouse.click || (all && !(this.prevAll));
    this.prevAll = all;
    this.anyKey = 0;
    this.codes = new Set(this.tapped);
    this.tapped.clear();
  },
  endTick() { this.mouse.click = false; this.mouse.moved = false; },
};

// Tuş adını ekranda göstermek için (Türkçe Q klavyeye göre)
const KEY_LABEL = {
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Semicolon: 'Ş', Quote: 'İ', BracketLeft: 'Ğ', BracketRight: 'Ü',
  Comma: 'Ö', Period: 'Ç', Slash: '.', KeyI: 'I', Space: 'BOŞLUK', Enter: 'ENTER', ShiftLeft: 'SHIFT', ShiftRight: 'SAĞ SHIFT',
  ControlLeft: 'CTRL', ControlRight: 'SAĞ CTRL', AltLeft: 'ALT', AltRight: 'ALT GR', Backquote: '"', Minus: '*', Equal: '-', Backslash: ',', IntlBackslash: '<',
};
function keyLabel(c) {
  if (!c) return '—';
  if (KEY_LABEL[c]) return KEY_LABEL[c];
  if (c.startsWith('Key')) return c.slice(3);
  if (c.startsWith('Digit')) return c.slice(5);
  if (c.startsWith('Numpad')) return 'NUM ' + c.slice(6).toUpperCase();
  return c.toUpperCase();
}
