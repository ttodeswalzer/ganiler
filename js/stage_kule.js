'use strict';
/* GANİLER — harita 8: KIZ KULESİ, FIRTINA
   Finalin geçtiği yer: kulenin dibindeki taş teras, gece, dalga, şimşek, iki yanda amfi duvarı (Remi'nin sistemi).
   Üsküdar haritasındaki uzak kulenin yakından hali. Renk: mor-siyah gök, kırmızı amfi ışığı. */
{
  const AMB = ['#2a1050', .3], OL = '#0c0818', RR = (R, a, b) => a + R() * (b - a), { mosque } = MANZARA;
  function gok(c) {
    c.fillStyle = vgrad(c, -PAD, 420, [0, '#0a0720'], [.4, '#24104a'], [.75, '#5a1c5a'], [1, '#a8304a']); c.fillRect(-PAD, -PAD, 1500, 520); const R = seeded(31);
    for (let k = 0; k < 4; k++) for (let i = 0; i < 26; i++) { const x = RR(R, -60, 1460), y = 10 + k * 62 + RR(R, -26, 26); c.globalAlpha = .42; c.fillStyle = ['#0c0820', '#1c1038', '#301848', '#4a1e50'][k]; oval(c, x, y, RR(R, 80, 170), RR(R, 20, 42)); c.fill(); } c.globalAlpha = 1;
  }
  function kiyi(c, W) {                                 // iki yaka ve köprü
    const y = 392, a = '#241442', b = '#160c30', R = seeded(8); c.fillStyle = a; c.beginPath(); c.moveTo(-60, y); c.quadraticCurveTo(200, 340, 420, 366); c.lineTo(560, y); c.fill(); c.beginPath(); c.moveTo(860, y); c.quadraticCurveTo(1060, 330, W + 60, 352); c.lineTo(W + 60, y); c.fill();
    mosque(c, 220, 372, .8, b, [-70, 70, -48, 48]); mosque(c, 1180, 366, .7, b, [-64, 64]); c.strokeStyle = '#3a2260'; c.lineWidth = 4; line(c, 420, 352, 1040, 352); for (const x of [560, 860]) { c.lineWidth = 7; line(c, x, 380, x, 246); } c.lineWidth = 2; c.beginPath(); c.moveTo(420, 350); c.quadraticCurveTo(500, 330, 560, 248); c.quadraticCurveTo(710, 430, 860, 248); c.quadraticCurveTo(930, 330, 1040, 350); c.stroke();
    for (let i = 0; i <= 26; i++) { const u = i / 26, X = lerp(560, 860, u), Y = 248 + 91 * 4 * u * (1 - u); dot(c, '#ff5a8a', X, Y, 1.8); }
    for (let i = 0; i < 150; i++) { const x = R() < .5 ? RR(R, -30, 440) : RR(R, 940, W + 30); c.fillStyle = R() < .7 ? 'rgba(255,200,120,.8)' : 'rgba(255,110,130,.8)'; c.fillRect(x, RR(R, 366, 390), 2.2, 2.2); }
    c.fillStyle = vgrad(c, y, 580, '#5a2456', '#2a1450', '#0e0828'); c.fillRect(-PAD, y, W + 90, 200);
  }
  function amfi(c, x, y, n, kat) {                      // hoparlör duvarı
    for (let k = 0; k < kat; k++) for (let i = 0; i < n; i++) { const X = x + i * 92, Y = y - (k + 1) * 84; bx(c, X, Y, 90, 82, '#17131f', OL, 4, 5); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(X + 3, Y + 3, 84, 5); if (k === kat - 1) { bx(c, X + 7, Y + 10, 76, 30, '#c8a04a', OL, 2.4, 3); for (let j = 0; j < 6; j++) dot(c, OL, X + 17 + j * 11, Y + 25, 4); bx(c, X + 7, Y + 46, 76, 28, '#0c0a12', '#3a3448', 2, 3); } else for (const [u, v] of [[25, 24], [65, 24], [25, 60], [65, 60]]) { dot(c, '#050409', X + u, Y + v, 16); c.strokeStyle = '#4a4458'; c.lineWidth = 2; c.stroke(); dot(c, '#2c2638', X + u, Y + v, 7); } }
  }
  function kule(c, W) {                                 // kulenin gövdesi: orta x = 863
    const T = '#8a7c94', K = '#5c4e70', R = seeded(17), tas = (x, y, w, h, col) => { bx(c, x, y, w, h, col, OL, 4); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = 'rgba(12,8,24,.38)'; c.lineWidth = 2; for (let j = 0, Y = y; Y < y + h; j++, Y += 23) for (let X = x - (j % 2) * 24; X < x + w; X += 48) { if (R() < .25) { c.fillStyle = `rgba(${R() < .5 ? '255,240,255' : '10,4,30'},.09)`; c.fillRect(X, Y, 48, 23); } c.strokeRect(X, Y, 48, 23); } c.fillStyle = 'rgba(14,6,36,.4)'; c.fillRect(x + w * .68, y, w * .32, h); c.restore(); };
    const pen = (x, y, w, h) => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = '#ffb04a'; c.fill(); c.strokeStyle = OL; c.lineWidth = 5; c.stroke(); c.lineWidth = 3; line(c, x + w / 2, y, x + w / 2, y + h); };
    tas(-PAD - 10, 470, W + 120, 74, '#4a3e5e');                                                                                                 // arka korkuluk
    for (let x = -30; x < W + 40; x += 74) if (x < 520 || x > 1160) bx(c, x, 440, 44, 32, '#564868', OL, 4);
    tas(540, 312, 646, 230, K); fillPoly(c, '#5a2434', [520, 314, 1206, 314, 1160, 270, 566, 270]); c.strokeStyle = OL; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 15; i++) line(c, 540 + i * 46, 312, 578 + i * 41, 272);
    for (const x of [572, 652, 1010, 1090]) pen(x, 356, 46, 92);
    tas(748, -60, 230, 602, T); for (const x of [782, 890]) for (const y of [8, 158]) pen(x, y, 50, 92); bx(c, 728, 118, 270, 20, '#a090a8', OL, 4, 3); bx(c, 728, 270, 270, 18, '#a090a8', OL, 4, 3);
    c.beginPath(); c.moveTo(806, 544); c.lineTo(806, 400); c.arc(863, 400, 57, Math.PI, 0); c.lineTo(920, 544); c.closePath(); c.fillStyle = '#2c1a2c'; c.fill(); c.strokeStyle = OL; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#c8a04a'; c.lineWidth = 3; c.stroke(); for (const x of [834, 863, 892]) { c.strokeStyle = 'rgba(0,0,0,.5)'; line(c, x, 348, x, 544); } dot(c, '#c8a04a', 850, 470, 5);
    c.strokeStyle = OL; c.lineWidth = 5; c.beginPath(); c.moveTo(978, 22); c.lineTo(954, 60); c.lineTo(966, 92); c.lineTo(948, 114); c.moveTo(978, 150); c.lineTo(956, 200); c.lineTo(970, 262); c.stroke();                      // çatlak
    amfi(c, 96, 542, 4, 3); amfi(c, 1290, 542, 4, 3); amfi(c, 468, 542, 1, 2); amfi(c, 1192, 542, 1, 2);
    c.save(); c.translate(280, 262); bx(c, -120, -26, 240, 46, '#4a1470', OL, 4, 3); txt(c, 'CANLI YAYIN', 0, -2, 28, { fill: '#f0dcff', it: 1 }); c.restore();
  }
  function on(c) { for (const x of [330, 1390]) { bx(c, x - 7, 420, 14, 130, '#2a2036', OL, 4); fillPoly(c, '#3a2c48', [x - 32, 398, x + 32, 398, x + 16, 430, x - 16, 430]); c.stroke(); } c.strokeStyle = OL; c.lineWidth = 6; c.beginPath(); c.moveTo(120, 552); c.bezierCurveTo(400, 570, 520, 540, 700, 560); c.bezierCurveTo(900, 574, 1100, 540, 1340, 558); c.stroke(); }
  function zemin(c, G) {
    const R = seeded(6); c.fillStyle = '#2e2444'; c.fillRect(0, FY0, G.W, G.y1 - FY0); const rows = G.rows(.13), w = 128;
    for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w + (i % 2 ? w / 2 : 0); g < G.R; g += w) { fillPoly(c, mix('#4a3c62', '#2c2142', R()), [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(8,4,20,.7)'; c.lineWidth = 2; c.stroke(); }
    for (const [x, q] of [[250, '#ff2a3a'], [950, '#ffb04a'], [1640, '#ff2a3a']]) { c.save(); c.translate(G.X(x, 600), 604); c.scale(1, .24); glow(c, 0, 0, 330, q, .55); c.restore(); }              // ıslak taşta yansıma
    for (let i = 0; i < 24; i++) { c.fillStyle = 'rgba(190,170,240,.13)'; oval(c, R() * G.W, RR(R, 560, G.y1), RR(R, 40, 120), RR(R, 3, 8)); c.fill(); }
    c.fillStyle = vgrad(c, FY0, G.y1, 'rgba(8,4,24,.5)', 'rgba(8,4,24,0)', 'rgba(6,2,20,.45)'); c.fillRect(0, FY0, G.W, G.y1 - FY0);
  }
  const PER = 460, simsek = t => { const q = t % PER; return q < 5 ? 1 : q < 9 ? .1 : q < 14 ? .8 : q < 34 ? .8 * (34 - q) / 20 : 0; };   // çift çakan şimşek
  const dalga = (c, y, a, k, t, col) => { c.beginPath(); c.moveTo(-60, 580); for (let x = -60; x <= VW + 60; x += 26) c.lineTo(x, y + Math.sin(x * k + t) * a + Math.sin(x * k * 2.3 - t * 1.4) * a * .4); c.lineTo(VW + 60, 580); c.fillStyle = col; c.fill(); };
  STAGES.kule = {
    name: 'KIZ KULESİ', sub: 'Fırtına, gece yarısı', music: 'kule', col: '#a82a6a', amb: AMB,
    build() { return { sky: lay(.04, -PAD, 440, gok, 1), far: lay(.1, 220, 580, kiyi), st: lay(.72, -PAD, 560, kule), pr: lay(.735, 380, 580, on), floor: flr(.72, zemin) }; },
    init(S) {                                           // sivil seyirci yok: fırtınada yalnızca Ganiler gelir
      const f = S.fans.map(i => fanFrames(i, AMB)); [[70, 0], [560, 0], [690, 0], [1030, 1], [1170, 1], [1290, 1], [1640, 1]].forEach(([x, k], i) => f[i] && S.crowd.add(f[i], x, 555, .735, k)); S.yag = Array.from({ length: 90 }, () => [rnd(VW + 300), rnd(VH), rnd(.7, 1.3)]);
    },
    tick(S) { if (S.t % PER === 12) Audio2.sfx('gok'); },
    back(c, cam, S) {
      const L = S.L, t = S.t, s = simsek(t); L.sky.draw(c, cam);
      if (s > .3) { const r = seeded(Math.floor(t / PER) + 3), x0 = 160 + r() * 960; c.lineJoin = 'round'; for (const [w, q] of [[12, 'rgba(200,150,255,.5)'], [4, '#fff']]) { const R = seeded(Math.floor(t / PER) + 9); c.strokeStyle = q; c.lineWidth = w; c.beginPath(); let x = x0; c.moveTo(x, -20); for (let y = 20; y < 380; y += 32) { x += (R() - .5) * 74; c.lineTo(x, y); } c.stroke(); } }
      L.far.draw(c, cam); dalga(c, 410, 7, .011, t * .035 - cam.x * .002, 'rgba(70,34,104,.85)'); dalga(c, 436, 11, .008, -t * .045 - cam.x * .003, 'rgba(44,22,80,.9)'); dalga(c, 468, 15, .006, t * .055 - cam.x * .004, '#1c1040');
      if (s) { c.fillStyle = `rgba(220,190,255,${s * .34})`; c.fillRect(-60, -60, VW + 120, 660); }
      L.st.draw(c, cam);
      // terası döven dalga köpüğü
      for (const [x, o] of [[30, 0], [1700, 150]]) { const q = cyc(t, 300, 70, o); if (q >= 0) { const X = x - cam.x * .72; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (i / 15 - .5) * 1.7, r = 210 * Math.sin(q * Math.PI * .5) * (.6 + (i * 37 % 10) / 22); c.globalAlpha = .8 * (1 - q); dot(c, i % 3 ? '#e8dcff' : '#b8a0e0', X + Math.cos(a) * r, 470 + Math.sin(a) * r + q * q * 150, 15 - q * 7); } c.globalAlpha = 1; } }
      L.floor.draw(c, cam); L.pr.draw(c, cam); const X = q => q - cam.x * .72; c.save(); c.globalCompositeOperation = 'lighter';
      const vur = Math.pow(1 - (t % 21) / 21, 2); for (const q of [280, 1474]) glow(c, X(q), 430, 290, '#ff2040', .22 + vur * .26); for (let i = 0; i < 4; i++) for (const q of [96, 1290]) { c.fillStyle = `rgba(255,40,60,${.5 + vur * .5})`; c.fillRect(X(q) + 78 + i * 92, 306, 6, 6); } glow(c, X(863), 460, 170, '#ffa040', .2);
      for (const q of [330, 1390]) { const x = q - cam.x * .735; for (let i = 0; i < 9; i++) { const u = ((t * 1.7 + i * 9) % 60) / 60; c.globalAlpha = 1 - u; dot(c, u < .4 ? '#ffe08a' : '#ff5a2a', x + Math.sin(t * .13 + i * 2) * 15 * (1 - u) + u * 24, 398 - u * 78, 17 * (1 - u) + 2); } c.globalAlpha = 1; glow(c, x, 372, 200, '#ff7a2a', .36); } c.restore();
      S.crowd.draw(c, cam, t);
    },
    front(c, cam, S) {
      c.strokeStyle = 'rgba(200,190,255,.34)'; c.lineWidth = 2; c.beginPath(); for (const r of S.yag) { const y = (r[1] + S.t * 21 * r[2]) % (VH + 60) - 30, x = ((r[0] - S.t * 6 * r[2] - cam.x * .9) % (VW + 300) + VW + 300) % (VW + 300) - 100; c.moveTo(x, y); c.lineTo(x - 8 * r[2], y + 27 * r[2]); } c.stroke();
      const s = simsek(S.t); if (s > .7) { c.fillStyle = `rgba(230,210,255,${s * .12})`; c.fillRect(-60, -60, VW + 120, VH + 120); }
    },
  };
}
