'use strict';
/* GANİLER — harita altyapısı: paralaks katmanlar, perspektifli zemin, seyirciler.
   Haritaların kendisi stage_*.js dosyalarında. */

const LAY = 1.25, PAD = 44;          // katman çözünürlüğü ve sarsıntı payı
const FY0 = 540;                      // zeminin arka kenarı
const STAGES = {};
const OLB = '#24141f';                // arka plan kontur rengi

// p: paralaks katsayısı. x=0, kamera en soldayken ekranın sol kenarı
function lay(p, y0, y1, fn, sc = LAY) {
  const W = VW + (STAGE_W - VW) * p, w = W + PAD * 2, h = y1 - y0, k = mkCanvas(w * sc, h * sc), c = k.getContext('2d');
  c.scale(sc, sc); c.translate(PAD, -y0); c.lineJoin = c.lineCap = 'round'; fn(c, W);
  return { k, p, draw(q, cam) { q.drawImage(k, -cam.x * p - PAD, y0, w, h); } };
}
// Zemin: her satır kendi derinliğine göre kayar (SF2 tarzı)
function flr(pb, fn, sc = LAY) {
  const f = y => pb + (y - FY0) / (FLOOR - FY0) * (1 - pb), y1 = VH + 40, W = Math.ceil(VW + (STAGE_W - VW) * f(y1) + PAD * 2), M = (W - VW) / 2, cx = STAGE_W / 2;
  const k = mkCanvas(W * sc, (y1 - FY0) * sc), c = k.getContext('2d'); c.scale(sc, sc); c.translate(0, -FY0); c.lineJoin = c.lineCap = 'round';
  const X = (gx, y) => W / 2 + (gx - cx) * f(y);                          // zemin noktası -> doku
  const rows = dz => { const o = []; for (let z = 1 / f(FY0); z > 1 / f(y1); z -= dz) o.push(FY0 + (1 / z - pb) / (1 - pb) * (FLOOR - FY0)); o.push(y1); return o; };
  fn(c, { X, f, rows, W, y1, L: cx - W / 2 / pb, R: cx + W / 2 / pb });
  // kayma y ile doğrusal değiştiği için tek bir eğme matrisi yeterli
  return { f, X, draw(q, cam) { const d = cam.x - (STAGE_W - VW) / 2, s = (1 - pb) / (FLOOR - FY0); q.save(); q.transform(1, 0, -d * s, 1, -M - d * (pb - FY0 * s), 0); q.drawImage(k, 0, FY0, W, y1 - FY0); q.restore(); } };
}
// zemindeki bir noktanın ekran x'i
const gx2s = (S, gx, y, cam) => VW / 2 + (gx - VW / 2 - cam.x) * S.L.floor.f(y);

/* ---------- ortak çizim parçaları ---------- */
function bx(c, x, y, w, h, col, ol = OLB, lw = 2.5, r = 0) { if (r) rr(c, x, y, w, h, r); else { c.beginPath(); c.rect(x, y, w, h); } c.fillStyle = col; c.fill(); if (ol) { c.strokeStyle = ol; c.lineWidth = lw; c.stroke(); } }
function sig(c, s, x, y, w, h, o = {}) { // tabela
  bx(c, x, y, w, h, o.bg || '#c9282d', o.ol || OLB, o.lw || 3, o.r || 3);
  if (o.in) { c.strokeStyle = o.in; c.lineWidth = 2; rr(c, x + 5, y + 5, w - 10, h - 10, 2); c.stroke(); }
  txt(c, s, x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 1), o.size || h * .62, { fill: o.fg || '#fff', w: o.w || 900, max: w - (o.mx || 18), it: o.it, st: o.st, sw: o.sw });
}
function shade(c, x, y, w, h, a, dir = 0) { const g = dir ? c.createLinearGradient(x, 0, x + w, 0) : c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(20,8,24,${dir < 0 ? a : 0})`); g.addColorStop(1, `rgba(20,8,24,${dir < 0 ? 0 : a})`); c.fillStyle = g; c.fillRect(x, y, w, h); }
function glow(c, x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, alpha(col, a)); g.addColorStop(.45, alpha(col, a * .4)); g.addColorStop(1, alpha(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
function bricks(c, x, y, w, h, R, o) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = o.gap; c.fillRect(x, y, w, h); const bw = o.w || 34, bh = o.h || 14;
  for (let j = 0, yy = y; yy < y + h; j++, yy += bh) for (let xx = x - (j % 2 ? bw / 2 : 0); xx < x + w; xx += bw) { c.fillStyle = mix(o.col, o.col2, R()); if (R() > (o.miss || 0)) c.fillRect(xx + 1, yy + 1, bw - 2, bh - 2); }
  c.restore();
}
function tyre(c, x, y, r, side) {
  if (side) { bx(c, x - r, y - r * .42, r * 2, r * .84, '#2b2a30', '#121015', 2.5, r * .36); c.strokeStyle = '#45434c'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) line(c, x + i * r * .26, y - r * .3, x + i * r * .26 + 3, y + r * .3); return; }
  dot(c, '#2b2a30', x, y, r); c.strokeStyle = '#121015'; c.lineWidth = 2.5; c.stroke(); dot(c, '#17151a', x, y, r * .56); dot(c, '#8c8a92', x, y, r * .46); dot(c, '#5a5862', x, y, r * .16);
}
function pot(c, x, y, s, col) { fillPoly(c, '#a8543a', [x - 9 * s, y - 14 * s, x + 9 * s, y - 14 * s, x + 6 * s, y, x - 6 * s, y]); c.fillStyle = '#3f7a4a'; for (const [a, b, r] of [[-7, -20, 7], [6, -21, 7], [0, -27, 8]]) { circ(c, x + a * s, y + b * s, r * s); c.fill(); } if (col) for (const [a, b] of [[-8, -24], [5, -28], [1, -20], [9, -20]]) dot(c, col, x + a * s, y + b * s, 2.6 * s); }

/* ================= SEYİRCİLER ================= */
// Çizgi insan: o = {h,w,skin,hair,hs,top,pants,skirt,hat,beard,prop,...}, fr: 0-1 bekleme, 2-3 tezahürat, 4 şaşkın
function npcDraw(c, o, fr) {
  const H = o.h || 232, k = H / 232, w = o.w || 1, ch = fr === 2 || fr === 3, oh = fr === 4, b = fr === 1 ? 2 : fr === 3 ? 6 : 0, OL = '#22131e';
  c.save(); c.scale(k, k); c.lineJoin = c.lineCap = 'round';
  const hip = -104 + b, nk = -182 + b, sw = 24 * w, S = o.skin || '#e0a67e', T = o.top || '#5a7a9a', Pn = o.pants || '#3a3f58';
  const limb = (p, lw, col) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); if (p.length > 2) c.quadraticCurveTo(p[1][0], p[1][1], p[2][0], p[2][1]); else c.lineTo(p[1][0], p[1][1]); c.strokeStyle = OL; c.lineWidth = lw + 5; c.stroke(); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); };
  // bacaklar
  if (o.skirt) { limb([[-8, -50], [-9, -6]], 9, S); limb([[9, -50], [10, -6]], 9, S); }
  else { limb([[-9 * w, hip], [-12 * w, -52], [-12 * w, -8]], 17 * w, mix(Pn, '#140a18', .18)); limb([[9 * w, hip], [12 * w, -52], [12 * w, -8]], 17 * w, Pn); }
  for (const s of [-1, 1]) { rr(c, s * 12 * w - 11, -10, 23, 11, 5); c.fillStyle = o.shoe || '#2a2228'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.5; c.stroke(); }
  // kollar: arkada kalan
  const elb = ch ? [[-sw - 14, nk - 8], [-sw - 6, nk - 50]] : oh ? [[-sw - 24, nk + 4], [-13, nk - 26]] : o.arms === 'x' ? null : [[-sw - 11, nk + 42], [-sw - 3, nk + 78]];
  const eR = ch ? [[sw + 14, nk - 10], [sw + 4, nk - 54]] : oh ? [[sw + 24, nk + 4], [13, nk - 26]] : o.arms === 'x' ? null : o.prop ? [[sw + 10, nk + 44], [sw + 16, nk + 48]] : [[sw + 11, nk + 42], [sw + 3, nk + 78]];
  const arm = (s, e) => { if (!e) return; const L = o.sleeve === 0 ? S : T; limb([[s * (sw - 5), nk + 13], e[0], e[1]], 11 * w, o.sleeve === 2 ? T : S); limb([[s * (sw - 5), nk + 13], [lerp(s * (sw - 5), e[0][0], .62), lerp(nk + 13, e[0][1], .62)]], 13 * w, L); dot(c, S, e[1][0], e[1][1], 7.5); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); };
  if (!oh) { arm(-1, elb); }
  // gövde
  c.beginPath(); c.moveTo(-sw + 4, nk + 4); c.quadraticCurveTo(0, nk - 5, sw - 4, nk + 4); c.quadraticCurveTo(sw + 5, nk + 14, sw - 1, nk + 38); const bl = o.belly || 0; c.quadraticCurveTo(sw + bl, hip - 18, sw - 3 + bl * .5, hip + 8); c.lineTo(-sw + 3 - bl * .5, hip + 8); c.quadraticCurveTo(-sw - bl, hip - 18, -sw + 1, nk + 38); c.quadraticCurveTo(-sw - 5, nk + 14, -sw + 4, nk + 4); c.closePath();
  c.fillStyle = T; c.fill(); c.save(); c.clip(); c.fillStyle = 'rgba(20,8,24,.22)'; c.fillRect(-60, nk - 10, 60 - 8, 120); if (o.deco) o.deco(c, nk, hip, sw); c.restore(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke();
  if (o.skirt) { fillPoly(c, o.skirt, [-sw + 4, hip, sw - 4, hip, sw + 6, -46, -sw - 6, -46]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); }
  if (o.apron) { fillPoly(c, o.apron, [-sw + 9, nk + 26, sw - 9, nk + 26, sw - 2, hip + 30, -sw + 2, hip + 30]); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); }
  if (o.arms === 'x' && !ch && !oh) { limb([[-sw + 2, nk + 14], [-sw - 8, nk + 44], [10, nk + 42]], 11, T); limb([[sw - 2, nk + 14], [sw + 8, nk + 46], [-8, nk + 48]], 11, T); }
  // kafa
  rr(c, -8, nk - 12, 16, 20, 6); c.fillStyle = mix(S, '#5a2a30', .25); c.fill();
  const hy = nk - 30; c.fillStyle = o.hair || '#2c1d1a';
  if (o.hs === 'long') { rr(c, -23, hy - 22, 46, 64, 20); c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); }
  if (o.hs === 'scarf') { oval(c, 0, hy + 2, 25, 29); c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); }
  oval(c, 0, hy, 18.5, 22); c.fillStyle = S; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.8; c.stroke();
  if (o.beard) { c.save(); oval(c, 0, hy, 18.5, 22); c.clip(); c.fillStyle = o.beard; c.beginPath(); c.moveTo(-20, hy + 2); c.quadraticCurveTo(0, hy + 10, 20, hy + 2); c.lineTo(20, hy + 30); c.lineTo(-20, hy + 30); c.fill(); c.restore(); }
  if (o.mus) { c.strokeStyle = o.mus; c.lineWidth = 5; c.beginPath(); c.moveTo(-9, hy + 9); c.quadraticCurveTo(0, hy + 4, 9, hy + 9); c.stroke(); }
  // yüz
  c.fillStyle = '#1c1018'; const ey = hy - 2; for (const s of [-1, 1]) { if (oh) { dot(c, '#fff', s * 7, ey, 4.4); dot(c, '#1c1018', s * 7, ey, 1.8); } else { oval(c, s * 7, ey, 2, fr === 1 ? 2.7 : 2.7); c.fillStyle = '#1c1018'; c.fill(); } c.strokeStyle = mix(o.hair || '#2c1d1a', '#000000', .2); c.lineWidth = 2.6; line(c, s * 3.5, ey - 7 - (oh ? 3 : 0), s * 11, ey - 7.5 - (oh ? 2 : 0) + (ch ? 1 : 0)); }
  if (o.glass) { c.strokeStyle = '#241a22'; c.lineWidth = 2; for (const s of [-1, 1]) { circ(c, s * 7.4, ey, 6); c.stroke(); } }
  c.strokeStyle = mix(S, '#5a2028', .5); c.lineWidth = 2; c.beginPath(); c.moveTo(0, hy + 1); c.lineTo(1.5, hy + 6); c.stroke();
  if (ch || oh) { oval(c, 0, hy + 12.5, oh ? 4 : 6.5, oh ? 5.5 : 5); c.fillStyle = '#6a1a24'; c.fill(); if (ch) { c.fillStyle = '#fff'; c.fillRect(-4.5, hy + 8.4, 9, 2.4); } } else { c.strokeStyle = '#6a2a2c'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-5, hy + 12); c.quadraticCurveTo(0, hy + (o.sad ? 10 : 14.5), 5, hy + 12); c.stroke(); }
  // saç / şapka
  c.fillStyle = o.hair || '#2c1d1a'; c.strokeStyle = OL; c.lineWidth = 2.6;
  const cap = d => { c.beginPath(); c.moveTo(-19.5, hy + d); c.quadraticCurveTo(-22, hy - 26, 0, hy - 26); c.quadraticCurveTo(22, hy - 26, 19.5, hy + d); c.quadraticCurveTo(15, hy - 11, 3, hy - 13); c.quadraticCurveTo(-12, hy - 13, -19.5, hy + d); c.closePath(); c.fill(); c.stroke(); };
  if (o.hs === 'mohawk') { c.beginPath(); c.moveTo(-6, hy - 18); for (let i = 0; i < 6; i++) { c.lineTo(-8 + i * 3, hy - 46 + Math.abs(i - 2.5) * 5); c.lineTo(-5 + i * 3, hy - 24); } c.lineTo(8, hy - 17); c.closePath(); c.fill(); c.stroke(); }
  else if (o.hs === 'bald') { c.strokeStyle = 'rgba(255,255,255,.5)'; line(c, 4, hy - 17, 10, hy - 14); c.fillStyle = o.hair; rr(c, -21, hy - 6, 6, 12, 3); c.fill(); rr(c, 15, hy - 6, 6, 12, 3); c.fill(); }
  else if (o.hs === 'bun') { circ(c, 0, hy - 30, 10); c.fill(); c.stroke(); cap(0); }
  else if (o.hs === 'afro') { oval(c, 0, hy - 14, 30, 24); c.fill(); c.stroke(); oval(c, 0, hy + 3, 17, 17); c.fillStyle = S; c.save(); c.beginPath(); c.rect(-20, hy - 12, 40, 12); c.clip(); oval(c, 0, hy, 18, 21); c.fill(); c.restore(); for (const s of [-1, 1]) dot(c, '#1c1018', s * 7, ey, 2.2); }
  else if (o.hs !== 'scarf') cap(o.hs === 'long' ? 8 : -3);
  if (o.hs === 'scarf') { oval(c, 0, hy + 1, 16, 19); c.lineWidth = 3; c.strokeStyle = o.hair; c.stroke(); }
  if (o.hat === 'beanie') { c.beginPath(); c.moveTo(-20, hy - 9); c.quadraticCurveTo(-20, hy - 34, 0, hy - 34); c.quadraticCurveTo(20, hy - 34, 20, hy - 9); c.closePath(); c.fillStyle = o.hatc; c.fill(); c.strokeStyle = OL; c.stroke(); bx(c, -21, hy - 15, 42, 9, mix(o.hatc, '#ffffff', .2), OL, 2.2, 4); }
  if (o.hat === 'cap') { c.beginPath(); c.moveTo(-20, hy - 9); c.quadraticCurveTo(-18, hy - 30, 2, hy - 29); c.quadraticCurveTo(20, hy - 28, 20, hy - 9); c.closePath(); c.fillStyle = o.hatc; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); rr(c, -4, hy - 13, 33, 7, 3); c.fill(); c.stroke(); }
  if (o.hat === 'kasket') { oval(c, 0, hy - 17, 24, 11); c.fillStyle = o.hatc; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); oval(c, 6, hy - 10, 18, 5); c.fill(); c.stroke(); }
  if (o.prop && !ch && !oh) { c.save(); c.translate(sw + 16, nk + 48); o.prop(c); c.restore(); }
  if (o.prop && ch && o.keep) { c.save(); c.translate(sw + 4, nk - 54); o.prop(c); c.restore(); }
  arm(1, eR); if (oh) arm(-1, elb);
  c.restore();
}
// Mahalle apartmanı: (x, y) sol alt köşe. o: renk, kat, cephe düzeni; R tohumlu rastgele
function apartman(c, R, x, y, w, kat, o = {}) {
  const kh = o.kh || 62, h = kat * kh, q = o.col, S = mix(q, '#1c1430', .28), OL = '#2a2030', n = Math.max(2, Math.round(w / 74)), bw = w / n;
  bx(c, x, y - h, w, h, q, OL, 3); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x + 2, y - h + 2, w * .12, h - 4); c.fillStyle = 'rgba(30,16,50,.16)'; c.fillRect(x + w * .8, y - h + 2, w * .2 - 2, h - 4); bx(c, x - 6, y - h - 9, w + 12, 11, S, OL, 2.6);
  for (let k = 0; k < kat; k++) { const Y = y - h + k * kh; c.fillStyle = S; c.fillRect(x + 1.5, Y + kh - 5, w - 3, 4);
    for (let i = 0; i < n; i++) {
      const X = x + i * bw, bal = o.bal !== 0 && (i + (o.sf || 0)) % 2 === 0, lit = R() < (o.lit || .12), cam = lit ? '#ffe0a0' : '#54708c';
      bx(c, X + bw * .2, Y + 11, bw * .6, bal ? kh - 16 : kh * .5, cam, OL, 2.2); c.fillStyle = 'rgba(255,255,255,.3)'; fillPoly(c, 'rgba(255,255,255,.26)', [X + bw * .24, Y + kh * .5, X + bw * .34, Y + kh * .5, X + bw * .5, Y + 13, X + bw * .4, Y + 13]); c.strokeStyle = OL; c.lineWidth = 1.8; line(c, X + bw * .5, Y + 11, X + bw * .5, Y + 11 + (bal ? kh - 16 : kh * .5));
      if (R() < .4) { c.fillStyle = ['#f4ece0', '#d8a0a0', '#a8c0a0'][Math.floor(R() * 3)]; c.fillRect(X + bw * .22, Y + 13, bw * .14, kh * .42); }                             // perde
      if (bal) { bx(c, X + 3, Y + kh * .56, bw - 6, kh * .36, mix(q, '#ffffff', .35), OL, 2.4); c.strokeStyle = 'rgba(42,32,48,.5)'; c.lineWidth = 1.6; for (let j = 1; j < 6; j++) line(c, X + 3 + j * (bw - 6) / 6, Y + kh * .58, X + 3 + j * (bw - 6) / 6, Y + kh * .9);
        if (R() < .45) { c.strokeStyle = OL; c.lineWidth = 1.4; line(c, X + 4, Y + kh * .5, X + bw - 4, Y + kh * .5); for (let j = 0; j < 4; j++) bx(c, X + 8 + j * (bw - 18) / 4, Y + kh * .5, (bw - 26) / 4, 13 + R() * 9, ['#e0485a', '#f4f0e8', '#3a7ac0', '#e8b83a', '#5aa06a'][Math.floor(R() * 5)], OL, 1.5); } }   // çamaşır
      else if (R() < .35) { bx(c, X + bw * .28, Y + kh * .7, bw * .4, 13, '#e4e6ea', OL, 1.8, 1); circ(c, X + bw * .42, Y + kh * .7 + 6.5, 4.4); c.strokeStyle = '#8a90a0'; c.stroke(); }   // klima
    } }
  for (let i = 0; i < 3; i++) if (R() < .7) { const X = x + w * (.16 + i * .3), Y = y - h - 9; c.strokeStyle = OL; c.lineWidth = 3; line(c, X, Y, X, Y - 15); c.save(); c.translate(X, Y - 20); c.rotate(-.5); oval(c, 0, 0, 12, 14); c.fillStyle = '#d8dce4'; c.fill(); c.lineWidth = 2.4; c.stroke(); c.restore(); }   // çanak anten
  if (o.depo !== 0 && R() < .6) { bx(c, x + w * .7, y - h - 38, 34, 26, '#b8bcc8', OL, 2.4, 8); c.strokeStyle = OL; line(c, x + w * .7 + 5, y - h - 12, x + w * .7 + 5, y - h - 7); line(c, x + w * .7 + 29, y - h - 12, x + w * .7 + 29, y - h - 7); }                                          // su deposu
}
// Zemin katta dükkân: tabela, tente, vitrin
function dukkan(c, x, y, w, ad, o = {}) {
  const OL = '#2a2030'; bx(c, x, y - 128, w, 128, '#4a4652', OL, 3); bx(c, x + 8, y - 78, w - 62, 66, o.cam || '#ffe4ac', OL, 3); bx(c, x + w - 46, y - 80, 38, 80, '#3a4a5c', OL, 3); c.fillStyle = o.cam || '#ffe4ac'; c.fillRect(x + w - 41, y - 75, 28, 48);
  if (o.ic) { c.save(); c.beginPath(); c.rect(x + 9, y - 77, w - 64, 64); c.clip(); c.translate(x + 8, y - 12); o.ic(c, w - 62); c.restore(); } fillPoly(c, 'rgba(255,255,255,.22)', [x + 20, y - 13, x + 42, y - 13, x + 74, y - 77, x + 52, y - 77]);
  sig(c, ad, x + 2, y - 126, w - 4, 34, { bg: o.bg, fg: o.fg, size: o.size || 23, mx: 14 });
  if (o.tente) { const n = Math.round(w / 22); for (let i = 0; i < n; i++) { fillPoly(c, i % 2 ? '#f4f0e8' : o.tente, [x + i * w / n, y - 92, x + (i + 1) * w / n, y - 92, x + (i + 1) * (w + 12) / n - 6, y - 70, x + i * (w + 12) / n - 6, y - 70]); } c.strokeStyle = OL; c.lineWidth = 2.6; poly(c, [x, y - 92, x + w, y - 92, x + w + 6, y - 70, x - 6, y - 70]); c.stroke(); }
}
const _spr = {};
function sprite(key, w, h, fn, sc = LAY) { return _spr[key] || (_spr[key] = (() => { const k = mkCanvas(w * sc, h * sc), c = k.getContext('2d'); c.scale(sc, sc); c.translate(w / 2, h - 12); c.lineJoin = c.lineCap = 'round'; fn(c); return { k, w, h }; })()); }
function tint(s, col, a) { if (s.tn) return s; const c = s.k.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, s.k.width, s.k.height); c.restore(); s.tn = 1; return s; }
function npcFrames(key, o, amb) { return [0, 1, 2, 3, 4].map(f => tint(sprite(key + f, 190 * (o.w > 1.2 ? 1.2 : 1), (o.h || 232) * 1.34, c => npcDraw(c, o, f)), amb[0], amb[1])); }

// Maçta olmayan Ganiler arkada maçı izler
const FANP = [
  { ...P.stand, ex: 'flat' }, { ...P.stand, py: 48.2, head: 4, ex: 'smile' },
  { py: 48.6, lean: -5, nhx: -15, nhy: -25, fhx: 22, fhy: -27, nfx: -9, ffx: 9, ex: 'shout' }, { py: 46, lean: 5, nhx: -12, nhy: -14, fhx: 24, fhy: -12, nfx: -9, ffx: 9, ex: 'laugh' },
  { py: 47, lean: 4, nhx: 4, nhy: -9, fhx: 13, fhy: -11, nt: 'open', ft: 'open', nfx: -9, ffx: 9, ex: 'hurt' },
];
function fanFrames(id, amb, sc = .68, dir = 1) {
  const l = FANP.map((p, i) => tint(sprite(`fan${id}${sc}${dir}${i}${amb[0]}`, 320 * sc * 1.1, 470 * sc, c => {
    const a = new Actor(CH[id], 0); a.U *= sc; a.x = 0; a.y = 0; a.dir = dir; a.pose(mkPose(CH[id].idle, p), 1); a.resolve(); a.hair(true); for (let q = 0; q < 30; q++) a.hair(); a.blink = 99; a.draw(c);
  }), amb[0], amb[1]));
  l.mir = () => fanFrames(id, amb, sc, -dir); return l;   // ters bakan: tişört yazısı düz kalsın
}
class Crowd {
  constructor() { this.l = []; this.ex = 0; this.oh = 0; }
  add(fr, x, y, p, flip, o = {}) { if (flip && fr.mir) { fr = fr.mir(); flip = 0; } this.l.push({ fr, x, y, p, flip, s: this.l.length * 37 % 91, ...o }); return this; }
  tick(W) {
    if (this.ex > 0) this.ex--; if (this.oh > 0) this.oh--;
    if (!W) return;
    const big = W.shT > 0 && W.sh > 9;
    if (big && !this.pb) { this.oh = 26; this.ex = Math.max(this.ex, 110); } this.pb = big;
    if (W.notes.length && W.notes[W.notes.length - 1].t === 1) this.ex = Math.max(this.ex, 70);
    if (W.phase === 'ko' || W.phase === 'time') this.ex = Math.max(this.ex, W.pt < 40 ? 0 : 30);
    if (W.phase === 'ko' && W.pt < 40) this.oh = 2;
  }
  draw(c, cam, t, sel) {
    for (const q of this.l) {
      if (sel && !sel(q)) continue;
      const x = q.x - cam.x * q.p; if (x < -160 || x > VW + 160) continue;
      let f = Math.floor((t + q.s) / 46) % 2, dy = 0;
      if (!q.calm) { if (this.oh > 0 && q.s % 5) f = 4; else if (this.ex > q.s % 40) { f = 2 + Math.floor((t + q.s) / 9) % 2; dy = f === 2 ? -5 : 0; } }
      const s = q.fr[f]; c.save(); c.translate(x, q.y + 12 + dy); if (q.flip) c.scale(-1, 1); c.drawImage(s.k, -s.w / 2, -s.h, s.w, s.h); c.restore();
    }
  }
}

/* ---------- harita örneği ---------- */
class Stage {
  constructor(id, out = []) {              // out: maçtaki dövüşçüler (seyirci olmasın)
    const D = this.D = STAGES[id]; this.id = id; this.t = 0; if (!D.L) D.L = D.build(); this.L = D.L;
    this.fans = CHARS.map(c => c.id).filter(i => !out.includes(i)); this.crowd = new Crowd(); D.init(this);
  }
  tick(W) { this.t++; this.crowd.tick(W); this.D.tick(this, W); }
  back(c, cam) { this.D.back(c, cam, this); }
  front(c, cam) { if (this.D.front) this.D.front(c, cam, this); }
}
// çevrim: her n karede bir, k kare süren olay; döner 0..1 ya da -1
const cyc = (t, n, k, o = 0) => { const q = (t + o) % n; return q < k ? q / k : -1; };
