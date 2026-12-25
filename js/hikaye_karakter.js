'use strict';
/* GANİLER — yalnızca hikâyede görünenler: BERKO, TAYFO, SARP, ŞEVKO, CEMO, BARON (dövüşür), GÜLNAZ (yalnızca ara sahne).
   CHARS dizisine değil yalnızca CH'ye eklenirler, bu yüzden seçim ekranında ve turnuvada çıkmazlar.
   Birini seçilebilir yapmak için chars_ek.js'teki gibi CHARS'a da eklemek gerekir (bu dosya ui.js'ten sonra yüklenir, IDS'e yetişmez).
   Dövüşen bir karaktere gerekenler: CH, STATS, MOVES, WIN, AIP, HEADS, ACC/ACC2 ve audio.js içindeki VC sesi. */
{
  const add = o => { CH[o.id] = o; };

  const { onKol, UC, esofman } = KUMAS;               // chars_ek.js
  const altin = (c, A, T, u) => {                      // altın zincir
    for (const [w, col] of [[2.2, OUT], [1.2, '#ffc81e']]) { c.strokeStyle = col; c.lineWidth = w; tLine(c, T, [[u - .5, 1.02], [u - .24, .76], [u, .68], [u + .22, .76], [u + .42, 1.02]]); }
  };

  /* ================= BERKO: eski sevgili ================= */
  add({
    id: 'berko', name: 'BERKO', full: 'BERKO', nick: 'ESKİ SEVGİLİ', cm: 183, kg: 86, build: 'SALON YAPISI', about: 'Mahallenin abisi. Kendi öyle diyor.',
    body: BODY({ sh: 14, chest: 12.8, waist: 9.6, hip: 9.4, delt: 6, rArm: 5, rElb: 3.8, rFore: 4.4, rWri: 2.9, rThi: 7.8, rKnee: 5.2, rCalf: 5.4, neck: 5, fist: 1.1, def: .3 }),
    outfit: { sleeve: 1, slvW: 1.2, legW: 1.14, cuff: 1.35, shoe: 'sneaker', hem: -.2 },
    pals: [{ skin: '#d49a70', hair: '#1a1214', shirt: '#17181f', trim: '#f4f4f6', pants: '#17181f', shoe: ['#f4f4f6', '#22222a'] }],
    chains: [], idle: { lean: 2, bend: 2, nhx: 6, nhy: 16, fhx: 26, fhy: 10 },
    ...esofman(UC, altin),
    quotes: ['Mahalleye sor bizi, tanırlar.', 'Eşofmanın kırışmadı bile koçum.'], ending: [],
  });
  /* ================= TAYFO: arkadaşı ================= */
  add({
    id: 'tayfo', name: 'TAYFO', full: 'TAYFO', nick: 'ÇEKİRDEKÇİ', cm: 176, kg: 68, build: 'SIRIK', about: 'Çekirdeği bitmez, lafı hiç bitmez.',
    body: BODY({ sh: 11.4, chest: 10, waist: 8.2, hip: 8.2, delt: 4.6, rArm: 3.8, rElb: 3, rFore: 3.4, rWri: 2.4, rThi: 6.3, rKnee: 4.4, rCalf: 4.5, neck: 3.9, fist: 1.02 }),
    outfit: { sleeve: 1, slvW: 1.35, legW: 1.2, cuff: 1.6, shoe: 'sneaker', hem: -.22 },
    pals: [{ skin: '#e2ab80', hair: '#3a2418', shirt: '#1f4fc4', trim: '#f4f4f6', pants: '#1f4fc4', cap: '#d8202c', shoe: ['#d8202c', '#f4f4f6'] }],
    chains: [], idle: { lean: 6, bend: 8, nhx: 4, nhy: 18, fhx: 25, fhy: 12, nt: 'open' },
    ...esofman(UC),
    quotes: ['Çıtır çıtır yedim seni.', 'Videoya çektim, akşam gruptan atarım.'], ending: [],
  });
  /* ================= BARON: boss ================= */
  add({
    id: 'baron', name: 'BARON', full: 'BARON', nick: 'OTOPARK KRALI', cm: 196, kg: 112, build: 'DUBA GİBİ', about: 'İstanbul\'da park yeri yoksa sebebi odur.',
    body: BODY({ sh: 16.6, chest: 15.6, waist: 13.4, hip: 11.8, belly: 2, delt: 7.2, rArm: 6, rElb: 4.6, rFore: 5.2, rWri: 3.4, rThi: 9, rKnee: 5.9, rCalf: 6.2, rAnk: 3.6, neck: 6, fist: 1.28, head: 1.04, def: .3 }),
    outfit: { sleeve: 1, slvW: 1.12, legW: 1.1, cuff: 1.5, shoe: 'boot', hem: -.3, belt: 1 },
    pals: [{ skin: '#c98d66', hair: '#17131a', shirt: '#ece6da', trim: '#ece6da', pants: '#ece6da', belt: '#2a1a14', ic: '#1a1620', shoe: ['#1c1518', '#c9a24a'] }],
    chains: [], idle: { py: 45.6, lean: 3, bend: 4, nhx: 3, nhy: 20, fhx: 28, fhy: 12 },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); c.fillStyle = OUT; c.fillRect(B.armL * .84, -B.rWri - 1, 3.6, B.rWri * 2 + 2); c.fillStyle = '#ffc81e'; c.fillRect(B.armL * .84 + .6, -B.rWri - .4, 2.4, B.rWri * 2 + .8); },
    torsoArt(c, A, T) {                                                      // krem ceket, siyah gömlek, zincir, otopark kartı
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b); folds(c, T, t, .7);
      tPoly(c, T, [[u - .46, 1.1], [u - .3, .8], [u, .3], [u + .26, .8], [u + .4, 1.1]]); c.fillStyle = p.ic; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.2; c.stroke();
      c.fillStyle = tone(p.skin).b; tPoly(c, T, [[u - .2, 1.1], [u, .78], [u + .18, 1.1]]); c.fill();
      for (const s of [-1, 1]) { tPoly(c, T, [[u + s * .44, 1.08], [u + s * .62, .82], [u + s * .4, .74], [u, .3], [u + s * .3, .8]]); c.fillStyle = t.h; c.fill(); c.strokeStyle = t.l; c.lineWidth = .6; c.stroke(); }
      c.strokeStyle = OUT; c.lineWidth = 1.2; tLine(c, T, [[u, .3], [u + .04, 0], [u - .04, -.4]]); for (const v of [.18, .02]) { const q = T(u + .1, v); dot(c, OUT, q[0], q[1], 1.2); dot(c, '#c9a24a', q[0], q[1], .8); }
      altin(c, A, T, u);
      onChest(c, A, clamp(u + .5, -.8, .8), .52, k => { rr(k, -3.4, -3.4, 6.8, 6.8, 1); k.fillStyle = '#1c5fc8'; k.fill(); k.strokeStyle = '#fff'; k.lineWidth = .6; k.stroke(); chestText(k, 'P', 5.6, '900 $ Kanit, Impact, sans-serif', '#fff', null, 0, .3); });
    },
    legArt(c, part, L, t) { c.strokeStyle = t.s; c.lineWidth = .8; line(c, 0, -.6, L, -.4); },
    quotes: ['Saatlik ücret işliyor.', 'Bu şehirde her çizgi benim.'], ending: [],
  });
  /* ================= GÜLNAZ: Sezer'in sevgilisi ================= */
  add({
    id: 'gulnaz', name: 'GÜLNAZ', full: 'GÜLNAZ', nick: 'SEZER’İN SEVGİLİSİ', cm: 169, kg: 57, build: '', about: '',
    body: BODY({ torso: 28.4, sh: 9.6, chest: 9.2, waist: 6.6, hip: 8.8, delt: 3.6, rArm: 2.9, rElb: 2.4, rFore: 2.7, rWri: 1.9, rThi: 6.4, rKnee: 4.1, rCalf: 4.2, rAnk: 2.4, neck: 3, fist: .84, head: 1.02 }),
    outfit: { sleeve: 1, slvW: 1.35, legW: 1.04, cuff: 1.25, shoe: 'sneaker', hem: -.14 },
    pals: [{ skin: '#f0c2a0', hair: '#6a3420', shirt: '#e8a81e', trim: '#fff2cc', pants: '#3a4a7a', shoe: ['#f4f4f6', '#e0607a'] }],
    chains: [{ id: 'b', at: [-24, 0], n: 5, seg: 18, dx: -2.4 }, { id: 'n', at: [-18, 14], n: 4, seg: 17, dx: -.8 }],
    idle: { ...P.stand }, wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) { const t = tone(A.pal.shirt); flood(c, t.b); folds(c, T, t, .6); c.strokeStyle = t.s; c.lineWidth = 2; tLine(c, T, [[-1.1, -.1], [0, -.13], [1.1, -.1]]); c.fillStyle = A.pal.trim; const u = chestU(A.p); onChest(c, A, u, .56, k => { k.beginPath(); k.moveTo(0, 3); k.bezierCurveTo(-6, -1.6, -2.6, -5, 0, -2); k.bezierCurveTo(2.6, -5, 6, -1.6, 0, 3); k.fill(); }); },
    collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .9); },
    quotes: [], ending: [],
  });
  /* ================= SARP: Üsküdar'da spor salonu ================= */
  add({
    id: 'sarp', name: 'SARP', full: 'SARP', nick: 'HOCA', cm: 184, kg: 90, build: 'ANTRENMANLI', about: 'Salonu var, ikinci el telefon da alıp satıyor.',
    body: BODY({ sh: 14.6, chest: 13.4, waist: 8.8, hip: 9.2, delt: 6.8, rArm: 5.8, rElb: 4, rFore: 4.7, rWri: 3, rThi: 8, rKnee: 5.2, rCalf: 5.6, neck: 5.2, fist: 1.16, def: 1 }),
    outfit: { shortLen: .82, sock: .3, shoe: 'sneaker', hem: -.12 },
    pals: [{ skin: '#c98a60', hair: '#1c1614', shirt: '#c8ccd2', trim: '#e0501e', pants: '#1f2430', p2: '#e0501e', sock: '#f4f4f6', wrap: '#e0501e', shoe: ['#e0501e', '#f4f4f6'] }],
    chains: [], idle: { lean: 6, bend: 5, nhx: 10, nhy: 8, fhx: 24, fhy: 0 },
    wrist(c, B, pal, far) { const L = B.armL, r = B.rWri; c.fillStyle = OUT; c.fillRect(L * .62, -r - 1.3, 7, r * 2 + 2.6); c.fillStyle = tone(pal.wrap, far).b; c.fillRect(L * .62 + .6, -r - .6, 5.8, r * 2 + 1.2); c.strokeStyle = OUT; c.lineWidth = .5; for (const q of [2, 4]) line(c, L * .62 + q, -r - .6, L * .62 + q + .8, r + .6); },   // el bandajı
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, tone(p.skin).b); torsoPath(c, T, -.3); skinTorso(c, A);
      tPoly(c, T, [[-1.3, -.4], [-1.3, .5], [-.94, .58], [-.62, .8], [-.56, 1.1], [-.36, 1.1], [u - .3, .72], [u, .6], [u + .26, .72], [.38, 1.1], [.54, 1.1], [.58, .8], [.9, .58], [1.3, .5], [1.3, -.4]]); c.fillStyle = t.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.7; c.stroke(); c.strokeStyle = p.trim; c.lineWidth = .8; c.stroke(); folds(c, T, t);
      onChest(c, A, u, .34, k => chestText(k, 'SALON', 4.4, '900 $ Kanit, Impact, sans-serif', p.trim));
    },
    legArt(c, part, L, t, pal, far) { c.fillStyle = tone(pal.p2, far).b; c.fillRect(-4, 2.4, L + 12, 1.6); },
    quotes: ['Kardiyon zayıf.', 'İlk ders ücretsizdi.'], ending: [],
  });
  /* ================= ŞEVKO: Yenidoğan minibüsçüsü ================= */
  add({
    id: 'sevko', name: 'ŞEVKO', full: 'ŞEVKO', nick: 'KAPTAN', cm: 174, kg: 95, build: 'DİREKSİYON GÖBEĞİ', about: 'On dokuz yıldır aynı hat, aynı kavga.',
    body: BODY({ sh: 14.2, chest: 13.8, waist: 13.6, hip: 11.4, belly: 4.6, delt: 6.2, rArm: 5.4, rElb: 4.2, rFore: 4.8, rWri: 3.2, rThi: 8.2, rKnee: 5.4, rCalf: 5.7, neck: 5.6, fist: 1.16, head: 1.06 }),
    outfit: { sleeve: .62, slvW: 1.4, legW: 1.12, cuff: 1.4, shoe: 'boot', hem: -.16, belt: 1 },
    pals: [{ skin: '#d09468', hair: '#4a4644', shirt: '#b8d0ea', trim: '#5a7aa8', vest: '#5a4030', pants: '#3a3c48', belt: '#2a1c14', cap: '#5a5148', shoe: ['#2a2220', '#4a3a30'] }],
    chains: [], idle: { lean: 4, bend: 4, nhx: 5, nhy: 18, fhx: 26, fhy: 9 },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt), v = tone(p.vest); flood(c, t.b); c.strokeStyle = p.trim; c.globalAlpha = .5; c.lineWidth = .5; for (let i = -5; i < 6; i++) tLine(c, T, [[u + i * .2, -.3], [u + i * .19, .5], [u + i * .17, 1.1]]); c.globalAlpha = 1;
      for (const s of [-1, 1]) { tPoly(c, T, [[s * 1.4, -.4], [s * 1.4, 1.1], [u + s * .52, 1.1], [u + s * .3, .5], [u + s * .12, .1], [u + s * .2, -.4]]); c.fillStyle = v.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.3; c.stroke(); }                       // açık yelek
      for (const q of [.7, .45, .2]) { const m = T(u, q); dot(c, OUT, m[0], m[1], .8); } folds(c, T, v, .6);
      onChest(c, A, clamp(u - .56, -.8, .8), .5, k => { bx(k, -3, -1, 6, 4.6, '#f4ecd0', OUT, .7); k.fillStyle = '#5a7aa8'; k.fillRect(-2, .4, 4, .7); k.fillRect(-2, 1.8, 3, .7); });                                                                  // cepte durak listesi
    },
    collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .88); },
    quotes: ['Arkaya doğru ilerleyelim.', 'Son durak birader, in.'], ending: [],
  });
  /* ================= CEMO: Havacılar'da merdiven altı saç ekimi ================= */
  add({
    id: 'cemo', name: 'CEMO', full: 'CEMO', nick: '“DOKTOR”', cm: 179, kg: 77, build: 'ÖNLÜĞÜ KİRALIK', about: 'Diploması duvarda. Çerçevesi gerçek.',
    body: BODY({ sh: 12.6, chest: 11.4, waist: 9.6, hip: 9.2, belly: .8, delt: 5.2, rArm: 4.4, rElb: 3.4, rFore: 3.9, rWri: 2.7, rThi: 7, neck: 4.3 }),
    outfit: { sleeve: 1, slvW: 1.3, legW: 1.06, cuff: 1.3, shoe: 'boot', hem: -.62 },
    pals: [{ skin: '#e6b48e', hair: '#0e0c12', shirt: '#f2f5f8', trim: '#b8c4d0', ic: '#3aa89a', pants: '#2a3448', shoe: ['#3a2418', '#1c1410'] }],
    chains: [], idle: { lean: 0, bend: 3, nhx: 6, nhy: 15, fhx: 25, fhy: 9, nt: 'open' },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b); folds(c, T, t, .8); tPoly(c, T, [[u - .4, 1.1], [u, .34], [u + .36, 1.1]]); c.fillStyle = p.ic; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.2; c.stroke();
      for (const s of [-1, 1]) { tPoly(c, T, [[u + s * .4, 1.08], [u + s * .6, .8], [u, .34]]); c.fillStyle = t.h; c.fill(); c.strokeStyle = t.l; c.lineWidth = .7; c.stroke(); } c.strokeStyle = OUT; c.lineWidth = 1.1; tLine(c, T, [[u, .34], [u, -.4]]); for (const q of [.2, 0]) { const m = T(u + .12, q); dot(c, OUT, m[0], m[1], .9); }
      onChest(c, A, clamp(u + .56, -.8, .8), .46, k => { k.fillStyle = '#d8202c'; k.fillRect(-2.6, -.8, 5.2, 1.6); k.fillRect(-.8, -2.6, 1.6, 5.2); });
    },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .7; line(c, 0, 1, L, .6); c.globalAlpha = 1; },
    quotes: ['Şok dökülmesi, normal.', 'Kontrol seansına bekleriz.'], ending: [],
  });

  /* ================= KAFALAR ================= */
  const kisa = new Path2D('M36,-32 C28,-40 8,-43 -6,-37 C-14,-30 -15,-16 -17,-4 L-24,-6 L-27,-12 L-33,-8 L-35,10 C-45,-4 -47,-28 -41,-44 C-32,-60 -6,-68 18,-66 C36,-65 46,-50 43,-32 Z');
  HEADS.berko = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ cx: 19, cw: 13, cy: 51, mx: 35 }));
      drawFaceBase(c, face, t, [-21, 3, 1]);
      c.save(); c.clip(face); c.fillStyle = alpha(A.pal.hair, .3); c.beginPath(); c.moveTo(-40, -10); c.lineTo(-13, -6); c.quadraticCurveTo(-10, 30, 6, 40); c.quadraticCurveTo(18, 45, 36, 38); c.lineTo(40, 60); c.lineTo(-40, 60); c.fill(); c.restore();
      c.strokeStyle = h.b; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-17, 14); c.quadraticCurveTo(-13, 38, 6, 48); c.quadraticCurveTo(18, 53, 32, 45); c.stroke();     // ince çene sakalı
      drawFace(c, A, { iris: '#3a2414', brow: A.pal.hair, bth: 7.4, nose: 1.16, hook: 2.4, lid: .74, map: { fight: 'smirk' } });
      c.strokeStyle = t.b; c.lineWidth = 2.6; line(c, 30, -17, 33, -9);                                                                                                                  // çizik kaş
      hairFill(c, kisa, h, [['M34,-44 C10,-54 -20,-50 -34,-24', 1, 2.4], ['M30,-52 C6,-60 -24,-56 -38,-30', 0, 2.4]]);
      for (let i = 0; i < 6; i++) { const x = 38 - i * 11; fillPoly(c, OUT, [x - 9, -52, x + 9, -50, x + 9, -80 + i * 2]); fillPoly(c, i % 2 ? h.b : h.h, [x - 5, -53, x + 6, -51, x + 7, -73 + i * 2]); }   // jöleli dikenler
      dot(c, OUT, -23, 13, 3.6); dot(c, '#fff', -23, 13, 2.2);                                                                                                                           // küpe
    },
  };
  HEADS.tayfo = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), k = tone(A.pal.cap), face = this.f || (this.f = facePath({ cx: 18, cw: 7, cy: 53, mx: 31, jx: -15 }));
      drawFaceBase(c, face, t, [-20, 3, 1.16]);
      drawFace(c, A, { iris: '#5a3a1c', brow: A.pal.hair, bth: 4, nose: 1.2, hook: 3, lid: .8, map: { fight: 'grit' } });
      c.strokeStyle = h.b; c.lineWidth = 1.5; for (let i = 0; i < 8; i++) line(c, 10 + i * 3, 23, 9 + i * 3.2, 27);                                                                     // bıyık denemesi
      hairFill(c, new Path2D('M-8,-30 L-12,-2 L-20,-2 L-23,-10 L-32,-8 L-34,14 C-44,0 -46,-20 -42,-34 Z'), h);
      const dome = new Path2D('M42,-28 C40,-64 14,-74 -10,-70 C-38,-66 -50,-44 -46,-20 C-20,-30 12,-34 42,-28 Z'), sip = new Path2D('M-40,-26 C-52,-30 -78,-26 -84,-14 C-70,-14 -52,-14 -43,-12 Z');   // şapka ters takılı
      for (const p of [sip, dome]) { c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(p); c.fillStyle = p === sip ? k.s : k.b; c.fill(p); }
      c.save(); c.clip(dome); c.fillStyle = k.s; c.beginPath(); c.moveTo(-60, -80); c.quadraticCurveTo(-18, -60, -16, -20); c.lineTo(-60, -10); c.fill(); c.strokeStyle = k.l; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -74); c.quadraticCurveTo(12, -54, 8, -28); c.stroke(); c.restore(); dot(c, OUT, -2, -72, 5); dot(c, k.h, -2, -72, 3);
      c.strokeStyle = OUT; c.lineWidth = 6; c.beginPath(); c.moveTo(42, -26); c.quadraticCurveTo(10, -36, -45, -17); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.stroke();
    },
  };
  HEADS.baron = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -23, cx: 18, cw: 17, cy: 52, mx: 38, bx: 37 }));
      drawFaceBase(c, face, t, [-22, 3, 1.05]);
      c.save(); c.clip(face); c.fillStyle = 'rgba(40,36,52,.24)'; c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(2, 28, 10, 20); c.lineTo(42, 20); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore();
      drawFace(c, A, { iris: '#8a6a2a', brow: A.pal.hair, bth: 8.4, nose: 1.24, hook: 2.6, lid: .7, bearded: 1, dy: 3, eN: [6.4, -4, 16, 10.4],
        beard: () => { const m = new Path2D('M21,17.6 C10,16 -1,21 -6,33 C2,31 11,31 20,28.6 C29,31 36,31 41,33 C39,21 32,16.4 21,17.6 Z'); c.fillStyle = h.b; c.strokeStyle = OUT; c.lineWidth = 2.6; c.stroke(m); c.fill(m); c.strokeStyle = h.h; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, 21); c.quadraticCurveTo(5, 21.6, 0, 29); c.stroke(); } });
      c.strokeStyle = t.l; c.lineWidth = 2.4; line(c, -3, 6, 4, 27); c.lineWidth = 1.6; line(c, -4, 13, 3, 11); line(c, -2, 20, 5, 18);                                                 // yara izi
      hairFill(c, new Path2D('M38,-30 C24,-44 2,-42 -12,-32 C-16,-24 -16,-12 -17,-2 L-25,-4 L-33,-8 L-34,16 L-46,26 C-56,8 -56,-26 -46,-44 C-34,-64 -4,-70 20,-64 C38,-60 44,-46 38,-30 Z'), h, [['M34,-42 C6,-56 -26,-42 -38,10', 1, 2.6], ['M28,-52 C0,-62 -34,-48 -44,8', 1, 2.2], ['M34,-36 C12,-46 -10,-40 -20,-20', 0, 2.4]]);
      c.strokeStyle = '#d8d4dc'; c.lineWidth = 5; c.beginPath(); c.moveTo(30, -46); c.bezierCurveTo(4, -56, -28, -42, -40, 2); c.stroke();                                                // beyaz tutam
    },
  };
  HEADS.gulnaz = {
    back(c, A) { const n = ch0(A, 'b', [[-24, 0], [-26, 18], [-28, 36], [-30, 54], [-32, 72], [-34, 88]]); hairTube(c, [[-8, -22], ...n], [20, 26, 27, 26, 23, 17, 5], tone(A.pal.hair), { dark: 1, wave: 5 }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -15, cx: 19, cw: 7, cy: 47, mx: 30.6, kx: 34, bx: 32.6, fx: 30, sx: -34 }));
      drawFaceBase(c, face, t, [-18, 3, .84]);
      c.fillStyle = 'rgba(230,90,90,.3)'; oval(c, 3, 14, 6.4, 4); c.fill();
      drawFace(c, A, { iris: '#4a7a3a', brow: mix(A.pal.hair, '#20100a', .3), bth: 3.4, nose: .78, lid: 1.06, by: -2.4, lip: .95, map: { fight: 'grit' }, eN: [6.4, -3, 17, 14], eF: [27, -3, 11.6, 13] });
      c.strokeStyle = '#1c0f16'; c.lineWidth = 2.4; if (A.blink >= 0) { line(c, -2.4, -4, -7, -8); line(c, -1, -7, -4.6, -11.6); }                                                         // kirpik
      hairFill(c, new Path2D('M20,-47 C8,-42 -4,-34 -9,-16 C-11,-4 -11,8 -10,18 L-32,24 C-46,8 -50,-18 -44,-38 C-36,-58 -12,-68 12,-65 C32,-64 44,-50 45,-28 C46,-16 45,-4 44,8 L36,6 C38,-12 36,-26 30,-36 C27,-42 24,-45 20,-47 Z'), h, [['M18,-52 C-4,-52 -22,-36 -25,-6 L-24,22', 0, 2.6], ['M16,-59 C-12,-60 -36,-40 -37,-4', 1, 2.6], ['M20,-54 C34,-48 40,-34 40,-10', 0, 2.2]]);
      const n = ch0(A, 'n', [[-18, 14], [-18, 31], [-19, 48], [-20, 64], [-22, 78]]); hairTube(c, [[-20, -6], ...n], [12, 14, 14, 12, 9, 2.6], h, { wave: 4, ph: 1 });
      dot(c, OUT, -19, 17, 4); dot(c, '#ffd23a', -19, 17, 2.7);
    },
  };
  HEADS.sarp = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ cx: 19, cw: 14, cy: 51, mx: 35, jx: -19 }));
      drawFaceBase(c, face, t, [-21, 3, 1]); c.save(); c.clip(face); c.fillStyle = alpha(A.pal.hair, .42); c.beginPath(); c.moveTo(-40, -14); c.lineTo(-14, -8); c.quadraticCurveTo(-10, 24, 8, 22); c.quadraticCurveTo(20, 16, 40, 24); c.lineTo(40, 60); c.lineTo(-40, 60); c.fill(); c.restore();
      drawFace(c, A, { iris: '#4a3018', brow: A.pal.hair, bth: 6.4, nose: 1.2, hook: 1, lid: .78 });
      hairFill(c, new Path2D('M36,-34 C26,-42 4,-42 -12,-34 C-18,-28 -20,-16 -21,-6 L-30,-8 L-34,4 C-43,-6 -45,-28 -39,-42 C-30,-56 -6,-62 16,-60 C34,-58 42,-46 36,-34 Z'), h, [['M30,-46 C6,-54 -20,-48 -34,-26', 1, 2]]);   // üç numara
      c.fillStyle = '#f0e0c8'; c.save(); c.translate(27, -20); c.rotate(.2); bx(c, -6, -2.4, 12, 4.8, '#f0e0c8', OUT, 1.4, 2); c.restore();                                                                                      // kaşta bant
    },
  };
  HEADS.sevko = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), k = tone(A.pal.cap), face = this.f || (this.f = facePath({ jx: -23, jy: 26, cx: 18, cw: 16, cy: 51, mx: 37, bx: 36 }));
      drawFaceBase(c, face, t, [-22, 3, 1.14]); c.save(); c.clip(face); c.fillStyle = 'rgba(70,64,62,.3)'; c.beginPath(); c.moveTo(-30, 10); c.quadraticCurveTo(0, 26, 10, 21); c.lineTo(42, 20); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore();
      drawFace(c, A, { iris: '#4a3a24', brow: A.pal.hair, bth: 7.6, nose: 1.36, hook: 3, lid: .74, bearded: 1, dy: 2,
        beard: () => { const m = new Path2D('M21,17 C11,16 1,20 -3,30 C4,31 12,31.6 21,30 C29,31.6 35,31 39,30 C37,20 31,16 21,17 Z'); c.fillStyle = h.b; c.strokeStyle = OUT; c.lineWidth = 2.4; c.stroke(m); c.fill(m); c.strokeStyle = h.h; c.lineWidth = 1.3; for (const x of [6, 14, 28]) line(c, x, 20, x - 2, 29); } });
      hairFill(c, new Path2D('M-10,-30 L-14,2 L-22,2 L-25,-8 L-33,-8 L-35,14 C-45,2 -47,-20 -43,-34 Z'), h);
      const kas = new Path2D('M-46,-22 C-54,-48 -30,-68 4,-67 C36,-66 50,-48 46,-32 C20,-38 -16,-34 -46,-22 Z'), sip = new Path2D('M10,-37 C28,-40 46,-38 56,-27 C44,-26 26,-28 10,-30 Z');   // kasket
      for (const p of [sip, kas]) { c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(p); c.fillStyle = p === sip ? k.s : k.b; c.fill(p); } c.save(); c.clip(kas); c.strokeStyle = k.s; c.lineWidth = 1.6; for (let i = -4; i < 6; i++) line(c, i * 11, -74, i * 11 - 6, -20); line(c, -50, -50, 50, -54); c.restore();
      dot(c, OUT, -20, 0, 0); c.save(); c.translate(-24, -4); c.rotate(-.5); bx(c, -3, -1.6, 17, 3.2, '#e8d8a0', OUT, 1.3); c.restore();                                                                                          // kulağında kalem
    },
  };
  HEADS.cemo = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ cx: 18, cw: 9, cy: 50, mx: 32 }));
      drawFaceBase(c, face, t, [-20, 3, 1.05]); drawFace(c, A, { iris: '#3a5a4a', brow: A.pal.hair, bth: 4.6, nose: 1.1, hook: 2.2, lid: .86, map: { fight: 'smirk' } });
      c.strokeStyle = h.b; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(8, 25); c.quadraticCurveTo(18, 20, 31, 25); c.stroke();
      c.strokeStyle = 'rgba(110,90,84,.8)'; c.lineWidth = 1.4; for (let i = 0; i < 6; i++) line(c, -34 + i * 3.4, -4 + i * .6, -33 + i * 3.4, 8);                                                                                 // yandaki asıl seyrek saç
      c.save(); c.translate(0, Math.sin((A.t || 0) * .12) * 1.2 - 5); c.rotate(-.07);                                                                                                                                                     // peruk: oturmuyor, hafifçe oynar
      hairFill(c, new Path2D('M44,-30 L39,-20 L33,-31 L27,-19 L20,-31 L13,-18 L6,-29 L-2,-15 L-9,-25 L-16,-6 L-22,-16 L-30,2 L-36,-9 L-45,4 C-52,-16 -52,-42 -38,-56 C-24,-70 2,-73 22,-67 C42,-61 52,-46 44,-30 Z'), h, [['M8,-68 C-16,-62 -34,-44 -40,-6', 1, 3], ['M10,-66 C-6,-56 -16,-40 -18,-16', 1, 2.4], ['M12,-67 C24,-60 34,-48 36,-30', 1, 2.6], ['M10,-66 C10,-54 6,-42 4,-30', 0, 2.6]]); c.restore();
      for (const x of [6.4, 28]) { circ(c, x, 0, x > 9 ? 8.6 : 10.4); c.strokeStyle = OUT; c.lineWidth = 3; c.stroke(); } line(c, 16.6, -1, 19.6, -1); line(c, -4, -1, -22, 0);
    },
  };

  /* ================= SAYILAR ================= */
  Object.assign(STATS, {
    berko: { wf: 4.5, wb: 3.6, jx: 6.6, def: 1.04, bob: [.12, .9], bars: [7, 7] }, tayfo: { wf: 5.1, wb: 4.2, jx: 7.4, def: .92, bob: [.17, 1.1], bars: [9, 5] },
    sarp: { wf: 4.6, wb: 3.7, jx: 6.8, def: 1.02, bob: [.15, 1], bars: [7, 7] }, sevko: { wf: 3.8, wb: 3, jx: 5.6, def: 1.06, bob: [.09, .9], bars: [4, 8] }, cemo: { wf: 4.6, wb: 4, jx: 6.8, def: 1, bob: [.11, .7], bars: [7, 6] },
    baron: { wf: 3.7, wb: 2.8, jx: 5.4, def: 1.2, bob: [.08, .8], bars: [4, 9] }, gulnaz: { wf: 4, wb: 3, jx: 6, def: 1, bob: [.09, .5], bars: [5, 5] },
  });
  Object.assign(ACC, { berko: '#5a606e', tayfo: '#2f6cf0', baron: '#c9a24a', sarp: '#e0701e', sevko: '#4a9ac8', cemo: '#3aa89a', gulnaz: '#f0a81e' });
  Object.assign(ACC2, { berko: '#14151c', tayfo: '#3a0a18', baron: '#2a1a14', sarp: '#3a1c10', sevko: '#4a3420', cemo: '#1c3440', gulnaz: '#7a2a3a' });
  Object.assign(AIP, { sarp: { rush: ['sp2', 110, 280], sup: [60, 260] }, sevko: { near: ['sp2', 90, 220], sup: [140, 900] }, cemo: { near: ['sp2', 80, 190], sup: [150, 900], keep: 1 }, berko: { rush: ['sp2', 120, 300], near: ['sp1', 100, 230], sup: [60, 260] }, tayfo: { rush: ['sp2', 140, 340], sup: [60, 260] }, baron: { near: ['sp2', 100, 260], sup: [140, 900], keep: 1 } });

  /* ================= EŞYALAR ================= */
  // tesbih: elden sarkan boncuk dizisi (birim ölçeği)
  const tesbih = (boy, ac) => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0] + 4, h[1]); c.rotate(ac); for (const [r, col] of [[2.1, OUT], [1.4, '#d8802a']]) for (let i = 0; i < boy; i++) dot(c, col, i * 3 + 2, Math.sin(i * .9 + A.t * .4) * 1.2, i === boy - 1 ? r + .8 : r); c.restore(); };
  const bariyer = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); bx(c, -8, -2.2, 72, 4.4, '#f4f4f4', OUT, 1.6, 1); c.fillStyle = '#d8202c'; for (let i = 0; i < 6; i++) fillPoly(c, '#d8202c', [-4 + i * 11.4, -1.6, 1 + i * 11.4, -1.6, 4 + i * 11.4, 1.6, -1 + i * 11.4, 1.6]); c.restore(); };
  // mavi-beyaz minibüs, yandan; (0, 0) = tekerlerin ortası, yer. Sağa bakar. Yenidoğan haritası da bunu çizer.
  // yon: yazılar ters dönmesin diye çağıranın uyguladığı ayna
  window.minibusCiz = (c, tek, yon = 1) => {
    c.lineJoin = 'round'; const g = new Path2D('M-190,-34 L-194,-196 C-194,-212 -184,-220 -170,-220 L96,-220 C130,-220 146,-206 158,-176 L172,-128 L192,-112 C198,-108 200,-100 200,-90 L200,-34 Z'); c.strokeStyle = OUT; c.lineWidth = 10; c.stroke(g); c.fillStyle = '#f2f4f8'; c.fill(g); c.save(); c.clip(g); c.fillStyle = '#2f8ac8'; c.fillRect(-200, -118, 420, 34); c.fillStyle = '#1c4a78'; c.fillRect(-200, -52, 420, 24); c.restore();
    for (let i = 0; i < 4; i++) bx(c, -178 + i * 62, -196, 54, 60, '#5a86a8', OUT, 4, 6); fillPoly(c, '#7ab0d0', [76, -196, 122, -196, 146, -136, 76, -136]); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 5; i++) fillPoly(c, 'rgba(255,255,255,.3)', [-168 + i * 62, -138, -156 + i * 62, -138, -138 + i * 62, -194, -150 + i * 62, -194]);
    c.strokeStyle = 'rgba(20,20,40,.7)'; c.lineWidth = 3; c.strokeRect(12, -200, 58, 160); bx(c, 186, -100, 14, 22, '#fff6c0', OUT, 4, 3); bx(c, -196, -112, 10, 26, '#e01c2c', OUT, 3); c.save(); c.translate(-90, -100); c.scale(yon, 1); txt(c, 'YENİDOĞAN', 0, 0, 25, { fill: '#fff', max: 170 }); c.restore();
    for (const x of [-120, 122]) { dot(c, OUT, x, -32, 37); dot(c, '#2c2a32', x, -32, 31); c.save(); c.translate(x, -32); c.rotate(tek); dot(c, '#b8bcc8', 0, 0, 16); c.fillStyle = '#4a4a56'; for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); c.fillRect(-2.6, 5, 5.2, 7); } c.restore(); }
  };
  const kilit = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); bx(c, -8, -1.9, 50, 3.8, '#d8202c', OUT, 1.6, 1); bx(c, 14, -3, 12, 6, '#c8ccd8', OUT, 1.5, 1.4); c.strokeStyle = OUT; c.lineWidth = 4.4; c.beginPath(); c.arc(43, 0, 4.4, 1.2, 5); c.stroke(); c.strokeStyle = '#d8202c'; c.lineWidth = 2.2; c.stroke(); c.restore(); };   // direksiyon kilidi
  const dosya = (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0] + 5, h[1]); c.rotate(.25); bx(c, -6, -13, 15, 20, '#8a5a34', OUT, 1.5, 1); bx(c, -4.4, -10.6, 11.8, 16, '#fff', null); c.fillStyle = '#8a94a8'; for (let i = 0; i < 5; i++) c.fillRect(-3, -8 + i * 2.8, 9, .8); bx(c, -1.6, -14.4, 6, 3, '#c8ccd8', OUT, 1); c.restore(); };
  function duba(c, s) { c.save(); c.scale(s, s); c.lineJoin = 'round'; bx(c, -24, 20, 48, 9, '#d85a14', OUT, 4, 3); fillPoly(c, '#ff7a1e', [-17, 20, 17, 20, 5, -30, -5, -30]); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); fillPoly(c, '#fff', [-13.4, 5, 13.4, 5, 10.6, -7, -10.6, -7]); fillPoly(c, '#fff', [-8.4, -16, 8.4, -16, 6.4, -24, -6.4, -24]); c.restore(); }
  Object.assign(PROJ, {
    cekirdek: { def: { dmg: 26, vx: 12, w: 30, h: 22, kb: 4, st: 16, bs: 11, mg: 5 }, tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .1; if (p.y > FLOOR) p.kill(); }, end(p) { FX.sweat(p.x, p.y, -p.dir, 2); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .5); oval(c, 0, 0, 15, 8); c.fillStyle = '#2a2024'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2; line(c, -10, 0, 10, 0); line(c, -7, -4, 7, -4); line(c, -7, 4, 7, 4); } },
    duba: { def: { dmg: 106, vx: 7.6, w: 74, h: 74, kb: 10, st: 22, kd: 1, life: 200 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.abs(Math.sin(p.t * .11)) * -46 + 40; }, end(p, q) { if (!q) FX.junk(p.x, p.y, 10, ['#ff7a1e', '#ffffff', '#d85a14']); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .26 * p.dir); duba(c, 1.35); } },
    shaker: { def: { dmg: 88, vx: 11, w: 40, h: 46, kb: 8, st: 21 }, init(p) { p.vy = -3.6; }, tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .2; if (p.y > FLOOR - 6) p.kill(); }, end(p) { FX.dust(p.x, p.y, 9, 0, '#f4ecd8'); Audio2.sfx('pop'); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .3 * p.dir); bx(c, -13, -18, 26, 42, 'rgba(230,236,244,.92)', OUT, 4, 5); c.fillStyle = '#d8b88a'; c.fillRect(-10, 0, 20, 20); bx(c, -15, -28, 30, 12, '#e0501e', OUT, 4, 3); } },
    bozuk: { def: { dmg: 27, vx: 12, w: 28, h: 26, kb: 4, st: 16, bs: 11, mg: 5 }, tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .1; if (p.y > FLOOR) p.kill(); }, end() { Audio2.sfx('coin'); }, draw(c, p) { c.translate(p.x, p.y); const w = Math.abs(Math.cos(p.t * .4)) * 12 + 3; oval(c, 0, 0, w, 14); c.fillStyle = '#e8c84a'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); oval(c, 0, 0, w * .55, 7); c.fillStyle = '#d8dce4'; c.fill(); } },
    losyon: { def: { dmg: 90, vx: 7.4, w: 70, h: 80, kb: 8, st: 22, life: 78 }, tick(p) { p.x += p.vx * p.dir; p.w = Math.min(120, 60 + p.t); p.h = Math.min(130, 70 + p.t); }, end(p) { FX.dust(p.x, p.y, 8, 0, '#bff0e4'); }, draw(c, p) { c.translate(p.x, p.y); const R = seeded(9); for (let i = 0; i < 12; i++) { const a = R() * TAU + p.t * .06; c.globalAlpha = .5; dot(c, i % 3 ? '#a8ece0' : '#ffffff', Math.cos(a) * p.w * .36, Math.sin(a) * p.h * .36, 14 + R() * 12); } } },
    igne: { def: { dmg: 36, vx: 14, w: 54, h: 26, kb: 4, st: 20, su: 1, mg: 0 }, tick(p) { p.x += p.vx * p.dir; }, draw(c, p) { c.translate(p.x, p.y); c.scale(p.dir, 1); c.strokeStyle = OUT; c.lineWidth = 6; line(c, 10, 0, 40, 0); c.strokeStyle = '#d8dce8'; c.lineWidth = 2.6; line(c, 10, 0, 40, 0); bx(c, -26, -8, 38, 16, 'rgba(180,240,228,.95)', OUT, 3.6, 3); bx(c, -40, -2, 14, 4, '#f4f4f6', OUT, 3); bx(c, -44, -9, 5, 18, '#f4f4f6', OUT, 3); } },
    minibus: {                                        // süper: Yenidoğan minibüsü durakta durmaz
      def: { dmg: 50, vx: 13, w: 340, h: 230, hits: 6, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 110; },
      tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 3 === 0) FX.dust(p.x - p.dir * 180, FLOOR + 4, 2, -p.dir); if (p.t % 34 === 1) Audio2.sfx('horn'); },
      draw(c, p) { c.translate(p.x, FLOOR + 20 + Math.sin(p.t * .9) * 2); c.scale(p.dir, 1); minibusCiz(c, p.t * .3, p.dir); },
    },
    cekici: {                                         // süper: çekici kamyon baştan sona geçer
      def: { dmg: 52, vx: 12.5, w: 330, h: 230, hits: 6, gap: 6, kb: 7, st: 24, life: 260, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 110; },
      tick(p) { p.x += p.vx * (p.cool > 0 ? .4 : 1) * p.dir; if (p.hits === 1) p.kd = 1; if (p.t % 3 === 0) FX.dust(p.x - p.dir * 190, FLOOR + 4, 2, -p.dir); if (p.t % 34 === 1) Audio2.sfx('horn'); },
      draw(c, p) {
        c.translate(p.x, FLOOR + 20 + Math.sin(p.t * .9) * 2); c.scale(p.dir, 1); bx(c, -230, -86, 300, 36, '#3a3a46', OUT, 5, 4); bx(c, 40, -196, 150, 150, '#ffc21e', OUT, 6, 14); bx(c, 92, -180, 84, 62, '#8ac8f0', OUT, 5, 8); fillPoly(c, 'rgba(255,255,255,.5)', [104, -124, 122, -124, 150, -174, 132, -174]);
        c.strokeStyle = OUT; c.lineWidth = 20; line(c, -40, -86, -190, -206); c.strokeStyle = '#d8202c'; c.lineWidth = 11; line(c, -40, -86, -190, -206); c.strokeStyle = '#9aa0ae'; c.lineWidth = 4; line(c, -190, -206, -190, -140); c.beginPath(); c.arc(-184, -132, 9, -1, 3.2); c.stroke(); c.save(); c.translate(-90, -68); c.scale(p.dir, 1); txt(c, 'BARON', 0, 0, 26, { fill: '#ffc21e', it: 1 }); c.restore(); bx(c, 96, -212, 40, 16, p.t % 10 < 5 ? '#ff8a1e' : '#ffe08a', OUT, 4, 5); bx(c, 184, -70, 14, 22, '#fff6c0', OUT, 4, 3);
        for (const x of [-160, -96, 120]) { dot(c, OUT, x, -34, 38); dot(c, '#2c2a32', x, -34, 32); c.save(); c.translate(x, -34); c.rotate(p.t * .3); dot(c, '#b8bcc8', 0, 0, 16); c.fillStyle = '#4a4a56'; for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); c.fillRect(-2.6, 5, 5.2, 7); } c.restore(); }
      },
    },
  });

  /* ================= ÖZEL GÜÇLER ================= */
  // hızlı seri vuruş: her n karede yeni kimlikli bir darbe (sonuncusu yere serer)
  const seri = (f, t, t0, n, k, o) => { const i = Math.floor((t - t0) / n), s = (t - t0) % n; if (t >= t0 && i < k && s >= 1 && s < 4) f.strike({ x0: -6, x1: 124, y0: 40, y1: f.H, dmg: 34, st: 26, bs: 14, kb: 1.6, id: 20 + i, su: 1, mg: 0, ...(i === k - 1 ? { dmg: 92, kd: 1, vx: 11, vy: 10, kb: 12 } : {}), ...o }); return [i, s]; };
  Object.assign(MOVES, {
    berko: {
      sp1: { name: 'TESBİH KIRBACI', desc: 'Tesbihi sallar, ucu yakar.', dur: 44, step(f, t) {
        if (t < 12) { f.use('hpW', .4); f.over = tesbih(9, 2.2); } if (t === 12) { f.voice('ha'); Audio2.sfx('whooshH'); FX.add({ k: 'slash', x: f.x + f.dir * 10, y: f.y - f.H * .62, dir: f.dir, from: -1.6, to: .6, r: 190, in: .7, col: '#ffb45a', life: 14 }); }
        if (t >= 12 && t < 28) { f.use('hpH', .7); f.over = tesbih(17, t < 19 ? 0 : .5); if (t < 19) f.strike({ x0: 0, x1: 214, y0: f.H * .3, y1: f.H * .95, dmg: 98, st: 22, bs: 16, kb: 10, id: 1, slap: 1 }); } if (t >= 28) f.over = tesbih(9, 1.5); } },
      sp2: { name: 'OMUZ ATMA', desc: 'Pardon demeden omuz atar.', dur: 52, step(f, t, W) {
        if (t < 11) f.use('squat', .4); if (t === 11) { f.voice('shout'); Audio2.sfx('whooshH'); } if (t >= 11 && t < 30) { if (!f.conn) f.vx = f.dir * 12; else f.vx = 0; f.use({ py: 40, lean: 34, tw: .8, nhx: 12, nhy: 12, fhx: 4, fhy: 18, nfx: -21, nfy: 3, nfa: 30, ffx: 18, ex: 'grit' }, .6); f.strike({ x0: 0, x1: 88, y0: 30, y1: f.H * .9, dmg: 112, st: 23, bs: 17, kb: 11, id: 1, kd: 1, vx: 9, vy: 8 }); if (t % 3 === 0 && !W.headless) ghostOf(f, '#c8ccd8'); } if (t === 30) f.vx = 0; } },
      su: { name: 'MAHALLE DAYAĞI', desc: 'Bütün mahalle adına döver.', dur: 122, step(f, t) {
        if (t < 14) { f.use('palmsW', .35); f.inv = 2; } if (t === 14) { f.vx = 15 * f.dir; f.voice('shout'); } if (t === 26 || (f.conn && t < 26)) f.vx = 0;
        if (t >= 16 && t < 100) { const [i, s] = seri(f, t, 16, 9, 9); if (s === 1) Audio2.sfx('whoosh'); f.use(i > 7 ? 'hkH' : i % 3 === 0 ? 'lpH' : i % 3 === 1 ? 'hpH' : 'lkH', .7); if (t > 26) f.vx = f.dir * 1.8; } if (t === 100) f.vx = 0; } },
    },
    tayfo: {
      sp1: { name: 'ÇEKİRDEK YAĞMURU', desc: 'Kabuğuyla beraber tükürür.', dur: 46, proj: 1, step(f, t, W) {
        if (t < 10) f.use({ py: 43, lean: -10, head: -14, nhx: 12, nhy: -6, fhx: 20, fhy: 12, ex: 'grit' }, .4); if (t >= 10 && t < 34) f.use({ py: 43, lean: 16, head: 8, nhx: 2, nhy: 20, fhx: 22, fhy: 16, ex: 'shout' }, .5);
        for (let i = 0; i < 4; i++) if (t === 11 + i * 6) { W.fire(f, 'cekirdek', { x: f.x + f.dir * 50, y: f.y - f.H * .84, vy: [-.6, .5, -1.4, .2][i], vx: 11 + i * .6 }); Audio2.sfx('pop'); } } },
      sp2: { name: 'APAÇİ TEKMESİ', desc: 'Saçı bozulmadan uçar.', dur: 140, step(f, t, W) {
        if (t < 9) f.use('squat', .45); if (t === 9) { f.vy = 9; f.vx = 9.6 * f.dir; f.h = 1; f.grav = .6; f.voice('ha'); Audio2.sfx('whooshH'); }
        if (t > 9 && f.h > 0) { f.use('jhkH', .6); if (!f.conn) f.strike({ x0: 0, x1: 128, y0: 50, y1: 200, dmg: 104, st: 22, bs: 16, kb: 10, id: 1, kd: 1, vx: 8, vy: 8 }); else f.vx *= .9; if (t % 3 === 0 && !W.headless) ghostOf(f, '#6a9aff'); } if (t > 11 && f.h <= 0) { if (!f.lt) { f.lt = t; f.vx = 0; } f.use('land', .5); if (t - f.lt > 15) f.endMove(); } } },
      su: { name: 'KOP KOP DANSI', desc: 'Müziği kısın denildi, kısmadı.', dur: 126, step(f, t) {
        if (t < 14) { f.use('jup', .3); f.inv = 2; } if (t === 14) { f.voice('laughBig'); f.vx = 12 * f.dir; } if (t === 28 || (f.conn && t < 28)) f.vx = 0;
        if (t >= 16 && t < 106) { const [i, s] = seri(f, t, 16, 9, 10, { dmg: 30 }); if (s === 1) Audio2.sfx(i % 2 ? 'whoosh' : 'slap'); const k = Math.sin(t * .8) * 9; f.use(i % 2 ? { py: 40, lean: k, nhx: 34, nhy: -8 + k, fhx: 20, fhy: -26, nt: 'open', ft: 'horns', ex: 'laugh', nfx: -18, ffx: 20 } : { py: 46, lean: -k, nhx: -8, nhy: -26, fhx: 42, fhy: 4 + k, nt: 'horns', ft: 'open', ex: 'laugh', nfx: -8, nfy: 10, nfa: 20, ffx: 14 }, .5); if (i > 8) f.use('hkH', .7); if (t > 28) f.vx = f.dir * 1.8; } if (t === 106) f.vx = 0; } },
    },
    sarp: {
      sp1: { name: 'SHAKER', desc: 'Protein tozu gözüne kaçar.', dur: 48, proj: 1, step(f, t, W) { if (t < 13) f.use('hpW', .4); if (t === 13) { W.fire(f, 'shaker', { x: f.x + f.dir * 76, y: f.y - f.H * .7 }); f.voice('ha'); Audio2.sfx('whooshH'); } if (t >= 13 && t < 32) f.use('hpH', .6); } },
      sp2: { name: 'DİZ', desc: 'Salona yeni başlayana gösterdiği ilk hareket.', dur: 50, step(f, t, W) {
        if (t < 10) f.use('squat', .45); if (t === 10) { f.voice('ha'); Audio2.sfx('whooshH'); } if (t >= 10 && t < 26) { f.vx = f.conn ? 0 : f.dir * 12.5; f.use({ py: 48, lean: -10, nhx: 14, nhy: 0, fhx: 20, fhy: -4, nfx: 26, nfy: 30, nfa: 40, legFront: 1, ffx: -4, ex: 'grit' }, .6); f.strike({ x0: 0, x1: 92, y0: 40, y1: f.H * .9, dmg: 108, st: 23, bs: 17, kb: 10, id: 1, kd: 1, vx: 7, vy: 10 }); if (t % 3 === 0 && !W.headless) ghostOf(f, '#ff9a5a'); } if (t === 26) f.vx = 0; } },
      su: { name: 'SPARRING', desc: 'Üç dakika, molasız.', dur: 122, step(f, t) {
        if (t < 14) { f.use('block', .35); f.inv = 2; } if (t === 14) { f.vx = 15 * f.dir; f.voice('shout'); } if (t === 26 || (f.conn && t < 26)) f.vx = 0;
        if (t >= 16 && t < 100) { const [i, s] = seri(f, t, 16, 9, 9); if (s === 1) Audio2.sfx('whoosh'); f.use(i > 7 ? 'hkH' : ['lpH', 'hpH', 'lkH', 'hpH'][i % 4], .7); if (t > 26) f.vx = f.dir * 1.8; } if (t === 100) f.vx = 0; } },
    },
    sevko: {
      sp1: { name: 'PARA ÜSTÜ', desc: 'Bozuk verene bozuk verir.', dur: 46, proj: 1, step(f, t, W) { if (t < 10) f.use('hpW', .4); if (t >= 10 && t < 34) f.use('hpH', .5); for (let i = 0; i < 4; i++) if (t === 11 + i * 6) { W.fire(f, 'bozuk', { x: f.x + f.dir * 70, y: f.y - f.H * .7, vy: [-.8, .4, -1.5, .1][i], vx: 11 + i * .6 }); Audio2.sfx('coin'); } } },
      sp2: { name: 'DİREKSİYON KİLİDİ', desc: 'Araba için almıştı.', dur: 54, step(f, t) {
        if (t < 15) { f.use({ py: 45, lean: -10, tw: -.4, nhx: -6, nhy: -24, fhx: 18, fhy: 10, ex: 'grit', nt: 'grab' }, .38); f.over = kilit(-1.7); } if (t === 15) { f.voice('shout'); Audio2.sfx('whooshH'); }
        if (t >= 15 && t < 36) { f.use({ py: 41, lean: 22, tw: .8, px: 5, nhx: 32, nhy: 8, fhx: 6, fhy: 16, ex: 'shout', nt: 'grab', nfx: -20, ffx: 19 }, .6); f.over = kilit(lerp(-1.4, .2, Math.min(1, (t - 15) / 6))); if (t < 24) f.strike({ x0: 0, x1: 184, y0: 10, y1: f.H * 1.02, dmg: 108, st: 23, bs: 18, kb: 11, id: 1, kd: 1, vx: 8, vy: 9 }); if (t === 21) Audio2.sfx('clank'); } if (t >= 36) f.over = kilit(.5); } },
      su: { name: 'SON DURAK', desc: 'Müsait bir yer yok.', dur: 74, step(f, t, W) {
        if (t < 24) { f.use({ py: 48, lean: -6, head: -10, nhx: 4, nhy: 16, fhx: 24, fhy: -26, ft: 'open', ex: 'shout' }, .3); f.inv = 2; } if (t === 24) { W.fire(f, 'minibus', { x: f.x - f.dir * 520 }); f.voice('shout'); W.shake(8, 40); } if (t >= 24) f.use({ py: 47, lean: 6, nhx: 0, nhy: 18, fhx: 42, fhy: -2, ft: 'point', ex: 'shout' }, .3); } },
    },
    cemo: {
      sp1: { name: 'LOSYON', desc: 'İçindekiler etikette yazmıyor.', dur: 48, proj: 1, step(f, t, W) { if (t < 13) f.use({ py: 46, lean: -6, nhx: 8, nhy: 14, fhx: 16, fhy: -4, ft: 'grab', ex: 'smirk' }, .4); if (t === 13) { W.fire(f, 'losyon', { x: f.x + f.dir * 90, y: f.y - f.H * .66 }); Audio2.sfx('air'); } if (t >= 13 && t < 32) f.use({ py: 45, lean: 10, nhx: 6, nhy: 16, fhx: 42, fhy: -4, ft: 'grab', ex: 'laugh' }, .6); } },
      sp2: { name: 'DOSYA', desc: 'Sözleşmeyi kafana imzalatır.', dur: 46, step(f, t) { f.over = dosya; if (t < 12) f.use({ ...P.hpW, nt: 'grab' }, .4); if (t === 12) { f.voice('ha'); Audio2.sfx('whooshH'); f.vx = f.dir * 7; } if (t === 20) f.vx = 0; if (t >= 12 && t < 28) { f.use({ ...P.hpH, nt: 'grab' }, .7); if (t < 20) f.strike({ x0: 0, x1: 150, y0: f.H * .3, y1: f.H, dmg: 100, st: 22, bs: 16, kb: 10, id: 1, slap: 1 }); } } },
      su: { name: 'GREFT YAĞMURU', desc: 'Dört bin greft, tek seans.', dur: 112, step(f, t, W) {
        f.use({ py: 46, lean: 8, nhx: t % 14 < 7 ? 36 : 6, nhy: 2, fhx: t % 14 < 7 ? 10 : 42, fhy: -2, nt: 'grab', ft: 'grab', ex: 'laugh' }, .5); if (t < 14) f.inv = 2; if (t === 8) f.voice('laughBig');
        if (t >= 14 && t < 88 && t % 8 === 6) { const i = Math.floor((t - 14) / 8); W.fire(f, 'igne', { x: f.x + f.dir * 90, y: f.y - f.H * [.72, .5, .62][i % 3] }); Audio2.sfx('pop'); } if (t === 92) { W.fire(f, 'igne', { x: f.x + f.dir * 90, y: f.y - f.H * .56, dmg: 90, kd: 1, w: 90, h: 60, kb: 11 }); W.shake(8); } } },
    },
    baron: {
      sp1: { name: 'DUBA FIRLATMA', desc: 'Park yerini ayırır, sonra fırlatır.', dur: 52, proj: 1, step(f, t, W) {
        if (t < 18) { f.use('hpW', .35); f.over = (c, A) => { c.save(); c.translate(A.J.nh[0], A.J.nh[1] - 6); duba(c, .62); c.restore(); }; } if (t === 18) { f.over = null; W.fire(f, 'duba', { x: f.x + f.dir * 90, y: f.y - f.H * .5 }); f.voice('shout'); Audio2.sfx('whooshH'); } if (t >= 18 && t < 38) f.use('hpH', .6); } },
      sp2: { name: 'BARİYER', desc: 'Bariyer iner, ücret alınır.', dur: 62, step(f, t) {
        if (t < 19) { f.use({ py: 45, lean: -10, tw: -.4, nhx: -6, nhy: -26, fhx: 18, fhy: 10, ex: 'grit', nt: 'grab' }, .35); f.over = bariyer(-1.7); if (t === 3) Audio2.sfx('charge'); } if (t === 19) { f.voice('roar'); Audio2.sfx('whooshH'); }
        if (t >= 19 && t < 44) { f.use({ py: 40, lean: 24, tw: .8, px: 5, nhx: 32, nhy: 8, fhx: 6, fhy: 16, ex: 'shout', nt: 'grab', nfx: -20, ffx: 19 }, .6); f.over = bariyer(lerp(-1.4, .12, Math.min(1, (t - 19) / 6))); if (t < 28) f.strike({ x0: 0, x1: 236, y0: 10, y1: f.H * 1.02, dmg: 128, st: 24, bs: 19, kb: 12, id: 1, kd: 1, vx: 9, vy: 10 }); if (t === 25) { f.W.shake(9, 14); Audio2.sfx('clank'); } } if (t >= 44) f.over = bariyer(.5); } },
      su: { name: 'ÇEKİCİ GELDİ', desc: 'Aracınız çekilmiştir.', dur: 74, step(f, t, W) {
        if (t < 24) { f.use({ py: 48, lean: -8, head: -12, nhx: 4, nhy: -14, fhx: 24, fhy: -26, ft: 'point', ex: 'laugh' }, .3); f.inv = 2; } if (t === 24) { W.fire(f, 'cekici', { x: f.x - f.dir * 520 }); f.voice('laughBig'); W.shake(8, 40); } if (t >= 24) f.use({ py: 47, lean: -6, nhx: 0, nhy: 18, fhx: 42, fhy: -2, ft: 'point', ex: 'laugh' }, .3); } },
    },
  });
  Object.assign(WIN, {
    berko(f, t) { f.use({ py: 48, lean: -8, head: -10, nhx: 2, nhy: 20, fhx: 26, fhy: Math.floor(t / 14) % 2 ? -6 : 2, ft: 'open', ex: 'smirk' }, .25); f.over = tesbih(10, 1.5); if (t === 6) f.voice('laugh'); },
    tayfo(f, t) { const i = Math.floor(t / 10) % 2; f.use({ py: 46 - i * 2, lean: i ? 6 : -4, nhx: i ? -10 : 10, nhy: -20, fhx: i ? 18 : 32, fhy: i ? -24 : -6, nt: 'horns', ft: 'horns', ex: 'laugh', nfx: i ? -12 : -4, ffx: i ? 16 : 8 }, .45); if (t === 6) f.voice('laughBig'); },
    sarp(f, t) { const i = Math.floor(t / 12) % 2; f.use({ py: 46 - i, lean: 6, nhx: i ? 30 : 8, nhy: 4, fhx: i ? 12 : 36, fhy: 0, ex: 'smirk' }, .4); },
    sevko(f, t) { f.use({ py: 48.4, lean: -3, nhx: 6, nhy: 18, fhx: 26, fhy: Math.floor(t / 16) % 2 ? -4 : 6, ft: 'open', ex: t % 100 < 50 ? 'shout' : 'smirk' }, .25); },
    cemo(f, t) { f.use(t % 110 < 60 ? { py: 48.6, lean: -3, nhx: 10, nhy: 12, fhx: 8, fhy: -30, ft: 'open', nt: 'grab', ex: 'smirk' } : { py: 48.6, lean: 2, nhx: 12, nhy: 10, fhx: 20, fhy: 12, nt: 'grab', ft: 'point', ex: 'laugh' }, .22); f.over = dosya; if (t === 6) f.voice('laugh'); },
    baron(f, t) { f.use(t % 120 < 70 ? { py: 48.6, lean: -4, nhx: 4, nhy: 14, fhx: 12, fhy: 12, armFront: 1, ex: 'smirk' } : { py: 48, lean: -8, head: -10, nhx: 2, nhy: 20, fhx: 34, fhy: 0, ft: 'point', ex: 'laugh' }, .2); if (t === 74) f.voice('laughBig'); },
  });
}
