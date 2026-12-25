'use strict';
/* GANİLER — iskelet + beden çizimi.
   Birim: karakter boyu = 100 birim. x ileri, y aşağı, (0,0) = ayakların arası, zemin. */

const OUT = '#140b18';       // kontur rengi
const OW = .92;              // kontur kalınlığı (birim)

/* ---------- iskelet ---------- */
const POSE_NUM = ['px', 'py', 'lean', 'bend', 'tw', 'head', 'nhx', 'nhy', 'fhx', 'fhy', 'nfx', 'nfy', 'nfa', 'ffx', 'ffy', 'ffa', 'rot', 'sx', 'sy', 'nha', 'fha'];
const POSE_BASE = {
  px: 0, py: 45.4, lean: 7, bend: 5, tw: 0, head: 0,
  nhx: 8, nhy: 14, fhx: 27, fhy: 6,           // eller: boyun köküne göre
  nfx: -16, nfy: 0, nfa: 0, ffx: 15, ffy: 0, ffa: 0, // ayaklar: zemine göre
  rot: 0, sx: 1, sy: 1, nha: 0, fha: 0,
  nt: 'fist', ft: 'fist', ex: 'fight', armFront: 0, legFront: 0,
};
const mkPose = (...d) => Object.assign({}, POSE_BASE, ...d);

function approachPose(cur, tgt, k) {
  for (const n of POSE_NUM) cur[n] += (tgt[n] - cur[n]) * k;
  cur.nt = tgt.nt; cur.ft = tgt.ft; cur.ex = tgt.ex; cur.armFront = tgt.armFront; cur.legFront = tgt.legFront;
}

function ik(ax, ay, tx, ty, l1, l2, bend) {
  let dx = tx - ax, dy = ty - ay, d = Math.hypot(dx, dy) || .001;
  let R = (l1 + l2) * .996;
  if (d > R) {                       // hafif çizgi-film esnemesi
    const st = Math.min(d / R, 1.09); l1 *= st; l2 *= st; R *= st;
    if (d > R) { const k = R / d; dx *= k; dy *= k; d = R; }
  }
  const mn = Math.abs(l1 - l2) + 1.5;
  if (d < mn) { const k = mn / d; dx *= k; dy *= k; d = mn; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / d, uy = dy / d;
  return [[ax + ux * a - uy * h * bend, ay + uy * a + ux * h * bend], [ax + dx, ay + dy]];
}

const T_V = [-.18, 0, .3, .55, .76, .92, 1.03];
function widths(B) {
  return {
    f: [B.hip + B.belly * .45, B.hip + B.belly * .6, B.waist + B.belly, (B.waist + B.chest) / 2 + B.belly * .5, B.chest, B.sh * .83, B.neck + 1.4],
    b: [B.hip * 1.05, B.hip * 1.03, B.waist, (B.waist + B.chest) / 2, B.chest, B.sh * .88, B.neck + 2],
  };
}
function wAt(a, v) {
  if (v <= T_V[0]) return a[0];
  for (let i = 1; i < T_V.length; i++) if (v <= T_V[i]) {
    let t = (v - T_V[i - 1]) / (T_V[i] - T_V[i - 1]); t = t * t * (3 - 2 * t);
    return lerp(a[i - 1], a[i], t);
  }
  return a[a.length - 1];
}

function solve(B, p) {
  const la = p.lean * D2R, m = la - p.bend * D2R, TL = B.torso;
  const P = [p.px, -p.py];
  const N = [P[0] + Math.sin(la) * TL, P[1] - Math.cos(la) * TL];
  const M = [P[0] + Math.sin(m) * TL * .5, P[1] - Math.cos(m) * TL * .5];
  const C = [2 * M[0] - (P[0] + N[0]) / 2, 2 * M[1] - (P[1] + N[1]) / 2];
  const W = B._w || (B._w = widths(B)), sq = 1 - .13 * Math.abs(p.tw);
  const T = (u, v) => {
    const i = 1 - v;
    const x = i * i * P[0] + 2 * i * v * C[0] + v * v * N[0], y = i * i * P[1] + 2 * i * v * C[1] + v * v * N[1];
    let tx = 2 * i * (C[0] - P[0]) + 2 * v * (N[0] - C[0]), ty = 2 * i * (C[1] - P[1]) + 2 * v * (N[1] - C[1]);
    const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const w = u * wAt(u > 0 ? W.f : W.b, v) * sq;
    return [x - ty * w, y + tx * w];
  };
  const J = { pel: P, neck: N, T, p };
  const tw = clamp(p.tw, -1, 1);
  J.ns = T(tw < 0 ? lerp(-.84, -.98, -tw) : lerp(-.84, .1, tw), .86);
  J.fs = T(tw < 0 ? lerp(.8, 1.02, -tw) : lerp(.8, .05, tw), .87);
  let r = ik(J.ns[0], J.ns[1], N[0] + p.nhx, N[1] + p.nhy, B.armU, B.armL, 1); J.ne = r[0]; J.nh = r[1];
  r = ik(J.fs[0], J.fs[1], N[0] + p.fhx, N[1] + p.fhy, B.armU, B.armL, 1); J.fe = r[0]; J.fh = r[1];
  J.nl = [P[0] - B.hip * .42 + tw * 1.5, P[1] + .5]; J.fl = [P[0] + B.hip * .4 - tw * 1.5, P[1] + .5];
  r = ik(J.nl[0], J.nl[1], p.nfx, -(p.nfy + B.foot), B.legU, B.legL, -1); J.nk = r[0]; J.nf = r[1];
  r = ik(J.fl[0], J.fl[1], p.ffx, -(p.ffy + B.foot), B.legU, B.legL, -1); J.fk = r[0]; J.ff = r[1];
  const ha = la * .6 + p.head * D2R * .4;
  J.hb = [N[0] + .8 + Math.sin(ha) * 4.4, N[1] - Math.cos(ha) * 4.4];
  J.ha = p.head * D2R;
  J.hs = .2 * B.head;
  return J;
}

/* ---------- uzuv parçaları ---------- */
function limbPath(L, r0, r1, bt, bb, pt = .38, pb = .45) {
  const p = new Path2D();
  p.moveTo(0, -r0);
  p.bezierCurveTo(L * pt * .5, -bt, L * (pt + .25), -bt, L, -r1);
  p.arc(L, 0, r1, -Math.PI / 2, Math.PI / 2);
  p.bezierCurveTo(L * (pb + .25), bb, L * pb * .5, bb, 0, r0);
  p.arc(0, 0, r0, Math.PI / 2, -Math.PI / 2);
  p.closePath();
  return { path: p, L, r: Math.max(r0, r1), m: Math.max(r0, r1, bt, bb) };
}
// bol paça: dizden aşağı genişler, düz kesimle ayakkabının üstüne düşer (-y ön, +y arka)
function wideLeg(L, r0, w, drop) {
  const p = new Path2D(), a = L + drop, b = L + drop + 1.1;
  p.moveTo(0, -r0);
  p.bezierCurveTo(L * .3, -r0 * 1.04, L * .62, -w * .86, a - 3.4, -w * .97);
  p.quadraticCurveTo(a - .4, -w * 1.04, a, -w * .84);
  p.quadraticCurveTo(a - .9, -w * .2, b - .5, w * .3);
  p.quadraticCurveTo(b + .5, w * .7, b, w * .92);
  p.quadraticCurveTo(b - .6, w * 1.12, b - 3.4, w * 1.04);
  p.bezierCurveTo(L * .7, w * 1.04, L * .34, r0 * 1.22, 0, r0);
  p.arc(0, 0, r0, Math.PI / 2, -Math.PI / 2);
  p.closePath();
  return { path: p, L, r: Math.max(r0, w), m: Math.max(r0 * 1.22, w * 1.14, drop + 2), cloth: 1 };
}
const limbPathC = (...a) => Object.assign(limbPath(...a), { cloth: 1 });
function toBone(c, part, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], ang = Math.atan2(dy, dx), L = Math.hypot(dx, dy);
  c.translate(a[0], a[1]); c.rotate(ang); c.scale(L / part.L, 1);
  return ang;
}
/* Kemik resimleri: canlı figürde (Bone.on) kol, bacak, el ve ayakkabı bir kez çizilip saklanır,
   sonra döndürülerek basılır. Portre ve arka plan çizimleri hep vektördür. */
const Bone = { on: false, S: 4, m: new Map(), n: 0 };
function boneImg(c, key, x0, y0, x1, y1, fn) {
  const id = key + '|' + Bone.S; let q = Bone.m.get(id);
  if (!q) {
    const S = Bone.S * 1.3, k = mkCanvas((x1 - x0) * S, (y1 - y0) * S), g = k.getContext('2d', { willReadFrequently: Bone.sw });
    g.setTransform(S, 0, 0, S, -x0 * S, -y0 * S); g.lineJoin = g.lineCap = 'round'; Bone.on = false; fn(g); Bone.on = true;
    if (Bone.m.size > 1400) Bone.m.clear(); Bone.m.set(id, q = { k, w: k.width / S, h: k.height / S });
  }
  c.drawImage(q.k, x0, y0, q.w, q.h);
}
function inkPart(c, part, a, b) {
  c.save(); toBone(c, part, a, b);
  const go = g => { g.strokeStyle = OUT; g.lineWidth = OW * 2; g.stroke(part.path); }, e = part.m + OW + .6;
  if (Bone.on) { part.id = part.id || ++Bone.n; boneImg(c, 'i' + part.id, -e, -e, part.L + e, e, go); } else go(c);
  c.restore();
}
const LX = .5, LY = -.86;            // ışık: önden-yukarıdan
function paintPart(c, part, a, b, t, detail, key) {
  c.save();
  if (Bone.on && key) {              // ışık yönü 24 dilime yuvarlanır
    const an = toBone(c, part, a, b), z = Math.round(an / TAU * 24), e = part.m + .6; part.id = part.id || ++Bone.n;
    boneImg(c, key + part.id + '/' + ((z % 24 + 24) % 24), -e, -e, part.L + e, e, g => { const r = z / 24 * TAU; g.rotate(-r); paintPart(g, part, [0, 0], [Math.cos(r) * part.L, Math.sin(r) * part.L], t, detail); });
    c.restore(); return;
  }
  const ang = toBone(c, part, a, b), co = Math.cos(ang), si = Math.sin(ang);
  const lx = LX * co + LY * si, ly = -LX * si + LY * co, r = part.r;
  c.fillStyle = t.s; c.fill(part.path);
  c.clip(part.path);
  c.save(); c.translate(lx * r * .5, ly * r * .5); c.fillStyle = t.b; c.fill(part.path); c.restore();
  c.fillStyle = t.h; c.globalAlpha = part.cloth ? .3 : .5;
  oval(c, part.L * .46 + lx * r * .2, ly * r * .56, part.L * .46, r * .2); c.fill(); c.globalAlpha = 1;
  if (detail) detail(c, part.L, t);
  c.restore();
}

/* ---------- eller ---------- */
const HAND = {};
function capsule(p, x1, y1, x2, y2, r) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  p.moveTo(x1 + Math.cos(a - Math.PI / 2) * r, y1 + Math.sin(a - Math.PI / 2) * r);
  p.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2);
  p.arc(x1, y1, r, a + Math.PI / 2, a + Math.PI * 1.5);
  p.closePath();
}
function buildHands() {
  const P = f => { const p = new Path2D(); f(p); return p; };
  const fist = P(p => {
    p.moveTo(-1.6, -2.4); p.bezierCurveTo(-.4, -4.4, 2, -5, 4.8, -4.8); p.bezierCurveTo(7.4, -4.9, 8, -3.4, 7.5, -2.5);
    p.bezierCurveTo(8.7, -2.1, 8.7, -.6, 7.8, -.1); p.bezierCurveTo(8.7, .4, 8.5, 2, 7.4, 2.3); p.bezierCurveTo(8, 3.4, 7.2, 4.7, 5.4, 4.6);
    p.bezierCurveTo(3, 5, .6, 4.6, -1.3, 2.6); p.closePath();
  });
  const palm = P(p => { p.moveTo(-1.5, -2.4); p.bezierCurveTo(1, -4, 4, -4.2, 5.8, -3.4); p.bezierCurveTo(7, -2, 7, 2.2, 5.8, 3.6); p.bezierCurveTo(3.6, 4.4, .6, 3.8, -1.3, 2.6); p.closePath(); });
  const lines = c => { c.beginPath(); c.moveTo(4.2, -2.5); c.lineTo(7.5, -2.5); c.moveTo(5.4, -.1); c.lineTo(7.8, -.1); c.moveTo(3.6, 2.3); c.lineTo(7.4, 2.3); c.stroke(); };
  HAND.fist = { sh: [fist, P(p => capsule(p, .9, -1.4, 4.9, .7, 1.5))], lines };
  HAND.horns = { sh: [P(p => capsule(p, 5, -2.9, 14, -3.8, 1.35)), P(p => capsule(p, 5, 3.1, 12.6, 4.6, 1.2)), fist, P(p => capsule(p, 2, .5, 6.4, .2, 1.4))], lines };
  HAND.point = { sh: [P(p => capsule(p, 5, -2.8, 14, -3, 1.35)), fist, P(p => capsule(p, 2.4, -2, 6, -4.8, 1.3))], lines };
  HAND.open = { sh: [P(p => capsule(p, 5, -2.8, 11.4, -4.4, 1.25)), P(p => capsule(p, 5.4, -1, 12.8, -1.5, 1.3)), P(p => capsule(p, 5.4, 1, 12.4, 1.4, 1.25)), P(p => capsule(p, 5, 2.8, 10.6, 4, 1.1)), palm, P(p => capsule(p, 1.6, -2.6, 5, -6.8, 1.35))] };
  HAND.palm = { sh: [P(p => capsule(p, 3, -2.5, 1.4, -10.4, 1.2)), P(p => capsule(p, 4.2, -2.6, 3.9, -11.4, 1.3)), P(p => capsule(p, 5.4, -2.2, 6.3, -10.8, 1.25)), P(p => capsule(p, 5.8, -1.2, 8.2, -9, 1.1)), palm, P(p => capsule(p, 3, 1.4, 6.6, 3.8, 1.45))] };
  HAND.grab = { sh: [P(p => { capsule(p, 4.6, -3, 9.4, -5.4, 1.35); capsule(p, 9.4, -5.4, 11.6, -2.6, 1.2); }), P(p => { capsule(p, 5, -.6, 10.6, -1.6, 1.35); capsule(p, 10.6, -1.6, 12, 1.4, 1.2); }), P(p => { capsule(p, 5, 1.6, 9.8, 1.8, 1.3); capsule(p, 9.8, 1.8, 10.4, 4.6, 1.15); }), palm, P(p => capsule(p, 1.8, 2.6, 5.4, 6.6, 1.4))] };
}
buildHands();
function drawHand(c, type, at, ang, s, t) {
  const h = HAND[type]; if (!h) return;
  c.save(); c.translate(at[0], at[1]); c.rotate(ang);
  if (Bone.on) { boneImg(c, 'h' + type + t.b + s, -5 * s, -14 * s, 17 * s, 9 * s, g => drawHand(g, type, [0, 0], 0, s, t)); c.restore(); return; }
  c.scale(s, s);
  c.strokeStyle = OUT; c.lineWidth = OW * 2 / s;
  for (const p of h.sh) c.stroke(p);
  c.lineWidth = .42; c.strokeStyle = t.l;
  for (const p of h.sh) { c.fillStyle = t.b; c.fill(p); c.globalAlpha = .55; c.stroke(p); c.globalAlpha = 1; }
  c.fillStyle = t.h; c.globalAlpha = .5; oval(c, 3.4, -2.6, 2.6, .9, .05); c.fill(); c.globalAlpha = 1;
  if (h.lines) { c.lineWidth = .5; h.lines(c); }
  c.restore();
}

/* ---------- ayakkabılar ---------- */
const SHOE = {
  sneaker(c, col, far) {
    const p = new Path2D('M-4.4,-3.4 L3.4,-3.6 C4.6,-1 9,-.4 11.6,1.4 C13.2,2.6 13,4.6 12,4.6 L-4.6,4.6 C-5.8,3 -5.4,-1.6 -4.4,-3.4 Z');
    shoeBase(c, p, tone(col[0], far));
    c.fillStyle = tone(col[1], far).b; c.fillRect(-6, 2.7, 20, 2.4);
    c.strokeStyle = tone(col[1], far).b; c.lineWidth = .7; line(c, 4, -2, 6.6, -.4); line(c, 5.4, -1, 8, .5);
  },
  boot(c, col, far) {
    const p = new Path2D('M-3.8,-4.6 L3.4,-4.8 C5,-1.8 10,-1.2 12,.8 C13.6,2.4 13,4.6 12,4.6 L-4.8,4.6 C-5.6,2 -5,-2 -3.8,-4.6 Z');
    shoeBase(c, p, tone(col[0], far));
    c.fillStyle = tone(col[1], far).s; c.fillRect(-6, 3.1, 20, 2);
    c.strokeStyle = tone(col[0], far).l; c.lineWidth = .55; line(c, 1.6, -3, 5.4, -2.2); line(c, 2.6, -1.4, 6.8, -.6); line(c, 4, 0, 8.4, .6);
  },
  krampon(c, col, far) {
    const p = new Path2D('M-4,-2.6 L3,-2.8 C4.6,-.6 9,-.2 11.6,1.5 C13,2.6 12.8,4 12,4 L-4.2,4 C-5.2,2.6 -4.8,-1 -4,-2.6 Z');
    c.fillStyle = OUT; for (const x of [-3.4, -.6, 5.4, 9]) c.fillRect(x, 3.6, 1.7, 1.6);
    shoeBase(c, p, tone(col[0], far));
    c.fillStyle = tone(col[1], far).b; fillPoly(c, tone(col[1], far).b, [2, 3.9, 4.6, -1.6, 6.2, -.9, 4, 3.9]); fillPoly(c, tone(col[1], far).b, [5.4, 3.9, 7.6, -.4, 9, .2, 7.2, 3.9]);
  },
  terlik(c, col, far) {
    const k = new Path2D('M-4,-3 L3,-3 C5,-1 9,-.4 11.4,1.6 C12.4,2.8 12,3.4 11,3.4 L-4.4,3.4 C-5.2,1 -4.6,-1.4 -4,-3 Z');
    shoeBase(c, k, tone(col[2], far));
    c.fillStyle = OUT; rr(c, -6, 2.4, 19.4, 3, 1.3); c.fill();
    c.fillStyle = tone(col[0], far).b; rr(c, -5.4, 2.9, 18.2, 1.9, .9); c.fill();
    c.fillStyle = OUT; poly(c, [1.6, 3.4, 2.2, -3.4, 8.6, -1.4, 10, 3.4]); c.fill();
    c.fillStyle = tone(col[0], far).b; poly(c, [2.4, 3.2, 2.9, -2.6, 8.1, -.9, 9.2, 3.2]); c.fill();
    c.fillStyle = tone(col[1], far).b; poly(c, [3, 1.2, 3.3, -.6, 8.6, .8, 9, 2.2]); c.fill();
  },
};
function shoeBase(c, p, t) {
  c.strokeStyle = OUT; c.lineWidth = OW * 2; c.stroke(p);
  c.fillStyle = t.b; c.fill(p);
  c.clip(p);
  c.fillStyle = t.s; c.fillRect(-6, .9, 20, 5);
  c.fillStyle = t.h; c.globalAlpha = .55; oval(c, 7.4, .2, 3, .8, .32); c.fill(); c.globalAlpha = 1;
}
function drawShoe(c, o, at, ang, far, s) {
  c.save(); c.translate(at[0], at[1]); c.rotate(ang * D2R);
  if (Bone.on) { boneImg(c, 's' + o.type + o.col.join() + (far ? 1 : 0) + s, -8 * s, -7 * s, 15 * s, 8 * s, g => drawShoe(g, o, [0, 0], 0, far, s)); c.restore(); return; }
  c.scale(s, s);
  SHOE[o.type](c, o.col, far);
  c.restore();
}

/* ---------- karakter parça önbelleği ---------- */
function buildParts(ch) {
  const B = ch.body, o = ch.outfit, P = ch.parts = {};
  const d = B.def;
  P.ua = limbPath(B.armU, B.delt, B.rElb, B.rArm * (1.1 + d * .22), B.rArm * (1 + d * .16), .42, .4);
  P.fa = limbPath(B.armL, B.rElb * 1.05, B.rWri, B.rFore * (1.12 + d * .15), B.rFore * (1.02 + d * .1), .16, .2);
  P.th = limbPath(B.legU, B.rThi, B.rKnee, B.rThi * 1.02, B.rThi * .98, .4, .4);
  P.sh = limbPath(B.legL, B.rKnee, B.rAnk, B.rCalf * .86, B.rCalf * 1.32, .3, .18);
  const w = o.legW || 1.08;
  P.pth = limbPathC(B.legU, B.rThi * w, B.rKnee * w * 1.08, B.rThi * w * 1.04, B.rThi * w, .4, .4);
  P.psh = limbPathC(B.legL + (o.cuffDrop || 0), B.rKnee * w * 1.08, B.rAnk * (o.cuff || 1.5), B.rCalf * w * .98, B.rCalf * w * 1.2, .3, .25);
  if (o.wide) P.psh = wideLeg(B.legL, B.rKnee * w * 1.08, o.wide, 2.3);
  if (o.shortLen) P.shorts = limbPathC(B.legU * o.shortLen, B.rThi * 1.14, B.rThi * 1.24, B.rThi * 1.2, B.rThi * 1.24, .5, .5);
  if (ch.pals.some(p => p.deri)) P.slvD = limbPathC(B.armU, B.delt * 1.1, B.rElb * 1.35, B.delt * 1.16, B.rArm * 1.34, .5, .5);   // Sezer'in deri ceketi: kol tam boy
  if (o.sleeve) P.slv = limbPathC(B.armU * o.sleeve, B.delt * 1.07, B.rArm * (o.slvW || 1.3), B.delt * 1.12, B.rArm * 1.3, .5, .5);
}

/* ---------- kol / bacak ---------- */
const boneKey = (A, near) => A.glow ? '' : A.ch.id + (A.pal.key || A.ch.pals.indexOf(A.pal)) + (near ? 'n' : 'f') + A.dir + (A.noInk ? 'x' : '');
function drawArm(c, A, near) {
  const { ch, J, pal, p } = A, B = ch.body, P = ch.parts, far = !near;
  if (near ? A.noNear : A.noFar) { drawSocket(c, A, near); return; }
  const S = near ? J.ns : J.fs, E = near ? J.ne : J.fe, H = near ? J.nh : J.fh;
  const sk = tone(pal.skin, far), ha = Math.atan2(H[1] - E[1], H[0] - E[0]) + (near ? p.nha : p.fha) * D2R, key = boneKey(A, near);
  inkPart(c, P.ua, S, E); inkPart(c, P.fa, E, H);
  drawHand(c, near ? p.nt : p.ft, H, ha, B.fist, ch.el ? tone(ch.el, far) : sk);   // ch.el: eli başka renk (Bigo'nun tahta elleri)
  paintPart(c, P.ua, S, E, sk, (k, L, t) => { muscleArm(k, L, t, B); ch.ink && !A.noInk && ch.ink(k, 'ua', L, near, pal, A); }, key);
  paintPart(c, P.fa, E, H, sk, (k, L, t) => { muscleFore(k, L, t, B); ch.ink && !A.noInk && ch.ink(k, 'fa', L, near, pal, A); }, key);
  if (ch.wrist) { c.save(); toBone(c, P.fa, E, H); const w = g => ch.wrist(g, B, pal, far, near); if (Bone.on) boneImg(c, 'w' + key + far + ch.id, -4, -10, B.armL + 8, 10, w); else w(c); c.restore(); }
  if (P.slv) drawSleeve(c, A, S, E, far);
}
function drawSleeve(c, A, S, E, far) {
  const { ch, pal } = A, P = ch.parts, k = ch.outfit.sleeve;
  if (pal.deri && !(pal.yirtik && !far)) {                                // deri ceket (hikâye). yirtik: yakın kol kopmuş, alttaki tişört görünür
    inkPart(c, P.slvD, S, E); paintPart(c, P.slvD, S, E, tone(pal.deri, far), (x, L, t) => { x.strokeStyle = t.h; x.lineWidth = .7; for (const q of [.5, .66, .84]) line(x, L * q, -B0(ch), L * q + 1.4, B0(ch) * .5); }, boneKey(A, !far)); return;
  }
  const E2 = [lerp(S[0], E[0], k), lerp(S[1], E[1], k)];
  inkPart(c, P.slv, S, E2);
  paintPart(c, P.slv, S, E2, tone(pal.shirt, far), (x, L, t) => ch.sleeveArt && ch.sleeveArt(x, L, t, pal, far, ch.body), boneKey(A, !far));
}
const B0 = ch => ch.body.rArm;
function muscleArm(c, L, t, B) {
  if (!B.def) return;
  c.strokeStyle = t.l; c.lineCap = 'round'; c.globalAlpha = .55 * B.def; c.lineWidth = .55;
  c.beginPath(); c.moveTo(L * .3, -B.rArm * 1.1); c.quadraticCurveTo(L * .5, -B.rArm * .1, L * .4, B.rArm * .75); c.stroke();
  c.beginPath(); c.moveTo(L * .5, B.rArm * .22); c.quadraticCurveTo(L * .74, B.rArm * .42, L * .95, -.2); c.stroke();
  c.globalAlpha = 1;
}
function muscleFore(c, L, t, B) {
  if (!B.def) return;
  c.strokeStyle = t.l; c.globalAlpha = .5 * B.def; c.lineWidth = .5;
  c.beginPath(); c.moveTo(L * .06, B.rFore * .35); c.quadraticCurveTo(L * .4, B.rFore * .5, L * .72, B.rWri * .1); c.stroke();
  c.beginPath(); c.moveTo(L * .14, -B.rFore * .45); c.quadraticCurveTo(L * .4, -B.rFore * .3, L * .62, -B.rWri * .5); c.stroke();
  c.globalAlpha = 1;
}
// Sezer'in kolu yerinden çıkınca görünen oyuncak eklem yuvası
function drawSocket(c, A, near) {
  const S = near ? A.J.ns : A.J.fs, r = A.ch.body.delt;
  c.save(); c.translate(S[0], S[1]);
  dot(c, OUT, 0, 0, r + OW); dot(c, tone(A.pal.shirt, !near).b, 0, 0, r);
  dot(c, OUT, 1.2, .6, r * .66); dot(c, '#8d8f98', 1.2, .6, r * .54); dot(c, '#4a4c57', 1.5, .9, r * .36); dot(c, '#e9ebf2', .4, -.4, r * .13);
  c.restore();
}

function drawLeg(c, A, near) {
  const { ch, J, pal, p } = A, B = ch.body, P = ch.parts, o = ch.outfit, far = !near;
  const H = near ? J.nl : J.fl, K = near ? J.nk : J.fk, F = near ? J.nf : J.ff, fa = near ? p.nfa : p.ffa;
  const ss = (o.shoeS || 1) * (B.foot / 4.2), key = boneKey(A, near);
  if (o.shortLen) {
    const sk = tone(pal.skin, far);
    drawShoe(c, { type: o.shoe, col: pal.shoe }, F, fa, far, ss);
    inkPart(c, P.th, H, K); inkPart(c, P.sh, K, F);
    paintPart(c, P.th, H, K, sk, null, key);
    paintPart(c, P.sh, K, F, sk, (k, L, t) => {
      const s = tone(pal.sock, far), y = L * (1 - o.sock);
      k.fillStyle = s.b; k.fillRect(y, -9, L, 18);
      k.fillStyle = s.s; k.fillRect(y, 1.4, L, 12);
      k.fillStyle = OUT; k.fillRect(y - .4, -9, .7, 18);
      if (pal.sock2) { k.fillStyle = tone(pal.sock2, far).b; k.fillRect(y + 1.2, -9, 1.5, 18); k.fillRect(y + 3.8, -9, 1.5, 18); }
    }, key);
    c.save(); c.translate(K[0], K[1]); c.strokeStyle = sk.l; c.lineWidth = .5; c.globalAlpha = .6; c.beginPath(); c.arc(.6, .4, B.rKnee * .55, -.3, 1.7); c.stroke(); c.restore();
    const q = o.shortLen, K2 = [lerp(H[0], K[0], q), lerp(H[1], K[1], q)];
    inkPart(c, P.shorts, H, K2);
    paintPart(c, P.shorts, H, K2, tone(pal.pants, far), (k, L, t) => ch.legArt && ch.legArt(k, 'th', L, t, pal, far, A), key);
  } else {
    const t = tone(pal.pants, far);
    drawShoe(c, { type: o.shoe, col: pal.shoe }, F, fa, far, ss);
    inkPart(c, P.pth, H, K); inkPart(c, P.psh, K, F);
    paintPart(c, P.pth, H, K, t, (k, L) => { ch.legArt && ch.legArt(k, 'th', L, t, pal, far, A); }, key);
    paintPart(c, P.psh, K, F, t, (k, L) => {
      ch.legArt && ch.legArt(k, 'sh', L, t, pal, far, A);
      if (o.wide) {                                       // paça dikişi ve bol kumaş kıvrımları
        const W = o.wide; k.lineCap = 'round'; k.strokeStyle = t.s; k.lineWidth = .7;
        k.beginPath(); k.moveTo(L + .5, -W); k.quadraticCurveTo(L - .4, -W * .2, L + 1.5, W * 1.1); k.stroke();
        k.strokeStyle = t.l; k.lineWidth = .75; k.globalAlpha = .75; k.beginPath();
        k.moveTo(L - 3.2, -W * .95); k.quadraticCurveTo(L - 5.4, -W * .4, L - 4.4, W * .15); k.moveTo(L - 6.6, W * 1.02); k.quadraticCurveTo(L - 8, W * .5, L - 6.2, W * .1);
        k.moveTo(L - 10.5, -W * .85); k.quadraticCurveTo(L - 11.6, -W * .35, L - 10.2, 0); k.stroke(); k.globalAlpha = 1;
      }
      k.strokeStyle = t.l; k.lineWidth = .5; k.globalAlpha = .6;
      k.beginPath(); k.moveTo(1, -B.rKnee * .9); k.quadraticCurveTo(3, 0, 1.4, B.rKnee * .8); k.moveTo(3.4, -B.rKnee * .9); k.quadraticCurveTo(5, -.8, 3.6, B.rKnee * .4); k.stroke(); k.globalAlpha = 1;
    }, key);
  }
}

/* ---------- gövde ---------- */
function torsoPath(c, T, hem, g = 0) {
  const L = [], R = [], s = 1 + g;
  for (const v of [hem, hem, .14, .3, .46, .62, .76, .88]) L.push(T(-s, v));
  L.push(T(-s * .84, .975), T(-.8, 1.05), T(-.74, 1.07));
  R.push(T(.64, 1.07), T(.7, 1.05), T(s * .82, .975));
  for (const v of [.88, .76, .62, .46, .3, .14, hem, hem]) R.push(T(s, v));
  smooth(c, [...L, ...R], true);
}
// gövde yüzeyinde (u,v) noktalarından çokgen
function tPoly(c, T, pts, soft) {
  const q = pts.map(p => T(p[0], p[1]));
  if (soft) smooth(c, q, true);
  else { c.beginPath(); q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); }
}
function tLine(c, T, pts) { smooth(c, pts.map(p => T(p[0], p[1])), false); c.stroke(); }
// göğüs merkezinin ekrandaki yatay konumu (gövde döndükçe kayar)
const chestU = p => clamp(.3 + .55 * p.tw, -.2, .86);
// göğsün üstüne düz yazı/baskı koymak için yerel dönüşüm; yazı ters yöne bakarken de okunur
function onChest(c, A, u, v, fn) {
  const { J } = A, a = J.T(u, v), b = J.T(u, v + .1), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const sq = Math.sqrt(Math.max(.12, 1 - u * u * .85));
  c.save(); c.translate(a[0], a[1]); c.rotate(ang); c.scale(sq * A.dir, 1);
  fn(c); c.restore();
}
function shadeTorso(c, T, B) {
  c.fillStyle = 'rgba(24,8,44,.30)';
  tPoly(c, T, [[-1.3, -.3], [-1.3, 1.1], [-.72, 1.02], [-.66, .74], [-.44, .5], [-.5, .2], [-.36, -.3]], true); c.fill();
  c.fillStyle = 'rgba(24,8,44,.20)';
  tPoly(c, T, [[-1, -.3], [1.3, -.3], [1.3, .04], [.6, -.02 + (B.belly ? .05 : 0)], [-.4, .06]], true); c.fill();
  c.fillStyle = 'rgba(255,246,224,.15)';
  tPoly(c, T, [[.62, .3], [1.05, .36], [1.02, .8], [.7, .98], [.55, .84]], true); c.fill();
}
function skinTorso(c, A) {           // çıplak göğüs hatları
  const { J, ch, p, pal } = A, T = J.T, u = chestU(p), t = tone(pal.skin), d = Math.max(.35, ch.body.def);
  c.fillStyle = t.b; c.fill();
  c.strokeStyle = t.l; c.lineWidth = .55; c.globalAlpha = .7 * d;
  tLine(c, T, [[u, .82], [u + .02, .62], [u, .3]]);
  tLine(c, T, [[u - .02, .6], [u - .4, .56], [u - .72, .68]]);
  tLine(c, T, [[u + .04, .6], [u + .34, .57], [u + .6, .7]]);
  c.globalAlpha = .5 * d;
  tLine(c, T, [[u - .1, .9], [u - .45, .95], [u - .85, .96]]);
  tLine(c, T, [[u + .08, .9], [u + .35, .95], [u + .6, .95]]);
  c.globalAlpha = 1;
}
function drawTorso(c, A) {
  const { ch, J, pal } = A, T = J.T, o = ch.outfit, hem = o.hem === undefined ? -.17 : o.hem;
  // kalça
  const pt = tone(pal.pants), hw = ch.body.hip * 1.0;
  c.save(); c.translate(J.pel[0], J.pel[1]);
  oval(c, 0, 1.4, hw + OW, 6.4 + OW); c.fillStyle = OUT; c.fill();
  oval(c, 0, 1.4, hw, 6.4); c.fillStyle = pt.b; c.fill();
  c.restore();
  if (o.belt) {
    c.lineWidth = 3.4; c.strokeStyle = OUT; tLine(c, T, [[-1.02, -.06], [0, -.11], [1.02, -.06]]);
    c.lineWidth = 2; c.strokeStyle = pal.belt; tLine(c, T, [[-1, -.06], [0, -.11], [1, -.06]]);
    const b = T(chestU(A.p) * .9, -.1); c.save(); c.translate(b[0], b[1]); c.fillStyle = OUT; c.fillRect(-2.3, -2, 4.6, 4); c.fillStyle = '#d9c27a'; c.fillRect(-1.6, -1.3, 3.2, 2.6); c.fillStyle = OUT; c.fillRect(-.8, -.6, 1.6, 1.2); c.restore();
  }
  torsoPath(c, T, hem);
  c.strokeStyle = OUT; c.lineWidth = OW * 2; c.stroke();
  c.save(); c.clip();
  ch.torsoArt(c, A, T);
  shadeTorso(c, T, ch.body);
  c.restore();
  if (ch.torsoOver) ch.torsoOver(c, A, T);
}

/* ---------- bütün figür ---------- */
function headFrame(c, A) {
  const J = A.J, s = J.hs;
  c.translate(J.hb[0], J.hb[1]); c.rotate(J.ha); c.scale(s, s); c.translate(8, -40);
}
function drawNeck(c, A) {
  const { J, ch, pal } = A, r = ch.body.neck, a = [J.neck[0] - .2, J.neck[1] + 2.5], b = J.hb, t = tone(pal.skin);
  const P = ch.parts.nk || (ch.parts.nk = limbPath(7, r * 1.15, r * .95, r, r));
  inkPart(c, P, a, b);
  paintPart(c, P, a, b, { b: t.s, s: t.s, h: t.b, l: t.l }, (k, L) => ch.ink && !A.noInk && ch.ink(k, 'nk', L, true, pal, A));
}
function rotBody(c, A) {
  const p = A.p, P = A.J.pel;
  if (p.rot) { c.translate(P[0], P[1]); c.rotate(p.rot * D2R); c.translate(-P[0], -P[1]); }
}
/* Deniz'in lafından "kanser olan" dövüşçü (Fighter.kanser): teni yeşile döner, saçı ağarır, gözaltları çöker, ter basar.
   Palet asıl paletten türetilir; key, kol/bacak önbelleğinde sağlam halinden ayrı tutulmasını sağlar. */
function hastaPal(ch, pal) { return pal.hastaP || (pal.hastaP = { ...pal, hasta: 1, key: 'h' + ch.pals.indexOf(pal), skin: mix(pal.skin, '#9cc23c', .56), hair: mix(pal.hair, '#d4d2c4', .66) }); }
function hastaYuz(c, A) {
  c.lineCap = 'round'; c.strokeStyle = 'rgba(82,34,92,.8)';
  for (const [x, w] of [[6, 9], [28, 6.6]]) for (const [y, l] of [[9, 3.2], [13.5, 2]]) { c.lineWidth = l; c.beginPath(); c.moveTo(x - w, y - 2); c.quadraticCurveTo(x, y + 4.6, x + w, y - 2); c.stroke(); }   // gözaltı torbaları
  for (const [x, y, r] of [[-8, 16, 3], [-13, 24, 2], [32, 16, 2.2], [14, -26, 2.4], [2, 42, 2]]) { dot(c, 'rgba(110,40,40,.75)', x, y, r); dot(c, '#e8e08a', x - .4, y - .5, r * .45); }                      // sivilce
  for (let i = 0; i < 3; i++) { const u = ((A.t + i * 21) % 60) / 60, x = [-20, 20, 38][i], y = -26 + u * 46; c.globalAlpha = 1 - u; c.fillStyle = '#a8e8ff'; c.strokeStyle = OUT; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y - 7); c.quadraticCurveTo(x + 5, y + 2, x, y + 4); c.quadraticCurveTo(x - 5, y + 2, x, y - 7); c.fill(); c.stroke(); } c.globalAlpha = 1;
}
/* A = { ch, pal, p(poz), J, dir, ... }  — çizim, bağlam zaten birim ölçeğine getirilmiş olmalı */
function drawFigure(c, A) {
  const { ch, p } = A;
  c.save();
  c.lineJoin = 'round'; c.lineCap = 'round';
  if (p.sx !== 1 || p.sy !== 1) c.scale(p.sx, p.sy);
  rotBody(c, A);
  const hd = HEADS[ch.id];
  if (hd.back) { c.save(); headFrame(c, A); hd.back(c, A); c.restore(); }
  if (A.under) A.under(c, A);
  if (!p.armFront) drawArm(c, A, false);
  drawLeg(c, A, false);
  if (!p.legFront) drawLeg(c, A, true);
  if (A.body) A.body(c, A); else drawTorso(c, A);
  if (p.legFront) drawLeg(c, A, true);
  if (!A.noHead) {
    if (!A.body) drawNeck(c, A);
    if (!A.body && ch.collar) { c.save(); torsoPath(c, A.J.T, -.4, .03); c.clip(); ch.collar(c, A, A.J.T); c.restore(); }
    c.save(); headFrame(c, A); hd.draw(c, A); if (A.pal.hasta) hastaYuz(c, A); c.restore();
  }
  if (A.mid) A.mid(c, A);
  if (p.armFront) drawArm(c, A, false);
  if (!A.body) drawArm(c, A, true);
  if (A.over) A.over(c, A);
  c.restore();
}

/* ---------- Oyuncu gövdesi: poz + saç fiziği + dünya dönüşümü ---------- */
class Actor {
  constructor(ch, palIdx = 0) {
    this.ch = ch; this.pal = ch.pals[palIdx] || ch.pals[0];
    if (!ch.parts) buildParts(ch);
    this.p = mkPose(ch.idle);
    this.x = 0; this.y = 0; this.dir = 1;
    this.U = ch.cm * PPC / 100;
    this.blink = irnd(60, 200); this.t = 0;
    this.J = solve(ch.body, this.p);
    this.chains = null;
  }
  // yerel birim -> dünya pikseli
  world(pt) {
    const p = this.p, P = this.J.pel;
    let x = pt[0], y = pt[1];
    if (p.rot) {
      const a = p.rot * D2R, c = Math.cos(a), s = Math.sin(a), dx = x - P[0], dy = y - P[1];
      x = P[0] + dx * c - dy * s; y = P[1] + dx * s + dy * c;
    }
    return [this.x + this.dir * x * p.sx * this.U, this.y + y * p.sy * this.U];
  }
  local(w) {
    const p = this.p, P = this.J.pel;
    let x = (w[0] - this.x) * this.dir / this.U / p.sx, y = (w[1] - this.y) / this.U / p.sy;
    if (p.rot) {
      const a = -p.rot * D2R, c = Math.cos(a), s = Math.sin(a), dx = x - P[0], dy = y - P[1];
      x = P[0] + dx * c - dy * s; y = P[1] + dx * s + dy * c;
    }
    return [x, y];
  }
  headPt(h) {                        // kafa koordinatı -> yerel birim
    const J = this.J, c = Math.cos(J.ha), s = Math.sin(J.ha), x = (h[0] + 8) * J.hs, y = (h[1] - 40) * J.hs;
    return [J.hb[0] + x * c - y * s, J.hb[1] + x * s + y * c];
  }
  toHead(l) {                        // yerel birim -> kafa koordinatı
    const J = this.J, c = Math.cos(-J.ha), s = Math.sin(-J.ha), dx = l[0] - J.hb[0], dy = l[1] - J.hb[1];
    return [(dx * c - dy * s) / J.hs - 8, (dx * s + dy * c) / J.hs + 40];
  }
  pose(tgt, k = 1) { approachPose(this.p, tgt, k); }
  resolve() { this.J = solve(this.ch.body, this.p); }

  // saç, sakal: basit verlet zinciri (dünya uzayında)
  hair(reset) {
    const defs = this.ch.chains || [], k = this.U * this.J.hs;
    if (!this.chains || reset) {
      this.chains = {};
      for (const d of defs) {
        const n = [];
        for (let i = 0; i <= d.n; i++) { const w = this.world(this.headPt([d.at[0] + (d.dx || 0) * i, d.at[1] + d.seg * i])); n.push({ x: w[0], y: w[1], ox: w[0], oy: w[1] }); }
        this.chains[d.id] = n;
      }
    }
    for (const d of defs) {
      const n = this.chains[d.id], a = this.world(this.headPt(d.at)), len = d.seg * k, g = .19 * k * (d.g || 1);
      n[0].x = a[0]; n[0].y = a[1];
      const rx = this.dir * (d.dx || 0) * k;
      for (let i = 1; i < n.length; i++) {
        const q = n[i], vx = clamp((q.x - q.ox) * .84, -26, 26), vy = clamp((q.y - q.oy) * .84, -26, 26);
        q.ox = q.x; q.oy = q.y; q.x += vx; q.y += vy + g;
        const st = d.stiff || .05;                           // dinlenme şekline dönüş
        q.x += (a[0] + rx * i - q.x) * st; q.y += (a[1] + len * i - q.y) * st;
      }
      for (let it = 0; it < 3; it++) for (let i = 1; i < n.length; i++) {
        const p = n[i - 1], q = n[i], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || .01, f = (l - len) / l;
        if (i === 1) { q.x -= dx * f; q.y -= dy * f; } else { q.x -= dx * f * .6; q.y -= dy * f * .6; p.x += dx * f * .4; p.y += dy * f * .4; }
      }
      // zeminin altına sarkmasın
      if (this.floorY !== undefined) for (const q of n) if (q.y > this.floorY - 2) q.y = this.floorY - 2;
    }
  }
  chain(id) {                        // çizim için: kafa koordinatında düğümler
    const n = this.chains && this.chains[id];
    if (!n) return null;
    return n.map(q => this.toHead(this.local([q.x, q.y])));
  }
  tick() {
    this.t++;
    if (--this.blink < -5) this.blink = irnd(70, 240);
    this.resolve(); this.hair();
  }
  draw(c) {
    c.save();
    c.translate(this.x, this.y); c.scale(this.dir * this.U, this.U);
    drawFigure(c, this);
    c.restore();
  }
}

// noktalar boyunca değişken kalınlıkta yumuşak şerit (saç, ejder, kuyruk)
function tube(c, pts, w) {
  const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const h = typeof w === 'function' ? w(i / (n - 1)) : w[i];
    L.push([pts[i][0] - ty * h, pts[i][1] + tx * h]); R.unshift([pts[i][0] + ty * h, pts[i][1] - tx * h]);
  }
  smooth(c, [...L, ...R], true);
}
