'use strict';
/* GANİLER — 11. dövüşçü: CAN. Bütün parçaları bu dosyada (chars_ek.js gibi).
   Batum'da yaşar. HİKÂYE KURALI: öteki Ganilerle hiç yüz yüze gelmez, yalnızca telefondan yazışır; ara sahnelerde aynı kareye koyma.
   Süperi havaya ateş eder, mermiler rakibin tepesinden yağar (PROJ.yagmur rakibi yavaşça izler). */
CHARS.push({
  id: 'can', name: 'CAN', full: 'CAN', nick: 'ÇEVRİMDIŞI', cm: 180, kg: 82, build: 'ORTA BOY, SAĞLAM', about: 'Batum’da yaşar. Kimse yüzünü görmedi, herkes numarasını bilir.',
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
  quotes: ['Bağlantı koptu. Senin tarafta.', 'Yukarı bakacaktın.', 'Yüz yüze tanışmamız böyle olsun istemezdim.'],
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
Object.assign(STATS, { can: { wf: 4.4, wb: 3.7, jx: 6.6, def: 1.12, bob: [.1, .8], bars: [7, 7] } });
Object.assign(AIP, { can: { near: ['sp2', 110, 240], sup: [140, 900] } });
{
  const laptop = c => { bx(c, -11, -7, 22, 14, '#8a90a0', OUT, 1.7, 1.6); bx(c, -9, -5.4, 18, 10.4, '#7ad0f0', null, 0, .6); c.fillStyle = '#1c2438'; for (let i = 0; i < 4; i++) c.fillRect(-7.6, -4 + i * 2.3, [12, 8, 14, 6][i], 1); };
  window.laptopEl = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 6, h[1] - 3); c.rotate(-.1); laptop(c); c.restore(); };
  const tabanca = a => (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0], h[1]); c.rotate(a); bx(c, -2, -4.2, 15, 4.6, '#4a4e5c', OUT, 1.5, .8); poly(c, [-2, -.6, 3.6, -.6, 2, 7, -3.4, 7]); c.fillStyle = '#23242c'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.4; c.stroke(); c.restore(); };
  // şarj kablosu: kamçı gibi savrulur. u: 0..1 açılma
  const kablo = u => (c, A) => { const h = A.J.fh, L = 78 * u, y = Math.sin(u * 3) * -16; c.save(); c.translate(h[0], h[1]); c.lineCap = 'round'; for (const [w, q] of [[4.4, OUT], [2, '#e8eaf0']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * .3, y, L * .7, -y * .8, L, 4); c.stroke(); } bx(c, L - 4, -1.4, 13, 9, '#2a2c36', OUT, 1.6, 1.4); dot(c, '#7dff8a', L + 5, 3, 1.1); c.restore(); };
  Object.assign(PROJ, {
    laptop: { def: { dmg: 96, vx: 10.6, w: 66, h: 46, kb: 8, st: 22 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .16) * 7; }, end(p) { FX.junk(p.x, p.y, 9, ['#8a90a0', '#7ad0f0', '#1c2438']); Audio2.sfx('glass'); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .34 * p.dir); c.scale(3, 3); laptop(c); } },
    /* Süper: kutu yere kadar inen bir sütun. İlk mermiler yere varana dek (18 kare) vurmaz; rakibi yavaş izlediği için koşan bir kısmından kaçar */
    yagmur: {
      def: { dmg: 40, w: 150, h: 330, hits: 7, gap: 8, kb: 1.6, st: 22, life: 86, su: 1, mg: 0, solid: 0, vx: 1 }, init(p) { p.y = p.y0 = FLOOR - 165; p.cool = 18; },
      tick(p) { const o = p.o.opp; p.x += clamp(o.x - p.x, -2.6, 2.6); if (p.hits === 1) { p.kd = 1; p.kb = 7; } if (p.t > 14 && p.t % 5 === 0) { Audio2.sfx('clank'); FX.dust(p.x + rnd(-70, 70), FLOOR + 4, 1); } },
      draw(c, p) { const R = seeded(11), u0 = p.life - p.t; c.lineCap = 'round'; for (let i = 0; i < 20; i++) { const x = p.x - 78 + R() * 156, f = R() * 60, q = (p.t * 1.6 + f) % 34 / 34, y = -40 + q * (FLOOR + 40); if (p.t * 1.6 + f < 34 && q > p.t / 18) continue; if (u0 < 10 && i % 2) continue; c.strokeStyle = 'rgba(255,220,120,.5)'; c.lineWidth = 4; line(c, x, y - 60, x, y); c.strokeStyle = OUT; c.lineWidth = 9; line(c, x, y - 10, x, y); c.strokeStyle = '#f0b03a'; c.lineWidth = 5.4; line(c, x, y - 10, x, y); } },
    },
  });
  MOVES.can = {
    sp1: { name: 'LAPTOP', desc: 'Eski laptopu frizbi gibi savurur. Yedeği almıştı.', dur: 48, proj: 1, step(f, t, W) {
      if (t < 14) { f.use({ py: 43, lean: -8, tw: .7, nhx: 4, nhy: 16, fhx: -6, fhy: 6, ft: 'grab', ex: 'grit' }, .4); f.over = laptopEl; }
      if (t === 14) { f.over = null; W.fire(f, 'laptop', { x: f.x + f.dir * 74, y: f.y - f.H * .68 }); f.voice('ha'); Audio2.sfx('whooshH'); } if (t >= 14 && t < 34) f.use({ py: 42, lean: 18, tw: -.7, nhx: 2, nhy: 20, fhx: 42, fhy: 0, ft: 'open', ex: 'shout', nfx: -20, ffx: 18 }, .6); } },
    sp2: { name: 'ŞARJ KABLOSU', desc: 'Kabloyu kamçı gibi şaklatır. Uzaktan yetişir.', dur: 54, step(f, t) {
      if (t < 13) { f.use({ py: 43, lean: -10, tw: .6, nhx: 6, nhy: 14, fhx: -8, fhy: -16, ft: 'grab', ex: 'grit' }, .4); f.over = kablo(.3); } if (t === 13) { Audio2.sfx('whooshH'); f.voice('shout'); }
      if (t >= 13 && t < 34) { f.use({ py: 42, px: 4, lean: 20, tw: -.7, nhx: 0, nhy: 20, fhx: 38, fhy: 4, ft: 'grab', ex: 'shout', nfx: -20, ffx: 18 }, .65); f.over = kablo(t < 24 ? Math.min(1, (t - 11) / 6) : Math.max(.3, 1 - (t - 24) / 12)); if (t >= 16 && t < 22) f.strike({ x0: 0, x1: 236, y0: f.H * .3, y1: f.H * .95, dmg: 112, st: 23, bs: 17, kb: 9, id: 1, kd: 1, vx: 5, vy: 8, slap: 1 }); } if (t === 34) f.over = null; } },
    su: { name: 'HAVAYA ATEŞ', desc: 'Üç el havaya sıkar. Mermiler rakibin tepesinden yağar.', dur: 88, step(f, t, W) {
      if (t < 48) { const s = t >= 12 ? (t - 12) % 10 : 9; f.use({ py: 47, lean: -5, head: -14, nhx: 2, nhy: 20, fhx: 15, fhy: -31 + (s < 4 ? 5 - s : 0), ft: 'fist', ex: 'shout' }, .5); f.over = tabanca(-1.45 - (s < 4 ? .24 : 0)); f.inv = t < 34 ? 2 : 0;
        if (t >= 12 && t < 40 && s === 0) { const x = f.x + f.dir * 40, y = f.y - f.H * 1.16; Audio2.sfx('silah'); W.shake(7, 9); FX.add({ k: 'star', x, y, s: .7, kind: 'heavy', seed: t, life: 9 }); FX.word(x + f.dir * 40, y - 20, 'DAN!', { size: 46, life: 22 }); } }
      if (t === 34) W.fire(f, 'yagmur', { x: f.opp.x }); if (t === 48) f.over = null; if (t >= 48) f.use({ ...P.stand, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'smirk' }, .25); } },
  };
  WIN.can = (f, t) => { f.use({ ...P.stand, py: 48, lean: 2, head: 8, nhx: 10, nhy: 14, fhx: 17, fhy: 6, ft: 'grab', ex: t % 120 < 70 ? 'flat' : 'smirk' }, .2); f.over = laptopEl; if (t === 6) f.voice('ha'); };
}
