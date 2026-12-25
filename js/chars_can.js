'use strict';
/* GANİLER — 11. dövüşçü: CAN. Bütün parçaları bu dosyada (chars_ek.js gibi).
   Batum'da yaşar. HİKÂYE KURALI: öteki Ganilerle hiç yüz yüze gelmez, yalnızca telefondan yazışır; ara sahnelerde aynı kareye koyma.
   Güçleri balıkçılık: olta rakibi kendine çeker, torikle tokatlar. Süperi sanal kumar: kasa açar, her seferinde kazanır, çıkan altın bıçak rakibin tepesine iner. */
CHARS.push({
  id: 'can', name: 'CAN', full: 'CAN', nick: 'ÇEVRİMDIŞI', cm: 180, kg: 82, build: 'ORTA BOY, SAĞLAM', about: 'Batum’da yaşar. Gündüz balık tutar, gece kasa açar. Kimse yüzünü görmedi.',
  body: BODY({ sh: 13, chest: 12, waist: 10.2, hip: 9.6, belly: .8, delt: 5.5, rArm: 4.6, rElb: 3.6, rFore: 4.1, rWri: 2.8, rThi: 7.5, rKnee: 5, rCalf: 5.3, neck: 4.6, fist: 1.08, head: 1.05, def: .2 }),
  outfit: { sleeve: .62, slvW: 1.5, legW: 1.14, cuff: 1.55, shoe: 'sneaker', hem: -.2 },
  pals: [
    { skin: '#e8bd9a', hair: '#2a1b16', shirt: '#1e2540', kol: '#15151b', pants: '#2b2d36', shoe: ['#17171c', '#f4f4f6'] },
    { skin: '#e8bd9a', hair: '#2a1b16', shirt: '#6a7258', kol: '#23231e', pants: '#4a4236', shoe: ['#f4f4f6', '#6a7258'] },
  ],
  chains: [], idle: { lean: 5, bend: 4, nhx: 8, nhy: 14, fhx: 26, fhy: 5 },
  ink(c, part, L, near, pal) { if (part === 'nk') return; const t = tone(pal.kol, !near); c.fillStyle = t.b; if (part === 'ua') c.fillRect(L * .6, -12, L, 24); else { c.fillRect(-9, -12, 9 + L * .56, 24); c.fillStyle = t.h; c.fillRect(L * .52, -12, .8, 24); } },   // tişörtün altından çıkan siyah kolluk
  torsoArt(c, A, T) { const t = tone(A.pal.shirt); flood(c, t.b); folds(c, T, { s: t.h }, .5); folds(c, T, t, .6); c.strokeStyle = t.s; c.lineWidth = 1.2; tLine(c, T, [[-1.1, -.14], [0, -.18], [1.1, -.14]]); },
  collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .9); },
  legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .6; line(c, 0, 1.4, L, 1); c.globalAlpha = 1; },
  quotes: ['Bağlantı koptu. Senin tarafta.', 'Oltayı attım, sen geldin.', 'Bir kasa daha açsam şimdi batardım.', 'Yüz yüze tanışmamız böyle olsun istemezdim.'],
  ending: ['Can kupayı kargoyla istedi.', 'Adres kısmına “Batum, deniz tarafı” yazdı. Kargocu iki hafta aradı.', 'Kupa geldi. Gruba fotoğrafını attı. Yüzü yine kadrajda yoktu.'],
});
CH.can = CHARS[CHARS.length - 1];
HEADS.can = {
  draw(c, A) {
    const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -20, jy: 24, cw: 12, cy: 49, mx: 34, kx: 37, bx: 35 }));
    drawFaceBase(c, face, t, [-20, 3, 1]);
    drawFace(c, A, {
      iris: '#3a2418', brow: A.pal.hair, bth: 6.2, nose: 1.02, lid: .84, bearded: 1, eN: [6.4, -4, 16, 11], eF: [27.4, -4, 11, 10.4],
      beard: c => {                                                        // gür, yuvarlak kesilmiş sakal; bıyıkla birleşik
        const s = new Path2D('M-22,4 C-27,20 -25,38 -14,50 C-5,61 6,66 17,66 C31,66 38,56 40,43 C41,30 40,20 37,10 C36,16 33,20 30,21 C24,18 14,18 8,21 C0,23 -6,18 -10,10 C-13,5 -18,1 -22,4 Z');
        c.fillStyle = h.b; c.strokeStyle = h.l; c.lineWidth = 1.6; c.fill(s); c.stroke(s); c.save(); c.clip(s); c.lineWidth = 1.5; const R = seeded(9);
        for (let i = 0; i < 46; i++) { const x = -22 + R() * 62, y = 8 + R() * 54; c.strokeStyle = i % 2 ? h.h : h.s; c.globalAlpha = .7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2, y + 4, x + (x < 10 ? 4 : -1), y + 8); c.stroke(); } c.restore();
        const m = new Path2D('M21,18.6 C12,17.6 3,22 -1,33 C6,30 12,28.6 20,27.8 C27,28 32,29.6 37,33 C36,24 30,18.8 21,18.6 Z'); c.fillStyle = h.b; c.fill(m); c.lineWidth = 1.3; c.strokeStyle = h.l; c.stroke(m);
      },
    });
    // ortadan ayrılmış, iki yana perde gibi inen saç
    hairFill(c, new Path2D('M17,-45 C10,-39 0,-33 -6,-23 C-9,-17 -10,-10 -12,-4 L-17,0 L-19,-9 L-25,-3 L-28,5 L-36,6 C-45,-6 -49,-24 -43,-42 C-36,-62 -12,-73 12,-69 C34,-71 48,-56 48,-38 C49,-28 47,-17 43,-9 L40,-16 L37,-11 C36,-22 33,-31 28,-37 C24,-41 20,-44 17,-45 Z'), h, [['M15,-50 C0,-46 -12,-34 -16,-10', 0, 3], ['M12,-58 C-10,-56 -26,-40 -28,-6', 1, 3], ['M8,-65 C-18,-64 -38,-46 -38,-6', 0, 2.8], ['M20,-50 C32,-44 38,-34 40,-20', 1, 2.8], ['M22,-60 C38,-54 45,-42 45,-24', 0, 2.6]]);
    c.strokeStyle = h.l; c.lineWidth = 3; line(c, 17, -45, 14, -69);                                                                                          // ortadan ayrık
  },
};
Object.assign(STATS, { can: { wf: 4.4, wb: 3.7, jx: 6.6, def: 1.17, bob: [.1, .8], bars: [7, 7] } });
Object.assign(AIP, { can: { near: ['sp2', 110, 240], sup: [140, 900] } });
{
  const laptop = c => { bx(c, -11, -7, 22, 14, '#8a90a0', OUT, 1.7, 1.6); bx(c, -9, -5.4, 18, 10.4, '#7ad0f0', null, 0, .6); c.fillStyle = '#1c2438'; for (let i = 0; i < 4; i++) c.fillRect(-7.6, -4 + i * 2.3, [12, 8, 14, 6][i], 1); };
  window.laptopEl = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 6, h[1] - 3); c.rotate(-.1); laptop(c); c.restore(); };
  // olta: a eğim. Ucu oltaUcu ile aynı yerde durmalı, misina oradan çıkar
  const olta = a => (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0], h[1]); c.rotate(a); c.lineCap = 'round'; for (const [w, q] of [[4.6, OUT], [2.2, '#c8803a']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(-12, 1); c.quadraticCurveTo(24, -1, 58, 5); c.stroke(); } bx(c, -13, -1.6, 13, 5, '#2a2c36', OUT, 1.4, 1.6); dot(c, OUT, 5, 4.6, 4.6); dot(c, '#c8ccd8', 5, 4.6, 3); c.restore(); };
  const oltaUcu = f => [f.x + f.dir * f.H * .74, f.y - f.H * .93];
  // torik: L uzunluk, burnu +x yönünde
  const balik = (c, L, q = '#5a7a9a', w = 1.8) => {
    const p = new Path2D(`M${L * .5},0 C${L * .34},${-L * .2} ${-L * .1},${-L * .22} ${-L * .34},${-L * .04} L${-L * .54},${-L * .17} L${-L * .47},0 L${-L * .54},${L * .17} L${-L * .34},${L * .04} C${-L * .1},${L * .22} ${L * .34},${L * .2} ${L * .5},0 Z`), t = tone(q);
    c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = w * 2; c.stroke(p); c.fillStyle = t.b; c.fill(p); c.save(); c.clip(p); c.fillStyle = '#e8eef4'; oval(c, L * .06, L * .15, L * .4, L * .11); c.fill(); c.strokeStyle = t.s; c.lineWidth = L * .03; for (let i = 0; i < 5; i++) line(c, L * (.2 - i * .11), -L * .2, L * (.13 - i * .11), 0); c.beginPath(); c.arc(L * .22, 0, L * .13, -1, 1); c.stroke(); c.restore(); dot(c, '#fff', L * .37, -L * .035, L * .035); dot(c, OUT, L * .375, -L * .035, L * .018);
  };
  const torik = a => (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0], h[1]); c.rotate(a); c.translate(23, 0); balik(c, 54); c.restore(); };
  // altın bıçak: kasadan çıkan ödül. Birim: 100 boy
  const bicak = c => { c.lineJoin = 'round'; const n = new Path2D('M-6,-7 C22,-16 46,-10 60,12 C40,4 18,8 -6,8 Z'); c.strokeStyle = OUT; c.lineWidth = 7; c.stroke(n); c.fillStyle = '#ffd84a'; c.fill(n); c.strokeStyle = '#fff6c0'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(28, -10, 48, 4); c.stroke(); bx(c, -42, -7, 37, 15, '#7a1a2a', OUT, 3.4, 5); for (let i = 0; i < 3; i++) dot(c, '#ffd84a', -34 + i * 10, .5, 2.2); c.strokeStyle = OUT; c.lineWidth = 8; circ(c, -48, 1, 6.4); c.stroke(); c.strokeStyle = '#ffd84a'; c.lineWidth = 3.6; c.stroke(); };
  // kasadaki kartlar: [renk, çizim]. Sonuncusu her zaman kazandıran altın bıçak
  const KART = [['#4a7af0', c => balik(c, 74, '#5a7a9a', 2.4)], ['#8a4af0', c => { c.lineCap = 'round'; for (const [w, q] of [[11, OUT], [5, '#c8ccd8']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(8, -30); c.lineTo(8, 8); c.arc(-6, 8, 14, 0, Math.PI); c.lineTo(-13, -1); c.stroke(); } }], ['#4a7af0', c => { poly(c, [-20, -28, 4, -28, 4, 4, 30, 12, 30, 26, -20, 26]); c.fillStyle = '#5a6a3a'; c.strokeStyle = OUT; c.lineWidth = 6; c.stroke(); c.fill(); }], ['#e04ad0', c => balik(c, 74, '#e0708a', 2.4)], ['#f04a4a', c => { bx(c, -28, -14, 56, 34, '#c83a3a', OUT, 4, 5); bx(c, -10, -24, 20, 12, '#5a1a1a', OUT, 3, 3); bx(c, -5, -2, 10, 10, '#ffd84a', OUT, 2.4, 2); }]], ALTIN = ['#ffc83a', bicak];
  const DON = 46, KW = 118;                                                  // DON: şeridin dönme süresi (kare), KW: kart genişliği
  Object.assign(PROJ, {
    /* Olta: iğne değince rakibi Can'a doğru çeker (kb eksi: itme yönünün tersi) */
    olta: {
      def: { dmg: 74, vx: 15, w: 46, h: 60, kb: -17, st: 26, bs: 16, life: 40 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + p.t * 2.2; }, end(p) { Audio2.sfx('whoosh'); if (p.o.sp && p.o.spN === 'sp1') p.o.cekT = 12; },
      draw(c, p) { const u = oltaUcu(p.o); c.strokeStyle = 'rgba(240,248,255,.95)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(u[0], u[1]); c.quadraticCurveTo((u[0] + p.x) / 2, Math.min(u[1], p.y) - 26, p.x, p.y - 20); c.stroke(); c.translate(p.x, p.y); c.scale(p.dir, 1); dot(c, OUT, 0, -20, 9); dot(c, '#e8413a', 0, -20, 6.6); c.lineCap = 'round'; for (const [w, q] of [[9, OUT], [4.4, '#d8dce8']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, 12); c.arc(-9, 12, 9, 0, Math.PI); c.stroke(); } },
    },
    /* Kasa: yalnızca görüntü (spent: vurmaz). Şerit yavaşlayarak döner, ortada hep altın bıçak kalır */
    kasaAc: {
      def: { spent: 1, solid: 0, life: DON + 34, vx: 0 }, init(p) { p.son = 13; p.i = -1; }, tick(p) { const i = Math.floor(easeOut(Math.min(1, p.t / DON)) * p.son + .5); if (i !== p.i) { p.i = i; if (p.t < DON) Audio2.sfx('tick'); } if (p.t === DON) { Audio2.sfx('para'); FX.word(p.W.cam.x + VW / 2, 372, 'KAZANDI!', { size: 84, life: 44, fill: ['#fff', '#ffe23a', '#ff8a0a'] }); } },
      draw(c, p) {
        const X = p.W.cam.x + VW / 2, Y = 246, a = Math.min(1, p.t / 6, (p.life - p.t) / 8), kaz = p.t >= DON, yer = easeOut(Math.min(1, p.t / DON)) * p.son; c.globalAlpha = Math.max(0, a); c.translate(X, Y); bx(c, -330, -66, 660, 132, '#10131f', '#e8b83a', 5, 10); c.save(); c.beginPath(); c.rect(-322, -58, 644, 116); c.clip();
        for (let i = Math.floor(yer) - 3; i <= yer + 4; i++) { const K = i === p.son ? ALTIN : KART[((i * 3) % 5 + 5) % 5], x = (i - yer) * KW; c.save(); c.translate(x, 0); if (kaz && i === p.son) c.scale(1.08 + Math.sin(p.t * .5) * .05, 1.08 + Math.sin(p.t * .5) * .05); bx(c, -KW / 2 + 4, -52, KW - 8, 104, mix(K[0], '#10131f', kaz && i === p.son ? .2 : .66), OUT, 3, 5); c.fillStyle = K[0]; c.fillRect(-KW / 2 + 6, 42, KW - 12, 8); c.translate(-2, -6); c.scale(.86, .86); K[1](c); c.restore(); }
        c.restore(); fillPoly(c, '#ffe23a', [-13, -72, 13, -72, 0, -50]); fillPoly(c, '#ffe23a', [-13, 72, 13, 72, 0, 50]); c.strokeStyle = '#ffe23a'; c.lineWidth = 3; line(c, 0, -58, 0, 58);
      },
    },
    /* Ödül: dev altın bıçak rakibin tepesine iner ve döner. İlk 14 kare vurmaz; rakibi yavaş izlediği için koşan bir kısmından kaçar */
    odul: {
      def: { dmg: 42, w: 150, h: 330, hits: 7, gap: 7, kb: 1.6, st: 22, life: 74, su: 1, mg: 0, solid: 0, vx: 1 }, init(p) { p.y = p.y0 = FLOOR - 165; p.cool = 14; },
      tick(p) { const o = p.o.opp; p.x += clamp(o.x - p.x, -2.6, 2.6); if (p.hits === 1) { p.kd = 1; p.kb = 7; } if (p.t === 14) { Audio2.sfx('slam'); p.W.shake(9, 14); } if (p.t > 14 && p.t % 6 === 0) { Audio2.sfx('clank'); FX.dust(p.x + rnd(-70, 70), FLOOR + 4, 1); } },
      draw(c, p) {
        const R = seeded(11), in_ = Math.min(1, p.t / 14), yo = lerp(200, FLOOR - 170, in_ * in_), cik = Math.min(1, (p.life - p.t) / 8);
        for (let i = 0; i < 22; i++) { const x = p.x - 110 + R() * 220, f = R() * 60, q = (p.t * 1.5 + f) % 40 / 40, y = 180 + q * (FLOOR - 180); if (q * 40 > p.t * 1.5) continue; const w = Math.abs(Math.cos(p.t * .3 + i)) * 11 + 2; c.fillStyle = OUT; oval(c, x, y, w + 3, 14); c.fill(); c.fillStyle = i % 3 ? '#ffd84a' : '#ffb02a'; oval(c, x, y, w, 11); c.fill(); }   // yağan paralar
        c.globalAlpha = Math.max(0, cik); c.translate(p.x, yo); c.rotate(p.t < 14 ? 1.4 : p.t * .55); c.scale(2.5, 2.5); bicak(c);
      },
    },
  });
  MOVES.can = {
    sp1: { name: 'OLTA', desc: 'İğneyi savurur. Takılanı kendine çeker.', dur: 52, proj: 1, step(f, t, W) {
      if (t < 14) { f.use({ py: 43, lean: -10, tw: .7, nhx: 4, nhy: 16, fhx: -4, fhy: -18, ft: 'grab', ex: 'grit' }, .4); f.over = olta(-2.2); f.cekT = 0; }
      if (t === 14) { W.fire(f, 'olta', { x: f.x + f.dir * 96, y: f.y - f.H * .76 }); f.voice('ha'); Audio2.sfx('whooshH'); }
      if (t >= 14) { if (f.cekT > 0) { f.cekT--; f.use({ py: 43, lean: -14, tw: .5, nhx: 14, nhy: 10, fhx: 12, fhy: -8, nt: 'grab', ft: 'grab', ex: 'grit', nfx: -20, ffx: 16 }, .5); f.over = olta(-1.1); } else { f.use({ py: 42, lean: 16, tw: -.7, nhx: 6, nhy: 16, fhx: 26, fhy: -8, ft: 'grab', ex: 'shout', nfx: -20, ffx: 18 }, .6); f.over = olta(-.62); } } if (t === 51) f.over = null; } },
    sp2: { name: 'TORİK TOKADI', desc: 'Sabah tuttuğu balıkla suratına indirir. Taze.', dur: 54, step(f, t) {
      if (t < 13) { f.use({ py: 43, lean: -10, tw: .6, nhx: 6, nhy: 14, fhx: -8, fhy: -16, ft: 'grab', ex: 'grit' }, .4); f.over = torik(-2.4); } if (t === 13) { Audio2.sfx('whooshH'); f.voice('shout'); }
      if (t >= 13 && t < 36) { f.use({ py: 42, px: 6, lean: 22, tw: -.7, nhx: 0, nhy: 20, fhx: 38, fhy: 2, ft: 'grab', ex: 'shout', nfx: -20, ffx: 20 }, .65); f.over = torik(lerp(-1.6, .5, Math.min(1, (t - 13) / 7))); if (t >= 15 && t < 22) f.strike({ x0: 0, x1: 222, y0: f.H * .3, y1: f.H * .98, dmg: 114, st: 23, bs: 17, kb: 9, id: 1, kd: 1, vx: 5, vy: 8, slap: 1 }); if (t === 18) FX.sweat(f.x + f.dir * 170, f.y - f.H * .7, f.dir, 7); } if (t === 36) f.over = null; } },
    su: { name: 'KASA AÇILIMI', desc: 'Sanal kasayı açar. Hep kazanır. Ödül rakibin tepesine iner.', dur: 104, step(f, t, W) {
      if (t < DON + 14) { f.inv = 2; f.use({ ...P.stand, py: 46, lean: 6, head: 8, nhx: 12, nhy: 12, fhx: 17 + (t % 8 < 4 ? 1.6 : 0), fhy: 5, ft: 'grab', ex: t < DON ? (t % 30 < 15 ? 'grit' : 'saskin') : 'shout' }, .35); f.over = laptopEl; }
      if (t === 4) W.fire(f, 'kasaAc', { x: f.x, y: 200 }); if (t === 4 + DON) f.voice('shout'); if (t === DON + 10) W.fire(f, 'odul', { x: f.opp.x }); if (t === DON + 14) f.over = null;
      if (t >= DON + 14) f.use({ py: 48, lean: -8, head: -10, nhx: 14, nhy: -26, fhx: 20, fhy: -28, nt: 'fist', ft: 'fist', ex: 'laugh' }, .3); } },
  };
  WIN.can = (f, t) => { f.use({ ...P.stand, py: 48, lean: -2, head: 4, nhx: 10, nhy: 14, fhx: 17, fhy: 4 + Math.sin(t * .1) * 2, ft: 'grab', ex: t % 120 < 70 ? 'smirk' : 'flat' }, .2); f.over = olta(-.9); if (t === 6) f.voice('ha'); };
}
