'use strict';
/* GANİLER — 10. dövüşçü: DENİZ. Bütün parçaları bu dosyada (chars_ek.js gibi).
   KURAL: Deniz kimseye el kaldırmaz. Yalnızca konuşarak hasar verir; yumruk, tekme, fırlatma tuşlarının hepsi laftır.
     ch.laf: 1        fighter.js: isabet sesi ve yazısı değişir, fırlatma yerine lafaTut() çalışır
     normals[x].laf   sesin menzili (piksel); vuruş kutusu uzuvdan değil bundan hesaplanır
     ch.laflar        balonlarda çıkan sözler
   Süperi rakibi "kanser eder": Match.kanserTick canı yavaş yavaş ama çok indirir.
   Hikâyede oynanmaz; ara sahnelere girip konuyla ilgisiz şeyler anlatır. */
{
  const K = (o, w) => ({ ...o, w: { ...P.stand, py: 47, lean: -3, nhx: 8, nhy: 14, fhx: 16, fhy: 4, nt: 'open', ft: 'open', ex: 'smile', ...w } });
  // konuşma duruşları: eller anlatır ama kimseye uzanmaz
  const el1 = { ...P.stand, lean: 5, head: 3, nhx: 9, nhy: 12, fhx: 18, fhy: -6, nt: 'open', ft: 'open', ex: 'laugh' }, el2 = { ...P.stand, lean: 6, head: 8, nhx: 13, nhy: 4, fhx: 19, fhy: 6, nt: 'open', ft: 'open', ex: 'shout' };
  const el3 = { ...P.stand, lean: -2, head: -6, nhx: 6, nhy: 18, fhx: 14, fhy: -18, nt: 'open', ft: 'point', ex: 'laugh' }, el4 = { ...P.stand, lean: 8, head: 10, nhx: 2, nhy: -14, fhx: 17, fhy: -14, nt: 'open', ft: 'open', ex: 'shout' };
  const com = { ...P.crouch, nhx: 9, nhy: 6, fhx: 18, fhy: -4, nt: 'open', ft: 'open', ex: 'laugh' }, comW = { ...P.crouch, nhx: 8, nhy: 12, fhx: 16, fhy: 8, nt: 'open', ft: 'open', ex: 'smile' }, hav = { ...P.jtuck, nhx: 8, nhy: -12, fhx: 18, fhy: -14, nt: 'open', ft: 'open', ex: 'shout' };
  const kc = { w: comW, h: com }, kj = { w: P.jtuck, h: hav };
  CHARS.push({
    id: 'deniz', name: 'DENİZ', full: 'DENİZ', nick: 'BİR DE ŞEY VAR', cm: 168, kg: 58, build: 'NEFES ALMADAN KONUŞUR', about: 'Kimseye el kaldırmaz. Gerek de kalmaz, konuşur.', laf: 1,
    laflar: ['yani şöyle', 'bir de şey var', 'dinliyor musun?', 'neyse konu o değil', 'ay dur bir dakika', 'kedim diyorum', 'bak bu çok önemli', 'kısaca anlatıyorum', 'sonra ne oldu bil', 'rüyamda gördüm', 'kaynanası demiş ki', 'başa sarıyorum', 'burcun ne senin?'],
    normals: {
      s_lp: K({ laf: 105, h: el1 }), s_lk: K({ laf: 113, h: el3, kick: 0 }), s_hp: K({ laf: 130, h: el2 }), s_hk: K({ laf: 153, h: el4, kick: 0 }),
      c_lp: { laf: 100, ...kc }, c_lk: { laf: 112, ...kc, kick: 0 }, c_hp: { laf: 116, ...kc }, c_hk: { laf: 144, ...kc, kick: 0 },
      j_lp: { laf: 85, ...kj }, j_lk: { laf: 92, ...kj, kick: 0 }, j_hp: { laf: 100, ...kj }, j_hk: { laf: 110, ...kj, kick: 0 },
    },
    body: BODY({ torso: 28.4, sh: 9.8, chest: 9.4, waist: 7, hip: 9, delt: 3.7, rArm: 3, rElb: 2.4, rFore: 2.7, rWri: 1.9, rThi: 6.6, rKnee: 4.2, rCalf: 4.3, rAnk: 2.4, neck: 3, fist: .84, head: 1.02 }),
    outfit: { sleeve: .5, slvW: 1.5, legW: 1.2, cuff: 1.5, shoe: 'sneaker', hem: -.16 },
    pals: [
      { skin: '#f3c9ae', hair: '#33201c', shirt: '#c8202e', trim: '#8a1420', pants: '#3f5f94', ink: '#4a3a44', shoe: ['#f4f4f6', '#c8202e'] },
      { skin: '#f3c9ae', hair: '#33201c', shirt: '#2a7a62', trim: '#174a3c', pants: '#24222c', ink: '#4a3a44', shoe: ['#f4f4f6', '#2a7a62'] },
    ],
    chains: [{ id: 'b', at: [-24, 0], n: 6, seg: 21, dx: -1.6 }, { id: 'n', at: [-18, 14], n: 5, seg: 21, dx: -.4 }, { id: 'f', at: [38, 6], n: 5, seg: 19, dx: .2 }],
    idle: { ...P.stand, py: 47, lean: 1, nhx: 6, nhy: 17, fhx: 20, fhy: 5, nt: 'open', ft: 'open', ex: 'smirk' },
    ink(c, part, L, near, pal) { if (part !== 'ua' || !near) return; c.strokeStyle = pal.ink; c.lineWidth = .62; c.lineCap = 'round'; c.beginPath(); c.moveTo(L * .6, -1.4); c.quadraticCurveTo(L * .72, 1.6, L * .84, -.8); c.quadraticCurveTo(L * .9, -2, L * .94, .2); c.stroke(); line(c, L * .7, .2, L * .68, 1.8); line(c, L * .8, .2, L * .82, 1.7); },   // ince çizgi dövme
    torsoArt(c, A, T) { const p = A.pal, t = tone(p.shirt); flood(c, t.b); folds(c, T, t, .8); c.strokeStyle = t.s; c.lineWidth = 1.6; tLine(c, T, [[-1.1, -.12], [0, -.16], [1.1, -.12]]); },
    collar(c, A, T) { const u = chestU(A.p) * .9; tPoly(c, T, [[u - .5, 1.1], [u - .3, .92], [u, .8], [u + .26, .92], [u + .4, 1.1]]); c.fillStyle = tone(A.pal.skin).b; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.5; tLine(c, T, [[u - .5, 1.06], [u - .3, .92], [u, .8], [u + .26, .92], [u + .4, 1.06]]); c.strokeStyle = tone(A.pal.shirt).h; c.lineWidth = .7; c.stroke(); },
    legArt(c, part, L, t) { c.strokeStyle = t.h; c.globalAlpha = .5; c.lineWidth = .6; line(c, 0, 1, L, .8); c.globalAlpha = 1; },
    quotes: ['Ay ben daha asıl olayı anlatmadım ki!', 'Kalkma kalkma, yatarken de dinleyebilirsin.', 'Neyse çok uzattım. Bir de şey var…'],
    ending: ['Deniz kupayı aldı. Teşekkür konuşması üç saat on dakika sürdü.', 'Salonda kalan son kişi görevliydi. Anahtarı ona bıraktı.', 'Kupanın nerede olduğunu biliyor ama anlatması biraz uzun.'],
  });
  const o = CHARS[CHARS.length - 1]; CH[o.id] = o;

  HEADS.deniz = {
    back(c, A) { const n = ch0(A, 'b', [[-24, 0], [-26, 21], [-27, 42], [-28, 63], [-29, 84], [-29, 105], [-29, 124]]); hairTube(c, [[-8, -22], ...n], [20, 25, 26, 26, 25, 22, 17, 5], tone(A.pal.hair), { dark: 1, wave: 2 }); },
    draw(c, A) {
      const t = tone(A.pal.skin), h = tone(A.pal.hair), face = this.f || (this.f = facePath({ jx: -15, cx: 19, cw: 7.4, cy: 47, mx: 31, kx: 34.4, bx: 32.6, fx: 30, sx: -34 }));
      const f = ch0(A, 'f', [[38, 6], [40, 25], [40, 44], [39, 63], [38, 82], [37, 100]]); hairTube(c, f, [6, 8, 8.6, 8, 6, 2], h, { wave: 1.6, str: [-.3, .4] });
      drawFaceBase(c, face, t, [-18, 3, .84]);
      c.fillStyle = 'rgba(235,80,90,.34)'; oval(c, 2, 14, 7.4, 4.6); c.fill(); oval(c, 30, 13, 3.6, 4); c.fill();                                                  // al yanak
      drawFace(c, A, { iris: '#4f8a4a', brow: '#4a2f28', bth: 3.5, nose: .74, lid: 1.04, by: -2.6, lip: 1.15, map: { fight: 'smirk' }, eN: [6.4, -3, 17, 14], eF: [27, -3, 11.6, 13] });
      c.strokeStyle = '#1c0f16'; c.lineWidth = 2.2; if (A.blink >= 0) { line(c, -2.4, -4, -6.4, -7.4); line(c, -1, -7, -4.2, -11); }
      hairFill(c, new Path2D('M20,-49 C8,-44 -4,-32 -8,-14 C-10,-2 -10,10 -10,22 L-33,26 C-46,8 -50,-18 -44,-38 C-36,-58 -12,-68 12,-65 C32,-64 44,-50 45,-28 C46,-14 46,0 45,14 L36,12 C38,-8 37,-26 31,-37 C28,-43 24,-47 20,-49 Z'), h, [['M20,-58 C-2,-54 -21,-36 -24,-6 L-24,24', 0, 2.6], ['M18,-61 C-12,-60 -36,-40 -37,-4', 1, 2.6], ['M22,-56 C35,-49 41,-34 41,-6', 0, 2.2], ['M20,-49 L20,-64', 1, 2]]);
      const n = ch0(A, 'n', [[-18, 14], [-18, 35], [-18, 56], [-19, 77], [-20, 98], [-20, 118]]); hairTube(c, [[-20, -6], ...n], [12, 14, 14, 13, 11, 8, 2.4], h, { wave: 2, ph: 1 });
      c.strokeStyle = h.b; c.lineWidth = 1.8; c.beginPath(); c.moveTo(19, -48); c.bezierCurveTo(6, -34, -3, -14, -5, 20); c.stroke(); c.beginPath(); c.moveTo(22, -48); c.quadraticCurveTo(33, -30, 33, 4); c.stroke();   // yüze düşen teller
    },
  };

  Object.assign(STATS, { deniz: { wf: 4.5, wb: 4, jx: 6.6, def: .97, bob: [.13, .7], bars: [7, 6] } });
  Object.assign(AIP, { deniz: { near: ['sp2', 90, 220], sup: [100, 520], keep: 1 } });

  const balon = (c, w, h, d, col = '#fff') => { c.lineJoin = 'round'; c.fillStyle = col; c.strokeStyle = OUT; c.lineWidth = 6; const kuy = () => poly(c, [-d * w * .3, h * .3, -d * w * .56, h * .9, -d * w * .08, h * .46]); kuy(); c.stroke(); rr(c, -w / 2, -h / 2, w, h, h * .4); c.stroke(); c.fill(); kuy(); c.fill(); };
  Object.assign(PROJ, {
    seskaydi: {                                       // yeşil balonda uzun ses kaydı
      def: { dmg: 88, vx: 7.4, w: 112, h: 52, kb: 7, st: 22 }, tick(p) { p.x += p.vx * p.dir; p.y = p.y0 + Math.sin(p.t * .12) * 8; }, end(p) { FX.ring(p.x, p.y, { col: '#b8f0a0', r1: 80, w: 9 }); },
      draw(c, p) { c.translate(p.x, p.y); balon(c, 118, 50, p.dir, '#c8f5b0'); fillPoly(c, '#2a7a3a', [-46, -11, -46, 11, -30, 0]); c.fillStyle = '#2a7a3a'; for (let i = 0; i < 12; i++) { const h = 6 + Math.abs(Math.sin(i * 1.7 + p.t * .2)) * 20; c.fillRect(-22 + i * 5, -h / 2, 3, h); } txt(c, '14:52', 46, 15, 12, { fill: '#2a4a2a' }); },
    },
    kanser: {                                         // süper: iç içe konuşma dalgaları. İsabet az vurur, asıl zararı arkadan gelir
      def: { dmg: 60, vx: 7, w: 180, h: 250, kb: 5, st: 30, life: 150, su: 1, mg: 0, chipK: .3 }, init(p) { p.y = p.y0 = FLOOR - 160; },
      hit(p, v, blok) { v.kanser = { t: blok ? 240 : 600, v: (blok ? .3 : .44) * p.o.S.atk * p.o.ritimK / v.S.def * (p.W.dmgMul ? p.W.dmgMul[p.o.side] : 1) }; if (!p.W.headless) { FX.word(v.x, v.y - v.H - 40, 'KANSER ETTİ!', { size: 58, life: 60, fill: ['#eaffc0', '#8ad03a'] }); p.W.note(p.o.side, 'KANSER ETTİ!'); } Audio2.sfx('dizzy'); },
      draw(c, p) { c.translate(p.x, p.y); c.scale(p.dir, 1); c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const r = 40 + i * 24 + (p.t * 2) % 24; for (const [w, col] of [[15, OUT], [9, ['#c8f08a', '#ffe08a', '#ffb0c0'][i % 3]]]) { c.strokeStyle = col; c.lineWidth = w; c.globalAlpha = 1 - i * .13; c.beginPath(); c.arc(-90, 0, r + 40, -.85, .85); c.stroke(); } } c.globalAlpha = 1; c.scale(p.dir, 1); for (let i = 0; i < 6; i++) { const a = p.t * .06 + i * TAU / 6; txt(c, ['bla', 'yani', 'bir de', 'işte', 'şey', 'neyse'][i], Math.cos(a) * 62, Math.sin(a) * 96, 28, { fill: '#fff', st: '#4a1a2a', sw: 7, it: 1 }); } },
    },
  });
  MOVES.deniz = {
    sp1: { name: 'SES KAYDI', desc: 'On beş dakikalık kayıt atar. İki kere hızla bile bitmez.', dur: 50, proj: 1, step(f, t, W) {
      if (t < 15) { f.use({ ...P.stand, nhx: 8, nhy: 16, fhx: 15, fhy: -10, ft: 'grab', head: 6, ex: 'konus' }, .4); if (t === 3) f.voice('laf'); } if (t === 15) { W.fire(f, 'seskaydi', { x: f.x + f.dir * 84, y: f.y - f.H * .7 }); Audio2.sfx('pop'); } if (t >= 15 && t < 36) f.use(el2, .5); } },
    sp2: { name: 'BİR DE ŞEY VAR', desc: 'Tam bitti sanırsın, üç konu daha açar.', dur: 58, step(f, t, W) {
      const i = Math.floor((t - 9) / 11); if (t < 9) f.use(el3, .4); if (t >= 9 && t < 42) { const s = (t - 9) % 11; f.use(i % 2 ? el4 : el2, .5); if (s === 0) { f.voice('laf'); if (!W.headless) FX.laf(f.x + f.dir * (90 + i * 20), f.y - f.H * (.98 - i * .13), ['bir de şey var', 'ha bir de', 'son bir şey'][i], f.dir, 30); }
        if (s > 0 && s < 6) f.strike({ x0: 0, x1: 196, y0: 20, y1: f.H * 1.05, dmg: i === 2 ? 58 : 30, st: 24, bs: 14, kb: i === 2 ? 11 : 1.5, id: 1 + i, ...(i === 2 ? { kd: 1, vx: 6, vy: 7 } : {}) }); } } },
    su: { name: 'KANSER ETTİ', desc: 'Konuşa konuşa içten çökertir. Can yavaş yavaş, uzun uzun erir.', dur: 84, step(f, t, W) {
      if (t < 26) { f.use(t % 12 < 6 ? el1 : el3, .5); f.inv = 2; if (t % 8 === 2) f.voice('laf'); } if (t === 26) { W.fire(f, 'kanser', { x: f.x + f.dir * 110 }); f.voice('shout'); Audio2.sfx('air'); W.shake(6, 24); } if (t >= 26) { f.use(t % 14 < 7 ? el4 : el2, .5); if (t % 9 === 0 && t < 70) f.voice('laf'); } } },
  };
  WIN.deniz = (f, t) => { const i = Math.floor(t / 16) % 3; f.use([el1, el3, el2][i], .25); if (t % 48 === 6 && t < 200) { f.voice('laf'); if (f.W.phase !== 'menu') FX.laf(f.x + f.dir * 90, f.y - f.H * 1.02, pick(CH.deniz.laflar), f.dir, 28); } };
}
