'use strict';
/* GANİLER — arayüz parçaları: portre, logo, menü listesi, dövüş göstergeleri */

const ACC = { mete: '#25b4ea', omar: '#ff8f1f', anil: '#b3264c', bora: '#8d55e0', ilker: '#3d6cf0', ugur: '#93a1b8', sezer: '#2fae52', bigo: '#c81e34', remi: '#c89a5a', deniz: '#e0465a', can: '#4a6aa8', kasket: '#d87a2a', neydi: '#5a8a9a' };
const ACC2 = { mete: '#0c3f7a', omar: '#0d7d7a', anil: '#2a78b8', bora: '#2a1a4a', ilker: '#5a2a12', ugur: '#3a4458', sezer: '#0c4a2a', bigo: '#7a4a08', remi: '#16203c', deniz: '#1c5a48', can: '#141a30', kasket: '#26304a', neydi: '#4a1420' };
const IDS = CHARS.map(c => c.id);
const HOME = { mete: 'yenidogan', omar: 'kadikoy', anil: 'havacilar', bora: 'kule', ilker: 'modsan', ugur: 'havacilar', sezer: 'camsan', bigo: 'camsan', remi: 'grange', deniz: 'ankara', can: 'batum', kasket: 'uskudar', neydi: 'modsan' };
const MAPS = ['kadikoy', 'grange', 'modsan', 'camsan', 'uskudar', 'yenidogan', 'havacilar', 'kule', 'ankara', 'batum'];
const fmt = n => String(Math.min(9999999, n | 0)).padStart(6, '0');
const inR = (m, r) => m.x >= r[0] && m.x <= r[0] + r[2] && m.y >= r[1] && m.y <= r[1] + r[3];

/* ---------- portreler ---------- */
const _por = {}, PRS = 1.5;
// kafa ortalı portre: sc = büyütme, o = {ex, dir, bruised, cx, cy, pose}
function portrait(id, pal, w, h, sc, o = {}) {
  const key = [id, pal, w, h, sc, o.ex, o.dir, o.bruised ? 1 : 0, o.cx, o.cy, o.sil].join();
  if (_por[key]) return _por[key];
  const k = mkCanvas(w * PRS, h * PRS), c = k.getContext('2d'); c.scale(PRS, PRS);
  const a = new Actor(CH[id], pal); a.U *= sc; a.dir = o.dir || 1; a.bruised = o.bruised; a.x = a.y = 0;
  a.pose(mkPose(CH[id].idle, { ex: o.ex || 'fight', px: 0, lean: 3, py: 41, ...(o.pose || {}) }), 1); a.resolve();
  const hb = a.world(a.headPt([4, 0])); a.x = w * (o.cx || .5) - hb[0]; a.y = h * (o.cy || .46) - hb[1]; a.hair(true); for (let q = 0; q < 50; q++) a.hair(); a.blink = 99; a.draw(c);
  if (o.sil) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = o.sil; c.fillRect(0, 0, k.width, k.height); }
  k.w = w; k.h = h; return _por[key] = k;
}
const put = (c, k, x, y, w = k.w, h = k.h) => c.drawImage(k, x, y, w, h);

// Menülerde canlı duran karakter
class Show {
  constructor(id, pal = 0, dir = 1, sc = 1.7) {
    this.id = id; const W = this.W = { f: [], proj: [], notes: [], t: 0, headless: false, phase: 'menu', cam: { x: 0, z: 1 }, shake() {}, note() {}, fire() {}, superFlash() {}, onKO() {} };
    const a = this.a = new Fighter(CH[id], pal, 0, W); W.f = [a, a]; this.sc = a.zoom = sc; a.reset(0, dir); a.floorY = undefined; this.t = 0; this.win = 0; for (let i = 0; i < 30; i++) this.tick();
  }
  pose(p) { this.fix = p; }
  tick() {
    const a = this.a; a.t++; this.t++; if (--a.blink < -5) a.blink = irnd(70, 240);
    if (this.win) WIN[this.id](a, this.win++); else if (this.fix) a.use(this.fix, .3); else a.breathe();
    a.h = 0; approachPose(a.p, a.tp, a.tk); a.resolve(); a.hair();
  }
  draw(c, x, y, sh = 1) { c.save(); c.translate(x, y); c.scale(this.sc, this.sc); if (sh) { c.fillStyle = 'rgba(4,2,16,.45)'; oval(c, 0, 4, this.a.half * 2.2, 13); c.fill(); } c.translate(0, -FLOOR); this.a.drawBody(c); c.restore(); }
}

/* ---------- yazı stilleri ---------- */
const big = (c, s, x, y, z, o = {}) => txt(c, s, x, y, z, { it: 1, fill: GOLD, st: '#2a0a10', sw: z * .13, st2: '#fff', sw2: z * .24, drop: z * .07, dropCol: 'rgba(0,0,0,.6)', ...o });
const lab = (c, s, x, y, z, col = '#fff', o = {}) => txt(c, s, x, y, z, { w: 700, fill: col, st: '#0a0618', sw: z * .22, ...o });
function wrap(c, s, w, z, wt = 700) { c.font = `${wt} ${z}px ${FONT}`; const o = []; let l = ''; for (const k of s.split(' ')) { const n = l ? l + ' ' + k : k; if (c.measureText(n).width > w && l) { o.push(l); l = k; } else l = n; } if (l) o.push(l); return o; }

/* ---------- logo ---------- */
let _logo = null;
function logo() {
  if (_logo) return _logo;
  const W = 900, H = 330, k = mkCanvas(W * PRS, H * PRS), c = k.getContext('2d'); c.scale(PRS, PRS); c.lineJoin = 'round';
  // fırça darbesi
  c.save(); c.translate(450, 196); c.rotate(-.045); c.beginPath(); c.moveTo(-430, 34); c.bezierCurveTo(-300, -40, -120, -66, 60, -62); c.bezierCurveTo(220, -72, 360, -92, 434, -74); c.lineTo(404, -44); c.lineTo(436, -30); c.lineTo(392, -8); c.lineTo(424, 14); c.bezierCurveTo(300, 60, 80, 82, -120, 84); c.bezierCurveTo(-260, 92, -380, 84, -436, 66); c.lineTo(-396, 56); c.closePath(); c.fillStyle = '#0a0a24'; c.strokeStyle = '#0a0a24'; c.lineWidth = 16; c.stroke(); c.fillStyle = vgrad(c, -90, 90, '#ff3a2a', '#c8102a', '#6a0a2a'); c.fill();
  c.strokeStyle = 'rgba(255,170,120,.5)'; c.lineWidth = 5; for (const y of [-34, 8, 42]) { c.beginPath(); c.moveTo(-380, y + 40); c.quadraticCurveTo(-60, y - 10, 390, y - 34); c.stroke(); } c.restore();
  // harfler: kenarlara doğru büyür
  const L = [...'GANİLER'], S = [1.2, 1.06, .97, .93, .97, 1.06, 1.2]; c.font = `italic 900 160px ${FONT}`; const ws = L.map((l, i) => c.measureText(l).width * S[i] + 3), tot = ws.reduce((a, b) => a + b, 0), at = []; let x = 450 - tot / 2; L.forEach((l, i) => { at.push(x + ws[i] / 2); x += ws[i]; });
  const each = fn => L.forEach((l, i) => { c.save(); c.translate(at[i], 196); c.scale(S[i], S[i] * 1.12); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `italic 900 160px ${FONT}`; fn(l, i); c.restore(); });
  for (let d = 15; d > 0; d--) each(l => { c.fillStyle = c.strokeStyle = d > 12 ? '#05051a' : mix('#0d1f7a', '#2a50e0', 1 - d / 13); c.lineWidth = 25; c.strokeText(l, d * .5, d); });
  each(l => { c.strokeStyle = '#05051a'; c.lineWidth = 27; c.strokeText(l, 0, 0); }); each(l => { c.strokeStyle = '#fff'; c.lineWidth = 15; c.strokeText(l, 0, 0); }); each(l => { c.strokeStyle = '#7a0a14'; c.lineWidth = 6; c.strokeText(l, 0, 0); });
  each(l => { c.fillStyle = vgrad(c, -62, 60, [0, '#fffbd0'], [.3, '#ffe23a'], [.52, '#ff9d12'], [.56, '#ff6a0a'], [1, '#d81a0a']); c.fillText(l, 0, 0); });
  each(l => { c.save(); c.beginPath(); c.rect(-90, -70, 180, 62); c.clip(); c.globalAlpha = .35; c.fillStyle = '#fff'; c.fillText(l, -3, -4); c.restore(); });
  k.w = W; k.h = H; return _logo = k;
}

/* ---------- arka planlar ---------- */
function bgRays(c, t, a, b, x = VW / 2, y = VH / 2, n = 18, sp = .0035) { c.fillStyle = a; c.fillRect(-60, -60, VW + 120, VH + 120); c.fillStyle = b; for (let i = 0; i < n; i++) { const q = i / n * TAU + t * sp; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(q) * 1300, y + Math.sin(q) * 1300); c.lineTo(x + Math.cos(q + TAU / n / 2) * 1300, y + Math.sin(q + TAU / n / 2) * 1300); c.fill(); } }
function bgMenu(c, t, col = '#1c3fae', col2 = '#0a1238') {
  c.fillStyle = vgrad(c, 0, VH, mix(col, '#000010', .35), col2, '#050716'); c.fillRect(-60, -60, VW + 120, VH + 120);
  c.save(); c.globalAlpha = .13; c.fillStyle = col; for (let i = -2; i < 16; i++) { const x = i * 120 + (t * .7) % 120; fillPoly(c, col, [x, 760, x + 60, 760, x + 360, -40, x + 300, -40]); } c.restore();
  c.save(); c.globalAlpha = .07; for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) txt(c, 'GANİLER', i * 620 + 300 + ((r % 2 ? 1 : -1) * t * .6) % 620, 110 + r * 180, 150, { it: 1, fill: '#fff' }); c.restore();
}
function panel(c, x, y, w, h, o = {}) { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.a || 'rgba(20,34,96,.88)'); g.addColorStop(1, o.b || 'rgba(8,10,38,.92)'); rr(c, x, y, w, h, o.r === undefined ? 10 : o.r); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 2.4; c.strokeStyle = o.ol || '#e8b83a'; c.stroke(); }

/* ---------- seçilebilir liste ---------- */
class List {
  constructor(items, o = {}) { this.it = items; this.i = 0; this.o = { x: 120, y: 260, h: 62, w: 460, z: 44, ...o }; this.t = 0; while (this.off(this.i)) this.i++; }
  off(i) { const q = this.it[i]; return q && q.off && q.off(); }
  rect(i) { const o = this.o; return [o.x - 24, o.y + i * o.h - o.h / 2, o.w + 48, o.h]; }
  move(d) { let n = this.i; do { n = (n + d + this.it.length) % this.it.length; } while (this.off(n)); if (n !== this.i) { this.i = n; Audio2.sfx('move'); } this.t = 0; }
  // döner: seçilen öğe (onay), yoksa null
  tick() {
    this.t++; const m = Input.menu, M = Input.mouse;
    if (m.up) this.move(-1); if (m.down) this.move(1);
    let hit = -1; if (M.moved || M.click) this.it.forEach((q, i) => { if (!this.off(i) && inR(M, this.rect(i))) hit = i; });
    if (hit >= 0 && hit !== this.i) { this.i = hit; this.t = 0; Audio2.sfx('move'); }
    const q = this.it[this.i], dx = m.right ? 1 : m.left ? -1 : 0;
    if (q.adj && dx) { q.adj(dx); Audio2.sfx('move'); }
    if (m.ok || (M.click && hit >= 0)) { if (q.adj && !q.go) { const r = this.rect(this.i); q.adj(M.click && M.x < r[0] + r[2] * .74 ? -1 : 1, 1); Audio2.sfx('move'); return null; } return q; }
    return null;
  }
  draw(c, al = 1) {
    const o = this.o; c.save(); c.globalAlpha *= al;
    this.it.forEach((q, i) => {
      const y = o.y + i * o.h, on = i === this.i, dis = this.off(i), k = on ? easeOut(Math.min(1, this.t / 7)) : 0;
      if (on) { const w = o.w + 48; c.save(); c.translate(o.x - 24, y); c.beginPath(); c.moveTo(-10, o.h * .42); c.lineTo(8, -o.h * .42); c.lineTo(w * k, -o.h * .42); c.lineTo(w * k - 18, o.h * .42); c.closePath(); c.fillStyle = '#05051a'; c.lineWidth = 7; c.strokeStyle = '#05051a'; c.stroke(); const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#ff3a1e'); g.addColorStop(.7, '#c8102a'); g.addColorStop(1, '#7a0a3a'); c.fillStyle = g; c.fill(); c.lineWidth = 2; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); }
      const px = o.x + (on ? 12 * k : 0), s = typeof q.s === 'function' ? q.s() : q.s;
      txt(c, s, px, y + 2, o.z, { it: 1, al: 'left', fill: dis ? '#5a6080' : on ? '#fff' : ['#ffffff', '#c8d4f4'], st: '#05051a', sw: o.z * .16, max: q.val ? o.w * .62 : o.w });
      if (q.val) { const v = q.val(); txt(c, v, o.x + o.w - 6, y + 2, o.z * .82, { it: 1, al: 'right', fill: on ? '#ffe23a' : '#9ab8ff', st: '#05051a', sw: o.z * .14, max: o.w * .36 }); }
    });
    c.restore();
  }
}
// alt bilgi satırı
function hint(c, s, y = 694) { c.fillStyle = 'rgba(4,4,20,.72)'; c.fillRect(-60, y - 20, VW + 120, 60); lab(c, s, VW / 2, y + 2, 21, '#dfe8ff', { sw: 0, st: null, max: 1220 }); }
const KT = { sp: 'ÖZEL', su: 'SÜPER', lp: 'HAFİF YUMRUK', hp: 'SERT YUMRUK', lk: 'HAFİF TEKME', hk: 'SERT TEKME', bl: 'BLOK', tg: 'DEĞİŞ' };
const kl = (p, a) => Input.isTouch && KT[a] ? KT[a] : keyLabel(Settings.keys[p][a][0]);

/* ================= DÖVÜŞ GÖSTERGELERİ ================= */
const HUD = {
  bar(c, x, y, w, h, f, flip, danger, t) {
    const v = f.hp / f.hpMax, g = f.lag / f.hpMax, sk = 11, P = (a, b) => { const X = flip ? q => x + q : q => x + w - q; c.beginPath(); c.moveTo(X(a) + (flip ? sk : -sk) * 0, y); c.lineTo(X(b), y); c.lineTo(X(b) + (flip ? -sk : sk), y + h); c.lineTo(X(a) + (flip ? -sk : sk), y + h); c.closePath(); };
    c.save(); c.lineJoin = 'round'; P(-3, w + 3); c.strokeStyle = '#05051a'; c.lineWidth = 11; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#c8a03a'; c.lineWidth = 2; c.stroke();
    P(-3, w + 3); c.fillStyle = vgrad(c, y, y + h, '#7a0a14', '#b81420', '#5a0610'); c.fill();
    if (g > v) { P(0, w * g); c.fillStyle = '#fff'; c.fill(); }
    if (v > 0) { P(0, w * v); c.fillStyle = danger && t % 16 < 8 ? vgrad(c, y, y + h, '#ffd0a0', '#ff5a1a', '#c81a0a') : vgrad(c, y, y + h, '#fff9b0', '#ffdc2a', '#f09a0a'); c.fill(); P(0, w * v); c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x - 30, y + 3, w + 60, 4); c.restore(); }
    c.restore();
  },
  meter(c, x, y, w, f, flip, t) {
    const v = f.meter / 100, full = v >= 1, h = 17; c.save(); const X = flip ? x : x; c.lineJoin = 'round';
    const sh = (a, b) => { const p = flip ? [[X + w - a, y], [X + w - b, y], [X + w - b - 8, y + h], [X + w - a - 8, y + h]] : [[X + a, y], [X + b, y], [X + b + 8, y + h], [X + a + 8, y + h]]; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); };
    sh(-2, w + 2); c.strokeStyle = '#05051a'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#dfe8ff'; c.lineWidth = 3.4; c.stroke(); c.fillStyle = '#10143a'; c.fill();
    if (v > 0) { sh(0, w * v); c.fillStyle = full ? (t % 10 < 5 ? '#fff' : '#ffe23a') : vgrad(c, y, y + h, '#a8f4ff', '#2aa8ff', '#1a4ae0'); c.fill(); }
    if (full) txt(c, 'SÜPER!', flip ? x + w - 58 : x + 62, y + 9, 24, { it: 1, fill: t % 10 < 5 ? '#d81a0a' : '#7a0a3a' });
    c.restore();
  },
  // enerji: can çubuğunun altında, uzunluğu dövüşçünün deposuna göre
  energy(c, f, flip, t) {
    const w = 330 * f.enMax / 125, h = 9, y = 115, x = flip ? VW - 116 - w : 116, v = f.en / f.enMax, low = f.en < EN.special, X = q => flip ? x + w - q : x + q;
    lab(c, 'ENERJİ', flip ? VW - 116 : 116, y + 23, 15, f.enFl > 0 && t % 8 < 4 ? '#ff5a3a' : '#c8f4d0', { al: flip ? 'right' : 'left' });
    c.save(); c.fillStyle = '#05051a'; c.fillRect(x - 4, y - 4, w + 8, h + 8); c.fillStyle = f.enFl > 0 && t % 8 < 4 ? '#ff3a2a' : '#dfe8ff'; c.fillRect(x - 2, y - 2, w + 4, h + 4); c.fillStyle = '#10241c'; c.fillRect(x, y, w, h);
    c.fillStyle = low ? '#ff8a2a' : '#4ae08a'; c.fillRect(Math.min(X(0), X(w * v)), y, w * v, h); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(Math.min(X(0), X(w * v)), y + 1, w * v, 2); c.restore();
  },
  // takım maçı: kenarda bekleyen arkadaşın yüzü ve canı
  yedek(c, M, i, t) {
    const b = M.takim[i].find(f => f !== M.f[i]); if (!b) return; const x = i ? VW - 200 - 250 : 200, y = 144, px = i ? x + 214 : x, bx0 = i ? x : x + 44, hz = M.degT[i] <= 0 && !b.dead;
    c.save(); c.fillStyle = '#05051a'; c.fillRect(px - 3, y - 3, 42, 40); c.fillStyle = ACC[b.ch.id]; c.fillRect(px, y, 36, 34); c.beginPath(); c.rect(px, y, 36, 34); c.clip(); put(c, portrait(b.ch.id, b.palIdx || 0, 76, 72, 1.02, { cy: .54, dir: i ? -1 : 1, ex: b.dead ? 'ko' : 'fight', bruised: b.dead }), px, y, 36, 34); c.restore();
    if (b.dead) { c.strokeStyle = '#ff2a2a'; c.lineWidth = 5; line(c, px + 4, y + 4, px + 32, y + 30); line(c, px + 32, y + 4, px + 4, y + 30); }
    c.fillStyle = '#05051a'; c.fillRect(bx0 - 3, y + 19, 206, 15); c.fillStyle = '#5a0610'; c.fillRect(bx0, y + 22, 200, 9); const w = 200 * b.hp / b.hpMax; c.fillStyle = '#ffc81e'; c.fillRect(i ? bx0 + 200 - w : bx0, y + 22, w, 9);
    lab(c, b.ch.name, i ? x + 200 : bx0, y + 8, 17, '#fff', { al: i ? 'right' : 'left', it: 1, w: 900, max: 100 });
    if (!i && !b.dead) lab(c, Input.isTouch ? 'DEĞİŞ' : `${kl(0, 'tg')}: DEĞİŞ`, bx0 + 200, y + 8, 16, hz ? '#ffe23a' : '#7a84a8', { al: 'right' });
  },
  wins(c, x, y, f, R, dir) { for (let i = 0; i < R; i++) { const X = x + dir * i * 30; circ(c, X, y, 11); c.fillStyle = f.wins > i ? '#ffd21e' : 'rgba(8,8,34,.7)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke(); if (f.wins > i) txt(c, 'G', X, y + 1, 17, { fill: '#8a1010', it: 1 }); } },
  draw(c, M, S) {
    const [a, b] = M.f, t = M.t, o = S.o || {}, W = 470, y = 50;
    // skor satırı
    if (!M.o.training) { lab(c, `1P ${fmt(a.score)}`, 60, 24, 23, '#fff', { al: 'left' }); lab(c, `REKOR ${fmt(Math.max(Settings.hi, a.score, o.p2 ? b.score : 0))}`, VW / 2, 24, 23, '#ff8a7a'); lab(c, `${o.p2 ? '2P' : 'CPU'} ${fmt(b.score)}`, VW - 60, 24, 23, '#fff', { al: 'right' }); }
    this.bar(c, 116, y, W, 24, a, 0, a.hp < 250, t); this.bar(c, VW - 116 - W, y, W, 24, b, 1, b.hp < 250, t);
    this.energy(c, a, 0, t); this.energy(c, b, 1, t);
    // yüzler
    for (const [f, x, d] of [[a, 24, 1], [b, VW - 24 - 76, -1]]) { const ex = f.s === 'hit' || f.s === 'fall' ? 'hurt' : f.hp < 250 ? 'grit' : 'fight'; c.save(); rr(c, x, 40, 76, 72, 8); c.lineWidth = 8; c.strokeStyle = '#05051a'; c.stroke(); c.fillStyle = vgrad(c, 40, 112, ACC[f.ch.id], ACC2[f.ch.id]); c.fill(); c.save(); c.clip(); put(c, portrait(f.ch.id, f.palIdx || 0, 76, 72, 1.02, { ex, dir: d, cy: .54, cx: d > 0 ? .5 : .5, bruised: f.hp < 250 }), x, 40); if (f.flash > 0) { c.fillStyle = 'rgba(255,60,40,.5)'; c.fillRect(x, 40, 76, 72); } c.restore(); c.lineWidth = 2.6; c.strokeStyle = f.side ? '#4fb0ff' : '#ff4a3a'; c.stroke(); c.restore(); }
    // KO + süre
    c.save(); c.translate(VW / 2, y + 13); const pk = (a.hp < 250 || b.hp < 250) && t % 30 < 15 ? 1.1 : 1; c.scale(pk, pk); txt(c, 'KO', 0, 0, 42, { it: 1, fill: ['#ffb0a0', '#ff2a1a', '#a80a14'], st: '#05051a', sw: 9, st2: '#fff', sw2: 14 }); c.restore();
    const s = Math.ceil(M.time / TSEC); txt(c, M.o.training || s > 999 ? '∞' : String(s).padStart(2, '0'), VW / 2, 105, 56, { fill: s <= 10 && !M.o.training && t % 20 < 10 ? ['#fff', '#ff5a3a'] : ['#fffbd0', '#ffc81e', '#f0800a'], st: '#05051a', sw: 9, st2: '#fff', sw2: 13 });
    // isimler, raundlar
    const ad = f => f.yanlis ? f.yanlis.s + '?' : f.ch.name;   // Neydi adını unutunca yanlış yazar
    lab(c, ad(a), 116, 92, 27, '#fff', { al: 'left', it: 1, w: 900 }); lab(c, ad(b), VW - 116, 92, 27, '#fff', { al: 'right', it: 1, w: 900 });
    if (!M.o.training) { this.wins(c, 562, 96, a, M.o.rounds || 2, -1); this.wins(c, VW - 562, 96, b, M.o.rounds || 2, 1); }
    if (M.takim) for (const i of [0, 1]) this.yedek(c, M, i, t);
    // süper
    this.meter(c, 40, 684, 330, a, 0, t); this.meter(c, VW - 40 - 330, 684, 330, b, 1, t);
    // kombo ve notlar
    for (const f of M.f) {
      const L = !f.side, x = L ? 40 : VW - 40, al = L ? 'left' : 'right';
      if (f.comboN > 1 && f.comboT > 0) { const k = f.comboT > 62 ? 1 + (f.comboT - 62) * .05 : 1, sl = f.comboT < 10 ? (10 - f.comboT) * 22 : 0; c.save(); c.translate(x + (L ? -sl : sl), 202); c.save(); c.scale(k, k); txt(c, String(f.comboN), 0, 0, 82, { it: 1, al, fill: GOLD, st: '#2a0a10', sw: 11, st2: '#fff', sw2: 18 }); c.restore(); c.font = `italic 900 82px ${FONT}`; const w = c.measureText(String(f.comboN)).width + 16; txt(c, 'VURUŞ', L ? w : -w, 2, 38, { it: 1, al, fill: '#fff', st: '#2a0a10', sw: 8 }); txt(c, `${f.comboD} HASAR`, L ? 4 : -4, 54, 22, { it: 1, al, fill: '#9adcff', st: '#0a0618', sw: 5, w: 700 }); c.restore(); }
      M.notes.filter(n => n.side === f.side).forEach((n, i) => { const k = easeOut(Math.min(1, n.t / 8)), al2 = n.t > 62 ? 1 - (n.t - 62) / 18 : 1; txt(c, n.s, x + (L ? -1 : 1) * (1 - k) * 260, 306 + i * 38, 32, { it: 1, al, fill: '#7af0c0', st: '#04241a', sw: 7, a: al2 }); });
    }
  },
  // süper girişi: karartma, hız çizgileri, yüz ve hareketin adı
  superCut(c, sf) {
    const L = !sf.f.side, k = easeOut(Math.min(1, sf.t / 9)), q = sf.t > sf.dur - 8 ? (sf.t - sf.dur + 8) / 8 : 0, d = L ? 1 : -1, col = ACC[sf.f.ch.id];
    c.save(); c.globalAlpha = (1 - q); c.translate(VW / 2, 292); c.rotate(-.05 * d); const h = 178 * k; c.beginPath(); c.moveTo(-760, -h * .5); c.lineTo(760, -h * .62); c.lineTo(760, h * .5); c.lineTo(-760, h * .62); c.closePath(); c.fillStyle = '#fff'; c.lineWidth = 16; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 7; c.strokeStyle = '#ffd21e'; c.stroke(); c.save(); c.clip(); const g = c.createLinearGradient(-640 * d, 0, 640 * d, 0); g.addColorStop(0, col); g.addColorStop(1, ACC2[sf.f.ch.id]); c.fillStyle = g; c.fillRect(-780, -160, 1560, 320);
    c.strokeStyle = 'rgba(255,255,255,.4)'; const R = seeded(9); for (let i = 0; i < 26; i++) { const y = (R() - .5) * 220, s = 14 + R() * 26, x = ((R() * 1700 + sf.t * s * d) % 1700 + 1700) % 1700 - 850; c.lineWidth = 1 + R() * 4; line(c, x, y, x + 180 * R() + 60, y); }
    put(c, portrait(sf.f.ch.id, sf.f.palIdx || 0, 760, 300, 3.1, { ex: sf.f.ch.id === 'ugur' ? 'fight' : 'shout', dir: d, cy: .5 }), d * (-350 - (1 - k) * 500 + sf.t * 1.1) - 380, -150); c.restore();
    txt(c, sf.name, d * (170 + (1 - k) * 700 - sf.t * .5), 2, 78, { it: 1, fill: GOLD, st: '#2a0a10', sw: 13, st2: '#fff', sw2: 22, max: 640, drop: 5 }); c.restore();
  },
  // ortadaki büyük yazılar
  call(c, M, o) {
    const n = M.pt, y = 300, slam = (s, t0, t1, z, x = {}) => { if (n < t0 || n > t1) return; const u = n - t0, k = u < 7 ? lerp(3.4, 1, easeOut(u / 7)) : 1 + (u - 7) * .0011, e = n > t1 - 9 ? (n - t1 + 9) / 9 : 0; c.save(); c.translate(VW / 2, x.y || y); c.scale(k * (1 + e * .7), k * (1 - e * .75)); c.globalAlpha = Math.min(1, u / 4) * (1 - e); big(c, s, 0, 0, z, { max: 1080, ...x }); c.restore(); };
    if (M.phase === 'intro') { slam(M.last() ? 'SON RAUNT' : `RAUNT ${M.round}`, 40, 98, 128); slam('DÖVÜŞ!', 112, 160, 170, { fill: ['#fff', '#ffd0c0', '#ff4a1a', '#b80a14'] }); }
    else if (M.phase === 'fight' && n < 26 && !M.sf) slam('DÖVÜŞ!', -20, 26, 170, { fill: ['#fff', '#ffd0c0', '#ff4a1a', '#b80a14'] });
    else if (M.phase === 'ko' || M.phase === 'time') {
      const T0 = M.phase === 'ko' ? 108 : 60; if (M.phase === 'ko') slam('K.O.', 14, T0 - 2, 220, { fill: ['#fff', '#ffc0b0', '#ff2a1a', '#8a0a14'] }); else slam('SÜRE DOLDU', 6, T0 - 2, 130);
      const r = M.result; if (r && n >= T0) { if (r.w < 0) slam('BERABERE', T0 + 6, T0 + 176, 130); else if (r.perfect) { slam('KUSURSUZ!', T0 + 4, T0 + 74, 150, { fill: ['#fff', '#fff6b0', '#ffd21e', '#ff8a0a'] }); slam(`${M.f[r.w].ch.name} KAZANDI`, T0 + 82, T0 + 182, 96); } else slam(`${M.f[r.w].ch.name} KAZANDI`, T0 + 6, T0 + 180, 104); }
    }
  },
};
