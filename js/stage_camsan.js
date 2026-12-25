'use strict';
/* GANİLER — harita 4: ÇAMSAN PARK AVM (gündüz ve gece)
   Kaynak: AVM'nin köşesinden çekilmiş bir fotoğraf. Fotoğraftan alınanlar: siyah dikey şeritli gri cephe,
   köşedeki siyah blok ve pembe pano, ahşap çıtalı kahveci tabelası, beyaz kıvrım desenli camlar, ahşap saksıda
   zeytin, bakır renkli yuvarlak giriş, sarı-gri bordür, yağmur ızgarası. Dükkân adları bilerek uydurma.
   camsan_gece aynı katmanları kullanır, üstüne gece ışığı ekler (hikâyenin finali). MAPS'te yok, seçilemez. */
{
  const AMB = ['#4a5a80', .1], OL = '#1c1822', RR = (R, a, b) => a + R() * (b - a);

  /* ---------- uzak plan: çamlı tepe ve bloklar ---------- */
  function far(c, W) {
    const R = seeded(19);
    c.fillStyle = '#8fb0a8'; c.beginPath(); c.moveTo(-PAD, 420); for (let x = -PAD; x <= W + PAD; x += 60) c.lineTo(x, 300 + Math.sin(x * .006) * 34 + Math.sin(x * .017) * 12); c.lineTo(W + PAD, 460); c.lineTo(-PAD, 460); c.fill();
    for (let i = 0; i < 60; i++) { const x = RR(R, -30, W + 30), y = 318 + Math.sin(x * .006) * 34 + RR(R, -4, 40), s = RR(R, .6, 1.2); c.fillStyle = mix('#3f7a5a', '#6a9a86', R()); for (let k = 0; k < 3; k++) fillPoly(c, c.fillStyle, [x - (16 - k * 4) * s, y - k * 13 * s, x + (16 - k * 4) * s, y - k * 13 * s, x, y - (26 + k * 13) * s]); }
    for (let x = -PAD; x < W + PAD;) { const w = RR(R, 60, 120), h = RR(R, 50, 140); if (R() < .6) { bx(c, x, 440 - h, w, h + 40, mix('#d8d0cc', '#b8bcc8', R()), '#7a8090', 1.8); c.fillStyle = 'rgba(60,76,104,.5)'; for (let r = 0; r < h / 24 - 1; r++) for (let i = 0; i < w / 20 - 1; i++) c.fillRect(x + 8 + i * 20, 452 - h + r * 24, 10, 12); } x += w; }
  }

  /* ---------- AVM cephesi ---------- */
  // cam yüzeyindeki beyaz sarmal desen
  function swirl(c, x, y, w, h, R) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#17161c'; c.fillRect(x, y, w, h); c.strokeStyle = '#f2f2f4';
    for (let i = 0; i < w / 24; i++) { const X = x + i * 24 + RR(R, 0, 14), Y = y + RR(R, 10, h - 6), r = RR(R, 9, 19), d = R() < .5 ? -1 : 1; c.lineWidth = RR(R, 2.5, 5); c.beginPath(); for (let a = 0; a < 9; a += .35) c.lineTo(X + Math.cos(a * d) * r * (1 - a / 10), Y + Math.sin(a * d) * r * (1 - a / 10)); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(X + r, Y); c.quadraticCurveTo(X + r + 14, Y + d * 18, X + r + 30, Y - d * 6); c.stroke(); }
    c.restore();
  }
  function glass(c, x, y, w, h, n) {
    c.fillStyle = vgrad(c, y, y + h, '#6f9cc0', '#3a5470', '#1f2a3c'); c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,214,140,.32)'; c.fillRect(x, y + h * .55, w, h * .2);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); for (let i = 0; i < w / 90; i++) fillPoly(c, 'rgba(255,255,255,.16)', [x + i * 90 + 20, y + h, x + i * 90 + 60, y + h, x + i * 90 + 110, y, x + i * 90 + 70, y]); c.restore();
    c.strokeStyle = OL; c.lineWidth = 5; for (let i = 0; i <= n; i++) line(c, x + w * i / n, y, x + w * i / n, y + h); c.lineWidth = 3; c.strokeRect(x, y, w, h);
  }
  function wood(c, x, y, w, h, s, sz) {              // ahşap çıtalı tabela
    bx(c, x, y, w, h, '#4a2e20', OL, 3); for (let i = x + 5; i < x + w - 4; i += 8) { c.fillStyle = '#7a4c32'; c.fillRect(i, y + 4, 4.6, h - 8); c.fillStyle = 'rgba(255,220,180,.25)'; c.fillRect(i, y + 4, 1.4, h - 8); }
    txt(c, 'THE', x + w * .13, y + h * .24, sz * .42, { fill: '#fff', st: '#2a1810', sw: 4, font: 'Georgia, "Times New Roman", serif', w: 700 }); txt(c, s, x + w / 2, y + h * .6, sz, { fill: '#fff', st: '#2a1810', sw: 5, font: 'Georgia, "Times New Roman", serif', w: 700, max: w - 26 });
  }
  function mall(c, W) {
    const R = seeded(33);
    // sol kanat: gri panel + siyah dikey şeritler
    bx(c, -PAD - 10, 96, 960, 446, '#8f95a4', OL, 3.4); c.fillStyle = 'rgba(255,255,255,.12)'; for (let y = 140; y < 360; y += 44) c.fillRect(-PAD, y, 950, 2); c.fillStyle = 'rgba(30,30,50,.16)'; for (let i = 0; i < 30; i++) c.fillRect(RR(R, 240, 900), RR(R, 104, 330), RR(R, 2, 6), RR(R, 14, 60));
    for (let i = 0; i < 9; i++) { const x = 306 + i * 72; fillPoly(c, '#1d1c24', [x, 88, x + 30, 88, x + 30, 352, x, 352]); c.fillStyle = '#34333e'; c.fillRect(x + 3, 90, 5, 260); c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(x, 88, 30, 264); }
    c.fillStyle = '#5f6574'; c.fillRect(280, 352, 670, 12); glass(c, 292, 372, 640, 100, 8); swirl(c, 294, 450, 636, 56, R); bx(c, 280, 506, 670, 36, '#4c505c', OL, 3);
    // bakır yuvarlak giriş
    c.save(); bx(c, -PAD - 10, 150, 316, 392, '#24232c', OL, 3.4); c.beginPath(); c.ellipse(120, 160, 190, 46, 0, 0, TAU); c.fillStyle = '#7a4a2c'; c.fill(); c.lineWidth = 3.4; c.strokeStyle = OL; c.stroke(); c.beginPath(); c.moveTo(-70, 118); c.quadraticCurveTo(120, 76, 310, 118); c.lineTo(310, 160); c.quadraticCurveTo(120, 214, -70, 160); c.closePath(); c.fillStyle = vgrad(c, 90, 200, '#e0a070', '#b87040', '#7a4424'); c.fill(); c.stroke(); c.strokeStyle = 'rgba(90,40,16,.5)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) line(c, -62 + i * 14.6, 112 - Math.sin(i / 25 * Math.PI) * 24, -62 + i * 14.6, 164 + Math.sin(i / 25 * Math.PI) * 26); c.restore();
    txt(c, 'ÇAMSAN PARK', 120, 146, 44, { fill: '#fff8e8', st: '#4a2410', sw: 9, it: 1, max: 330 });
    glass(c, -10, 214, 262, 328, 4); bx(c, 60, 330, 122, 212, '#2c3646', OL, 4); c.fillStyle = 'rgba(255,224,160,.75)'; c.fillRect(66, 336, 52, 204); c.fillRect(124, 336, 52, 204); c.fillStyle = '#d8dce8'; c.fillRect(110, 430, 5, 40); c.fillRect(127, 430, 5, 40); txt(c, 'GİRİŞ', 121, 318, 24, { fill: '#7af0a0', st: '#0a2018', sw: 5 });
    // mağaza listesi
    bx(c, 256, 196, 40, 300, '#17161e', OL, 3); ['MARKET', 'SİNEMA', 'OTOPARK', 'YEMEK'].forEach((s, i) => { c.save(); c.translate(276, 232 + i * 74); c.rotate(-Math.PI / 2); txt(c, s, 0, 0, 20, { fill: ['#ffd23a', '#fff', '#ff6a5a', '#8ae0ff'][i], w: 700, max: 68 }); c.restore(); });
    // köşe bloğu
    bx(c, 940, 8, W - 940 + PAD + 20, 534, '#23222b', OL, 4); c.strokeStyle = '#34333f'; c.lineWidth = 2; for (let y = 50; y < 300; y += 42) line(c, 942, y, W + PAD, y); for (let x = 1000; x < W + PAD; x += 96) line(c, x, 10, x, 300); c.fillStyle = '#3c3b48'; c.fillRect(942, 10, W, 9);
    bx(c, 1026, 52, 470, 186, '#c9a9b2', '#eee4e6', 6); c.save(); c.beginPath(); c.rect(1030, 56, 462, 178); c.clip(); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(110,70,90,.16)'; c.fillRect(RR(R, 1030, 1490), 56, RR(R, 2, 9), RR(R, 20, 170)); } c.restore(); txt(c, 'DONDO', 1290, 136, 78, { fill: '#1a161e', w: 700, max: 320 }); txt(c, 'GERÇEK LEZZETLER', 1290, 190, 22, { fill: '#8a6a76', w: 700, ls: 4, max: 300 });
    wood(c, 966, 268, 300, 66, 'EVREN’S COFFEE', 34); wood(c, 1320, 268, 300, 66, 'EVREN’S COFFEE', 34);
    bx(c, 940, 340, W, 13, '#4c4a58', OL, 2.6); glass(c, 960, 358, W - 940, 110, 7); swirl(c, 962, 458, W - 940, 58, R); bx(c, 940, 514, W, 28, '#5a5c68', OL, 3);
    // menü panosu ve kapı
    bx(c, 976, 358, 178, 50, '#f4f0e8', OL, 3); c.fillStyle = '#c8202c'; c.fillRect(979, 361, 58, 44); c.fillStyle = '#2f8a3e'; c.fillRect(1093, 361, 58, 44); dot(c, '#e8a040', 1008, 384, 15); c.strokeStyle = '#7a3a14'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#5a2a14'; c.fillRect(995, 382, 26, 6); c.fillStyle = '#5ab04a'; c.fillRect(994, 378, 28, 4); dot(c, '#f0c040', 1064, 384, 18); c.strokeStyle = '#c0501c'; c.stroke(); for (const [a, b] of [[-7, -5], [6, -7], [2, 6]]) dot(c, '#c8202c', 1064 + a, 384 + b, 3.6); txt(c, 'Dünya', 1122, 376, 17, { fill: '#fff', it: 1, w: 700 }); txt(c, 'Mutfağı', 1122, 394, 17, { fill: '#fff', it: 1, w: 700 });
    bx(c, 1212, 358, 92, 184, '#3a2a24', OL, 4); c.fillStyle = 'rgba(255,214,140,.8)'; c.fillRect(1222, 368, 72, 128); c.fillStyle = '#d8b070'; c.fillRect(1284, 440, 5, 40); txt(c, 'AÇIK', 1258, 420, 26, { fill: '#c8202c', st: '#fff', sw: 5 });
    shade(c, 940, 353, W, 20, .4); shade(c, 280, 364, 664, 16, .4);
  }

  /* ---------- kaldırımdaki eşyalar ---------- */
  function olive(c, x, y) {                           // ahşap saksıda zeytin
    bx(c, x - 40, y - 62, 80, 62, '#b06a34', OL, 3); c.strokeStyle = '#7a4420'; c.lineWidth = 2.4; for (let i = 1; i < 5; i++) line(c, x - 40 + i * 16, y - 60, x - 40 + i * 16, y - 2); bx(c, x - 45, y - 70, 90, 11, '#c88044', OL, 2.8);
    tube(c, [[x, y - 66], [x - 6, y - 100], [x + 6, y - 132]], [9, 7, 5]); c.strokeStyle = OL; c.lineWidth = 5; c.stroke(); c.fillStyle = '#7a6250'; c.fill(); const R = seeded(5);
    for (const q of [0, 1]) for (let i = 0; i < 26; i++) { const a = R() * TAU, r = Math.sqrt(R()) * 52, X = x + Math.cos(a) * r, Y = y - 172 + Math.sin(a) * r * 1.05; if (!q) dot(c, OL, X, Y, 17); else dot(c, mix('#5a7a52', '#9ab088', R()), X, Y - 1, 14); }
  }
  function props(c, W) {
    // otobüs durağı
    bx(c, 22, 372, 8, 180, '#4a5060', OL, 2.4); bx(c, 196, 372, 8, 180, '#4a5060', OL, 2.4); c.fillStyle = 'rgba(170,210,235,.35)'; c.fillRect(30, 392, 166, 120); c.strokeStyle = OL; c.lineWidth = 2.4; c.strokeRect(30, 392, 166, 120); bx(c, 8, 358, 210, 18, '#c8202c', OL, 3, 4); txt(c, 'ÇAMSAN DURAĞI', 113, 368, 15, { fill: '#fff', w: 700, max: 190 }); bx(c, 46, 512, 134, 9, '#7a4a2a', OL, 2.6); bx(c, 58, 520, 7, 32, '#4a5060', OL, 2); bx(c, 160, 520, 7, 32, '#4a5060', OL, 2); bx(c, 124, 402, 60, 84, '#ffe9b0', OL, 2.4); txt(c, '%50', 154, 432, 24, { fill: '#c8202c' }); txt(c, 'HÜZÜN', 154, 458, 15, { fill: '#2a2030', w: 700 });
    olive(c, 900, 552); olive(c, 1500, 552);
    // yön totemi
    bx(c, 1126, 400, 38, 152, '#1c1b23', OL, 3, 3); dot(c, '#f2f2f4', 1145, 420, 11); c.strokeStyle = '#fff'; c.lineWidth = 3; for (const y of [452, 484]) { line(c, 1137, y, 1153, y); line(c, 1153, y, 1147, y - 5); line(c, 1153, y, 1147, y + 5); } txt(c, 'WC', 1145, 520, 17, { fill: '#fff' });
    // ayaklı pano: haraç ilanı değil, kahve kampanyası
    fillPoly(c, '#e8ecf4', [1330, 452, 1386, 452, 1394, 552, 1322, 552]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); txt(c, '2 AL', 1358, 478, 22, { fill: '#c8202c' }); txt(c, '3 İÇ', 1358, 500, 22, { fill: '#1c4fd0' }); txt(c, 'uykun kaçsın', 1358, 526, 11, { fill: '#2a2030', w: 700 });
    // otopark levhası
    bx(c, 640, 330, 7, 222, '#8a90a0', OL, 2.4); bx(c, 610, 300, 68, 68, '#1c5fc8', OL, 3.4, 6); txt(c, 'P', 644, 337, 54, { fill: '#fff' }); bx(c, 606, 374, 76, 26, '#f4f4f4', OL, 2.4); txt(c, 'DOLU', 644, 388, 18, { fill: '#c8202c' });
    // bisiklet demirleri
    c.strokeStyle = OL; c.lineWidth = 9; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(430 + i * 46, 552); c.lineTo(430 + i * 46, 508); c.arc(446 + i * 46, 508, 16, Math.PI, 0); c.lineTo(462 + i * 46, 552); c.stroke(); } c.strokeStyle = '#c8ccd8'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(430 + i * 46, 552); c.lineTo(430 + i * 46, 508); c.arc(446 + i * 46, 508, 16, Math.PI, 0); c.lineTo(462 + i * 46, 552); c.stroke(); }
  }

  /* ---------- zemin: AVM meydanı, sarı-gri bordür, asfalt ---------- */
  function ground(c, G) {
    const R = seeded(71), K0 = 672, K1 = 690; c.fillStyle = '#a8aab4'; c.fillRect(0, FY0, G.W, K0 - FY0); const rows = G.rows(.13).filter(y => y < K0).concat(K0), w = 120;
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w + (i % 2 ? w / 2 : 0); g < G.R; g += w) { fillPoly(c, mix('#b4b6c0', '#989ba8', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(70,74,92,.55)'; c.lineWidth = 1.6; c.stroke(); }
    // asfalt
    c.fillStyle = '#4c4e5a'; c.fillRect(0, K1, G.W, G.y1 - K1); for (let i = 0; i < 240; i++) { c.fillStyle = R() < .5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.14)'; c.fillRect(R() * G.W, RR(R, K1, G.y1), RR(R, 2, 7), 2); }
    // bordür: sırayla sarı ve gri taş
    for (let g = Math.floor(G.L / 110) * 110, i = 0; g < G.R; g += 110, i++) { const col = i % 2 ? '#e0b030' : '#b8bac4'; fillPoly(c, mix(col, '#ffffff', .2), [G.X(g, K0), K0, G.X(g + 110, K0), K0, G.X(g + 110, K0 + 7), K0 + 7, G.X(g, K0 + 7), K0 + 7]); fillPoly(c, mix(col, '#20202c', .2), [G.X(g, K0 + 7), K0 + 7, G.X(g + 110, K0 + 7), K0 + 7, G.X(g + 110, K1), K1, G.X(g, K1), K1]); c.strokeStyle = OL; c.lineWidth = 2; line(c, G.X(g, K0), K0, G.X(g, K1), K1); }
    c.strokeStyle = OL; c.lineWidth = 2.6; line(c, 0, K0, G.W, K0); line(c, 0, K1, G.W, K1); c.fillStyle = 'rgba(240,240,246,.85)'; c.fillRect(0, 722, G.W, 9);
    // ızgara, gölge şeridi (fotoğraftaki bina gölgesi)
    { const y = 694, x = G.X(520, y); bx(c, x, y, 120, 20, '#26262e', OL, 2.4); c.fillStyle = '#5a5c68'; for (let i = 0; i < 9; i++) c.fillRect(x + 6 + i * 12.6, y + 3, 7, 14); }
    c.fillStyle = 'rgba(30,34,66,.26)'; c.fillRect(0, FY0, G.W, 46); const g = c.createLinearGradient(0, FY0, 0, G.y1); g.addColorStop(0, 'rgba(30,34,70,.3)'); g.addColorStop(.3, 'rgba(255,244,214,.12)'); g.addColorStop(1, 'rgba(20,20,40,.35)'); c.fillStyle = g; c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  const cup = c => { bx(c, -7, -16, 14, 18, '#f4f0e8', OL, 2, 3); c.fillStyle = '#7a4c32'; c.fillRect(-6, -10, 12, 6); };
  const bag = (a, b) => c => { bx(c, -13, 0, 26, 32, a, OL, 2.4, 2); c.strokeStyle = b; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 1, 7, Math.PI, 0); c.stroke(); };

  STAGES.camsan = {
    name: 'ÇAMSAN PARK AVM', sub: 'Otopark dolu, gönüller boş', music: 'camsan', col: '#4a8ae0', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 460, c => { c.fillStyle = vgrad(c, -PAD, 440, '#3f86cc', '#78b0e0', '#c4def0', '#e8f0f4'); c.fillRect(-PAD, -PAD, 1500, 510); const R = seeded(6); for (let i = 0; i < 5; i++) { const x = RR(R, -60, 1300), y = RR(R, 20, 200), s = RR(R, .6, 1.2); c.fillStyle = 'rgba(255,255,255,.75)'; for (const [a, b, r] of [[0, 0, 18], [26, -6, 24], [56, -2, 20], [80, 4, 12]]) { oval(c, x + a * s, y + b * s, r * s * 1.5, r * s * .6); c.fill(); } } }, 1),
        far: lay(.2, 150, 470, far, 1), st: lay(.72, -PAD, 560, mall), pr: lay(.735, 280, 580, props), floor: flr(.72, ground),
        npc: [
          { skin: '#e8b48c', hair: '#2a1c18', top: '#2a2a32', apron: '#7a4c32', pants: '#2a2a32', sleeve: 2, prop: cup, keep: 1 },
          { skin: '#f0c4a0', hair: '#8a4a2a', hs: 'long', top: '#e0607a', skirt: '#3a3a5a', prop: bag('#ffd23a', '#c8202c'), keep: 1 },
          { skin: '#e0a67e', hair: '#5a6a9a', hs: 'scarf', top: '#6a5a8a', skirt: '#4a4468', sleeve: 2, h: 210, w: 1.1, prop: bag('#f4f4f4', '#2f8a3e') },
          { skin: '#c98a62', hair: '#1c1820', top: '#24304a', pants: '#1c2438', sleeve: 2, hat: 'cap', hatc: '#1c2438', arms: 'x', w: 1.15, deco: (c, n) => { c.fillStyle = '#ffd23a'; c.fillRect(6, n + 26, 14, 9); } },
          { skin: '#f0c4a0', hair: '#3a2418', top: '#4ab0d8', pants: '#3a4a6a', h: 168, w: .82, keep: 1, prop: c => { fillPoly(c, '#d8a050', [-6, -4, 6, -4, 0, 14]); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); dot(c, '#ffb0c8', 0, -9, 8); c.stroke(); } },
        ].map((o, i) => npcFrames('cam' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB));
      C.add(n[0], 1226, y, p); C.add(n[1], 760, y, p); C.add(n[2], 120, y, p); C.add(n[3], 300, y, p); C.add(n[4], 822, y, p, 1);
      // hikâyede fans boş gelir (Sahne ve HikayeDovus mkStage'e bütün Ganileri "maçta" diye verir)
      [[384, 0], [562, 0], [1010, 1], [1420, 1], [1584, 1]].forEach(([x, fl], i) => f[i] && C.add(f[i], x, y + 2, p, fl));
    },
    tick(S) { if (S.t % 900 === 260) Audio2.sfx('horn'); if (S.t % 700 === 500) Audio2.sfx('glass'); },
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam); L.far.draw(c, cam); L.st.draw(c, cam);
      const X = x => x - cam.x * .72; if (t % 140 < 100) { c.fillStyle = 'rgba(122,240,160,.25)'; c.fillRect(X(84), 304, 74, 28); }          // GİRİŞ ışığı
      for (let i = 0; i < 3; i++) { const q = ((t + i * 50) % 150) / 150; c.fillStyle = `rgba(255,255,255,${.3 * (1 - q)})`; circ(c, X(1180) + Math.sin(q * 5 + i) * 8, 452 - q * 60, 5 + q * 9); c.fill(); }   // kahve buharı
      L.floor.draw(c, cam); L.pr.draw(c, cam); S.crowd.draw(c, cam, t);
    },
  };

  /* ---------- gece ---------- */
  STAGES.camsan_gece = {
    ...STAGES.camsan, sub: 'Kapanış saatinden sonra', music: 'vs',
    build() { return STAGES.camsan.L || (STAGES.camsan.L = STAGES.camsan.build()); },
    init(S) { S.crowd.add(S.L.npc[3], 300, 552, .735, 0, { calm: 1 }); },
    back(c, cam, S) {
      STAGES.camsan.back(c, cam, S); const X = x => x - cam.x * .72, t = S.t;
      c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = vgrad(c, 0, VH, '#1c2360', '#39407e', '#5a5c96'); c.fillRect(-140, -140, VW + 280, VH + 280);
      c.globalCompositeOperation = 'lighter'; for (const [x, y, r, col, a] of [[1110, 410, 210, '#ffb858', .4], [1258, 430, 170, '#ffc870', .5], [1460, 410, 210, '#ffb858', .4], [121, 430, 200, '#ffd890', .45], [600, 420, 240, '#6aa8ff', .22]]) glow(c, X(x), y, r, col, a);
      const k = t % 170 < 6 || t % 170 > 160 ? .05 : .34; glow(c, X(1290), 140, 230, '#ff7ab0', k);                                          // bozuk pano ışığı
      for (let i = 0; i < 4; i++) { const x = X(330 + i * 430); fillPoly(c, 'rgba(255,220,150,.07)', [x - 12, 40, x + 12, 40, x + 190, 690, x - 190, 690]); } c.restore();
    },
  };
}
