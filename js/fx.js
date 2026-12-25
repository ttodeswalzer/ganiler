'use strict';
/* GANİLER — efektler, mermiler, eşyalar */

const FONT = 'Kanit, Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';
// Dış hatlı, eğimli arcade yazısı
function txtRaw(c, s, x, y, size, o = {}) {
  c.save();
  c.translate(x, y);
  if (o.rot) c.rotate(o.rot);
  if (o.scale) c.scale(o.scale, o.scale);
  if (o.skew) c.transform(1, 0, -o.skew, 1, 0, 0);
  c.font = `${o.it ? 'italic ' : ''}${o.w || 900} ${size}px ${o.font || FONT}`;
  c.textAlign = o.al || 'center'; c.textBaseline = o.base || 'middle'; c.lineJoin = 'round'; c.miterLimit = 2;
  if (o.ls && 'letterSpacing' in c) c.letterSpacing = o.ls + 'px';
  if (o.max) { const w = c.measureText(s).width; if (w > o.max) { const k = o.max / w; c.scale(k, k); } }
  if (o.a !== undefined) c.globalAlpha *= o.a;
  if (o.drop) { c.fillStyle = o.dropCol || 'rgba(0,0,0,.55)'; if (o.sw) { c.strokeStyle = c.fillStyle; c.lineWidth = o.sw; c.strokeText(s, o.drop, o.drop); } c.fillText(s, o.drop, o.drop); }
  if (o.st2) { c.strokeStyle = o.st2; c.lineWidth = o.sw2; c.strokeText(s, 0, 0); }
  if (o.st) { c.strokeStyle = o.st; c.lineWidth = o.sw || size * .16; c.strokeText(s, 0, 0); }
  if (Array.isArray(o.fill)) { const g = c.createLinearGradient(0, -size * .42, 0, size * .4); o.fill.forEach((f, i) => g.addColorStop(i / (o.fill.length - 1), f)); c.fillStyle = g; } else c.fillStyle = o.fill || '#fff';
  c.fillText(s, 0, 0);
  c.restore();
}
const GOLD = ['#fffbd0', '#ffd83a', '#ff9d12', '#e8480c'];
const ICE = ['#ffffff', '#bfeaff', '#4fb0ff', '#1b4fd0'];

/* ================= PARÇACIKLAR ================= */
const FX = {
  list: [],
  clear() { this.list.length = 0; },
  add(o) { o.t = 0; if (this.list.length < 320) this.list.push(o); return o; },
  tick() {
    const l = this.list; let j = 0;
    for (let i = 0; i < l.length; i++) {
      const p = l[i]; p.t++;
      if (p.vx) p.x += p.vx; if (p.vy !== undefined) { p.y += p.vy; p.vy += p.g || 0; }
      if (p.dr) { p.vx *= p.dr; if (p.vy !== undefined) p.vy *= p.dr; }
      if (p.floor && p.y > p.floor) { p.y = p.floor; p.vy *= -.35; p.vx *= .6; }
      if (p.t < p.life) l[j++] = p;
    }
    l.length = j;
  },
  draw(c, back) { for (const p of this.list) if (!!p.back === !!back) { c.save(); FXD[p.k](c, p, p.t / p.life); c.restore(); } },

  spark(x, y, kind = 'hit', s = 1) {
    this.add({ k: 'star', x, y, s, kind, seed: irnd(0, 9999), life: kind === 'heavy' ? 17 : 13 });
    const n = kind === 'heavy' ? 12 : kind === 'block' ? 6 : 7, col = kind === 'block' ? ['#d8f3ff', '#6fc4ff'] : ['#fff6b8', '#ffb01e', '#ff5a1e'];
    for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(4, kind === 'heavy' ? 13 : 8) * s; this.add({ k: 'bit', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .25, dr: .93, col: pick(col), r: rnd(2, 4.4) * s, life: irnd(12, 24) }); }
  },
  dust(x, y, n = 6, dir = 0, col = '#e6dcc8') { for (let i = 0; i < n; i++) this.add({ k: 'puff', x: x + rnd(-14, 14), y: y + rnd(-6, 2), vx: rnd(-2.4, 2.4) + dir * rnd(1, 3), vy: rnd(-1.6, -.2), dr: .93, r: rnd(7, 17), col, life: irnd(16, 30) }); },
  word(x, y, s, o = {}) { this.add(Object.assign({ k: 'word', x, y, s, rot: rnd(-.16, .16), size: 54, life: 34, vy: -.6 }, o)); },
  laf(x, y, s, dir = 1, size = 28) { this.add({ k: 'laf', x, y, s, dir, size, life: 34, vy: -.5 }); },   // konuşma balonu (Deniz)
  ring(x, y, o = {}) { this.add(Object.assign({ k: 'ring', x, y, r0: 10, r1: 120, col: '#fff', w: 12, life: 18 }, o)); },
  sweat(x, y, dir, n = 5) { for (let i = 0; i < n; i++) this.add({ k: 'drop', x, y, vx: dir * rnd(1.5, 6), vy: rnd(-6, -1), g: .42, r: rnd(2, 3.6), col: '#dff4ff', life: 26 }); },
  ink(x, y, n = 8, sp = 6) { for (let i = 0; i < n; i++) { const a = rnd(TAU); this.add({ k: 'drop', x, y, vx: Math.cos(a) * rnd(1, sp), vy: Math.sin(a) * rnd(1, sp) - 1, g: .22, r: rnd(3, 8), col: pick(['#16203c', '#24407a', '#46e2ff']), life: irnd(16, 34) }); } },
  junk(x, y, n, cols, floor = FLOOR + 20) { for (let i = 0; i < n; i++) this.add({ k: 'shard', x, y, vx: rnd(-7, 7), vy: rnd(-11, -3), g: .55, r: rnd(4, 10), col: pick(cols), rot: rnd(TAU), dr: .99, floor, life: irnd(34, 60) }); },
};
const FXD = {
  star(c, p, u) {
    const r = seeded(p.seed), n = p.kind === 'heavy' ? 11 : 8, R = (p.kind === 'heavy' ? 92 : 58) * p.s * (.35 + .65 * easeOut(Math.min(1, u * 2.2))), a = u > .55 ? 1 - (u - .55) / .45 : 1, a0 = r() * TAU;
    const sp = []; for (let i = 0; i < n; i++) sp.push(.62 + r() * .5);
    const cols = p.kind === 'block' ? ['#2f7fe0', '#9fdcff', '#ffffff'] : p.kind === 'ink' ? ['#16203c', '#46e2ff', '#ffffff'] : ['#ff5a14', '#ffd22e', '#ffffff'];
    c.translate(p.x, p.y); c.globalAlpha = a;
    cols.forEach((col, k) => {
      const q = [1, .72, .42][k] * R * (1 - u * .35 * k); c.beginPath();
      for (let i = 0; i < n * 2; i++) { const an = a0 + i * Math.PI / n, rr2 = i % 2 ? q * .34 : q * sp[i >> 1]; c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); }
      c.closePath(); if (!k) { c.strokeStyle = OUT; c.lineWidth = 3; c.stroke(); } c.fillStyle = col; c.fill();
    });
  },
  bit(c, p, u) { c.strokeStyle = p.col; c.lineWidth = p.r * (1 - u); c.lineCap = 'round'; line(c, p.x, p.y, p.x - p.vx * 1.8, p.y - p.vy * 1.8); },
  puff(c, p, u) { c.globalAlpha = .62 * (1 - u); dot(c, p.col, p.x, p.y, p.r * (.6 + u * 1.1)); },
  drop(c, p, u) { c.globalAlpha = 1 - u * u; c.fillStyle = p.col; oval(c, p.x, p.y, p.r * 1.25 * (1 - u * .4), p.r * .8, Math.atan2(p.vy, p.vx)); c.fill(); },
  shard(c, p, u) { c.globalAlpha = u > .7 ? (1 - u) / .3 : 1; c.translate(p.x, p.y); c.rotate(p.rot + p.t * .22 * sgn(p.vx)); c.fillStyle = p.col; c.strokeStyle = OUT; c.lineWidth = 1.4; poly(c, [-p.r, -p.r * .4, p.r * .3, -p.r * .7, p.r, p.r * .2, -p.r * .2, p.r * .6]); c.fill(); c.stroke(); },
  laf(c, p, u) {
    c.save(); c.translate(p.x, p.y); const s = u < .15 ? easeBack(u / .15) : 1; c.scale(Math.max(.01, s), Math.max(.01, s)); c.globalAlpha = u > .75 ? (1 - u) / .25 : 1;
    const w = p.s.length * p.size * .56 + 26, h = p.size * 1.55; c.lineJoin = 'round'; c.fillStyle = '#fff'; c.strokeStyle = OUT; c.lineWidth = 5;
    poly(c, [-p.dir * w * .3, h * .3, -p.dir * w * .48, h * .95, -p.dir * w * .08, h * .42]); c.stroke(); rr(c, -w / 2, -h / 2, w, h, h * .45); c.stroke(); c.fill(); poly(c, [-p.dir * w * .3, h * .3, -p.dir * w * .48, h * .95, -p.dir * w * .08, h * .42]); c.fill();
    txt(c, p.s, 0, 1, p.size, { fill: '#8a1428', it: 1, max: w - 14 }); c.restore();
  },
  ring(c, p, u) { c.globalAlpha = 1 - u; c.strokeStyle = p.col; c.lineWidth = p.w * (1 - u) + 1; oval(c, p.x, p.y, lerp(p.r0, p.r1, easeOut(u)), lerp(p.r0, p.r1, easeOut(u)) * (p.sq || 1)); c.stroke(); },
  word(c, p, u) { const s = u < .22 ? easeBack(u / .22) : 1; txt(c, p.s, p.x, p.y, p.size, { rot: p.rot, scale: Math.max(.01, s), it: 1, fill: p.fill || GOLD, st: OUT, sw: p.size * .2, st2: '#fff', sw2: p.size * .32, a: u > .75 ? (1 - u) / .25 : 1 }); },
  ghost(c, p, u) { c.globalAlpha = .42 * (1 - u); c.drawImage(p.img, p.x, p.y); },
  slash(c, p, u) {                    // kavisli savurma izi
    c.translate(p.x, p.y); c.scale(p.dir, 1); c.rotate(p.a0 || 0); c.globalAlpha = (1 - u) * (p.al || .85);
    const a = p.from, b = lerp(p.from, p.to, easeOut(Math.min(1, u * 1.8)));
    c.beginPath(); c.arc(0, 0, p.r, a, b, p.to < p.from); c.arc(0, 0, p.r * (p.in || .62), b, a, p.to > p.from); c.closePath(); c.fillStyle = p.col || '#fff'; c.fill();
  },
  bolt(c, p, u) { c.globalAlpha = 1 - u; const r = seeded(p.seed + (p.t >> 1)); for (const [w, col] of [[9, p.col || '#5a7bff'], [3.4, '#fff']]) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); c.moveTo(p.x, p.y); const q = seeded(p.seed + (p.t >> 1)); for (let i = 1; i <= 9; i++) c.lineTo(lerp(p.x, p.x2, i / 9) + (i < 9 ? (q() - .5) * 44 : 0), lerp(p.y, p.y2, i / 9) + (i < 9 ? (q() - .5) * 44 : 0)); c.stroke(); } },
  sym(c, p, u) { txt(c, p.s, p.x, p.y, p.size || 34, { w: 700, fill: p.col || '#cfe6ff', st: OUT, sw: 6, a: u > .6 ? (1 - u) / .4 : 1, rot: Math.sin(p.t * .1 + p.x) * .2, font: p.font }); },
  fishy(c, p, u) { c.translate(p.x, p.y); c.rotate(Math.sin(p.t * .5) * .5 + (p.y >= p.floor - 1 ? Math.PI * .02 : 0)); c.globalAlpha = u > .75 ? (1 - u) / .25 : 1; drawHamsi(c, p.s || .8, p.t); },
};
// karakterin o anki görüntüsünden gölge kopya (süper ve hızlı hareketlerde)
function ghostOf(f, col) {
  const k = mkCanvas(460, 460), g = k.getContext('2d'), ox = f.x - 230, oy = f.y - 420;
  g.translate(-ox, -oy); f.drawBody(g); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 460, 460);
  FX.add({ k: 'ghost', x: ox, y: oy, img: k, life: 16, back: 1 });
}

/* ================= EŞYALAR ================= */
function drawHamsi(c, s, t) {
  c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = 4;
  const w = Math.sin(t * .8) * 4;
  const b = new Path2D('M-20,0 C-11,-10 9,-10 21,-1.4 C9,8 -11,9 -20,0 Z'), q = new Path2D(`M-17,0 L-31,${-9 + w} L-27,${w * .6} L-31,${9 + w} Z`);
  c.stroke(q); c.stroke(b); c.fillStyle = '#6f93ad'; c.fill(q); c.fillStyle = '#e9f2f7'; c.fill(b);
  c.save(); c.clip(b); c.fillStyle = '#2f6690'; c.fillRect(-24, -12, 50, 11); c.fillStyle = '#7fd0e8'; c.fillRect(-24, -1.4, 50, 2); c.restore();
  dot(c, '#fff', 13, -2, 3); dot(c, '#101018', 13.8, -2, 1.6); c.lineWidth = 1.4; c.beginPath(); c.arc(8, 0, 5, -1, 1); c.stroke();
}
function drawSpool(c, r, ang, thread) {
  const ox = r * .62, oy = -r * .2, W = tone('#d8a05c'), T = tone(thread);
  c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = 7;
  circ(c, ox, oy, r); c.stroke(); c.fillStyle = W.s; c.fill();
  c.save(); const n = Math.atan2(oy, ox); c.beginPath(); c.arc(0, 0, r * .84, n + Math.PI / 2, n - Math.PI / 2); c.arc(ox * .92, oy * .92, r * .84, n - Math.PI / 2, n + Math.PI / 2); c.closePath(); c.lineWidth = 5; c.stroke(); c.fillStyle = T.b; c.fill(); c.clip();
  c.lineWidth = 2.6; for (let i = 1; i < 12; i++) { c.strokeStyle = i % 2 ? T.s : T.h; circ(c, ox * i / 12, oy * i / 12, r * .84); c.stroke(); } c.restore();
  c.strokeStyle = OUT; c.lineWidth = 7; circ(c, 0, 0, r); c.stroke(); c.fillStyle = W.b; c.fill();
  c.save(); circ(c, 0, 0, r); c.clip(); c.fillStyle = W.s; c.globalAlpha = .55; c.beginPath(); c.arc(-r * .3, r * .34, r * 1.02, 0, TAU); c.rect(-r * 2, -r * 2, r * 4, r * 4); c.fill('evenodd'); c.restore();
  c.strokeStyle = W.s; c.lineWidth = 2.4; circ(c, 0, 0, r * .86); c.stroke(); circ(c, 0, 0, r * .42); c.stroke();
  c.save(); c.rotate(ang);
  const s = 'MAKARA'; for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { c.save(); c.rotate(k * Math.PI + (i - 2.5) * .34); txt(c, s[i], 0, -r * .63, r * .34, { fill: '#7a2a16' }); c.restore(); }
  c.strokeStyle = W.l; c.lineWidth = 1.6; for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * 1.26); line(c, r * .2, 0, r * .38, 0); c.restore(); }
  c.restore();
  dot(c, OUT, 0, 0, r * .19); dot(c, '#3a2214', 0, 0, r * .14); dot(c, W.h, -r * .42, -r * .5, r * .07);
}
function dragonHead(c, t, big) {
  const D = '#1b2c58', L = '#3f6fc0', G = '#59eaff';
  c.lineJoin = 'round'; c.lineCap = 'round';
  // yele
  c.fillStyle = OUT; for (let i = 0; i < 6; i++) { const a = 2.2 + i * .36, w = Math.sin(t * .4 + i) * 4; poly(c, [-6, -8, Math.cos(a) * 46 - 8, Math.sin(a) * 30 - 10 + w, -14, 10]); c.fill(); }
  c.fillStyle = G; for (let i = 0; i < 6; i++) { const a = 2.2 + i * .36, w = Math.sin(t * .4 + i) * 4; poly(c, [-6, -5, Math.cos(a) * 38 - 8, Math.sin(a) * 25 - 9 + w, -14, 7]); c.fill(); }
  // boynuzlar
  for (const k of [[-8, 1], [4, .86]]) { const p = new Path2D(`M${k[0]},-13 C${k[0] - 10},-30 ${k[0] - 26},-36 ${k[0] - 40},-34 C${k[0] - 28},-28 ${k[0] - 22},-20 ${k[0] - 14},-9 Z`); c.strokeStyle = OUT; c.lineWidth = 5; c.stroke(p); c.fillStyle = '#efe4c2'; c.fill(p); }
  const jaw = new Path2D('M0,5 C10,10 20,11 32,9 C35,12 33,18 26,19 C12,22 -8,20 -18,12 Z'), up = new Path2D('M-22,-10 C-14,-22 2,-22 14,-16 C22,-15 30,-15 37,-12 C42,-9 42,-2 37,0 L20,3 C14,8 6,9 0,8 C-10,10 -22,4 -22,-10 Z');
  c.strokeStyle = OUT; c.lineWidth = 6; c.stroke(jaw); c.stroke(up);
  c.fillStyle = '#7a1030'; poly(c, [2, 3, 34, -2, 30, 13, 4, 12]); c.fill();
  c.fillStyle = D; c.fill(jaw); c.fill(up);
  c.save(); c.clip(up); c.fillStyle = L; c.globalAlpha = .8; oval(c, 12, -17, 26, 6, .12); c.fill(); c.restore();
  c.fillStyle = '#fff'; for (const x of [16, 23, 30, 35]) { poly(c, [x - 2.6, 1, x + 2.6, .4, x, 7]); c.fill(); } for (const x of [14, 21, 28]) { poly(c, [x - 2.2, 11, x + 2.2, 11, x, 5]); c.fill(); }
  dot(c, OUT, 35, -9, 2); c.fillStyle = G; poly(c, [2, -12, 14, -10, 12, -5, 5, -5]); c.fill(); dot(c, '#fff', 9.6, -8, 2.2);
  c.strokeStyle = G; c.lineWidth = 2.6; for (const k of [1, -1]) { c.beginPath(); c.moveTo(33, -4 + k * 3); c.bezierCurveTo(40, 6 * k, 30, 22 * k + Math.sin(t * .3) * 6, 12, 26 * k + Math.cos(t * .3) * 6); c.stroke(); }
}
function drawDragon(c, pts, s, t) {
  if (pts.length < 3) return;
  const w = u => s * (1.5 + 13 * Math.pow(u, .6) * (1 - .22 * u));
  c.lineJoin = 'round';
  tube(c, pts, w); c.strokeStyle = 'rgba(89,234,255,.42)'; c.lineWidth = 15 * s; c.stroke(); c.strokeStyle = OUT; c.lineWidth = 7 * s; c.stroke(); c.fillStyle = '#1b2c58'; c.fill();
  c.save(); c.clip();
  const n = pts.length;
  for (let i = 1; i < n; i++) { const p = pts[i], q = pts[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]), r = w(i / (n - 1)); c.save(); c.translate(p[0], p[1]); c.rotate(a); c.fillStyle = '#3f6fc0'; oval(c, 0, -r * .3, r * .8, r * .4); c.fill(); c.strokeStyle = '#59eaff'; c.lineWidth = 1.6 * s; c.globalAlpha = .8; c.beginPath(); c.arc(-r * .5, 0, r * .9, -1, 1); c.stroke(); c.restore(); }
  c.restore();
  for (let i = 2; i < n - 1; i++) { const p = pts[i], q = pts[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]), r = w(i / (n - 1)); c.save(); c.translate(p[0], p[1]); c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); c.fillStyle = OUT; poly(c, [-7 * s, -r * .8, -9 * s, -r - 11 * s, 6 * s, -r * .8]); c.fill(); c.fillStyle = '#59eaff'; poly(c, [-4.6 * s, -r * .85, -7 * s, -r - 6.6 * s, 3.4 * s, -r * .85]); c.fill(); c.restore(); }
  const p = pts[n - 1], q = pts[Math.max(0, n - 3)], a = Math.atan2(p[1] - q[1], p[0] - q[0]);
  c.save(); c.translate(p[0], p[1]); c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); c.scale(s * 1.25, s * 1.25); dragonHead(c, t); c.restore();
}
// Sezer'in kopmuş kolu; merkez dirsek, omuz solda (-x), el sağda (+x)
function drawLooseArm(c, f, U, hand = 'open', bend = 4) {
  const B = f.ch.body, P = f.ch.parts, sk = tone(f.pal.skin), S = [-B.armU * .98, 0], E = [0, bend], H = [B.armL * .98, 0];
  c.save(); c.scale(U, U); c.lineJoin = 'round'; c.lineCap = 'round';
  inkPart(c, P.ua, S, E); inkPart(c, P.fa, E, H);
  drawHand(c, hand, H, Math.atan2(H[1] - E[1], H[0] - E[0]), B.fist, sk);
  paintPart(c, P.ua, S, E, sk); paintPart(c, P.fa, E, H, sk);
  drawSleeve(c, { ch: f.ch, pal: f.pal }, S, E, false);
  dot(c, OUT, S[0] - B.delt * .75, 0, 3.4); dot(c, '#c9ccd8', S[0] - B.delt * .75, 0, 2.5); dot(c, '#fff', S[0] - B.delt * .75 - .7, -.8, .8);
  c.restore();
}
function drawAxe(c, o = {}) {        // birim ölçeğinde; sap orijinden yukarı (-y)
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = OUT; c.lineWidth = 5; line(c, 0, 14, 0, -44); c.strokeStyle = '#7a4a24'; c.lineWidth = 3; line(c, 0, 14, 0, -44);
  c.strokeStyle = '#3a2214'; c.lineWidth = 3.2; for (let y = 8; y > -8; y -= 3.4) line(c, -.6, y, .6, y - 1.2);
  dot(c, OUT, 0, 15, 3.2); dot(c, '#d9a93a', 0, 15, 2.3);
  const b = new Path2D('M2,-46 C10,-50 20,-52 25,-49 C30,-40 30,-26 24,-17 C19,-16 10,-22 2,-26 Z');
  for (const s of [1, -1]) {
    c.save(); c.scale(s, 1); c.strokeStyle = OUT; c.lineWidth = 2.4; c.stroke(b); c.fillStyle = o.glow ? '#ffb05a' : '#aeb8c8'; c.fill(b); c.save(); c.clip(b);
    c.fillStyle = o.glow ? '#ff6a1e' : '#76839a'; poly(c, [0, -60, 14, -60, 10, 0, 0, 0]); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(25, -50); c.bezierCurveTo(30, -40, 30, -26, 24, -16); c.stroke(); c.restore();
    c.strokeStyle = '#e8b93c'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(9, -45); c.quadraticCurveTo(13, -36, 9, -26); c.stroke(); c.restore();
  }
  c.fillStyle = OUT; rr(c, -4.6, -49, 9.2, 27, 3); c.fill(); c.fillStyle = '#d9a93a'; rr(c, -3.5, -47.8, 7, 24.6, 2.4); c.fill(); dot(c, OUT, 0, -36, 3); dot(c, '#4fd0ff', 0, -36, 2.2); dot(c, '#fff', -.7, -36.8, .7);
  c.fillStyle = OUT; poly(c, [-3.4, -48, 0, -58, 3.4, -48]); c.fill(); c.fillStyle = '#dfe6f0'; poly(c, [-2, -48.6, 0, -55, 2, -48.6]); c.fill();
}
function drawFridge(c, A) {          // İlker Abi buzdolabı formunda (gövdenin yerine)
  const J = A.J, N = J.neck, P0 = J.pel, a = Math.atan2(N[0] - P0[0], P0[1] - N[1]);
  c.save(); c.translate(P0[0], P0[1]); c.rotate(a);
  c.fillStyle = OUT; rr(c, -20, -44, 41, 56, 5); c.fill();
  c.fillStyle = '#e9eef4'; rr(c, -18.6, -42.6, 38.2, 53.2, 4); c.fill();
  c.fillStyle = '#b9c4d2'; c.fillRect(-18.6, -36, 8, 46); c.fillStyle = '#fff'; c.fillRect(10, -40, 6, 48);
  c.fillStyle = OUT; c.fillRect(-18.6, -25, 38.2, 1.5); rr(c, 11.4, -21, 3, 14, 1.4); c.fill(); rr(c, 11.4, -36, 3, 8, 1.4); c.fill();
  c.fillStyle = '#c3ccd8'; rr(c, 12, -20.4, 1.7, 12.6, .8); c.fill(); rr(c, 12, -35.4, 1.7, 6.8, .8); c.fill();
  c.fillStyle = '#e8432f'; circ(c, -9, -31, 2.4); c.fill(); c.fillStyle = '#ffd23c'; c.fillRect(-4, -34, 5, 5); c.fillStyle = '#fff8d8'; c.save(); c.translate(-6, -14); c.rotate(-.12); c.fillRect(-6, -5, 12, 10); c.fillStyle = '#34507c'; c.fillRect(-4.4, -3, 8, 1); c.fillRect(-4.4, -1, 9, 1); c.fillRect(-4.4, 1, 6, 1); c.restore();
  c.save(); c.scale(A.dir, 1); txt(c, 'A+++', 0, 3, 5, { fill: '#2f8f46' }); c.restore();
  c.restore();
}
function drawGuitar(c, pal) {        // birim ölçeği; gövde orijinde, sap +x yukarı
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = OUT; c.lineWidth = 4.4; line(c, 4, -.6, 38, -1); c.strokeStyle = '#7a4a24'; c.lineWidth = 2.9; line(c, 4, -.6, 38, -1);
  c.fillStyle = '#e8e2d0'; for (let x = 10; x < 37; x += 3.4) c.fillRect(x, -2.1, .5, 2.8);
  const h = new Path2D('M37,-3.4 L47,-5 L45,-1 L47,3 L37,1.4 Z'); c.strokeStyle = OUT; c.lineWidth = 2; c.stroke(h); c.fillStyle = '#17171c'; c.fill(h);
  const b = new Path2D('M8,-4 C4,-9 -2,-10 -7,-8 C-10,-6 -12,-9 -17,-8 C-23,-6 -24,4 -18,9 C-12,13 -5,9 -2,8 C3,10 8,8 9,4 Z');
  c.lineWidth = 2.6; c.stroke(b); const g = c.createRadialGradient(-7, 0, 2, -7, 0, 17); g.addColorStop(0, '#ffb23a'); g.addColorStop(.6, '#b5381e'); g.addColorStop(1, '#2a0a10'); c.fillStyle = g; c.fill(b);
  c.fillStyle = OUT; c.fillRect(-4, -4, 3, 7.4); c.fillRect(-10, -4, 3, 7.4); c.fillRect(-15, -3.2, 1.6, 6); c.strokeStyle = '#f2f2f2'; c.lineWidth = .32; for (let i = 0; i < 5; i++) line(c, -14, -2.2 + i * .9, 40, -1.9 + i * .5);
}

/* ================= MERMİLER ================= */
let PID = 0;
class Proj {
  constructor(W, f, type, o) {
    const D = PROJ[type];
    Object.assign(this, { st: 20, bs: 15, kb: 8, hits: 1, gap: 6, life: 170, vx: 8, vy: 0, w: 60, h: 50, lvl: 'm', chip: 1, solid: 1, mg: 16 }, D.def, o);
    this.type = type; this.W = W; this.o = f; this.dir = f.dir; this.t = 0; this.id = ++PID; this.cool = 0; this.dead = false; this.D = D; this.trail = [];
    this.x0 = this.x; this.y0 = this.y;
    if (D.init) D.init(this);
  }
  box() { return { x0: this.x - this.w / 2, x1: this.x + this.w / 2, y0: this.y - this.h / 2, y1: this.y + this.h / 2 }; }
  tick() {
    this.t++; if (this.cool > 0) this.cool--;
    if (this.D.tick) this.D.tick(this); else { this.x += this.vx * this.dir; this.y += this.vy; }
    if (this.t > this.life || this.x < -260 || this.x > STAGE_W + 260) this.kill(true);
  }
  kill(quiet) { if (this.dead) return; this.dead = true; if (this.D.end) this.D.end(this, quiet); }
  onHit(v, blocked) {                 // isabet ya da blok sonrası
    this.hits--; this.cool = this.gap;
    if (this.D.hit) this.D.hit(this, v, blocked);
    if (this.hits <= 0 && !this.keep) this.kill();
  }
  draw(c) { c.save(); this.D.draw(c, this); c.restore(); }
}
const PROJ = {
  ejder: {
    def: { dmg: 104, vx: 8.4, w: 84, h: 50, kb: 9 },
    tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .2) * 13; p.trail.push([p.x, p.y]); if (p.trail.length > 34) p.trail.shift(); if (p.t % 4 === 0) FX.add({ k: 'drop', x: p.x - p.dir * 60, y: p.y, vx: 0, vy: rnd(-1, 1), g: .1, r: rnd(3, 6), col: '#24407a', life: 20 }); },
    end(p) { FX.ink(p.x, p.y, 14, 8); FX.add({ k: 'star', x: p.x, y: p.y, s: 1, kind: 'ink', seed: 7, life: 12 }); p.o.noInk = false; },
    draw(c, p) { const q = p.trail.filter((_, i) => (p.trail.length - 1 - i) % 3 === 0); drawDragon(c, q, .92, p.t); },
  },
  ejderbig: {
    def: { dmg: 50, vx: 8.5, w: 200, h: 190, hits: 6, gap: 6, kb: 6, st: 24, life: 220, su: 1, mg: 0 },
    tick(p) { p.x += p.vx * (p.cool > 0 ? .25 : 1) * p.dir; p.y = p.y0 + Math.sin(p.t * .13) * 26; p.trail.push([p.x, p.y]); if (p.trail.length > 64) p.trail.shift(); if (p.hits === 1) p.kd = 1; FX.ink(p.x - p.dir * rnd(0, 200), p.y + rnd(-50, 50), 1, 3); },
    end(p) { FX.ink(p.x, p.y, 30, 13); p.o.noInk = false; },
    draw(c, p) { const q = p.trail.filter((_, i) => (p.trail.length - 1 - i) % 5 === 0); drawDragon(c, q, 2.5, p.t); },
  },
  makara: {
    def: { dmg: 112, vx: 6.6, w: 84, h: 88, kb: 9, kd: 1, life: 230 },
    init(p) { p.ang = 0; p.y = p.y0 = FLOOR - 40; },
    tick(p) { p.x += p.vx * p.dir; p.ang += p.vx / 46 * p.dir; if (p.t % 7 === 0) FX.dust(p.x - p.dir * 34, FLOOR + 4, 1, -p.dir); },
    end(p, q) { if (!q) FX.junk(p.x, p.y, 12, ['#d8a05c', '#a8693a', '#e23c5a', '#ff8aa0']); },
    draw(c, p) { c.strokeStyle = '#e23c5a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); const L = Math.min(Math.abs(p.x - p.x0), 420); c.moveTo(p.x, FLOOR + 6); for (let i = 1; i < 12; i++) c.lineTo(p.x - p.dir * L * i / 11, FLOOR + 6 + Math.sin(i * 1.7) * 5); c.stroke(); c.translate(p.x, p.y + 4); drawSpool(c, 44, p.ang, '#e23c5a'); },
  },
  hamsi: {
    def: { dmg: 30, vx: 11, w: 44, h: 26, kb: 4, st: 17, bs: 12, mg: 6 },
    tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .12; if (p.y > FLOOR - 4) p.kill(); },
    end(p) { FX.add({ k: 'fishy', x: p.x, y: p.y, vx: -p.dir * rnd(.5, 3), vy: rnd(-7, -3), g: .5, floor: FLOOR + rnd(4, 40), life: irnd(50, 90), s: .8 }); FX.sweat(p.x, p.y, -p.dir, 3); },
    draw(c, p) { c.translate(p.x, p.y); c.scale(p.dir, 1); c.rotate(Math.atan2(p.vy, p.vx)); c.strokeStyle = 'rgba(200,240,255,.6)'; c.lineWidth = 3; line(c, -34, -4, -60, -5); line(c, -34, 4, -54, 5); drawHamsi(c, 1.12, p.t); },
  },
  growl: {
    def: { dmg: 100, vx: 6.6, w: 60, h: 90, kb: 10, st: 23, life: 120 },
    tick(p) { p.x += p.vx * p.dir; p.w = Math.min(120, 50 + p.t * 1.6); p.h = Math.min(190, 80 + p.t * 2.6); },
    end(p) { for (let i = 0; i < 8; i++) FX.add({ k: 'puff', x: p.x, y: p.y + rnd(-60, 60), vx: rnd(-3, 3), vy: rnd(-2, 2), dr: .94, r: rnd(12, 26), col: pick(['#3a1448', '#7a1c4a', '#1a0c22']), life: irnd(14, 26) }); },
    draw(c, p) {
      c.translate(p.x, p.y); c.scale(p.dir, 1); const H = p.h / 2; c.lineCap = 'round';
      for (let i = 4; i >= 0; i--) {
        const x = -i * 24 + (p.t * 3) % 24 - 20, k = 1 - i * .15, hh = H * k, r = seeded(p.t * 31 + i);
        c.globalAlpha = 1 - i * .17;
        for (const [w, col] of [[17, '#14081c'], [10, i % 2 ? '#c8265e' : '#8a2be0'], [3, '#ffd0f0']]) { c.strokeStyle = col; c.lineWidth = w * k; const q = seeded(p.t * 31 + i); c.beginPath(); for (let s = -6; s <= 6; s++) { const v = s / 6, y = v * hh, xx = x + (1 - v * v) * 40 * k + (q() - .5) * 12; c.lineTo(xx, y); } c.stroke(); }
      }
    },
  },
  kare: {
    def: { dmg: 98, vx: 9.4, w: 110, h: 72, kb: 9 },
    end(p) { FX.ring(p.x, p.y, { col: '#6dff7a', r1: 90 }); for (let i = 0; i < 10; i++) FX.add({ k: 'shard', x: p.x, y: p.y, vx: rnd(-6, 6), vy: rnd(-8, 1), g: .4, r: rnd(4, 8), col: '#6dff7a', rot: 0, life: 26 }); },
    draw(c, p) {
      c.translate(p.x, p.y); c.scale(p.dir, 1); c.lineJoin = 'miter'; c.lineCap = 'butt';
      const A = 30, L = 40, ph = (p.t * 5) % (L * 2);
      c.save(); c.beginPath(); c.rect(-150, -60, 206, 120); c.clip();
      for (const [w, col, a] of [[22, '#1f9c3a', .35], [13, OUT, 1], [8, '#4dff62', 1], [2.6, '#f2fff2', 1]]) { c.strokeStyle = col; c.globalAlpha = a; c.lineWidth = w; c.beginPath(); let y = -A, x = -240 + ph; c.moveTo(x, y); while (x < 60) { x += L; c.lineTo(x, y); y = -y; c.lineTo(x, y); } c.stroke(); }
      c.restore();
      c.fillStyle = OUT; c.fillRect(40, -40, 24, 80); c.fillStyle = '#4dff62'; c.fillRect(44, -36, 16, 72); c.fillStyle = '#f2fff2'; c.fillRect(48, -32, 6, 64);
    },
  },
  kol: {
    def: { dmg: 88, w: 92, h: 60, kb: 8, hits: 2, gap: 24, life: 240, vx: 15.5, solid: 0 },
    init(p) { p.ang = 0; },
    tick(p) {
      p.vx -= .42; p.ang += .42;
      if (p.vx > 0) p.x += p.vx * p.dir;
      else {                          // sahibine geri döner
        const f = p.o, tx = f.x, ty = f.y - f.H * .7, dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1, v = Math.min(17, -p.vx + 3); if (!p.back) { p.back = 1; p.hits = Math.max(p.hits, 1); p.dmg = 52; p.kd = 0; }
        p.x += dx / d * v; p.y += dy / d * v; if (d < 34) { p.home = 1; p.kill(true); }
      }
    },
    hit(p, v, bl) { if (!p.back) p.vx = Math.min(p.vx, 1.5); if (p.hits <= 0) { p.hits = 0; p.keep = 1; p.spent = 1; } },
    end(p) { if (p.o.armGone) { p.o.armGone = 0; p.o.armBack(); } },
    draw(c, p) { c.translate(p.x, p.y); c.globalAlpha = .25; for (const k of [.9, .45]) { c.save(); c.rotate((p.ang - k) * p.dir); drawLooseArm(c, p.o, p.o.U, 'open'); c.restore(); } c.globalAlpha = 1; c.rotate(p.ang * p.dir); c.scale(p.dir, 1); drawLooseArm(c, p.o, p.o.U, 'open'); },
  },
  tokat: {                            // Tokat Manyağı: iki kol birden
    def: { dmg: 26, w: 110, h: 90, kb: 1, hits: 11, gap: 5, life: 300, vx: 17, st: 26, su: 1, solid: 0, mg: 0 },
    tick(p) {
      const v = p.v;
      if (p.lock && v) {
        p.lock--; p.x = v.x; p.y = v.y - v.H * .84;
        if (p.lock <= 0) { p.lock = 0; p.v = null; p.ret = 1; }
      } else if (p.ret || p.t > 62) {
        p.ret = 1; const f = p.o, dx = f.x - p.x, dy = f.y - f.H * .7 - p.y, d = Math.hypot(dx, dy) || 1; p.x += dx / d * 19; p.y += dy / d * 19; if (d < 30) p.kill(true);
      } else p.x += p.vx * p.dir;
      p.ret && (p.hits = 0, p.keep = 1);
    },
    hit(p, v, bl) {
      p.keep = 1; if (bl) { if (p.hits < 7) p.ret = 1; return; }
      if (!p.lock && !p.ret) { p.lock = 78; p.v = v; } p.sl = -(p.sl || 1); p.slT = p.t;
      FX.word(v.x + p.sl * 60 + rnd(-20, 20), v.y - v.H * .95 + rnd(-30, 20), pick(['ŞLAK!', 'ŞAK!', 'PAT!']), { size: 40, life: 20 });
      if (p.hits === 1) { p.kd = 1; p.dmg = 62; p.kb = 12; }
    },
    end(p) { p.o.armsGone = 0; p.o.armBack(); },
    draw(c, p) {
      const U = p.o.U, s = p.sl || 1, k = p.lock ? clamp((p.t - p.slT) / 5, 0, 1) : 0;
      for (const d of [1, -1]) { c.save(); if (p.lock) { const on = d === s, a = on ? lerp(.2, 1.1, k) : lerp(1.1, 1.5, k); c.translate(p.x - d * (on ? lerp(30, 86, k) : 98), p.y + 6); c.scale(d, 1); c.rotate(-.5 + a * .4); } else { c.translate(p.x - p.dir * (d > 0 ? 0 : 34), p.y + d * 24); c.scale(p.dir * (p.ret ? -1 : 1), 1); } drawLooseArm(c, p.o, U, 'open', d * 3); c.restore(); }
    },
  },
  dalga: {
    def: { dmg: 50, vx: 11, w: 230, h: 330, hits: 6, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 },
    init(p) { p.y = p.y0 = FLOOR - 150; },
    tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 2 === 0) FX.sweat(p.x + p.dir * 70, FLOOR - rnd(150, 300), p.dir, 1); if (p.t % 8 === 0) FX.add({ k: 'fishy', x: p.x, y: p.y - 130, vx: p.dir * rnd(4, 12), vy: rnd(-8, -4), g: .5, floor: FLOOR + rnd(4, 40), life: 60, s: .8 }); },
    draw(c, p) {
      const u = Math.min(1, p.t / 16); c.translate(p.x, FLOOR + 50); c.scale(p.dir, u * 1.08); const t = p.t * .24, w = Math.sin(t) * 9;
      const b = new Path2D(`M-420,0 C-330,-70 -250,-150 -160,${-240 + w} C-110,${-300 + w} -20,${-356 + w} 74,${-318 + w} C130,${-292 + w} 138,${-238 + w} 104,${-216 + w} C98,${-250 + w} 66,${-262 + w} 34,${-244 + w} C-6,-200 10,-110 70,-56 C100,-30 130,-12 160,0 Z`);
      c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = 9; c.stroke(b); const g = c.createLinearGradient(0, -340, 0, 0); g.addColorStop(0, '#8fe6e8'); g.addColorStop(.4, '#1f8fae'); g.addColorStop(1, '#0b3f66'); c.fillStyle = g; c.fill(b);
      c.save(); c.clip(b); c.lineCap = 'round'; for (let i = 0; i < 7; i++) { c.strokeStyle = i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(8,50,90,.4)'; c.lineWidth = 9; c.beginPath(); c.moveTo(-400 + i * 44, 0); c.bezierCurveTo(-280 + i * 40, -110, -170 + i * 34, -230 + i * 12 + w, -20 + i * 14, -300 + i * 14 + w); c.stroke(); } c.restore();
      for (let i = 0; i < 13; i++) { const a = i / 12, x = lerp(-40, 126, a), y = -330 + w + Math.pow(a - .35, 2) * 190 + Math.sin(t * 2 + i) * 6; dot(c, OUT, x, y, 21); } for (let i = 0; i < 13; i++) { const a = i / 12, x = lerp(-40, 126, a), y = -330 + w + Math.pow(a - .35, 2) * 190 + Math.sin(t * 2 + i) * 6; dot(c, i % 3 ? '#ffffff' : '#d6f5f8', x, y, 17); }
      // taka
      c.save(); c.translate(-150, -262 + w); c.rotate(-.5 + Math.sin(t) * .1); c.strokeStyle = OUT; c.lineWidth = 5; const h = new Path2D('M-52,-16 C-30,-6 30,-6 58,-26 C54,4 36,18 0,18 C-30,18 -46,6 -52,-16 Z'); c.stroke(h); c.fillStyle = '#7d1535'; c.fill(h); c.fillStyle = '#3c9fdb'; c.fillRect(-44, -2, 92, 6); c.fillStyle = OUT; c.fillRect(-20, -38, 30, 28); c.fillStyle = '#fff'; c.fillRect(-17, -35, 24, 25); c.fillStyle = '#4a7ea8'; c.fillRect(-12, -30, 13, 9); c.strokeStyle = OUT; c.lineWidth = 3; line(c, 18, -12, 18, -56); c.fillStyle = '#7d1535'; c.fillRect(-10, -56, 28, 9); c.fillStyle = '#3c9fdb'; c.fillRect(-10, -47, 28, 8); c.restore();
    },
  },
  riff: {
    def: { dmg: 34, vx: 16, w: 80, h: 80, kb: 5, st: 24, bs: 14, su: 1, mg: 0, life: 90 },
    init(p) { p.sy = pick(['∫', 'π', 'Σ', '√x', 'dx', '♪', '♫', '∞', 'Δ']); },
    end(p) { FX.ring(p.x, p.y, { col: '#8ab0ff', r1: 80, w: 9 }); FX.add({ k: 'sym', s: p.sy, x: p.x, y: p.y, vx: rnd(-2, 2), vy: -3, life: 30, size: 44 }); },
    draw(c, p) {
      c.translate(p.x, p.y); const r = seeded(p.t >> 1);
      for (const [R, col] of [[46, 'rgba(90,123,255,.35)'], [32, '#5a7bff'], [18, '#fff']]) { c.fillStyle = col; const q = seeded(p.t >> 1); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, k = i % 2 ? .5 : .8 + q() * .5; c.lineTo(Math.cos(a) * R * k, Math.sin(a) * R * k); } c.closePath(); c.fill(); }
      txt(c, p.sy, 0, 1, 34, { w: 700, fill: '#16203c' });
      c.strokeStyle = '#8ab0ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(-p.dir * 20, 0); for (let i = 1; i < 6; i++) c.lineTo(-p.dir * (20 + i * 17), (r() - .5) * 34); c.stroke();
    },
  },
  yer: {                              // yer sarsıntısı dalgası
    def: { dmg: 90, vx: 13, w: 80, h: 70, kb: 8, kd: 1, lvl: 'l', life: 58, su: 1, mg: 0, solid: 0 },
    init(p) { p.y = p.y0 = FLOOR - 30; },
    tick(p) { p.x += p.vx * p.dir; if (p.t % 2 === 0) { FX.add({ k: 'rock', x: p.x, y: FLOOR + rnd(0, 16), h: rnd(40, 86), life: 18, seed: irnd(0, 999) }); FX.dust(p.x, FLOOR + 6, 1); } },
    draw() { },
  },
};
FXD.rock = (c, p, u) => { const h = p.h * Math.sin(Math.min(1, u * 1.6) * Math.PI * .5) * (u > .6 ? 1 - (u - .6) / .4 : 1); c.fillStyle = OUT; poly(c, [p.x - 24, p.y + 4, p.x - 9, p.y - h - 6, p.x + 5, p.y - h * .5, p.x + 13, p.y - h * .85, p.x + 27, p.y + 4]); c.fill(); c.fillStyle = '#8b7f76'; poly(c, [p.x - 19, p.y, p.x - 8, p.y - h, p.x + 4, p.y - h * .42, p.x + 12, p.y - h * .74, p.x + 21, p.y]); c.fill(); c.fillStyle = '#b8aca0'; poly(c, [p.x - 8, p.y - h, p.x + 2, p.y - h * .4, p.x - 4, p.y]); c.fill(); };
