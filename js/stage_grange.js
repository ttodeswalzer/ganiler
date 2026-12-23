'use strict';
/* GANİLER — harita 2: GRANGE BAR
   Dağınık, özensiz, sızdıran bir bar. Dövüş sertleştikçe daha da dağılır. */
{
  const AMB = ['#3a1420', .22], OL = '#1d0e14', RR = (R, a, b) => a + R() * (b - a);
  const BC = ['#3f7a3a', '#7a4a1e', '#c8d8d0', '#2f5a8a', '#8a2a2a', '#d0a030', '#4a3a6a', '#5a8a7a'];

  function bottle(c, x, y, h, col, tilt = 0, type = 0) {
    c.save(); c.translate(x, y); c.rotate(tilt); const w = h * .26; c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -h * .56); c.quadraticCurveTo(-w / 2, -h * .7, -w * .2, -h * .74); c.lineTo(-w * .2, -h); c.lineTo(w * .2, -h); c.lineTo(w * .2, -h * .74); c.quadraticCurveTo(w / 2, -h * .7, w / 2, -h * .56); c.lineTo(w / 2, 0); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = OL; c.lineWidth = 1.8; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-w * .34, -h * .54, w * .16, h * .44); c.fillStyle = type % 3 ? '#f0e2c0' : '#d8483a'; c.fillRect(-w / 2 + 1, -h * .42, w - 2, h * .22); c.fillStyle = type % 2 ? '#d8b040' : '#2a1a1a'; c.fillRect(-w * .24, -h - 1, w * .48, h * .07); c.restore();
  }
  function mug(c, x, y, s = 1, full = 1, tilt = 0) { c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s); c.strokeStyle = OL; c.lineWidth = 6; c.beginPath(); c.arc(12, -14, 8, -1.3, 1.3); c.stroke(); c.strokeStyle = '#d8dce0'; c.lineWidth = 2.6; c.stroke(); bx(c, -10, -28, 21, 28, full ? '#e8a020' : 'rgba(210,220,225,.6)', OL, 2, 2); if (full) { c.fillStyle = '#fff6e0'; rr(c, -12, -34, 25, 10, 5); c.fill(); c.strokeStyle = OL; c.lineWidth = 1.8; c.stroke(); } c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-7, -22, 3, 18); c.restore(); }
  function stool(c, x, y, s = 1, rot = 0, tear) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = OL; c.lineWidth = 9; for (const d of [-1, 1]) line(c, d * 12, -92, d * 21, 0); line(c, 0, -92, 0, -4); line(c, -17, -34, 17, -34); c.strokeStyle = '#8a8c98'; c.lineWidth = 4.4; for (const d of [-1, 1]) line(c, d * 12, -92, d * 21, 0); line(c, 0, -92, 0, -4); line(c, -17, -34, 17, -34); bx(c, -27, -108, 54, 18, '#a52a30', OL, 3, 8); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-20, -105, 30, 3); if (tear) fillPoly(c, '#f0d8a0', [4, -108, 18, -107, 12, -98, 7, -101]); c.restore(); }
  function crate(c, x, y, w = 74, h = 44, col = '#c8881e', s = 'BİRA') { bx(c, x, y - h, w, h, col, OL, 3, 3); c.fillStyle = mix(col, '#1a0a10', .5); for (let i = 0; i < 3; i++) { rr(c, x + 7 + i * (w - 10) / 3, y - h + 7, (w - 10) / 3 - 5, 11, 3); c.fill(); } txt(c, s, x + w / 2, y - 12, 15, { fill: '#fff2d0', max: w - 10 }); }
  function frame(c, w, h, col, fn) { bx(c, -w / 2, -h / 2, w, h, col, OL, 2.6); bx(c, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, '#d8c8a8', OL, 1.8); c.save(); c.beginPath(); c.rect(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14); c.clip(); fn(c); c.restore(); }

  function wall(c, W) {
    const R = seeded(31);
    // tuğla + dökülen sıva
    bricks(c, -PAD, 30, W + PAD * 2, 380, R, { gap: '#40202a', col: '#97513f', col2: '#6f3838', w: 44, h: 18, miss: .015 });
    for (const [x, y, w, h] of [[-60, 60, 300, 170], [420, 40, 190, 110], [1130, 50, 330, 180], [1560, 200, 220, 200]]) { const p = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, q = RR(R, .78, 1.12); p.push([x + w / 2 + Math.cos(a) * w / 2 * q, y + h / 2 + Math.sin(a) * h / 2 * q]); } smooth(c, p, true); c.fillStyle = '#b39a76'; c.fill(); c.strokeStyle = '#5a3a30'; c.lineWidth = 2.5; c.stroke(); c.save(); smooth(c, p, true); c.clip(); c.fillStyle = 'rgba(90,60,40,.3)'; for (let i = 0; i < 5; i++) { oval(c, x + R() * w, y + R() * h, RR(R, 16, 50), RR(R, 8, 26), R()); c.fill(); } c.restore(); }
    c.strokeStyle = 'rgba(30,10,14,.6)'; c.lineWidth = 2; for (const [x, y] of [[270, 90], [1100, 60], [1500, 150]]) { c.beginPath(); c.moveTo(x, y); let X = x, Y = y; for (let i = 0; i < 7; i++) { X += RR(R, -20, 22); Y += RR(R, 14, 30); c.lineTo(X, Y); } c.stroke(); }
    // lambri
    for (let x = -PAD; x < W + PAD; x += 34) { const miss = [306, 1108, 1448].includes(x + PAD - PAD + 0) || R() < .05; bx(c, x, 398, 34, 144, miss ? '#2c1a1c' : mix('#7a4c30', '#5c3626', R()), OL, 2); if (!miss) { c.fillStyle = 'rgba(255,210,150,.13)'; c.fillRect(x + 3, 400, 4, 138); if (R() < .3) { oval(c, x + 18, RR(R, 420, 520), 4, 8); c.strokeStyle = 'rgba(30,10,10,.5)'; c.lineWidth = 1.6; c.stroke(); } } }
    bx(c, -PAD, 388, W + PAD * 2, 13, '#8a5a38', OL, 2.6); bx(c, -PAD, 528, W + PAD * 2, 13, '#4a2c22', OL, 2.4);
    // tavan, borular, kablolar
    c.fillStyle = '#2a1620'; c.fillRect(-PAD, -PAD, W + PAD * 2, 78); c.strokeStyle = OL; c.lineWidth = 4; line(c, -PAD, 34, W + PAD, 34); for (let x = 60; x < W; x += 290) { bx(c, x, -PAD, 34, 92, '#5a3626', OL, 3); c.fillStyle = 'rgba(255,200,140,.12)'; c.fillRect(x + 3, -PAD, 6, 88); }
    c.strokeStyle = OL; c.lineWidth = 17; c.beginPath(); c.moveTo(-PAD, 62); c.lineTo(640, 62); c.lineTo(664, 82); c.lineTo(W + PAD, 82); c.stroke(); c.strokeStyle = '#8a6a50'; c.lineWidth = 11; c.stroke(); c.strokeStyle = 'rgba(255,230,190,.35)'; c.lineWidth = 2.5; c.save(); c.translate(0, -3); c.stroke(); c.restore(); for (const x of [200, 520, 900, 1330]) bx(c, x, x < 640 ? 51 : 71, 14, 23, '#6a4e3a', OL, 2.4, 2); c.fillStyle = '#8f98a8'; c.fillRect(1326, 72, 34, 21); c.strokeStyle = OL; c.lineWidth = 2; for (let i = 0; i < 5; i++) line(c, 1329 + i * 7, 72, 1334 + i * 7, 93); // bantlanmış boru
    c.strokeStyle = '#140a10'; c.lineWidth = 3; for (const [a, b, d] of [[-PAD, 300, 70], [280, 700, 90], [690, 1180, 60], [1150, 1790, 100]]) { c.beginPath(); c.moveTo(a, 44); c.quadraticCurveTo((a + b) / 2, 44 + d, b, 44); c.stroke(); }

    /* --- sol: sahne --- */
    c.save(); c.translate(262, 200); c.rotate(.045); fillPoly(c, '#e8dcc0', [-160, -26, 160, -26, 150, 30, -40, 26, -160, 40]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); txt(c, 'CANLI MÜZİK', -4, -4, 36, { fill: '#8a1a24', max: 280 }); c.strokeStyle = '#1a1014'; c.lineWidth = 5; c.beginPath(); c.moveTo(-20, 4); c.quadraticCurveTo(60, -16, 146, 2); c.stroke(); txt(c, 'iptal', 122, 22, 24, { fill: '#1a1014', it: 1, rot: -.12 }); c.restore();
    c.strokeStyle = '#d8ccb0'; c.lineWidth = 2; line(c, 104, 160, 90, 120); line(c, 424, 184, 440, 120);
    const amp = (x, y, w, h, s) => { bx(c, x, y - h, w, h, '#26222a', OL, 3, 4); bx(c, x + 6, y - h + 6, w - 12, 20, '#c8a45a', OL, 2, 2); for (let i = 0; i < 6; i++) dot(c, '#1a1216', x + 14 + i * (w - 28) / 5, y - h + 16, 3.4); c.fillStyle = '#3c3640'; c.fillRect(x + 7, y - h + 32, w - 14, h - 40); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 1; for (let i = x + 9; i < x + w - 8; i += 4) line(c, i, y - h + 33, i, y - 9); txt(c, s, x + w / 2, y - h + 50, 18, { fill: '#f0e8d8', it: 1, max: w - 20 }); };
    amp(-20, 432, 118, 104, 'MARŞAL'); amp(-26, 520, 128, 88, ''); fillPoly(c, '#17121a', [40, 470, 66, 462, 74, 492, 52, 502]); amp(392, 520, 96, 92, 'GÜRÜLTÜ');
    // davul
    const dr = (x, y, r, q, h) => { bx(c, x - r, y - h, r * 2, h, q, OL, 3); oval(c, x, y - h, r, r * .26); c.fillStyle = '#ece4d4'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); oval(c, x, y, r, r * .26); };
    c.strokeStyle = OL; c.lineWidth = 5; line(c, 136, 516, 132, 366); line(c, 356, 516, 366, 372); c.save(); c.translate(132, 364); c.rotate(-.3); oval(c, 0, 0, 42, 8); c.fillStyle = '#d8a83a'; c.fill(); c.lineWidth = 2.6; c.stroke(); c.restore(); c.save(); c.translate(366, 372); c.rotate(.5); oval(c, 0, 0, 40, 8); c.fillStyle = '#d8a83a'; c.fill(); c.stroke(); fillPoly(c, '#97513f', [12, -10, 42, -4, 26, 10, 18, 4]); c.restore();
    dr(206, 428, 32, '#8a1f2c', 34); dr(284, 428, 32, '#8a1f2c', 34); circ(c, 245, 466, 58); c.fillStyle = '#8a1f2c'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3.4; c.stroke(); dot(c, '#f0e6d2', 245, 466, 48); c.stroke(); txt(c, 'GANİLER', 245, 460, 24, { fill: '#1d0e14', it: 1, max: 84, rot: -.08 }); fillPoly(c, '#3a1c22', [252, 478, 272, 474, 280, 494, 262, 490, 258, 502]); dr(330, 500, 28, '#8a1f2c', 40);
    bx(c, -PAD, 516, 556, 28, '#6a4028', OL, 3); c.fillStyle = 'rgba(255,200,140,.18)'; c.fillRect(-PAD, 518, 554, 4); c.strokeStyle = OL; c.lineWidth = 2; for (let x = -10; x < 510; x += 62) line(c, x, 518, x, 543); fillPoly(c, '#24131a', [438, 517, 476, 517, 470, 530, 444, 528]);
    c.strokeStyle = '#17101a'; c.lineWidth = 4; c.beginPath(); c.moveTo(30, 514); c.bezierCurveTo(90, 560, 120, 480, 180, 512); c.bezierCurveTo(220, 532, 240, 505, 300, 514); c.bezierCurveTo(380, 530, 380, 500, 440, 512); c.stroke();

    /* --- orta: raflar --- */
    bx(c, 566, 132, 548, 268, '#4a2a22', OL, 3.4); c.save(); c.beginPath(); c.rect(568, 134, 544, 264); c.clip(); c.fillStyle = '#3a4a50'; c.fillRect(576, 142, 530, 250); c.fillStyle = 'rgba(255,220,170,.16)'; for (let i = 0; i < 4; i++) fillPoly(c, 'rgba(255,220,170,.14)', [600 + i * 140, 392, 680 + i * 140, 142, 716 + i * 140, 142, 636 + i * 140, 392]); c.strokeStyle = 'rgba(240,250,255,.5)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(960, 200); for (const [x, y] of [[930, 170], [960, 200], [1000, 180], [960, 200], [976, 250], [960, 200], [920, 224]]) c.lineTo(x, y); c.stroke();
    const shelf = (y, tilt) => { c.save(); c.translate(840, y); c.rotate(tilt); bx(c, -270, 0, 540, 11, '#8a5630', OL, 2.4); for (let x = -258; x < 256;) { const k = R(); if (k < .13) { x += 30; continue; } if (k < .2) { bottle(c, x + 6, 0, RR(R, 44, 56), BC[Math.floor(R() * 8)], Math.PI / 2 * (R() < .5 ? 1 : 1), Math.floor(R() * 6)); x += 60; continue; } bottle(c, x + 8, 0, RR(R, 44, 68), BC[Math.floor(R() * 8)], RR(R, -.05, .05) + (R() < .14 ? .26 : 0), Math.floor(R() * 6)); x += RR(R, 18, 25); } c.restore(); };
    shelf(214, -.012); shelf(292, .022); shelf(370, -.004); c.restore();
    c.save(); c.translate(588, 330); c.rotate(-.1); c.restore();
    // veresiye tabelası (tek çividen sarkıyor)
    c.save(); c.translate(1042, 246); c.rotate(.16); bx(c, -58, 0, 116, 40, '#f2e6c0', OL, 2.6, 2); txt(c, 'VERESİYE YOK', 0, 15, 17, { fill: '#b01c24', max: 104 }); txt(c, '(Omar’a hiç yok)', 0, 30, 11, { fill: '#2a1a1a', w: 700, it: 1 }); dot(c, '#8a8c98', -48, 6, 3); c.restore();
    // kara tahta
    c.save(); c.translate(1168, 306); c.rotate(-.05); bx(c, -46, -62, 92, 128, '#24332c', '#8a5630', 7, 2); txt(c, 'MENÜ', 0, -44, 20, { fill: '#f0ead8' }); const mn = [['BİRA', '40'], ['BİRA', '60'], ['FISTIK', '—']]; mn.forEach((m, i) => { txt(c, m[0], -36, -18 + i * 22, 15, { fill: '#e8e0c8', w: 700, al: 'left' }); txt(c, m[1], 38, -18 + i * 22, 15, { fill: '#ffd84a', w: 700, al: 'right' }); }); c.strokeStyle = '#f0ead8'; c.lineWidth = 2; line(c, -38, -17, 40, -21); txt(c, 'zam geldi', 0, 50, 13, { fill: '#ff9a8a', w: 700, it: 1, rot: -.08 }); c.restore();

    /* --- sağ: dart, WC, langırt --- */
    circ(c, 1300, 232, 50); c.fillStyle = '#1d1418'; c.fill(); for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(1300, 232); c.arc(1300, 232, 42, i / 20 * TAU, (i + 1) / 20 * TAU); c.fillStyle = i % 2 ? '#e8dcc0' : '#26201e'; c.fill(); } for (const [r, a, b] of [[40, '#c8302c', '#2f8a4a'], [25, '#c8302c', '#2f8a4a']]) for (let i = 0; i < 20; i++) { c.beginPath(); c.arc(1300, 232, r, i / 20 * TAU, (i + 1) / 20 * TAU); c.strokeStyle = i % 2 ? b : a; c.lineWidth = 4; c.stroke(); } dot(c, '#2f8a4a', 1300, 232, 7); dot(c, '#c8302c', 1300, 232, 3.4);
    for (const [x, y, q] of [[1374, 180, '#ffcf3a'], [1240, 176, '#4ab0e0'], [1370, 286, '#e84a5a'], [1226, 300, '#7ad05a'], [1392, 236, '#4ab0e0'], [1262, 312, '#ffcf3a']]) { c.strokeStyle = OL; c.lineWidth = 4.5; line(c, x, y, x + 15, y - 9); c.strokeStyle = '#c8ccd8'; c.lineWidth = 2; line(c, x, y, x + 15, y - 9); fillPoly(c, q, [x + 13, y - 14, x + 26, y - 19, x + 24, y - 8, x + 16, y - 5]); c.strokeStyle = OL; c.lineWidth = 1.6; c.stroke(); dot(c, '#140a10', x, y, 2.4); }
    // WC
    bx(c, 1428, 212, 112, 330, '#4a2c22', OL, 3); c.save(); c.translate(1434, 220); bx(c, 0, 0, 100, 322, '#4f7468', OL, 3); bx(c, 12, 14, 76, 120, '#42645a', OL, 2.4); bx(c, 12, 154, 76, 146, '#42645a', OL, 2.4); dot(c, '#d8b040', 86, 164, 6); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); txt(c, 'WC', 50, 52, 38, { fill: '#e8dcc0', st: OL, sw: 5 }); c.save(); c.translate(52, 104); c.rotate(-.13); bx(c, -38, -15, 76, 30, '#fff4d0', OL, 2); txt(c, 'ARIZALI', 0, 1, 17, { fill: '#c0282a' }); c.restore(); txt(c, 'B+S', 32, 200, 17, { fill: '#e8dcc0', it: 1, rot: -.2, w: 700 }); txt(c, 'BURDA GANİ VARDI', 52, 238, 12, { fill: '#ffe07a', it: 1, rot: .09, w: 700, max: 72 }); txt(c, 'MALZEME YOK', 50, 272, 11, { fill: '#e8dcc0', w: 700, rot: -.05 }); fillPoly(c, '#24131a', [60, 300, 100, 288, 100, 322, 54, 322]); c.restore();
    // sızıntı lekesi
    c.fillStyle = 'rgba(50,30,20,.45)'; c.beginPath(); c.moveTo(1616, 34); c.bezierCurveTo(1590, 90, 1620, 120, 1626, 190); c.bezierCurveTo(1640, 240, 1650, 160, 1662, 110); c.bezierCurveTo(1690, 80, 1700, 60, 1690, 34); c.fill();
    // langırt: bacağı kasa
    c.save(); c.translate(1642, 541); c.rotate(-.045); bx(c, -100, -98, 200, 34, '#7a4428', OL, 3, 3); c.fillStyle = '#2f8a4a'; c.fillRect(-92, -110, 184, 13); c.strokeStyle = OL; c.lineWidth = 2.6; c.strokeRect(-92, -110, 184, 13); for (let i = 0; i < 5; i++) { const x = -70 + i * 35; c.strokeStyle = OL; c.lineWidth = 6; line(c, x, -124, x + (i % 2 ? 9 : -7), -84); c.strokeStyle = '#c8ccd8'; c.lineWidth = 3; line(c, x, -124, x + (i % 2 ? 9 : -7), -84); bx(c, x - 6, -132, 12, 12, '#1d1418', OL, 2, 4); bx(c, x - 6, -118, 12, 18, i % 2 ? '#c8302c' : '#2f5fa8', OL, 2, 3); } bx(c, -92, -66, 16, 66, '#5c3420', OL, 3); c.restore(); crate(c, 1696, 541, 70, 34); crate(c, 1700, 507, 66, 28, '#a83038', 'GAZOZ');
    // posterler
    for (const [x, y, w, h, r, q, t1, t2, f] of [[494, 260, 74, 104, -.09, '#1d1822', 'ÖLÜM', 'MAKARNASI', '#e84a3a'], [496, 372, 66, 34, .07, '#e8b83a', 'SAHİBİNDEN', 'SATILIK BAR', '#1d0e14'], [1330, 354, 80, 54, -.06, '#2f7a8a', 'KARAOKE', '(ses yok)', '#fff']]) { c.save(); c.translate(x, y); c.rotate(r); bx(c, -w / 2, -h / 2, w, h, q, OL, 2.4); txt(c, t1, 0, -h * .2, h > 60 ? 24 : 15, { fill: f, max: w - 10 }); txt(c, t2, 0, h * .22, h > 60 ? 15 : 12, { fill: q === '#e8b83a' ? '#1d0e14' : '#f0e6d2', max: w - 10 }); if (h > 90) { c.strokeStyle = '#f0e6d2'; c.lineWidth = 2; circ(c, 0, 4, 11); c.stroke(); for (let i = 0; i < 5; i++) line(c, 0, 4, Math.cos(i * 1.256 - 1.57) * 11, 4 + Math.sin(i * 1.256 - 1.57) * 11); } fillPoly(c, '#97513f', [w / 2 + 2, -h / 2 - 2, w / 2 - 16, -h / 2 - 2, w / 2 + 2, -h / 2 + 15]); fillPoly(c, '#d8ccb0', [w / 2 - 16, -h / 2 - 1, w / 2 + 1, -h / 2 + 15, w / 2 - 13, -h / 2 + 13]); c.restore(); }
    // ışık ve karanlık
    for (const x of [250, 840, 1420]) { const g = c.createRadialGradient(x, 330, 30, x, 330, 430); g.addColorStop(0, 'rgba(255,190,110,.30)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.fillRect(x - 430, -PAD, 860, 640); }
    c.fillStyle = vgrad(c, -PAD, 250, 'rgba(16,4,14,.72)', 'rgba(16,4,14,0)'); c.fillRect(-PAD, -PAD, W + PAD * 2, 300);
  }

  function counter(c) {
    bx(c, 540, 414, 604, 128, '#7c4a2a', OL, 3.6); for (let i = 0; i < 7; i++) { const x = 552 + i * 84; if (i === 4) { bx(c, x, 440, 74, 88, '#2a161a', OL, 2.6); bx(c, x + 4, 446, 30, 84, '#8f5a34', OL, 2.4); c.save(); c.translate(x + 50, 530); c.rotate(.24); bx(c, -13, -78, 30, 80, '#8f5a34', OL, 2.4); c.restore(); } else { bx(c, x, 440, 74, 88, '#8f5a34', OL, 2.6); bx(c, x + 9, 450, 56, 68, '#7c4a2a', OL, 2); } }
    bx(c, 524, 402, 636, 18, '#b0733e', OL, 3.6, 4); c.fillStyle = 'rgba(255,230,180,.35)'; c.fillRect(530, 405, 624, 3.6); bx(c, 540, 529, 604, 14, '#4a2c22', OL, 3);
    // fıçı muslukları
    bx(c, 772, 352, 66, 20, '#c8ccd8', OL, 3, 6); bx(c, 796, 366, 18, 38, '#a8acb8', OL, 3); for (let i = 0; i < 3; i++) { bx(c, 777 + i * 21, 326, 11, 28, ['#c8302c', '#e8b83a', '#2f8a4a'][i], OL, 2.4, 4); bx(c, 779 + i * 21, 370, 7, 12, '#8a8e9a', OL, 2); }
    // bardaklar, havlu, küllük, yatan şişe
    mug(c, 716, 402, 1); mug(c, 742, 402, 1, 0); mug(c, 890, 402, .95, 1); mug(c, 906, 396, 1, 0, Math.PI / 2); c.fillStyle = '#e8a020'; c.beginPath(); c.moveTo(920, 401); c.quadraticCurveTo(962, 396, 968, 404); c.lineTo(966, 432); c.quadraticCurveTo(960, 440, 957, 424); c.lineTo(950, 408); c.lineTo(918, 406); c.fill(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) { bx(c, 988 + j * 17 + i * 8.5, 386 - i * 15, 14, 15, 'rgba(220,230,235,.75)', OL, 1.8, 2); }
    fillPoly(c, '#e8dcc8', [640, 402, 692, 402, 696, 446, 668, 440, 646, 452]); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); c.strokeStyle = '#c8485a'; c.lineWidth = 3; line(c, 648, 414, 690, 412); line(c, 648, 424, 691, 421); bottle(c, 1072, 396, 48, '#3f7a3a', 1.57, 1); bottle(c, 1096, 402, 54, '#7a4a1e', 0, 2); oval(c, 1050, 400, 17, 5); c.fillStyle = '#5a5862'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); for (const d of [-7, 0, 6]) { c.strokeStyle = '#f0e6d2'; c.lineWidth = 3; line(c, 1050 + d, 398, 1050 + d * 1.8, 390); }
    // uyuyan kedi
    c.save(); c.translate(592, 402); oval(c, 0, -13, 37, 15); c.fillStyle = '#d8863a'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); c.strokeStyle = '#a85a1e'; c.lineWidth = 4; for (const d of [-8, 4, 16]) { c.beginPath(); c.moveTo(d, -27); c.quadraticCurveTo(d + 4, -20, d + 1, -12); c.stroke(); } fillPoly(c, '#d8863a', [-40, -24, -38, -38, -27, -29]); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); fillPoly(c, '#d8863a', [-22, -29, -14, -38, -12, -23]); c.stroke(); oval(c, -26, -15, 17, 14); c.fill(); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(-32, -16, 3.4, .2, 2.9); c.stroke(); c.beginPath(); c.arc(-20, -16, 3.4, .2, 2.9); c.stroke(); dot(c, '#e88a9a', -26, -11, 2); c.beginPath(); c.moveTo(34, -10); c.quadraticCurveTo(52, 6, 44, 32); c.lineWidth = 11; c.stroke(); c.strokeStyle = '#d8863a'; c.lineWidth = 6; c.stroke(); c.restore();
  }
  function front(c) { // tezgâh önündeki dağınıklık
    stool(c, 612, 548, 1, 0, 1); stool(c, 1010, 548, 1, .05); c.save(); c.translate(760, 542); stool(c, 0, 0, 1, 1.52); c.restore();
    // masa + sızmış adam
    c.save(); c.translate(1250, 548); c.strokeStyle = OL; c.lineWidth = 15; line(c, 0, -6, 0, -90); c.strokeStyle = '#5c3420'; c.lineWidth = 9; line(c, 0, -6, 0, -90); bx(c, -36, -10, 72, 11, '#5c3420', OL, 3, 4);
    // adam: masaya kapanmış
    bx(c, 42, -66, 46, 9, '#7a4428', OL, 2.6, 3); c.strokeStyle = OL; c.lineWidth = 7; line(c, 48, -58, 44, 0); line(c, 84, -58, 88, 0); c.beginPath(); c.moveTo(86, -64); c.quadraticCurveTo(96, -120, 50, -136); c.quadraticCurveTo(14, -142, -8, -112); c.lineTo(-10, -98); c.lineTo(44, -92); c.lineTo(46, -64); c.closePath(); c.fillStyle = '#6a7a4a'; c.fill(); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); tube(c, [[70, -66], [38, -52], [34, -6]], [11, 10, 7]); c.fillStyle = '#3a4258'; c.stroke(); c.fill(); bx(c, 14, -10, 28, 10, '#2a1c1c', OL, 2.4, 4);
    bx(c, -66, -98, 132, 11, '#8f5a34', OL, 3, 3); oval(c, -16, -116, 21, 18); c.fillStyle = '#4a3428'; c.fill(); c.stroke(); oval(c, -23, -109, 15, 11); c.fillStyle = '#e0a67e'; c.fill(); c.strokeStyle = OL; c.lineWidth = 2; line(c, -32, -110, -25, -109); dot(c, '#e86a5a', -36, -105, 4); tube(c, [[34, -118], [8, -104], [-34, -102]], [10, 8, 6]); c.fillStyle = '#6a7a4a'; c.lineWidth = 3; c.stroke(); c.fill(); dot(c, '#e0a67e', -38, -102, 6); c.stroke();
    mug(c, -52, -98, .9, 0); mug(c, 52, -98, .9, 1); mug(c, 34, -98, .8, 0); for (const [x, y] of [[-30, 0], [-46, 2]]) bottle(c, x, y, 40, '#3f7a3a', 0, 1); bottle(c, 104, -4, 44, '#7a4a1e', 1.57, 2); c.restore();
    // kova
    c.save(); c.translate(1656, 552); c.restore(); fillPoly(c, '#8f98a8', [1548, 512, 1594, 512, 1588, 552, 1554, 552]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); oval(c, 1571, 512, 23, 6); c.fillStyle = '#5a7a8a'; c.fill(); c.stroke();
    // mikrofon + gitar sahnede, sepet
    c.strokeStyle = OL; c.lineWidth = 6; line(c, 452, 518, 446, 394); c.strokeStyle = '#8a8c98'; c.lineWidth = 3; line(c, 452, 518, 446, 394); c.save(); c.translate(446, 394); c.rotate(-.9); bx(c, -5, -30, 10, 24, '#2a262e', OL, 2.4, 3); dot(c, '#a8acb8', 0, -34, 8); c.stroke(); c.restore();
    crate(c, 470, 545, 70, 40); crate(c, 476, 505, 62, 34, '#a83038', 'GAZOZ'); for (let i = 0; i < 4; i++) bottle(c, 488 + i * 13, 474, 32, BC[i], i === 3 ? .3 : 0, i);
  }

  function ground(c, G) {
    const R = seeded(17), w = 62;
    c.fillStyle = '#3a2220'; c.fillRect(0, FY0, G.W, G.y1 - FY0);
    for (let g = Math.floor(G.L / w) * w, i = 0; g < G.R; g += w, i++) {
      const q = mix('#9a6238', '#6e4028', R()); c.fillStyle = q; c.beginPath(); c.moveTo(G.X(g, FY0) + .6, FY0); c.lineTo(G.X(g + w, FY0) - .6, FY0); c.lineTo(G.X(g + w, G.y1) - 1.4, G.y1); c.lineTo(G.X(g, G.y1) + 1.4, G.y1); c.fill();
      c.strokeStyle = 'rgba(40,16,14,.35)'; c.lineWidth = 1.3; for (let j = 0; j < 3; j++) { const u = g + R() * w; c.beginPath(); c.moveTo(G.X(u, FY0), FY0); c.quadraticCurveTo(G.X(u + RR(R, -6, 6), 620), 620, G.X(u, G.y1), G.y1); c.stroke(); }
      const y = RR(R, FY0 + 6, G.y1), a = G.X(g, y), b = G.X(g + w, y); c.strokeStyle = '#2a1416'; c.lineWidth = 2.6; line(c, a, y, b, y); dot(c, '#1d0e14', a + 7, y + 5, 1.8); dot(c, '#1d0e14', b - 7, y + 5, 1.8);
    }
    // eksik tahta
    for (const [g, y, y2] of [[700, 586, 612], [1330, 660, 700]]) { const g0 = Math.floor(g / w) * w; c.fillStyle = '#170a10'; c.beginPath(); c.moveTo(G.X(g0, y), y); c.lineTo(G.X(g0 + w * .4, y + 4), y + 4); c.lineTo(G.X(g0 + w, y - 1), y - 1); c.lineTo(G.X(g0 + w, y2), y2); c.lineTo(G.X(g0 + w * .55, y2 - 5), y2 - 5); c.lineTo(G.X(g0, y2 + 2), y2 + 2); c.fill(); }
    // bira gölleri
    for (const [g, y, rx] of [[860, 650, 92], [430, 690, 70], [1420, 620, 60], [1130, 706, 60]]) { const x = G.X(g, y); c.save(); c.translate(x, y); const p = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, k = RR(R, .75, 1.15); p.push([Math.cos(a) * rx * k, Math.sin(a) * rx * .2 * k]); } smooth(c, p, true); c.fillStyle = 'rgba(214,140,40,.5)'; c.fill(); c.strokeStyle = 'rgba(80,30,16,.5)'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(255,240,200,.5)'; oval(c, -rx * .3, -rx * .05, rx * .26, rx * .03); c.fill(); c.restore(); }
    // cam kırıkları, fıstık, izmarit
    for (let i = 0; i < 90; i++) { const x = R() * G.W, y = RR(R, 552, 748), s = .5 + (y - 540) / 190, k = R(); c.save(); c.translate(x, y); c.rotate(R() * 3); if (k < .4) { fillPoly(c, R() < .5 ? 'rgba(190,230,210,.85)' : 'rgba(110,170,100,.85)', [0, -5 * s, 6 * s, 3 * s, -4 * s, 3 * s]); c.strokeStyle = 'rgba(20,10,14,.6)'; c.lineWidth = 1; c.stroke(); } else if (k < .75) { oval(c, 0, 0, 5 * s, 2.6 * s); c.fillStyle = '#d8a860'; c.fill(); c.strokeStyle = 'rgba(60,24,10,.7)'; c.lineWidth = 1; c.stroke(); } else { c.fillStyle = '#f0e6d2'; c.fillRect(-6 * s, -1.4 * s, 9 * s, 2.8 * s); c.fillStyle = '#e08a3a'; c.fillRect(3 * s, -1.4 * s, 4 * s, 2.8 * s); } c.restore(); }
    // devrilmiş kaygan zemin tabelası + pizza dilimi
    const sx = G.X(560, 604); c.save(); c.translate(sx, 606); fillPoly(c, '#ffd23a', [-58, 2, 32, -13, 58, -2, -24, 15]); c.strokeStyle = OL; c.lineWidth = 2.6; c.stroke(); txt(c, 'KAYGAN ZEMİN', 0, 1, 12, { fill: '#1d0e14', rot: -.13, max: 74 }); c.restore();
    c.save(); c.translate(G.X(1240, 690), 690); c.rotate(.3); fillPoly(c, '#f0c25a', [-24, -6, 24, -10, 10, 12]); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#b06a2a'; line(c, -24, -7, 24, -11); for (const [x, y] of [[-8, -1], [8, -3], [6, 5]]) dot(c, '#c8302c', x, y, 3.4); c.restore();
    const g = c.createLinearGradient(0, FY0, 0, G.y1); g.addColorStop(0, 'rgba(20,4,16,.55)'); g.addColorStop(.4, 'rgba(255,170,90,.10)'); g.addColorStop(1, 'rgba(20,4,20,.5)'); c.fillStyle = g; c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }

  const letter = (s, col, on, sz) => { const c0 = mkCanvas(150, 150), c = c0.getContext('2d'); c.translate(75, 78); c.lineJoin = c.lineCap = 'round'; c.font = `italic 900 ${sz}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 9; c.strokeStyle = '#140a14'; c.strokeText(s, 0, 0); if (on) { c.shadowColor = col; c.shadowBlur = 26; c.lineWidth = 5; c.strokeStyle = col; c.strokeText(s, 0, 0); c.strokeText(s, 0, 0); c.shadowBlur = 0; c.lineWidth = 2; c.strokeStyle = '#fff'; c.strokeText(s, 0, 0); } else { c.lineWidth = 4; c.strokeStyle = '#6a5560'; c.strokeText(s, 0, 0); } return c0; };

  STAGES.grange = {
    name: 'GRANGE BAR', sub: 'Veresiye yok', music: 'grange', col: '#ff3a6a', amb: AMB,
    build() {
      const neon = [...'GRANGE'].map(s => [letter(s, '#ff2f68', 0, 92), letter(s, '#ff2f68', 1, 92)]), bar = [...'BAR'].map(s => [letter(s, '#3affc0', 0, 50), letter(s, '#3affc0', 1, 50)]);
      const fr = [
        c => frame(c, 86, 70, '#8a5630', c => { c.fillStyle = '#7ab0c8'; c.fillRect(-40, -30, 80, 60); fillPoly(c, '#4a7a5a', [-40, 20, -10, -12, 8, 6, 22, -8, 40, 14, 40, 30, -40, 30]); dot(c, '#ffe07a', 22, -16, 7); }),
        c => frame(c, 66, 84, '#2a2228', c => { c.fillStyle = '#c8a878'; c.fillRect(-30, -40, 60, 80); oval(c, 0, -4, 15, 19); c.fillStyle = '#e8bc94'; c.fill(); c.fillStyle = '#3a2a2a'; c.fillRect(-18, -26, 36, 11); c.fillRect(-10, 2, 20, 5); c.fillStyle = '#2f3a5a'; c.fillRect(-24, 20, 48, 24); }),
        c => frame(c, 74, 58, '#b08a3a', c => { c.fillStyle = '#8a1f2c'; c.fillRect(-36, -28, 72, 56); txt(c, '1. LİK', 0, -8, 16, { fill: '#ffd84a' }); txt(c, 'langırt 2009', 0, 9, 11, { fill: '#fff', w: 700 }); }),
      ].map((f, i) => sprite('grf' + i, 110, 130, c => { c.translate(0, -56); f(c); }));
      return {
        wall: lay(.72, -PAD, 560, wall), cnt: lay(.72, 300, 560, counter), fr0: lay(.735, 380, 566, front), floor: flr(.72, ground), neon, bar, fr,
        beam: (() => { const k = mkCanvas(420, 560), c = k.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(255,214,140,.5)'); g.addColorStop(.7, 'rgba(255,190,110,.12)'); g.addColorStop(1, 'rgba(255,180,100,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(184, 0); c.lineTo(236, 0); c.lineTo(420, 560); c.lineTo(0, 560); c.fill(); return k; })(),
        npc: [
          { skin: '#e0a67e', hs: 'bald', hair: '#5a3a2a', beard: '#5a3a2a', top: '#2a2a34', apron: '#d8ccb0', w: 1.22, belly: 9, arms: 'x', sleeve: 0 },
          { skin: '#f0cbb0', hs: 'long', hair: '#8a2f24', top: '#1d1a24', skirt: '#4a1a2a', h: 218, deco: (c, n) => txt(c, 'ÖLÜM', 0, n + 34, 13, { fill: '#e84a3a' }), prop: c => mug(c, 0, 10, .9) },
          { skin: '#d8986a', hair: '#c8c4bc', beard: '#c8c4bc', top: '#3a2a20', pants: '#2a3048', w: 1.24, belly: 14, hat: 'beanie', hatc: '#a02a2e', prop: c => mug(c, 0, 10, 1), keep: 1 },
          { skin: '#e8b48c', hs: 'mohawk', hair: '#3ad06a', top: '#e8dcc0', pants: '#2a2430', sleeve: 0, prop: c => bottle(c, 0, 14, 48, '#7a4a1e', 0, 1), keep: 1, deco: (c, n) => { c.fillStyle = '#c8302c'; c.fillRect(-40, n + 26, 80, 8); c.fillRect(-40, n + 44, 80, 8); } },
          { skin: '#c98a62', hair: '#2a1a14', mus: '#2a1a14', top: '#c86a2a', pants: '#4a4a3a', belly: 10, prop: c => mug(c, 0, 10, .95), keep: 1 },
        ].map((o, i) => npcFrames('gra' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 551, f = S.fans.map(i => fanFrames(i, AMB));
      S.bm = new Crowd(); S.bm.add(n[0], 890, 512, .72);
      C.add(n[1], 684, y, p); C.add(n[4], 1112, y, p); C.add(n[2], 1404, y, p, 1); C.add(n[3], 1500, y, p, 1);
      [[60, 526, 0], [350, 526, 0], [1020, 552, 0], [1204, 552, 1], [1620, 553, 1]].forEach(([x, Y, fl], i) => f[i] && C.add(f[i], x, Y, p, fl));
      S.tilt = [.05, -.08, .03]; S.tv = S.tilt.slice(); S.bt = []; S.sw = 0; S.sv = 0; S.fl = 0; S.drop = 0;
    },
    tick(S, W) {
      const hit = W && W.shT > 0 && W.sh > 9;
      if (hit && !S.ph) { S.sv += W.sh * .0016 * (Math.random() < .5 ? 1 : -1); S.tilt = S.tilt.map(a => clamp(a + rnd(-.16, .16) * W.sh / 14, -.7, .7)); if (S.bt.length < 7) { S.bt.push({ x: rnd(620, 1080), y: pick([214, 292, 370]), vy: 0, r: 0, v: rnd(-.12, .12), c: pick(BC), t: 0 }); } }
      S.ph = hit;
      S.tv = S.tv.map((a, i) => a + (S.tilt[i] - a) * .16);
      S.sv += -S.sw * .0022; S.sv *= .992; S.sw += S.sv; if (S.t % 300 === 0) S.sv += .0016;
      for (const b of S.bt) { if (b.y < 402 || b.t) { if (b.t) b.t++; else { b.vy += .6; b.y += b.vy; b.r += b.v; if (b.y >= 402) { b.y = 402; b.t = 1; Audio2.sfx('glass'); } } } } S.bt = S.bt.filter(b => b.t < 200);
      if (S.fl > 0) S.fl--; else if (Math.random() < .008) S.fl = irnd(6, 40);
      if (S.t % 96 === 40) Audio2.sfx('drip');
    },
    back(c, cam, S) {
      const L = S.L, t = S.t, X = x => x - cam.x * .72; L.wall.draw(c, cam);
      // çerçeveler: vuruşta yamulur
      [[66, 262], [398, 268], [1392, 140]].forEach(([x, y], i) => { const s = L.fr[i]; c.save(); c.translate(X(x), y - 36); c.rotate(S.tv[i]); c.drawImage(s.k, -55, -28, 110, 130); dot(c, '#c8ccd8', 0, 0, 3); c.restore(); });
      // karıncalı TV
      { const x = X(500), y = 92; c.save(); c.translate(x, y); c.rotate(-.04); bx(c, -4, -30, 8, 32, '#3a3038', OL, 2.4); bx(c, -52, 0, 104, 74, '#4a3a30', OL, 3, 6); bx(c, -44, 8, 74, 58, '#b8c0c8', OL, 2.4, 8); c.save(); rr(c, -43, 9, 72, 56, 7); c.clip(); const im = Math.floor(t / 3), R = seeded(im); if (t % 420 < 40) { c.fillStyle = '#2f8a4a'; c.fillRect(-44, 8, 74, 58); c.fillStyle = '#fff'; c.fillRect(-8, 8, 2, 58); dot(c, '#fff', -24 + (t % 420) * .9, 34, 3); } else for (let i = 0; i < 70; i++) { c.fillStyle = R() < .5 ? '#3a4048' : '#f4f6f8'; c.fillRect(-44 + R() * 74, 8 + R() * 58, 9, 3); } c.fillStyle = 'rgba(20,20,40,.3)'; c.fillRect(-44, 8 + (t * 1.4) % 58, 74, 9); c.restore(); dot(c, '#c8a45a', 41, 20, 4.4); dot(c, '#c8a45a', 41, 36, 4.4); c.strokeStyle = OL; c.lineWidth = 3; line(c, -6, 0, -30, -26); line(c, 4, 0, 34, -20); c.restore(); }
      S.bm.draw(c, cam, t); S.bm.ex = S.crowd.ex; S.bm.oh = S.crowd.oh;
      for (const b of S.bt) if (!b.t) bottle(c, X(b.x), b.y, 54, b.c, b.r, 1);
      L.cnt.draw(c, cam);
      for (const b of S.bt) if (b.t) { c.globalAlpha = Math.min(1, (200 - b.t) / 60); const R = seeded(b.x | 0); for (let i = 0; i < 9; i++) { const k = Math.min(b.t, 16), x = X(b.x) + (R() - .5) * k * 6, y = 400 - Math.sin(k / 16 * Math.PI) * R() * 40; fillPoly(c, b.c, [x, y - 6, x + 6, y + 2, x - 4, y + 2]); c.strokeStyle = OL; c.lineWidth = 1.4; c.stroke(); } c.globalAlpha = 1; }
      // neon
      const on = i => i === 5 ? 0 : i === 3 ? (Math.sin(t * .7) > .2 && (t % 97) < 70 ? 1 : 0) : i === 1 ? (t % 230 > 14 ? 1 : 0) : 1;
      // tabela tahtası: rafın üstüne iki zincirle yamuk asılmış (can çubuklarının altında kalsın diye aşağıda)
      c.save(); c.translate(X(846), 197); c.save(); c.rotate(-.012 + S.sw * .05); c.strokeStyle = OL; c.lineWidth = 7; line(c, -214, -46, -206, -190); line(c, 214, -46, 220, -190); c.strokeStyle = '#8a8c98'; c.lineWidth = 3.4; c.setLineDash([7, 4]); line(c, -214, -46, -206, -190); line(c, 214, -46, 220, -190); c.setLineDash([]);
      fillPoly(c, OL, [-257, -51, 250, -53, 256, 38, 240, 53, -254, 51]); fillPoly(c, '#2b1722', [-253, -47, 246, -49, 252, 36, 238, 49, -250, 47]); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; line(c, -252, -15, 249, -17); line(c, -251, 16, 250, 15); fillPoly(c, '#4a2a34', [-253, -47, 246, -49, 247, -44, -253, -42]); for (const [x, y] of [[-242, -36], [238, -38], [-240, 37]]) dot(c, '#8a8c98', x, y, 3); c.restore();
      for (let i = 0; i < 6; i++) { const o = on(i); c.save(); c.translate(-196 + i * 78, 0); if (i === 4) { c.translate(-8, 14); c.rotate(.3 + S.sw * 1.6); c.translate(8, 6); } else c.rotate([-.02, .03, 0, -.03, 0, .05][i]); if (o) { c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 96, '#ff2f68', .2); c.globalCompositeOperation = 'source-over'; } c.drawImage(L.neon[i][o], -75, -78); c.restore(); } for (let i = 0; i < 3; i++) { const o = i === 0 ? (t % 61 < 40 ? 1 : 0) : 1; c.save(); c.translate(276 + i * 42, 12); c.drawImage(L.bar[i][o], -75, -78); c.restore(); } c.restore();
      L.floor.draw(c, cam); L.fr0.draw(c, cam);
      // horlama
      { const x = X(1212); for (let i = 0; i < 3; i++) { const q = ((t + i * 40) % 120) / 120; txt(c, 'Z', x - 6 + q * 26 + Math.sin(q * 6) * 7, 424 - q * 74, 16 + q * 16, { fill: '#cfe4ff', a: 1 - q, st: OL, sw: 3, it: 1 }); } }
      // damla
      { const x = 1571 - cam.x * .735, q = t % 96; if (q < 40) { const y = 92 + q * q * .264; if (y < 512) { oval(c, x, y, 3, 6); c.fillStyle = '#9ac8d8'; c.fill(); } } else if (q < 54) { c.strokeStyle = `rgba(190,226,240,${1 - (q - 40) / 14})`; c.lineWidth = 2; oval(c, x, 512, (q - 40) * 1.4, (q - 40) * .4); c.stroke(); } }
      S.crowd.draw(c, cam, t);
      // çatlak lambalar ve ışık
      c.save(); c.globalCompositeOperation = 'lighter'; for (const [gx, a] of [[300, 1], [840, 1], [1390, S.fl % 6 > 2 ? .15 : 1]]) { c.save(); c.translate(gx + 60 - cam.x * .84, 128); c.rotate(-S.sw); c.globalAlpha = a * .62; c.drawImage(L.beam, -210, gx === 840 ? -72 : 18); c.restore(); } c.restore();
      for (const [gx, i] of [[300, 0], [840, 1], [1390, 2]]) { const x = gx + 60 - cam.x * .84, a = i === 2 && S.fl % 6 > 2 ? 0 : 1; c.save(); c.translate(x, i === 1 ? -116 : -20); c.rotate(-S.sw); c.strokeStyle = OL; c.lineWidth = 4; line(c, 0, -20, 0, 128); c.beginPath(); c.moveTo(-13, 126); c.quadraticCurveTo(-42, 138, -48, 164); c.lineTo(48, 164); c.quadraticCurveTo(42, 138, 13, 126); c.closePath(); c.fillStyle = ['#2f6a5a', '#8a2a2e', '#2f6a5a'][i]; c.fill(); c.lineWidth = 3.4; c.stroke(); if (i === 0) fillPoly(c, '#1d0e14', [20, 164, 30, 146, 40, 164]); c.fillStyle = 'rgba(255,255,255,.22)'; oval(c, -22, 146, 9, 4, -.6); c.fill(); dot(c, a ? '#fff6c8' : '#5a4a3a', 0, 167, 11); c.lineWidth = 2.4; c.stroke(); c.restore(); }
    },
    front(c, cam, S) { c.fillStyle = 'rgba(24,4,20,.10)'; c.fillRect(-60, -60, VW + 120, VH + 120); },
  };
}
