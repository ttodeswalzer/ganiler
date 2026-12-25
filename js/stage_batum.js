'use strict';
/* GANİLER — harita 10: BATUM (Gürcistan, sahil bulvarı)
   Sıcak bir gece: Karadeniz, ışıklı kuleler, sarmal alfabe kulesi, dönen dönme dolap, palmiyeler, çarpışıp ayrılan iki heykel.
   Fotoğraf görülmeden çizildi, işletme adları uydurma. Hikâyede Can'ın bölümü burada geçiyor. */
{
  const AMB = ['#1a2a6a', .26], OL = '#0c1230', RR = (R, a, b) => a + R() * (b - a), DX = 500, DY = 262, DR = 118;   // dönme dolap
  function kiyi(c, W) {
    const y = 420, R = seeded(63); c.fillStyle = '#1c2a5c'; c.beginPath(); c.moveTo(-60, y); c.quadraticCurveTo(200, 300, 460, 356); c.quadraticCurveTo(720, 292, 960, 350); c.quadraticCurveTo(1200, 300, W + 60, 344); c.lineTo(W + 60, y); c.fill();
    const kule = (x, w, h, q, isik) => { c.fillStyle = q; c.fillRect(x, y - h, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x, y - h, w * .3, h); for (let Y = y - h + 8; Y < y - 8; Y += 11) for (let X = x + 5; X < x + w - 6; X += 9) if (R() < .5) { c.fillStyle = R() < .75 ? '#ffd98a' : isik; c.fillRect(X, Y, 5, 5); } };
    kule(120, 60, 150, '#24346c', '#7ae0ff'); kule(200, 44, 210, '#2c3c78', '#ff8ac0'); fillPoly(c, '#2c3c78', [196, 212, 248, 212, 222, 168]); kule(700, 70, 176, '#24346c', '#7ae0ff'); kule(790, 50, 250, '#30407e', '#ffb0e0'); fillPoly(c, '#30407e', [790, 172, 840, 172, 815, 96]); c.fillRect(813, 60, 4, 40); kule(1000, 80, 140, '#24346c', '#8affc0'); kule(1100, 46, 196, '#2c3c78', '#ffd98a');
    // alfabe kulesi: iki sarmal şerit, tepede küre
    const sx = 330, h = 280; for (const k of [0, Math.PI]) for (const [w, q] of [[13, OL], [7, k ? '#8ac8ff' : '#e8f0ff']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; c.lineTo(sx + Math.sin(u * 9 + k) * 26, y - u * h); } c.stroke(); } const hf = 'აბგდევზთიკლმნოპ'; for (let i = 0; i < 14; i++) txt(c, hf[i], sx + Math.sin(i / 14 * 9) * 26, y - 10 - i / 14 * h, 13, { fill: '#1c2a5c' }); dot(c, OL, sx, y - h - 20, 27); dot(c, '#bfe4ff', sx, y - h - 20, 22); dot(c, '#fff', sx - 7, y - h - 27, 6);
    c.fillStyle = vgrad(c, y, 580, '#1c3a78', '#12285c', '#0a1840'); c.fillRect(-PAD, y, W + 90, 170); for (let i = 0; i < 260; i++) { const Y = y + 4 + R() * R() * 120; c.fillStyle = ['rgba(255,217,138,.45)', 'rgba(122,224,255,.35)', 'rgba(255,138,192,.3)', 'rgba(4,10,40,.4)'][Math.floor(R() * 4)]; c.fillRect(R() * (W + 80) - 40, Y, 10 + R() * (Y - y) * .4, 2); }
  }
  function palmiye(c, x, y, h, e) {
    tube(c, [[x, y], [x + e * .3, y - h * .5], [x + e, y - h]], [11, 8, 6]); c.strokeStyle = OL; c.lineWidth = 6; c.stroke(); c.fillStyle = '#6a5a6a'; c.fill();
    for (const [w, q] of [[17, OL], [10, '#2a7a6a'], [3, '#5ac8a0']]) { c.strokeStyle = q; c.lineWidth = w; for (let i = 0; i < 8; i++) { const a = -Math.PI * (i / 7) , X = x + e + Math.cos(a) * 92, Y = y - h + Math.sin(a) * 46 + 34; c.beginPath(); c.moveTo(x + e, y - h); c.quadraticCurveTo(x + e + Math.cos(a) * 56, y - h + Math.sin(a) * 62 - 14, X, Y); c.stroke(); } }
  }
  function bulvar(c, W) {
    const y = 542; bx(c, -PAD - 10, 506, W + 120, 38, '#3a4a86', OL, 3); c.fillStyle = '#6a7cc0'; c.fillRect(-PAD, 506, W + 100, 6); c.lineCap = 'butt'; for (const [w, q] of [[7, OL], [3, '#9ab0f0']]) { c.strokeStyle = q; c.lineWidth = w; for (const Y of [454, 480]) line(c, 330, Y, 1220, Y); for (let x = 330; x <= 1220; x += 74) line(c, x, 446, x, 508); } c.lineCap = 'round';
    // sol: casino
    bx(c, -PAD - 10, 150, 350, y - 150, '#3a1c4c', OL, 4); for (let i = 0; i < 5; i++) { bx(c, -20 + i * 62, 170, 40, 86, '#ffcf7a', OL, 3, 18); } bx(c, -PAD - 14, 268, 364, 74, '#8a1430', OL, 4, 6); txt(c, 'CASINO', 136, 306, 58, { fill: GOLD, st: OL, sw: 8, it: 1 }); for (let i = 0; i < 18; i++) { dot(c, i % 2 ? '#ffe9a0' : '#ff5a7a', -34 + i * 20.4, 276, 4); dot(c, i % 2 ? '#ff5a7a' : '#ffe9a0', -34 + i * 20.4, 335, 4); }
    bx(c, 60, 372, 150, y - 372, '#ffdf9a', OL, 4); line(c, 135, 372, 135, y); fillPoly(c, '#c8203a', [30, 350, 240, 350, 256, 382, 14, 382]); c.strokeStyle = OL; c.lineWidth = 3.4; c.stroke(); for (const x of [-20, 250]) bx(c, x, 360, 34, y - 360, '#c8a04a', OL, 3.4);
    for (const [x, h, e] of [[384, 250, 20], [690, 220, -16], [1010, 262, 18], [1200, 214, -14]]) palmiye(c, x, 512, h, e);
    // sağ: hamur işi dükkânı, otel
    apartman(c, seeded(5), 1250, y, W - 1250 + PAD + 10, 7, { col: '#5a5a9a', kh: 62, sf: 1, lit: .5, depo: 0 }); dukkan(c, 1258, y, 300, 'HAÇAPURİ', { bg: '#c8303a', tente: '#c8303a', size: 28, ic: c => { for (let i = 0; i < 4; i++) { c.save(); c.translate(32 + i * 54, -20); fillPoly(c, '#d8923a', [-24, 0, 0, -13, 24, 0, 0, 13]); c.strokeStyle = OL; c.lineWidth = 2; c.stroke(); oval(c, 0, 0, 12, 7); c.fillStyle = '#ffe9a0'; c.fill(); dot(c, '#ffb01e', 0, 0, 3.6); c.restore(); } } }); sig(c, 'ბათუმი  HOTEL', 1580, 330, W - 1580 + PAD, 46, { bg: '#142a6a', in: '#7ae0ff', fg: '#bff0ff', size: 25 });
  }
  function props(c) {
    for (const x of [300, 860, 1230]) { bx(c, x - 4, 320, 8, 232, '#1c2a5c', OL, 2.6); for (const d of [-20, 20]) { c.strokeStyle = OL; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 330); c.quadraticCurveTo(x + d, 330, x + d, 316); c.stroke(); dot(c, OL, x + d, 304, 14); dot(c, '#ffeab0', x + d, 304, 11); } }
    // iki heykel: üst üste dizilmiş halkalardan bir kadın bir erkek
    for (const [x, q, h] of [[1050, '#c8d4f0', 176], [1110, '#a8b8e0', 160]]) { bx(c, x - 30, 540, 60, 14, '#4a5a9a', OL, 3); for (let i = 0; i < 13; i++) { const u = i / 12, w = u > .82 ? 13 : 27 - Math.abs(u - .55) * 22 + (u < .3 ? 6 : 0); oval(c, x, 536 - u * h, w, 5.4); c.fillStyle = q; c.fill(); c.strokeStyle = OL; c.lineWidth = 2.4; c.stroke(); } }
    bx(c, 470, 516, 140, 10, '#8a5a6a', OL, 3); bx(c, 470, 494, 140, 9, '#8a5a6a', OL, 3); for (const x of [482, 590]) bx(c, x, 500, 8, 52, '#1c2a5c', OL, 2.4);
  }
  function zemin(c, G) {
    const R = seeded(71); c.fillStyle = '#3c4684'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const rows = G.rows(.09), w = 90;
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w, k = 0; g < G.R; g += w, k++) { const a = Math.sin(g * .008 + i * .9) > 0; fillPoly(c, a ? mix('#5a66ac', '#4c5898', R()) : mix('#39427e', '#303870', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(8,12,44,.4)'; c.lineWidth = 1.4; c.stroke(); }   // dalga desenli karo
    for (const [x, q] of [[180, '#ff5a8a'], [760, '#ffd98a'], [1300, '#7ae0ff']]) { c.save(); c.translate(G.X(x, 620), 624); c.scale(1, .24); glow(c, 0, 0, 280, q, .4); c.restore(); }
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(6,10,44,.45)', 'rgba(6,10,44,0)', 'rgba(4,6,34,.45)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  STAGES.batum = {
    name: 'BATUM', sub: 'Gürcistan, sahil bulvarı', music: 'batum', col: '#c83a8a', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 440, c => { c.fillStyle = vgrad(c, -PAD, 400, '#0a0e34', '#1c2a6a', '#5a3a8a'); c.fillRect(-PAD, -PAD, 1500, 500); const R = seeded(12); for (let i = 0; i < 90; i++) { c.globalAlpha = RR(R, .3, .9); dot(c, '#fff', RR(R, -40, 1440), RR(R, -30, 220), RR(R, .8, 2)); } c.globalAlpha = 1; glow(c, 960, 90, 130, '#fff0d0', .5); dot(c, '#fff6e0', 960, 90, 30); }, 1),
        far: lay(.16, 40, 580, kiyi), st: lay(.72, -PAD, 560, bulvar), pr: lay(.735, 280, 580, props), floor: flr(.72, zemin),
        npc: [
          { skin: '#f0c4a0', hs: 'long', hair: '#1c1418', top: '#c8203a', skirt: '#1c1430', h: 214 },
          { skin: '#e0a67e', hair: '#2a1c18', top: '#f4f0e8', pants: '#1c2438', beard: '#2a1c18', sleeve: 2, prop: c => { c.fillStyle = '#6a1430'; c.strokeStyle = OL; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, -14); c.lineTo(6, -14); c.quadraticCurveTo(6, 0, 0, 0); c.quadraticCurveTo(-6, 0, -6, -14); c.fill(); c.stroke(); line(c, 0, 0, 0, 12); } },
          { skin: '#e8b48c', hair: '#b8b0a8', hs: 'bald', top: '#3a7ac8', pants: '#e8dcc0', mus: '#b8b0a8', belly: 8 },
          { skin: '#f0c4a0', hs: 'bun', hair: '#8a4a24', top: '#e8b83a', pants: '#3a2a5a', h: 210 },
        ].map((o, i) => npcFrames('bat' + i, o, AMB)),
      };
    },
    init(S) {
      const C = S.crowd, n = S.L.npc, p = .735, y = 552, f = S.fans.map(i => fanFrames(i, AMB)); C.add(n[0], 240, y, p); C.add(n[1], 660, y, p); C.add(n[2], 1330, y, p, 1); C.add(n[3], 1500, y, p, 1);
      [[90, 0], [410, 0], [760, 0], [940, 1], [1190, 1], [1620, 1]].forEach(([x, k], i) => f[i] && C.add(f[i], x, y + 3, p, k));
    },
    tick(S) { if (S.t % 1100 === 500) Audio2.sfx('horn'); if (S.t % 700 === 340) Audio2.sfx('coin'); },
    back(c, cam, S) {
      const L = S.L, t = S.t; L.sky.draw(c, cam); L.far.draw(c, cam);
      // dönme dolap: ışıkları canlı
      c.save(); c.translate(DX - cam.x * .2, DY); c.strokeStyle = OL; c.lineWidth = 9; line(c, 0, 0, -54, 160); line(c, 0, 0, 54, 160); c.strokeStyle = '#8a9ae0'; c.lineWidth = 4; line(c, 0, 0, -54, 160); line(c, 0, 0, 54, 160); for (const [r, w] of [[DR, 4], [DR - 14, 2]]) { circ(c, 0, 0, r); c.lineWidth = w; c.stroke(); }
      for (let i = 0; i < 12; i++) { const a = t * .004 + i * TAU / 12, x = Math.cos(a) * DR, y = Math.sin(a) * DR; c.strokeStyle = 'rgba(160,180,255,.6)'; c.lineWidth = 1.6; line(c, 0, 0, x, y); bx(c, x - 9, y, 18, 14, ['#ff5a8a', '#ffd23a', '#7ae0ff'][i % 3], OL, 2.4, 4); dot(c, (t >> 3) % 3 === i % 3 ? '#fff' : '#ff9ad0', x, y, 3.4); } dot(c, '#fff', 0, 0, 8); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 190, '#ff6ab0', .24 + Math.sin(t * .06) * .06); c.restore();
      L.st.draw(c, cam); L.floor.draw(c, cam); L.pr.draw(c, cam); const X = (q, k = .735) => q - cam.x * k; c.save(); c.globalCompositeOperation = 'lighter';
      for (const x of [300, 860, 1230]) glow(c, X(x), 304, 130, '#ffe0a0', .4); glow(c, X(136, .72), 306, 260, t % 40 < 26 ? '#ffb03a' : '#ff3a7a', .24); for (let i = 0; i < 18; i++) if ((i + (t >> 3)) % 3 === 0) glow(c, X(-34 + i * 20.4, .72), i % 2 ? 276 : 335, 18, '#fff0b0', .9); c.restore(); S.crowd.draw(c, cam, t);
    },
  };
}
