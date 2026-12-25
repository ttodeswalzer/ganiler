'use strict';
/* GANİLER — hikâyenin ikinci grup rakipleri: HIDIR USTA (6. bölüm, dönerci) ve BELGİN (final boss).
   hikaye_karakter.js ile aynı kural: yalnızca CH'ye eklenirler, seçim ekranında çıkmazlar.
   Belgin'in kötülüğü davasında değil: kadınları koruduğunu söyleyip Zeynep'in ne istediğini hiç dinlememesinde. Diyalog yazarken bunu koru. */
{
  const add = o => { CH[o.id] = o; }, { onKol } = KUMAS;
  add({
    id: 'hidir', name: 'HIDIR USTA', full: 'HIDIR USTA', nick: 'SOSUN MUCİDİ', cm: 173, kg: 98, build: 'EKMEK ARASI', about: 'Sosun tarifini kimse sormadı. Yine de vermiyor.',
    body: BODY({ sh: 14.4, chest: 14, waist: 14, hip: 11.6, belly: 5, delt: 6.4, rArm: 5.6, rElb: 4.3, rFore: 5, rWri: 3.3, rThi: 8.4, rKnee: 5.5, rCalf: 5.8, neck: 5.8, fist: 1.2, head: 1.06 }),
    outfit: { sleeve: .5, slvW: 1.35, legW: 1.12, cuff: 1.4, shoe: 'terlik', hem: -.2 },
    pals: [{ skin: '#d89a6e', hair: '#221a18', shirt: '#f2efe8', trim: '#c8202c', apron: '#b01c26', sos: '#c86a1c', pants: '#2c2c36', cap: '#c8202c', shoe: ['#f4f4f6', '#c8202c', '#e8e4da'] }],
    chains: [], idle: { lean: 4, bend: 4, nhx: 5, nhy: 18, fhx: 26, fhy: 9 },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b); folds(c, T, t, .7);
      tPoly(c, T, [[u - .5, .74], [u + .46, .74], [u + .72, .3], [1.4, .1], [1.4, -.4], [-1.4, -.4], [-1.4, .1], [u - .8, .3]]); c.fillStyle = p.apron; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.3; c.stroke(); c.lineWidth = 1.6; tLine(c, T, [[u - .46, .74], [u - .4, 1.1]]); tLine(c, T, [[u + .42, .74], [u + .36, 1.1]]);
      onChest(c, A, u, .42, k => { for (const [x, y, r] of [[-5, 3, 2.2], [4, 6, 2.8], [6.4, 0, 1.4], [-2, 9, 1.7], [-7, 8, 1.2]]) dot(k, p.sos, x, y, r); chestText(k, 'HIDIR', 4.4, 'italic 900 $ Kanit, Impact, sans-serif', '#ffe9a8', OUT, .8, -1); });   // önlükte sos lekeleri
    },
    collar(c, A, T) { crew(c, A, T, A.pal.trim, .9); },
    quotes: ['Sosu kazımayacaktın.', 'Üç yüz altmış lira, nakit.'], ending: [],
  });
  add({
    id: 'belgin', name: 'BELGİN', full: 'BELGİN', nick: 'MOR BAŞKAN', cm: 178, kg: 124, build: 'KAYA GİBİ', about: 'Herkes adına konuşur. Kimseye sormaz.',
    body: BODY({ torso: 29.4, sh: 14.8, chest: 16, waist: 15.4, hip: 15.8, belly: 3.4, delt: 7, rArm: 6.4, rElb: 4.7, rFore: 5.4, rWri: 3.3, rThi: 10.6, rKnee: 6.6, rCalf: 6.8, rAnk: 3.8, neck: 5.4, fist: 1.14, head: 1.08, def: 0 }),
    outfit: { sleeve: 1, slvW: 1.12, legW: 1.06, cuff: 1.4, shoe: 'boot', hem: -.24 },
    pals: [{ skin: '#ebb898', hair: '#8a34d0', shirt: '#24202c', trim: '#c890ff', yelek: '#46608e', pants: '#2a2634', shoe: ['#5a1c7a', '#1a1420'] }],
    chains: [{ id: 'n', at: [-22, 10], n: 2, seg: 13, dx: -.6 }], idle: { py: 45.6, lean: 3, bend: 4, nhx: 3, nhy: 20, fhx: 28, fhy: 11 },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt), v = tone(p.yelek); flood(c, t.b); folds(c, T, { s: t.h }, .5);
      onChest(c, A, u, .46, k => { k.strokeStyle = p.trim; k.lineWidth = 1.7; k.lineCap = 'round'; circ(k, 0, -3.4, 4.8); k.stroke(); line(k, 0, 1.6, 0, 8.6); line(k, -3.2, 5.2, 3.2, 5.2); });
      for (const s of [-1, 1]) { tPoly(c, T, [[s * 1.4, -.4], [s * 1.4, 1.1], [u + s * .6, 1.1], [u + s * .52, .5], [u + s * .6, -.4]]); c.fillStyle = v.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.4; c.stroke(); c.strokeStyle = v.h; c.lineWidth = .7; tLine(c, T, [[u + s * .68, 1], [u + s * .6, .5], [u + s * .68, -.3]]); }   // kot yelek
      for (const [x, y, q] of [[.78, .7, '#ff5a8a'], [.92, .5, '#ffd23a'], [.76, .36, '#c890ff']]) { const m = T(u + x, y); dot(c, OUT, m[0], m[1], 1.7); dot(c, q, m[0], m[1], 1.15); }                                                                                             // rozetler
    },
    collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .9); },
    quotes: ['Ben senin yerine karar verdim.', 'Yayın üç dakika sonra. Toplayın şunu.'], ending: [],
  });
  HEADS.hidir = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), k = tone(A.pal.cap), face = this.f || (this.f = facePath({ jx: -23, jy: 26, cx: 18, cw: 17, cy: 51, mx: 38, bx: 36 }));
      drawFaceBase(c, face, t, [-22, 3, 1.1]); c.save(); c.clip(face); c.fillStyle = 'rgba(50,40,40,.3)'; c.beginPath(); c.moveTo(-30, 10); c.quadraticCurveTo(0, 26, 10, 21); c.lineTo(42, 20); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore();
      drawFace(c, A, { iris: '#3a2414', brow: A.pal.hair, bth: 8, nose: 1.3, hook: 2, lid: .8, bearded: 1, dy: 2, beard: () => { const m = new Path2D('M21,17 C9,15 -4,18 -10,27 C-4,27 -2,31 4,31 C11,31.6 16,30 21,28 C27,30 32,31.6 37,30 C41,30 42,27 46,26 C41,18 32,15 21,17 Z'); c.fillStyle = h.b; c.strokeStyle = OUT; c.lineWidth = 2.4; c.stroke(m); c.fill(m); c.strokeStyle = h.h; c.lineWidth = 1.3; for (const x of [2, 11, 29]) line(c, x, 19, x - 2, 28); } });
      hairFill(c, new Path2D('M-10,-30 L-14,4 L-22,4 L-25,-8 L-33,-8 L-35,14 C-45,2 -47,-20 -43,-34 Z'), h);
      const kep = new Path2D('M-46,-24 C-48,-34 -46,-54 -42,-66 C-16,-76 20,-74 42,-64 C46,-52 47,-40 46,-30 C18,-38 -18,-34 -46,-24 Z'); c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(kep); c.fillStyle = '#f4f1ea'; c.fill(kep); c.save(); c.clip(kep); c.strokeStyle = k.b; c.lineWidth = 9; c.beginPath(); c.moveTo(-48, -29); c.quadraticCurveTo(0, -44, 48, -34); c.stroke(); c.restore();   // aşçı kepi
    },
  };
  HEADS.belgin = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -24, jy: 26, cx: 18, cw: 17, cy: 51, mx: 38, bx: 36, fx: 31, sx: -38 }));
      drawFaceBase(c, face, t, [-21, 4, .95]); c.strokeStyle = t.l; c.lineWidth = 2; c.globalAlpha = .6; c.beginPath(); c.moveTo(-4, 46); c.quadraticCurveTo(14, 60, 34, 47); c.stroke(); c.globalAlpha = 1;
      c.fillStyle = 'rgba(200,70,140,.3)'; oval(c, 1, 15, 8, 5); c.fill();
      drawFace(c, A, { iris: '#5a3a8a', brow: '#5a1c8a', bth: 5.4, nose: 1, lid: .84, lip: 1.1, map: { fight: 'grit', flat: 'flat' }, eN: [6.4, -3, 17, 12.4], eF: [27, -3, 11.6, 11.6] });
      hairFill(c, new Path2D('M41,-34 C30,-32 22,-40 8,-34 C-2,-29 -8,-20 -10,-6 L-13,6 L-18,-2 L-24,-6 L-31,-2 L-32,26 C-44,22 -50,2 -48,-24 C-46,-52 -24,-72 8,-70 C32,-69 50,-56 41,-34 Z'), h, [['M34,-48 C8,-62 -26,-46 -38,2', 1, 3], ['M30,-60 C-2,-68 -36,-48 -43,0', 0, 2.6], ['M38,-40 C22,-52 -4,-46 -18,-14', 1, 2.6]]);   // mor, kısa, yana taranmış
      const n = ch0(A, 'n', [[-22, 10], [-23, 23], [-24, 36]]); hairTube(c, [[-26, -4], ...n], [11, 12, 9, 3], h, {});
      for (const [x, r] of [[5.4, 12.4], [28.6, 9]]) { oval(c, x, -2, r, 12.4); c.strokeStyle = OUT; c.lineWidth = 4.6; c.stroke(); c.strokeStyle = '#c890ff'; c.lineWidth = 2; c.stroke(); } c.strokeStyle = OUT; c.lineWidth = 3; line(c, -7, -4, -24, -3); line(c, 18, -4, 19.6, -4);
      circ(c, -20, 27, 7); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#ffd23a'; c.lineWidth = 2; c.stroke();                                                                                                                                                  // halka küpe
    },
  };
  Object.assign(STATS, { hidir: { wf: 4, wb: 3.1, jx: 5.8, def: 1.04, bob: [.1, .9], bars: [5, 7] }, belgin: { wf: 3.8, wb: 2.9, jx: 5.4, def: 1.16, bob: [.08, .8], bars: [4, 10] } });
  Object.assign(ACC, { hidir: '#d8701c', belgin: '#9a3ae0' }); Object.assign(ACC2, { hidir: '#5a1418', belgin: '#24104a' });
  Object.assign(AIP, { hidir: { near: ['sp2', 90, 210], sup: [140, 900] }, belgin: { near: ['sp2', 100, 260], sup: [140, 900], keep: 1 } });

  const tepsi = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0] + 4, h[1]); c.rotate(ac); c.scale(1, .5); circ(c, 13, 0, 15); c.fillStyle = '#c8ccd6'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 2; c.stroke(); circ(c, 13, 0, 11); c.strokeStyle = '#8a90a0'; c.lineWidth = 1; c.stroke(); c.restore(); };
  const pankart = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); bx(c, -10, -1.6, 54, 3.2, '#a8743e', OUT, 1.4, 1); bx(c, 34, -15, 24, 30, '#f4eefb', OUT, 1.8, 1); c.save(); c.translate(46, 0); c.rotate(Math.PI / 2); txt(c, 'SUSMA', 0, -4, 7.6, { fill: '#7a1ec0' }); txt(c, 'SUS', 0, 5, 7.6, { fill: '#c8203c' }); c.restore(); c.restore(); };
  Object.assign(PROJ, {
    sos: { def: { dmg: 86, vx: 10.6, w: 52, h: 42, kb: 7, st: 22 }, init(p) { p.vy = -3.4; }, tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .19; if (p.t % 3 === 0) FX.add({ k: 'drop', x: p.x, y: p.y, vx: 0, vy: 1, g: .3, r: rnd(3, 6), col: '#c86a1c', life: 20 }); if (p.y > FLOOR) p.kill(); }, end(p) { for (let i = 0; i < 10; i++) FX.add({ k: 'drop', x: p.x, y: p.y, vx: rnd(-5, 5), vy: rnd(-6, 1), g: .35, r: rnd(4, 10), col: pick(['#c86a1c', '#e8a04a', '#8a3a14']), life: 26 }); Audio2.sfx('slap'); }, draw(c, p) { c.translate(p.x, p.y); for (const [r, q] of [[23, OUT], [18, '#c86a1c'], [10, '#e8a04a']]) { oval(c, 0, 0, r * 1.25 + Math.sin(p.t * .5) * 2, r); c.fillStyle = q; c.fill(); } for (const x of [-9, 4, 13]) dot(c, '#4a7a2a', x, x % 2 ? 6 : -6, 3); } },
    doner: {                                          // süper: koca döner şişi yuvarlanır
      def: { dmg: 48, vx: 11, w: 180, h: 210, hits: 6, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 100; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 4 === 0) FX.dust(p.x - p.dir * 80, FLOOR + 4, 2, -p.dir); if (p.t % 26 === 1) Audio2.sfx('roll'); },
      draw(c, p) { c.translate(p.x, FLOOR - 96); c.rotate(p.t * .13 * p.dir); c.lineJoin = 'round'; bx(c, -7, -150, 14, 300, '#c8ccd6', OUT, 5, 4); fillPoly(c, '#8a4420', [-74, -104, 74, -104, 88, -70, 46, 100, -46, 100, -88, -70]); c.strokeStyle = OUT; c.lineWidth = 7; c.stroke(); const R = seeded(7); for (let i = 0; i < 11; i++) { const y = -92 + i * 17, w = lerp(80, 44, i / 10); c.strokeStyle = i % 2 ? '#c87a3a' : '#5a2810'; c.lineWidth = 6; c.beginPath(); c.moveTo(-w, y); c.quadraticCurveTo(0, y + 12 * R(), w, y - 4); c.stroke(); } dot(c, OUT, 0, -112, 20); dot(c, '#e0301e', 0, -112, 15); },
    },
    megafon: { def: { dmg: 98, vx: 8.6, w: 96, h: 110, kb: 10, st: 23 }, tick(p) { p.x += p.vx * p.dir; p.h = Math.min(160, 90 + p.t); }, end(p) { FX.ring(p.x, p.y, { col: '#c890ff', r1: 120 }); }, draw(c, p) { c.translate(p.x, p.y); c.scale(p.dir, 1); c.lineCap = 'round'; for (let i = 0; i < 4; i++) for (const [w, q] of [[15, OUT], [9, i % 2 ? '#f0dcff' : '#a84af0']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.arc(-70 + i * 6, 0, 32 + i * 20 + (p.t % 6), -.8, .8); c.stroke(); } } },
    mordalga: {                                       // süper: mor dalga her şeyi süpürür
      def: { dmg: 54, vx: 11.4, w: 300, h: 260, hits: 6, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 120; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 2 === 0) FX.add({ k: 'drop', x: p.x + p.dir * 100, y: FLOOR - rnd(120, 260), vx: p.dir * rnd(1, 6), vy: rnd(-5, 0), g: .4, r: rnd(4, 9), col: '#e0b8ff', life: 26 }); if (p.t % 30 === 1) Audio2.sfx('air'); },
      draw(c, p) { c.translate(p.x, FLOOR + 14); c.scale(p.dir, 1); c.lineJoin = 'round'; const s = Math.sin(p.t * .2) * 12, d = (k, y) => { c.beginPath(); c.moveTo(-230 * k, 0); c.bezierCurveTo(-140 * k, -60 * k, -90 * k, (-250 + s) * k, 60 * k, (-262 + s) * k); c.bezierCurveTo(150 * k, (-258 + s) * k, 168 * k, -190 * k, 110 * k, -170 * k); c.bezierCurveTo(70 * k, -196 * k, 40 * k, -120 * k, 150 * k, 0); c.closePath(); c.fillStyle = y; }; d(1, '#7a24c0'); c.strokeStyle = OUT; c.lineWidth = 9; c.stroke(); c.fill(); d(.8, '#a84af0'); c.fill(); d(.56, '#d8a0ff'); c.fill(); for (let i = 0; i < 9; i++) dot(c, '#fff', 40 + i * 13 + Math.sin(p.t * .3 + i) * 6, -258 + s + Math.abs(i - 3) * 9, 13 - i * .6); },
    },
  });
  Object.assign(MOVES, {
    hidir: {
      sp1: { name: 'REZALET SOS', desc: 'Kendi formülü. İçinde ne olduğunu o da unuttu.', dur: 48, proj: 1, step(f, t, W) { if (t < 14) f.use('palmsW', .4); if (t === 14) { W.fire(f, 'sos', { x: f.x + f.dir * 84, y: f.y - f.H * .7 }); f.voice('ha'); Audio2.sfx('pop'); } if (t >= 14 && t < 34) f.use('palmsH', .6); } },
      sp2: { name: 'TEPSİ', desc: 'Hesabı getirir.', dur: 50, step(f, t) { if (t < 13) { f.use({ ...P.hpW, nt: 'grab' }, .4); f.over = tepsi(-.6); } if (t === 13) { f.voice('shout'); Audio2.sfx('whooshH'); f.vx = f.dir * 6; } if (t === 21) f.vx = 0; if (t >= 13 && t < 32) { f.use({ ...P.hpH, nt: 'grab' }, .7); f.over = tepsi(0); if (t < 21) f.strike({ x0: 0, x1: 156, y0: f.H * .3, y1: f.H, dmg: 106, st: 23, bs: 17, kb: 11, id: 1, kd: 1, vx: 8, vy: 8 }); if (t === 17) Audio2.sfx('clank'); } if (t >= 32) f.over = tepsi(.6); } },
      su: { name: '360 LİRA', desc: 'Servis ücreti hariç.', dur: 74, step(f, t, W) { if (t < 24) { f.use('heave', .3); f.inv = 2; } if (t === 24) { W.fire(f, 'doner', { x: f.x + f.dir * 60 }); f.voice('shout'); W.shake(9, 34); } if (t >= 24) f.use('toss', .4); } },
    },
    belgin: {
      sp1: { name: 'MEGAFON', desc: 'Kendi sesinden başkasını duymaz.', dur: 52, proj: 1, step(f, t, W) {
        const meg = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0], h[1]); fillPoly(c, '#f4eefb', [-4, -3, 14, -9, 14, 9, -4, 3]); c.strokeStyle = OUT; c.lineWidth = 1.8; c.stroke(); fillPoly(c, '#a84af0', [14, -9, 18, -10, 18, 10, 14, 9]); c.stroke(); c.restore(); };
        f.over = meg; if (t < 17) f.use({ ...P.stand, lean: -4, nhx: 6, nhy: 18, fhx: 18, fhy: -10, ft: 'grab', ex: 'grit' }, .4); if (t === 17) { W.fire(f, 'megafon', { x: f.x + f.dir * 100, y: f.y - f.H * .76 }); f.voice('shout'); Audio2.sfx('horn'); } if (t >= 17) f.use({ ...P.stand, lean: 10, nhx: 4, nhy: 20, fhx: 22, fhy: -10, ft: 'grab', ex: 'shout' }, .5); } },
      sp2: { name: 'PANKART', desc: 'Sapı gürgen.', dur: 60, step(f, t) { if (t < 18) { f.use({ py: 45, lean: -10, tw: -.4, nhx: -6, nhy: -26, fhx: 18, fhy: 10, ex: 'grit', nt: 'grab' }, .35); f.over = pankart(-1.7); } if (t === 18) { f.voice('roar'); Audio2.sfx('whooshH'); }
        if (t >= 18 && t < 42) { f.use({ py: 40, lean: 24, tw: .8, px: 5, nhx: 32, nhy: 8, fhx: 6, fhy: 16, ex: 'shout', nt: 'grab', nfx: -20, ffx: 19 }, .6); f.over = pankart(lerp(-1.4, .12, Math.min(1, (t - 18) / 6))); if (t < 27) f.strike({ x0: 0, x1: 224, y0: 10, y1: f.H * 1.04, dmg: 122, st: 24, bs: 19, kb: 12, id: 1, kd: 1, vx: 9, vy: 10 }); if (t === 24) { f.W.shake(8, 14); Audio2.sfx('slam'); } } if (t >= 42) f.over = pankart(.5); } },
      su: { name: 'MOR DALGA', desc: 'Önüne geleni, sormadan.', dur: 76, step(f, t, W) { if (t < 26) { f.use({ py: 46, lean: -8, head: -10, nhx: -8, nhy: -26, fhx: 26, fhy: -28, nt: 'fist', ft: 'fist', ex: 'shout' }, .3); f.inv = 2; if (t === 3) Audio2.sfx('charge'); } if (t === 26) { W.fire(f, 'mordalga', { x: f.x - f.dir * 300 }); f.voice('roar'); W.shake(11, 44); } if (t >= 26) f.use({ py: 45, lean: 12, nhx: 24, nhy: 4, fhx: 40, fhy: -2, nt: 'open', ft: 'point', ex: 'shout' }, .35); } },
    },
  });
  Object.assign(WIN, {
    hidir(f, t) { f.use({ py: 48.4, lean: -4, nhx: 12, nhy: 12, fhx: 26, fhy: Math.floor(t / 16) % 2 ? -8 : 0, nt: 'grab', ft: 'open', ex: t % 100 < 50 ? 'laugh' : 'smirk' }, .25); f.over = tepsi(0); if (t === 6) f.voice('laughBig'); },
    belgin(f, t) { f.use({ py: 48.4, lean: -4, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: t % 120 < 70 ? 'smirk' : 'flat' }, .2); if (t === 8) f.voice('laugh'); },
  });
}
