'use strict';
/* GANİLER — harita 5: ÜSKÜDAR (Salacak sahili)
   Akşamın mavi saati: Kız Kulesi, ışıklı köprü, karşı yakanın silueti, minderli basamaklar, çaycı.
   Kadıköy gün batımı olduğu için burası bilerek soğuk renkli. */
{
  const AMB = ['#27407a', .24], OL = '#141a30', RR = (R, a, b) => a + R() * (b - a), { mosque, vapur, gull } = MANZARA;

  function karsi(c, W) {
    const y = 372, a = '#46568c', b = '#34427a', R = seeded(21); c.fillStyle = a; c.beginPath(); c.moveTo(-60, y); c.quadraticCurveTo(160, 326, 380, 344); c.quadraticCurveTo(620, 318, 840, 346); c.quadraticCurveTo(1100, 330, W + 60, 350); c.lineTo(W + 60, y); c.fill();
    c.fillStyle = mix(a, b, .5); for (let i = 0; i < 130; i++) { const h = RR(R, 8, 26); c.fillRect(RR(R, -40, W + 40), y - 12 - h * .8, RR(R, 8, 20), h + 12); }
    mosque(c, 250, 354, .86, b, [-76, -62, 62, 76, -46, 46]); mosque(c, 430, 356, .76, b, [-70, 70]); c.fillStyle = b; c.fillRect(610, 302, 20, 60); fillPoly(c, b, [606, 302, 634, 302, 620, 274]);
    for (let i = 0; i < 150; i++) { c.fillStyle = R() < .7 ? 'rgba(255,214,130,.85)' : 'rgba(255,150,110,.8)'; c.fillRect(RR(R, -30, W + 30), RR(R, 344, 370), 2, 2); }
    // köprü: iki ayak, ışıklı halatlar
    const k0 = 880, k1 = 1180; c.strokeStyle = '#6a7ab4'; c.lineWidth = 5; line(c, 700, 336, W + 60, 336); for (const x of [k0, k1]) { c.lineWidth = 5; line(c, x - 7, 350, x - 5, 232); line(c, x + 7, 350, x + 5, 232); c.lineWidth = 3; for (const q of [250, 280, 308]) line(c, x - 6, q, x + 6, q); }
    const halat = (x0, y0, xm, ym, x1, y1) => { c.strokeStyle = '#8a9ad8'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(xm, ym, x1, y1); c.stroke(); for (let i = 0; i <= 20; i++) { const u = i / 20, v = 1 - u, X = v * v * x0 + 2 * u * v * xm + u * u * x1, Y = v * v * y0 + 2 * u * v * ym + u * u * y1; c.strokeStyle = 'rgba(140,154,216,.5)'; c.lineWidth = 1; line(c, X, Y, X, 335); dot(c, ['#7ae0ff', '#c89aff', '#ff9ad0'][i % 3], X, Y, 2.2); } };
    halat(k0, 234, (k0 + k1) / 2, 424, k1, 234); halat(720, 332, 820, 312, k0, 234); halat(k1, 234, 1240, 312, 1340, 332);
    c.fillStyle = vgrad(c, y, 580, '#5c78b0', '#33518c', '#1e3468', '#152650'); c.fillRect(-PAD, y, W + 90, 220); for (let i = 0; i < 260; i++) { const Y = 376 + R() * R() * 180, w = 10 + (Y - 372) * .3 * R(); c.fillStyle = R() < .3 ? 'rgba(255,206,130,.3)' : R() < .5 ? 'rgba(150,190,240,.35)' : 'rgba(12,24,60,.35)'; c.fillRect(R() * (W + 80) - 40, Y, w, 1.4 + (Y - 372) * .012); }
  }
  function kule(c) {                                    // Kız Kulesi, merkez x = 640
    c.save(); c.translate(650, 442); c.strokeStyle = OL; c.lineWidth = 2.6; c.fillStyle = '#4a5478'; c.beginPath(); c.moveTo(-134, 8); c.quadraticCurveTo(-120, -12, -88, -12); c.lineTo(92, -12); c.quadraticCurveTo(126, -10, 138, 8); c.fill(); c.stroke();
    bx(c, -86, -50, 176, 40, '#e8dcc8', OL, 2.6); for (let i = 0; i < 8; i++) { c.fillStyle = '#ffd27a'; rr(c, -76 + i * 21, -38, 10, 17, 4); c.fill(); } fillPoly(c, '#8a4a40', [-92, -50, 96, -50, 82, -64, -78, -64]); c.stroke();
    bx(c, -30, -150, 60, 100, '#f2e6d0', OL, 2.8); c.fillStyle = 'rgba(40,50,110,.22)'; c.fillRect(6, -149, 23, 98); for (const y of [-136, -106, -78]) for (const x of [-17, 7]) { c.fillStyle = '#ffd27a'; rr(c, x, y, 10, 17, 4); c.fill(); c.lineWidth = 1.4; c.stroke(); } c.lineWidth = 2.6;
    bx(c, -40, -162, 80, 12, '#d8c8ae', OL, 2.6); bx(c, -22, -194, 44, 32, '#f2e6d0', OL, 2.6); for (const x of [-14, -3, 8]) { c.fillStyle = '#ffe6a0'; c.fillRect(x, -188, 7, 20); } c.beginPath(); c.moveTo(-28, -194); c.quadraticCurveTo(-22, -222, 0, -230); c.quadraticCurveTo(22, -222, 28, -194); c.closePath(); c.fillStyle = '#5a6a94'; c.fill(); c.stroke(); line(c, 0, -230, 0, -262); fillPoly(c, '#e01c2c', [1, -261, 27, -254, 1, -246]); dot(c, '#fff', 11, -254, 3); c.restore();
  }
  function sahil(c, W) {                                // korkuluk, çay ocağı, ağaçlar
    bx(c, -PAD - 10, 508, W + 120, 36, '#5a6488', OL, 3); c.fillStyle = '#7c88ae'; c.fillRect(-PAD, 508, W + 100, 7);
    c.lineCap = 'butt'; for (const [w, q] of [[7, OL], [3, '#aab4d4']]) { c.strokeStyle = q; c.lineWidth = w; for (const y of [456, 482]) line(c, 330, y, 1130, y); for (let x = 330; x <= 1130; x += 80) line(c, x, 448, x, 510); } c.lineCap = 'round';
    // sol: büfe
    bx(c, -PAD - 10, 300, 350, 242, '#3c4468', OL, 3.4); sig(c, 'SALACAK ÇAY BAHÇESİ', -20, 308, 312, 44, { bg: '#1c5a5a', fg: '#fff2c0', in: '#ffd27a', size: 25 }); bx(c, 6, 374, 188, 100, '#ffdf9a', OL, 4); for (let i = 0; i < 6; i++) { const x = 26 + i * 28; bx(c, x, 412, 14, 20, '#c8542a', OL, 1.8, 3); c.fillStyle = '#fff'; c.fillRect(x + 2, 414, 3, 14); } bx(c, 122, 390, 44, 46, '#d8dce8', OL, 2.4, 6); bx(c, 132, 372, 24, 20, '#d8dce8', OL, 2.4, 6); dot(c, '#e01c2c', 144, 416, 3); bx(c, 0, 470, 200, 14, '#8a5a3a', OL, 3); bx(c, 222, 384, 74, 158, '#2a3050', OL, 3.4); c.fillStyle = '#ffdf9a'; c.fillRect(230, 392, 58, 74);
    for (let i = 0; i < 14; i++) { const n = 18; fillPoly(c, i % 2 ? '#f4ecd8' : '#c8303a', [-16 + i * 22, 352, 6 + i * 22, 352, 6 + i * 22 + (i - 6) * .8, 352 + n + 6, -16 + i * 22 + (i - 7) * .8, 352 + n + 6]); }
    // sağ: çınar ve taş duvar, vapur iskelesi levhası
    bx(c, 1140, 420, W - 1100 + PAD, 122, '#69749a', OL, 3.4); const R = seeded(14); c.strokeStyle = 'rgba(20,26,48,.45)'; c.lineWidth = 2; for (let r = 0; r < 4; r++) for (let x = 1140 + (r % 2) * 26; x < W + PAD; x += 54) c.strokeRect(x, 422 + r * 30, 54, 30);
    for (const [x, y] of [[1230, 420], [1590, 420]]) { tube(c, [[x, y + 4], [x - 6, y - 70], [x + 10, y - 150]], [17, 13, 9]); c.strokeStyle = OL; c.lineWidth = 6; c.stroke(); c.fillStyle = '#5a4a58'; c.fill(); for (const q of [0, 1]) { const r = seeded(x); for (let i = 0; i < 34; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 116; dot(c, q ? mix('#2e6a64', '#4a9a78', r()) : OL, x + Math.cos(a) * d, y - 214 + Math.sin(a) * d * .72, q ? 26 : 30); } } }
    sig(c, 'ÜSKÜDAR', 1320, 300, 190, 46, { bg: '#1c4fa0', in: '#fff', size: 32 }); for (const x of [1340, 1484]) bx(c, x, 346, 8, 76, '#8a94b8', OL, 2.4);
  }
  function props(c) {
    // sokak lambaları
    for (const x of [410, 1070]) { bx(c, x - 4, 316, 8, 236, '#2a3050', OL, 2.6); bx(c, x - 12, 540, 24, 12, '#2a3050', OL, 2.6); bx(c, x - 15, 286, 30, 34, '#ffe6a0', OL, 3, 5); fillPoly(c, '#2a3050', [x - 20, 288, x + 20, 288, x, 268]); c.stroke(); }
    // minderli basamak: alçak masa, iki çay
    for (const x of [560, 820]) { for (const [d, q] of [[-66, '#c8303a'], [66, '#d89a2a']]) { bx(c, x + d - 34, 530, 68, 20, q, OL, 3, 8); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + d - 26, 534, 52, 4); } bx(c, x - 26, 518, 52, 8, '#8a5a3a', OL, 2.8, 2); bx(c, x - 18, 526, 6, 26, '#6a4028', OL, 2); bx(c, x + 12, 526, 6, 26, '#6a4028', OL, 2); for (const d of [-11, 10]) { fillPoly(c, '#c8542a', [x + d - 5, 504, x + d + 5, 504, x + d + 3, 510, x + d + 5, 517, x + d - 5, 517, x + d - 3, 510]); c.strokeStyle = OL; c.lineWidth = 1.8; c.stroke(); } }
    // simit tablası
    bx(c, 1296, 480, 110, 60, '#c8303a', OL, 3.4, 4); txt(c, 'SİMİT', 1351, 512, 26, { fill: '#ffe6a0' }); bx(c, 1290, 436, 122, 46, 'rgba(200,225,250,.5)', OL, 3); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { circ(c, 1306 + i * 22, 470 - r * 13, 8); c.strokeStyle = OL; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#d8883a'; c.lineWidth = 4.4; c.stroke(); } for (const x of [1318, 1384]) { dot(c, OL, x, 544, 13); dot(c, '#aab4d4', x, 544, 6); }
  }
  function zemin(c, G) {
    const R = seeded(44); c.fillStyle = '#5a668e'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const rows = G.rows(.11), w = 104;
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w + (i % 2 ? w / 2 : 0); g < G.R; g += w) { fillPoly(c, mix('#6e7aa4', '#4a5680', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(20,26,54,.5)'; c.lineWidth = 1.6; c.stroke(); }
    for (const x of [512, 1340]) { const X = G.X(x, 600); c.save(); c.translate(X, 612); c.scale(1, .26); glow(c, 0, 0, 260, '#ffcf7a', .5); c.restore(); }                                  // lamba ışığı yerde
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(16,22,56,.42)', 'rgba(16,22,56,0)', 'rgba(10,14,40,.4)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  STAGES.uskudar = {
    name: 'ÜSKÜDAR', sub: 'Salacak, akşam çayı', music: 'uskudar', col: '#4a78d8', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 420, c => { c.fillStyle = vgrad(c, -PAD, 380, [0, '#141c4a'], [.4, '#2c4488'], [.72, '#6a7cbc'], [.9, '#d89aa8'], [1, '#ffc48a']); c.fillRect(-PAD, -PAD, 1500, 470); const R = seeded(2); for (let i = 0; i < 60; i++) { c.globalAlpha = RR(R, .3, .9); dot(c, '#fff', RR(R, -40, 1440), RR(R, -30, 170), RR(R, .8, 2)); } c.globalAlpha = 1; glow(c, 1080, 96, 120, '#e8ecff', .5); dot(c, '#f4f2e4', 1080, 96, 26); dot(c, '#24397a', 1091, 90, 22); }, 1),
        far: lay(.1, 220, 580, karsi), kule: lay(.24, 170, 460, kule), st: lay(.72, 20, 560, sahil), pr: lay(.735, 260, 580, props), floor: flr(.72, zemin), vap: sprite('vapur', 370, 160, vapur),
        npc: [
          { skin: '#d89a70', hair: '#3a2a24', top: '#f4ece0', apron: '#1c5a5a', pants: '#2a2a3a', mus: '#3a2a24', sleeve: 2, keep: 1, prop: c => { bx(c, -20, -2, 40, 5, '#d8dce8', '#141a30', 2, 2); for (const d of [-11, 3]) bx(c, d, -14, 8, 12, '#c8542a', '#141a30', 1.8, 2); } },
          { skin: '#f0c4a0', hs: 'scarf', hair: '#c85a7a', top: '#4a5a8a', skirt: '#2a3458', sleeve: 2, h: 212 },
          { skin: '#e8b48c', hair: '#2a1c18', top: '#c8303a', pants: '#2a3458', beard: '#2a1c18', sleeve: 2 },
          { skin: '#c98a62', hair: '#d8d0c8', top: '#6a5a4a', pants: '#3a3a4a', hat: 'kasket', hatc: '#4a4a5a', mus: '#d8d0c8', sleeve: 2, belly: 6, prop: c => { c.strokeStyle = '#141a30'; c.lineWidth = 5; line(c, 0, 20, 26, -90); c.strokeStyle = '#c8a05a'; c.lineWidth = 2.4; line(c, 0, 20, 26, -90); } },   // olta
          { skin: '#f0c4a0', hs: 'long', hair: '#3a2418', top: '#e8b83a', pants: '#2a3a5a', h: 216, glass: 1 },
        ].map((o, i) => npcFrames('usk' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB)); C.add(n[0], 250, y, p); C.add(n[1], 494, y, p); C.add(n[2], 760, y, p); C.add(n[3], 960, y, p); C.add(n[4], 1180, y, p, 1);
      [[110, 0], [640, 0], [890, 1], [1250, 1], [1460, 1], [1600, 1]].forEach(([x, k], i) => f[i] && C.add(f[i], x, y + 3, p, k)); S.gl = [0, 1, 2].map(i => ({ x: 200 + i * 340, y: 130 + i * 34, v: .7 + i * .2 }));
    },
    tick(S) { if (S.t % 1300 === 400) Audio2.sfx('horn'); if (S.t % 820 === 300) Audio2.sfx('gull'); },
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam); L.far.draw(c, cam);
      const vx = 1700 - (t * .4) % 2100, x = vx - cam.x * .18, s = L.vap; c.save(); c.translate(x, 424 + Math.sin(t * .03)); c.scale(-.62, .62); c.drawImage(s.k, -s.w / 2, -s.h + 12, s.w, s.h); c.restore(); c.fillStyle = 'rgba(255,214,130,.5)'; for (let i = 0; i < 8; i++) c.fillRect(x - 90 + i * 24 + Math.sin(t * .1 + i) * 4, 428 + (i % 3) * 4, 15, 2);
      L.kule.draw(c, cam); const kx = 650 - cam.x * .24; for (let i = 0; i < 14; i++) { const w = (30 + i * 2) * (.6 + .4 * Math.sin(t * .05 + i * 1.9)); c.fillStyle = `rgba(255,220,150,${.46 - i * .028})`; c.fillRect(kx - w + Math.sin(t * .03 + i * 2) * 4, 452 + i * 5, w * 2, 2.4); }
      const g = cyc(t, 260, 130); if (g >= 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, kx, 262, 90, '#ffe6a0', Math.sin(g * Math.PI) * .5); c.restore(); }
      L.st.draw(c, cam); L.floor.draw(c, cam); L.pr.draw(c, cam); const X = q => q - cam.x * .735; c.save(); c.globalCompositeOperation = 'lighter'; for (const q of [410, 1070]) glow(c, X(q), 304, 130, '#ffc870', .4 + Math.sin(t * .2 + q) * .02); glow(c, 100 - cam.x * .72, 420, 190, '#ffc870', .26); c.restore();
      for (const q of S.gl) { c.save(); c.translate((q.x + t * q.v) % 1500 - 100 - cam.x * .2, q.y + Math.sin(t * .03 + q.x) * 14); c.scale(.7, .7); gull(c, Math.floor(t / 11 + q.x) % 2); c.restore(); } S.crowd.draw(c, cam, t);
    },
  };
}
