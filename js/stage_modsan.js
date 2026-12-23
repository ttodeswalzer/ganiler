'use strict';
/* GANİLER — harita 3: MODSAN SANAYİ SİTESİ
   Her yer garaj kapısı. Hepsi kafasına göre açılıp kapanır. */
{
  const AMB = ['#6a4a3a', .12], OL = '#231a22', RR = (R, a, b) => a + R() * (b - a);

  /* ---------- kepenk ---------- */
  function shutter(c, w, h, col, o = {}) {          // kapalı kepenk (w x h), sol üst 0,0
    const t = tone(col), R = seeded((w * 7 + h * 3 + col.charCodeAt(2) * 11) | 0), st = o.st || 11;
    c.fillStyle = col; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += st) { c.fillStyle = mix(col, '#1a1020', .34); c.fillRect(0, y + st - 3, w, 3); c.fillStyle = mix(col, '#fff6e0', .28); c.fillRect(0, y, w, 2.4); }
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(140,70,30,.28)'; oval(c, R() * w, R() * h, RR(R, 5, w * .12), RR(R, 4, 16), R()); c.fill(); }
    if (o.fn) o.fn(c, w, h); c.restore();
    c.fillStyle = mix(col, '#1a1020', .5); c.fillRect(0, h - 11, w, 11); c.fillStyle = '#d8c8a0'; c.fillRect(w / 2 - 13, h - 8, 26, 4); c.strokeStyle = OL; c.lineWidth = 2.4; c.strokeRect(0, 0, w, h);
  }
  const say = (s, col = '#fff', sz, y = .5, rot = 0) => (c, w, h) => txt(c, s, w / 2, h * y, sz || h * .2, { fill: col, max: w - 14, rot });
  const spray = (s, col, sz, rot = -.08, y = .5) => (c, w, h) => { txt(c, s, w / 2, h * y, sz, { fill: col, st: '#1a1420', sw: 7, max: w - 12, rot, it: 1 }); c.fillStyle = col; for (let i = 0; i < 4; i++) c.fillRect(w * (.25 + i * .16), h * y + sz * .3, 3, 10 + i * 7 % 18); };

  /* ---------- kapı içleri ---------- */
  const inBase = (c, w, h, a = '#3a3040', b = '#1c1622') => { c.fillStyle = vgrad(c, 0, h, a, b); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, h * .86, w, h * .14); };
  const IN = {
    weld(c, w, h) { inBase(c, w, h, '#2c3850', '#141a28'); for (let i = 0; i < 4; i++) bx(c, 12 + i * w * .22, 18, w * .17, 10 + i % 2 * 8, '#4a5a70', OL, 2); bx(c, w * .1, h * .62, w * .42, h * .26, '#6a7080', OL, 2.6); c.fillStyle = '#26324a'; c.beginPath(); c.moveTo(w * .56, h); c.quadraticCurveTo(w * .54, h * .5, w * .7, h * .46); c.quadraticCurveTo(w * .9, h * .46, w * .9, h); c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); rr(c, w * .6, h * .26, w * .17, h * .24, 10); c.fillStyle = '#3a3a44'; c.fill(); c.stroke(); bx(c, w * .6, h * .34, w * .1, h * .06, '#7af0ff', OL, 2); tube(c, [[w * .74, h * .56], [w * .6, h * .66], [w * .48, h * .6]], [10, 9, 6]); c.fillStyle = '#26324a'; c.stroke(); c.fill(); },
    lift(c, w, h) { inBase(c, w, h, '#8a6a3a', '#3a2a20'); bx(c, w * .1, h * .1, 12, h * .8, '#d8a020', OL, 2.4); bx(c, w * .84, h * .1, 12, h * .8, '#d8a020', OL, 2.4); c.save(); c.translate(w * .5, h * .5); car(c, w * .0021, '#2f6fa8', 1); c.restore(); bx(c, w * .12, h * .5, w * .76, 8, '#d8a020', OL, 2.4); },
    eyes(c, w, h) { c.fillStyle = '#0d0a12'; c.fillRect(0, 0, w, h); },
    door(c, w, h) { inBase(c, w, h, '#5a5464', '#2a2432'); let W = w, H = h, x = 0, y = 0; const q = ['#c8703a', '#3f8a7a', '#8a5aa0', '#d0a030']; for (let i = 0; i < 4; i++) { const nw = W * .74, nh = H * .78; x += (W - nw) / 2; y += H - nh; W = nw; H = nh; c.save(); c.translate(x, y); shutter(c, W, H, q[i], { st: 9 - i * 1.6 }); c.restore(); } },
    tools(c, w, h) { inBase(c, w, h, '#b08a58', '#5a3c2a'); c.strokeStyle = '#3a2a24'; c.lineWidth = 5; for (let i = 0; i < 7; i++) { const x = w * .1 + i * w * .085; line(c, x, h * .16, x, h * (.3 + i % 3 * .05)); dot(c, i % 2 ? '#c8ccd8' : '#d84a3a', x, h * .15, 5); } bx(c, w * .72, h * .1, w * .2, h * .32, '#f4ecd8', OL, 2.2); c.fillStyle = '#d84a3a'; c.fillRect(w * .73, h * .11, w * .18, h * .07); c.fillStyle = '#8a8478'; for (let i = 0; i < 12; i++) c.fillRect(w * .735 + (i % 4) * w * .044, h * (.22 + Math.floor(i / 4) * .055), w * .03, h * .03); bx(c, w * .06, h * .58, w * .6, 9, '#7a4a2a', OL, 2.4); for (let i = 0; i < 4; i++) bx(c, w * (.1 + i * .13), h * .58 - 20, 18, 20, ['#d84a3a', '#3a7ab0', '#d8a020', '#4a8a4a'][i], OL, 2, 3); tyre(c, w * .82, h * .82, 24); },
    tyres(c, w, h) { inBase(c, w, h, '#6a6470', '#2c2834'); for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) tyre(c, w * (.16 + i * .23), h * .9 - r * 24, 27, 1); },
    tea(c, w, h) { inBase(c, w, h, '#f0c070', '#a8683a'); bx(c, 6, h * .3, w - 12, 5, '#7a4a2a', OL, 2); for (let i = 0; i < 6; i++) teaGlass(c, 16 + i * (w - 30) / 5.4, h * .3, .8); c.save(); c.translate(w * .32, h * .86); bx(c, -19, -46, 38, 46, '#d8b050', OL, 2.4, 5); bx(c, -13, -66, 26, 20, '#e8c868', OL, 2.4, 5); bx(c, -25, -34, 8, 6, '#d8b050', OL, 2); c.restore(); },
    disco(c, w, h) { c.fillStyle = '#2a1050'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8ccd8'; c.lineWidth = 2; line(c, w / 2, 0, w / 2, h * .16); dot(c, '#d8e0f0', w / 2, h * .26, h * .1); c.strokeStyle = OL; c.lineWidth = 1.6; c.stroke(); for (let i = -2; i <= 2; i++) { line(c, w / 2 - h * .1, h * .26 + i * h * .035, w / 2 + h * .1, h * .26 + i * h * .035); line(c, w / 2 + i * h * .035, h * .16, w / 2 + i * h * .035, h * .36); } },
    store(c, w, h) { inBase(c, w, h, '#7a8a90', '#3a4048'); for (let r = 0; r < 3; r++) { bx(c, 6, h * (.3 + r * .27), w - 12, 6, '#5a4a40', OL, 2); for (let i = 0; i < 4; i++) bx(c, 12 + i * (w - 24) / 4, h * (.3 + r * .27) - 18 - (i * r) % 3 * 5, (w - 24) / 4 - 6, 18 + (i * r) % 3 * 5, ['#c88a4a', '#d8b070', '#a8683a'][(i + r) % 3], OL, 2); } },
  };
  function teaGlass(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-6, -20); c.quadraticCurveTo(-3, -11, -7, -5); c.quadraticCurveTo(-6, 0, 0, 0); c.quadraticCurveTo(6, 0, 7, -5); c.quadraticCurveTo(3, -11, 6, -20); c.closePath(); c.fillStyle = '#c84a1e'; c.fill(); c.strokeStyle = OL; c.lineWidth = 1.8; c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-5, -20, 10, 3.4); c.restore(); }

  /* ---------- Şahin ---------- */
  function car(c, s, col, wheels) {   // merkez, yan görünüş, burnu solda; birim ~ 340x120
    c.save(); c.scale(s, s); const t = tone(col); c.strokeStyle = OL; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-172, -20); c.lineTo(-170, -58); c.lineTo(-92, -66); c.lineTo(-52, -112); c.lineTo(62, -114); c.lineTo(100, -70); c.lineTo(170, -64); c.lineTo(174, -20); c.lineTo(136, -14); c.lineTo(-136, -14); c.closePath(); c.fillStyle = col; c.fill(); c.stroke();
    c.fillStyle = t.s; c.fillRect(-168, -34, 338, 17); c.fillStyle = t.h; c.fillRect(-160, -58, 320, 4);
    fillPoly(c, '#5a7a94', [-82, -66, -46, -105, 2, -106, 2, -66]); c.stroke(); fillPoly(c, '#5a7a94', [10, -66, 10, -106, 56, -107, 86, -68]); c.stroke(); fillPoly(c, 'rgba(255,255,255,.35)', [-62, -68, -34, -102, -20, -102, -44, -68]); fillPoly(c, 'rgba(255,255,255,.35)', [22, -68, 30, -103, 42, -103, 36, -68]);
    c.lineWidth = 2.6; line(c, 6, -66, 6, -16); line(c, -90, -64, -86, -16); line(c, 94, -68, 92, -16); bx(c, -30, -54, 16, 5, '#c8ccd8', OL, 2, 2); bx(c, 62, -54, 16, 5, '#c8ccd8', OL, 2, 2);
    bx(c, -180, -30, 16, 12, '#2a2630', OL, 2.6, 3); bx(c, 166, -30, 16, 12, '#2a2630', OL, 2.6, 3); bx(c, -173, -54, 9, 16, '#ffe9a0', OL, 2.6, 2); bx(c, 164, -58, 9, 18, '#d8302a', OL, 2.6, 2); c.fillStyle = '#d8302a'; c.fillRect(-160, -40, 320, 3);
    for (const x of [-108, 110]) { c.beginPath(); c.arc(x, -14, 35, Math.PI, 0); c.closePath(); c.fillStyle = '#1a141c'; c.fill(); c.lineWidth = 3; c.stroke(); if (wheels & (x < 0 ? 2 : 1)) { tyre(c, x, -8, 27); } } c.restore();
  }

  /* ---------- gökyüzü ve uzak bloklar ---------- */
  function far(c, W) {
    const R = seeded(41); c.fillStyle = '#b8a08a'; for (let x = -PAD; x < W + PAD;) { const w = RR(R, 50, 110), h = RR(R, 60, 170); bx(c, x, 400 - h, w, h + 40, mix('#c4ac92', '#a89486', R()), '#8a766c', 1.8); for (let r = 0; r < h / 22 - 1; r++) for (let i = 0; i < w / 18 - 1; i++) { c.fillStyle = 'rgba(80,64,70,.45)'; c.fillRect(x + 8 + i * 18, 410 - h + r * 22, 9, 11); } x += w; }
    // cami + direkler + vinç
    c.fillStyle = '#9a8478'; c.beginPath(); c.arc(860, 330, 42, Math.PI, 0); c.fill(); c.fillRect(812, 330, 96, 80); c.fillRect(920, 200, 9, 200); c.fillRect(915, 262, 19, 5); fillPoly(c, '#9a8478', [918, 200, 931, 200, 924.5, 176]); c.strokeStyle = '#8a6a50'; c.lineWidth = 7; line(c, 300, 400, 300, 120); line(c, 160, 140, 480, 140); c.lineWidth = 2.6; line(c, 300, 100, 160, 140); line(c, 300, 100, 480, 140); line(c, 430, 140, 430, 230); bx(c, 418, 230, 24, 16, '#c8803a', '#6a4a3a', 2);
  }
  function mid(c, W) {                // arkadaki blok: sıra sıra garaj kapısı
    const R = seeded(77), cl = ['#7a96a8', '#a89a5a', '#8a6a5a', '#6a8a7a', '#b07a4a', '#8a8490', '#5a7090']; bx(c, -PAD, 212, W + PAD * 2, 340, '#cdbda4', OL, 2.4); c.fillStyle = '#b4a28c'; for (let r = 0; r < 4; r++) c.fillRect(-PAD, 292 + r * 84, W + PAD * 2, 8);
    bx(c, -PAD, 202, W + PAD * 2, 14, '#a08c78', OL, 2.4);
    for (let r = 0; r < 4; r++) for (let x = -30, i = 0; x < W + PAD; x += 92, i++) { const y = 222 + r * 84; if (R() < .12) { bx(c, x, y, 78, 68, '#2a2430', OL, 2); c.fillStyle = '#ffd070'; c.fillRect(x + 30, y + 10, 18, 4); c.save(); c.translate(x, y); shutter(c, 78, 26, cl[Math.floor(R() * 7)], { st: 7 }); c.restore(); } else { c.save(); c.translate(x, y); shutter(c, 78, 68, cl[Math.floor(R() * 7)], { st: 7 }); c.restore(); } if (R() < .3) { c.fillStyle = '#e8e0d0'; c.fillRect(x + 18, y - 6, 42, 9); c.fillStyle = '#b8483a'; c.fillRect(x + 22, y - 4, 34, 4); } }
    c.fillStyle = 'rgba(232,214,184,.36)'; c.fillRect(-PAD, 200, W + PAD * 2, 350);
  }

  // Ana sıra: [x, y, genişlik, yükseklik, renk, iç, yazı, periyot, faz, bekleme, açıklık]
  const UP = 74, UH = 122, GY = 318, GH = 224;
  const DO = [
    [-24, GY, 206, GH, '#3f78a8', 'tools', say('0532 GANİ USTA', '#fff', 23, .42), 900, 60, 260, .92],
    [214, GY, 214, GH, '#c8703a', 'weld', spray('GANİLER', '#ffe04a', 50), 760, 420, 420, .74],
    [956, GY, 214, GH, '#8f949e', 'lift', (c, w, h) => { say('GARAJ ÖNÜNE', '#c8202c', 23, .36)(c, w, h); say('PARK ETMEYİN', '#c8202c', 23, .47)(c, w, h); }, 1040, 300, 380, .9],
    [1204, GY, 200, GH, '#4a8a5a', 'eyes', say('7/24 AÇIK', '#fff4c0', 34, .44), 820, 700, 200, .5],
    [1438, GY, 214, GH, '#b8393a', 'tyres', spray('OFFF', '#7af0d0', 58, .06), 980, 120, 360, .95],
    // üst kat: nereye açıldığı belli olmayan kapılar
    [-14, UP, 124, UH, '#a89a4a', 'door', say('A-7', '#2a2030', 34), 700, 500, 260, 1], [142, UP, 124, UH, '#6a8aa0', 'store', say('KİRALIK', '#ffe04a', 25), 1100, 300, 200, .9], [298, UP, 124, UH, '#b0583a', 'eyes', null, 640, 100, 160, .55],
    [966, UP, 118, UH, '#5a7a8a', 'store', null, 880, 640, 220, .8], [1116, UP, 118, UH, '#c89a3a', 'disco', say('DEPO', '#2a2030', 32), 780, 200, 340, 1], [1266, UP, 118, UH, '#7a5a80', 'door', null, 930, 420, 220, 1], [1416, UP, 118, UH, '#5a8a6a', 'eyes', say('B-12', '#fff', 32), 710, 560, 180, .6], [1566, UP, 118, UH, '#a86a4a', 'tools', null, 990, 30, 260, .9],
  ].map(a => ({ x: a[0], y: a[1], w: a[2], h: a[3], col: a[4], in: a[5], fn: a[6], per: a[7], ph: a[8], hold: a[9], mx: a[10] }));
  const dop = (d, t) => { const q = (t + d.ph) % d.per; return q < 60 ? easeIO(q / 60) * d.mx : q < 60 + d.hold ? d.mx : q < 120 + d.hold ? (1 - easeIO((q - 60 - d.hold) / 60)) * d.mx : 0; };

  function block(c, x0, x1, col, name) {
    const R = seeded(x0 + 99); bx(c, x0, 30, x1 - x0, 512, col, OL, 3.4); c.fillStyle = mix(col, '#fff2d8', .3); c.fillRect(x0 + 2, 32, x1 - x0 - 4, 12); bx(c, x0 - 8, 14, x1 - x0 + 16, 18, mix(col, '#5a3a40', .45), OL, 3);
    c.fillStyle = 'rgba(90,50,40,.16)'; for (let i = 0; i < 22; i++) { const x = RR(R, x0 + 6, x1 - 20); c.fillRect(x, 44, RR(R, 3, 12), RR(R, 20, 150)); } bx(c, x0, 206, x1 - x0, 14, mix(col, '#5a3a40', .3), OL, 2.6); c.fillStyle = 'rgba(40,20,30,.2)'; c.fillRect(x0 + 2, 221, x1 - x0 - 4, 9);
    if (name) { c.save(); c.translate(name[1], 50); c.restore(); }
  }
  function street(c, W) {
    block(c, -PAD - 20, 566, '#dcc498'); block(c, 922, W + PAD + 20, '#c8c4b4');
    for (const d of DO) { bx(c, d.x - 9, d.y - 9, d.w + 18, d.h + 9, '#7a746c', OL, 3); bx(c, d.x - 9, d.y - 24, d.w + 18, 18, '#a8a294', OL, 2.6, 3); c.fillStyle = '#14101a'; c.fillRect(d.x, d.y, d.w, d.h); }
    sig(c, 'OTO ELEKTRİK', -30, 234, 218, 50, { bg: '#f4c418', fg: '#1a1a2a', size: 34 }); fillPoly(c, '#d8202a', [178, 240, 166, 262, 176, 262, 168, 280, 188, 254, 178, 254, 186, 240]);
    sig(c, 'KAPORTA · BOYA', 208, 234, 226, 50, { bg: '#1e4f9a', fg: '#fff', in: '#fff', size: 32 }); sig(c, 'EGZOZCU', 950, 234, 226, 50, { bg: '#c8202c', fg: '#fff', in: '#ffe07a', size: 38 }); sig(c, 'ROT & BALANS', 1198, 234, 212, 50, { bg: '#1a7a4a', fg: '#fff', size: 32 }); sig(c, 'LASTİKÇİ', 1432, 234, 226, 50, { bg: '#1d1a24', fg: '#ffd21e', in: '#ffd21e', size: 33 });
    sig(c, 'A BLOK', 448, 92, 100, 34, { bg: '#fff', fg: '#1e4f9a', size: 26 }); sig(c, 'B BLOK', 1566, 92, 100, 34, { bg: '#fff', fg: '#1e4f9a', size: 26 });
    // ara duvar: çay ocağı büfesi (mini kepenkli)
    bx(c, 450, 296, 104, 246, '#8a5a3a', OL, 3.4); bx(c, 440, 280, 124, 20, '#b8393a', OL, 3, 3); sig(c, 'ÇAY OCAĞI', 452, 304, 100, 26, { bg: '#fff4d8', fg: '#a8202a', size: 18 }); bx(c, 458, 340, 88, 98, '#14101a', OL, 3); bx(c, 446, 438, 112, 12, '#c89a5a', OL, 3, 2); for (let i = 0; i < 3; i++) bx(c, 456 + i * 31, 456, 28, 80, '#a06a42', OL, 2);
    c.strokeStyle = OL; c.lineWidth = 10; line(c, 440, 60, 440, 540); c.strokeStyle = '#a89888'; c.lineWidth = 5; line(c, 440, 60, 440, 540);
    // site girişi kemeri
    for (const x of [582, 890]) { bx(c, x, 150, 26, 392, '#5a6478', OL, 3); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 4, 152, 5, 388); bx(c, x - 7, 512, 40, 30, '#8a8478', OL, 3); for (let y = 482; y < 512; y += 15) { fillPoly(c, '#f4c418', [x + 1, y, x + 25, y - 8, x + 25, y, x + 1, y + 8]); } }
    c.save(); c.translate(0, 78);        // tabela can çubuklarının altında kalsın
    c.beginPath(); c.moveTo(566, 112); c.quadraticCurveTo(749, 34, 932, 112); c.lineTo(932, 182); c.lineTo(566, 182); c.closePath(); c.fillStyle = '#1e4f9a'; c.fill(); c.strokeStyle = OL; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(574, 117); c.quadraticCurveTo(749, 43, 924, 117); c.lineTo(924, 175); c.lineTo(574, 175); c.closePath(); c.stroke(); txt(c, 'MODSAN', 749, 106, 54, { fill: '#ffd21e', st: '#0d2448', sw: 8 }); txt(c, 'SANAYİ SİTESİ', 749, 153, 32, { fill: '#fff', max: 330 }); c.restore();
    // çatıdakiler
    for (const [x, s] of [[60, 1], [330, .8], [1010, .9], [1500, 1]]) { c.save(); c.translate(x, 14); c.scale(s, s); c.strokeStyle = OL; c.lineWidth = 4; line(c, 0, 0, 0, -18); c.beginPath(); c.arc(8, -30, 20, .5, 3.3); c.closePath(); c.fillStyle = '#e0dcd4'; c.fill(); c.stroke(); line(c, 4, -26, 18, -40); c.restore(); }
    // bacadan borular, AC
    for (const x of [462, 1590]) { bx(c, x, 158, 44, 30, '#ece6d8', OL, 2.4, 3); circ(c, x + 16, 173, 11); c.fillStyle = '#b8b0a8'; c.fill(); c.stroke(); }
    c.strokeStyle = OL; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-PAD, 22); c.quadraticCurveTo(300, 60, 590, 96); c.moveTo(912, 96); c.quadraticCurveTo(1200, 40, W + PAD, 26); c.stroke();
  }
  function props(c) {
    // varil + lastikler
    const bar = (x, y, q, s) => { bx(c, x - 25, y - 78, 50, 78, q, OL, 3, 4); c.fillStyle = mix(q, '#1a1020', .35); c.fillRect(x + 8, y - 76, 15, 74); c.strokeStyle = OL; c.lineWidth = 2.6; for (const d of [-54, -26]) line(c, x - 25, y + d, x + 25, y + d); oval(c, x, y - 78, 25, 6); c.fillStyle = mix(q, '#fff2d8', .3); c.fill(); c.stroke(); txt(c, s, x - 3, y - 38, 13, { fill: '#fff', max: 40 }); };
    bar(26, 548, '#2f6a9a', 'YAĞ'); bar(72, 553, '#c84a2a', 'YANIK'); for (let i = 0; i < 4; i++) tyre(c, 128 + (i % 2) * 5, 540 - i * 24, 30, 1);
    // motor vinci
    c.save(); c.translate(414, 552); c.strokeStyle = OL; c.lineWidth = 14; line(c, -56, 0, 40, 0); line(c, -36, 0, -36, -186); line(c, -36, -186, 40, -168); c.strokeStyle = '#d8a020'; c.lineWidth = 8; line(c, -56, 0, 40, 0); line(c, -36, 0, -36, -186); line(c, -36, -186, 40, -168); c.strokeStyle = OL; c.lineWidth = 3; line(c, 38, -166, 38, -132); bx(c, 10, -134, 58, 44, '#8a8c98', OL, 3, 4); bx(c, 16, -146, 46, 13, '#c84a2a', OL, 2.6, 2); for (let i = 0; i < 4; i++) bx(c, 14 + i * 13, -90, 9, 12, '#5a5c68', OL, 2); circ(c, 8, -106, 10); c.fillStyle = '#5a5c68'; c.fill(); c.stroke(); c.restore();
    // krikodaki Şahin
    c.save(); c.translate(1076, 536); c.rotate(-.05); car(c, 1, '#e8e2d2', 1); fillPoly(c, '#d8d2c2', [-96, -66, -160, -130, -152, -136, -86, -70]); c.strokeStyle = OL; c.lineWidth = 3.4; c.stroke(); c.restore(); fillPoly(c, '#d8302a', [952, 552, 990, 552, 978, 520, 964, 520]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); txt(c, '34 GANİ 61', 1212, 494, 12, { fill: '#1a1420', max: 50 }); tyre(c, 900, 528, 27); tyre(c, 1318, 540, 28, 1); tyre(c, 1322, 516, 28, 1);
    // tüpler, kompresör
    for (const [x, q] of [[1362, '#3a7ab0'], [1390, '#b8393a']]) { bx(c, x - 12, 430, 24, 120, q, OL, 3, 10); bx(c, x - 5, 416, 10, 16, '#c8a45a', OL, 2.4, 2); } c.save(); c.translate(1700, 552); rr(c, -46, -62, 92, 42, 20); c.fillStyle = '#c84a2a'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); bx(c, -20, -86, 42, 26, '#5a5c68', OL, 2.6, 3); tyre(c, -28, -10, 12); tyre(c, 28, -10, 12); c.restore();
    // köpek kulübesi (garaj kapılı)
    c.save(); c.translate(772, 550); bx(c, -48, -66, 96, 66, '#b8793a', OL, 3); fillPoly(c, '#a83038', [-60, -64, 0, -108, 60, -64]); c.strokeStyle = OL; c.lineWidth = 3.4; c.stroke(); c.fillStyle = '#14101a'; c.fillRect(-29, -52, 58, 52); txt(c, 'ŞAHİN', 0, -76, 15, { fill: '#fff4d0' }); c.restore();
    // çay masası
    c.save(); c.translate(652, 552); c.strokeStyle = OL; c.lineWidth = 7; line(c, -22, 0, -15, -46); line(c, 22, 0, 15, -46); bx(c, -32, -54, 64, 9, '#3a7ab0', OL, 3, 3); oval(c, 0, -57, 22, 5); c.fillStyle = '#d8dce4'; c.fill(); c.lineWidth = 2; c.stroke(); for (const x of [-12, 0, 12]) teaGlass(c, x, -57, .78); bx(c, 40, -28, 26, 7, '#b8793a', OL, 2.4, 2); c.lineWidth = 5; line(c, 43, -20, 41, 0); line(c, 63, -20, 65, 0); c.restore();
  }

  function ground(c, G) {
    const R = seeded(63); c.fillStyle = '#b0a596'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const w = 230, rows = G.rows(.2);
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w; g < G.R; g += w) { c.fillStyle = mix('#b8ac9c', '#9c9184', R()); c.beginPath(); c.moveTo(G.X(g, rows[i]), rows[i]); c.lineTo(G.X(g + w, rows[i]), rows[i]); c.lineTo(G.X(g + w, rows[i + 1]), rows[i + 1]); c.lineTo(G.X(g, rows[i + 1]), rows[i + 1]); c.fill(); }
    c.strokeStyle = '#6f655c'; c.lineWidth = 2.4; for (const y of rows) line(c, 0, y, G.W, y); for (let g = Math.floor(G.L / w) * w; g < G.R; g += w) line(c, G.X(g, FY0), FY0, G.X(g, G.y1), G.y1);
    // yağ lekeleri + gökkuşağı
    for (const [g, y, rx] of [[520, 612, 74], [930, 676, 110], [1330, 600, 66], [1560, 690, 90], [240, 694, 80], [1120, 566, 60]]) { const x = G.X(g, y), p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, k = RR(R, .7, 1.2); p.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * rx * .19 * k]); } smooth(c, p, true); c.fillStyle = 'rgba(38,28,34,.72)'; c.fill(); c.save(); smooth(c, p, true); c.clip(); for (const [q, d] of [['rgba(120,220,220,.35)', .5], ['rgba(220,120,220,.32)', .34], ['rgba(250,220,110,.32)', .18]]) { oval(c, x - rx * .2, y - rx * .02, rx * d, rx * .19 * d); c.fillStyle = q; c.fill(); } c.restore(); }
    // lastik izi, çatlaklar, somunlar
    for (const [y, a] of [[640, .24], [660, .24]]) { c.strokeStyle = `rgba(40,30,36,${a})`; c.lineWidth = 9; c.setLineDash([7, 4]); c.beginPath(); c.moveTo(G.X(300, y), y); c.bezierCurveTo(G.X(640, y + 10), y + 12, G.X(760, y - 24), y - 30, G.X(1250, y - 40), y - 46); c.stroke(); c.setLineDash([]); }
    c.strokeStyle = 'rgba(70,56,54,.8)'; c.lineWidth = 2; for (const [g, y] of [[700, 700], [1220, 630], [380, 600], [1500, 740]]) { let x = G.X(g, y), Y = y; c.beginPath(); c.moveTo(x, Y); for (let i = 0; i < 7; i++) { x += RR(R, 8, 30); Y += RR(R, -7, 6); c.lineTo(x, Y); } c.stroke(); }
    for (let i = 0; i < 46; i++) { const x = R() * G.W, y = RR(R, 556, 748), s = .5 + (y - 540) / 200; if (R() < .6) { c.fillStyle = '#6a6460'; circ(c, x, y, 4 * s); c.fill(); c.fillStyle = '#d8d0c4'; circ(c, x - .6, y - 1, 3 * s); c.fill(); c.fillStyle = '#4a4440'; circ(c, x - .6, y - 1, 1.3 * s); c.fill(); } else { c.strokeStyle = OL; c.lineWidth = 5 * s; line(c, x, y, x + 13 * s, y - 3 * s); c.strokeStyle = '#c8c4bc'; c.lineWidth = 2.4 * s; line(c, x, y, x + 13 * s, y - 3 * s); } }
    // ızgara ve çizgi
    c.fillStyle = '#4a4440'; c.fillRect(0, 548, G.W, 9); c.fillStyle = '#8a8278'; for (let x = 0; x < G.W; x += 13) c.fillRect(x, 549, 7, 7); c.strokeStyle = OL; c.lineWidth = 1.8; c.strokeRect(-4, 548, G.W + 8, 9); c.fillStyle = 'rgba(244,196,24,.75)'; for (let g = 100; g < 1900; g += 120) fillPoly(c, 'rgba(244,196,24,.7)', [G.X(g, 720), 720, G.X(g + 66, 720), 720, G.X(g + 66, 732), 732, G.X(g, 732), 732]);
    // yerdeki pense
    const g = c.createLinearGradient(0, FY0, 0, G.y1); g.addColorStop(0, 'rgba(70,40,40,.36)'); g.addColorStop(.28, 'rgba(255,230,170,.12)'); g.addColorStop(1, 'rgba(60,34,40,.32)'); c.fillStyle = g; c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }

  STAGES.modsan = {
    name: 'MODSAN SANAYİ SİTESİ', sub: 'Garaj önüne park etmeyin', music: 'modsan', col: '#ffc21e', amb: AMB,
    build() {
      const wrap = (w, h, fn, sc = LAY) => { const k = mkCanvas(w * sc, h * sc), c = k.getContext('2d'); c.scale(sc, sc); c.lineJoin = c.lineCap = 'round'; fn(c, w, h); return k; };
      return {
        sky: lay(.04, -PAD, 440, c => { c.fillStyle = vgrad(c, -PAD, 420, '#6fa3c4', '#a8c8cc', '#ecdcb4', '#f4d8a0'); c.fillRect(-PAD, -PAD, 1500, 490); const R = seeded(14); for (let i = 0; i < 9; i++) { const x = RR(R, -60, 1300), y = RR(R, 0, 200), s = RR(R, .7, 1.7); for (const [q, d] of [['#d8c8b8', 6], ['#fff6e4', 0]]) { c.fillStyle = q; for (const [a, b, r] of [[0, 0, 24], [30, -9, 30], [64, -3, 25], [92, 4, 16], [-24, 5, 15]]) { circ(c, x + a * s, y + b * s + d, r * s); c.fill(); } } } glow(c, 980, 90, 260, '#fff4c8', .8); }, 1),
        far: lay(.18, 60, 440, far, 1), mid: lay(.42, 190, 560, mid), st: lay(.72, -PAD, 560, street), pr: lay(.735, 340, 580, props), floor: flr(.72, ground),
        ins: DO.map(d => wrap(d.w, d.h, IN[d.in])), sh: DO.map(d => wrap(d.w, d.h, (c, w, h) => shutter(c, w, h, d.col, { fn: d.fn }))),
        tea: wrap(88, 98, IN.tea), teaS: wrap(88, 98, (c, w, h) => shutter(c, w, h, '#4a8a8a', { st: 8 })), dog: wrap(58, 52, (c, w, h) => shutter(c, w, h, '#8f949e', { st: 7 })),
        npc: [
          { skin: '#c98a62', hair: '#2a2220', mus: '#2a2220', top: '#2f5f9a', pants: '#2f5f9a', hat: 'cap', hatc: '#c8202c', belly: 9, sleeve: 2, arms: 'x', deco: (c, n, h, s) => { c.fillStyle = '#e8e0d0'; c.fillRect(6, n + 30, 14, 9); } },
          { skin: '#e8b48c', hair: '#4a2a1a', top: '#e8e0d0', pants: '#3a4a6a', h: 196, w: .86, keep: 0, prop: c => { c.strokeStyle = OL; c.lineWidth = 2; line(c, -14, 2, 0, -20); line(c, 14, 2, 0, -20); oval(c, 0, 4, 20, 5); c.fillStyle = '#d8dce4'; c.fill(); c.stroke(); for (const x of [-10, 0, 10]) teaGlass(c, x, 3, .62); } },
          { skin: '#d8986a', hair: '#5a4a44', beard: '#6a5a54', top: '#6a5a44', apron: '#8a5a34', pants: '#3a3a44', sleeve: 2, w: 1.1, prop: c => { c.rotate(.4); bx(c, -4, -30, 8, 44, '#c8ccd8', OL, 2.4, 2); circ(c, 0, -34, 9); c.fillStyle = '#c8ccd8'; c.fill(); c.stroke(); dot(c, '#6a5a44', 0, -38, 4.6); }, keep: 1 },
          { skin: '#e0a67e', hs: 'bald', hair: '#4a3a34', mus: '#4a3a34', top: '#d8d0c0', pants: '#4a4454', belly: 17, w: 1.2, sleeve: 0, prop: c => teaGlass(c, 0, 6, 1), keep: 1 },
          { skin: '#f0c4a0', hair: '#1a1a24', top: '#3a4058', pants: '#3a4058', sleeve: 2, glass: 1, sad: 1, deco: (c, n) => { fillPoly(c, '#fff', [-8, n - 4, 8, n - 4, 0, n + 40]); fillPoly(c, '#c8202c', [-3, n + 4, 3, n + 4, 4, n + 36, 0, n + 42, -4, n + 36]); }, prop: c => bx(c, -18, -4, 34, 26, '#6a4428', OL, 2.6, 3) },
        ].map((o, i) => npcFrames('mod' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB));
      C.add(n[0], 196, y, p); C.add(n[1], 566, y, p); C.add(n[2], 1450, y, p, 1); C.add(n[3], 1548, y, p, 1); C.add(n[4], 1262, y, p, 1);
      [[316, 0], [684, 0], [876, 1], [1396, 1], [1640, 1]].forEach(([x, fl], i) => f[i] && C.add(f[i], x, y + 2, p, fl));
      S.o = DO.map(d => 0); S.rt = 0; S.all = 0; S.dg = 0; S.dv = DO.map(() => 0);
    },
    tick(S, W) {
      const hit = W && W.shT > 0 && W.sh > 9; if (hit && !S.ph) { S.rt = 22; Audio2.sfx('door'); } S.ph = hit; if (S.rt > 0) S.rt--;
      if (W && W.phase === 'ko' && W.pt === 60) { S.all = 330; Audio2.sfx('door'); } if (S.all > 0) S.all--;
      S.o = S.o.map((o, i) => { const g = S.all > 0 ? 1 : dop(DO[i], S.t); return o + clamp(g - o, -.03, .045); });
      S.dg += clamp((S.crowd.ex > 0 || S.t % 520 < 210 ? 1 : 0) - S.dg, -.04, .06);
      if (S.t % 150 === 30) Audio2.sfx('hammer'); if (S.t % 150 === 48) Audio2.sfx('hammer'); if (S.t % 610 === 200) Audio2.sfx('air');
    },
    back(c, cam, S) {
      const L = S.L, t = S.t, X = x => x - cam.x * .72; L.sky.draw(c, cam); L.far.draw(c, cam); L.mid.draw(c, cam);
      // arkada kamyonet, duman
      { const x = (t * .9) % 2400 - 300 - cam.x * .5; c.save(); c.translate(x, 540); c.scale(-1, 1); car(c, .8, '#b8393a', 3); c.restore(); }
      L.st.draw(c, cam);
      DO.forEach((d, i) => {
        const x = X(d.x), o = S.o[i]; if (x > VW + 60 || x + d.w < -60) return; const j = S.rt ? Math.sin(S.rt * 2.4 + i) * S.rt * .13 : 0;
        if (o > .01) {
          c.drawImage(L.ins[i], x, d.y, d.w, d.h); c.save(); c.beginPath(); c.rect(x, d.y, d.w, d.h); c.clip();
          if (d.in === 'weld') { const f = Math.random() < .7 ? 1 : 0; if (t % 90 < 66) { const sx = x + d.w * .46, sy = d.y + d.h * .6; c.globalCompositeOperation = 'lighter'; if (f) glow(c, sx, sy, 150, '#7ad8ff', .75); for (let k = 0; k < 9; k++) { const a = rnd(-2.6, -.5), v = rnd(10, 60); c.strokeStyle = pick(['#fff', '#ffe07a', '#ff9a3a']); c.lineWidth = 2; line(c, sx + Math.cos(a) * v * .4, sy + Math.sin(a) * v * .4, sx + Math.cos(a) * v, sy + Math.sin(a) * v + v * .3); } c.globalCompositeOperation = 'source-over'; } }
          else if (d.in === 'eyes') { const b = (t + i * 40) % 130 < 7 ? .1 : 1, ex = x + d.w * .5 + Math.sin(t * .02 + i) * d.w * .14, ey = d.y + d.h * .8; for (const s of [-1, 1]) { oval(c, ex + s * 17, ey, 11, 13 * b); c.fillStyle = '#ffe24a'; c.fill(); oval(c, ex + s * 17 + Math.sin(t * .02 + i) * 4, ey, 3.4, 10 * b); c.fillStyle = '#14101a'; c.fill(); } }
          else if (d.in === 'disco') { c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 6; k++) { const a = t * .04 + k * 1.05, q = ['#ff3a8a', '#3affc0', '#ffd83a'][k % 3]; c.fillStyle = alpha(q, .4); fillPoly(c, c.fillStyle, [x + d.w / 2, d.y + d.h * .26, x + d.w / 2 + Math.cos(a) * 160, d.y + d.h * .26 + Math.sin(a) * 160, x + d.w / 2 + Math.cos(a + .22) * 160, d.y + d.h * .26 + Math.sin(a + .22) * 160]); } c.globalCompositeOperation = 'source-over'; for (let k = 0; k < 3; k++) { const px = x + 24 + k * 36, py = d.y + d.h - Math.abs(Math.sin(t * .18 + k)) * 9; c.fillStyle = '#120820'; dot(c, '#120820', px, py - 44, 9); c.fillRect(px - 9, py - 36, 18, 40); c.strokeStyle = '#120820'; c.lineWidth = 6; const u = Math.sin(t * .18 + k * 2) > 0 ? -1 : 1; line(c, px - 7, py - 30, px - 17, py - 30 + u * 20); line(c, px + 7, py - 30, px + 17, py - 30 - u * 20); } }
          c.fillStyle = 'rgba(16,8,20,.35)'; c.fillRect(x, d.y + d.h * (1 - o), d.w, 10); c.restore();
        }
        const vis = d.h * (1 - o); if (vis > 3) { const k = L.sh[i]; c.drawImage(k, 0, d.h * o * LAY, d.w * LAY, vis * LAY, x + j, d.y + j * .5, d.w, vis); }
      });
      // çay ocağı kepengi
      { const o = clamp(S.t % 900 < 640 ? (S.t % 900) / 50 : 1 - (S.t % 900 - 640) / 50, 0, .84), x = X(458); c.drawImage(L.tea, x, 340, 88, 98); if (o > .4) for (let i = 0; i < 3; i++) { const q = ((t + i * 26) % 78) / 78; c.fillStyle = `rgba(255,255,255,${.5 * (1 - q)})`; circ(c, x + 28 + Math.sin(q * 6 + i) * 4, 392 - q * 40, 4 + q * 5); c.fill(); } c.drawImage(L.teaS, 0, 98 * o * LAY, 88 * LAY, 98 * (1 - o) * LAY, x, 340, 88, 98 * (1 - o)); }
      L.floor.draw(c, cam); L.pr.draw(c, cam);
      const P = x => x - cam.x * .735;
      // köpek Şahin + mini garaj kapısı
      { const x = P(743), o = clamp(S.dg, 0, 1); c.save(); c.beginPath(); c.rect(x, 498, 58, 52); c.clip(); c.translate(x + 29, 550 + (1 - o) * 34); c.strokeStyle = OL; c.lineWidth = 3; oval(c, 0, -20, 20, 18); c.fillStyle = '#c88a4a'; c.fill(); c.stroke(); oval(c, 0, -10, 12, 9); c.fillStyle = '#f0dcc0'; c.fill(); c.stroke(); dot(c, OL, 0, -14, 4); for (const s of [-1, 1]) { tube(c, [[s * 15, -32], [s * 24, -26], [s * 23, -12]], [5, 7, 4]); c.fillStyle = '#8a5a2a'; c.stroke(); c.fill(); dot(c, OL, s * 8, -24, 2.6); } if (S.crowd.ex > 0) { oval(c, 0, -4, 5, 5 + Math.sin(t * .6) * 3); c.fillStyle = '#8a2a34'; c.fill(); } c.restore(); c.drawImage(L.dog, 0, 52 * o * LAY, 58 * LAY, Math.max(1, 52 * (1 - o) * LAY), x, 498, 58, 52 * (1 - o)); if (S.crowd.ex > 40 && t % 40 < 20) txt(c, 'HAV!', x + 78, 470, 24, { fill: '#fff', st: OL, sw: 5, rot: .1 }); }
      // arabanın altında yatan usta: ayaklar bize dönük
      { const x = P(1040), k = Math.sin(t * .1) * .12; for (const s of [0, 1]) { c.save(); c.translate(x + s * 34, 551); c.rotate((s ? .16 : -.12) + (s ? k : 0)); fillPoly(c, '#2f5f9a', [-10, -24, 10, -24, 12, -44, -12, -44]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); bx(c, -11, -32, 22, 33, '#3a2a24', OL, 3, 9); c.strokeStyle = '#8a7a6a'; c.lineWidth = 2; for (let i = 0; i < 4; i++) line(c, -6, -26 + i * 7, 6, -26 + i * 7); c.restore(); } }
      S.crowd.draw(c, cam, t);
    },
  };
}
