'use strict';
/* GANİLER — ilk 7 karakterin görünüşü, ölçüleri, lafları (Bigo ve Remi: chars_ek.js) */

const flood = (c, col) => { c.fillStyle = col; c.fillRect(-120, -190, 240, 240); };
const BODY = (o) => Object.assign({
  torso: 29.5, legU: 23.5, legL: 22, foot: 4.2, armU: 16.6, armL: 15, sh: 12.6, chest: 11.4, waist: 9, hip: 9, belly: 0,
  delt: 5.4, rArm: 4.5, rElb: 3.4, rFore: 3.9, rWri: 2.6, rThi: 7.2, rKnee: 4.9, rCalf: 5, rAnk: 3, neck: 4.2, fist: 1.02, head: 1, def: 0,
}, o);

// kumaş kırışıkları
function folds(c, T, t, k = 1) {
  c.strokeStyle = t.s; c.lineWidth = .8; c.globalAlpha = .75 * k; c.lineCap = 'round';
  tLine(c, T, [[-.95, .2], [-.55, .14], [-.2, .2]]);
  tLine(c, T, [[-.98, .06], [-.5, -.01], [.05, .05]]);
  tLine(c, T, [[.98, .12], [.62, .05], [.3, .1]]);
  tLine(c, T, [[-.86, .74], [-.62, .62], [-.5, .46]]);
  tLine(c, T, [[.86, .76], [.7, .64], [.62, .5]]);
  c.globalAlpha = 1;
}
function crew(c, A, T, col, v = .885) {      // bisiklet yaka
  const u = chestU(A.p) * .9, pts = [[-.7, 1.0], [-.56, .985], [u - .32, v + .02], [u, v], [u + .24, v + .03], [.5, .99], [.6, 1.0]];
  c.lineCap = 'round';
  c.strokeStyle = OUT; c.lineWidth = 2.7; tLine(c, T, pts);
  c.strokeStyle = col; c.lineWidth = 1.35; tLine(c, T, pts);
}
function chestText(c, s, size, font, fill, stroke, sw = 0, y = 0) {
  c.save(); c.scale(.1, .1); c.font = `${font.replace('$', size * 10 + 'px')}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw * 10; c.strokeText(s, 0, y * 10); }
  c.fillStyle = fill; c.fillText(s, 0, y * 10); c.restore();
}
function flower(c, x, y, r, col, mid) {
  c.fillStyle = col; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + x; oval(c, x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .56, r * .42, a); c.fill(); }
  dot(c, mid, x, y, r * .3);
}

const CHARS = [
  /* ---------------------------------------------------------------- METE */
  {
    id: 'mete', name: 'METE', full: 'METE', nick: 'DÖVMELİ', cm: 185, kg: 88, build: 'KASLI',
    about: 'Kolundaki ejder dövmesi yaşıyor. Kızdırma, çıkar.',
    body: BODY({ sh: 13.4, chest: 12.4, waist: 8.5, hip: 8.9, delt: 6.1, rArm: 5.1, rElb: 3.7, rFore: 4.4, rWri: 2.8, rThi: 7.4, rCalf: 5.3, neck: 4.7, fist: 1.1, def: 1 }),
    outfit: { legW: 1.06, cuff: 1.62, shoe: 'boot', belt: 1, hem: -.05 },
    pals: [
      { skin: '#dba27a', hair: '#2e1c14', shirt: '#23252f', trim: '#8a1f2a', pants: '#34507c', belt: '#4a2d1a', shoe: ['#2a2422', '#6f675f'], ink: '#1a2a48' },
      { skin: '#dba27a', hair: '#2e1c14', shirt: '#eceae4', trim: '#2a2a33', pants: '#4b4d57', belt: '#22222a', shoe: ['#6a4526', '#c9b48a'], ink: '#1a2a48' },
    ],
    chains: [{ id: 'b', at: [-28, 2], n: 3, seg: 17, dx: -6, stiff: .09 }],
    idle: { nhx: 8, nhy: 13, fhx: 27, fhy: 5 },
    ink(c, part, L, near, pal, A) {
      const g = A.glow || 0, col = g ? mix(pal.ink, '#46e2ff', g) : pal.ink;
      c.fillStyle = c.strokeStyle = col; c.globalAlpha = .86; c.lineCap = 'butt';
      const S = d => c.fill(new Path2D(d));
      if (part === 'ua' && near) {
        S('M1.5,-7 C5,-5 7.4,-1 6.4,4 C5,1 3,-1.6 .4,-3 Z'); S('M5.4,-7 C9.4,-4.6 11.4,0 9.6,5.4 C8.6,1.8 7.4,-1.4 4.6,-4 Z'); S('M9,-7 C12.6,-4 13.6,.4 12,5 C11.2,2 10.4,-1.4 8,-4 Z');
        S('M.6,1 C3,2 4.6,4 4.6,7 L2.4,7 C2.4,5 1.8,3.4 0,2.4 Z');
        c.fillRect(L * .82, -7, 1.1, 14); c.fillRect(L * .9, -7, .7, 14);
      } else if (part === 'ua') {
        c.lineWidth = 1; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(3 + i * 2.6, -6); c.lineTo(5.6 + i * 2.6, 0); c.lineTo(3 + i * 2.6, 6); c.stroke(); }
      } else if (part === 'fa' && near) {
        c.lineWidth = 2.1; c.beginPath(); c.moveTo(0, -1); c.bezierCurveTo(3, -4, 5, 3, 8, 0); c.bezierCurveTo(9.4, -1.6, 10.4, -1, 11.4, .4); c.stroke();
        for (let i = 0; i < 4; i++) S(`M${1.6 + i * 2.2},${i % 2 ? .4 : -2.4} l1.2,-2.4 l.8,2.4 Z`);
        c.fillRect(L * .8, -5, .8, 10);
      } else if (part === 'fa') {
        c.fillRect(L * .16, -6, 1.8, 12); c.fillRect(L * .34, -6, .8, 12); c.fillRect(L * .44, -6, .8, 12); c.fillRect(L * .6, -6, 2.2, 12);
      } else if (part === 'nk') { S('M1,-3 C3,-2 4,0 3.4,2.4 C2.6,.8 1.6,0 .4,-.4 Z'); S('M3.4,-4 C5,-2.6 5.6,-.6 5,1.6 C4.4,0 3.8,-1.2 2.8,-2 Z'); }
      c.globalAlpha = 1;
    },
    wrist(c, B, pal, far) { const L = B.armL, r = B.rWri; c.fillStyle = OUT; c.fillRect(L * .84, -r - .9, 3.4, r * 2 + 1.8); c.fillStyle = tone(pal.trim, far).b; c.fillRect(L * .84 + .5, -r - .2, 2.3, r * 2 + .4); },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, tone(p.skin).b); torsoPath(c, T, -.3); skinTorso(c, A);
      if (!A.noInk) {                                                      // göğüs dövmesi
        c.fillStyle = A.glow ? mix(p.ink, '#46e2ff', A.glow) : p.ink; c.globalAlpha = .85;
        tPoly(c, T, [[-.9, .95], [-.6, .86], [-.42, .9], [-.62, .93]], 1); c.fill(); tPoly(c, T, [[-.9, .86], [-.56, .78], [-.34, .84], [-.6, .84]], 1); c.fill(); tPoly(c, T, [[-.95, .78], [-.66, .7], [-.5, .76], [-.7, .76]], 1); c.fill(); c.globalAlpha = 1;
      }
      const tank = [[-1.3, -.4], [-1.3, .6], [-1, .66], [-.76, .8], [-.7, 1.1], [-.4, 1.1], [u - .36, .84], [u, .74], [u + .3, .84], [.42, 1.1], [.66, 1.1], [.72, .82], [.98, .68], [1.3, .62], [1.3, -.4]];
      tPoly(c, T, tank); c.fillStyle = t.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.7; c.stroke(); c.strokeStyle = p.trim; c.lineWidth = .7; c.stroke();
      c.strokeStyle = t.h; c.globalAlpha = .5; c.lineWidth = .7; tLine(c, T, [[u - .55, .6], [u - .28, .54], [u, .6]]); tLine(c, T, [[u + .04, .6], [u + .3, .55], [u + .55, .62]]); tLine(c, T, [[u, .5], [u, .3], [u - .02, .1]]); c.globalAlpha = 1;
      folds(c, T, t);
    },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .5; line(c, 0, 1.6, L, 1); c.globalAlpha = .28; c.fillStyle = t.h; if (part === 'th') { oval(c, L * .55, -2, 6, 2.6); c.fill(); } c.globalAlpha = 1; },
    quotes: ['Dövmelerim bile senden sert vuruyor.', 'Bu yenilgiyi koluna yazdır da unutma.', 'Daha ısınmadım bile. Sıradaki gelsin.'],
    ending: ['Mete kupayı kazandı ve hemen dövmeciye koştu.', 'Usta "Yer kalmadı abi" dedi. Mete "Kupanın üstüne yap" dedi.', 'Ejder o günden beri kupada yaşıyor.'],
  },
  /* ---------------------------------------------------------------- OMAR */
  {
    id: 'omar', name: 'OMAR', full: 'OMAR', nick: 'MAKARACI', cm: 187, kg: 92, build: 'İRİ YARI',
    about: 'Şakası ağırdır. Makarası daha da ağır.',
    body: BODY({ sh: 14.8, chest: 13.8, waist: 12.4, hip: 11.2, belly: 1.4, delt: 6.5, rArm: 5.4, rElb: 4.1, rFore: 4.8, rWri: 3.2, rThi: 8.4, rKnee: 5.5, rCalf: 5.9, rAnk: 3.4, neck: 5.2, fist: 1.2, head: 1.05, def: .25 }),
    outfit: { sleeve: .64, slvW: 1.5, shortLen: .84, sock: .34, shoe: 'sneaker', hem: -.2 },
    pals: [
      { skin: '#c28755', hair: '#1f1512', shirt: '#12a5a0', fl: ['#ff5f8d', '#ffd447'], leaf: '#0a6d62', tee: '#f4f0e6', pants: '#d9bf86', sock: '#f3f1ec', shoe: ['#f0f0f2', '#e0402f'] },
      { skin: '#c28755', hair: '#1f1512', shirt: '#5a2d91', fl: ['#ff9d2e', '#7be0ff'], leaf: '#34185c', tee: '#22212b', pants: '#5d6672', sock: '#24242c', shoe: ['#2a2a33', '#f2c230'] },
    ],
    chains: [{ id: 'b', at: [-31, 4], n: 4, seg: 15, dx: -9.5, stiff: .1 }],
    idle: { lean: 2, bend: 2, nhx: 6, nhy: 18, fhx: 27, fhy: 11, nfx: -18, ffx: 16 },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b);
      const put = (x, v, r, k) => { const q = T(x, v); if (k === 2) { c.fillStyle = p.leaf; oval(c, q[0], q[1], r * 1.3, r * .5, x * 4); c.fill(); } else flower(c, q[0], q[1], r, p.fl[k], '#fff4c8'); };
      for (const f of [[-.8, .3, 3, 2], [-.6, .72, 3, 2], [-.36, .12, 3, 2], [.74, .4, 3, 2], [.7, .86, 2.6, 2], [-.72, .5, 3.3, 0], [-.42, .84, 3, 1], [-.5, .3, 2.8, 1], [-.86, .06, 3, 0], [-.3, -.06, 3, 0], [.84, .6, 3, 1], [.72, .16, 3.2, 0], [.92, -.06, 2.8, 1], [-.92, .86, 2.6, 0]]) put(f[0] + (u - .3) * .4, f[1], f[2], f[3]);
      const tee = [[u - .24, -.4], [u - .2, .1], [u - .22, .5], [u - .38, .86], [u - .5, 1.12], [u + .36, 1.12], [u + .34, .84], [u + .24, .5], [u + .2, .1], [u + .24, -.4]];
      tPoly(c, T, tee); c.fillStyle = p.tee; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.5; c.stroke();
      c.strokeStyle = tone(p.tee).s; c.lineWidth = .8; tLine(c, T, [[u - .12, .56], [u + .02, .5], [u + .16, .58]]); tLine(c, T, [[u - .14, .2], [u + .02, .14], [u + .14, .22]]);
      // yaka
      c.fillStyle = t.h; c.strokeStyle = OUT; c.lineWidth = 1.2;
      tPoly(c, T, [[u - .5, 1.06], [u - .82, .98], [u - .66, .74], [u - .32, .86]]); c.fill(); c.stroke();
      tPoly(c, T, [[u + .34, 1.06], [u + .6, 1], [u + .54, .76], [u + .28, .86]]); c.fill(); c.stroke();
    },
    collar(c, A, T) {                                                        // altın zincir
      const u = chestU(A.p) * .9, pts = [[-.6, 1.03], [u - .26, .82], [u, .72], [u + .24, .82], [.5, 1.03]];
      c.strokeStyle = OUT; c.lineWidth = 2.2; tLine(c, T, pts); c.strokeStyle = '#f0c13c'; c.lineWidth = 1.1; tLine(c, T, pts);
      const q = T(u, .7); dot(c, OUT, q[0], q[1], 2.1); dot(c, '#ffe08a', q[0], q[1], 1.4);
    },
    sleeveArt(c, L, t, pal, far) { flower(c, L * .4, -1.6, 2.6, tone(pal.fl[0], far).b, '#fff4c8'); flower(c, L * .82, 2.4, 2.4, tone(pal.fl[1], far).b, '#fff4c8'); c.fillStyle = tone(pal.leaf, far).b; oval(c, L * .78, -4.2, 2.8, 1.1, .6); c.fill(); oval(c, L * .16, 3, 2.6, 1, -.5); c.fill(); },
    legArt(c, part, L, t) { c.strokeStyle = t.s; c.lineWidth = .8; c.strokeRect(L * .42, -2.4, 6.4, 6.4); line(c, L * .42, -.4, L * .42 + 6.4, -.4); },
    quotes: ['Şaka maka fena dövdüm ha!', 'Makarayı sardık, seni de araya sardık.', 'Gülme, sıra sana da gelir. Geldi bile!'],
    ending: ['Omar kupayı aldı, beş dakika ciddi durmaya çalıştı.', 'Kırk saniye sürdü.', 'Kupa şu an evde saksı olarak kullanılıyor.'],
  },
  /* ---------------------------------------------------------------- ANIL */
  {
    id: 'anil', name: 'ANIL', full: 'ANIL', nick: 'FIRTINA', cm: 178, kg: 78, build: 'GÖBEKLİ AMA KUVVETLİ',
    about: 'Trabzonlu. Hamsisi taze, yumruğu daha taze.',
    body: BODY({ sh: 13.6, chest: 12.6, waist: 11.2, hip: 10.2, belly: 3.2, delt: 6, rArm: 5.2, rElb: 3.9, rFore: 4.6, rWri: 3, rThi: 8.3, rKnee: 5.4, rCalf: 6, rAnk: 3.2, neck: 4.9, fist: 1.14, head: 1.09, def: .4 }),
    outfit: { sleeve: .66, slvW: 1.42, shortLen: .72, sock: .8, shoe: 'krampon', hem: -.16 },
    pals: [
      { skin: '#efb692', hair: '#ea6a1c', shirt: '#7d1535', s2: '#3c9fdb', trim: '#ffffff', pants: '#7d1535', p2: '#3c9fdb', sock: '#7d1535', sock2: '#3c9fdb', shoe: ['#f4f4f6', '#1d1d24'], num: '#ffffff' },
      { skin: '#efb692', hair: '#ea6a1c', shirt: '#f1f1f4', s2: '#dfe6ee', trim: '#7d1535', pants: '#3c9fdb', p2: '#7d1535', sock: '#f1f1f4', sock2: '#7d1535', shoe: ['#1d1d24', '#f2c230'], num: '#7d1535' },
      // hikâyenin ilk yarısı: saçı dökülmüş (kel). En sonda kalsın, hikaye.js son palet diye buluyor
      { kel: 1, skin: '#efb692', hair: '#ea6a1c', shirt: '#7d1535', s2: '#3c9fdb', trim: '#ffffff', pants: '#7d1535', p2: '#3c9fdb', sock: '#7d1535', sock2: '#3c9fdb', shoe: ['#f4f4f6', '#1d1d24'], num: '#ffffff' },
    ],
    chains: [],
    idle: { lean: 9, bend: 6, nhx: 8, nhy: 17, fhx: 27, fhy: 4, py: 44.4 },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p); flood(c, tone(p.shirt).b);
      c.fillStyle = tone(p.s2).b;
      for (let i = -3; i < 4; i++) { const s = u + i * .52 - .13, f = x => clamp(x, -1.4, 1.4); tPoly(c, T, [[f(s), -.4], [f(s), 0], [f(s), .3], [f(s), .6], [f(s * .95), .9], [f(s * .9), 1.15], [f(s * .9 + .25), 1.15], [f(s * .95 + .26), .9], [f(s + .26), .6], [f(s + .26), .3], [f(s + .26), 0], [f(s + .26), -.4]]); c.fill(); }
      folds(c, T, { s: 'rgba(30,6,30,.8)' }, .7);
      onChest(c, A, u, .5, k => chestText(k, '61', 11, '900 $ Kanit, Impact, sans-serif', p.num, OUT, 1.6));
      const b = T(clamp(u + .42, -.9, .9), .8); c.save(); c.translate(b[0], b[1]); dot(c, OUT, 0, 0, 2.5); dot(c, '#fff', 0, 0, 1.9); c.beginPath(); c.arc(0, 0, 1.4, .3, .3 + Math.PI); c.fillStyle = '#7d1535'; c.fill(); c.beginPath(); c.arc(0, 0, 1.4, .3 + Math.PI, .3 + TAU); c.fillStyle = '#3c9fdb'; c.fill(); c.restore();
    },
    collar(c, A, T) { crew(c, A, T, A.pal.trim, .87); },
    sleeveArt(c, L, t, pal, far) { c.fillStyle = tone(pal.s2, far).b; c.fillRect(-9, -2.2, L + 12, 3.4); c.fillRect(-9, 4, L + 12, 6); c.fillStyle = tone(pal.trim, far).b; c.fillRect(L + 1.6, -9, 1.6, 20); c.fillStyle = 'rgba(24,8,44,.25)'; c.fillRect(-9, 2.6, L + 16, 10); },
    legArt(c, part, L, t, pal, far, A) { c.fillStyle = tone(pal.p2, far).b; c.fillRect(-4, 2.6, L + 12, 2.2); if (!far) { c.save(); c.translate(L * .58, -2); c.rotate(-Math.PI / 2); c.scale(A.dir, 1); chestText(c, '61', 4.6, '900 $ Kanit, Impact, sans-serif', pal.trim === '#ffffff' ? '#ffffff' : pal.trim); c.restore(); } },
    quotes: ['Uy! Hamsi kadar canın varmış da!', 'Biz Trabzon\'da buna ısınma deriz, haçan!', 'Ula sen bi çay iç, kendine gel!'],
    ending: ['Anıl kupayı alıp ilk otobüsle Trabzon\'a gitti.', 'Kupaya mısır unu koyup içinde hamsi kızarttı.', 'Bütün mahalle doydu. Kupa hâlâ balık kokuyor.'],
  },
  /* ---------------------------------------------------------------- BORA */
  {
    id: 'bora', normals: { s_lp: { h: 'lpHb', dmg: 46, kb: 5.8 }, s_hp: { dmg: 100 } }, name: 'BORA', full: 'BORA', nick: 'MÜHENDİS', cm: 192, kg: 74, build: 'TEL GİBİ',
    about: 'Gündüz statik hesap, gece death metal.',
    body: BODY({ torso: 29, legU: 24.4, legL: 23, armU: 17.4, armL: 16, sh: 10.4, chest: 8.8, waist: 6.7, hip: 7, delt: 4, rArm: 3.1, rElb: 2.6, rFore: 2.9, rWri: 2, rThi: 5.2, rKnee: 3.7, rCalf: 3.8, rAnk: 2.4, neck: 3.2, fist: .96, head: .95, def: 0 }),
    outfit: { sleeve: .62, slvW: 1.75, legW: 1.46, wide: 7.6, shoe: 'sneaker', hem: -.2 },
    pals: [
      { skin: '#ecc3a4', hair: '#73431f', shirt: '#1b1b22', art: '#e2cf9a', pants: '#7d9bc0', shoe: ['#22222a', '#f2f2f2'], cord: '#c43a3a' },
      { skin: '#ecc3a4', hair: '#73431f', shirt: '#5c1420', art: '#f0e6d0', pants: '#33343f', shoe: ['#8a2a2a', '#f2f2f2'], cord: '#3a76c4' },
      // hikâye finali: metal öfkesi. metal bayrağını fighter.js (ses, etki), heads.js (yüz boyası) ve HikayeDovus (ekran bozulması) okur
      { skin: '#f0dcd0', hair: '#4a1a14', shirt: '#0c0b10', art: '#ff2a3a', pants: '#1c1a22', shoe: ['#101014', '#ff2a3a'], cord: '#ff2a3a', metal: 1 },
    ],
    chains: [{ id: 'b', at: [-26, 0], n: 5, seg: 20, dx: -1.6 }, { id: 'f', at: [40, 8], n: 4, seg: 17, dx: -.4 }, { id: 'n', at: [-20, 16], n: 4, seg: 19, dx: .4 }],
    idle: { py: 46.4, lean: 8, bend: 12, nhx: 2, nhy: 23, fhx: 25, fhy: 6, nfx: -15, ffx: 14 },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b);
      onChest(c, A, u, .6, k => {                                         // süslü O amblemi + yazı
        k.strokeStyle = p.art; k.fillStyle = p.art; k.lineCap = 'round';
        k.lineWidth = 1.25; oval(k, 0, -3.6, 4.1, 4.5); k.stroke(); k.lineWidth = .5; oval(k, 0, -3.6, 2.7, 3.1); k.stroke();
        for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .39, x = Math.cos(a), y = Math.sin(a); k.beginPath(); k.moveTo(x * 4.3, -3.6 + y * 4.7); k.quadraticCurveTo(x * 5.8 - y * 1.2, -3.6 + y * 6.2 + x * 1.2, x * 6.3, -3.6 + y * 6.6); k.stroke(); }
        k.lineWidth = .6; k.beginPath(); k.moveTo(-1.4, -5); k.bezierCurveTo(1.6, -6.4, 1.8, -3, 0, -3.4); k.bezierCurveTo(-1.8, -4, -1.6, -.6, 1.4, -2); k.stroke();
        chestText(k, 'OPETH', 4.6, '$ "Old English Text MT", "UnifrakturCook", Georgia, serif', p.art, null, 0, 6.2);
      });
      folds(c, T, t);
    },
    collar(c, A, T) {                                                        // yaka kartı ipi
      crew(c, A, T, tone(A.pal.shirt).h, .9);
      const u = chestU(A.p), s = Math.sin(A.t * .09) * .04;
      c.strokeStyle = OUT; c.lineWidth = 1.5; tLine(c, T, [[-.6, 1], [u - .2, .6], [u - .34 + s, .24]]); tLine(c, T, [[.46, 1], [u + .1, .6], [u - .3 + s, .24]]);
      c.strokeStyle = A.pal.cord; c.lineWidth = .8; tLine(c, T, [[-.6, 1], [u - .2, .6], [u - .34 + s, .24]]); tLine(c, T, [[.46, 1], [u + .1, .6], [u - .3 + s, .24]]);
      const q = T(u - .32 + s, .2); c.save(); c.translate(q[0], q[1]); c.rotate(s * 2 + .06); c.scale(A.dir, 1);
      c.fillStyle = OUT; rr(c, -3, -.8, 6, 8, 1); c.fill(); c.fillStyle = '#f7f7fa'; rr(c, -2.3, -.2, 4.6, 6.8, .6); c.fill();
      c.fillStyle = '#3a76c4'; c.fillRect(-2.3, 0, 4.6, 1.3); c.fillStyle = '#ecc3a4'; c.fillRect(-1.1, 1.9, 2.2, 2.2); c.fillStyle = '#73431f'; c.fillRect(-1.3, 1.7, 2.6, .8); c.fillStyle = '#9aa0ae'; c.fillRect(-1.6, 4.7, 3.2, .5); c.fillRect(-1.6, 5.6, 2.2, .5); c.restore();
    },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .5; c.lineWidth = .5; line(c, 0, 1, L, .8); if (part === 'th') { c.globalAlpha = .9; c.strokeStyle = t.s; line(c, L * .78, -3, L * .8, 2); line(c, L * .84, -3, L * .86, 1.6); } c.globalAlpha = 1; },
    quotes: ['Dayanım hesabını yanlış yapmışsın. Güvenlik katsayın sıfırdı.', 'Bu dövüş tek bir Opeth şarkısından kısa sürdü.', 'Gözlüğüm çizilmedi bile. Toleranslar dahilinde.'],
    ending: ['Bora ödül parasıyla tüplü amfi aldı.', 'Apartman yönetimi titreşim raporu istedi. Raporu Bora yazdı.', 'Sonuç: "Bina sağlam, komşular dayanıksız."'],
  },
  /* ---------------------------------------------------------------- İLKER */
  {
    id: 'ilker', name: 'İLKER ABİ', full: 'İLKER ABİ', nick: 'BARBAR', cm: 180, kg: 118, build: 'BUZDOLABI',
    about: 'Azeroth\'tan emekli barbar. Yanında balta taşır.',
    body: BODY({ sh: 17, chest: 16, waist: 14.4, hip: 12.6, belly: .8, delt: 7.9, rArm: 6.6, rElb: 4.9, rFore: 5.8, rWri: 3.8, rThi: 9.4, rKnee: 6.1, rCalf: 6.7, rAnk: 3.9, neck: 6.4, fist: 1.34, head: 1.08, def: .85 }),
    outfit: { sleeve: .44, slvW: 1.26, legW: 1.05, cuff: 1.5, shoe: 'boot', hem: -.1, shoeS: 1.12, belt: 1 },
    pals: [
      { skin: '#d69c73', hair: '#43230f', shirt: '#1d2b55', art: '#f7bd3a', pants: '#443226', belt: '#6b4020', shoe: ['#33231a', '#8c7a62'], band: '#6b3b1a' },
      { skin: '#d69c73', hair: '#1c1613', shirt: '#7a1418', art: '#ffe0a0', pants: '#2b2a30', belt: '#8b8f9c', shoe: ['#24222a', '#6c6c78'], band: '#2a2a33' },
      // hikâye finali: gözleri kızarmış İlker Abi (kizil bayrağını heads.js okur). Seçim ekranında çıkmaz.
      { skin: '#d69c73', hair: '#43230f', shirt: '#1d2b55', art: '#f7bd3a', pants: '#443226', belt: '#6b4020', shoe: ['#33231a', '#8c7a62'], band: '#6b3b1a', kizil: 1 },
    ],
    chains: [{ id: 'b', at: [-28, -4], n: 5, seg: 19, dx: -4 }, { id: 'd', at: [17, 46], n: 4, seg: 16.5, dx: -.4, stiff: .14 }, { id: 'n', at: [-17, 12], n: 4, seg: 16, dx: 0 }],
    idle: { py: 43.6, lean: 8, bend: 9, nhx: 2, nhy: 25, fhx: 30, fhy: 13, nfx: -19, ffx: 18, nt: 'fist', ft: 'grab' },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b);
      onChest(c, A, u, .5, k => {
        k.strokeStyle = p.art; k.lineWidth = 1.5; circ(k, 0, -4, 7); k.stroke(); k.lineWidth = .5; circ(k, 0, -4, 5.4); k.stroke();
        const g = k.createLinearGradient(0, -12, 0, 12); g.addColorStop(0, '#fff0b8'); g.addColorStop(.5, p.art); g.addColorStop(1, '#a8620f');
        chestText(k, 'W', 12, '900 $ "Palatino Linotype", Palatino, Georgia, serif', g, OUT, 1.6, -4);
        chestText(k, 'WARCRAFT', 4.5, '900 $ "Palatino Linotype", Palatino, Georgia, serif', p.art, OUT, 1.1, 6.4);
        chestText(k, 'WORLD OF', 2.2, '700 $ "Palatino Linotype", Palatino, Georgia, serif', '#ffe9b0', OUT, .6, 3.1);
      });
      folds(c, T, t);
    },
    collar(c, A, T) {
      crew(c, A, T, tone(A.pal.shirt).h, .9);
    },
    sleeveArt(c, L, t) { c.fillStyle = OUT; for (let i = -4; i < 5; i++) fillPoly(c, OUT, [L + 7.2, i * 2.4 - 1.3, L + 3.6, i * 2.4, L + 7.2, i * 2.4 + 1.3]); },
    wrist(c, B, pal, far) {
      const L = B.armL, r = B.rFore; c.fillStyle = OUT; poly(c, [L * .28, -r - 1.1, L * .92, -B.rWri - 1.4, L * .92, B.rWri + 1.4, L * .28, r + 1.1]); c.fill();
      fillPoly(c, tone(pal.belt, far).b, [L * .33, -r - .3, L * .87, -B.rWri - .6, L * .87, B.rWri + .6, L * .33, r + .3]);
      fillPoly(c, tone(pal.belt, far).s, [L * .33, 1, L * .87, .8, L * .87, B.rWri + .6, L * .33, r + .3]);
      for (const x of [.44, .6, .76]) for (const y of [-2.6, .6]) { dot(c, OUT, L * x, y, 1.2); dot(c, '#e2e4ec', L * x, y, .75); }
    },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .4; c.lineWidth = .6; line(c, 0, 2, L, 1.4); c.globalAlpha = 1; },
    quotes: ['Buzdolabını devirmek kolay mı sandın koçum?', 'Git biraz level kas da öyle gel.', 'Abine saygı kardeşim. Hadi bir çay koy.'],
    ending: ['İlker Abi kupayı aldı, içine baktı: "Loot bu mu?"', 'Kupayı açık artırmaya koydu, yerine epic balta aldı.', 'O balta şimdi mangalda odun kesiyor.'],
  },
  /* ---------------------------------------------------------------- UĞUR */
  {
    id: 'ugur', name: 'UĞUR', full: 'UĞUR', nick: 'KARE KAFA', cm: 178, kg: 84, build: 'BİRAZ YAPILI',
    about: 'Sıradan bir adam. Yumruğu da sıradan. Dikkat et.',
    body: BODY({ sh: 13.2, chest: 12.2, waist: 10, hip: 9.7, belly: .4, delt: 5.7, rArm: 4.8, rFore: 4.2, rWri: 2.9, rThi: 7.5, rCalf: 5.3, rKnee: 5.1, neck: 5, fist: 1.08, head: 1.06, def: .35 }),
    outfit: { sleeve: .64, slvW: 1.42, legW: 1.1, cuff: 1.7, shoe: 'sneaker', hem: -.17 },
    pals: [
      { skin: '#dfa883', hair: '#3b2a1f', shirt: '#b7bcc6', pants: '#41639a', shoe: ['#eeeef0', '#b9bcc4'] },
      { skin: '#dfa883', hair: '#3b2a1f', shirt: '#c9b48c', pants: '#4d4f58', shoe: ['#3a3a42', '#d8d8dc'] },
    ],
    chains: [],
    idle: { lean: 3, bend: 1, nhx: 9, nhy: 14, fhx: 25, fhy: 7 },
    torsoArt(c, A, T) { const t = tone(A.pal.shirt); flood(c, t.b); folds(c, T, t, 1); },
    collar(c, A, T) { crew(c, A, T, tone(A.pal.shirt).h, .9); },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .45; c.lineWidth = .5; line(c, 0, 1.6, L, 1.2); c.globalAlpha = 1; },
    quotes: ['Yendim işte. Ne diyeyim.', 'Köşeli düşünür, düz vururum.', 'Özelliğim yok dediler. Özelliğim buymuş.'],
    ending: ['Uğur kupayı aldı. "İyi" dedi.', 'Eve gitti, kupayı rafa koydu. Raf düzdü, kupa düz durdu.', 'Uğur mutluydu. Yüzünden belli olmuyordu ama mutluydu.'],
  },
  /* ---------------------------------------------------------------- SEZER */
  {
    id: 'sezer', name: 'SEZER', full: 'SEZER', nick: 'KOLSUZ KAHRAMAN', cm: 181, kg: 79, build: 'HAFİF GÖBEKLİ',
    about: 'Elini veren kolunu kaptırır. O kolunu fırlatır.',
    body: BODY({ sh: 12.2, chest: 11.4, waist: 10.4, hip: 9.8, belly: 3.3, delt: 5.1, rArm: 4.3, rElb: 3.4, rFore: 3.8, rWri: 2.7, rThi: 7.8, rKnee: 5.1, rCalf: 5.3, neck: 4.3, fist: 1.08, head: 1.05, def: 0 }),
    outfit: { sleeve: .6, slvW: 1.5, legW: 1.12, cuff: 1.35, shoe: 'terlik', hem: -.15 },
    pals: [
      { skin: '#e6b08b', hair: '#1d161c', shirt: '#1e1e25', trim: '#c4c8d4', pants: '#17171d', stripe: '#8b8f9e', shoe: ['#1b1b22', '#c4c8d4', '#2e2e38'] },
      { skin: '#e6b08b', hair: '#1d161c', shirt: '#34353f', trim: '#e0303c', pants: '#17171d', stripe: '#e0303c', shoe: ['#1b1b22', '#e0303c', '#2e2e38'] },
      // hikâye: babasından kalan deri ceket, sağlam ve yırtık. Seçim ekranında çıkmaz (yalnızca ilk iki palet seçilir)
      { skin: '#e6b08b', hair: '#1d161c', shirt: '#1e1e25', trim: '#c4c8d4', pants: '#17171d', stripe: '#8b8f9e', shoe: ['#1b1b22', '#c4c8d4', '#2e2e38'], deri: '#7a4526' },
      { skin: '#e6b08b', hair: '#1d161c', shirt: '#1e1e25', trim: '#c4c8d4', pants: '#17171d', stripe: '#8b8f9e', shoe: ['#1b1b22', '#c4c8d4', '#2e2e38'], deri: '#7a4526', yirtik: 1 },
    ],
    chains: [{ id: 'b', at: [-26, 0], n: 5, seg: 17.5, dx: -3.6 }, { id: 'f', at: [43, 4], n: 3, seg: 16, dx: -.5 }, { id: 'n', at: [-20, 14], n: 4, seg: 17, dx: -1.4 }],
    idle: { lean: 1, bend: 3, nhx: 2, nhy: 24, fhx: 25, fhy: 13, nt: 'fist', ft: 'grab' },
    torsoArt(c, A, T) {
      const p = A.pal, u = chestU(A.p), t = tone(p.shirt); flood(c, t.b);
      onChest(c, A, u, .56, k => {                                        // el baskısı
        k.fillStyle = '#fbf7e6'; k.strokeStyle = 'rgba(20,10,20,.55)'; k.lineWidth = .5;
        k.save(); k.translate(0, -2.6); k.rotate(-.12);
        for (const [x, y, h] of [[-3, -3.4, 5], [-1, -4.6, 6], [1, -4.4, 6], [3, -3, 4.8]]) { rr(k, x - .9, y - 2, 1.8, h, .9); k.fill(); }
        rr(k, -4, -1.6, 8, 6, 2); k.fill(); k.save(); k.translate(4, 1.4); k.rotate(.75); rr(k, -.9, -3.6, 1.9, 4.8, .9); k.fill(); k.restore(); k.restore();
        chestText(k, 'ÇAK!', 5, '900 italic $ Kanit, Impact, sans-serif', p.trim, OUT, 1.1, 5.6);
      });
      folds(c, T, t);
      c.strokeStyle = p.trim; c.lineWidth = 2; tLine(c, T, [[-1.1, -.13], [0, -.17], [1.1, -.13]]);
      if (p.deri) {                                                         // önü açık deri ceket
        const d = tone(p.deri);
        for (const s of [-1, 1]) {
          const y = p.yirtik && s < 0; tPoly(c, T, y ? [[-1.4, .1], [-1.4, 1.1], [u - .62, 1.1], [u - .7, .82], [u - .5, .7], [u - .8, .56], [u - .66, .4], [u - 1, .3], [u - .86, .14]] : [[s * 1.4, -.4], [s * 1.4, 1.1], [u + s * .5, 1.1], [u + s * .42, .5], [u + s * .5, -.4]]);
          c.fillStyle = d.b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.4; c.stroke(); if (y) continue;
          tPoly(c, T, [[u + s * .46, 1.08], [u + s * .8, .92], [u + s * .74, .66], [u + s * .43, .56]]); c.fillStyle = d.h; c.fill(); c.lineWidth = .8; c.stroke(); c.strokeStyle = '#d8dce4'; c.lineWidth = .7; tLine(c, T, [[u + s * .46, .5], [u + s * .53, -.3]]);
        }
        if (p.yirtik) { c.strokeStyle = tone(p.shirt).h; c.lineWidth = .8; tLine(c, T, [[u + .7, .5], [u + .86, .34], [u + .74, .2]]); }
      }
    },
    wrist(c, B, pal, far, near) { if (pal.deri && !(pal.yirtik && near)) KUMAS.onKol(c, this, { shirt: pal.deri, trim: tone(pal.deri).s }, far, B, []); },
    collar(c, A, T) { crew(c, A, T, A.pal.trim, .88); },
    sleeveArt(c, L, t, pal, far) { c.fillStyle = tone(pal.trim, far).b; c.fillRect(L + 2.4, -9, 1.7, 20); },
    legArt(c, part, L, t, pal, far) { c.fillStyle = tone(pal.stripe, far).b; c.fillRect(-9, 1.2, L + 20, .9); c.fillRect(-9, 3, L + 20, .9); },
    quotes: ['Elini veren kolunu kaptırır. Ben fırlatıyorum.', 'Bir elin nesi var? Fırlatınca sesi var!', 'Koluma kuvvet! Dur, kolum nerede?'],
    ending: ['Sezer kupayı tek eliyle kaldırdı.', 'Öteki eli o sırada karşıdan fotoğraf çekiyordu.', 'Fotoğraf çok güzel çıktı.'],
  },
];
const CH = Object.fromEntries(CHARS.map(c => [c.id, c]));
