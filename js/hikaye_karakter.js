'use strict';
/* GANİLER — hikâye modunun ek karakterleri: BERKO, TAYFO, BARON (dövüşür), ECE, DAYI (yalnızca ara sahne).
   CHARS dizisine değil yalnızca CH'ye eklenirler: seçim ekranı, turnuva ve hareket listesi hâlâ 7 Gani.
   Birini seçilebilir yapmak için CHARS'a taşımak yetmez; Select ve Moves ızgaraları 7 kişiye göre.
   Dövüşen bir karaktere gerekenler: CH, STATS, MOVES, WIN, AIP, HEADS, ACC/ACC2 ve audio.js içindeki VC sesi. */
{
  const add = o => { CH[o.id] = o; };

  /* ---------- eşofman: uzun kol, şeritler, dik yaka ----------
     outfit.sleeve = 1 üst kolu kaplar; ön kolun kumaşını wrist çizer (el önceden çizilmiş olur, bilekte kesilir). */
  function onKol(c, ch, pal, far, B, seritler) {
    const P = ch.parts.fa, t = tone(pal.shirt, far), L = B.armL; c.save(); c.beginPath(); c.rect(-9, -12, L * .97 + 9, 24); c.clip(); c.scale(1, 1.16);
    c.strokeStyle = OUT; c.lineWidth = OW * 2; c.stroke(P.path); c.fillStyle = t.b; c.fill(P.path); c.save(); c.clip(P.path); c.fillStyle = t.s; c.fillRect(-9, 1.4, L + 18, 9);
    c.fillStyle = tone(pal.trim, far).b; for (const y of seritler) c.fillRect(-9, y, L + 18, .85); c.fillRect(L * .86, -9, 3, 18); c.restore();
    c.strokeStyle = OUT; c.lineWidth = .8; line(c, L * .97 - .3, -B.rWri * 1.2, L * .97 - .3, B.rWri * 1.2); c.restore();
  }
  const UC = [-1.9, -.3, 1.3];                        // üç şerit
  const esofman = (seritler, ek) => ({
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, seritler); },
    sleeveArt(c, L, t, pal, far) { c.fillStyle = tone(pal.trim, far).b; for (const y of seritler) c.fillRect(-9, y - .4, L + 20, .9); },
    legArt(c, part, L, t, pal, far) { c.fillStyle = tone(pal.stripe || pal.trim, far).b; for (const y of seritler) c.fillRect(-9, y, L + 20, .85); },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b); folds(c, T, t, .8);
      c.strokeStyle = p.trim; c.lineWidth = 1.1; tLine(c, T, [[-.98, .8], [-.6, .86], [-.4, 1.02]]); tLine(c, T, [[.98, .8], [.72, .86], [.56, 1.02]]);   // omuz biyesi
      c.strokeStyle = OUT; c.lineWidth = 1.7; tLine(c, T, [[u, 1.05], [u + .02, .5], [u, -.3]]); c.strokeStyle = p.zip || p.trim; c.lineWidth = .8; tLine(c, T, [[u, 1.05], [u + .02, .5], [u, -.3]]);
      if (ek) ek(c, A, T, u); c.strokeStyle = t.s; c.lineWidth = 2.4; tLine(c, T, [[-1.1, -.14], [0, -.18], [1.1, -.14]]);
    },
    collar(c, A, T) { crew(c, A, T, A.pal.shirt, .93); c.strokeStyle = A.pal.trim; c.lineWidth = .6; const u = chestU(A.p) * .9; tLine(c, T, [[-.6, .995], [u - .3, .955], [u, .935], [u + .24, .965], [.5, 1]]); },
  });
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
  /* ================= ECE: Sezer'in sevgilisi ================= */
  add({
    id: 'ece', name: 'ECE', full: 'ECE', nick: 'SEZER’İN SEVGİLİSİ', cm: 169, kg: 57, build: '', about: '',
    body: BODY({ torso: 28.4, sh: 9.6, chest: 9.2, waist: 6.6, hip: 8.8, delt: 3.6, rArm: 2.9, rElb: 2.4, rFore: 2.7, rWri: 1.9, rThi: 6.4, rKnee: 4.1, rCalf: 4.2, rAnk: 2.4, neck: 3, fist: .84, head: 1.02 }),
    outfit: { sleeve: 1, slvW: 1.35, legW: 1.04, cuff: 1.25, shoe: 'sneaker', hem: -.14 },
    pals: [{ skin: '#f0c2a0', hair: '#6a3420', shirt: '#e8a81e', trim: '#fff2cc', pants: '#3a4a7a', shoe: ['#f4f4f6', '#e0607a'] }],
    chains: [{ id: 'b', at: [-24, 0], n: 5, seg: 18, dx: -2.4 }, { id: 'n', at: [-18, 14], n: 4, seg: 17, dx: -.8 }],
    idle: { ...P.stand }, wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    torsoArt(c, A, T) { const t = tone(A.pal.shirt); flood(c, t.b); folds(c, T, t, .6); c.strokeStyle = t.s; c.lineWidth = 2; tLine(c, T, [[-1.1, -.1], [0, -.13], [1.1, -.1]]); c.fillStyle = A.pal.trim; const u = chestU(A.p); onChest(c, A, u, .56, k => { k.beginPath(); k.moveTo(0, 3); k.bezierCurveTo(-6, -1.6, -2.6, -5, 0, -2); k.bezierCurveTo(2.6, -5, 6, -1.6, 0, 3); k.fill(); }); },
    collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .9); },
    quotes: [], ending: [],
  });
  /* ================= DAYI: sarı camlı gözlük, bordo eşofman, tahta eller ================= */
  add({
    id: 'dayi', name: 'DAYI', full: 'DAYI', nick: 'KİMSE TANIMIYOR', cm: 182, kg: 104, build: '', about: '', el: '#6e4630',
    body: BODY({ sh: 16, chest: 15, waist: 13.6, hip: 11.6, belly: 2.4, delt: 6.9, rArm: 5.8, rElb: 4.5, rFore: 5, rWri: 3.2, rThi: 8.6, rKnee: 5.7, rCalf: 6, neck: 6.6, fist: 1.16, head: 1.12 }),
    outfit: { sleeve: 1, slvW: 1.12, legW: 1.12, cuff: 1.4, shoe: 'sneaker', hem: -.2 },
    pals: [{ skin: '#cf9668', hair: '#8a8078', shirt: '#9a1226', trim: '#f5a81c', zip: '#f5a81c', pants: '#9a1226', shoe: ['#f4f4f6', '#9a1226'] }],
    chains: [], idle: { ...P.stand },
    ...esofman([-.6], (c, A, T, u) => {
      onChest(c, A, clamp(u + .5, -.8, .8), .6, k => {                       // arma: G harfi ve dört yıldız
        k.fillStyle = '#f5a81c'; for (let i = 0; i < 4; i++) { const x = -4.2 + i * 2.8, y = -6.6 - (i % 3 ? .9 : 0); k.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, r = j % 2 ? .6 : 1.4; k.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } k.fill(); }
        circ(k, 0, 0, 5); k.fillStyle = '#f6f2ea'; k.fill(); k.lineWidth = .9; k.strokeStyle = OUT; k.stroke(); chestText(k, 'G', 7.4, 'italic 900 $ Kanit, Impact, sans-serif', '#9a1226', '#f5a81c', .9, .3);
      });
    }),
    quotes: [], ending: [],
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
  HEADS.ece = {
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
  HEADS.dayi = {
    draw(c, A) {
      const t = tone(A.pal.skin), face = this.f || (this.f = facePath({ jx: -25, jy: 26, cx: 17, cw: 18, cy: 51, mx: 38, bx: 36, fx: 32, sx: -41 }));
      drawFaceBase(c, face, t, [-23, 2, 1.12]);
      c.save(); c.clip(face); c.fillStyle = 'rgba(255,244,220,.5)'; oval(c, 0, -40, 20, 7, -.1); c.fill();                                                                               // parlak kel
      c.strokeStyle = t.l; c.lineWidth = 1.7; c.globalAlpha = .55; for (const [y, w] of [[-31, 14], [-25, 17], [-19.5, 13]]) { c.beginPath(); c.moveTo(18 - w * .9, y); c.quadraticCurveTo(18, y - 3.4, 18 + w, y + 1); c.stroke(); }
      c.globalAlpha = 1; c.fillStyle = 'rgba(120,110,104,.42)'; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-8, 26, 8, 22); c.quadraticCurveTo(22, 16, 42, 22); c.lineTo(42, 62); c.lineTo(-30, 62); c.fill();
      const R = seeded(12); c.fillStyle = 'rgba(236,230,220,.6)'; for (let i = 0; i < 46; i++) { const x = -20 + R() * 54, y = 20 + R() * 30; c.fillRect(x, y, 1.4, 1.4); } c.restore();
      drawFace(c, A, { iris: '#5a4a2a', brow: '#6a5a50', bth: 5.6, nose: 1.34, hook: 3.4, lid: .8, map: { fight: 'smirk', flat: 'smirk' } });
      c.strokeStyle = t.l; c.lineWidth = 1.8; c.beginPath(); c.moveTo(12, 14); c.quadraticCurveTo(-1, 20, -1, 33); c.stroke();
      // damla gözlük: sarı cam, altın çerçeve
      const cam = new Path2D('M-8,-11 C0,-15 12,-14 17,-10 C19,2 14,14 5,14 C-5,14 -10,2 -8,-11 Z'), cam2 = new Path2D('M21,-10 C26,-14 34,-14 38,-10 C39,2 35,12 29,12 C23,12 20,2 21,-10 Z');
      for (const p of [cam, cam2]) { c.fillStyle = 'rgba(255,206,20,.74)'; c.fill(p); c.save(); c.clip(p); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3.4; line(c, -6, 12, 14, -16); line(c, 24, 12, 38, -12); c.restore(); c.strokeStyle = OUT; c.lineWidth = 4.2; c.stroke(p); c.strokeStyle = '#f0c040'; c.lineWidth = 1.9; c.stroke(p); }
      for (const [w, col] of [[4.2, OUT], [1.9, '#f0c040']]) { c.strokeStyle = col; c.lineWidth = w; line(c, 16, -11, 22, -11); line(c, -8, -9, -24, -5); }
    },
  };

  /* ================= SAYILAR ================= */
  Object.assign(STATS, {
    berko: { wf: 4.5, wb: 3.6, jx: 6.6, def: 1.04, bob: [.12, .9], bars: [7, 7] }, tayfo: { wf: 5.1, wb: 4.2, jx: 7.4, def: .92, bob: [.17, 1.1], bars: [9, 5] },
    baron: { wf: 3.7, wb: 2.8, jx: 5.4, def: 1.2, bob: [.08, .8], bars: [4, 9] }, ece: { wf: 4, wb: 3, jx: 6, def: 1, bob: [.09, .5], bars: [5, 5] }, dayi: { wf: 3, wb: 2, jx: 5, def: 1, bob: [.06, .5], bars: [5, 5] },
  });
  Object.assign(ACC, { berko: '#5a606e', tayfo: '#2f6cf0', baron: '#c9a24a', ece: '#f0a81e', dayi: '#c81e34' });
  Object.assign(ACC2, { berko: '#14151c', tayfo: '#3a0a18', baron: '#2a1a14', ece: '#7a2a3a', dayi: '#7a4a08' });
  Object.assign(AIP, { berko: { rush: ['sp2', 120, 300], near: ['sp1', 100, 230], sup: [60, 260] }, tayfo: { rush: ['sp2', 140, 340], sup: [60, 260] }, baron: { near: ['sp2', 100, 260], sup: [140, 900], keep: 1 } });

  /* ================= EŞYALAR ================= */
  // tesbih: elden sarkan boncuk dizisi (birim ölçeği)
  const tesbih = (boy, ac) => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0] + 4, h[1]); c.rotate(ac); for (const [r, col] of [[2.1, OUT], [1.4, '#d8802a']]) for (let i = 0; i < boy; i++) dot(c, col, i * 3 + 2, Math.sin(i * .9 + A.t * .4) * 1.2, i === boy - 1 ? r + .8 : r); c.restore(); };
  const bariyer = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); bx(c, -8, -2.2, 72, 4.4, '#f4f4f4', OUT, 1.6, 1); c.fillStyle = '#d8202c'; for (let i = 0; i < 6; i++) fillPoly(c, '#d8202c', [-4 + i * 11.4, -1.6, 1 + i * 11.4, -1.6, 4 + i * 11.4, 1.6, -1 + i * 11.4, 1.6]); c.restore(); };
  // Dayı'nın sigarası: uzattığı elde (sigaraEl) ya da İlker'in ağzında (sigaraAgiz)
  const cig = (c, x, y, a, t) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = OUT; c.fillRect(-.6, -1.3, 11.2, 2.6); c.fillStyle = '#f0a050'; c.fillRect(0, -.7, 3, 1.4); c.fillStyle = '#fff'; c.fillRect(3, -.7, 5.8, 1.4); c.fillStyle = t % 40 < 20 ? '#ff5a1e' : '#ffb03a'; c.fillRect(8.6, -.7, 1.6, 1.4); c.restore(); };
  window.sigaraEl = (c, A) => cig(c, A.J.fh[0] + 6, A.J.fh[1] - 2, -.3, A.t);
  window.sigaraAgiz = (c, A) => { const m = A.headPt([31, 30]); cig(c, m[0], m[1], A.J.ha + .16, A.t); };
  window.pastaEl = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 3, h[1] - 3); fillPoly(c, '#6a3420', [-7, 0, 8, 0, 6, -9, -5, -7]); c.strokeStyle = OUT; c.lineWidth = 1.6; c.stroke(); c.fillStyle = '#fff4e4'; c.fillRect(-5.6, -5, 11.6, 1.6); dot(c, '#e01c2c', 1, -10, 1.9); c.restore(); };
  function duba(c, s) { c.save(); c.scale(s, s); c.lineJoin = 'round'; bx(c, -24, 20, 48, 9, '#d85a14', OUT, 4, 3); fillPoly(c, '#ff7a1e', [-17, 20, 17, 20, 5, -30, -5, -30]); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); fillPoly(c, '#fff', [-13.4, 5, 13.4, 5, 10.6, -7, -10.6, -7]); fillPoly(c, '#fff', [-8.4, -16, 8.4, -16, 6.4, -24, -6.4, -24]); c.restore(); }
  Object.assign(PROJ, {
    cekirdek: { def: { dmg: 26, vx: 12, w: 30, h: 22, kb: 4, st: 16, bs: 11, mg: 5 }, tick(p) { p.x += p.vx * p.dir; p.y += p.vy; p.vy += .1; if (p.y > FLOOR) p.kill(); }, end(p) { FX.sweat(p.x, p.y, -p.dir, 2); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .5); oval(c, 0, 0, 15, 8); c.fillStyle = '#2a2024'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2; line(c, -10, 0, 10, 0); line(c, -7, -4, 7, -4); line(c, -7, 4, 7, 4); } },
    duba: { def: { dmg: 106, vx: 7.6, w: 74, h: 74, kb: 10, st: 22, kd: 1, life: 200 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.abs(Math.sin(p.t * .11)) * -46 + 40; }, end(p, q) { if (!q) FX.junk(p.x, p.y, 10, ['#ff7a1e', '#ffffff', '#d85a14']); }, draw(c, p) { c.translate(p.x, p.y); c.rotate(p.t * .26 * p.dir); duba(c, 1.35); } },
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
    baron(f, t) { f.use(t % 120 < 70 ? { py: 48.6, lean: -4, nhx: 4, nhy: 14, fhx: 12, fhy: 12, armFront: 1, ex: 'smirk' } : { py: 48, lean: -8, head: -10, nhx: 2, nhy: 20, fhx: 34, fhy: 0, ft: 'point', ex: 'laugh' }, .2); if (t === 74) f.voice('laughBig'); },
  });
}
