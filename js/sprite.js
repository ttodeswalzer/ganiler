'use strict';
/* GANİLER — hız katmanı.
   Karakterler her karede yüzlerce vektör yolundan oluşur; ekran kartı bunları yavaş çizer.
   Bu yüzden her karakter küçük bir ara tuvale çizilir ve ekrana resim olarak basılır.
   Yazılar da bir kez çizilip saklanır. */

const Fast = { main: null, sw: true, px: 1.25, tx: 1.5, rate: 2, n: 0, bones: true, al: 1, lv: 0, best: 9, bg: null };
/* Kalite basamakları. q: çözünürlük tavanı, rate: karakter kaç çizimde bir yenilenir,
   bg: arka plan kaç çizimde bir yenilenir (0: her çizimde doğrudan), bs: arka plan çözünürlüğü */
const QUAL = [{ q: 1.5, rate: 2, bg: 0, bs: 1 }, { q: 1.25, rate: 2, bg: 2, bs: 1 }, { q: 1, rate: 3, bg: 3, bs: .75 }, { q: .75, rate: 3, bg: 4, bs: .6 }];
// Zayıf cihazda arka plan ara resme çizilir, aradaki karelerde kamerayla kaydırılıp basılır
const BM = 40;
function drawBack(c, S, cam) {
  const Q = QUAL[Fast.lv]; if (!Q.bg) { S.back(c, cam); return; }
  let b = S.bc; const w = Math.round((VW + BM * 2) * Q.bs), h = Math.round((VH + BM * 2) * Q.bs);
  if (!b || b.k.width !== w) { const k = mkCanvas(w, h); b = S.bc = { k, g: k.getContext('2d', { alpha: false }), n: -99, x: 0 }; }
  if (Fast.n - b.n >= Q.bg || Math.abs(cam.x - b.x) > BM) {
    const g = Fast.bg = b.g; g.setTransform(Q.bs, 0, 0, Q.bs, BM * Q.bs, BM * Q.bs); g.globalAlpha = 1; S.back(g, cam); b.n = Fast.n; b.x = cam.x;
  }
  c.drawImage(b.k, -BM - (cam.x - b.x) * .72, -BM, VW + BM * 2, VH + BM * 2);
}

class FigSprite {
  // figürün ayak noktasına göre kapladığı kutu (oyun pikseli)
  box(A) {
    const J = A.J, U = A.U, X = [], Y = [], add = (p, m) => { const w = A.world(p), x = w[0] - A.x, y = w[1] - A.y; X.push(x - m, x + m); Y.push(y - m, y + m); }, m = 15 * U;
    for (const k of ['ne', 'fe', 'nk', 'fk', 'ns', 'fs', 'pel']) add(J[k], 12 * U); for (const k of ['nh', 'fh', 'nf', 'ff']) add(J[k], m);
    for (const h of [[-66, -78], [62, -78], [62, 66], [-66, 66]]) add(A.headPt(h), 4);
    if (A.chains) for (const id in A.chains) for (const n of A.chains[id]) { X.push(n.x - A.x - 34, n.x - A.x + 34); Y.push(n.y - A.y - 34, n.y - A.y + 34); }
    let x0 = Math.min(...X) - 15, x1 = Math.max(...X) + 15, y0 = Math.min(...Y) - 11, y1 = Math.max(...Y) + 8;
    if (A.under || A.mid || A.over || A.body) { const e = 46 * U; x0 -= e; x1 += e; y0 -= e; y1 += A.under ? e * .6 : e * .3; }   // elde balta, kol, gitar…
    return [Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)];
  }
  render(A, zoom) {
    const b = this.box(A), S = this.S = Math.min(2.6, Fast.px * zoom), w = Math.ceil((b[2] - b[0]) * S), h = Math.ceil((b[3] - b[1]) * S); let k = this.k;
    if (!k || k.width < w || k.height < h || k.width * k.height > w * h * 2.4 + 90000 || this.sw !== Fast.sw) { k = this.k = mkCanvas(Math.ceil(w / 80) * 80, Math.ceil(h / 80) * 80); this.sw = Fast.sw; this.g = k.getContext('2d', { willReadFrequently: Fast.sw }); }
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, k.width, k.height); g.setTransform(S * A.dir * A.U, 0, 0, S * A.U, -b[0] * S, -b[1] * S);
    Bone.S = Math.round(S * A.U * 2) / 2; Bone.sw = Fast.sw; Bone.on = Fast.bones; try { drawFigure(g, A); } finally { Bone.on = false; } this.b = b; this.w = w; this.h = h;
  }
  // gerekiyorsa yeniden çizer: iki karakter sırayla, vuruş donmasında hiç
  update(A, zoom) {
    const key = A.s + A.dir + (A.mvN || '') + (A.body ? 1 : 0) + (A.mid ? 1 : 0) + (A.over ? 1 : 0) + (A.under ? 1 : 0) + A.noNear + A.noFar + zoom;
    if (this.k && key === this.key && ((A.st === this.st && A.t === this.t) || (Fast.n + (A.side | 0)) % Fast.rate)) return;
    this.key = key; this.st = A.st; this.t = A.t; this.render(A, zoom);
  }
  draw(c) { const b = this.b; c.drawImage(this.k, 0, 0, this.w, this.h, b[0], b[1], this.w / this.S, this.h / this.S); }
}

/* ---------- yazı belleği ---------- */
const _tx = new Map(), _tm = document.createElement('canvas').getContext('2d');
function txt(c, s, x, y, size, o = {}) {
  if ((c !== Fast.main && c !== Fast.bg) || o.raw || !s) return txtRaw(c, s, x, y, size, o);
  const f = o.fill, key = s + '|' + size + '|' + (o.it ? 1 : 0) + (o.w || 900) + (o.font || '') + (o.al || '') + (o.base || '') + (o.ls || 0) + '|' + (o.max || 0) + (Array.isArray(f) ? f.join() : f) + '|' + (o.st || '') + (o.sw || '') + (o.st2 || '') + (o.sw2 || '') + (o.drop || '') + (o.dropCol || '') + Fast.tx;
  let q = _tx.get(key);
  if (!q) {
    _tm.font = `${o.it ? 'italic ' : ''}${o.w || 900} ${size}px ${o.font || FONT}`; if ('letterSpacing' in _tm) _tm.letterSpacing = (o.ls || 0) + 'px';
    let w = _tm.measureText(s).width, k = 1; if (o.max && w > o.max) { k = o.max / w; w = o.max; }
    const p = Math.max(o.sw || (o.st ? size * .16 : 0), o.sw2 || 0) * k + (o.drop || 0) + size * .22 + 3, W = w + p * 2, H = size * 1.5 * k + p * 2, ox = p + (o.al === 'left' ? 0 : o.al === 'right' ? w : w / 2), oy = H / 2, S = Math.min(Fast.tx, 2000 / W), cv = mkCanvas(W * S, H * S), g = cv.getContext('2d');
    g.setTransform(S, 0, 0, S, 0, 0); txtRaw(g, s, ox, oy, size, { ...o, a: undefined, rot: 0, scale: 0, skew: 0 });
    if (_tx.size > 260) { for (const [i, v] of _tx) if (Fast.n - v.u > 240) _tx.delete(i); while (_tx.size > 240) _tx.delete(_tx.keys().next().value); }
    _tx.set(key, q = { cv, W, H, ox, oy });
  }
  q.u = Fast.n; const pl = !o.rot && !o.scale && !o.skew, ga = c.globalAlpha; if (o.a !== undefined) c.globalAlpha = ga * o.a;
  if (pl) c.drawImage(q.cv, x - q.ox, y - q.oy, q.W, q.H);
  else { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.scale) c.scale(o.scale, o.scale); if (o.skew) c.transform(1, 0, -o.skew, 1, 0, 0); c.drawImage(q.cv, -q.ox, -q.oy, q.W, q.H); c.restore(); }
  c.globalAlpha = ga;
}

/* ---------- hangi yol daha hızlı? ----------
   Açılışta aynı figürü işlemciyle ve ekran kartıyla birkaç kez çizip süresini ölçer. */
function probeSpeed() {
  try {
    const f = new Fighter(CH.mete, 0, 0, { f: [], proj: [] }), v = mkCanvas(640, 460), vc = v.getContext('2d', { alpha: false }), one = mkCanvas(1, 1).getContext('2d'); f.reset(300, 1);
    const run = sw => {
      Fast.sw = sw; Bone.m.clear(); const q = new FigSprite(), go = n => { for (let i = 0; i < n; i++) { f.p.lean = i % 5; f.p.nhx = 8 + i % 4; f.resolve(); q.render(f, 1.07); vc.setTransform(1, 0, 0, 1, 300, 440); q.draw(vc); } one.drawImage(v, 0, 0, 1, 1); one.getImageData(0, 0, 1, 1); };
      go(6); const t = performance.now(); go(12); return (performance.now() - t) / 12;
    }, s = run(true), h = run(false), b = Math.min(s, h);
    Fast.sw = s < h * .8; Fast.ms = { islemci: +s.toFixed(1), kart: +h.toFixed(1) }; Fast.best = b;
  } catch (e) { Fast.sw = true; }
  Bone.m.clear();
}
