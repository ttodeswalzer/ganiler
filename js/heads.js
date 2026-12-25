'use strict';
/* GANİLER — kafalar. Kafa koordinatı: x ileri (sağ), y: -50 tepe … +50 çene. */

const HW = 4.7;                      // dış kontur
const HEADS = {};

/* ---------- ortak yüz parçaları ---------- */
const FQ = { jx: -19, jy: 22, cx: 17, cw: 10, cy: 50, mx: 33, kx: 37, bx: 35, fx: 31, sx: -38 };
function facePath(o) {
  const q = Object.assign({}, FQ, o), p = new Path2D();
  p.moveTo(q.jx, q.jy);
  p.bezierCurveTo(q.jx + 2, q.jy + 14, q.cx - q.cw - 8, q.cy - 3, q.cx - q.cw * .5, q.cy);
  p.bezierCurveTo(q.cx + q.cw * .4, q.cy + 2.5, q.cx + q.cw + 2, q.cy, q.cx + q.cw + 3, q.cy - 9);
  p.bezierCurveTo(q.mx - 1, q.cy - 15, q.mx + 1, 24, q.mx + 1, 18);
  p.bezierCurveTo(q.kx + 1, 12, q.kx + 1.5, 4, q.kx - 1, -1);
  p.bezierCurveTo(q.kx - 3, -5, q.bx - 2, -8, q.bx, -13);
  p.bezierCurveTo(q.bx + 2.5, -24, q.fx + 4, -36, q.fx - 6, -44);
  p.bezierCurveTo(6, -56, -26, -54, q.sx + 4, -34);
  p.bezierCurveTo(q.sx - 4, -16, q.sx + 2, 6, -28, 14);
  p.closePath();
  return p;
}
function drawFaceBase(c, path, t, ear = [-21, 2, 1]) {
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = OUT; c.lineWidth = HW * 2;
  const e = new Path2D(), s = ear[2];
  e.ellipse(ear[0], ear[1], 7.4 * s, 11 * s, -.18, 0, TAU);
  c.stroke(path); c.stroke(e);
  c.fillStyle = t.b; c.fill(path);
  c.save(); c.clip(path);
  // yan düzlem gölgesi
  c.fillStyle = t.s; c.globalAlpha = .62;
  c.beginPath(); c.moveTo(-60, -60); c.lineTo(-16, -50); c.bezierCurveTo(-8, -26, -9, -10, -4, 4); c.bezierCurveTo(2, 14, 3, 26, 4, 34); c.bezierCurveTo(8, 44, 14, 50, 20, 56); c.lineTo(-60, 60); c.fill();
  c.globalAlpha = .5;
  c.beginPath(); c.moveTo(4, 47); c.quadraticCurveTo(18, 42, 34, 44); c.lineTo(34, 60); c.lineTo(0, 60); c.fill();
  // ışık
  c.fillStyle = t.h; c.globalAlpha = .55;
  oval(c, 20, -30, 13, 7, -.12); c.fill();
  oval(c, 33, 7, 3.4, 5.4, .2); c.fill();
  oval(c, 5, 11, 7, 3.6, -.28); c.fill();
  c.globalAlpha = 1;
  c.restore();
  // kulak
  c.fillStyle = t.b; c.fill(e);
  c.strokeStyle = t.l; c.lineWidth = 1.9; c.beginPath(); c.arc(ear[0] + .6, ear[1] - 1, 4.4 * s, 1.9, 5.4); c.stroke();
  c.fillStyle = t.s; oval(c, ear[0] + 1, ear[1] + 1, 2.4 * s, 4.4 * s, -.1); c.fill();
}

const EXPR = {
  fight: { o: -1, i: 2.5, lid: .74, m: 'frown' },
  flat: { o: 0, i: 0, lid: .66, m: 'line' },
  smirk: { o: -6, i: -5, lid: .72, m: 'smirk', f: [2, -1] },
  shout: { o: -4, i: 3.5, lid: 1.02, m: 'open' },
  grit: { o: -2, i: 3.5, lid: .62, m: 'grit' },
  hurt: { o: 3, i: -5, lid: .5, m: 'grit', wink: 1 },
  ko: { o: 4, i: -4, eyes: 'shut', m: 'slack' },
  smile: { o: -2, i: -3, lid: .8, m: 'grin' },
  laugh: { o: -4, i: -8, eyes: 'arc', m: 'laugh' },
  konus: { o: -2, i: -1, lid: .78, m: 'open' },          // hikâye: konuşurken ağız açık
  uzgun: { o: 3, i: -5, lid: .62, m: 'frown' },
  saskin: { o: -7, i: -6, lid: 1.15, m: 'slack' },
  dizzy: { o: 1, i: -5, eyes: 'spiral', m: 'wavy' },
};
function eye(c, x, y, w, h, o) {
  c.save(); c.translate(x, y);
  if (o.eyes === 'shut' || o.shut) {
    c.strokeStyle = '#1c0f16'; c.lineWidth = 2.8; c.beginPath(); c.moveTo(-w * .5, -.5); c.quadraticCurveTo(0, h * .42, w * .5, -1); c.stroke();
    c.lineWidth = 1.2; line(c, -w * .2, h * .22, -w * .26, h * .5); line(c, w * .18, h * .2, w * .26, h * .46);
  } else if (o.eyes === 'arc') {
    c.strokeStyle = '#1c0f16'; c.lineWidth = 3; c.beginPath(); c.moveTo(-w * .5, h * .3); c.quadraticCurveTo(0, -h * .75, w * .5, h * .25); c.stroke();
  } else if (o.eyes === 'spiral') {
    c.fillStyle = '#fff'; oval(c, 0, 0, w * .56, h * .72); c.fill(); c.strokeStyle = '#1c0f16'; c.lineWidth = 1.7; c.stroke();
    c.beginPath(); for (let a = 0; a < 13; a += .4) { const r = a * w * .035; c.lineTo(Math.cos(a + o.t * .25) * r, Math.sin(a + o.t * .25) * r); } c.stroke();
  } else {
    const op = o.lid, p = new Path2D();
    p.moveTo(-w * .52, h * .12); p.bezierCurveTo(-w * .3, -h * .62 * op, w * .2, -h * .72 * op, w * .52, -h * .05);
    p.bezierCurveTo(w * .3, h * .46, -w * .2, h * .52, -w * .52, h * .12);
    c.save(); c.clip(p);
    c.fillStyle = o.kan ? '#ff8f80' : '#f7f1ea'; c.fillRect(-w, -h, w * 2, h * 2);
    if (o.kan) { c.strokeStyle = '#c80f1c'; c.lineWidth = 1; for (const [a, b] of [[-.5, -.2], [-.5, .15], [.5, -.12], [.5, .2]]) line(c, w * a, h * b, w * a * .3, h * b * .4); }   // kızarmış göz
    const ix = w * (o.look || .12), r = h * .47;
    dot(c, mix(o.iris, '#000000', .45), ix, -h * .05, r); dot(c, o.iris, ix, 0, r * .78); dot(c, '#0b0609', ix, -h * .04, r * .46);
    c.fillStyle = 'rgba(40,14,40,.32)'; c.fillRect(-w, -h, w * 2, h * (1 - .42 * op) - h * .1);
    dot(c, '#fff', ix + r * .34, -h * .2, r * .26);
    c.restore();
    c.strokeStyle = '#1c0f16'; c.lineWidth = 2.9;
    c.beginPath(); c.moveTo(-w * .56, h * .16); c.bezierCurveTo(-w * .3, -h * .64 * op, w * .2, -h * .74 * op, w * .56, -h * .06); c.stroke();
    c.lineWidth = 1; c.globalAlpha = .7;
    c.beginPath(); c.moveTo(-w * .3, h * .42); c.quadraticCurveTo(w * .05, h * .58, w * .42, h * .22); c.stroke(); c.globalAlpha = 1;
  }
  c.restore();
}
function brow(c, col, x1, y1, x2, y2, th) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 2.6;
  c.beginPath(); c.moveTo(x1, y1 + th * .15);
  c.quadraticCurveTo(mx, my - th * .7, x2, y2 - th * .42);
  c.lineTo(x2 + .6, y2 + th * .5);
  c.quadraticCurveTo(mx, my + th * .55, x1, y1 + th * .15);
  c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = col; c.lineWidth = 1; c.stroke();
}
function nose(c, t, s = 1, hook = 0) {
  c.save(); c.translate(24, 2); c.scale(s, s); c.translate(-24, -2);
  c.fillStyle = t.s; c.globalAlpha = .5;
  c.beginPath(); c.moveTo(17.6, -8); c.bezierCurveTo(16.6, 2, 12.6, 9, 13.4, 14); c.bezierCurveTo(17, 18.4, 25, 18.4, 29, 15); c.bezierCurveTo(23, 12, 19.6, 2, 20, -8); c.fill();
  c.fillStyle = t.h; c.globalAlpha = .75; oval(c, 26.4 + hook * .4, 9.4, 2.4, 3.6, .1); c.fill();
  c.globalAlpha = .4; oval(c, 21.4 + hook * .3, 0, 1.2, 5, -.22); c.fill(); c.globalAlpha = 1;
  c.strokeStyle = t.l; c.lineWidth = 2.3 / s;
  c.beginPath(); c.moveTo(20.6, -9.6);
  if (hook) c.bezierCurveTo(24.6 + hook * .5, -5, 29.4 + hook, 3, 30.4 + hook * .7, 10.6); else c.bezierCurveTo(21.4, -2, 27.4, 4.6, 30, 11);
  c.bezierCurveTo(31 + hook * .5, 16.6, 25.4, 18.8, 20.8, 17.6); c.stroke();
  c.beginPath(); c.moveTo(16.8, 17); c.bezierCurveTo(12.6, 16.6, 12.4, 11, 16.2, 9.6); c.stroke();
  c.fillStyle = '#2a0f18'; oval(c, 20.4, 16.9, 2.5, 1.2, .1); c.fill();
  c.restore();
}
function mouth(c, type, t, o = {}) {
  c.save(); c.translate(0, o.dy || 0);
  const lip = mix(t.b, '#8c3a34', o.lip === undefined ? .3 : o.lip), dark = '#4a0d1c', w = '#fbf6ea';
  c.strokeStyle = '#2a0f18'; c.lineWidth = 2.5;
  const P = d => new Path2D(d);
  if (type === 'line' || type === 'frown' || type === 'smirk') {
    const y = type === 'line' ? [30, 29.6, 30] : type === 'frown' ? [32, 27.4, 31] : [29, 33.4, 25];
    if (!o.bearded) { c.strokeStyle = lip; c.lineWidth = 4; c.beginPath(); c.moveTo(12, 33.4); c.quadraticCurveTo(20, 35.6, 27, 33); c.stroke(); c.strokeStyle = '#2a0f18'; c.lineWidth = 2.5; }
    c.beginPath(); c.moveTo(8, y[0]); c.quadraticCurveTo(19, y[1], 30.5, y[2]); c.stroke();
    if (type === 'smirk') { c.lineWidth = 1.6; c.beginPath(); c.arc(31.6, 24.6, 3, -.8, 1.4); c.stroke(); }
  } else if (type === 'open' || type === 'laugh') {
    const p = type === 'open' ? P('M7,26 C12,21.5 26,20.5 31.5,24.5 C33.5,32 30,44 20,44.5 C10,44.5 5.5,35 7,26 Z') : P('M3,22 C12,26 26,25 35,18.5 C36,34 30,46.5 19,46.5 C8,46.5 3,34 3,22 Z');
    c.fillStyle = dark; c.fill(p);
    c.save(); c.clip(p);
    c.fillStyle = '#c8525c'; oval(c, 20, 45, 9, 7); c.fill();
    c.fillStyle = w; c.beginPath(); if (type === 'open') { c.moveTo(5, 20); c.lineTo(34, 18); c.lineTo(33, 27); c.quadraticCurveTo(20, 30.5, 6, 29); } else { c.moveTo(2, 18); c.lineTo(38, 14); c.lineTo(35, 25.5); c.quadraticCurveTo(20, 33, 3, 28.5); } c.fill();
    if (type === 'open') { c.beginPath(); c.moveTo(9, 46); c.lineTo(10, 40.5); c.quadraticCurveTo(20, 42.4, 29, 39.5); c.lineTo(31, 46); c.fill(); }
    c.strokeStyle = 'rgba(60,20,30,.35)'; c.lineWidth = .9; for (let x = 9; x < 34; x += 5) line(c, x, 18, x + .3, 30);
    if (o.gap) { c.fillStyle = dark; c.fillRect(18, 18, 5, 13); }
    c.restore();
    c.stroke(p);
  } else if (type === 'grit' || type === 'grin') {
    const p = type === 'grit' ? P('M7.5,27 C14,23.8 26,23.6 31.5,26 C32,30 31,33.6 29.5,35 C24,37.8 13,38 8.4,35.6 C7,33 6.8,29.6 7.5,27 Z') : P('M5,25.5 C14,29.5 26,28 33.5,21.5 C33.5,31 28,38.6 19,38.6 C10,38.6 5.5,33 5,25.5 Z');
    c.fillStyle = w; c.fill(p); c.save(); c.clip(p);
    c.strokeStyle = 'rgba(60,20,30,.5)'; c.lineWidth = 1.1;
    for (let x = 11; x < 33; x += 4.6) line(c, x, 20, x + .4, 40);
    c.lineWidth = 1.5; c.beginPath(); c.moveTo(4, type === 'grit' ? 31 : 32.6); c.quadraticCurveTo(20, type === 'grit' ? 31.6 : 36, 36, type === 'grit' ? 30.4 : 30); if (type === 'grit') c.stroke();
    if (o.gap) { c.fillStyle = dark; c.fillRect(17.4, 20, 4.8, 12); }
    c.restore(); c.stroke(p);
  } else if (type === 'slack') {
    const p = P('M10,29 C15,25.5 25,25.5 28.5,28.4 C29.5,34 26,39.6 19.4,39.6 C13,39.6 9.4,35 10,29 Z');
    c.fillStyle = dark; c.fill(p); c.stroke(p);
    c.fillStyle = '#d8636c'; c.beginPath(); c.moveTo(15, 33); c.bezierCurveTo(14, 42, 17, 47, 21, 46.4); c.bezierCurveTo(25, 46, 25.4, 39, 24.4, 33); c.closePath(); c.fill(); c.lineWidth = 1.7; c.stroke();
    if (o.gap) { c.fillStyle = w; c.fillRect(13, 27.6, 3.4, 3.4); }
  } else if (type === 'wavy') {
    c.beginPath(); c.moveTo(7, 31); c.bezierCurveTo(11, 26, 14, 36, 19, 31); c.bezierCurveTo(23, 26, 27, 35, 31, 29); c.stroke();
  }
  c.restore();
}

/* yüz ifadesi: q = { iris, brow, bth, nose, hook, eN, eF, lid, map, bearded, dy } */
function drawFace(c, A, q) {
  const t = tone(A.pal.skin), name = (q.map && q.map[A.p.ex]) || A.p.ex, e = EXPR[name] || EXPR.fight;
  const n = q.eN || [6, -5, 18, 12], f = q.eF || [27.4, -5, 12.4, 11.4];
  const blink = A.blink < 0 && !e.eyes, lid = (e.lid || .7) * (q.lid || 1);
  // göz çukuru
  c.fillStyle = t.s; c.globalAlpha = .5; oval(c, n[0], n[1] - 1, n[2] * .72, n[3] * .72); c.fill(); oval(c, f[0], f[1] - 1, f[2] * .7, f[3] * .74); c.fill(); c.globalAlpha = 1;
  const o = { iris: A.pal.kizil || A.pal.metal ? '#e0101c' : q.iris, kan: A.pal.kizil || A.pal.metal, lid, eyes: e.eyes, t: A.t, look: q.look };
  eye(c, n[0], n[1], n[2], n[3], Object.assign({}, o, { shut: blink || e.wink || A.bruised && !e.eyes }));
  eye(c, f[0], f[1], f[2], f[3], Object.assign({}, o, { shut: blink }));
  const fo = e.f ? e.f[0] : e.o, fi = e.f ? e.f[1] : e.i, bt = q.bth || 5, by = q.by || 0;
  brow(c, q.brow, n[0] - n[2] * .66, n[1] - 9 + e.o + by, n[0] + n[2] * .5, n[1] - 7.4 + e.i + by, bt);
  brow(c, q.brow, f[0] + f[2] * .62, f[1] - 9 + fo + by, f[0] - f[2] * .46, f[1] - 7.4 + fi + by, bt * .9);
  if (name === 'fight' || name === 'shout' || name === 'grit') { c.strokeStyle = t.l; c.lineWidth = 1.5; c.globalAlpha = .6; line(c, 18.4, -13, 19.6, -8.4); line(c, 22.4, -13, 21.8, -8.6); c.globalAlpha = 1; }
  nose(c, t, q.nose || 1, q.hook || 0);
  // yanak çizgisi
  if (e.m === 'open' || e.m === 'grit' || e.m === 'laugh' || e.m === 'grin') { c.strokeStyle = t.l; c.lineWidth = 1.5; c.globalAlpha = .55; c.beginPath(); c.moveTo(13, 15); c.quadraticCurveTo(4, 20, 2.6, 29); c.stroke(); c.globalAlpha = 1; }
  if (q.beard) q.beard(c, A, e.m);
  mouth(c, e.m, t, { bearded: q.bearded, dy: q.dy, gap: A.bruised, lip: q.lip });
  if (A.bruised) bruises(c, A, n, f);
}
function bruises(c, A, n, f) {
  c.fillStyle = 'rgba(96,24,110,.5)'; oval(c, n[0], n[1] + 1, 14, 10.5, .05); c.fill();
  c.fillStyle = 'rgba(190,40,70,.42)'; oval(c, n[0] - 1, n[1] + 5, 11, 5, .1); c.fill();
  c.strokeStyle = '#1c0f16'; c.lineWidth = 3; c.beginPath(); c.moveTo(n[0] - 9, n[1] + 1); c.quadraticCurveTo(n[0], n[1] + 3, n[0] + 9, n[1]); c.stroke();
  c.fillStyle = 'rgba(200,50,70,.4)'; oval(c, 33, 12, 5, 7, .2); c.fill();
  // burun kanaması
  c.strokeStyle = '#a3121f'; c.lineWidth = 3; c.beginPath(); c.moveTo(22.5, 18); c.quadraticCurveTo(23.6, 22, 22.4, 26); c.stroke();
  // yara bandı
  c.save(); c.translate(-1, 17); c.rotate(-.5); c.fillStyle = '#e8c79a'; c.strokeStyle = '#6d4a2c'; c.lineWidth = 1.2; rr(c, -9, -3.6, 18, 7.2, 3); c.fill(); c.stroke(); c.fillStyle = '#f5e2c4'; c.fillRect(-3.4, -3, 6.8, 6); c.restore();
  // alında çizik
  c.strokeStyle = '#a3121f'; c.lineWidth = 1.7; line(c, 14, -32, 25, -26); line(c, 17, -34.5, 28, -28.6);
}

/* ---------- saç yardımcıları ---------- */
function hairFill(c, path, t, strands, w = 2) {
  c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(path);
  c.fillStyle = t.b; c.fill(path);
  if (strands) {
    c.save(); c.clip(path); c.lineCap = 'round';
    for (const s of strands) { c.strokeStyle = s[1] ? t.h : t.s; c.globalAlpha = s[1] ? .85 : 1; c.lineWidth = s[2] || w; c.stroke(new Path2D(s[0])); }
    c.restore();
  }
}
function hairTube(c, pts, w, t, o = {}) {
  if (o.wave) pts = pts.map((p, i) => i < 1 ? p : [p[0] + Math.sin(i * 1.9 + (o.ph || 0)) * o.wave, p[1]]);
  tube(c, pts, w);
  c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke();
  c.fillStyle = o.dark ? t.s : t.b; c.fill();
  c.save(); c.clip(); c.lineCap = 'round';
  const N = pts.length;
  for (const k of o.str || [-.62, -.25, .15, .5, .8]) {
    const q = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] + (b[1] - a[1]) / l * w[i] * k, p[1] - (b[0] - a[0]) / l * w[i] * k]; });
    smooth(c, q, false); c.strokeStyle = k > 0 && k < .7 ? t.h : t.s; c.globalAlpha = k > 0 ? .7 : 1; c.lineWidth = o.lw || 2.6; c.stroke();
  }
  c.restore();
}
const ch0 = (A, id, fb) => A.chain(id) || fb;

/* ---------- keçi sakal + bıyık ---------- */
const GOATEE = new Path2D('M20,19.5 C12,19 5,22.5 2.4,29 C1.4,36 2.4,45 8,52.5 C13,59.5 25,59.5 30,52 C34,45 35,34 34.4,25 C31,20.5 26,19.8 20,19.5 Z');
function goatee(c, col, m, t, full = 1) {
  const h = tone(col);
  c.fillStyle = OUT; c.globalAlpha = .9; c.lineWidth = 2.2; c.strokeStyle = h.l; c.stroke(GOATEE); c.globalAlpha = 1;
  c.fillStyle = h.b; c.fill(GOATEE);
  c.save(); c.clip(GOATEE); c.strokeStyle = h.h; c.globalAlpha = .55; c.lineWidth = 1.3;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(6 + i * 4, 40); c.quadraticCurveTo(8 + i * 3.4, 48, 12 + i * 2.6, 57); c.stroke(); }
  c.beginPath(); c.moveTo(18, 21); c.quadraticCurveTo(9, 22, 4.6, 30); c.moveTo(24, 21); c.quadraticCurveTo(30, 22, 33, 28); c.stroke();
  c.restore();
  if (m === 'frown' || m === 'line' || m === 'smirk' || m === 'wavy') {
    c.fillStyle = mix(t.b, '#a8323c', .3); c.beginPath(); c.moveTo(8.4, 30); c.quadraticCurveTo(19, 24.6, 30.6, 28.6); c.quadraticCurveTo(28, 36.4, 19.6, 36.4); c.quadraticCurveTo(11, 36, 8.4, 30); c.fill();
  }
  if (full) { c.fillStyle = t.b; oval(c, 9.4, 40.4, 3.2, 1.7, .55); c.fill(); oval(c, 29, 39.6, 2.4, 1.5, -.6); c.fill(); }
}

/* ================= METE ================= */
{
  const face = facePath({ jy: 24, cw: 11 });
  const hair = new Path2D('M34,-29 C27,-33 17,-36 9,-35 C1,-33 -6,-27 -10,-18 C-12,-11 -14,-5 -18,-6 C-23,-8 -26,2 -26,12 C-30,24 -40,32 -51,30 C-46,24 -46,16 -47,8 C-54,-3 -55,-22 -49,-36 C-42,-54 -22,-68 2,-68 C15,-72 32,-70 42,-59 C45,-52 42,-45 38,-41 C39,-37 37,-32 34,-29 Z');
  const lock = new Path2D('M24,-42 C33,-39 40,-29 37,-15 C34,-24 29,-31 19,-35 Z');
  const st = [['M34,-40 C18,-56 -14,-56 -36,-32', 0, 3], ['M36,-50 C16,-66 -20,-62 -44,-36', 1, 2.6], ['M22,-38 C6,-44 -14,-38 -26,-18', 0, 2.6], ['M12,-38 C0,-38 -14,-28 -20,-10', 1, 2], ['M-22,-22 C-32,-10 -34,8 -44,24', 0, 2.8], ['M-30,-26 C-42,-10 -40,8 -47,22', 1, 2.2], ['M28,-62 C10,-70 -18,-68 -38,-50', 0, 2.4]];
  HEADS.mete = {
    back(c, A) { const t = tone(A.pal.hair), n = ch0(A, 'b', [[-28, 2], [-33, 19], [-39, 36], [-46, 52]]); hairTube(c, [[-16, -18], ...n], [18, 22, 21, 16, 4], t, { wave: 2, str: [-.7, -.4, -.1, .25, .6] }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      drawFaceBase(c, face, t, [-20, 3, 1]);
      dot(c, '#e8e8f0', -21, 13, 2.2);                                  // küpe
      drawFace(c, A, { iris: '#5a3a22', brow: A.pal.hair, bth: 5.6, bearded: 1, beard: (c, A, m) => goatee(c, A.pal.hair, m, t) });
      hairFill(c, hair, h, st); hairFill(c, lock, h);
      c.fillStyle = h.b; c.fill(hair);
      c.save(); c.clip(hair); for (const s of st) { c.strokeStyle = s[1] ? h.h : h.s; c.lineWidth = s[2]; c.stroke(new Path2D(s[0])); } c.restore();
    },
  };
}

/* ================= OMAR ================= */
{
  // hacimli, dalgalı siyah saç; perçem alna düşer, kulağın üstünü örter
  const face = facePath({ jx: -20, jy: 24, cw: 11, cy: 50, mx: 34, kx: 37.5, bx: 36, sx: -39 });
  const hair = new Path2D('M39,-16 C35,-18 31,-22 29,-28 L24,-20 C20,-26 19,-30 19,-33 C14,-24 6,-19 -3,-18 L2,-25 C-5,-22 -11,-16 -13,-7 L-18,-12 L-20,-3 L-27,-7 L-30,3 L-38,2 C-46,-2 -50,-10 -49,-18 L-57,-20 C-54,-26 -56,-32 -54,-38 L-60,-44 C-52,-46 -52,-54 -46,-60 L-48,-69 C-38,-66 -32,-74 -24,-76 L-22,-84 C-14,-78 -4,-84 6,-82 L12,-88 C16,-80 28,-82 34,-74 L43,-75 C42,-67 50,-60 50,-52 L57,-47 C50,-42 52,-34 48,-28 L50,-20 C46,-20 42,-17 39,-16 Z');
  const st = [['M29,-30 C36,-44 30,-58 14,-66', 0, 3.2], ['M19,-34 C24,-50 10,-62 -8,-66', 1, 3.2], ['M4,-24 C16,-38 4,-54 -16,-56', 0, 3.2], ['M-12,-12 C0,-28 -10,-46 -32,-48', 1, 3.2], ['M-20,-6 C-14,-20 -26,-34 -44,-32', 0, 2.8], ['M-31,0 C-28,-12 -36,-20 -48,-20', 1, 2.6], ['M46,-32 C48,-50 34,-66 20,-72', 1, 2.8], ['M-4,-74 C-20,-74 -34,-66 -42,-54', 0, 2.6], ['M40,-22 C44,-34 40,-44 34,-50', 0, 2.6]];
  HEADS.omar = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      drawFaceBase(c, face, t, [-21, 5, 1.02]);
      c.save(); c.clip(face); c.fillStyle = A.pal.hair; c.globalAlpha = .16; c.beginPath(); c.moveTo(-24, 14); c.quadraticCurveTo(-4, 34, 8, 34); c.lineTo(42, 34); c.lineTo(42, 62); c.lineTo(-28, 62); c.fill(); c.restore();   // çene boyunca kirli sakal
      drawFace(c, A, {
        iris: '#4a2c18', brow: A.pal.hair, bth: 7.2, nose: 1.12, lid: .74, bearded: 1, map: { fight: 'smirk' }, eN: [6, -5, 17, 11.4], eF: [27.6, -5, 11.4, 10.6],
        beard: c => {                                                      // ince bıyık, dudak altı tutam, kısa çene sakalı
          c.fillStyle = h.b; c.strokeStyle = h.l; c.lineWidth = 1.2;
          for (const d of ['M21,20.8 C13,19.6 5,23 1.6,30 C8,27.4 14,26 20.6,25.4 C27,26 31,27 35,30 C34.4,24.4 28,20.8 21,20.8 Z', 'M16.6,39.6 C19,38.8 23,38.8 25,39.6 L23.4,44 L18.6,44 Z', 'M3,44 C9,48 13,46.6 20,46.4 C27,46.4 31,46.6 35,42.6 C35,51 31,57.6 21,58 C11,58 4,53 3,44 Z']) { const p = new Path2D(d); c.fill(p); c.stroke(p); }
        },
      });
      hairFill(c, hair, h, st);
    },
  };
}

/* ================= ANIL ================= */
{
  const face = facePath({ jx: -20, jy: 24, cw: 12, cy: 49, mx: 34, kx: 38, bx: 36 });
  const hair = new Path2D('M35,-30 C30,-31 27,-35 23,-33 C18,-31 14,-36 9,-34 C3,-32 -2,-34 -6,-29 C-10,-24 -10,-16 -12,-10 L-13,6 L-20,4 L-21,-9 C-27,-11 -31,-5 -33,6 C-41,2 -44,-6 -43,-14 C-50,-18 -49,-28 -45,-32 C-51,-40 -44,-50 -38,-51 C-38,-61 -27,-66 -20,-62 C-15,-71 -3,-71 2,-65 C9,-73 21,-70 24,-63 C33,-67 43,-59 41,-51 C48,-45 44,-34 35,-30 Z');
  const st = [['M30,-36 C32,-46 24,-56 14,-54', 1, 3], ['M22,-36 C20,-48 8,-56 -4,-52', 0, 3], ['M10,-36 C4,-48 -10,-52 -20,-46', 1, 3], ['M-2,-34 C-10,-44 -24,-44 -32,-36', 0, 3], ['M-10,-24 C-18,-34 -32,-32 -40,-22', 1, 2.8], ['M-16,-14 C-24,-20 -34,-16 -40,-6', 0, 2.8], ['M36,-44 C38,-54 32,-60 24,-60', 0, 2.6], ['M4,-60 C-4,-66 -14,-64 -18,-58', 1, 2.6]];
  HEADS.anil = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      drawFaceBase(c, face, t, [-21, 3, 1.1]);
      // kirli sakal + çil
      c.save(); c.clip(face); c.fillStyle = A.pal.hair; c.globalAlpha = .3;
      c.beginPath(); c.moveTo(-26, 4); c.lineTo(-10, 8); c.quadraticCurveTo(0, 26, 8, 24); c.quadraticCurveTo(20, 18, 32, 22); c.lineTo(42, 14); c.lineTo(40, 60); c.lineTo(-30, 60); c.fill();
      c.restore(); c.globalAlpha = .75;
      for (const f of [[-1, 8], [3, 10.5], [7, 8.4], [1, 13], [9.6, 11.4], [34, 8], [32.4, 11]]) dot(c, mix(t.b, '#b4501e', .65), f[0], f[1], 1.05);
      c.globalAlpha = 1;
      drawFace(c, A, { iris: '#2f8f8a', brow: mix(A.pal.hair, '#7a2c08', .35), bth: 6.4, nose: 1.22, hook: 3.4, lid: 1, dy: 1.8 });
      if (A.pal.kel) {                                   // hikâyenin başı: saçkıran. Kaş ve sakal duruyor, tepede birkaç tutam kök
        c.save(); c.clip(face); c.fillStyle = 'rgba(255,248,232,.5)'; oval(c, 2, -40, 18, 6.4, -.1); c.fill(); c.fillStyle = A.pal.hair; c.globalAlpha = .28; oval(c, -30, -14, 9, 13, .2); c.fill();
        const R = seeded(4); c.globalAlpha = .7; for (let i = 0; i < 26; i++) c.fillRect(-40 + R() * 20, -30 + R() * 28, 1.4, 2.2); c.restore(); return;
      }
      hairFill(c, hair, h, st);
    },
  };
}

/* ================= BORA ================= */
{
  const face = facePath({ jx: -16, jy: 22, cx: 18, cw: 8, cy: 53, mx: 31, kx: 34.5, bx: 33.5, fx: 30, sx: -35 });
  const cap = new Path2D('M15,-46 C5,-43 -6,-34 -9,-18 C-11,-6 -10,8 -9,20 L-34,24 C-48,8 -52,-18 -46,-38 C-38,-58 -14,-68 12,-65 C32,-64 45,-50 46,-28 C47,-14 46,2 45,16 L36,14 C38,-6 36,-26 26,-38 C22,-42 18,-45 15,-46 Z');
  const st = [['M14,-52 C-6,-52 -24,-36 -26,-6 C-27,6 -26,14 -24,24', 0, 2.6], ['M12,-58 C-14,-60 -36,-40 -37,-6 C-38,8 -36,16 -34,24', 1, 2.6], ['M14,-48 C0,-46 -14,-32 -16,-8 L-16,24', 1, 2], ['M18,-54 C32,-50 40,-36 41,-14 L41,16', 0, 2.4], ['M10,-63 C-20,-64 -44,-44 -44,-10', 0, 2.4]];
  HEADS.bora = {
    back(c, A) { const t = tone(A.pal.hair), n = ch0(A, 'b', [[-26, 0], [-29, 20], [-31, 40], [-32, 60], [-33, 80], [-33, 98]]); hairTube(c, [[-12, -20], ...n], [16, 19, 19, 18, 16, 12, 3], t, { dark: 1 }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      const f = ch0(A, 'f', [[40, 8], [41, 26], [41, 44], [40, 60], [38, 76]]);
      hairTube(c, f, [5, 6.5, 6.5, 5, 1.5], h, { str: [-.3, .4] });
      drawFaceBase(c, face, t, [-18, 3, .9]);
      drawFace(c, A, {
        iris: '#6a7f4a', brow: mix(A.pal.hair, '#20100a', .3), bth: 4, nose: 1.05, hook: 1.5, lid: .84, by: -3.4, bearded: 1, map: { fight: 'flat' }, eN: [6.5, -4, 15, 10], eF: [27.4, -4, 10.6, 9.6],
        beard: (c, A, m) => {             // Mikael usulü bıyık + çene sakalı
          const k = mix(A.pal.hair, '#2a140a', .25), b = tone(k);
          c.fillStyle = b.b; c.strokeStyle = b.l; c.lineWidth = 1.2;
          const chin = new Path2D('M9,41 C9,50 13,59 20,59 C27,59 31,50 30.6,40 C26,38.6 14,38.6 9,41 Z'); c.fill(chin); c.stroke(chin);
          const mu = new Path2D('M21,19.6 C13,19 5,23 2.6,32 C7,28.6 12,27.4 20,26.6 C27,27 30,28 33.4,31 C33.4,24 29,19.8 21,19.6 Z'); c.fill(mu); c.stroke(mu);
          c.fillRect(17.6, 36, 4.4, 5);
        },
      });
      if (A.pal.metal) { c.fillStyle = '#0c0a10'; for (const p of ['M-6,6 L2,8 L-1,30 Z', 'M4,8 L13,8 L8,36 Z', 'M24,7 L31,7 L29,30 Z', 'M-6,-14 L2,-15 L-4,-32 Z', 'M24,-15 L31,-14 L30,-30 Z']) c.fill(new Path2D(p)); }   // öfke: black metal boyası
      glasses(c, A);
      hairFill(c, cap, h, st);
      const n = ch0(A, 'n', [[-20, 16], [-20, 36], [-20, 54], [-19, 72], [-18, 88]]);
      hairTube(c, [[-21, -6], ...n], [11, 12.5, 12.5, 11.5, 9, 2.4], h);
    },
  };
}
function glasses(c, A) {
  const F = '#2a2a34';
  c.save(); if (A.p.ex === 'ko' || A.bruised) { c.translate(4, 3); c.rotate(.14); }
  c.fillStyle = 'rgba(196,228,246,.24)'; oval(c, 6.6, -3.6, 13.2, 13.4); c.fill(); oval(c, 28.4, -3.6, 9.2, 13); c.fill();
  c.save(); oval(c, 6.6, -3.6, 13.2, 13.4); c.clip(); c.fillStyle = 'rgba(255,255,255,.55)'; poly(c, [-6, -4, 2, -18, 6.4, -18, -3, 0]); c.fill(); c.restore();
  c.save(); oval(c, 28.4, -3.6, 9.2, 13); c.clip(); c.fillStyle = 'rgba(255,255,255,.5)'; poly(c, [20, -3, 26, -18, 29, -18, 22, 1]); c.fill(); c.restore();
  c.strokeStyle = F; c.lineWidth = 2.9; oval(c, 6.6, -3.6, 13.2, 13.4); c.stroke(); oval(c, 28.4, -3.6, 9.2, 13); c.stroke();
  c.strokeStyle = '#c9ccd8'; c.lineWidth = 1; c.beginPath(); c.ellipse(6.6, -3.6, 13.2, 13.4, 0, 3.6, 5.2); c.stroke();
  c.strokeStyle = F; c.lineWidth = 2.6; line(c, 19, -5.4, 20, -5.4); line(c, -6.4, -5.6, -20, -4.6);
  if (A.bruised) { c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 1.3; line(c, 2, -14, 8, -3); line(c, 8, -3, 4, 8); line(c, 8, -3, 17, -1); }
  c.restore();
}

/* ================= İLKER ABİ ================= */
{
  // krem bere, uzun açık dalgalı saç, bıyık, dolu sakal, güneş gözlüğü.
  // pal.kizil (zazadan sonra): gözlük berenin üstüne kalkar, kızarmış gözler görünür
  const face = facePath({ jx: -21, jy: 24, cw: 13, cy: 49, mx: 35, kx: 38.5, bx: 37, sx: -39 });
  const yan = new Path2D('M-4,-34 C-12,-20 -12,0 -11,20 L-36,28 C-52,10 -54,-18 -46,-36 Z');
  const sakal = new Path2D('M-22,4 C-26,22 -23,40 -12,53 C-4,64 6,71 17,71 C30,71 38,60 40,46 C41,32 40,20 37,9 C36,15 34,19 30,21 C24,18 14,18 8,21 C0,23 -6,19 -10,10 C-13,5 -18,1 -22,4 Z');
  const kubbe = new Path2D('M44,-30 C46,-62 24,-80 -4,-78 C-34,-76 -52,-54 -49,-22 C-22,-30 16,-34 44,-30 Z'), kivrim = new Path2D('M46,-34 C46,-28 45,-21 42,-19 C14,-23 -20,-20 -46,-9 C-52,-12 -54,-20 -53,-26 C-24,-37 16,-41 46,-34 Z');
  const gozluk = (c, dy) => {
    c.save(); c.translate(0, dy); const L = [new Path2D('M-9,-12 C0,-14 12,-13 17,-11 C19,0 14,12 5,12 C-5,12 -11,0 -9,-12 Z'), new Path2D('M22,-11 C27,-13 35,-13 39,-10 C40,1 35,11 29,11 C23,11 21,0 22,-11 Z')];
    c.strokeStyle = '#0c0b10'; c.lineWidth = 4.4; line(c, 14, -10, 24, -10); line(c, -8, -9, -26, -5);
    for (const p of L) { c.fillStyle = '#15141c'; c.fill(p); c.save(); c.clip(p); c.strokeStyle = 'rgba(150,180,220,.5)'; c.lineWidth = 3.6; line(c, -6, 8, 8, -16); line(c, 24, 8, 36, -14); c.restore(); c.strokeStyle = '#0c0b10'; c.lineWidth = 3.4; c.stroke(p); } c.restore();
  };
  HEADS.ilker = {
    back(c, A) { const n = ch0(A, 'b', [[-28, -4], [-32, 16], [-36, 36], [-39, 56], [-42, 76], [-44, 96]]); hairTube(c, [[-10, -20], ...n], [20, 29, 32, 32, 29, 22, 6], tone(A.pal.hair), { dark: 1, wave: 6, str: [-.75, -.45, -.12, .2, .55] }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), b = tone(A.pal.bere), kz = A.pal.kizil;
      hairTube(c, ch0(A, 'f', [[38, 0], [41, 16], [42, 32], [41, 48], [40, 64]]), [8, 10, 10, 8, 2.4], h, { wave: 4, str: [-.3, .4] });   // yüzün öbür yanından inen tutam
      drawFaceBase(c, face, t, [-21, 3, 1]);
      drawFace(c, A, {
        iris: '#3f6f9a', brow: mix(A.pal.hair, '#160a06', .3), bth: 8, nose: 1.14, lid: .86, by: 1.6, bearded: 1, eN: [6.4, -4, 16.5, 11], eF: [27.8, -4, 11.6, 10.4],
        beard: c => {
          c.fillStyle = h.b; c.strokeStyle = h.l; c.lineWidth = 1.6; c.fill(sakal); c.stroke(sakal);
          c.save(); c.clip(sakal); c.lineWidth = 2.2; for (let i = 0; i < 10; i++) { c.strokeStyle = i % 2 ? h.h : h.s; c.beginPath(); c.moveTo(-20 + i * 6.6, 14 + Math.abs(i - 5) * -1.6); c.quadraticCurveTo(-17 + i * 6.4, 40, -4 + i * 4.8, 74); c.stroke(); } c.restore();
          const mu = new Path2D('M21,18 C12,17 2,22 -3,36 C5,31 11,29 20,28 C28,28 33,30 38,35 C38,24 31,18 21,18 Z'); c.fillStyle = h.b; c.fill(mu); c.strokeStyle = h.l; c.lineWidth = 1.5; c.stroke(mu);
          c.strokeStyle = h.h; c.lineWidth = 1.5; c.beginPath(); c.moveTo(17, 20.6); c.quadraticCurveTo(7, 22, 1, 31); c.moveTo(25, 20.6); c.quadraticCurveTo(32, 22, 35, 29); c.stroke();
        },
      });
      if (!kz) gozluk(c, 0);
      hairFill(c, yan, h, [['M-10,-30 C-20,-10 -20,8 -18,24', 0, 2.8], ['M-24,-30 C-34,-10 -32,10 -28,26', 1, 2.8], ['M-38,-28 C-46,-10 -42,6 -36,20', 0, 2.4]]);
      const n = ch0(A, 'n', [[-19, 12], [-19, 33], [-19, 54], [-19, 75], [-19, 95]]); hairTube(c, [[-24, -8], ...n], [16, 21, 23, 21, 16, 4], h, { wave: 6, ph: 1 });
      for (const p of [kubbe, kivrim]) { c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(p); c.fillStyle = p === kubbe ? b.b : b.h; c.fill(p); }
      c.save(); c.clip(kubbe); c.strokeStyle = b.s; c.lineWidth = 1.6; c.globalAlpha = .6; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-46 + i * 11, -26); c.quadraticCurveTo(-34 + i * 8.4, -56, -4 + (i - 4) * 2, -80); c.stroke(); } c.restore();
      c.save(); c.clip(kivrim); c.strokeStyle = b.s; c.lineWidth = 1.5; c.globalAlpha = .7; for (let i = 0; i < 19; i++) line(c, -52 + i * 5.4, -6, -51 + i * 5.4, -42); c.restore();
      if (kz) gozluk(c, -42);
    },
  };
}

/* ================= UĞUR ================= */
{
  const face = new Path2D('M-29,-48 L30,-48 C36,-48 38,-46 38,-40 L38,-14 C36,-9 36.6,-6 38,-2 L38,40 C38,48 35,51 28,51 L-13,51 C-21,51 -25,47 -25,40 L-25,16 L-36,12 L-36,-40 C-36,-46 -35,-48 -29,-48 Z');
  const hair = new Path2D('M39,-33 L-11,-33 L-12,-20 L-14,-2 L-20,-2 L-21,-10 L-31,-10 L-32,10 L-41,8 C-44,-10 -44,-30 -43,-54 C-43,-61 -40,-64 -33,-64 L32,-64 C40,-64 43,-61 43,-54 L42,-37 C42,-34 41,-33 39,-33 Z');
  const st = [['M-42,-58 L42,-58', 1, 3], ['M-30,-62 L-30,-36', 0, 2.2], ['M-18,-62 L-18,-36', 0, 2.2], ['M-6,-62 L-6,-36', 0, 2.2], ['M6,-62 L6,-36', 0, 2.2], ['M18,-62 L18,-36', 0, 2.2], ['M30,-62 L30,-36', 0, 2.2], ['M-38,-30 L-38,6', 0, 2.4]];
  HEADS.ugur = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      if (A.cube) { drawCubeHead(c, A); return; }
      drawFaceBase(c, face, t, [-23, 4, 1.05]);
      c.save(); c.clip(face); c.fillStyle = A.pal.hair; c.globalAlpha = .13; c.fillRect(-30, 22, 80, 40); c.restore();
      drawFace(c, A, { iris: '#4a3422', brow: A.pal.hair, bth: 5.4, nose: 1.02, lid: .92, by: -2.6, map: { fight: 'flat', smile: 'flat', grit: 'flat', shout: 'flat' }, eN: [6, -4, 14, 9.6], eF: [27.4, -4, 10.4, 9.2] });
      c.strokeStyle = t.l; c.globalAlpha = .5; c.lineWidth = 1.6; line(c, 14, 45, 24, 45); c.globalAlpha = 1;
      hairFill(c, hair, h, st);
    },
  };
}
// Küp Kafa: kafası beton bloğa dönüşür
function drawCubeHead(c, A) {
  const s = 62, d = 20;
  c.save(); c.translate(2, -2); c.lineJoin = 'round';
  poly(c, [-s, -s + d, -s + d, -s, s + d, -s, s + d, s - d, s, s, -s, s]); c.strokeStyle = OUT; c.lineWidth = HW * 2.4; c.stroke();
  fillPoly(c, '#d6d3cb', [-s, -s + d, -s + d, -s, s + d, -s, s, -s + d]);
  fillPoly(c, '#7f7c78', [s, -s + d, s + d, -s, s + d, s - d, s, s]);
  c.fillStyle = '#b1aea6'; c.fillRect(-s, -s + d, s * 2, s * 2 - d);
  const r = seeded(4); c.fillStyle = 'rgba(40,36,40,.28)'; for (let i = 0; i < 34; i++) { circ(c, -s + r() * s * 2, -s + d + r() * (s * 2 - d), 1 + r() * 2.6); c.fill(); }
  c.strokeStyle = 'rgba(40,36,40,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-s, 20); c.lineTo(-40, 28); c.lineTo(-30, 44); c.lineTo(-34, s); c.stroke();
  c.strokeStyle = OUT; c.lineWidth = 3; c.strokeRect(-s, -s + d, s * 2, s * 2 - d);
  // aynı ifadesiz surat
  c.lineWidth = 7; line(c, -26, -14, 0, -14); line(c, 22, -14, 46, -14);
  dot(c, '#fff', -13, 1, 9); dot(c, '#fff', 34, 1, 9); dot(c, OUT, -10, 1, 5); dot(c, OUT, 37, 1, 5);
  c.lineWidth = 6; line(c, -8, 36, 30, 36);
  c.restore();
}

/* ================= SEZER ================= */
{
  const face = facePath({ jx: -23, jy: 30, cx: 15, cw: 16, cy: 50, mx: 37.4, kx: 39.6, bx: 36.4, sx: -39 });
  const cap = new Path2D('M27,-46 C16,-42 2,-38 -6,-24 C-10,-14 -11,0 -11,14 L-34,24 C-50,10 -56,-16 -50,-38 C-42,-60 -18,-71 8,-69 C30,-70 46,-56 48,-34 C49,-20 48,-8 49,6 L39,4 C41,-12 40,-28 34,-38 C32,-42 30,-45 27,-46 Z');
  const fringe = new Path2D('M30,-50 C16,-50 0,-42 -7,-22 C4,-32 18,-34 27,-38 C31,-40 33,-45 30,-50 Z');
  const st = [['M26,-52 C2,-54 -22,-40 -26,-10 C-26,4 -28,12 -28,24', 0, 2.8], ['M24,-60 C-8,-64 -38,-44 -40,-8 C-41,6 -40,14 -38,22', 1, 2.6], ['M26,-49 C8,-46 -12,-34 -16,-10 L-18,20', 1, 2.2], ['M30,-56 C40,-48 44,-34 44,-14 L45,4', 0, 2.4]];
  HEADS.sezer = {
    back(c, A) { const t = tone(A.pal.hair), n = ch0(A, 'b', [[-26, 0], [-31, 18], [-35, 36], [-38, 54], [-41, 72], [-43, 86]]); hairTube(c, [[-12, -20], ...n], [18, 25, 27, 26, 23, 18, 5], t, { dark: 1, wave: 5 }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair);
      const f = ch0(A, 'f', [[43, 4], [44, 20], [44, 36], [42, 50]]);
      hairTube(c, f, [5, 7, 6, 2], h, { str: [-.3, .4], wave: 2 });
      drawFaceBase(c, face, t, [-20, 4, 1]);
      c.save(); c.clip(face); c.fillStyle = 'rgba(70,74,92,.16)'; c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(0, 30, 10, 22); c.quadraticCurveTo(22, 17, 42, 22); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore();
      c.strokeStyle = t.l; c.globalAlpha = .5; c.lineWidth = 1.8; c.beginPath(); c.moveTo(2, 45); c.quadraticCurveTo(14, 53.5, 28, 49); c.stroke(); c.globalAlpha = 1;
      drawFace(c, A, { iris: '#4b341f', brow: A.pal.hair, bth: 7, nose: 1.16, hook: 1.6, lid: .66, by: -.6, lip: .16, map: { fight: 'smirk' }, eN: [6, -4, 16, 10.4], eF: [27.8, -4, 11.4, 10] });
      hairFill(c, cap, h, st); hairFill(c, fringe, h, [['M26,-46 C12,-44 0,-36 -4,-26', 1, 2.2]]);
      const n = ch0(A, 'n', [[-20, 14], [-22, 32], [-23, 50], [-24, 66], [-26, 80]]);
      hairTube(c, [[-22, -6], ...n], [12, 14, 14, 12, 9, 2.6], h, { wave: 4, ph: 1 });
    },
  };
}
