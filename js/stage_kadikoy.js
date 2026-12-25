'use strict';
/* GANİLER — harita 1: KADIKÖY
   Gün batımı, Haydarpaşa, vapur, Boğa, nostaljik tramvay, dükkânlar */
{
  const AMB = ['#7a2f6a', .16];

  /* ---------- uzak silüetler ---------- */
  function mosque(c, x, y, s, col, mins) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
    c.fillRect(-62, -26, 124, 26); c.fillRect(-44, -40, 88, 20);
    for (const [a, b, r] of [[0, -44, 30], [-36, -32, 16], [36, -32, 16], [-54, -24, 9], [54, -24, 9]]) { c.beginPath(); c.arc(a, b, r, Math.PI, 0); c.fill(); }
    c.fillRect(-1, -84, 2, 12);
    for (const m of mins) { c.fillRect(m - 2.4, -88, 4.8, 88); c.fillRect(m - 4, -64, 8, 3); c.fillRect(m - 4, -46, 8, 3); fillPoly(c, col, [m - 3.4, -88, m + 3.4, -88, m, -106]); }
    c.restore();
  }
  function skyline(c) {
    const a = '#b0607f', b = '#9a4f79', y = 374;
    // karşı yaka tepeleri
    c.fillStyle = a; c.beginPath(); c.moveTo(-60, y); c.quadraticCurveTo(60, 340, 210, 352); c.quadraticCurveTo(360, 322, 520, 346); c.quadraticCurveTo(700, 330, 860, 352); c.lineTo(1000, 344); c.quadraticCurveTo(1200, 330, 1440, 356); c.lineTo(1440, y); c.fill();
    const R = seeded(7); c.fillStyle = mix(a, b, .5); for (let i = 0; i < 120; i++) { const x = rndR(R, -40, 1440), h = rndR(R, 8, 24); c.fillRect(x, y - 14 - h * .8, rndR(R, 8, 20), h + 14); }
    mosque(c, 330, 352, .92, b, [-76, -62, 62, 76, -46, 46]); mosque(c, 520, 356, .8, b, [-70, 70, -58, 58]); mosque(c, 720, 360, .5, b, [-66, 66]);
    // Galata Kulesi
    c.fillStyle = b; c.fillRect(1010, 300, 22, 60); c.fillRect(1007, 306, 28, 5); fillPoly(c, b, [1007, 300, 1035, 300, 1021, 270]);
    c.fillStyle = 'rgba(255,220,150,.5)'; for (let i = 0; i < 46; i++) c.fillRect(rndR(R, 0, 1400), rndR(R, 344, 368), 2, 2);
  }
  const rndR = (R, a, b) => a + R() * (b - a);

  function haydarpasa(c) {
    const y = 424, W = '#d9906f', S = '#a9607a', RF = '#5a4270', OL = '#5a2b4c';
    c.save(); c.translate(250, y); c.lineWidth = 2; c.strokeStyle = OL;
    // rıhtım
    bx(c, -230, -10, 470, 24, '#a87078', OL, 2); c.fillStyle = '#c98c86'; c.fillRect(-229, -9, 468, 5);
    // ana blok
    bx(c, -128, -112, 256, 104, W, OL, 2); fillPoly(c, RF, [-134, -112, 134, -112, 112, -150, -112, -150]); c.stroke();
    // orta cephe + saat
    bx(c, -38, -140, 76, 132, mix(W, '#ffe0b0', .18), OL, 2); fillPoly(c, RF, [-44, -140, 44, -140, 0, -176]); c.stroke(); dot(c, '#ffe9b8', 0, -146, 9); c.stroke(); line(c, 0, -146, 0, -152); line(c, 0, -146, 5, -144);
    // köşe kuleleri
    for (const s of [-1, 1]) { bx(c, s * 146 - 20, -138, 40, 130, s < 0 ? mix(W, '#ffe0b0', .2) : S, OL, 2); fillPoly(c, RF, [s * 146 - 25, -138, s * 146 + 25, -138, s * 146, -206]); c.stroke(); line(c, s * 146, -206, s * 146, -218); }
    c.fillStyle = 'rgba(90,30,80,.26)'; c.fillRect(40, -112, 88, 104);
    // pencereler
    for (let r = 0; r < 3; r++) for (let i = -9; i <= 9; i++) { if (Math.abs(i) === 3) continue; const lit = (i * 7 + r * 5 + 40) % 5 < 2, x = i * 13; c.fillStyle = lit ? '#ffe08a' : '#6a3a62'; const yy = -100 + r * 30; c.beginPath(); c.arc(x, yy + 5, 3.8, Math.PI, 0); c.lineTo(x + 3.8, yy + 18); c.lineTo(x - 3.8, yy + 18); c.fill(); }
    for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { c.fillStyle = r === 1 ? '#ffe08a' : '#6a3a62'; c.fillRect(s * 146 - 9, -122 + r * 34, 6, 16); c.fillRect(s * 146 + 3, -122 + r * 34, 6, 16); }
    // merdivenler
    c.fillStyle = '#d9a08a'; for (let i = 0; i < 4; i++) c.fillRect(-60 - i * 6, -10 + i * 4, 120 + i * 12, 4);
    c.restore();
    // mendirek ve fener
    bx(c, 560, 420, 260, 10, '#7a4a68', '#4a2848', 2, 4); bx(c, 800, 380, 14, 42, '#f0d8d0', '#5a2b4c', 2); c.fillStyle = '#d0443c'; c.fillRect(801, 392, 12, 9); bx(c, 798, 372, 18, 9, '#d0443c', '#5a2b4c', 2); dot(c, '#ffeaa0', 807, 376, 3);
  }

  const vapur = c => {
    const OL = '#3a2040';
    fillPoly(c, '#3a3348', [-168, -34, 176, -34, 158, 0, -146, 0]); c.strokeStyle = OL; c.lineWidth = 2.5; c.stroke(); c.fillStyle = '#c8402f'; c.fillRect(-150, -8, 312, 5);
    bx(c, -150, -62, 306, 28, '#fbeee0', OL, 2.5); bx(c, -132, -90, 262, 28, '#fbeee0', OL, 2.5); bx(c, 40, -112, 66, 22, '#fbeee0', OL, 2.5, 3);
    c.fillStyle = 'rgba(150,60,100,.25)'; c.fillRect(-150, -62, 306, 5); c.fillRect(-132, -90, 262, 5);
    for (let i = 0; i < 17; i++) { c.fillStyle = i % 4 === 1 ? '#8a5a70' : '#ffd98a'; rr(c, -140 + i * 17, -54, 11, 12, 3); c.fill(); if (i < 14) { rr(c, -122 + i * 17.6, -82, 11, 12, 3); c.fill(); } }
    for (let i = 0; i < 4; i++) { c.fillStyle = '#ffd98a'; c.fillRect(45 + i * 15, -107, 11, 9); }
    bx(c, -40, -136, 34, 46, '#f0c33a', OL, 2.5, 3); c.fillStyle = '#2c2436'; c.fillRect(-39, -135, 32, 12); dot(c, '#f7f0e6', -23, -108, 7); c.strokeStyle = '#c8402f'; c.lineWidth = 2; line(c, -27, -108, -19, -108); line(c, -23, -112, -23, -104);
    c.strokeStyle = OL; c.lineWidth = 2; line(c, 118, -112, 118, -134); fillPoly(c, '#d8302f', [118, -134, 142, -128, 118, -121]); c.strokeStyle = '#d8b8a8'; line(c, -168, -46, -150, -46); line(c, 156, -46, 178, -46);
    txt(c, 'ŞEHİT GANİ', 98, -21, 13, { fill: '#fff', w: 700 });
  };
  const gull = (c, f) => { c.strokeStyle = '#2c1c34'; c.lineWidth = 2; const w = f ? -9 : 6; c.beginPath(); c.moveTo(-20, w * .6); c.quadraticCurveTo(-10, w - 8, 0, 0); c.quadraticCurveTo(10, w - 8, 20, w * .6); c.quadraticCurveTo(10, w - 2, 4, 5); c.lineTo(-4, 5); c.quadraticCurveTo(-10, w - 2, -20, w * .6); c.fillStyle = '#fff4ea'; c.fill(); c.stroke(); c.fillStyle = '#f0a030'; fillPoly(c, '#f0a030', [5, 0, 12, 2, 5, 4]); };

  /* ---------- Boğa ---------- */
  function boga(c) {
    const OL = '#241a18', B = '#7d6a4c', S = '#54452f', H = '#b69a68', pat = '#6f8a72';
    // kaide
    fillPoly(c, '#a58f92', [-150, 0, 150, 0, 136, -74, -136, -74]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); fillPoly(c, 'rgba(50,20,50,.25)', [20, 0, 150, 0, 136, -74, 30, -74]); bx(c, -144, -86, 288, 14, '#c4adae', OL, 3, 2); bx(c, -158, -10, 316, 12, '#8d787e', OL, 3, 2);
    bx(c, -58, -58, 116, 30, '#4a3c30', OL, 2.5, 2); txt(c, 'BOĞA', 0, -42, 22, { fill: '#e6cf9a', max: 100 });
    txt(c, 'buluşma noktası', 78, -18, 12, { fill: '#6a2f50', w: 700, it: 1, rot: -.05 }); c.strokeStyle = '#c23a5a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-120, -30); c.bezierCurveTo(-116, -46, -96, -44, -100, -28); c.bezierCurveTo(-104, -46, -82, -42, -86, -26); c.stroke();
    c.translate(-148, -86); c.lineWidth = 3.4; c.strokeStyle = OL;
    const leg = (p, w, col) => { tube(c, p, w); c.fillStyle = col; c.stroke(); c.fill(); }, hoof = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a || 0); fillPoly(c, '#2f2620', [-9, -10, 8, -10, 13, 0, -11, 0]); c.stroke(); c.restore(); };
    // uzak bacaklar
    leg([[112, -76], [118, -52], [104, -34], [112, -6]], [17, 12, 8, 7], S); hoof(112, 0);
    leg([[222, -92], [206, -58], [224, -34], [212, -6]], [24, 15, 8, 7], S); hoof(212, 0);
    // kuyruk
    c.beginPath(); c.moveTo(262, -140); c.bezierCurveTo(292, -158, 300, -200, 272, -214); c.bezierCurveTo(258, -218, 252, -206, 260, -200); c.lineWidth = 11; c.stroke(); c.strokeStyle = B; c.lineWidth = 5; c.stroke(); c.strokeStyle = OL; c.lineWidth = 3.4; oval(c, 258, -204, 13, 8, .5); c.fillStyle = S; c.fill(); c.stroke();
    // gövde
    const body = [[262, -142], [270, -112], [258, -84], [222, -74], [180, -62], [140, -60], [104, -54], [78, -66], [62, -92], [66, -126], [86, -158], [112, -172], [146, -158], [190, -152], [232, -156]];
    smooth(c, body, true); c.fillStyle = B; c.stroke(); c.fill(); c.save(); smooth(c, body, true); c.clip(); c.fillStyle = S; c.beginPath(); c.moveTo(60, -78); c.quadraticCurveTo(150, -96, 270, -92); c.lineTo(270, -40); c.lineTo(60, -40); c.fill(); c.fillStyle = H; c.globalAlpha = .75; oval(c, 112, -158, 30, 9, -.25); c.fill(); oval(c, 220, -147, 34, 7, .05); c.fill(); c.globalAlpha = .35; c.fillStyle = pat; oval(c, 170, -128, 40, 12); c.fill(); oval(c, 96, -100, 14, 26, .3); c.fill(); c.restore();
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(118, -146); c.quadraticCurveTo(134, -112, 112, -84); c.moveTo(214, -140); c.quadraticCurveTo(196, -110, 214, -84); c.stroke(); c.lineWidth = 3.4;
    // yakın bacaklar
    leg([[94, -90], [70, -58], [48, -46], [60, -14]], [22, 15, 9, 7], B); hoof(62, -6, .35);
    leg([[240, -112], [232, -64], [254, -36], [240, -6]], [28, 17, 9, 8], B); hoof(240, 0);
    // boyun + kafa
    smooth(c, [[112, -166], [72, -156], [48, -136], [40, -112], [58, -84], [84, -72], [104, -100]], true); c.fillStyle = B; c.fill(); c.beginPath(); c.moveTo(104, -168); c.quadraticCurveTo(62, -160, 44, -132); c.moveTo(54, -86); c.quadraticCurveTo(76, -66, 96, -70); c.stroke();
    // boynuz (uzak) – kafa – boynuz (yakın)
    const horn = p => { tube(c, p, [9, 8, 5, 1.5]); c.fillStyle = '#e2d3ae'; c.stroke(); c.fill(); };
    horn([[52, -130], [30, -140], [16, -160], [22, -182]]);
    const hd = [[62, -140], [40, -134], [18, -108], [2, -80], [4, -62], [22, -56], [44, -66], [66, -86], [76, -112]]; smooth(c, hd, true); c.fillStyle = B; c.stroke(); c.fill();
    c.save(); smooth(c, hd, true); c.clip(); c.fillStyle = H; c.globalAlpha = .6; c.beginPath(); c.moveTo(52, -138); c.lineTo(8, -84); c.lineTo(18, -80); c.lineTo(58, -124); c.fill(); c.globalAlpha = 1; c.fillStyle = S; c.beginPath(); c.moveTo(0, -58); c.quadraticCurveTo(40, -76, 74, -104); c.lineTo(76, -50); c.lineTo(0, -48); c.fill(); c.restore();
    dot(c, OL, 11, -70, 3.4); c.lineWidth = 2.4; c.beginPath(); c.moveTo(14, -60); c.quadraticCurveTo(24, -64, 32, -62); c.stroke(); fillPoly(c, '#f4e6b8', [38, -110, 50, -106, 42, -102]); dot(c, '#1a1010', 43, -106, 2.4); c.lineWidth = 3.4; line(c, 34, -114, 52, -109);
    horn([[66, -134], [84, -146], [86, -168], [70, -184]]);
    tube(c, [[72, -126], [88, -122], [100, -112]], [5, 7, 2]); c.fillStyle = S; c.stroke(); c.fill();
  }

  /* ---------- cadde ---------- */
  function win(c, x, y, w, h, o = {}) { bx(c, x, y, w, h, o.f || '#f0dcc8', OLB, 2.2); bx(c, x + 5, y + 5, w - 10, h - 10, o.lit ? '#ffcf74' : '#5b4a72', OLB, 2); c.fillStyle = o.lit ? 'rgba(255,250,210,.5)' : 'rgba(255,200,190,.35)'; fillPoly(c, c.fillStyle, [x + 8, y + h * .55, x + w * .55, y + 8, x + w * .75, y + 8, x + 8, y + h * .85]); c.strokeStyle = OLB; c.lineWidth = 2.4; line(c, x + w / 2, y + 5, x + w / 2, y + h - 5); line(c, x + 5, y + h * .34, x + w - 5, y + h * .34); if (o.cur) { c.fillStyle = o.cur; c.fillRect(x + 6, y + 6, 8, h - 12); c.fillRect(x + w - 14, y + 6, 8, h - 12); } }
  function balcony(c, x, y, w, col) { bx(c, x - 4, y + 32, w + 8, 7, '#d8b8a8', OLB, 2.4); c.strokeStyle = col || '#2c2034'; c.lineWidth = 2.6; line(c, x, y, x + w, y); for (let i = 0; i <= w; i += 11) line(c, x + i, y, x + i, y + 32); }
  function ac(c, x, y) { bx(c, x, y, 42, 28, '#ece2dc', OLB, 2.2, 3); circ(c, x + 15, y + 14, 10); c.fillStyle = '#b8a8ac'; c.fill(); c.stroke(); line(c, x + 30, y + 8, x + 38, y + 8); line(c, x + 30, y + 14, x + 38, y + 14); }
  function awning(c, x, y, w, h, a, b) { const n = Math.round(w / 26), s = w / n; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(x + i * s + 6 - i * 12 / n, y); c.lineTo(x + (i + 1) * s + 6 - (i + 1) * 12 / n, y); c.lineTo(x + (i + 1) * s, y + h); c.arc(x + (i + .5) * s, y + h, s / 2, 0, Math.PI); c.closePath(); c.fillStyle = i % 2 ? a : b; c.fill(); } c.strokeStyle = OLB; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 6, y); c.lineTo(x, y + h); for (let i = 0; i < n; i++) c.arc(x + (i + .5) * s, y + h, s / 2, Math.PI, 0, true); c.lineTo(x + w - 6, y); c.closePath(); c.stroke(); }
  function lamp(c, x, y, h) { c.strokeStyle = OLB; c.lineWidth = 11; line(c, x, y, x, y - h); c.strokeStyle = '#3c4a5c'; c.lineWidth = 6; line(c, x, y, x, y - h); bx(c, x - 10, y - 26, 20, 26, '#3c4a5c', OLB, 2.5, 3); c.strokeStyle = OLB; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 34, y - h + 16); c.quadraticCurveTo(x, y - h - 26, x + 34, y - h + 16); c.stroke(); c.strokeStyle = '#3c4a5c'; c.lineWidth = 4; c.stroke(); for (const s of [-34, 34]) { dot(c, '#fff0c0', x + s, y - h + 26, 13); c.strokeStyle = OLB; c.lineWidth = 2.5; c.stroke(); } }

  function street(c, W) {
    const R = seeded(21);
    /* rıhtım */
    bricks(c, -PAD, 492, 900, 50, R, { gap: '#5a3a58', col: '#b98a88', col2: '#94697a', w: 62, h: 25 }); c.strokeStyle = OLB; c.lineWidth = 3; line(c, -PAD, 492, 850, 492); bx(c, -PAD, 484, 896, 11, '#d6a698', OLB, 2.5);
    c.strokeStyle = OLB; c.lineWidth = 7; line(c, -PAD, 430, 830, 430); line(c, -PAD, 456, 830, 456); c.strokeStyle = '#e8e0ea'; c.lineWidth = 3.4; line(c, -PAD, 430, 830, 430); line(c, -PAD, 456, 830, 456);
    for (let x = -20; x < 850; x += 74) { bx(c, x - 5, 420, 10, 66, '#e8e0ea', OLB, 2.4, 2); dot(c, '#e8e0ea', x, 418, 6); c.stroke(); }
    // can simidi, olta
    c.strokeStyle = OLB; c.lineWidth = 13; circ(c, 350, 452, 17); c.stroke(); c.strokeStyle = '#ef6a3a'; c.lineWidth = 8.5; c.stroke(); c.strokeStyle = '#fff'; for (const a of [0, 1.57, 3.14, 4.71]) { c.beginPath(); c.arc(350, 452, 17, a - .22, a + .22); c.stroke(); }
    c.strokeStyle = OLB; c.lineWidth = 4; line(c, 726, 484, 668, 348); c.lineWidth = 1.2; c.strokeStyle = '#ffe8d0'; c.beginPath(); c.moveTo(668, 348); c.quadraticCurveTo(650, 400, 648, 484); c.stroke(); bx(c, 734, 512, 30, 30, '#3f7fb0', OLB, 2.5, 3);
    lamp(c, 262, 542, 300); lamp(c, 660, 542, 300);
    // iskele tabelası
    c.strokeStyle = OLB; c.lineWidth = 12; line(c, 420, 542, 420, 290); line(c, 604, 542, 604, 290); c.strokeStyle = '#8a93a8'; c.lineWidth = 7; line(c, 420, 542, 420, 290); line(c, 604, 542, 604, 290);
    sig(c, 'KADIKÖY', 392, 262, 240, 62, { bg: '#154a9a', in: '#ffffff', size: 42 }); sig(c, 'İSKELESİ  ⟵  VAPUR', 392, 326, 240, 26, { bg: '#f4c22a', fg: '#1a2a5a', size: 17 });
    // simit arabası
    c.save(); c.translate(150, 540); for (const x of [-46, 46]) { c.strokeStyle = OLB; c.lineWidth = 9; circ(c, x, -18, 19); c.stroke(); c.strokeStyle = '#d8b060'; c.lineWidth = 4; c.stroke(); for (let a = 0; a < 3; a++) line(c, x - 18 * Math.cos(a), -18 - 18 * Math.sin(a), x + 18 * Math.cos(a), -18 + 18 * Math.sin(a)); }
    bx(c, -76, -92, 152, 58, '#d3262b', OLB, 3, 4); c.fillStyle = '#ffd24a'; c.fillRect(-74, -88, 148, 5); c.fillRect(-74, -44, 148, 5); txt(c, 'SİMİT', 0, -65, 32, { fill: ['#fff', '#ffe27a'], st: '#7a1018', sw: 6, it: 1 });
    bx(c, -70, -160, 140, 68, 'rgba(255,236,200,.55)', OLB, 3); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { c.strokeStyle = '#6a3212'; c.lineWidth = 8; circ(c, -54 + i * 21.5, -104 - r * 17, 7); c.stroke(); c.strokeStyle = '#d08a3a'; c.lineWidth = 4.5; c.stroke(); } bx(c, -78, -170, 156, 11, '#d3262b', OLB, 3, 3); c.strokeStyle = OLB; c.lineWidth = 3; line(c, -70, -160, -70, -92); line(c, 70, -160, 70, -92);
    c.restore();

    /* çınar + boğa */
    c.save(); c.translate(1066, 540); tube(c, [[0, 0], [-6, -120], [4, -240], [-14, -340], [-50, -440]], [26, 20, 18, 15, 9]); c.fillStyle = '#7a5564'; c.strokeStyle = OLB; c.lineWidth = 3; c.stroke(); c.fill(); tube(c, [[2, -250], [30, -330], [70, -410]], [12, 9, 5]); c.stroke(); c.fill(); c.fillStyle = '#a58088'; for (const [x, y] of [[-8, -60], [6, -130], [-6, -190], [2, -270]]) { oval(c, x, y, 7, 12, .3); c.fill(); }
    const leaf = [[-150, -400, 62], [-90, -450, 74], [-10, -470, 84], [70, -460, 72], [130, -410, 56], [-50, -400, 60], [50, -400, 58], [-190, -440, 46]]; c.fillStyle = OLB; for (const [x, y, r] of leaf) { circ(c, x, y, r + 3); c.fill(); } c.fillStyle = '#6a4a62'; for (const [x, y, r] of leaf) { circ(c, x, y, r); c.fill(); } c.fillStyle = '#8f5f62'; for (const [x, y, r] of leaf) { circ(c, x - r * .2, y + r * .16, r * .74); c.fill(); } c.fillStyle = '#c98664'; for (let i = 0; i < 90; i++) { const l = leaf[i % 8]; oval(c, l[0] + rndR(R, -.8, .6) * l[2], l[1] + rndR(R, -.4, .9) * l[2], 7, 4, R() * 3); c.fill(); } c.restore();
    c.save(); c.translate(906, 541); boga(c); c.restore();

    /* bina 1: plakçı + sahaf */
    const X1 = 1130, W1 = 250; bx(c, X1, -40, W1, 581, '#e2a878', OLB, 3); shade(c, X1, 100, W1, 440, .3); c.fillStyle = '#c98a68'; for (let y = 0; y < 220; y += 16) c.fillRect(X1 + 2, y, 14, 9), c.fillRect(X1 + W1 - 16, y, 14, 9); bx(c, X1 - 6, 232, W1 + 12, 12, '#f0c8a0', OLB, 2.6);
    win(c, X1 + 28, 20, 74, 108, { lit: 1, cur: '#c85a5a' }); win(c, X1 + 148, 20, 74, 108); balcony(c, X1 + 18, 118, 94); balcony(c, X1 + 138, 118, 94); for (const x of [30, 58, 92]) pot(c, X1 + x, 118, .7, '#ff5a7a'); for (const x of [150, 204]) pot(c, X1 + x, 118, .7, '#ffd23a'); ac(c, X1 + 104, 176);
    c.strokeStyle = '#fff0e0'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(X1 + 20, 164); c.quadraticCurveTo(X1 + 60, 172, X1 + 104, 164); c.stroke(); for (const [x, q, w] of [[26, '#5a9ad0', 20], [50, '#f0e8f0', 22], [76, '#d0504a', 18]]) { bx(c, X1 + x, 168, w, 28, q, OLB, 1.8); }
    sig(c, 'PLAK & SAHAF', X1 + 8, 246, W1 - 16, 46, { bg: '#2a2140', fg: '#ffd84a', in: '#ffd84a', size: 32 });
    bx(c, X1 + 12, 300, 150, 176, '#ffce7c', OLB, 3); c.save(); c.beginPath(); c.rect(X1 + 14, 302, 146, 172); c.clip(); shade(c, X1 + 12, 300, 150, 176, .35); const cv = ['#d83a4a', '#2f7fb8', '#f0b92a', '#4a9a5a', '#8a4ab0', '#f0ead8', '#2a2430', '#e8793a']; for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const x = X1 + 21 + i * 35, y = 310 + r * 38, q = cv[(i * 3 + r * 5) % 8]; bx(c, x, y, 30, 30, q, OLB, 1.8); if ((i + r) % 2) { dot(c, '#1a141c', x + 15, y + 15, 10); dot(c, q === '#2a2430' ? '#f0b92a' : '#f0ead8', x + 15, y + 15, 3.6); } else { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x + 5, y + 5, 20, 4); dot(c, mix(q, '#000000', .3), x + 16, y + 19, 6); } } c.restore();
    for (let i = 0; i < 2; i++) { bx(c, X1 + 10 + i * 80, 478, 74, 62, '#a8743e', OLB, 2.6, 2); c.fillStyle = '#7a4c22'; c.fillRect(X1 + 12 + i * 80, 500, 70, 5); for (let j = 0; j < 11; j++) { c.fillStyle = cv[(j * 5 + i) % 8]; c.fillRect(X1 + 14 + i * 80 + j * 6, 462 + (j * 7 % 5), 5, 20); } } txt(c, 'HEPSİ 5₺', X1 + 47, 520, 16, { fill: '#fff4d0', w: 700, rot: -.05 });
    bx(c, X1 + 172, 304, 66, 236, '#4a3050', OLB, 3); bx(c, X1 + 180, 314, 50, 118, '#ffb95e', OLB, 2.4); bx(c, X1 + 184, 372, 42, 24, '#fff4e0', OLB, 2, 2); txt(c, 'AÇIK', X1 + 205, 384, 16, { fill: '#c0282a' }); dot(c, '#e8c860', X1 + 226, 452, 4); awning(c, X1 + 2, 292, W1 - 4, 22, '#c8384a', '#ffe8d0');

    /* bina 2: pasaj + duvar resmi */
    const X2 = 1380, W2 = 214; bx(c, X2, -40, W2, 581, '#7f8fb0', OLB, 3); shade(c, X2, 60, W2, 480, .3);
    c.save(); c.beginPath(); c.rect(X2 + 2, -40, W2 - 4, 270); c.clip(); c.fillStyle = '#f2b13c'; c.fillRect(X2, -40, W2, 270); c.fillStyle = '#e8663c'; circ(c, X2 + 108, 90, 108); c.fill(); c.fillStyle = '#2f9a9a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(X2 + 108, 230); const a = -2.9 + i * .33; c.lineTo(X2 + 108 + Math.cos(a) * 320, 230 + Math.sin(a) * 320); c.lineTo(X2 + 108 + Math.cos(a + .14) * 320, 230 + Math.sin(a + .14) * 320); if (i % 2) c.fill(); }
    // kulaklıklı kedi
    c.translate(X2 + 108, 130); c.fillStyle = '#2b2540'; fillPoly(c, '#2b2540', [-62, -28, -56, -92, -20, -58]); fillPoly(c, '#2b2540', [62, -28, 56, -92, 20, -58]); oval(c, 0, 0, 70, 60); c.fill(); fillPoly(c, '#f08aa0', [-53, -44, -51, -78, -30, -58]); fillPoly(c, '#f08aa0', [53, -44, 51, -78, 30, -58]); c.beginPath(); c.moveTo(-90, 110); c.quadraticCurveTo(-70, 40, 0, 44); c.quadraticCurveTo(70, 40, 90, 110); c.fill(); for (const s of [-1, 1]) { oval(c, s * 27, -4, 16, 19); c.fillStyle = '#ffe05a'; c.fill(); oval(c, s * 25, -2, 5, 15); c.fillStyle = '#14101c'; c.fill(); dot(c, '#fff', s * 22, -9, 3.4); } fillPoly(c, '#f08aa0', [-7, 17, 7, 17, 0, 25]); c.strokeStyle = '#f7eedd'; c.lineWidth = 2.4; for (const s of [-1, 1]) for (const d of [-4, 4, 12]) line(c, s * 16, 24 + d * .4, s * 76, 18 + d * 1.6); c.strokeStyle = '#d8304a'; c.lineWidth = 13; c.beginPath(); c.arc(0, -6, 78, Math.PI + .1, -.1); c.stroke(); for (const s of [-1, 1]) { rr(c, s * 78 - 15, -24, 30, 52, 12); c.fillStyle = '#d8304a'; c.fill(); rr(c, s * 78 - 7, -14, 14, 32, 7); c.fillStyle = '#ffe0a0'; c.fill(); } c.restore();
    c.strokeStyle = OLB; c.lineWidth = 3; line(c, X2, 231, X2 + W2, 231);
    sig(c, 'AKMAR PASAJI', X2 + 12, 240, W2 - 24, 44, { bg: '#e8e2d0', fg: '#8a1a2a', in: '#8a1a2a', size: 30 });
    c.beginPath(); c.moveTo(X2 + 26, 541); c.lineTo(X2 + 26, 372); c.arc(X2 + 107, 372, 81, Math.PI, 0); c.lineTo(X2 + 188, 541); c.closePath(); c.fillStyle = '#3a2448'; c.fill(); c.strokeStyle = OLB; c.lineWidth = 4; c.stroke(); c.save(); c.clip(); glow(c, X2 + 107, 400, 130, '#ff9a4a', .7); for (let i = 0; i < 4; i++) { const w = 70 - i * 15; c.strokeStyle = `rgba(255,190,110,${.7 - i * .13})`; c.lineWidth = 3; c.strokeRect(X2 + 107 - w, 372 - w * .6, w * 2, 300); dot(c, '#fff2c0', X2 + 107, 366 - w * .5, 5 - i * .8); } for (const [x, q] of [[34, '#d83a4a'], [150, '#3a8ab8']]) { bx(c, X2 + x, 420, 30, 120, q, OLB, 2.2); for (let i = 0; i < 4; i++) { c.fillStyle = cv[(i * 3 + x) % 8]; c.fillRect(X2 + x + 5, 428 + i * 26, 20, 18); } } c.restore();
    for (const [x, y, q, s, r] of [[8, 312, '#201822', 'METAL', -.06], [190, 330, '#f0d040', 'ROCK', .08], [6, 400, '#c8304a', 'KONSER', .04], [192, 420, '#e8e0d0', 'ARANIYOR', -.05]]) { c.save(); c.translate(X2 + x + 8, y + 30); c.rotate(r); bx(c, -13, -30, 28, 56, q, OLB, 1.8); txt(c, s, 1, -20, 9, { fill: q === '#201822' || q === '#c8304a' ? '#fff' : '#201822', max: 25, mx: 0 }); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-8, -8, 18, 22); c.restore(); }

    /* bina 3: turşucu */
    const X3 = 1594, W3 = W + PAD - X3; bx(c, X3, -40, W3 + 20, 581, '#d06a5c', OLB, 3); shade(c, X3, 60, W3 + 20, 480, .3); bx(c, X3 + 22, 14, 110, 196, '#e88a70', OLB, 3); fillPoly(c, '#8a3f4a', [X3 + 14, 14, X3 + 140, 14, X3 + 126, -10, X3 + 28, -10]); c.stroke(); win(c, X3 + 32, 40, 40, 100, { lit: 1 }); win(c, X3 + 82, 40, 40, 100, { lit: 1, cur: '#fff4e0' }); bx(c, X3 + 16, 206, 122, 11, '#8a3f4a', OLB, 2.5);
    sig(c, 'MEŞHUR TURŞUCU', X3 + 6, 240, W3 + 8, 44, { bg: '#1e6a42', fg: '#fff2b0', in: '#fff2b0', size: 28 }); bx(c, X3 + 10, 316, W3, 160, '#fff0c0', OLB, 3); const jr = ['#d8344a', '#8fb02a', '#e8a020', '#c84a7a', '#5a9a3a', '#e06a2a']; for (let r = 0; r < 3; r++) { bx(c, X3 + 10, 360 + r * 52, W3, 7, '#8a5a34', OLB, 2); for (let i = 0; i < 5; i++) { const x = X3 + 18 + i * 33, y = 322 + r * 52; bx(c, x, y + 6, 26, 32, jr[(i * 2 + r) % 6], OLB, 2, 5); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 4, y + 11, 4, 21); bx(c, x + 3, y, 20, 7, '#f0e8d8', OLB, 1.8, 2); } } awning(c, X3 + 2, 286, W3 + 10, 24, '#2f8a56', '#fff4d8'); bx(c, X3 + 8, 480, W3, 60, '#8a4038', OLB, 3);
    // tramvay durağı levhası
    c.strokeStyle = OLB; c.lineWidth = 8; line(c, 1378, 541, 1378, 350); c.strokeStyle = '#c8ccd8'; c.lineWidth = 4; line(c, 1378, 541, 1378, 350); circ(c, 1378, 334, 21); c.fillStyle = '#c8202c'; c.fill(); c.strokeStyle = OLB; c.lineWidth = 3; c.stroke(); txt(c, 'T', 1378, 336, 28, { fill: '#fff' }); sig(c, 'MODA →', 1342, 358, 72, 20, { bg: '#fff', fg: '#c8202c', size: 14, mx: 8 });
    // tramvay teli
    c.strokeStyle = 'rgba(40,20,40,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-PAD, 196); for (let x = -PAD; x < W + PAD; x += 240) c.quadraticCurveTo(x + 120, 212, x + 240, 196); c.stroke();
  }

  const tram = c => {
    const OL = '#2a1420', L = 640; c.lineWidth = 3.5; c.strokeStyle = OL;
    // tekerlek, etek
    bx(c, 60, -26, L - 120, 20, '#2f2a34', OL, 3); for (const x of [120, 176, L - 176, L - 120]) { dot(c, '#56505e', x, -12, 15); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); dot(c, '#2a2430', x, -12, 6); }
    c.beginPath(); c.moveTo(24, -28); c.lineTo(14, -134); c.lineTo(L - 14, -134); c.lineTo(L - 24, -28); c.closePath(); c.fillStyle = '#c91f2b'; c.fill(); c.lineWidth = 3.5; c.stroke(); c.fillStyle = '#8e1522'; c.fillRect(22, -50, L - 44, 20); c.fillStyle = '#ffdf8a'; c.fillRect(16, -124, L - 32, 5); c.fillRect(20, -56, L - 40, 4);
    c.beginPath(); c.moveTo(14, -134); c.lineTo(22, -244); c.quadraticCurveTo(26, -262, 52, -264); c.lineTo(L - 52, -264); c.quadraticCurveTo(L - 26, -262, L - 22, -244); c.lineTo(L - 14, -134); c.closePath(); c.fillStyle = '#fbe9cf'; c.fill(); c.stroke();
    rr(c, 60, -280, L - 120, 18, 8); c.fillStyle = '#8e97a8'; c.fill(); c.stroke();
    const wn = (x, w, i) => { bx(c, x, -232, w, 88, '#5a3c5e', OL, 3, 6); c.save(); rr(c, x, -232, w, 88, 6); c.clip(); c.fillStyle = 'rgba(255,196,110,.55)'; c.fillRect(x, -232, w, 88); if (i >= 0) { const q = ['#e0a67e', '#c98a62', '#f0c09a'][i % 3], hh = ['#2c1d1a', '#8a4a2a', '#d8c0a0', '#1a1420'][i % 4]; c.fillStyle = ['#3f6a9a', '#9a3f5a', '#4f8a5a', '#c0a040'][i % 4]; rr(c, x + w / 2 - 22, -170, 44, 50, 12); c.fill(); dot(c, hh, x + w / 2, -188, 17); oval(c, x + w / 2 + 2, -183, 12, 14); c.fillStyle = q; c.fill(); dot(c, '#1c1018', x + w / 2 + 6, -186, 1.8); dot(c, '#1c1018', x + w / 2 - 2, -186, 1.8); } c.fillStyle = 'rgba(255,240,230,.3)'; fillPoly(c, c.fillStyle, [x, -170, x + w * .7, -232, x + w, -232, x, -146]); c.restore(); };
    for (let i = 0; i < 6; i++) wn(132 + i * 66, 54, [0, 3, -1, 1, 2, -1][i]);
    for (const x of [48, L - 106]) { bx(c, x, -236, 62, 204, '#e8d4b8', OL, 3, 4); bx(c, x + 6, -228, 22, 110, '#6a4a6a', OL, 2.4, 3); bx(c, x + 34, -228, 22, 110, '#6a4a6a', OL, 2.4, 3); c.fillStyle = 'rgba(255,196,110,.5)'; c.fillRect(x + 8, -226, 18, 106); c.fillRect(x + 36, -226, 18, 106); line(c, x + 31, -236, x + 31, -32); }
    sig(c, 'KADIKÖY – MODA', 190, -258, 260, 24, { bg: '#1a1622', fg: '#ffcf3a', size: 18, r: 4 }); txt(c, '20', 300, -90, 40, { fill: '#ffdf8a', st: '#6a0c18', sw: 6 }); txt(c, 'NOSTALJİK TRAMVAY', 420, -88, 15, { fill: '#ffe9c0', w: 700 });
    dot(c, '#fff6c8', 22, -88, 10); c.lineWidth = 3; c.strokeStyle = OL; c.stroke(); dot(c, '#ff5a3a', L - 22, -88, 7); c.stroke();
    c.lineWidth = 4; line(c, 300, -280, 330, -312); line(c, 360, -280, 330, -312); line(c, 330, -312, 306, -344); line(c, 330, -312, 354, -344); line(c, 292, -346, 368, -346);
  };

  function ground(c, G) {
    const R = seeded(5), rows = G.rows(.052);
    c.fillStyle = '#6a4a62'; c.fillRect(0, FY0, G.W, G.y1 - FY0);
    for (let i = 0; i < rows.length - 1; i++) {
      const y = rows[i], y2 = rows[i + 1], h = y2 - y, w = 46, off = i % 2 ? w / 2 : 0;
      for (let g = Math.floor(G.L / w) * w; g < G.R; g += w) {
        const a = G.X(g + off, y), b = G.X(g + off + w, y), a2 = G.X(g + off, y2), b2 = G.X(g + off + w, y2), q = mix(mix('#a87a80', '#8a6078', R()), '#e0a488', R() * R() * .8), m = Math.max(1, h * .1);
        c.fillStyle = mix(q, '#ffd0a0', clamp((y - FY0) / 400, 0, .25)); c.beginPath(); c.moveTo(a + m, y + m); c.lineTo(b - m, y + m); c.lineTo(b2 - m, y2 - m * .4); c.lineTo(a2 + m, y2 - m * .4); c.fill();
        c.fillStyle = 'rgba(255,225,190,.22)'; c.fillRect(a + m + 1, y + m, b - a - m * 2 - 2, Math.max(1, h * .14));
      }
    }
    // kaldırım kenarı
    c.fillStyle = '#d8b0a0'; c.fillRect(0, FY0, G.W, 6); c.fillStyle = '#7a5468'; c.fillRect(0, FY0 + 6, G.W, 5); c.strokeStyle = OLB; c.lineWidth = 2; line(c, 0, FY0 + 11, G.W, FY0 + 11);
    // raylar
    for (const y of [570, 594]) { c.fillStyle = '#7d6070'; c.fillRect(0, y - 7, G.W, 14); c.fillStyle = '#2f2030'; c.fillRect(0, y - 3, G.W, 7); c.fillStyle = '#f0d8d0'; c.fillRect(0, y - 3, G.W, 2.6); c.fillStyle = '#b89aa8'; c.fillRect(0, y - .4, G.W, 1.6); }
    // rögar, lekeler
    const mx = G.X(1190, 664); c.save(); c.translate(mx, 664); c.scale(1, .32); circ(c, 0, 0, 50); c.fillStyle = '#5a4356'; c.fill(); c.strokeStyle = '#2f1f30'; c.lineWidth = 6; c.stroke(); circ(c, 0, 0, 40); c.lineWidth = 3; c.stroke(); txt(c, 'İSKİ', 0, 2, 32, { fill: '#a88a98' }); c.restore();
    for (let i = 0; i < 14; i++) { c.fillStyle = 'rgba(60,24,60,.13)'; oval(c, R() * G.W, rndR(R, 610, 740), rndR(R, 30, 90), rndR(R, 4, 11)); c.fill(); }
    const g = c.createLinearGradient(0, FY0, 0, G.y1); g.addColorStop(0, 'rgba(70,20,80,.42)'); g.addColorStop(.35, 'rgba(255,150,90,.08)'); g.addColorStop(1, 'rgba(60,16,70,.38)'); c.fillStyle = g; c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }

  window.MANZARA = { mosque, vapur, gull };      // Üsküdar ve Havacılar da kullanıyor
  STAGES.kadikoy = {
    name: 'KADIKÖY', sub: 'Rıhtım, gün batımı', music: 'kadikoy', col: '#ff8a4a', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 420, c => {
          c.fillStyle = vgrad(c, -PAD, 380, [0, '#3a3a7c'], [.32, '#7d5399'], [.58, '#d9688c'], [.8, '#ff9a68'], [1, '#ffdb94']); c.fillRect(-PAD, -PAD, 1500, 470);
          glow(c, 560, 322, 330, '#fff0b0', .75); dot(c, '#fff6d0', 560, 322, 46);
          const R = seeded(3); for (let i = 0; i < 16; i++) { const y = 20 + i * 19, w = rndR(R, 120, 420), x = rndR(R, -100, 1300), h = rndR(R, 7, 15); for (const [d, q, a] of [[0, i < 7 ? '#a5679c' : '#e8788a', .7], [h * .5, i < 7 ? '#ff9a8a' : '#ffc890', .75]]) { c.globalAlpha = a; c.fillStyle = q; c.beginPath(); c.moveTo(x, y + d); c.bezierCurveTo(x + w * .2, y - h + d, x + w * .4, y - h * 1.6 + d, x + w * .55, y - h * .7 + d); c.bezierCurveTo(x + w * .7, y - h * 1.4 + d, x + w * .9, y - h * .4 + d, x + w, y + d); c.quadraticCurveTo(x + w * .5, y + h * .5 + d, x, y + d); c.fill(); } c.globalAlpha = 1; }
        }, 1),
        far: lay(.1, 230, 580, c => { skyline(c); c.fillStyle = vgrad(c, 374, 560, '#ffb27e', '#d9708a', '#8a4a86', '#5a3a78'); c.fillRect(-PAD, 374, 1500, 210); const R = seeded(9); for (let i = 0; i < 260; i++) { const y = 378 + R() * R() * 170, w = 10 + (y - 374) * .32 * R(); c.fillStyle = R() < .5 ? 'rgba(255,220,170,.5)' : 'rgba(90,40,110,.34)'; c.fillRect(R() * 1440 - 40, y, w, 1.4 + (y - 374) * .012); } }),
        hay: lay(.2, 190, 480, c => { haydarpasa(c); c.save(); c.globalAlpha = .22; c.translate(0, 862); c.scale(1, -1); c.beginPath(); c.rect(-PAD, 380, 1600, 44); c.clip(); haydarpasa(c); c.restore(); }),
        hill: lay(.45, 120, 520, (c, W) => {
          const R = seeded(12); for (let j = 0; j < 2; j++) for (let x = 760 + j * 40; x < W + PAD;) { const w = rndR(R, 74, 130), h = rndR(R, 130, 270) - j * 50, y = 505 - h, q = mix(['#a85a80', '#b8688a', '#985078', '#c27488'][irndR(R, 4)], '#e8887a', j * .25); bx(c, x, y, w, h + 10, q, '#5a2b5a', 2); c.fillStyle = mix(q, '#4a2060', .35); c.fillRect(x + w * .72, y, w * .28, h); if (R() < .5) { bx(c, x + 14, y - 16, 22, 16, mix(q, '#4a2060', .3), '#5a2b5a', 2); } for (let r = 0; r < Math.floor(h / 34); r++) for (let i = 0; i < 4; i++) { c.fillStyle = R() < .42 ? '#ffd888' : mix(q, '#3a1a50', .5); c.fillRect(x + 10 + i * (w - 20) / 4, y + 14 + r * 34, (w - 20) / 4 - 7, 17); } x += w - 3; }
          c.fillStyle = '#6a3a68'; for (let x = 700; x < W + PAD; x += 46) { circ(c, x + R() * 20, 498, 26 + R() * 14); c.fill(); }
        }),
        st: lay(.72, -PAD, 560, street),
        floor: flr(.72, ground),
        vap: sprite('vapur', 370, 160, c => { c.translate(0, 0); vapur(c); }), tram: sprite('tram', 680, 370, c => { c.translate(-320, 0); tram(c); }),
        npc: [
          { skin: '#c98a62', hair: '#d8d0c8', hs: 'bald', mus: '#d8d0c8', top: '#f4ece0', apron: '#d3262b', pants: '#4a4458', belly: 8, hat: 'kasket', hatc: '#6a5a50' },
          { skin: '#eebc96', hs: 'scarf', hair: '#7a4a9a', top: '#9a5a4a', skirt: '#4a3a5a', h: 206, w: 1.1, prop: c => { fillPoly(c, '#5aa86a', [-12, 0, 14, 0, 18, 40, -14, 40]); c.strokeStyle = '#22131e'; c.lineWidth = 2.4; c.stroke(); } },
          { skin: '#f0c4a0', hs: 'long', hair: '#a8442a', top: '#3f8a8a', pants: '#2f3a5c', hat: 'beanie', hatc: '#e0a020', glass: 1, sleeve: 2, h: 222 },
          { skin: '#d89a70', hs: 'afro', hair: '#2a1a18', top: '#e8c84a', pants: '#5a3a3a', beard: '#2a1a18', prop: c => { c.rotate(-.5); oval(c, 6, 14, 22, 27); c.fillStyle = '#d8843a'; c.fill(); c.strokeStyle = '#22131e'; c.lineWidth = 2.6; c.stroke(); dot(c, '#3a1a14', 6, 10, 7); bx(c, 2, -66, 8, 62, '#6a3a22', '#22131e', 2.2); bx(c, -1, -80, 14, 16, '#3a2018', '#22131e', 2.2); } },
          { skin: '#e8b48c', hs: 'mohawk', hair: '#e02a7a', top: '#2a2430', pants: '#3a3f58', sleeve: 0, arms: 'x', deco: (c, n) => txt(c, 'PUNK', 0, n + 34, 13, { fill: '#f0e8e0' }) },
          { skin: '#e0a67e', hair: '#5a4a44', top: '#6a5a8a', pants: '#8a7a6a', beard: '#8a7a70', glass: 1, sleeve: 2, belly: 6, prop: c => bx(c, -10, -12, 22, 28, '#c8384a', '#22131e', 2.4, 2) },
          { skin: '#f4cba8', hs: 'bun', hair: '#d8a850', top: '#f06a7a', pants: '#e8e0f0', h: 214, prop: c => { bx(c, -12, -6, 28, 20, '#2a2430', '#22131e', 2.4, 3); dot(c, '#8ab0d0', 2, 4, 7); } },
        ].map((o, i) => npcFrames('kad' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, y = 549, p = .73, f = S.fans.map(i => fanFrames(i, AMB));
      C.add(n[0], 42, y - 2, p); C.add(n[1], 330, y, p); C.add(n[2], 545, y, p); C.add(n[3], 738, y, p); C.add(n[4], 1476, y, p); C.add(n[5], 1160, y - 2, p); C.add(n[6], 1636, y, p, 1);
      if (f[0]) C.add(f[0], 446, y + 3, p + .01); if (f[1]) C.add(f[1], 640, y + 4, p + .01); if (f[2]) C.add(f[2], 1086, y + 4, p + .01, 1); if (f[3]) C.add(f[3], 1262, y + 4, p + .01, 1); if (f[4]) C.add(f[4], 1380, y + 5, p + .01, 1);
      S.tr = 420; S.gl = [0, 1, 2, 3, 4].map(i => ({ x: 200 + i * 230, y: 90 + i * 37 % 120, v: .8 + i * .23, s: .7 + i * .13 }));
    },
    tick(S, W) {
      if (S.tr > 0 && --S.tr === 60) Audio2.sfx('bell');
      if (S.tr <= 0) { S.tx = (S.tx === undefined ? -1000 : S.tx) + 5.4; if (S.tx > 2900) { S.tx = undefined; S.tr = 1100; } }
      if (S.t % 1400 === 300) Audio2.sfx('horn'); if (S.t % 760 === 420) Audio2.sfx('gull');
    },
    back(c, cam, S) {
      const L = S.L, t = S.t;
      L.sky.draw(c, cam); L.far.draw(c, cam);
      // güneşin sudaki yolu
      const sx = 560 - cam.x * .08; for (let i = 0; i < 26; i++) { const y = 378 + i * 6.2, w = (10 + i * 2.6) * (.6 + .4 * Math.sin(t * .05 + i * 1.7)), o = Math.sin(t * .03 + i * 2.1) * (3 + i * .7); c.fillStyle = `rgba(255,244,190,${.75 - i * .02})`; c.fillRect(sx - w + o, y, w * 2, 2 + i * .06); }
      L.hay.draw(c, cam);
      // vapur
      const vx = (t * .42) % 1900 - 260, s = L.vap, x = vx - cam.x * .3; c.save(); c.translate(x, 470 + Math.sin(t * .03) * 1.6); for (let i = 0; i < 7; i++) { const q = ((t * .5 + i * 14) % 98) / 98; c.fillStyle = `rgba(90,60,100,${.42 * (1 - q)})`; circ(c, -24 - q * 90, -146 - q * 44 + Math.sin(i * 2 + q * 5) * 4, 7 + q * 17); c.fill(); } c.drawImage(s.k, -s.w / 2, -s.h + 12, s.w, s.h); c.fillStyle = 'rgba(255,230,210,.75)'; for (let i = 0; i < 9; i++) c.fillRect(-150 + i * 36 + Math.sin(t * .1 + i) * 5, -3 + (i % 2) * 3, 26, 2.4); c.restore();
      L.hill.draw(c, cam); L.st.draw(c, cam);
      for (const g of S.gl) { const x = (g.x + t * g.v) % 1500 - 100 - cam.x * .2; c.save(); c.translate(x, g.y + Math.sin(t * .03 + g.x) * 14); c.scale(g.s, g.s); gull(c, Math.floor(t / 11 + g.x) % 2); c.restore(); }
      // korkuluktaki martılar
      for (const [x, o] of [[92, 0], [318, 40], [586, 90]]) { const X = x - cam.x * .72, b = (t + o) % 130 < 20 ? 2 : 0; if (X < -40 || X > VW + 40) continue; c.save(); c.translate(X, 418 + b); c.strokeStyle = '#2c1c34'; c.lineWidth = 2.2; oval(c, 0, -10, 15, 9, .15); c.fillStyle = '#fff4ea'; c.fill(); c.stroke(); oval(c, -5, -11, 10, 5, .3); c.fillStyle = '#a89ab0'; c.fill(); dot(c, '#fff4ea', 12, -21, 7); c.stroke(); dot(c, '#1a1020', 14, -22, 1.5); fillPoly(c, '#f0a030', [18, -23, 27, -20, 18, -18]); c.strokeStyle = '#f0a030'; line(c, -2, -1, -2, 6); line(c, 4, -1, 4, 6); c.restore(); }
      L.floor.draw(c, cam);
      S.crowd.draw(c, cam, t);
      if (S.tx !== undefined) { const f = L.floor.f(588), x = S.tx - cam.x * f, s = L.tram; if (x < VW + 100) { c.fillStyle = 'rgba(30,8,30,.4)'; c.fillRect(x + 30, 584, 620, 12); c.drawImage(s.k, x, 590 - s.h + 12 + (t % 14 < 7 ? 0 : 1), s.w, s.h); } }
    },
  };
  function irndR(R, n) { return Math.floor(R() * n); }
}
