'use strict';
/* GANİLER — harita 6: YENİDOĞAN (Sancaktepe)
   Mahalle caddesi: balkonlu apartmanlar, çamaşır, çanak anten, kıraathane, minibüs peronu.
   Sokak adları (Ufuk Caddesi, Bahçelievler Caddesi) gerçek, dükkân adları uydurma. Fotoğraf görülmeden çizildi. */
{
  const AMB = ['#8a6a4a', .1], OL = '#2a2030', RR = (R, a, b) => a + R() * (b - a);
  function tepe(c, W) {
    const R = seeded(31); for (let j = 0; j < 2; j++) { const tp = x => 300 + j * 52 + Math.sin(x * .005 + j * 2) * 36; c.fillStyle = ['#9ab0a4', '#a8a08c'][j]; c.beginPath(); c.moveTo(-60, 480); for (let x = -60; x <= W + 60; x += 40) c.lineTo(x, tp(x)); c.lineTo(W + 60, 480); c.fill();
      for (let i = 0; i < 70; i++) { const x = RR(R, -50, W + 30), w = RR(R, 24, 52), h = RR(R, 34, 86), y = tp(x) + RR(R, 0, 50), q = mix(['#e8c8a0', '#d89a80', '#c8ccd4', '#e0d8b0', '#b8c8b0'][Math.floor(R() * 5)], '#b8c4d0', .55 - j * .25); bx(c, x, y - h, w, h + 40, q, 'rgba(70,64,90,.5)', 1.4); c.fillStyle = 'rgba(70,84,110,.45)'; for (let r = 0; r < h / 15 - 1; r++) for (let k = 0; k < w / 13 - 1; k++) c.fillRect(x + 5 + k * 13, y - h + 7 + r * 15, 6, 8); fillPoly(c, mix('#b8503a', '#b8c4d0', .4), [x - 3, y - h, x + w + 3, y - h, x + w - 7, y - h - 9, x + 7, y - h - 9]); } }
    MANZARA.mosque(c, 520, 340, .8, '#8a94a4', [-70, 70]);
  }
  function sokak(c, W) {
    const R = seeded(52), y = 542; let x = -PAD - 20;
    for (const [w, k, q, sf] of [[300, 5, '#e8b890', 0], [250, 6, '#9ac0c8', 1], [310, 4, '#e8d48a', 0], [270, 6, '#d88a7a', 1], [300, 5, '#b8c89a', 0], [340, 6, '#d8b8c8', 1]]) { apartman(c, R, x, y - 128, w - 8, k, { col: q, sf, kh: 60 }); x += w; }
    dukkan(c, -PAD, y, 270, 'UFUK MARKET', { bg: '#1f7a3a', tente: '#1f7a3a', ic: c => { for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) bx(c, 4 + i * 16, -20 - r * 20, 12, 15, ['#e0485a', '#e8b83a', '#3a7ac0', '#5aa06a'][(i * 3 + r) % 4], OL, 1.4); } });
    dukkan(c, 236, y, 240, 'KIRAATHANE', { bg: '#5a3420', fg: '#ffe6b0', ic: (c, w) => { for (const X of [40, 120]) { bx(c, X, -26, 40, 5, '#2f7a4a', OL, 1.8); bx(c, X + 17, -22, 6, 22, '#6a4028', OL, 1.4); for (const d of [-12, 46]) { dot(c, '#6a5040', X + d, -38, 7); bx(c, X + d - 7, -31, 14, 20, '#4a5a7a', OL, 1.4, 4); } } } });
    dukkan(c, 490, y, 220, 'BERBER CEVAT', { bg: '#1c4fa0', ic: c => { for (const X of [34, 100]) { bx(c, X, -58, 36, 34, '#b8dcec', OL, 2); bx(c, X + 4, -22, 28, 22, '#c8303a', OL, 2, 4); } } });
    for (let i = 0; i < 6; i++) { c.fillStyle = ['#e01c2c', '#fff', '#1c4fa0'][i % 3]; c.fillRect(698, 424 + i * 10, 12, 10); } c.strokeStyle = OL; c.lineWidth = 2.6; c.strokeRect(698, 424, 12, 60);
    dukkan(c, 740, y, 250, 'ÇİĞ KÖFTE', { bg: '#c8202c', tente: '#c8202c', ic: c => { for (let i = 0; i < 5; i++) { bx(c, 10 + i * 34, -26, 28, 20, '#e8ece8', OL, 1.6, 3); oval(c, 24 + i * 34, -26, 12, 7); c.fillStyle = i % 2 ? '#5aa04a' : '#b84a2a'; c.fill(); c.stroke(); } } });
    dukkan(c, 1010, y, 260, 'ÖZ KARDEŞLER FIRIN', { bg: '#e8a83a', fg: '#4a2410', size: 21, ic: c => { for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { oval(c, 20 + i * 27, -16 - r * 26, 14, 8, -.3); c.fillStyle = '#d8984a'; c.fill(); c.strokeStyle = '#8a4a1c'; c.lineWidth = 2; c.stroke(); } } });
    dukkan(c, 1290, y, W - 1290 + PAD, 'TELEFONCU', { bg: '#3a2a6a', fg: '#7af0ff', ic: c => { for (let i = 0; i < 9; i++) bx(c, 8 + i * 22, -50, 14, 26, '#1c1c28', OL, 1.6, 2); txt(c, 'KONTÖR', 90, -12, 17, { fill: '#c8202c' }); } });
    // elektrik direği ve sarkan teller
    for (const X of [480, 1284]) { bx(c, X - 6, 110, 12, 432, '#7a6a5a', OL, 2.8); bx(c, X - 34, 128, 68, 9, '#6a5a4a', OL, 2.4); } c.strokeStyle = OL; c.lineWidth = 2; for (const [a, b] of [[-80, 480], [480, 1284], [1284, W + 80]]) for (const d of [-28, 0, 28]) { c.beginPath(); c.moveTo(a + d, 130); c.quadraticCurveTo((a + b) / 2, 212 + d * .4, b + d, 130); c.stroke(); }
    sig(c, 'UFUK CAD.', 1230, 384, 48, 20, { bg: '#1c4fa0', size: 11, lw: 2, mx: 4 });
  }
  function props(c) {
    // minibüs peronu
    bx(c, 604, 360, 8, 192, '#4a5060', OL, 2.4); bx(c, 832, 360, 8, 192, '#4a5060', OL, 2.4); bx(c, 584, 346, 276, 22, '#2f8ac8', OL, 3, 4); txt(c, 'YENİDOĞAN PERONLARI', 722, 358, 19, { fill: '#fff', max: 260 }); c.fillStyle = 'rgba(200,225,240,.28)'; c.fillRect(612, 380, 220, 124); bx(c, 632, 512, 180, 9, '#8a5a3a', OL, 2.8); for (const x of [650, 786]) bx(c, x, 521, 7, 31, '#4a5060', OL, 2);
    bx(c, 760, 392, 62, 84, '#f4f0e4', OL, 2.4); txt(c, 'KADIKÖY', 791, 410, 12, { fill: '#1c4fa0' }); txt(c, 'ÜMRANİYE', 791, 430, 11, { fill: '#1c4fa0' }); txt(c, 'DOLUNCA', 791, 452, 12, { fill: '#c8202c' }); txt(c, 'KALKAR', 791, 466, 12, { fill: '#c8202c' });
    // manav kasaları ve çöp konteyneri
    for (let i = 0; i < 3; i++) { bx(c, 96 + i * 48, 520, 44, 30, '#c89a5a', OL, 2.6); for (let k = 0; k < 6; k++) { dot(c, OL, 103 + i * 48 + (k % 3) * 14, 518 - Math.floor(k / 3) * 9, 8); dot(c, ['#e0402a', '#f0a02a', '#5aa04a'][i], 103 + i * 48 + (k % 3) * 14, 518 - Math.floor(k / 3) * 9, 6); } }
    bx(c, 1420, 492, 100, 52, '#3a7a5a', OL, 3.4, 4); bx(c, 1414, 480, 112, 14, '#2a5a44', OL, 3.4, 4); for (const x of [1436, 1504]) dot(c, OL, x, 548, 7);
    // konteynerin üstündeki kedi
    c.fillStyle = '#e8954a'; c.strokeStyle = OL; c.lineWidth = 2.8; oval(c, 1470, 468, 20, 12); c.fill(); c.stroke(); circ(c, 1490, 456, 10); c.fill(); c.stroke(); fillPoly(c, '#e8954a', [1483, 449, 1485, 438, 1491, 447]); c.stroke(); fillPoly(c, '#e8954a', [1491, 447, 1498, 438, 1498, 450]); c.stroke(); dot(c, OL, 1493, 456, 1.6);
  }
  function zemin(c, G) {
    const R = seeded(8), K = 606; c.fillStyle = '#b0a89c'; c.fillRect(0, FY0, G.W, K - FY0); const rows = G.rows(.05).filter(y => y < K).concat(K), w = 46; for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w + (i % 2 ? w / 2 : 0); g < G.R; g += w) { fillPoly(c, mix('#c0b6a8', '#94897c', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(60,46,50,.45)'; c.lineWidth = 1.2; c.stroke(); }
    c.fillStyle = '#55525c'; c.fillRect(0, K + 12, G.W, G.y1); bx(c, -10, K, G.W + 20, 13, '#d0c8bc', OL, 2.4); for (let i = 0; i < 260; i++) { c.fillStyle = R() < .5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.14)'; c.fillRect(R() * G.W, RR(R, K + 14, G.y1), RR(R, 2, 8), 2); }
    for (const g of [420, 1230]) { const x = G.X(g, 680); c.fillStyle = '#47444e'; c.beginPath(); c.ellipse(x, 680, 130, 17, 0, 0, TAU); c.fill(); } { const x = G.X(900, 650); oval(c, x, 650, 38, 9); c.fillStyle = '#3a3842'; c.fill(); c.strokeStyle = '#7a7884'; c.lineWidth = 2.6; c.stroke(); }                 // yama ve rögar
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(60,40,60,.32)', 'rgba(255,236,200,.1)', 'rgba(30,20,40,.3)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  STAGES.yenidogan = {
    name: 'YENİDOĞAN', sub: 'Sancaktepe, peronlar', music: 'yenidogan', col: '#d88a3a', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 440, c => { c.fillStyle = vgrad(c, -PAD, 420, '#7ab4d8', '#b8d8e4', '#f4e4c8'); c.fillRect(-PAD, -PAD, 1500, 490); const R = seeded(16); for (let i = 0; i < 7; i++) { const x = RR(R, -60, 1300), y = RR(R, 0, 190), s = RR(R, .7, 1.4); c.fillStyle = 'rgba(255,255,255,.7)'; for (const [a, b, r] of [[0, 0, 18], [26, -6, 24], [56, -2, 20], [80, 4, 12]]) { oval(c, x + a * s, y + b * s, r * s * 1.5, r * s * .6); c.fill(); } } }, 1),
        far: lay(.2, 200, 480, tepe, 1), st: lay(.72, -PAD, 560, sokak), pr: lay(.735, 330, 580, props), floor: flr(.72, zemin), mb: sprite('minibus', 440, 260, c => { c.translate(0, 0); minibusCiz(c, 0); }),
        npc: [
          { skin: '#d89a70', hair: '#5a5048', top: '#e8e0d0', pants: '#4a4a5a', mus: '#5a5048', belly: 9, hat: 'kasket', hatc: '#6a5a48', sleeve: 2, prop: c => { fillPoly(c, '#c8542a', [-5, -12, 6, -12, 4, -5, 6, 3, -5, 3, -3, -5]); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); } },
          { skin: '#f0c4a0', hs: 'scarf', hair: '#5a8a6a', top: '#8a5a7a', skirt: '#4a3a5a', sleeve: 2, h: 208, w: 1.15, prop: c => { fillPoly(c, '#e8d0a0', [-12, 0, 14, 0, 18, 38, -14, 38]); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); } },
          { skin: '#e0a67e', hair: '#1c1614', top: '#2f4a7a', pants: '#2a2a34', hs: 'mohawk', arms: 'x' },
          { skin: '#e8b48c', hair: '#3a2418', top: '#e0502a', pants: '#3a4a6a', h: 162, w: .82, prop: c => { dot(c, OL, 0, 8, 12); dot(c, '#f4f4f4', 0, 8, 10); dot(c, OL, 0, 8, 3.4); } },
          { skin: '#c98a62', hair: '#2a1c18', top: '#f4f4f0', apron: '#f4f4f0', pants: '#4a4a5a', beard: '#2a1c18', w: 1.1 },
        ].map((o, i) => npcFrames('yen' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB)); C.add(n[0], 330, y, p); C.add(n[1], 676, y, p); C.add(n[2], 560, y, p); C.add(n[3], 960, y, p); C.add(n[4], 1140, y, p, 1);
      [[60, 0], [440, 0], [890, 1], [1050, 1], [1340, 1], [1580, 1]].forEach(([x, k], i) => f[i] && C.add(f[i], x, y + 3, p, k)); S.mt = 320;
    },
    tick(S) { if (S.mx === undefined) { if (--S.mt <= 0) { S.mx = -500; Audio2.sfx('horn'); } } else if ((S.mx += 6.5) > 2500) { S.mx = undefined; S.mt = 900; } if (S.t % 760 === 380) Audio2.sfx('coin'); },
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam); L.far.draw(c, cam); L.st.draw(c, cam); L.floor.draw(c, cam); L.pr.draw(c, cam); S.crowd.draw(c, cam, t);
      if (S.mx !== undefined) { const s = L.mb, x = S.mx - cam.x * L.floor.f(612); if (x < VW + 260) { c.fillStyle = 'rgba(20,10,30,.35)'; c.fillRect(x - 190, 606, 390, 11); c.drawImage(s.k, x - s.w / 2, 616 - s.h + 12 + (t % 12 < 6 ? 0 : 1), s.w, s.h); } }
    },
  };
}
