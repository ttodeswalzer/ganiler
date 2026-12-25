'use strict';
/* GANİLER — harita 7: HAVACILAR (Kartal)
   Kartal Çavuşoğlu'ndaki Havacılar Sitesi'nden yola çıkıldı: site girişi, beyaz bloklar, çamlar, ağaçların arasından
   Marmara ve Adalar. Uçaklı anıt ve dükkânlar uydurma; fotoğraf görülmeden çizildi. Cemo'nun yeri (hikâye) de burada. */
{
  const AMB = ['#c87a4a', .12], OL = '#2a2436', RR = (R, a, b) => a + R() * (b - a);
  function deniz(c, W) {
    const y = 352; c.fillStyle = vgrad(c, y, 500, '#a8d0dc', '#5a9ab8', '#3a7a9c'); c.fillRect(-PAD, y, W + 90, 160);
    for (const [x, w, h, q] of [[180, 210, 34, '#8aa8b8'], [420, 260, 50, '#7a9cac'], [760, 300, 62, '#6e92a4'], [1090, 160, 30, '#8aa8b8']]) { c.fillStyle = q; c.beginPath(); c.moveTo(x, y + 2); c.bezierCurveTo(x + w * .2, y - h, x + w * .4, y - h * 1.2, x + w * .55, y - h * .7); c.bezierCurveTo(x + w * .7, y - h * 1.1, x + w * .9, y - h * .4, x + w, y + 2); c.fill(); }   // Adalar
    const R = seeded(6); for (let i = 0; i < 160; i++) { const Y = 356 + R() * R() * 130; c.fillStyle = R() < .6 ? 'rgba(255,244,214,.5)' : 'rgba(30,80,110,.3)'; c.fillRect(R() * (W + 80) - 40, Y, 8 + R() * (Y - 340) * .4, 1.8); }
    for (let i = 0; i < 60; i++) { const x = RR(R, -40, W + 40), h = RR(R, 24, 64), w = RR(R, 28, 60); bx(c, x, 480 - h, w, h + 30, mix('#e8d0b8', '#b8b0b8', R()), 'rgba(60,50,80,.6)', 1.6); fillPoly(c, '#c0644a', [x - 3, 480 - h, x + w + 3, 480 - h, x + w - 8, 470 - h, x + 8, 470 - h]); }
  }
  function cam(c, x, y, s) { bx(c, x - 7 * s, y - 60 * s, 14 * s, 60 * s, '#6a4a38', OL, 3); for (let k = 0; k < 4; k++) { const w = (78 - k * 15) * s, Y = y - (44 + k * 46) * s; fillPoly(c, k % 2 ? '#3f7a52' : '#357048', [x - w, Y, x + w, Y, x + 6 * s, Y - 76 * s, x - 6 * s, Y - 76 * s]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); fillPoly(c, 'rgba(210,240,160,.22)', [x - w * .8, Y - 5, x - w * .1, Y - 5, x - 4 * s, Y - 68 * s]); } }
  function site(c, W) {
    const R = seeded(77), y = 542; c.lineJoin = 'round';
    apartman(c, R, -PAD - 20, y - 30, 330, 7, { col: '#f0ece4', kh: 62, sf: 0, depo: 0 }); c.fillStyle = '#3a7ab0'; for (let k = 0; k < 7; k++) c.fillRect(-PAD - 18, y - 30 - 62 * (k + 1) + 57, 326, 5); bx(c, 60, 96, 130, 48, '#3a7ab0', OL, 3, 4); txt(c, 'B BLOK', 125, 121, 27, { fill: '#fff' });
    apartman(c, R, 1240, y - 128, W - 1240 + PAD + 10, 6, { col: '#ece6dc', kh: 62, sf: 1, depo: 0 }); c.fillStyle = '#c8643a'; for (let k = 0; k < 6; k++) c.fillRect(1242, y - 128 - 62 * (k + 1) + 57, W, 5);
    for (const [x, s] of [[350, 1.25], [1150, 1.3], [470, .9]]) cam(c, x, y, s);
    // site duvarı ve giriş kapısı
    bx(c, 270, 470, 980, 72, '#d8ccb8', OL, 3.4); c.fillStyle = 'rgba(90,60,60,.2)'; c.fillRect(272, 520, 976, 20); for (let x = 290; x < 1240; x += 26) bx(c, x, 432, 6, 40, '#3a4a5c', OL, 1.8); bx(c, 270, 426, 980, 8, '#3a4a5c', OL, 2.4);
    bx(c, 560, 320, 40, 222, '#ece4d4', OL, 3.4); bx(c, 880, 320, 40, 222, '#ece4d4', OL, 3.4); bx(c, 540, 262, 400, 66, '#24507c', OL, 4, 4); txt(c, 'HAVACILAR SİTESİ', 740, 296, 36, { fill: '#fff', st: '#0c2440', sw: 6, max: 376 }); c.fillStyle = '#8a9cac'; c.fillRect(602, 330, 276, 212); c.fillStyle = vgrad(c, 330, 542, '#c8dce0', '#a8a49c'); c.fillRect(602, 330, 276, 212); cam(c, 660, 470, .5); cam(c, 830, 470, .6);
    for (const x of [606, 744]) { for (let i = 0; i < 6; i++) bx(c, x + 6 + i * 22, 402, 6, 134, '#3a4a5c', OL, 1.8); bx(c, x, 398, 130, 8, '#3a4a5c', OL, 2.2); bx(c, x, 510, 130, 8, '#3a4a5c', OL, 2.2); }
    // kaide üstünde küçük pervaneli uçak
    bx(c, 1012, 440, 44, 102, '#c8bcaa', OL, 3.4); bx(c, 998, 530, 72, 14, '#b0a490', OL, 3.4); bx(c, 1016, 474, 36, 24, '#c8a24a', OL, 2); txt(c, 'İSTİKBAL', 1034, 482, 7, { fill: '#3a2410' }); txt(c, 'GÖKLERDEDİR', 1034, 491, 5.4, { fill: '#3a2410', w: 700 });
    c.save(); c.translate(1034, 392); c.rotate(-.24); c.strokeStyle = OL; c.lineWidth = 3.6; c.fillStyle = '#e8ecf0'; c.beginPath(); c.moveTo(-96, -8); c.quadraticCurveTo(-20, -26, 62, -18); c.quadraticCurveTo(86, -14, 88, 0); c.quadraticCurveTo(86, 14, 62, 16); c.quadraticCurveTo(-30, 16, -96, 0); c.closePath(); c.fill(); c.stroke(); fillPoly(c, '#d8302f', [-96, -8, -108, -44, -84, -44, -66, -12]); c.stroke(); fillPoly(c, '#d8302f', [-14, 4, 40, 4, 8, 44, -26, 44]); c.stroke(); fillPoly(c, '#8ac8e8', [2, -22, 14, -38, 38, -38, 48, -20]); c.stroke(); c.fillStyle = '#d8302f'; c.fillRect(-60, -5, 130, 5); dot(c, '#5a6070', 89, 0, 7); c.stroke(); c.lineWidth = 6; line(c, 91, -34, 91, 34); c.restore(); bx(c, 1026, 406, 16, 36, '#8a8478', OL, 3);
    // sağ zemin kat: saç ekimi ve pastane
    dukkan(c, 1250, y, 270, 'SAÇ EKİM MERKEZİ', { bg: '#1f8a7c', size: 22, cam: '#d8f4ee', ic: (c, w) => { bx(c, 14, -56, 52, 40, '#fff', OL, 2); dot(c, '#e6b48e', 27, -34, 8); dot(c, '#e6b48e', 52, -34, 8); c.fillStyle = '#1c1614'; c.beginPath(); c.arc(52, -37, 8, Math.PI, 0); c.fill(); txt(c, 'ÖNCE  SONRA', 40, -20, 7, { fill: '#c8202c' }); txt(c, '4000 GREFT', 136, -44, 20, { fill: '#1f8a7c', max: 110 }); txt(c, 'GARANTİ (SÖZLÜ)', 136, -22, 12, { fill: '#c8202c', w: 700, max: 110 }); } });
    dukkan(c, 1536, y, W - 1536 + PAD, 'PASTANE', { bg: '#e8608a', tente: '#e8608a' });
  }
  function props(c) {
    bx(c, 120, 516, 150, 10, '#8a5a3a', OL, 3); bx(c, 120, 494, 150, 9, '#8a5a3a', OL, 3); for (const x of [134, 248]) bx(c, x, 500, 8, 52, '#3a4a5c', OL, 2.4);                                                       // bank
    bx(c, 470, 488, 66, 62, '#e8ece8', OL, 3.4, 4); c.fillStyle = '#24507c'; c.fillRect(472, 500, 62, 8); bx(c, 480, 512, 46, 30, '#b8dcec', OL, 2.4); bx(c, 462, 478, 82, 12, '#24507c', OL, 3.4, 3); txt(c, 'GÜVENLİK', 503, 485, 10, { fill: '#fff' });
    for (const [x, q] of [[950, '#e8608a'], [1100, '#f0b03a']]) { bx(c, x - 26, 528, 52, 22, '#b86a44', OL, 3, 3); for (let i = 0; i < 9; i++) { const X = x - 20 + (i % 5) * 10, Y = 522 - Math.floor(i / 5) * 9; dot(c, OL, X, Y, 8); dot(c, i % 3 ? q : '#4a8a4a', X, Y, 6.2); } }
    fillPoly(c, '#f4f0e4', [1196, 456, 1250, 456, 1258, 552, 1188, 552]); c.strokeStyle = OL; c.lineWidth = 3; c.stroke(); txt(c, 'KEL', 1223, 482, 20, { fill: '#1f8a7c' }); txt(c, 'KALMA', 1223, 504, 18, { fill: '#1f8a7c' }); txt(c, '%50', 1223, 530, 20, { fill: '#c8202c' });
  }
  function zemin(c, G) {
    const R = seeded(23); c.fillStyle = '#c89a84'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const rows = G.rows(.075), w = 70; for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w + (i % 2 ? w / 2 : 0), k = 0; g < G.R; g += w, k++) { fillPoly(c, i % 5 === 2 ? mix('#d8ccc0', '#b8aca4', R()) : mix('#cc8e78', '#a8705e', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(80,40,50,.4)'; c.lineWidth = 1.3; c.stroke(); }
    for (let i = 0; i < 40; i++) { const x = R() * G.W, y = RR(R, 552, 740); c.strokeStyle = '#7a5a3a'; c.lineWidth = 2; line(c, x, y, x + RR(R, -12, 12), y + 3); }                                                     // çam iğneleri
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(70,30,60,.3)', 'rgba(255,224,170,.16)', 'rgba(50,20,50,.32)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  STAGES.havacilar = {
    name: 'HAVACILAR', sub: 'Kartal, site önü', music: 'havacilar', col: '#e8a04a', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 420, c => { c.fillStyle = vgrad(c, -PAD, 380, '#5aa0d8', '#a8d0e8', '#ffe0b0'); c.fillRect(-PAD, -PAD, 1500, 470); glow(c, 380, 250, 260, '#fff0c0', .7); const R = seeded(41); for (let i = 0; i < 9; i++) { const x = RR(R, -60, 1300), y = RR(R, 10, 260), w = RR(R, 120, 300); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x, y, w, RR(R, 5, 11), -.04, 0, TAU); c.fill(); } }, 1),
        far: lay(.16, 250, 520, deniz, 1), st: lay(.72, -PAD, 560, site), pr: lay(.735, 440, 580, props), floor: flr(.72, zemin),
        npc: [
          { skin: '#c98a62', hair: '#1c1820', top: '#24507c', pants: '#1c2438', sleeve: 2, hat: 'cap', hatc: '#24507c', arms: 'x', w: 1.1 },
          { skin: '#f0c4a0', hair: '#d8d0d8', hs: 'bun', top: '#8a5a8a', skirt: '#5a4a6a', sleeve: 2, h: 206, w: 1.1, prop: c => { fillPoly(c, '#5aa86a', [-12, 0, 14, 0, 18, 36, -14, 36]); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); } },
          { skin: '#e0a67e', hair: '#b8b0a8', top: '#d8c8a0', pants: '#5a5a6a', hs: 'bald', mus: '#b8b0a8', sleeve: 2, belly: 7 },
          { skin: '#f0c4a0', hair: '#5a3a24', top: '#3aa0c8', pants: '#e8d8b0', h: 160, w: .82, keep: 1, prop: c => { fillPoly(c, '#fff', [-16, 0, 18, -7, 0, 6]); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); } },   // kâğıt uçak
          { skin: '#e8b48c', hair: '#c8a08a', top: '#f4f4f0', pants: '#4a5a7a', hs: 'bald', prop: c => bx(c, -8, -8, 18, 24, '#1f8a7c', OL, 2.2, 2), deco: (c, n) => { c.fillStyle = 'rgba(200,40,40,.4)'; } },
        ].map((o, i) => npcFrames('hav' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB)); C.add(n[0], 560, y, p); C.add(n[1], 200, y, p); C.add(n[2], 880, y, p); C.add(n[3], 1010, y, p, 1); C.add(n[4], 1300, y, p, 1);
      [[80, 0], [400, 0], [680, 0], [780, 1], [1430, 1], [1590, 1]].forEach(([x, k], i) => f[i] && C.add(f[i], x, y + 3, p, k));
    },
    tick(S) { if (S.t % 900 === 420) Audio2.sfx('gull'); if (S.t % 1500 === 60) Audio2.sfx('air'); },
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam);
      const u = (t % 1500) / 1500, x = 1500 - u * 1900 - cam.x * .06, y = 200 - u * 150; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; line(c, x + 26, y + 3, x + 260, y + 23); c.save(); c.translate(x, y); c.rotate(.08); c.scale(-1, 1); c.fillStyle = '#f4f6fa'; c.strokeStyle = '#4a5a7a'; c.lineWidth = 2; oval(c, 0, 0, 32, 5.4); c.fill(); c.stroke(); fillPoly(c, '#d8302f', [-30, -2, -38, -17, -28, -17, -18, -3]); c.stroke(); fillPoly(c, '#d0d8e4', [6, 1, -10, 17, -18, 17, -8, 1]); c.stroke(); c.restore();   // yolcu uçağı
      L.far.draw(c, cam); L.st.draw(c, cam); L.floor.draw(c, cam); L.pr.draw(c, cam);
      if (t % 90 < 62) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 1385 - cam.x * .72, 432, 150, '#5affe0', .2); c.restore(); } S.crowd.draw(c, cam, t);
    },
  };
}
