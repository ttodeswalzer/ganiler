'use strict';
/* GANİLER — harita 9: ANKARA (Kızılay)
   Kışın ayazlı bir gündüz: gri devlet dairesi, numaratör, simitçi, Hitit Güneşi anıtı; uzakta tepeler, büyük bir cami ve
   seyir kulesi. Fotoğraf görülmeden çizildi, tabelalar uydurma. Hikâyede Deniz'in bölümü burada geçiyor. */
{
  const AMB = ['#5a6a8a', .16], OL = '#232838', RR = (R, a, b) => a + R() * (b - a), { mosque } = MANZARA;
  function tepeler(c, W) {
    const R = seeded(31); c.fillStyle = '#a4b0c4'; c.beginPath(); c.moveTo(-60, 300); c.quadraticCurveTo(160, 200, 430, 236); c.quadraticCurveTo(660, 150, 900, 170); c.quadraticCurveTo(1200, 190, W + 60, 260); c.lineTo(W + 60, 560); c.lineTo(-60, 560); c.fill();
    for (let i = 0; i < 230; i++) { const x = RR(R, -40, W + 40), y = 236 + R() * 200, w = RR(R, 13, 30), h = RR(R, 12, 26); c.fillStyle = mix('#c8c4c4', '#8a94aa', R()); c.fillRect(x, y - h, w, h); fillPoly(c, R() < .5 ? '#b88478' : '#e8ecf2', [x - 2, y - h, x + w + 2, y - h, x + w / 2, y - h - 8]); }   // yamaçta evler, damlarında kar
    mosque(c, 430, 262, 1.25, '#7a86a2', [-92, -74, 74, 92]);
    c.save(); c.translate(-140, -124); c.fillStyle = '#7a86a2';
    // seyir kulesi: ince gövde, tepesinde yuvarlak kat
    c.fillStyle = '#7a86a2'; c.fillRect(912, 176, 16, 190); c.beginPath(); c.ellipse(920, 172, 44, 17, 0, 0, TAU); c.fill(); c.fillRect(886, 150, 68, 20); c.beginPath(); c.ellipse(920, 150, 34, 15, 0, 0, TAU); c.fill(); c.fillRect(917, 86, 6, 60); c.fillStyle = '#ffe6a0'; for (let i = 0; i < 8; i++) c.fillRect(882 + i * 10, 169, 6, 5); c.restore();
    c.fillStyle = vgrad(c, 330, 540, 'rgba(210,220,236,0)', 'rgba(214,222,236,.85)'); c.fillRect(-60, 330, W + 120, 220);
  }
  function sokak(c, W) {
    const R = seeded(19), y = 542; c.lineJoin = 'round';
    apartman(c, R, -PAD - 20, y, 300, 8, { col: '#c8c2b8', kh: 62, sf: 1, bal: 0 }); dukkan(c, -PAD + 6, y, 262, 'KIRTASİYE • FOTOKOPİ', { bg: '#1f5a9c', size: 20, ic: c => { for (let i = 0; i < 6; i++) bx(c, 10 + i * 30, -34 - (i % 3) * 8, 22, 34 + (i % 3) * 8, ['#c8303a', '#2a7a62', '#e8b83a'][i % 3], OL, 1.8); } });
    // devlet dairesi: gri taş, sütunlar, merdiven
    const X = 330, G = 720; bx(c, X, 206, G, y - 206, '#a8a9ae', OL, 4); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(X + 3, 208, 60, y - 210); for (let r = 0; r < 1; r++) for (let i = 0; i < 12; i++) { const q = R() < .22; bx(c, X + 22 + i * 57.5, 228 + r * 74, 40, 50, q ? '#ffe9a8' : '#5c6c84', OL, 2.6); line(c, X + 42 + i * 57.5, 228 + r * 74, X + 42 + i * 57.5, 278 + r * 74); }
    bx(c, X - 10, 300, G + 20, 26, '#8c8e96', OL, 3.4); sig(c, 'EVRAK KAYIT GENEL MÜDÜRLÜĞÜ', X + 60, 330, G - 120, 44, { bg: '#5a1c24', in: '#e8c86a', fg: '#ffe9b0', size: 32 });
    bx(c, X + 20, 378, G - 40, y - 378, '#6c7080', OL, 3); for (let i = 0; i < 7; i++) { const x = X + 34 + i * 106; bx(c, x, 378, 26, y - 392, '#c4c5ca', OL, 3); c.fillStyle = 'rgba(30,34,50,.25)'; c.fillRect(x + 16, 380, 9, y - 396); bx(c, x - 6, 376, 38, 11, '#d4d5da', OL, 2.6); }
    bx(c, X + 292, 412, 136, y - 412, '#3a4458', OL, 3.6); line(c, X + 360, 412, X + 360, y); c.fillStyle = 'rgba(180,210,240,.35)'; c.fillRect(X + 298, 420, 56, 80); c.fillRect(X + 366, 420, 56, 80); bx(c, X + 306, 440, 40, 26, '#fff', OL, 2); txt(c, 'KAPALI', X + 326, 453, 10, { fill: '#c8202c' }); bx(c, X + 374, 440, 40, 26, '#fff', OL, 2); txt(c, 'AÇIK', X + 394, 453, 12, { fill: '#2a7a3a' });
    circ(c, X + G / 2, 186, 28); c.fillStyle = '#f4f2ea'; c.fill(); c.strokeStyle = OL; c.lineWidth = 5; c.stroke(); c.lineWidth = 4; line(c, X + G / 2, 186, X + G / 2, 170); line(c, X + G / 2, 186, X + G / 2 + 12, 192);
    apartman(c, R, 1068, y, 280, 7, { col: '#b8b4b4', kh: 64, sf: 0, bal: 1 }); dukkan(c, 1072, y, 270, 'ANKARA SİMİDİ', { bg: '#8a4a1c', tente: '#c8702a', ic: c => { for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { circ(c, 20 + i * 27, -14 - r * 24, 9); c.strokeStyle = OL; c.lineWidth = 7.4; c.stroke(); c.strokeStyle = '#8a4418'; c.lineWidth = 4.8; c.stroke(); } } });
    apartman(c, R, 1366, y, W - 1366 + PAD + 10, 9, { col: '#a49c98', kh: 60, sf: 1, bal: 0 }); dukkan(c, 1372, y, W - 1372 + PAD, 'DERSHANE • ETÜT', { bg: '#c8202c', size: 23 });
  }
  function props(c) {
    // Hitit Güneşi: kaide üstünde ışınlı halka, içinde geyik
    c.save(); c.translate(1010, 552); bx(c, -52, -40, 104, 40, '#9a9ca6', OL, 3.4); bx(c, -34, -58, 68, 18, '#b4b6be', OL, 3.4); c.strokeStyle = OL; const hal = (r, w, q) => { circ(c, 0, -146, r); c.strokeStyle = OL; c.lineWidth = w + 6; c.stroke(); c.strokeStyle = q; c.lineWidth = w; c.stroke(); };
    for (const [w, q] of [[15, OL], [9, '#5a7a62']]) { c.strokeStyle = q; c.lineWidth = w; line(c, -16, -58, -30, -92); line(c, 16, -58, 30, -92); } hal(68, 10, '#5a7a62'); for (let i = 0; i < 9; i++) { const a = -Math.PI + i * Math.PI / 8; dot(c, OL, Math.cos(a) * 84, -146 + Math.sin(a) * 84, 10); dot(c, '#7a9a7e', Math.cos(a) * 84, -146 + Math.sin(a) * 84, 7); }
    c.lineCap = 'round'; for (const [w, q] of [[13, OL], [7, '#7a9a7e']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(-24, -92); c.lineTo(-22, -128); c.lineTo(20, -130); c.lineTo(22, -92); c.moveTo(20, -130); c.lineTo(28, -154); c.lineTo(40, -152); c.moveTo(28, -154); c.quadraticCurveTo(12, -172, 18, -194); c.moveTo(28, -154); c.quadraticCurveTo(40, -174, 34, -196); c.stroke(); } c.restore();
    // numaratör
    bx(c, 604, 470, 46, 82, '#d8dae2', OL, 3.4, 5); bx(c, 610, 478, 34, 22, '#1a1c26', OL, 2); txt(c, '847', 627, 489, 17, { fill: '#ff4a3a' }); c.fillStyle = '#fff'; c.fillRect(616, 508, 22, 18); txt(c, 'SIRA AL', 627, 538, 9, { fill: '#5a1c24' });
    // durak ve bank
    bx(c, 150, 400, 10, 152, '#4a5468', OL, 3); bx(c, 126, 372, 58, 42, '#1f5a9c', OL, 3.4, 6); txt(c, 'DURAK', 155, 393, 15, { fill: '#fff' }); bx(c, 210, 516, 130, 10, '#7a5a42', OL, 3); bx(c, 210, 494, 130, 9, '#7a5a42', OL, 3); for (const x of [222, 320]) bx(c, x, 500, 8, 52, '#4a5468', OL, 2.4);
    for (const x of [470, 830, 1300]) { bx(c, x - 4, 330, 8, 222, '#4a5468', OL, 2.6); c.strokeStyle = OL; c.lineWidth = 8; c.beginPath(); c.moveTo(x, 334); c.quadraticCurveTo(x, 306, x + 34, 306); c.stroke(); c.strokeStyle = '#4a5468'; c.lineWidth = 4; c.stroke(); bx(c, x + 26, 300, 34, 12, '#e8ecf2', OL, 2.6, 4); }
    for (const [x, w] of [[380, 90], [900, 60], [1190, 80]]) { c.fillStyle = '#f0f4fa'; c.strokeStyle = '#8a98b4'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - w, 556); c.quadraticCurveTo(x - w * .5, 532, x, 540); c.quadraticCurveTo(x + w * .5, 526, x + w, 556); c.fill(); c.stroke(); }   // kürenmiş kar
  }
  function zemin(c, G) {
    const R = seeded(52); c.fillStyle = '#9aa2b0'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const rows = G.rows(.1), w = 96;
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w; g < G.R; g += w) { fillPoly(c, mix('#a8b0be', '#8890a2', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(40,46,70,.4)'; c.lineWidth = 1.5; c.stroke(); }
    for (let i = 0; i < 16; i++) { const y = RR(R, 556, 730); c.fillStyle = 'rgba(240,246,255,.5)'; oval(c, R() * G.W, y, RR(R, 40, 120), RR(R, 4, 11)); c.fill(); }   // buz
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(40,46,80,.3)', 'rgba(255,255,255,.08)', 'rgba(24,28,56,.35)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  STAGES.ankara = {
    name: 'ANKARA', sub: 'Kızılay, ayaz', music: 'ankara', col: '#7a8ab0', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 440, c => { c.fillStyle = vgrad(c, -PAD, 400, '#7a90b4', '#b4c2d8', '#eee6e2'); c.fillRect(-PAD, -PAD, 1500, 500); const R = seeded(8); for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(240,242,250,${RR(R, .2, .45)})`; c.beginPath(); c.ellipse(RR(R, -60, 1400), RR(R, -10, 220), RR(R, 120, 320), RR(R, 12, 30), 0, 0, TAU); c.fill(); } }, 1),
        far: lay(.16, -PAD, 560, tepeler, 1), st: lay(.72, -PAD, 560, sokak), pr: lay(.735, 280, 580, props), floor: flr(.72, zemin),
        npc: [
          { skin: '#e0a67e', hair: '#3a3028', top: '#4a4e5c', pants: '#3a3e4c', mus: '#3a3028', sleeve: 2, belly: 7, deco: (c, n) => { fillPoly(c, '#fff', [-7, n, 7, n, 0, n + 30]); fillPoly(c, '#8a2430', [-3, n + 4, 3, n + 4, 4, n + 26, 0, n + 32, -4, n + 26]); }, prop: c => bx(c, -14, 0, 30, 24, '#5a3a24', OL, 2.4, 3) },
          { skin: '#f0c4a0', hs: 'long', hair: '#4a2c1c', top: '#c85a3a', pants: '#2a3458', sleeve: 2, h: 212, hat: 'beanie', hatc: '#3a5a8a' },
          { skin: '#c98a62', hair: '#d8d4cc', top: '#5a5248', pants: '#3a3a42', hat: 'kasket', hatc: '#4a443c', mus: '#d8d4cc', sleeve: 2 },
          { skin: '#e8b48c', hair: '#1c1614', top: '#2a5a4a', pants: '#2a2c36', beard: '#1c1614', sleeve: 2, glass: 1, prop: c => { circ(c, 2, 4, 10); c.strokeStyle = OL; c.lineWidth = 8; c.stroke(); c.strokeStyle = '#8a4418'; c.lineWidth = 5; c.stroke(); } },
        ].map((o, i) => npcFrames('ank' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB)); C.add(n[0], 700, y, p); C.add(n[1], 270, y, p); C.add(n[2], 1230, y, p, 1); C.add(n[3], 1420, y, p, 1);
      [[80, 0], [420, 0], [540, 0], [880, 1], [1120, 1], [1590, 1]].forEach(([x, k], i) => f[i] && C.add(f[i], x, y + 3, p, k)); S.kar = Array.from({ length: 46 }, () => [rnd(VW + 200), rnd(VH), rnd(1.4, 3.6), rnd(TAU)]);
    },
    tick(S) { if (S.t % 520 === 260) Audio2.sfx('bell'); },            // numaratör: sıradaki
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam); L.far.draw(c, cam); L.st.draw(c, cam); L.floor.draw(c, cam); L.pr.draw(c, cam); S.crowd.draw(c, cam, t);
      if (t % 520 > 260 && t % 520 < 330 && t % 14 < 8) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 627 - cam.x * .735, 489, 60, '#ff4a3a', .6); c.restore(); }
    },
    front(c, cam, S) { c.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, r, a] of S.kar) { const Y = (y + S.t * (.7 + r * .35)) % (VH + 20) - 10, X = ((x + Math.sin(S.t * .02 + a) * 26 - cam.x * .9) % (VW + 200) + VW + 200) % (VW + 200) - 100; circ(c, X, Y, r); c.fill(); } },
  };
}
