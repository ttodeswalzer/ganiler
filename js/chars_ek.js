'use strict';
/* GANİLER — sonradan eklenen iki seçilebilir dövüşçü: BIGO ve REMİ.
   Bir karakterin bütün parçaları (görünüş, kafa, sayılar, güçler, galibiyet) burada bir arada; ilk 7 Gani'ninkiler
   chars/heads/moves/fighter/match dosyalarına dağılmış durumda.
   Dosya match.js'ten sonra, stages.js ve ui.js'ten önce yüklenmeli: IDS ve seyirciler CHARS'tan türetiliyor.
   Hikâyede ikisiyle de oynanmaz. İlker Abi, Bigo ve Remi eski üç arkadaş, ötekilerin de abisi. Remi kimsenin tarafını tutmaz.
   Bigo'nun bütün gücü zaza (öteki adıyla cigcig). */

/* ---------- eşofman ve uzun kol: hikaye_karakter.js de kullanır ----------
   outfit.sleeve = 1 üst kolu kaplar; ön kolun kumaşını wrist çizer (el önceden çizilmiş olur, bilekte kesilir). */
const KUMAS = (() => {
  function onKol(c, ch, pal, far, B, seritler, desen) {   // desen(c, L): kumaşın üstüne ek çizim (Omar'ın kareleri)
    const P = ch.parts.fa, t = tone(pal.shirt, far), L = B.armL; c.save(); c.beginPath(); c.rect(-9, -12, L * .97 + 9, 24); c.clip(); c.scale(1, 1.16);
    c.strokeStyle = OUT; c.lineWidth = OW * 2; c.stroke(P.path); c.fillStyle = t.b; c.fill(P.path); c.save(); c.clip(P.path); if (desen) desen(c, L); c.globalAlpha = desen ? .45 : 1; c.fillStyle = t.s; c.fillRect(-9, 1.4, L + 18, 9); c.globalAlpha = 1;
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
  return { onKol, UC, esofman };
})();

/* ---------- eşyalar: fn(c, A), f.over'a ya da ara sahnedeki tut'a verilir ---------- */
{
  // sarma zaza: elde (zazaEl) ya da ağızda (zazaAgiz)
  const sarma = (c, x, y, a, t) => {
    c.save(); c.translate(x, y); c.rotate(a); fillPoly(c, OUT, [-.6, -1.1, 14, -2.3, 14, 2.3, -.6, 1.1]); fillPoly(c, '#f2ead2', [0, -.5, 11.8, -1.6, 11.8, 1.6, 0, .5]); c.fillStyle = '#c8bc94'; c.fillRect(4.6, -.9, .7, 1.8); fillPoly(c, t % 40 < 20 ? '#ff5a1e' : '#ffb03a', [11.8, -1.6, 13.4, -1.5, 13.4, 1.5, 11.8, 1.6]);
    for (let i = 0; i < 4; i++) { const q = ((t + i * 16) % 64) / 64; c.globalAlpha = .5 * (1 - q); dot(c, '#b8d8a0', 14 + q * 4 + Math.sin(q * 6 + i) * 2, -q * 22, 1.6 + q * 3.4); } c.restore();
  };
  window.zazaEl = (c, A) => sarma(c, A.J.fh[0] + 6, A.J.fh[1] - 2, -.3, A.t);
  window.zazaAgiz = (c, A) => { const m = A.headPt([31, 30]); sarma(c, m[0], m[1], A.J.ha + .16, A.t); };
  // Remi'nin gitarı balta gibi: sapından tutulur
  window.gitarBalta = ac => (c, A) => { const h = A.J.nh; c.save(); c.translate(h[0], h[1]); c.rotate(ac); c.translate(-30, 0); drawGuitar(c); c.restore(); };

  Object.assign(PROJ, {
    halka: {                                           // Bigo'nun ağzından çıkan duman halkası
      def: { dmg: 92, vx: 8.2, w: 62, h: 84, kb: 8, st: 22, life: 130 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .1) * 6; if (p.t % 5 === 0) FX.add({ k: 'puff', x: p.x - p.dir * 24, y: p.y + rnd(-30, 30), vx: 0, vy: -.6, r: rnd(7, 14), col: '#c4dcae', life: 24 }); },
      end(p) { for (let i = 0; i < 8; i++) FX.add({ k: 'puff', x: p.x + rnd(-20, 20), y: p.y + rnd(-34, 34), vx: rnd(-2, 2), vy: rnd(-2, 1), r: rnd(12, 24), col: '#c4dcae', life: 30 }); },
      draw(c, p) { const g = Math.min(1, .4 + p.t / 18); c.translate(p.x, p.y); c.scale(g, g); for (const [w, q] of [[25, '#3a5a34'], [18, '#8ab87a'], [9, '#e6f0d8']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.ellipse(0, 0, 19, 36, Math.sin(p.t * .12) * .12, 0, TAU); c.stroke(); } },
    },
    zaza: {                                            // süper: ağır ağır ilerleyen duman; içinde kalan yer
      def: { dmg: 46, vx: 5.4, w: 230, h: 250, hits: 6, gap: 11, kb: 3, st: 26, life: 170, su: 1, mg: 0 }, init(p) { p.y = p.y0 = FLOOR - 150; },
      tick(p) { p.x += p.vx * (p.cool > 0 ? .35 : 1) * p.dir; if (p.hits === 1) { p.kd = 1; p.kb = 9; } },
      draw(c, p) { c.translate(p.x, p.y); const R = seeded(5), g = Math.min(1, p.t / 16); for (let i = 0; i < 22; i++) { const a = R() * TAU + p.t * .02, r = R() * 104 * g, q = 26 + R() * 34; c.globalAlpha = .34; dot(c, ['#8ab87a', '#c4dcae', '#e6f0d8', '#6a9a6a'][i % 4], Math.cos(a) * r, Math.sin(a) * r * 1.05 + Math.sin(p.t * .1 + i) * 6, q * g); } },
    },
    feedback: {                                        // amfiden çıkan cızırtı: yerden gider, üstünden atlanır
      def: { dmg: 104, vx: 10.4, w: 62, h: 92, kb: 9, st: 21, life: 120 }, init(p) { p.y = FLOOR - p.h / 2; },
      tick(p) { p.x += p.vx * p.dir; if (p.t % 4 === 0) FX.dust(p.x - p.dir * 30, FLOOR + 4, 1, -p.dir); },
      draw(c, p) { c.translate(p.x, FLOOR); c.scale(p.dir, 1); c.lineCap = 'round'; c.lineJoin = 'round'; const H = p.h; for (let i = 0; i < 3; i++) { const r = seeded((p.t >> 1) * 13 + i), x0 = 20 - i * 26; for (const [w, col] of [[11, OUT], [6, ['#ffffff', '#ffd23a', '#e0384a'][i]]]) { const q = seeded((p.t >> 1) * 13 + i); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let k = 0; k <= 7; k++) c.lineTo(x0 + (q() - .5) * 34, -k / 7 * H * (1 - i * .16)); c.stroke(); } r(); } },
    },
  });
}

/* ================= BIGO ================= */
CHARS.push({
  id: 'bigo', name: 'BIGO', full: 'BIGO', nick: 'CÜRÜM', cm: 187, kg: 100, build: 'KEL, KALIN ENSE', about: 'İlker’le Remi’nin eski arkadaşı. Cigcigi hakiki, sözü az.', el: '#6e4630',
  body: BODY({ sh: 15.6, chest: 14.6, waist: 12.8, hip: 11.2, belly: 2, delt: 6.8, rArm: 5.7, rElb: 4.4, rFore: 5, rWri: 3.2, rThi: 8.5, rKnee: 5.6, rCalf: 5.9, neck: 6.4, fist: 1.2, head: 1.1, def: .2 }),
  outfit: { sleeve: 1, slvW: 1.12, legW: 1.12, cuff: 1.4, shoe: 'sneaker', hem: -.2 },
  pals: [
    { skin: '#cf9668', hair: '#8a8078', shirt: '#9a1226', trim: '#f5a81c', zip: '#f5a81c', pants: '#9a1226', shoe: ['#f4f4f6', '#9a1226'] },
    { skin: '#cf9668', hair: '#8a8078', shirt: '#1f4a34', trim: '#f0e6c8', zip: '#f0e6c8', pants: '#1f4a34', shoe: ['#f4f4f6', '#1f4a34'] },
  ],
  chains: [], idle: { py: 45.6, lean: 2, bend: 3, nhx: 5, nhy: 17, fhx: 27, fhy: 8, nt: 'open', ft: 'open' },
  ...KUMAS.esofman([-.6], (c, A, T, u) => {
    onChest(c, A, clamp(u + .5, -.8, .8), .6, k => {                       // arma: B harfi ve dört yıldız
      k.fillStyle = '#f5a81c'; for (let i = 0; i < 4; i++) { const x = -4.2 + i * 2.8, y = -6.6 - (i % 3 ? .9 : 0); k.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, r = j % 2 ? .6 : 1.4; k.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } k.fill(); }
      circ(k, 0, 0, 5); k.fillStyle = '#f6f2ea'; k.fill(); k.lineWidth = .9; k.strokeStyle = OUT; k.stroke(); chestText(k, 'B', 7.4, 'italic 900 $ Kanit, Impact, sans-serif', '#9a1226', '#f5a81c', .9, .3);
    });
  }),
  quotes: ['Cigcig sönmeden bitti iş, cürüm.', 'Kalk, üstünü silkele, cürüm.', 'Kötü bir şey yapmadın, denk geldin, cürüm.'],
  ending: ['Bigo kupayı aldı, içine zazayı koydu.', 'Nereye gittiğini soran oldu. “Buralardayım, cürüm” dedi.', 'Ertesi gün kimse adresini bilmiyordu. Kupa kafenin rafında, hafif tütüyor.'],
});
HEADS.bigo = {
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

/* ================= REMİ: sıska metalci, ters şapka ================= */
CHARS.push({
  id: 'remi', name: 'REMİ', full: 'REMİ', nick: 'TARAFSIZ', cm: 181, kg: 62, build: 'SISKA', about: 'Kimsenin tarafında değil. Bir şarkılık vakti var.',
  body: BODY({ sh: 11, chest: 9.6, waist: 7.4, hip: 7.8, delt: 4.2, rArm: 3.3, rElb: 2.7, rFore: 3.1, rWri: 2.2, rThi: 5.7, rKnee: 4, rCalf: 4.1, rAnk: 2.6, neck: 3.5, fist: .98, head: 1.02 }),
  outfit: { sleeve: .72, slvW: 2, legW: 1.4, cuff: 1.75, shoe: 'sneaker', hem: -.3 },
  pals: [
    { skin: '#ecc19c', hair: '#b88a50', shirt: '#17171c', trim: '#f0f0f2', print: '#d8202c', pants: '#1d1d24', cap: '#1a2440', band: '#d8202c', shoe: ['#17171c', '#f4f4f6'] },
    { skin: '#ecc19c', hair: '#b88a50', shirt: '#e8e6e0', trim: '#17171c', print: '#d8202c', pants: '#3a4258', cap: '#5a1420', band: '#f0f0f2', shoe: ['#f4f4f6', '#17171c'] },
  ],
  chains: [{ id: 'b', at: [-26, 0], n: 5, seg: 25, dx: -2.4 }, { id: 'f', at: [39, 0], n: 4, seg: 19, dx: 0 }, { id: 'n', at: [-20, 12], n: 4, seg: 23, dx: -.6 }],
  idle: { lean: 0, bend: 4, head: 2, nhx: 5, nhy: 19, fhx: 23, fhy: 11, nt: 'open' },
  torsoArt(c, A, T) {
    const p = A.pal, t = tone(p.shirt), u = chestU(A.p); flood(c, t.b); folds(c, T, { s: t.h }, .5);
    onChest(c, A, u, .52, k => {                                           // baskı: beyaz el yazısı çizgisi, altında kırmızı harf karalaması
      k.lineCap = k.lineJoin = 'round'; k.strokeStyle = p.trim; k.lineWidth = 1; k.beginPath(); k.moveTo(-7.4, -2.4); k.bezierCurveTo(-5.6, -8, -4, -7, -4.8, -3); k.bezierCurveTo(-3, -6, -2, -5.4, -2.2, -3); k.bezierCurveTo(-.6, -6.4, .8, -5.4, .6, -3); k.bezierCurveTo(2, -5.6, 3.2, -5, 3, -3.2); k.quadraticCurveTo(5, -3, 7.6, -6); k.stroke();
      k.strokeStyle = p.print; k.lineWidth = 1.15; for (const x of [-4.6, 0, 4.6]) { line(k, x - 1.7, 0, x + 1.7, 0); line(k, x, -1.2, x, 4.6); line(k, x - 1.6, 2.2, x + 1.6, 2.2); line(k, x, 2.4, x + (x ? -1.6 : 1.6), 4.8); }
    });
  },
  collar(c, A, T) { crew(c, A, T, A.pal.shirt, .89); },
  legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .7; line(c, 0, 1, L, .6); c.globalAlpha = 1; },
  quotes: ['İyi çaldın. Ben daha iyi çaldım.', 'Kişisel bir şey değildi. Hiçbir şey kişisel değil.', 'Kablomun üstünden kalkar mısın?'],
  ending: ['Remi kupayı alıp amfinin üstüne koydu.', 'Kupa titreşimden düştü. Kaldırmadı.', 'Cumartesi yine çalıyor. Kim gelirse gelsin.'],
});
{
  const face = facePath({ jx: -14, jy: 22, cx: 19, cw: 7, cy: 52, mx: 31, kx: 34, bx: 33, fx: 30, sx: -34 });
  const yan = new Path2D('M-6,-30 C-12,-16 -11,2 -10,18 L-33,24 C-47,8 -50,-16 -44,-32 Z');
  const kubbe = new Path2D('M43,-24 C42,-62 16,-74 -10,-70 C-38,-66 -51,-44 -47,-16 C-20,-26 12,-31 43,-24 Z'), sip = new Path2D('M-40,-24 C-54,-28 -80,-22 -86,-9 C-70,-9 -54,-8 -43,-7 Z');
  HEADS.remi = {
    // hairTube genişlikleri zincirin nokta sayısıyla (n + 1) aynı uzunlukta olmalı, yoksa saç yarıda kesilir
    back(c, A) { const n = ch0(A, 'b', [[-26, 0], [-29, 25], [-31, 50], [-33, 75], [-34, 100], [-35, 124]]); hairTube(c, [[-14, -18], ...n], [16, 21, 23, 23, 21, 16, 4], tone(A.pal.hair), { dark: 1, wave: 7 }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), k = tone(A.pal.cap), f = ch0(A, 'f', [[40, 0], [42, 19], [42, 38], [41, 57], [40, 76]]);
      hairTube(c, f, [5, 7, 7.4, 6, 2], h, { wave: 3, str: [-.3, .4] });
      drawFaceBase(c, face, t, [-18, 3, .9]);
      drawFace(c, A, {
        iris: '#6a8a9a', brow: mix(A.pal.hair, '#4a2c14', .5), bth: 3.8, nose: 1.02, hook: 1.2, lid: .72, bearded: 1, map: { fight: 'flat' }, eN: [6.5, -3, 15, 10], eF: [27.4, -3, 10.6, 9.6],
        beard: c => {                                                      // ince bıyık, çenede küçük keçi sakal
          const b = tone(mix(A.pal.hair, '#5a3418', .45)); c.fillStyle = b.b; c.strokeStyle = b.l; c.lineWidth = 1.1;
          for (const d of ['M13,43 C13,50 15,57 20,57 C26,57 29,50 28.6,42 C25,40.6 17,40.6 13,43 Z', 'M21,20.6 C14,20 7,23 4,29.6 C9,28 14,26.8 20.4,26.2 C26,26.6 29,27.4 32.6,29.4 C32,24 28,20.8 21,20.6 Z']) { const p = new Path2D(d); c.fill(p); c.stroke(p); }
        },
      });
      hairFill(c, yan, h, [['M-12,-24 C-20,-8 -20,8 -20,22', 0, 2.6], ['M-26,-24 C-34,-8 -32,8 -30,22', 1, 2.6]]);
      const n = ch0(A, 'n', [[-20, 12], [-20, 35], [-20, 58], [-20, 81], [-20, 104]]); hairTube(c, [[-22, -8], ...n], [10, 13, 15, 14, 11, 3], h, { wave: 5, ph: 1 });
      // lacivert şapka ters: siperlik arkada, ayar bandı alında kırmızı
      for (const p of [sip, kubbe]) { c.strokeStyle = OUT; c.lineWidth = HW * 2; c.stroke(p); c.fillStyle = p === sip ? k.s : k.b; c.fill(p); }
      c.save(); c.clip(kubbe); c.strokeStyle = k.h; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-2, -74); c.quadraticCurveTo(-16, -50, -14, -20); c.stroke(); dot(c, k.h, -2, -72, 3); c.restore();
      c.fillStyle = t.b; c.strokeStyle = OUT; c.lineWidth = 3; c.beginPath(); c.moveTo(6, -29); c.quadraticCurveTo(22, -52, 38, -27); c.quadraticCurveTo(22, -31, 6, -29); c.fill(); c.stroke();   // bandın üstündeki açıklık
      for (const [w, col] of [[7.4, OUT], [4, A.pal.band]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(2, -28); c.quadraticCurveTo(22, -31, 41, -25); c.stroke(); }
    },
  };
}
for (const o of CHARS.slice(-2)) CH[o.id] = o;

/* Güç ve enerji kilodan geliyor; denge yalnızca def ve hızla ayarlandı (araclar/denge.html) */
Object.assign(STATS, {
  bigo: { wf: 3.9, wb: 3.1, jx: 5.9, def: .93, bob: [.08, .7], bars: [5, 6] },
  remi: { wf: 4.9, wb: 4.2, jx: 7.3, def: 1.18, bob: [.1, .8], bars: [9, 6] },
});
Object.assign(AIP, {
  bigo: { near: ['sp2', 90, 230], sup: [120, 620] },
  remi: { rush: ['sp2', 140, 340], sup: [60, 230], keep: 1 },
});

Object.assign(MOVES, {
  bigo: {
    sp1: { name: 'CİGCİG HALKASI', desc: 'Cigcigden bir nefes, ağzından kocaman bir duman halkası.', dur: 50, proj: 1, step(f, t, W) {
      if (t < 15) { f.use({ py: 47, lean: -6, head: -8, nhx: 5, nhy: 18, fhx: 13, fhy: -12, ft: 'grab', ex: 'smirk' }, .4); f.over = zazaAgiz; }
      if (t === 15) { f.over = zazaEl; W.fire(f, 'halka', { x: f.x + f.dir * 78, y: f.y - f.H * .74 }); f.voice('ha'); Audio2.sfx('air'); } if (t >= 15 && t < 36) f.use({ py: 45, lean: 12, head: 4, nhx: 2, nhy: 20, fhx: 16, fhy: 16, ft: 'grab', ex: 'shout' }, .5); } },
    sp2: { name: 'DUMANALTI', desc: 'Dibindekinin yüzüne iki nefes üfler. İkincisi yere serer.', dur: 56, step(f, t, W) {
      const uf = (a, i, d) => { if (t === a) { f.voice(i ? 'growl' : 'ha'); Audio2.sfx('air'); f.vx = f.dir * 7; if (!W.headless) for (let k = 0; k < 12; k++) FX.add({ k: 'puff', x: f.x + f.dir * rnd(40, 80), y: f.y - f.H * rnd(.66, .9), vx: f.dir * rnd(3, 9), vy: rnd(-2, 2), r: rnd(16, 34), col: pick(['#8ab87a', '#c4dcae', '#e6f0d8']), life: 34 }); } if (t === a + 8) f.vx = 0;
        if (t >= a && t < a + 13) { f.use({ py: 43, px: 4, lean: 18, head: 10, nhx: -4, nhy: 22, fhx: 14, fhy: 18, ft: 'grab', ex: 'shout', nfx: -19, ffx: 17 }, .6); if (t < a + 8) f.strike({ x0: 0, x1: 150, y0: f.H * .35, y1: f.H, dmg: d, st: 24, bs: 16, kb: i ? 10 : 2.5, id: 1 + i, ...(i ? { kd: 1, vx: 8, vy: 8 } : {}) }); } };
      f.over = zazaEl; if (t < 12) { f.use({ py: 47, lean: -8, head: -10, nhx: 4, nhy: 20, fhx: 13, fhy: -13, ft: 'grab', ex: 'smirk' }, .4); f.over = zazaAgiz; } uf(12, 0, 46); uf(26, 1, 78); } },
    su: { name: 'ZAZA BULUTU', desc: 'Cigcigi dibine kadar çeker, bütün sokağa üfler.', dur: 92, step(f, t, W) {
      if (t < 30) { f.use({ py: 48, lean: -8, head: -10, nhx: 4, nhy: 22, fhx: 13, fhy: -13, ft: 'grab', ex: 'smirk' }, .3); f.over = zazaAgiz; f.inv = 2; if (t === 4) Audio2.sfx('charge'); }
      if (t === 30) { f.over = null; W.fire(f, 'zaza', { x: f.x + f.dir * 90 }); f.voice('growl'); Audio2.sfx('air'); W.shake(5, 30); } if (t >= 30) f.use({ py: 45, lean: 18, head: 8, nhx: 2, nhy: 20, fhx: 22, fhy: 16, ex: 'shout' }, .4); } },
  },
  remi: {
    sp1: { name: 'FEEDBACK', desc: 'Amfiyi kökler, cızırtı yerden gider. Üstünden atla.', dur: 48, proj: 1, step(f, t, W) {
      f.mid = strapGuitar; if (t < 14) f.use({ py: 45, lean: -8, head: -8, nhx: -4, nhy: 10, fhx: 25, fhy: 12, ft: 'grab', ex: 'grit' }, .4);
      if (t === 14) { W.fire(f, 'feedback', { x: f.x + f.dir * 80, y: FLOOR - 46 }); Audio2.sfx('chug'); W.shake(4, 10); } if (t >= 14) f.use({ py: 43, lean: 12, head: 18, nhx: 2, nhy: 26, fhx: 25, fhy: 13, ft: 'grab', ex: 'shout', nfx: -18, ffx: 17 }, .6); } },
    sp2: { name: 'STAGE DIVE', desc: 'Kendini seyirciye bırakır. Seyirci sensin.', dur: 140, step(f, t, W) {
      if (t < 9) f.use('squat', .45); if (t === 9) { f.vy = 10; f.vx = 9.2 * f.dir; f.h = 1; f.grav = .6; f.voice('shout'); Audio2.sfx('whooshH'); }
      if (t > 9 && f.h > 0) { f.use({ py: 46, rot: 62, lean: 6, head: -24, nhx: 30, nhy: -24, fhx: 34, fhy: -20, nfx: -6, nfy: 4, nfa: 40, ffx: 6, ffy: 10, ffa: 40, nt: 'horns', ft: 'horns', ex: 'shout' }, .5); if (!f.conn) f.strike({ x0: -20, x1: 126, y0: 20, y1: 190, dmg: 128, st: 23, bs: 16, kb: 10, id: 1, kd: 1, vx: 8, vy: 8 }); else f.vx *= .9; if (t % 3 === 0 && !W.headless) ghostOf(f, '#e0384a'); }
      if (t > 11 && f.h <= 0) { if (!f.lt) { f.lt = t; f.vx = 0; Audio2.sfx('land'); } f.use('land', .5); if (t - f.lt > 15) f.endMove(); } } },
    su: { name: 'SON ŞARKI', desc: 'Konser biter, gitar yere iner.', dur: 112, step(f, t, W) {
      if (t < 34) { f.mid = strapGuitar; const k = Math.sin(t * 1.4); f.use({ py: 44, lean: -4, head: t % 12 < 6 ? -10 : 16, nhx: 1, nhy: 24 + k * 3, fhx: 25, fhy: 11, ft: 'grab', ex: 'shout', nfx: -18, ffx: 17 }, .5); f.inv = 2; if (t === 6) Audio2.sfx('solo'); }
      if (t >= 34 && t < 48) { f.mid = null; f.use({ ...P.heave, nt: 'grab' }, .4); f.over = gitarBalta(2.6); f.inv = 2; if (t === 36) f.vx = f.dir * 11; if (t === 47) f.vx = 0; }
      if (t === 48) { f.voice('growl'); Audio2.sfx('whooshH'); } if (t >= 48 && t < 62) { f.use({ ...P.toss, nt: 'grab', ft: 'grab' }, .7); f.over = gitarBalta(3.6); if (t < 57) f.strike({ x0: -10, x1: 190, y0: 0, y1: f.H * 1.1, dmg: 230, st: 30, bs: 22, kb: 13, id: 1, kd: 1, vx: 9, vy: 12, su: 1, mg: 0 }); }
      if (t === 52) { W.shake(14, 24); Audio2.sfx('powerchord'); Audio2.sfx('slam'); FX.junk(f.x + f.dir * 120, FLOOR - 10, 12, ['#b5381e', '#7a4a24', '#17171c']); FX.ring(f.x + f.dir * 120, FLOOR - 6, { col: '#ffd23a', r1: 260, w: 18 }); W.fire(f, 'feedback', { x: f.x + f.dir * 150, y: FLOOR - 70, dmg: 110, h: 140, w: 90, vx: 12, su: 1, kd: 1, mg: 0 }); }
      if (t >= 62) f.use({ py: 47, lean: -4, head: -6, nhx: -4, nhy: 26, fhx: 18, fhy: -24, ft: 'horns', ex: 'flat' }, .3); } },
  },
});
Object.assign(WIN, {
  bigo(f, t) { f.use({ py: 48.6, lean: -3, nhx: 4, nhy: 22, fhx: t % 90 < 40 ? 13 : 24, fhy: t % 90 < 40 ? -12 : 10, ft: 'grab', ex: 'smirk' }, .2); f.over = t % 90 < 40 ? zazaAgiz : zazaEl; if (t === 6) f.voice('laugh'); },
  remi(f, t) { const k = Math.sin(t * 1.1); f.mid = strapGuitar; f.use({ py: 46, lean: -3, head: 8 + Math.sin(t * .35) * 16, nhx: 1, nhy: 24 + k * 2.4, fhx: 25, fhy: 12 + Math.sin(t * .2) * 3, ft: 'grab', ex: t % 100 < 60 ? 'flat' : 'shout', nfx: -14, ffx: 13 }, .5); if (t === 4) Audio2.sfx('chug'); },
});
