'use strict';
/* GANİLER — hikâyenin üçüncü grup karakterleri: LEVAN (Batum, Can'ın rakibi), NİHAT (Ankara, Deniz'in rakibi),
   VEHBİ (Grange Bar'ın patronu, Remi'nin rakibi).
   hikaye_karakter.js ile aynı kural: yalnızca CH'ye eklenirler, seçim ekranında çıkmazlar. */
{
  const add = o => { CH[o.id] = o; }, { onKol } = KUMAS;
  const kravat = (c, T, u, q, gen = .13) => { tPoly(c, T, [[u - .1, .82], [u + .1, .82], [u + gen, .06], [u, -.1], [u - gen, .06]]); c.fillStyle = q; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.1; c.stroke(); };
  const yaka = (c, A, T, q) => { const u = chestU(A.p) * .9; for (const s of [-1, 1]) { tPoly(c, T, [[u, .84], [u + s * .34, 1.08], [u + s * .42, .84], [u + s * .2, .7]]); c.fillStyle = q; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.2; c.stroke(); } };
  add({
    id: 'levan', name: 'LEVAN', full: 'LEVAN', nick: 'DEFTERCİ', cm: 186, kg: 98, build: 'DOLAP', about: 'Baron’un hesabını Batum’dan tutar.',
    body: BODY({ sh: 15, chest: 14, waist: 11.6, hip: 10.6, belly: 1.6, delt: 6.6, rArm: 5.6, rElb: 4.3, rFore: 5, rWri: 3.3, rThi: 8.4, rKnee: 5.5, rCalf: 5.8, neck: 5.6, fist: 1.2, head: 1.05 }),
    outfit: { sleeve: 1, slvW: 1.2, legW: 1.12, cuff: 1.4, shoe: 'boot', hem: -.2, belt: 1 },
    pals: [{ skin: '#e0ae88', hair: '#3a2a22', shirt: '#7a1c2c', trim: '#4a0f1a', yelek: '#3a2a20', kurk: '#e8dcc4', pants: '#2a2a34', belt: '#17110e', shoe: ['#2a1a14', '#17110e'] }],
    chains: [], idle: { lean: 4, bend: 4, nhx: 5, nhy: 18, fhx: 26, fhy: 9 },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) {                                                      // bordo gömlek, kürk yakalı yelek
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt), v = tone(p.yelek); flood(c, t.b); folds(c, T, t, .7);
      for (const s of [-1, 1]) { tPoly(c, T, [[s * 1.4, -.4], [s * 1.4, 1.1], [u + s * .5, 1.1], [u + s * .4, .4], [u + s * .5, -.4]]); c.fillStyle = v.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.4; c.stroke(); for (const [w, q] of [[6, OUT], [4.2, p.kurk]]) { c.strokeStyle = q; c.lineWidth = w; tLine(c, T, [[u + s * .58, 1.1], [u + s * .46, .4], [u + s * .54, -.3]]); } }
    },
    collar(c, A, T) { yaka(c, A, T, tone(A.pal.shirt).h); }, quotes: ['Hesap tuttu.', 'Laptopa dokunma.'], ending: [],
  });
  add({
    id: 'nihat', name: 'NİHAT BEY', full: 'NİHAT BEY', nick: 'EVRAK KAYIT', cm: 176, kg: 74, build: 'MASA BAŞI', about: 'Yirmi yedi yıldır aynı gişede. Sistem hep gitti.',
    body: BODY({ sh: 12, chest: 11, waist: 10.4, hip: 9.4, belly: 1.8, delt: 4.8, rArm: 4, rElb: 3.2, rFore: 3.6, rWri: 2.5, rThi: 6.8, neck: 3.9, fist: 1.02, head: 1.04 }),
    outfit: { sleeve: 1, slvW: 1.3, legW: 1.14, cuff: 1.4, shoe: 'boot', hem: -.18, belt: 1 },
    pals: [{ skin: '#ecc09c', hair: '#5a5550', shirt: '#dfe6f0', trim: '#b8c4d8', suveter: '#6a7a52', kravat: '#7a2432', pants: '#5a5650', belt: '#2a1c14', shoe: ['#2a1f1a', '#17110e'] }],
    chains: [], idle: { lean: 6, bend: 5, nhx: 6, nhy: 15, fhx: 24, fhy: 8, nt: 'open' },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), s = tone(p.suveter); flood(c, tone(p.shirt).b); kravat(c, T, u, p.kravat);
      tPoly(c, T, [[-1.4, -.4], [-1.4, .72], [u - .62, 1.1], [u - .4, 1.1], [u, .36], [u + .36, 1.1], [u + .56, 1.1], [1.4, .72], [1.4, -.4]]); c.fillStyle = s.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.3; c.stroke(); folds(c, T, s, .7);
      c.strokeStyle = s.h; c.lineWidth = .8; for (const v of [.2, -.02, -.24]) { const q = []; for (let i = 0; i <= 12; i++) q.push([-1.1 + i * .183, v + (i % 2 ? .06 : 0)]); tLine(c, T, q); }   // örgü süveter
      onChest(c, A, clamp(u - .5, -.8, .8), .3, k => { bx(k, -3, -3.4, 6, 7, '#fff', OUT, .8, .6); k.fillStyle = '#1f5a9c'; k.fillRect(-2.6, -3, 5.2, 1.8); });          // personel kartı
    },
    collar(c, A, T) { yaka(c, A, T, tone(A.pal.shirt).h); }, quotes: ['Yarın gelin.', 'Sistem yok.'], ending: [],
  });
  add({
    id: 'vehbi', name: 'VEHBİ BEY', full: 'VEHBİ BEY', nick: 'PATRON', cm: 174, kg: 138, build: '', about: '',
    body: BODY({ torso: 28.6, sh: 14.6, chest: 18, waist: 22, hip: 18, belly: 15, delt: 6.4, rArm: 6, rElb: 4.6, rFore: 5.2, rWri: 3.4, rThi: 11, rKnee: 6.6, rCalf: 6.2, neck: 6.6, fist: 1.16, head: 1.12, def: 0 }),
    outfit: { sleeve: 1, slvW: 1.14, legW: 1.08, cuff: 1.4, shoe: 'boot', hem: -.24, belt: 1 },
    pals: [{ skin: '#e2a48a', hair: '#4a3a34', shirt: '#8a8468', trim: '#e6e0bc', gomlek: '#e6e0bc', kravat: '#6a5a2a', pants: '#6e6852', belt: '#2a1c14', shoe: ['#3a2a1c', '#17110e'] }],
    chains: [], idle: { lean: 0, bend: 4, nhx: 4, nhy: 20, fhx: 24, fhy: 12, nt: 'open' },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) {                                                      // iliklenmeyen dar ceket, ter lekeli gömlek, kısa kravat
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, p.gomlek); c.fillStyle = 'rgba(150,130,50,.45)'; for (const [x, v, r] of [[u - .2, .55, 5], [u + .2, .12, 6], [u - .1, -.12, 4]]) { const q = T(x, v); oval(c, q[0], q[1], r, r * .7); c.fill(); }
      c.strokeStyle = tone(p.gomlek).s; c.lineWidth = 1; for (const v of [.4, .2, 0]) tLine(c, T, [[u - .4, v + .06], [u, v], [u + .4, v + .06]]); kravat(c, T, u, p.kravat, .17); { const q = T(u + .03, .4); dot(c, '#c86a1c', q[0], q[1], 1.6); }
      for (const s of [-1, 1]) { tPoly(c, T, [[s * 1.4, -.4], [s * 1.4, 1.1], [u + s * .34, 1.1], [u + s * .4, .5], [u + s * .66, -.4]]); c.fillStyle = t.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.5; c.stroke(); tPoly(c, T, [[u + s * .34, 1.1], [u + s * .66, .84], [u + s * .54, .72], [u + s * .4, .44]]); c.fillStyle = t.h; c.fill(); c.lineWidth = 1; c.stroke(); }
      c.fillStyle = 'rgba(60,54,30,.4)'; for (const s of [-1, 1]) { const q = T(s * .92, .62); oval(c, q[0], q[1], 5, 7); c.fill(); }                                        // koltuk altı teri
    },
    collar(c, A, T) { yaka(c, A, T, A.pal.gomlek); }, quotes: [], ending: [],
  });
  const golge = (c, face, q) => { c.save(); c.clip(face); c.fillStyle = q; c.beginPath(); c.moveTo(-30, 10); c.quadraticCurveTo(0, 26, 10, 21); c.lineTo(42, 20); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore(); };
  HEADS.levan = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -22, jy: 26, cx: 19, cw: 16, cy: 52, mx: 37, bx: 36 })); drawFaceBase(c, face, t, [-22, 3, 1.04]); golge(c, face, 'rgba(50,36,30,.34)');
      drawFace(c, A, { iris: '#4a6a7a', brow: A.pal.hair, bth: 7.4, nose: 1.24, hook: 1.4, lid: .8 });
      hairFill(c, new Path2D('M38,-32 C26,-44 4,-42 -10,-34 C-16,-24 -16,-10 -18,0 L-28,-4 L-33,12 C-45,0 -48,-26 -41,-44 C-30,-64 -4,-70 20,-66 C38,-62 46,-46 38,-32 Z'), h, [['M34,-46 C8,-60 -22,-50 -36,-10', 1, 2.8], ['M26,-56 C0,-64 -28,-54 -40,-20', 0, 2.4]]);
    },
  };
  HEADS.nihat = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -18, jy: 23, cx: 19, cw: 10, cy: 48, mx: 33 })); drawFaceBase(c, face, t, [-21, 3, 1.1]);
      drawFace(c, A, { iris: '#5a4a34', brow: A.pal.hair, bth: 5, nose: 1.22, hook: 1.6, lid: .72, bearded: 1, beard: () => { const m = new Path2D('M21,19 C12,18 5,22 3,28 C10,30 32,30 37,28 C36,22 30,18 21,19 Z'); c.fillStyle = h.b; c.strokeStyle = OUT; c.lineWidth = 2; c.stroke(m); c.fill(m); } });
      hairFill(c, new Path2D('M-10,-34 C-14,-20 -14,-6 -16,4 L-24,-4 L-32,0 L-34,12 C-45,0 -47,-24 -40,-38 C-32,-46 -20,-44 -10,-34 Z'), h, [['M-16,-34 C-26,-24 -30,-12 -30,0', 1, 2.4]]); c.strokeStyle = h.b; c.lineWidth = 2.2; for (const k of [0, 7, 14]) { c.beginPath(); c.moveTo(-30, -44 + k * .4); c.quadraticCurveTo(2, -66 + k, 34, -44 + k * .5); c.stroke(); }
      for (const [x, r] of [[5.6, 11.6], [28.4, 8.6]]) { rr(c, x - r, -11, r * 2, 20, 4); c.strokeStyle = OUT; c.lineWidth = 3.4; c.stroke(); c.strokeStyle = '#c9a24a'; c.lineWidth = 1.4; c.stroke(); } c.strokeStyle = OUT; c.lineWidth = 2.4; line(c, -6, -4, -24, -3); line(c, 17, -3, 20, -3);
    },
  };
  HEADS.vehbi = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -29, jy: 30, cx: 16, cw: 23, cy: 53, mx: 41, bx: 37, kx: 40 })); drawFaceBase(c, face, t, [-24, 5, 1.2]); golge(c, face, 'rgba(80,60,50,.26)');
      c.strokeStyle = t.l; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-16, 46); c.quadraticCurveTo(12, 70, 40, 46); c.moveTo(-8, 38); c.quadraticCurveTo(14, 56, 34, 39); c.stroke();                                     // gıdı
      c.fillStyle = 'rgba(200,50,50,.34)'; oval(c, -2, 16, 11, 7); c.fill(); oval(c, 21, 10, 7, 6); c.fill();
      drawFace(c, A, { iris: '#6a5a3a', brow: A.pal.hair, bth: 8.4, nose: 1.56, hook: 2, lid: .56, lip: 1.3, dy: 2, eN: [6, -3, 14, 9], eF: [28, -3, 10, 9] });
      c.strokeStyle = 'rgba(90,40,60,.6)'; c.lineWidth = 2.4; for (const [x, w] of [[5, 9], [28, 6]]) { c.beginPath(); c.moveTo(x - w, 8); c.quadraticCurveTo(x, 14, x + w, 8); c.stroke(); } dot(c, '#6a3a2a', 35, 24, 3); dot(c, '#6a3a2a', -10, 28, 2.4);   // torba, et beni
      hairFill(c, new Path2D('M-14,-26 C-17,-10 -16,4 -18,10 L-28,2 L-34,14 C-47,2 -50,-20 -43,-34 C-34,-40 -22,-36 -14,-26 Z'), h); c.strokeStyle = OUT; c.lineWidth = 3.2; for (const [w, q] of [[4, OUT], [2, h.b]]) { c.strokeStyle = q; c.lineWidth = w; for (const k of [0, 8, 16, 23]) { c.beginPath(); c.moveTo(-38, -36 + k * .5); c.quadraticCurveTo(0, -70 + k, 40, -42 + k * .4); c.stroke(); } }   // bir yandan öbür yana yatırılmış teller
      for (let i = 0; i < 6; i++) { const u = ((A.t * .8 + i * 17) % 70) / 70, x = [-26, -8, 12, 32, 40, 2][i], y = -34 + u * 56; c.globalAlpha = 1 - u * .8; c.fillStyle = '#c8f0ff'; c.strokeStyle = OUT; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x, y - 7); c.quadraticCurveTo(x + 5, y + 2, x, y + 4); c.quadraticCurveTo(x - 5, y + 2, x, y - 7); c.fill(); c.stroke(); } c.globalAlpha = 1;   // ter
    },
  };
  Object.assign(STATS, { levan: { wf: 4.2, wb: 3.3, jx: 6, def: 1.06, bob: [.1, .9], bars: [6, 8] }, nihat: { wf: 4.1, wb: 3.8, jx: 6, def: .98, bob: [.1, .7], bars: [5, 5] }, vehbi: { wf: 3.4, wb: 2.6, jx: 5, def: .92, bob: [.07, 1], bars: [2, 6] } });
  Object.assign(ACC, { levan: '#a83a4a', nihat: '#7a8a5a', vehbi: '#a89a5a' }); Object.assign(ACC2, { levan: '#24141a', nihat: '#2a2c24', vehbi: '#3a2c1a' });
  Object.assign(AIP, { levan: { near: ['sp2', 90, 210], sup: [140, 900] }, nihat: { near: ['sp2', 80, 190], sup: [140, 900], keep: 1 }, vehbi: { near: ['sp2', 60, 170], sup: [100, 520] } });

  const defter = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); bx(c, -2, -11, 26, 20, '#5a1c24', OUT, 1.8, 1.4); c.fillStyle = '#f0e8d0'; c.fillRect(0, 6, 23, 2); c.restore(); };
  const muhur = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); dot(c, OUT, 0, -21, 7.4); dot(c, '#a8643a', 0, -21, 5.8); bx(c, -3, -17, 6, 12, '#a8643a', OUT, 1.6); bx(c, -10, -6, 20, 6, '#8a4a2a', OUT, 1.8, 1); c.fillStyle = '#c8202c'; c.fillRect(-9, 0, 18, 1.8); c.restore(); };
  const muhurEl = (c, A) => { const h = A.J.nh; muhur(c, h[0], h[1] + 12, 1); };
  const kagit = (c, p, n) => { const R = seeded(5); for (let i = 0; i < n; i++) { c.save(); c.translate((R() - .5) * p.w * .8, (R() - .5) * p.h * .8 + Math.sin(p.t * .2 + i) * 8); c.rotate(R() * 6 + p.t * .16); bx(c, -13, -17, 26, 34, '#fbf8ee', OUT, 3); c.fillStyle = '#8a90a0'; for (let k = 0; k < 4; k++) c.fillRect(-8, -11 + k * 6, 16, 2); if (i % 2) dot(c, 'rgba(200,32,44,.8)', 5, 10, 4); c.restore(); } };
  Object.assign(PROJ, {
    pul: { def: { dmg: 88, vx: 11, w: 48, h: 48, kb: 7, st: 22 }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .4); for (const [r, q] of [[25, OUT], [20, '#e8dcc4'], [12, '#7a1c2c']]) dot(c, q, 0, 0, r); c.strokeStyle = OUT; c.lineWidth = 2; line(c, -12, 0, 12, 0); } },
    kasa: {                                           // Levan'ın süperi: çelik kasa kayarak gelir
      def: { dmg: 50, vx: 12, w: 170, h: 190, hits: 5, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 95; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 3 === 0) FX.dust(p.x - p.dir * 80, FLOOR + 4, 2, -p.dir); if (p.t % 26 === 1) Audio2.sfx('roll'); },
      draw(c, p) { c.translate(p.x, FLOOR); c.rotate(Math.sin(p.t * .4) * .03); bx(c, -86, -186, 172, 186, '#4a5468', OUT, 8, 10); bx(c, -70, -170, 140, 152, '#66728a', OUT, 5, 6); dot(c, OUT, 14, -94, 36); dot(c, '#c8ccd6', 14, -94, 30); c.save(); c.translate(14, -94); c.rotate(p.t * .2); c.strokeStyle = OUT; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.rotate(Math.PI / 3); line(c, -24, 0, 24, 0); } c.restore(); for (const y of [-150, -44]) bx(c, -80, y, 14, 22, '#c9a24a', OUT, 3); },
    },
    evrak: { def: { dmg: 84, vx: 8.6, w: 90, h: 70, kb: 7, st: 22 }, draw(c, p) { c.translate(p.x, p.y); kagit(c, p, 6); } },
    kirtasiye: {                                      // Nihat Bey'in süperi: evrak fırtınası
      def: { dmg: 42, vx: 9.4, w: 260, h: 290, hits: 6, gap: 7, kb: 5, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 150; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) { p.kd = 1; p.kb = 9; } if (p.t % 24 === 1) Audio2.sfx('air'); },
      draw(c, p) { c.translate(p.x, p.y); kagit(c, p, 26); muhur(c, 0, Math.sin(p.t * .2) * 20 + 40, 4.6); },
    },
  });
  Object.assign(MOVES, {
    levan: {
      sp1: { name: 'TAVLA PULU', desc: 'Oyunu kaybedince fırlatır.', dur: 46, proj: 1, step(f, t, W) { if (t < 13) f.use('palmsW', .4); if (t === 13) { W.fire(f, 'pul', { x: f.x + f.dir * 84, y: f.y - f.H * .68 }); f.voice('ha'); Audio2.sfx('whooshH'); } if (t >= 13 && t < 32) f.use('palmsH', .6); } },
      sp2: { name: 'KARA DEFTER', desc: 'Kalın kapaklı.', dur: 52, step(f, t) { if (t < 14) { f.use({ ...P.hpW, nt: 'grab' }, .4); f.over = defter(-.7); } if (t === 14) { f.voice('shout'); Audio2.sfx('whooshH'); f.vx = f.dir * 6; } if (t === 22) f.vx = 0; if (t >= 14 && t < 33) { f.use({ ...P.hpH, nt: 'grab' }, .7); f.over = defter(0); if (t < 22) f.strike({ x0: 0, x1: 160, y0: f.H * .3, y1: f.H, dmg: 108, st: 23, bs: 17, kb: 11, id: 1, kd: 1, vx: 8, vy: 8, slap: 1 }); } if (t >= 33) f.over = defter(.6); } },
      su: { name: 'KASA', desc: 'Şifresini kendi de unutmuş.', dur: 74, step(f, t, W) { if (t < 24) { f.use('heave', .3); f.inv = 2; } if (t === 24) { W.fire(f, 'kasa', { x: f.x + f.dir * 60 }); f.voice('roar'); W.shake(9, 34); } if (t >= 24) f.use('toss', .4); } },
    },
    nihat: {
      sp1: { name: 'EKSİK EVRAK', desc: 'Bir fotokopi daha.', dur: 48, proj: 1, step(f, t, W) { if (t < 14) f.use('palmsW', .4); if (t === 14) { W.fire(f, 'evrak', { x: f.x + f.dir * 84, y: f.y - f.H * .68 }); f.voice('ha'); Audio2.sfx('air'); } if (t >= 14 && t < 34) f.use('palmsH', .6); } },
      sp2: { name: 'MÜHÜR', desc: 'Islak imzalı.', dur: 52, step(f, t) { f.over = muhurEl; if (t < 15) f.use({ py: 46, lean: -8, nhx: 2, nhy: -26, fhx: 20, fhy: 8, nt: 'grab', ex: 'grit' }, .4); if (t === 15) { f.voice('shout'); Audio2.sfx('whooshH'); } if (t >= 15 && t < 34) { f.use({ py: 40, lean: 22, tw: .8, px: 4, nhx: 32, nhy: 4, fhx: 6, fhy: 16, nt: 'grab', ex: 'shout', nfx: -19, ffx: 18 }, .65); if (t < 23) f.strike({ x0: 0, x1: 150, y0: f.H * .3, y1: f.H * 1.05, dmg: 104, st: 23, bs: 17, kb: 9, id: 1, kd: 1, vx: 6, vy: 8 }); if (t === 20) Audio2.sfx('slam'); } } },
      su: { name: 'YARIN GELİN', desc: 'Bütün arşivi üstüne boşaltır.', dur: 76, step(f, t, W) { if (t < 26) { f.use({ py: 47, lean: -6, head: -8, nhx: -4, nhy: -24, fhx: 24, fhy: -26, nt: 'open', ft: 'open', ex: 'shout' }, .3); f.inv = 2; if (t === 3) Audio2.sfx('charge'); } if (t === 26) { W.fire(f, 'kirtasiye', { x: f.x + f.dir * 40 }); f.voice('shout'); W.shake(8, 30); } if (t >= 26) f.use('toss', .4); } },
    },
    vehbi: {
      sp1: { name: 'DİLEKÇE YAZ', desc: 'Üç nüsha, biri kayıp.', dur: 50, proj: 1, step(f, t, W) { if (t < 15) f.use('palmsW', .35); if (t === 15) { W.fire(f, 'evrak', { x: f.x + f.dir * 96, y: f.y - f.H * .62 }); f.voice('ha'); Audio2.sfx('air'); } if (t >= 15 && t < 36) f.use('palmsH', .6); } },
      sp2: { name: 'MASAYA VURMA', desc: 'Toplantı bitmiştir.', dur: 58, step(f, t, W) { if (t < 17) f.use('heave', .35); if (t === 17) { f.voice('shout'); Audio2.sfx('slam'); W.shake(8, 16); FX.dust(f.x + f.dir * 70, FLOOR + 4, 10); FX.junk(f.x + f.dir * 80, FLOOR - 30, 8, ['#fbf8ee', '#8a4a2a']); } if (t >= 17 && t < 38) { f.use('toss', .65); if (t < 24) f.strike({ x0: 0, x1: 176, y0: 0, y1: f.H * .9, dmg: 104, st: 24, bs: 17, kb: 10, id: 1, kd: 1, vx: 6, vy: 9 }); } } },
      su: { name: 'KOMİSYON KARARI', desc: 'Oy birliğiyle. Komisyon kendisi.', dur: 82, step(f, t, W) { if (t < 24) { f.use({ py: 46, lean: -8, head: -6, nhx: -8, nhy: -10, fhx: 24, fhy: -20, ex: 'shout' }, .3); f.inv = 2; if (t === 3) Audio2.sfx('charge'); } if (t === 24) { f.voice('roar'); W.shake(8, 40); }
        if (t >= 24 && t < 62) { f.vx = f.dir * 8.6; f.use({ py: 41, lean: 26, head: -12, nhx: 26, nhy: -2, fhx: 30, fhy: 4, nt: 'open', ft: 'open', nfx: -16 + Math.sin(t) * 12, ffx: 14 - Math.sin(t) * 12, ex: 'shout' }, .6); const i = Math.floor((t - 24) / 8); f.strike({ x0: 0, x1: 120, y0: 10, y1: f.H * .9, dmg: i > 3 ? 86 : 44, st: 26, bs: 16, kb: 11, id: 90 + i, su: 1, mg: 0, ...(i > 3 ? { kd: 1, vx: 9, vy: 9 } : {}) }); if (t % 4 === 0) { FX.dust(f.x - f.dir * 40, FLOOR + 4, 3, -f.dir); FX.sweat(f.x, f.y - f.H * .9, -f.dir, 3); } } if (t === 62) f.vx = 0; } },
    },
  });
  Object.assign(WIN, {
    levan(f, t) { f.use({ py: 48, lean: -2, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'smirk' }, .2); if (t === 6) f.voice('laugh'); },
    nihat(f, t) { f.use({ py: 48, lean: 0, nhx: 10, nhy: 10, fhx: 20, fhy: 8, nt: 'grab', ft: 'open', ex: t % 100 < 60 ? 'flat' : 'smirk' }, .2); f.over = muhurEl; if (t === 6) f.voice('ha'); },
    vehbi(f) { f.use({ py: 48, lean: -4, nhx: 8, nhy: 18, fhx: 22, fhy: 8, ex: 'laugh' }, .2); },
  });
  window.TASRA = { defter };
}
