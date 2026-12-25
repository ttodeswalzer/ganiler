'use strict';
/* GANİLER — GİRESUN: yalnızca hikâyenin sonunda, Remi'nin balkonu. MAPS'e eklenmez, dövüşte seçilmez. */
{
  const OL = '#1c2438', AMB = ['#c85a3a', .1];
  STAGES.giresun = {
    name: 'GİRESUN', sub: 'Bir balkon', music: 'death', col: '#c86a4a', amb: AMB,
    build() {
      return {
        sky: lay(.04, -PAD, 460, c => { c.fillStyle = vgrad(c, -PAD, 420, '#3a4a8a', '#c8708a', '#ffc87a'); c.fillRect(-PAD, -PAD, 1500, 520); glow(c, 860, 350, 260, '#ffe0a0', .8); dot(c, '#fff0c8', 860, 350, 42); }, 1),
        far: lay(.16, 160, 580, (c, W) => {
          c.fillStyle = vgrad(c, 380, 580, '#e89a7a', '#5a6a9a', '#2c3c6c'); c.fillRect(-60, 380, W + 120, 200); const R = seeded(4); for (let i = 0; i < 120; i++) { const y = 386 + R() * 90; c.fillStyle = 'rgba(255,230,180,.4)'; c.fillRect(R() * W, y, 12 + R() * 30, 2); }
          c.fillStyle = '#3a5a52'; c.beginPath(); c.moveTo(980, 392); c.quadraticCurveTo(1010, 366, 1050, 370); c.quadraticCurveTo(1090, 368, 1110, 392); c.fill();                                                                        // ada
          c.fillStyle = '#4a7a4a'; c.beginPath(); c.moveTo(-60, 300); c.quadraticCurveTo(160, 190, 340, 290); c.quadraticCurveTo(480, 360, 620, 400); c.lineTo(620, 580); c.lineTo(-60, 580); c.fill(); bx(c, 130, 206, 90, 34, '#8a7a6a', OL, 3); for (let i = 0; i < 5; i++) bx(c, 130 + i * 19, 196, 12, 12, '#8a7a6a', OL, 2.4);   // tepe ve kale
          for (let i = 0; i < 60; i++) { const x = R() * 520 - 40, y = 300 + Math.abs(x - 180) * .3 + R() * 150; bx(c, x, y, 20, 16, mix('#f0e0c8', '#c8b0a0', R()), OL, 1.4); fillPoly(c, '#b85a3a', [x - 3, y, x + 23, y, x + 10, y - 9]); }
        }, 1),
        st: lay(.72, -PAD, 580, (c, W) => {
          for (const x of [40, 1500]) { const R = seeded(x); for (let i = 0; i < 46; i++) { const a = R() * TAU, r = R() * 130; dot(c, OL, x + Math.cos(a) * r, 320 + Math.sin(a) * r * .8, 30); } for (let i = 0; i < 46; i++) { const a = R() * TAU, r = R() * 130; dot(c, mix('#5a9a4a', '#3a7040', R()), x + Math.cos(a) * r, 320 + Math.sin(a) * r * .8, 25); } for (let i = 0; i < 16; i++) { const a = R() * TAU, r = R() * 120; dot(c, OL, x + Math.cos(a) * r, 320 + Math.sin(a) * r * .8, 8); dot(c, '#c8904a', x + Math.cos(a) * r, 320 + Math.sin(a) * r * .8, 5.6); } }   // fındık dalları
          bx(c, -PAD, 540, W + 2 * PAD, 20, '#c8b8a0', OL, 4); for (let x = -40; x < W + 40; x += 34) bx(c, x, 440, 7, 102, '#2c3c5a', OL, 2.4); bx(c, -PAD, 428, W + 2 * PAD, 14, '#2c3c5a', OL, 3.4, 5);                                              // korkuluk
          for (const [x, q] of [[420, '#e0485a'], [760, '#f0b03a'], [1180, '#e0485a']]) { bx(c, x, 506, 60, 36, '#b86a44', OL, 3, 3); for (let i = 0; i < 9; i++) { const X = x + 6 + (i % 5) * 12, Y = 500 - Math.floor(i / 5) * 12; dot(c, OL, X, Y, 9); dot(c, i % 3 ? q : '#4a8a4a', X, Y, 7); } }
        }),
        floor: flr(.72, (c, G) => { const rows = G.rows(.1), w = 90; for (let i = 0; i < rows.length - 1; i++) for (let g = Math.floor(G.L / w) * w, k = 0; g < G.R; g += w, k++) { fillPoly(c, (i + k) % 2 ? '#d8c0a8' : '#b88a78', [G.X(g, rows[i]), rows[i], G.X(g + w, rows[i]), rows[i], G.X(g + w, rows[i + 1]), rows[i + 1], G.X(g, rows[i + 1]), rows[i + 1]]); c.strokeStyle = 'rgba(60,30,50,.4)'; c.lineWidth = 1.4; c.stroke(); } }), npc: [],
      };
    },
    init() {}, tick(S) { if (S.t % 420 === 200) Audio2.sfx('gull'); },
    back(c, cam, S) { const L = S.L; for (const k of ['sky', 'far', 'st', 'floor']) L[k].draw(c, cam); },
  };
}
