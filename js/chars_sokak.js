'use strict';
/* GANİLER — 12. ve 13. dövüşçü: KASKET (rapçi) ve NEYDİ (motorcu, herkesin adını unutur). Bütün parçaları bu dosyada.
   İsimleri geçici: oyunun sahibi fotoğraf ve tarif verdi, isim vermedi. Değiştirmek için name, full ve hikaye.js'teki replikler yeter.
   HİKÂYE KURALI: ikisi de oynanmaz, birer kez olayla ilgisiz bir sahneye girip çıkar. Kasket'in tek repliği var: "Beni yaktın, söndürdün." */
{
  const { onKol } = KUMAS;
  CHARS.push({
    id: 'kasket', name: 'KASKET', full: 'KASKET', nick: 'TEK KAYIT', cm: 183, kg: 95, build: 'GENİŞ OMUZLU', about: 'Rapçi. Az konuşur, hepsi kafiyeli.',
    body: BODY({ sh: 14.4, chest: 13.2, waist: 11, hip: 10.2, belly: 1, delt: 6.2, rArm: 5.2, rElb: 4, rFore: 4.6, rWri: 3.1, rThi: 8, rKnee: 5.3, rCalf: 5.5, neck: 5, fist: 1.12, head: 1.05, def: .1 }),
    outfit: { sleeve: 1, slvW: 1.24, legW: 1.24, cuff: 1.7, shoe: 'sneaker', hem: -.24 },
    pals: [
      { skin: '#dba784', hair: '#1c1512', shirt: '#2c3a58', trim: '#8a9ab8', cap: '#d8d2c4', pants: '#1c1c22', shoe: ['#f4f4f6', '#8a8a94'] },
      { skin: '#dba784', hair: '#1c1512', shirt: '#1d1d22', trim: '#6a6a74', cap: '#a82430', pants: '#5a5648', shoe: ['#a82430', '#f4f4f6'] },
    ],
    chains: [], idle: { lean: 3, bend: 4, nhx: 6, nhy: 16, fhx: 25, fhy: 7 },
    wrist(c, B, pal, far) { onKol(c, this, pal, far, B, []); },
    sleeveArt(c, L, t) { c.strokeStyle = t.h; c.lineWidth = .7; c.setLineDash([2, 1.4]); line(c, 1.4, -9, 1.4, 9); c.setLineDash([]); },   // omuz dikişi
    torsoArt(c, A, T) {                                                      // koyu kot gömlek: açık renk dikiş, çıtçıt, göğüs cebi
      const p = A.pal, t = tone(p.shirt), u = chestU(A.p); flood(c, t.b); folds(c, T, t, .8);
      c.strokeStyle = OUT; c.lineWidth = 1.6; tLine(c, T, [[u, 1.05], [u + .02, .4], [u, -.34]]);
      c.strokeStyle = p.trim; c.lineWidth = .6; c.setLineDash([2.2, 1.4]); for (const d of [-.09, .1]) tLine(c, T, [[u + d, 1], [u + d, .4], [u + d, -.34]]);
      tLine(c, T, [[-1.1, .74], [u - .5, .7], [u - .1, .74]]); tLine(c, T, [[u + .1, .74], [u + .5, .7], [1.1, .74]]);
      for (const s of [-1, 1]) { tPoly(c, T, [[u + s * .3, .66], [u + s * .78, .64], [u + s * .74, .34], [u + s * .52, .28], [u + s * .32, .34]]); c.stroke(); tLine(c, T, [[u + s * .3, .55], [u + s * .77, .54]]); } c.setLineDash([]);
      for (const v of [.86, .6, .34, .08, -.16]) { const q = T(u + .01, v); dot(c, OUT, q[0], q[1], 1.3); dot(c, '#d8c890', q[0], q[1], .8); }
    },
    collar(c, A, T) { const u = chestU(A.p) * .9, t = tone(A.pal.shirt); for (const s of [-1, 1]) { tPoly(c, T, [[u, .86], [u + s * .5, 1.12], [u + s * .62, .9], [u + s * .32, .7]]); c.fillStyle = t.h; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.3; c.stroke(); } },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .7; line(c, 0, 1.6, L, 1.2); c.globalAlpha = 1; },
    quotes: ['Bu bir maç değildi, nakarattı.', 'Yaktım. Söndürmesi sende.', 'Tek kayıtta bitti. Montaj yok.'],
    ending: ['Kasket kupayı aldı, stüdyoya götürdü.', 'Kupanın içine mikrofon koydu. Yankı güzel çıktı.', 'Parçanın adı “Kupa”. İki dakika on saniye.'],
  });
  CHARS.push({
    id: 'neydi', name: 'NEYDİ', full: 'NEYDİ', nick: 'DİLİMİN UCUNDA', cm: 180, kg: 86, build: 'KASLI, DÖVMELİ', about: 'Motorunu hiç unutmaz. Senin adını çoktan unuttu.',
    body: BODY({ sh: 13.8, chest: 12.8, waist: 9.4, hip: 9.2, delt: 6.2, rArm: 5.1, rElb: 3.8, rFore: 4.5, rWri: 2.9, rThi: 7.8, rKnee: 5.1, rCalf: 5.4, neck: 4.9, fist: 1.1, head: 1.02, def: .8 }),
    outfit: { legW: 1.1, cuff: 1.36, shoe: 'boot', hem: -.1, belt: 1 },
    pals: [
      { skin: '#e4b492', hair: '#26283a', shirt: '#e4b492', pants: '#5c1c26', belt: '#17171c', ink: '#2c3444', shoe: ['#1c1a1e', '#4a4650'] },
      { skin: '#e4b492', hair: '#26283a', shirt: '#e4b492', pants: '#22242c', belt: '#5a3a22', ink: '#5a2434', shoe: ['#3a2a20', '#6a5a4a'] },
    ],
    chains: [], idle: { nhx: 7, nhy: 15, fhx: 26, fhy: 5 },
    ink(c, part, L, near, pal) {                                             // ön kollar dövmeli, yakın bilekte siyah bant
      c.fillStyle = c.strokeStyle = pal.ink; c.globalAlpha = .8;
      if (part === 'fa') {
        c.lineWidth = 1.3; if (near) { circ(c, L * .3, 0, 2.6); c.stroke(); poly(c, [L * .46, -3, L * .62, 0, L * .46, 3]); c.fill(); c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(L * .16, 3, L * .3, -4); c.stroke(); }
        else { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(L * (.1 + i * .16), -5); c.quadraticCurveTo(L * (.24 + i * .16), 0, L * (.1 + i * .16), 5); c.stroke(); } }
        c.globalAlpha = 1; c.fillStyle = '#17171c'; if (near) c.fillRect(L * .78, -9, L * .2, 18);
      } c.globalAlpha = 1;
    },
    torsoArt(c, A, T) {                                                      // üstü çıplak: kas çizgileri ve göğüs, karın dövmeleri
      const p = A.pal, t = tone(p.skin), u = chestU(A.p); flood(c, t.b); c.lineCap = 'round'; c.strokeStyle = t.s; c.lineWidth = 1.6;
      tLine(c, T, [[u - .86, .56], [u - .5, .43], [u - .06, .5]]); tLine(c, T, [[u + .86, .56], [u + .5, .43], [u + .06, .5]]); c.lineWidth = 1.1; tLine(c, T, [[u, .84], [u, .4], [u, .02]]);
      for (const v of [.3, .16]) { tLine(c, T, [[u - .3, v], [u - .14, v - .03], [u - .03, v]]); tLine(c, T, [[u + .3, v], [u + .14, v - .03], [u + .03, v]]); }
      for (const s of [-1, 1]) { const q = T(u + s * .5, .54); dot(c, t.s, q[0], q[1], .9); }
      c.globalAlpha = .82; c.fillStyle = c.strokeStyle = p.ink;
      { tPoly(c, T, [[u - .84, .84], [u - .3, .88], [u - .26, .66], [u - .78, .62]]); c.lineWidth = .9; c.stroke(); c.globalAlpha = .3; c.fill(); c.globalAlpha = .82; tLine(c, T, [[u - .7, .68], [u - .56, .82], [u - .4, .7]]); tLine(c, T, [[u - .76, .76], [u - .34, .78]]); }   // göğüste resim
      { const q = T(u + .46, .74); c.lineWidth = 1.7; circ(c, q[0], q[1], 3.1); c.stroke(); dot(c, p.ink, q[0], q[1] - .4, 1.3); }                                              // yuvarlak amblem
      c.lineWidth = 1.2; tLine(c, T, [[u + .16, .32], [u + .62, .2]]); tLine(c, T, [[u + .24, .35], [u + .2, .24]]);                                                              // karnında kılıç
      c.globalAlpha = 1;
    },
    quotes: ['İyi dövüştün... neydi senin adın?', 'Seni bir yerden tanıyorum. Az önce mi dövdüm?', 'Kazandım mı? Kimi?'],
    ending: ['Neydi kupayı kazandı, motorun arkasına bağladı.', 'Üç gün sonra kupayı fark etti: “Bu kimin lan?”', 'Sahibini arıyor. Bulan motorun yanına bıraksın.'],
  });
  for (const o of CHARS.slice(-2)) CH[o.id] = o;

  const sakal = (c, h, s, yogun) => { c.fillStyle = h.b; c.strokeStyle = h.l; c.lineWidth = 1.5; c.fill(s); c.stroke(s); c.save(); c.clip(s); const R = seeded(4); c.lineWidth = 1.3; for (let i = 0; i < yogun; i++) { const x = -24 + R() * 64, y = 6 + R() * 50; c.strokeStyle = i % 2 ? h.h : h.s; c.globalAlpha = .6; line(c, x, y, x + 2, y + 6); } c.restore(); };
  HEADS.kasket = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), k = tone(A.pal.cap), face = this.f || (this.f = facePath({ jx: -21, jy: 25, cw: 12, cy: 50, mx: 34, kx: 37, bx: 35 }));
      c.fillStyle = h.s; c.beginPath(); c.moveTo(-40, -26); c.lineTo(-10, -26); c.lineTo(-14, 6); c.lineTo(-34, 14); c.quadraticCurveTo(-44, -4, -40, -26); c.fill();          // kısacık enseler
      drawFaceBase(c, face, t, [-21, 3, 1]);
      drawFace(c, A, { iris: '#3a2418', brow: A.pal.hair, bth: 6.4, nose: 1.1, hook: 1.1, lid: .74, bearded: 1, map: { fight: 'flat' }, eN: [6.4, -4, 16, 10.6], eF: [27.4, -4, 11, 10],
        beard: c => {                                                      // kısa, kenarları çizilmiş sakal
          sakal(c, h, new Path2D('M-23,0 C-26,16 -23,31 -13,42 C-5,50 6,54 17,54 C28,54 35,48 37,39 C38,32 38,26 36,20 C34,30 32,32 29,31 C24,27 15,27 9,31 C1,32 -6,26 -10,14 C-13,6 -16,0 -23,0 Z'), 40);
          const m = new Path2D('M21,19 C12,18 4,22 1,30 C8,28.6 13,27.6 20,27 C27,27.4 32,28.6 36,30 C35,23 30,19 21,19 Z'); c.fillStyle = h.b; c.fill(m); c.lineWidth = 1.3; c.strokeStyle = h.l; c.stroke(m);
        } });
      dot(c, OUT, -21, 13, 3.6); dot(c, '#e8f0ff', -21, 13, 2.2);                                                                                                              // küpe
      const kub = this.k || (this.k = new Path2D('M42,-20 C44,-52 26,-72 -2,-72 C-32,-72 -48,-48 -44,-14 C-30,-19 -18,-22 -6,-23 C10,-26 28,-25 42,-20 Z')), sip = this.s || (this.s = new Path2D('M2,-26 C24,-34 54,-33 70,-20 C76,-14 74,-8 70,-9 C54,-17 30,-19 6,-15 C0,-17 -2,-22 2,-26 Z'));
      for (const p of [kub, sip]) { c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(p); } c.fillStyle = k.b; c.fill(kub);
      c.save(); c.clip(kub); c.fillStyle = k.s; c.globalAlpha = .6; c.beginPath(); c.moveTo(-50, -10); c.quadraticCurveTo(-34, -44, -20, -74); c.lineTo(-60, -80); c.fill(); c.globalAlpha = 1; c.strokeStyle = k.s; c.lineWidth = 1.8; c.beginPath(); c.moveTo(2, -73); c.quadraticCurveTo(-14, -52, -13, -20); c.stroke(); c.beginPath(); c.moveTo(4, -73); c.quadraticCurveTo(34, -58, 34, -20); c.stroke(); dot(c, k.s, 3, -71, 3.4); c.restore();
      txt(c, 'K', 13, -46, 26, { it: 1, fill: k.h, st: k.s, sw: 5, raw: 1 });                                                                                                   // kendi baş harfi
      c.fillStyle = k.h; c.fill(sip); c.save(); c.clip(sip); c.fillStyle = k.s; c.fillRect(-10, -18, 90, 14); c.strokeStyle = k.b; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -23); c.quadraticCurveTo(40, -31, 68, -16); c.stroke(); c.restore();
    },
  };
  HEADS.neydi = {
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -19, jy: 24, cw: 11, cy: 50, mx: 33, kx: 36, bx: 34 }));
      drawFaceBase(c, face, t, [-21, 3, 1.02]); c.save(); c.clip(face); c.fillStyle = 'rgba(50,46,60,.18)'; c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(0, 28, 10, 21); c.lineTo(42, 20); c.lineTo(42, 60); c.lineTo(-30, 60); c.fill(); c.restore();
      drawFace(c, A, { iris: '#4a5a44', brow: A.pal.hair, bth: 6, nose: 1.08, hook: 1, lid: .8, map: { fight: 'flat' }, eN: [6.4, -4, 16, 11], eF: [27.4, -4, 11, 10.4] });
      sakal(c, h, new Path2D('M-22,-14 C-14,-12 -11,-6 -10,2 C-9,14 -4,22 2,27 C0,35 -6,38 -12,36 C-22,28 -26,10 -26,-8 Z'), 16);                                              // yanağa inen kalın favori
      dot(c, OUT, -22, 15, 5); dot(c, '#8a8f9a', -22, 15, 3.4); dot(c, OUT, -22, 15, 1.7);                                                                                     // tünel küpe
      // yanlar kısa, tepe dik ve dağınık
      c.fillStyle = h.s; c.strokeStyle = OUT; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, -40); c.lineTo(-13, -12); c.lineTo(-24, -8); c.lineTo(-34, 6); c.quadraticCurveTo(-46, -18, -38, -42); c.closePath(); c.fill(); c.stroke();
      hairFill(c, new Path2D('M38,-30 C34,-38 24,-40 14,-38 C2,-40 -10,-40 -18,-34 L-40,-34 C-46,-44 -44,-52 -50,-58 C-42,-58 -38,-60 -34,-66 L-32,-78 C-26,-72 -20,-72 -14,-74 L-8,-88 C-2,-78 4,-76 10,-78 L22,-88 C22,-78 28,-74 34,-72 L46,-74 C42,-66 46,-60 46,-52 C48,-44 44,-34 38,-30 Z'), h, [['M30,-42 C22,-56 20,-66 20,-80', 1, 2.8], ['M10,-44 C2,-56 -4,-68 -8,-80', 0, 2.8], ['M-10,-42 C-20,-52 -28,-60 -31,-70', 1, 2.6], ['M38,-44 C38,-54 38,-62 42,-70', 0, 2.4]]);
    },
  };

  Object.assign(STATS, { kasket: { wf: 4.2, wb: 3.5, jx: 6.2, def: 1.09, bob: [.13, 1.1], bars: [6, 7] }, neydi: { wf: 4.5, wb: 3.7, jx: 6.6, def: .96, bob: [.1, .8], bars: [7, 6] } });
  Object.assign(AIP, { kasket: { near: ['sp2', 60, 190], sup: [120, 700] }, neydi: { rush2: ['sp2', 110, 300], near: ['sp2', 100, 250], sup: [90, 620] } });

  const mikrofon = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 1, h[1]); c.rotate(-.5); bx(c, -2, -4, 4, 14, '#23242c', OUT, 1.5, 1.4); dot(c, OUT, 0, -7, 5); dot(c, '#b8bcc8', 0, -7, 3.9); c.strokeStyle = '#6a6e7c'; c.lineWidth = .6; line(c, -3, -7, 3, -7); line(c, 0, -10, 0, -4); c.restore(); };
  /* Motor: uzun çatallı, V motorlu. Birim: karakter birimi, yer y = 0. Neydi'nin altında (A.under) çizilir. yol: teker dönüşü */
  const motor = (c, yol, far) => {
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    const boru = (w, q, ...p) => { for (const [e, k] of [[w + 2.4, OUT], [w, q]]) { c.strokeStyle = k; c.lineWidth = e; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); } };
    for (const [x, r] of [[-31, 13], [42, 13.6]]) { dot(c, OUT, x, -r, r + 1.2); dot(c, '#2a2a32', x, -r, r); dot(c, '#c8ccd6', x, -r, r * .62); dot(c, '#3a3c48', x, -r, r * .5); c.strokeStyle = '#d8dce6'; c.lineWidth = .9; for (let i = 0; i < 6; i++) { const a = yol / r + i * Math.PI / 6; line(c, x - Math.cos(a) * r * .56, -r - Math.sin(a) * r * .56, x + Math.cos(a) * r * .56, -r + Math.sin(a) * r * .56); } dot(c, '#e8ecf4', x, -r, 2.4); }
    boru(2.6, '#c8ccd6', 42, -13.6, 26, -47); boru(2, '#c8ccd6', 26, -47, 20, -57, 13, -55);                                                                               // çatal, yüksek gidon
    boru(2.6, '#23242c', -31, -13, -8, -11, 14, -12, 27, -40); boru(2.4, '#23242c', -31, -13, -14, -27, 24, -36);
    for (const a of [-.42, .42]) { c.save(); c.translate(4, -13); c.rotate(a); bx(c, -4.4, -18, 8.8, 15, '#aeb4c2', OUT, 1.4, 1); c.strokeStyle = '#5a6070'; c.lineWidth = .9; for (let i = 0; i < 5; i++) line(c, -4.4, -15.6 + i * 2.6, 4.4, -15.6 + i * 2.6); c.restore(); } dot(c, OUT, 4, -12, 7.2); dot(c, '#d8dce6', 4, -12, 5.8); dot(c, '#7a8090', 4, -12, 2.6);
    boru(3, '#e8ecf4', 10, -8, -6, -6, -40, -7);                                                                                                                             // egzoz
    { const p = new Path2D('M0,-30 C2,-40 18,-42 25,-37 C26,-32 14,-27 0,-28 Z'); c.strokeStyle = OUT; c.lineWidth = 2.6; c.stroke(p); c.fillStyle = '#a81824'; c.fill(p); c.fillStyle = '#ffb01e'; poly(c, [4, -33, 14, -37, 11, -34, 20, -35, 8, -30]); c.fill(); }   // depo, alev
    { const p = new Path2D('M2,-29 C-8,-28 -14,-25 -20,-26 C-26,-30 -36,-34 -42,-30 C-38,-24 -20,-20 2,-24 Z'); c.strokeStyle = OUT; c.lineWidth = 2.4; c.stroke(p); c.fillStyle = '#2a1c1a'; c.fill(p); } boru(2.4, '#a81824', -45, -18, -38, -27, -26, -28);
    dot(c, OUT, 32, -43, 5.4); dot(c, '#e8ecf4', 32, -43, 4.2); dot(c, '#fff6b0', 33, -43, 2.8); if (far) { c.globalAlpha = .28; c.fillStyle = '#fff6b0'; poly(c, [35, -45, 62, -58, 62, -26, 35, -41]); c.fill(); } c.restore();
  };
  const suruyor = { py: 32, lean: -4, bend: 6, head: -2, nhx: 23, nhy: -3, fhx: 27, fhy: -4, nfx: 15, nfy: 9, nfa: 10, ffx: 18, ffy: 9, ffa: 10, nt: 'grab', ft: 'grab', ex: 'shout' };

  Object.assign(PROJ, {
    dize: {                                           // Kasket'in lafı: iri harflerle uçar
      def: { dmg: 92, vx: 9.4, w: 120, h: 56, kb: 8, st: 22 }, init(p) { p.s = pick(['YAK!', 'KÜL!', 'NAKARAT!', 'FLOW!']); }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .5) * 4; }, end(p) { FX.ring(p.x, p.y, { col: '#ffb01e', r1: 90, w: 10 }); },
      draw(c, p) { c.translate(p.x, p.y); const k = 1 + Math.sin(p.t * .5) * .08; c.scale(k, k); txt(c, p.s, 0, 0, 52, { it: 1, fill: ['#fff', '#ffe23a', '#ff6a0a'], st: OUT, sw: 11, st2: '#fff', sw2: 17, max: 150 }); },
    },
    yaktin: {                                         // süperin ilk yarısı: alev dalgası
      def: { dmg: 40, vx: 9, w: 190, h: 230, hits: 4, gap: 7, kb: 4, st: 30, life: 200, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 115; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .3 : 1) * p.dir; if (p.t % 2) FX.add({ k: 'puff', x: p.x - p.dir * 70 + rnd(-30, 30), y: FLOOR - rnd(20, 200), vx: 0, vy: -2, r: rnd(12, 26), col: '#3a2a30', life: 26 }); },
      draw(c, p) { c.translate(p.x, FLOOR + 6); const R = seeded(6); for (const [q, s] of [['#c8102a', 1], ['#ff7a14', .78], ['#ffe23a', .5]]) { c.fillStyle = q; if (s === 1) { c.strokeStyle = OUT; c.lineWidth = 8; } c.beginPath(); c.moveTo(-100 * s, 0); for (let i = 0; i <= 8; i++) { const x = (-100 + i * 25) * s, h = (120 + R() * 90 + Math.sin(p.t * .5 + i * 1.7) * 26) * s; c.lineTo(x + 6, -h * (i % 2 ? .62 : 1)); } c.lineTo(100 * s, 0); c.closePath(); if (s === 1) c.stroke(); c.fill(); } },
    },
    sondur: {                                         // ikinci yarısı: su
      def: { dmg: 46, vx: 11, w: 210, h: 210, hits: 3, gap: 7, kb: 7, st: 26, life: 220, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 105; }, tick(p) { p.x += p.vx * (p.cool > 0 ? .35 : 1) * p.dir; if (p.hits === 1) { p.kd = 1; p.kb = 9; } if (p.t % 2) FX.add({ k: 'drop', x: p.x + rnd(-60, 60), y: FLOOR - rnd(60, 220), vx: rnd(-3, 3), vy: rnd(-5, 0), g: .4, r: rnd(4, 9), col: pick(['#bfe8ff', '#5ab8f0', '#fff']), life: 30 }); },
      draw(c, p) { c.translate(p.x, FLOOR + 6); c.scale(p.dir, 1); const w = Math.sin(p.t * .4) * 12, d = new Path2D(`M-130,0 C-90,-50 -60,-150 0,${-200 + w} C50,${-226 + w} 104,-190 108,-140 C80,-160 58,-146 60,-110 C62,-60 90,-20 120,0 Z`); c.strokeStyle = OUT; c.lineWidth = 9; c.stroke(d); c.fillStyle = vgrad(c, -210, 0, '#d8f4ff', '#5ab8f0', '#1a6ac0'); c.fill(d); c.save(); c.clip(d); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-120 + i * 26, 0); c.quadraticCurveTo(-30 + i * 24, -90, 20 + i * 26, -200 + w); c.stroke(); } c.restore(); },
    },
    /* Neydi'nin lafı: değen kişinin adı 6 saniye yanlış yazılır (HUD, f.yanlis) ve süper çubuğu biraz boşalır */
    soru: {
      def: { dmg: 84, vx: 7.6, w: 76, h: 86, kb: 6, st: 25 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .15) * 12; },
      hit(p, v, blok) { if (blok) return; v.meter = Math.max(0, v.meter - 12); v.yanlis = { t: 360, s: pick(YANLIS) }; if (!p.W.headless) p.W.note(p.o.side, `${v.yanlis.s} MIYDI?`); },
      draw(c, p) { c.translate(p.x, p.y); c.rotate(Math.sin(p.t * .2) * .3); txt(c, '?', 0, 0, 104, { fill: ['#fff', '#b8e0ff', '#4a8ae0'], st: OUT, sw: 13, st2: '#fff', sw2: 20 }); },
    },
  });
  const YANLIS = ['KEMAL', 'ŞEY', 'SELÇUK', 'NURİ', 'HANİ BU', 'TUNCAY', 'ERCAN', 'BİRİ'];
  window.motorCiz = motor; window.motorPoz = suruyor;

  MOVES.kasket = {
    sp1: { name: 'DİZE', desc: 'Tek kelime söyler. Yolda harflere dönüşür.', dur: 48, proj: 1, step(f, t, W) { f.over = mikrofon;
      if (t < 14) f.use({ ...P.stand, py: 46, lean: -4, nhx: 6, nhy: 12, fhx: 13, fhy: -13, ft: 'grab', ex: 'grit' }, .4); if (t === 14) { W.fire(f, 'dize', { x: f.x + f.dir * 88, y: f.y - f.H * .74 }); f.voice('ha'); Audio2.sfx('dumL'); }
      if (t >= 14 && t < 34) f.use({ py: 44, lean: 12, head: 4, nhx: 30, nhy: -4, fhx: 14, fhy: -12, nt: 'open', ft: 'grab', ex: 'shout', nfx: -18, ffx: 17 }, .5); if (t === 44) f.over = null; } },
    sp2: { name: 'BEAT DROP', desc: 'Yere basar, bas iner. İki yanını da sallar.', dur: 58, step(f, t, W) {
      if (t < 15) f.use({ py: 48, lean: -6, nhx: -4, nhy: -22, fhx: 16, fhy: -24, nfx: -8, ffx: 8, ffy: 14, ffa: 10, ex: 'grit' }, .4);
      if (t === 15) { Audio2.sfx('dumH'); f.voice('shout'); W.shake(9, 16); FX.dust(f.x, FLOOR + 4, 12); for (let i = 0; i < 3; i++) FX.ring(f.x, FLOOR - 10, { col: ['#ffb01e', '#ff5a14', '#fff'][i], r0: 30 + i * 20, r1: 190 + i * 30, w: 16, sq: .34, life: 20 + i * 5 }); }
      if (t >= 15 && t < 36) { f.use({ py: 32, lean: 14, bend: 10, nhx: -12, nhy: 20, fhx: 28, fhy: 18, ex: 'shout', nfx: -20, ffx: 19 }, .6); if (t < 22) f.strike({ x0: -165, x1: 175, y0: 0, y1: f.H * .5, dmg: 108, st: 23, bs: 17, kb: 9, id: 80, kd: 1, vx: 4, vy: 10 }); } } },
    su: { name: 'YAKTIN, SÖNDÜRDÜN', desc: 'Önce alev, sonra su. Nakarat bu kadar.', dur: 104, step(f, t, W) { f.over = mikrofon; const at = t >= 24 && t < 46 || t >= 60;
      if (t < 60) f.inv = t < 30 ? 2 : 0; f.use(at ? { py: 44, lean: 13, nhx: 33, nhy: -8, fhx: 14, fhy: -12, nt: 'open', ft: 'grab', ex: 'shout', nfx: -19, ffx: 18 } : { ...P.stand, py: 46, lean: -5, head: t % 10 < 5 ? 8 : -2, nhx: 8, nhy: 10, fhx: 13, fhy: -13, ft: 'grab', ex: 'konus' }, .45);
      if (t === 24) { W.fire(f, 'yaktin', { x: f.x + f.dir * 70 }); f.voice('shout'); Audio2.sfx('dumH'); FX.word(f.x + f.dir * 60, f.y - f.H - 34, 'YAKTIN!', { size: 60 }); W.shake(8, 24); }
      if (t === 60) { W.fire(f, 'sondur', { x: f.x + f.dir * 60 }); f.voice('growl'); Audio2.sfx('wave'); FX.word(f.x + f.dir * 60, f.y - f.H - 34, 'SÖNDÜRDÜN!', { size: 60, fill: ['#fff', '#5ab8f0'] }); }
      if (t === 100) f.over = null; } },
  };
  MOVES.neydi = {
    sp1: { name: 'SEN KİMDİN?', desc: 'Rakibini unutur. Unuttuğu sürece vuruş işlemez, sonra sorar.', dur: 54, proj: 1, step(f, t, W) {
      if (t < 22) { f.use({ ...P.stand, py: 47, lean: -3, head: 10, nhx: 6, nhy: 20, fhx: 11, fhy: -21, ft: 'open', ex: t % 14 < 7 ? 'flat' : 'saskin' }, .35); if (t >= 5) f.inv = 2; if (t === 6) { Audio2.sfx('pop'); if (!W.headless) FX.laf(f.x + f.dir * 70, f.y - f.H * 1.08, pick(['sen kimdin?', 'adın neydi?', 'tanışıyor muyuz?']), f.dir, 28); } }
      if (t === 22) { W.fire(f, 'soru', { x: f.x + f.dir * 80, y: f.y - f.H * .7 }); f.voice('ha'); Audio2.sfx('whoosh'); } if (t >= 22 && t < 40) f.use('palmsH', .5); } },
    sp2: { name: 'DEBRİYAJ', desc: 'Omzunu verip gaza basar. Freni nerede, unuttu.', dur: 56, step(f, t, W) {
      if (t < 12) { f.use({ py: 36, lean: 18, bend: 8, nhx: -6, nhy: 16, fhx: 16, fhy: 12, nfx: -20, ffx: 12, ex: 'grit' }, .4); if (t === 4) Audio2.sfx('motor'); }
      if (t === 12) { f.vx = f.dir * 12; f.voice('shout'); } if (t >= 12 && t < 28) { f.use({ py: 40, lean: 34, tw: .8, head: -14, nhx: 8, nhy: 12, fhx: 10, fhy: 14, nfx: -22, nfy: 4, nfa: 34, ffx: 20, ex: 'shout' }, .6); f.strike({ x0: 0, x1: 84, y0: f.H * .3, y1: f.H * .9, dmg: 110, st: 23, bs: 17, kb: 9, id: 1, kd: 1, vx: 7, vy: 8 }); if (t % 4 === 0) FX.dust(f.x - f.dir * 30, FLOOR + 4, 2, -f.dir); } if (t === 28) f.vx = 0; } },
    su: { name: 'YOL BENİM', desc: 'Uzun çatallı motoruna atlar, önüne geleni ezer.', dur: 104, step(f, t, W) {
      if (t < 20) { f.inv = 2; f.use({ ...P.stand, lean: -4, head: -6, nhx: 6, nhy: 20, fhx: 14, fhy: -14, ft: 'grab', ex: 'smirk' }, .35); if (t === 4) Audio2.sfx('whistle'); }
      if (t === 20) { Audio2.sfx('motor'); FX.dust(f.x, FLOOR + 4, 16); f.voice('roar'); W.shake(7, 40); }
      if (t >= 20 && t < 88) { const g = t >= 34; f.use(g && t < 44 ? { ...suruyor, lean: -14 } : suruyor, .5); const y = t * 6, on = t >= 34 && t < 44 ? (44 - t) * .022 : 0; f.under = c => { c.save(); c.translate(-31, 0); c.rotate(-on); c.translate(31, 0); motor(c, y, 1); c.restore(); }; f.inv = t < 34 ? 2 : 0; f.projInv = 2;
        if (g) { f.vx = f.dir * (t < 80 ? 14 : 5); const i = Math.floor((t - 34) / 8); f.strike({ x0: -20, x1: 172, y0: 0, y1: f.H * .85, dmg: i >= 5 ? 88 : 40, st: 26, bs: 16, kb: 13, id: 90 + i, su: 1, mg: 0, ...(i >= 5 ? { kd: 1, vx: 9, vy: 11 } : {}) }); if (t % 3 === 0) FX.dust(f.x - f.dir * 110, FLOOR + 4, 2, -f.dir); if (t % 24 === 10) Audio2.sfx('motor'); } }
      if (t === 88) { f.vx = 0; f.under = null; FX.dust(f.x, FLOOR + 4, 14); } } },
  };
  Object.assign(WIN, {
    kasket(f, t) { f.over = mikrofon; f.use({ ...P.stand, py: 47, lean: -3, head: t % 40 < 20 ? 8 : -2, nhx: t % 40 < 20 ? 26 : 12, nhy: -14, fhx: 13, fhy: -13, nt: 'point', ft: 'grab', ex: t % 60 < 34 ? 'konus' : 'flat' }, .25); if (t % 60 === 6 && t < 200) f.voice('laf'); },
    neydi(f, t) { f.use({ ...P.stand, py: 48, head: t % 90 < 45 ? 12 : -8, nhx: 6, nhy: 22, fhx: 11, fhy: -21, ft: 'open', ex: t % 90 < 60 ? 'saskin' : 'smirk' }, .2); if (t === 30) f.voice('ha'); },
  });
}
