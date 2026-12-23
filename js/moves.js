'use strict';
/* GANİLER — özel güçler, süperler, galibiyet hareketleri
   step(f, t, W): her karede çağrılır. f.use(poz, hız), f.strike({...}) o karedeki vuruş kutusu,
   W.fire(f, mermi, {...}). Kutular: x ileri, y yukarı (piksel). */

const mirror = (a, b) => (t, n) => Math.floor(t / n) % 2 ? a : b;
// Sezer: kopan kolu öteki elde tutma
const holdArm = (ang, hand = 'open') => (c, A) => { const J = A.J; c.save(); c.translate(J.fh[0], J.fh[1]); c.rotate(ang); c.translate(A.ch.body.armU * .72, 0); drawLooseArm(c, A, 1, hand, 2); c.restore(); };
const holdAxe = ang => (c, A) => { const J = A.J; c.save(); c.translate(J.nh[0], J.nh[1]); c.rotate(ang); drawAxe(c, { glow: A.axeGlow }); c.restore(); };
const strapGuitar = (c, A) => { const q = A.J.T(.2, .22); c.save(); c.translate(q[0], q[1]); c.rotate(-.42); drawGuitar(c); c.restore(); };

const MOVES = {
  /* ------------------------------------------------ METE */
  mete: {
    sp1: {
      name: 'DÖVME EJDERİ', desc: 'Kolundaki ejder canlanır, rakibe uçar.', dur: 50, proj: 1,
      step(f, t, W) {
        if (t === 1) { f.voice('ha'); Audio2.sfx('charge'); }
        if (t < 15) { f.use('palmsW', .35); f.glow = t / 14; }
        if (t === 15) { W.fire(f, 'ejder', { x: f.x + f.dir * 74, y: f.y - f.H * .66 }); f.glow = 0; f.noInk = true; f.voice('shout'); Audio2.sfx('dragon'); }
        if (t >= 15 && t < 38) f.use('palmsH', .6);
      },
    },
    sp2: {
      name: 'EJDER APARKATI', desc: 'Mürekkep saçan yükselen yumruk. Havadan geleni indirir.', dur: 200, aa: 1,
      step(f, t, W) {
        if (t < 5) { f.use('chpW', .5); f.inv = 2; f.glow = t / 5; }
        if (t === 5) { f.vy = 17.5; f.vx = 3.4 * f.dir; f.h = 1; f.voice('shout'); Audio2.sfx('whooshH'); FX.add({ k: 'slash', x: f.x + f.dir * 26, y: f.y - f.H * .55, dir: f.dir, from: 1.4, to: -1.7, r: 150, in: .7, col: '#46e2ff', life: 20 }); FX.ink(f.x + f.dir * 50, f.y - 60, 12, 7); }
        if (t >= 5 && f.h > 0) { f.use({ ...P.chpH, py: 48, nfx: -6, nfy: 14, nfa: 40, ffx: 8, ffy: 24, ffa: 24 }, .6); if (t < 9) f.inv = 2; if (t < 18) f.strike({ x0: -8, x1: 84, y0: f.H * .32, y1: f.H * 1.3, dmg: 128, kd: 1, vy: 12, vx: 4, id: 1 }); if (t % 3 === 0 && t < 22) FX.ink(f.x + f.dir * 40, f.y - f.H * 1.05, 2, 3); }
        if (t > 8 && f.h <= 0) { f.vx = 0; f.use('land', .4); if (!f.lt) f.lt = t; if (t - f.lt > 15) f.endMove(); }
      },
    },
    su: {
      name: 'EJDER UYANIŞI', desc: 'Bütün dövmeler tek bir dev ejder olur.', dur: 84,
      step(f, t, W) {
        if (t < 22) { f.use('palmsW', .3); f.glow = 1; f.inv = 2; if (t % 2) FX.ink(f.x, f.y - f.H * .6, 1, 5); }
        if (t === 22) { W.fire(f, 'ejderbig', { x: f.x + f.dir * 70, y: f.y - f.H * .6 }); f.noInk = true; f.glow = 0; f.voice('roar'); Audio2.sfx('dragonBig'); W.shake(12); }
        if (t >= 22 && t < 66) f.use('palmsH', .6);
      },
    },
  },
  /* ------------------------------------------------ OMAR */
  omar: {
    sp1: {
      name: 'MAKARA', desc: 'Dev iplik makarasını bowling topu gibi yuvarlar.', dur: 54, proj: 1,
      step(f, t, W) {
        if (t === 1) f.voice('ha');
        if (t < 19) { f.use({ py: 41, lean: -8, tw: -.9, nhx: -20, nhy: -4, fhx: 24, fhy: 6, nt: 'open', ex: 'laugh', nfx: -18, ffx: 16 }, .35); f.mid = (c, A) => { c.save(); c.translate(A.J.nh[0] - 5, A.J.nh[1] - 11); const s = Math.min(1, t / 9) / A.U; c.scale(s * A.dir, s); drawSpool(c, 44, t * .06, '#e23c5a'); c.restore(); }; }
        if (t === 19) { f.mid = null; W.fire(f, 'makara', { x: f.x + f.dir * 70 }); f.voice('laugh'); Audio2.sfx('roll'); FX.word(f.x + f.dir * 60, f.y - f.H - 24, 'MAKARA!', { size: 44 }); }
        if (t >= 19 && t < 42) f.use({ py: 37, lean: 34, bend: 8, tw: .9, nhx: 28, nhy: 30, fhx: 2, fhy: 18, nt: 'open', ex: 'laugh', nfx: -21, nfy: 2, nfa: 24, ffx: 18 }, .5);
      },
    },
    sp2: {
      name: 'KAHKAHA KRİZİ', desc: 'Tutarsa rakip gülme krizine girer, savunmasız kalır.', dur: 58,
      step(f, t, W) {
        if (t < 8) f.use({ lean: -10, head: -14, ex: 'laugh', nhx: 5, nhy: 21, nt: 'open', fhx: 24, fhy: 2, ft: 'point' }, .4);
        if (t === 7) f.voice('laughBig');
        if (t >= 8 && t < 44) {
          const k = Math.sin(t * .9) * 5; f.use({ lean: 4 + k, bend: 10, head: -8 + k, ex: 'laugh', nhx: 7, nhy: 21, nt: 'open', fhx: 36, fhy: 0, ft: 'point' }, .5);
          if (t % 6 === 2) FX.add({ k: 'sym', s: pick(['HA!', 'HA', 'HE!', 'HO!']), x: f.x + f.dir * 60, y: f.y - f.H * .86, vx: f.dir * rnd(5, 8), vy: rnd(-1.6, 1.4), dr: .97, life: 30, size: rnd(34, 58), col: pick(['#ffd447', '#ff7fa6', '#7be0ff']), font: FONT });
          if (t > 9) f.strike({ x0: 10, x1: 215, y0: 50, y1: f.H * 1.02, dmg: 34, st: 20, bs: 16, kb: 2, id: 1, laugh: 86, soft: 1 });
        }
      },
    },
    su: {
      name: 'MAKARANIN DİBİ', desc: 'Dev makaraya biner, önüne geleni ezer.', dur: 116,
      step(f, t, W) {
        if (t < 14) { f.use('squat', .4); f.inv = 2; }
        if (t === 14) { f.voice('laughBig'); Audio2.sfx('roll'); f.vy = 0; f.float = 1; f.ang = 0; }
        if (t >= 14 && t < 104) {
          f.h = Math.min(128, (t - 13) * 16); f.vx = 9 * f.dir; f.ang += .17; const s = Math.sin(t * .5);
          f.use({ py: 45, lean: 8 + s * 4, nhx: -14, nhy: -12 + s * 6, fhx: 26, fhy: -10 - s * 6, nt: 'open', ft: 'open', ex: 'laugh', nfx: -9 + s * 9, nfy: Math.max(0, s) * 10, ffx: 8 - s * 9, ffy: Math.max(0, -s) * 10 }, .6);
          f.under = (c, A) => { c.save(); c.translate(0, 64 / A.U); c.scale(A.dir / A.U, 1 / A.U); drawSpool(c, 66, f.ang * A.dir, '#ffb01e'); c.restore(); };
          const n = Math.floor((t - 16) / 9); if (t >= 16) f.strike({ x0: -70, x1: 92, y0: -10 - f.h, y1: 60, dmg: n >= 8 ? 70 : 40, st: 26, bs: 14, kb: 8.6, id: 20 + n, su: 1, kd: n >= 8 ? 1 : 0, mg: 0 });
          if (t % 4 === 0) FX.dust(f.x - f.dir * 50, FLOOR + 8, 2, -f.dir);
          if (f.wall && t > 24) f.spT = 103;
        }
        if (t === 104) { f.float = 0; f.under = null; f.vy = 9; f.vx = -2 * f.dir; FX.junk(f.x, f.y - 30, 12, ['#d8a05c', '#a8693a', '#ffb01e']); }
        if (t > 104 && f.h > 0) { f.use('jdown', .3); if (f.spT > 114) f.spT = 112; }
      },
    },
  },
  /* ------------------------------------------------ ANIL */
  anil: {
    sp1: {
      name: 'HAMSİ FIRTINASI', desc: 'Kasadan taze taze hamsi yağdırır.', dur: 54, proj: 1,
      step(f, t, W) {
        if (t === 1) f.voice('ha');
        if (t < 10) f.use({ py: 42, lean: -8, tw: -.9, nhx: -18, nhy: 16, fhx: 24, fhy: 4, nt: 'grab', ex: 'grit', nfx: -18, ffx: 17 }, .4);
        if (t >= 10 && t < 38) {
          const i = Math.floor((t - 10) / 5), s = (t - 10) % 5;
          f.use(i % 2 ? { py: 42, lean: 18, tw: -.6, px: 4, nhx: -4, nhy: 14, fhx: 42, fhy: -4 + i * 2, ft: 'open', ex: 'shout', nfx: -20, ffx: 18 } : { py: 42, lean: 18, tw: .95, px: 4, nhx: 40, nhy: -4 + i * 2, fhx: 4, fhy: 14, nt: 'open', ex: 'shout', nfx: -20, ffx: 18 }, .65);
          if (s === 2 && i < 5) { W.fire(f, 'hamsi', { x: f.x + f.dir * 86, y: f.y - f.H * .72, vy: [-1.6, .3, -2.6, 1, -.6][i], vx: 10.4 + i * .5 }); Audio2.sfx('fish'); if (i === 0) f.voice('shout'); }
        }
      },
    },
    sp2: {
      name: 'HORON TEPMESİ', desc: 'Kemençe girer, horon başlar, tekmeler iner.', dur: 70,
      step(f, t, W) {
        if (t === 1) { Audio2.sfx('kemence'); f.voice('ha'); }
        const sh = Math.sin(t * 2.4) * 2;
        if (t < 9) f.use({ py: 46, lean: 2, nhx: -13, nhy: -22, fhx: 21, fhy: -24, nt: 'open', ft: 'open', ex: 'grit' }, .45);
        if (t >= 9 && t < 59) {
          const i = Math.floor((t - 9) / 10), s = (t - 9) % 10; f.vx = f.dir * 4.4; f.h = Math.max(0, Math.sin(s / 10 * Math.PI) * 9); f.float = 1;
          f.use(i % 2 ? { py: 45, lean: -8 + sh, nhx: -13, nhy: -22 + sh, fhx: 21, fhy: -24 - sh, nt: 'open', ft: 'open', ex: 'shout', nfx: 43, nfy: 27, nfa: -42, ffx: 0, legFront: 1 } : { py: 45, lean: -6 + sh, nhx: -13, nhy: -22 - sh, fhx: 21, fhy: -24 + sh, nt: 'open', ft: 'open', ex: 'shout', nfx: -6, ffx: 41, ffy: 26, ffa: -50 }, .7);
          if (s >= 2 && s < 7) f.strike({ x0: 0, x1: 138, y0: 16, y1: 215, dmg: i === 4 ? 48 : 27, st: 20, bs: 13, kb: 6.5, id: 40 + i, kd: i === 4 ? 1 : 0 });
          if (s === 2) Audio2.sfx('whoosh');
        }
        if (t === 59) { f.float = 0; f.h = 0; f.vx = 0; }
      },
    },
    su: {
      name: 'KARADENİZ DALGASI', desc: 'Dalga, taka, hamsi: hepsi birden gelir.', dur: 92,
      step(f, t, W) {
        if (t < 12) { f.use({ py: 47, lean: -6, head: -12, nhx: 11, nhy: -4, fhx: 18, fhy: 0, nt: 'point', ex: 'grit' }, .4); f.inv = 2; if (t === 3) Audio2.sfx('whistle'); }
        if (t >= 12 && t < 70) f.use({ py: 48, lean: -4 + Math.sin(t * .8) * 3, nhx: -12, nhy: -30, fhx: 20, fhy: -31, nt: 'open', ft: 'open', ex: 'shout' }, .3);
        if (t === 14) { W.fire(f, 'dalga', { x: f.x - f.dir * 420 }); Audio2.sfx('wave'); f.voice('roar'); W.shake(14, 50); }
        if (t < 60) f.inv = 2;
      },
    },
  },
  /* ------------------------------------------------ BORA */
  bora: {
    sp1: {
      name: 'DEATH GROWL', desc: 'Ciğerden gelen brutal vokal, ses dalgası olup çarpar.', dur: 56, proj: 1,
      step(f, t, W) {
        if (t < 15) f.use({ py: 46, lean: -16, bend: -8, head: -18, nhx: 0, nhy: 18, fhx: 16, fhy: 14, nt: 'grab', ft: 'grab', ex: 'grit' }, .3);
        if (t === 15) { W.fire(f, 'growl', { x: f.x + f.dir * 74, y: f.y - f.H * .74 }); f.voice('growl'); W.shake(5, 20); }
        if (t >= 15 && t < 44) f.use({ py: 42, px: 4, lean: 26 + Math.sin(t * 2) * 2, bend: 18, head: 10, nhx: 16, nhy: 20, fhx: 27, fhy: 16, nt: 'grab', ft: 'grab', ex: 'shout', nfx: -18, ffx: 17 }, .55);
      },
    },
    sp2: {
      name: 'HEADBANG', desc: 'Yel değirmeni gibi saç savurarak üstüne yürür.', dur: 68,
      step(f, t, W) {
        if (t === 1) Audio2.sfx('chug');
        if (t < 8) f.use({ py: 42, lean: 14, head: -20, nhx: -4, nhy: 26, fhx: 16, fhy: 26, nt: 'horns', ft: 'horns', ex: 'grit' }, .4);
        if (t >= 8 && t < 56) {
          const s = (t - 8) % 9, i = Math.floor((t - 8) / 9), a = s / 9 * TAU; f.vx = f.dir * 3.9;
          f.use({ py: 40, lean: 30 + Math.sin(a) * 10, bend: 16, head: 22 + Math.sin(a) * 46, nhx: -2, nhy: 28, fhx: 18, fhy: 26, nt: 'horns', ft: 'horns', ex: 'shout', nfx: -18, ffx: 17 }, .8);
          if (s === 1) { FX.add({ k: 'slash', x: f.x + f.dir * 46, y: f.y - f.H * .72, dir: f.dir, from: -2.6, to: 2.4, r: 104, in: .5, col: f.pal.hair, life: 12, al: .7 }); FX.add({ k: 'slash', x: f.x + f.dir * 46, y: f.y - f.H * .72, dir: f.dir, from: -2.2, to: 2.2, r: 112, in: .9, col: '#fff', life: 10, al: .5 }); Audio2.sfx('whoosh'); }
          if (s >= 2 && s < 7) f.strike({ x0: 0, x1: 138, y0: f.H * .36, y1: f.H * 1.04, dmg: i >= 4 ? 42 : 25, st: 20, bs: 13, kb: 6, id: 60 + i, kd: i >= 4 ? 1 : 0 });
        }
        if (t === 56) f.vx = 0;
      },
    },
    su: {
      name: 'DİFERANSİYEL SOLO', desc: 'Gitarı çıkarır; türev, integral ve distorsiyon.', dur: 132,
      step(f, t, W) {
        f.mid = strapGuitar;
        const k = Math.sin(t * 1.3);
        f.use({ py: 44, lean: -6 + k * 2, bend: 2, head: t % 16 < 8 ? -10 : 14, nhx: 1 + k * 1.4, nhy: 24 + k * 2, fhx: 25, fhy: 12 + Math.sin(t * .4) * 3, nt: 'fist', ft: 'grab', ex: t > 14 ? 'shout' : 'grit', nfx: -18, ffx: 17 }, .4);
        if (t < 16) f.inv = 2;
        if (t === 12) { Audio2.sfx('solo'); f.voice('growl'); }
        if (t >= 14 && t < 104 && t % 9 === 5) { const i = Math.floor((t - 14) / 9); W.fire(f, 'riff', { x: f.x + f.dir * 96, y: f.y - f.H * (i % 2 ? .44 : .68) }); FX.add({ k: 'bolt', x: f.x + f.dir * 30, y: f.y - f.H * .5, x2: f.x + f.dir * rnd(180, 420), y2: f.y - rnd(20, 420), seed: irnd(0, 999), life: 12 }); }
        if (t === 106) { W.fire(f, 'riff', { x: f.x + f.dir * 96, y: f.y - f.H * .55, dmg: 84, kd: 1, w: 120, h: 150, kb: 12 }); W.shake(12); Audio2.sfx('powerchord'); }
      },
    },
  },
  /* ------------------------------------------------ İLKER ABİ */
  ilker: {
    sp1: {
      name: 'KASIRGA', desc: 'Çift ağızlı baltayla döner. Mermi işlemez.', dur: 80,
      step(f, t, W) {
        if (t === 1) f.voice('roar');
        if (t < 11) { f.use({ py: 41, lean: -6, tw: -.9, nhx: -14, nhy: -6, fhx: 20, fhy: 4, ex: 'grit' }, .35); f.mid = holdAxe(-.7); }
        if (t >= 11 && t < 62) {
          f.spin = (f.spin || 0) + .56; f.vx = 4.9 * f.dir; f.projInv = 2; f.mid = null;
          f.use({ py: 41, lean: 4, tw: .2, nhx: 30, nhy: 12, fhx: 24, fhy: 16, ex: 'shout', nfx: -14, ffx: 13 }, .5);
          const i = Math.floor((t - 11) / 12), s = (t - 11) % 12;
          if (s === 0) { Audio2.sfx('whooshH'); }
          if (s >= 2 && s < 8) f.strike({ x0: -118, x1: 128, y0: 50, y1: f.H * .82, dmg: i === 3 ? 58 : 37, st: 21, bs: 14, kb: 6, id: 80 + i, kd: i === 3 ? 1 : 0 });
          if (t % 5 === 0) FX.dust(f.x, FLOOR + 6, 2);
        }
        if (t === 62) { f.vx = 0; f.spin = 0; }
        if (t >= 62) { f.use({ py: 40, lean: 12, nhx: 14, nhy: 18, fhx: 24, fhy: 16 }, .3); f.mid = holdAxe(1.9); }
      },
    },
    sp2: {
      name: 'BUZDOLABI ŞARJI', desc: 'Buzdolabına dönüşüp dalar. Bir darbeyi yutar.', dur: 58,
      step(f, t, W) {
        if (t === 1) { f.voice('ha'); Audio2.sfx('fridge'); }
        if (t < 12) { f.use({ py: 38, lean: -8, nhx: 2, nhy: 20 }, .35); if (t === 8) { FX.ring(f.x, f.y - f.H * .5, { col: '#eaf4ff', r1: 160 }); FX.dust(f.x, f.y - 40, 10, 0, '#f2f8ff'); } if (t >= 8) f.body = drawFridge; f.armor = 1; }
        if (t >= 12 && t < 36) {
          f.body = drawFridge; f.armor = 1; if (!f.conn) f.vx = f.dir * 12.8; const s = Math.sin(t * 1.1) * 9;
          f.use({ py: 41, lean: 20, bend: 0, nfx: -6 - s, nfy: Math.max(0, s) * .8, ffx: 6 + s, ffy: Math.max(0, -s) * .8, ex: 'shout' }, .6);
          f.strike({ x0: 0, x1: 92, y0: 16, y1: f.H * .86, dmg: 126, st: 24, bs: 18, kb: 12, id: 1, kd: 1, vx: 11, vy: 9 });
          if (t % 3 === 0) { FX.dust(f.x - f.dir * 40, FLOOR + 4, 2, -f.dir, '#eef6ff'); if (!W.headless) ghostOf(f, '#bfe2ff'); }
          if (f.conn && f.spT < 34) f.spT = 34;
        }
        if (t === 36) { f.vx = 0; f.armor = 0; }
        if (t === 44) { f.body = null; FX.dust(f.x, f.y - 60, 8, 0, '#f2f8ff'); }
      },
    },
    su: {
      name: 'BARBAR ÖFKESİ', desc: 'Havaya sıçrar, baltayı yere indirir, zemin yarılır.', dur: 220,
      step(f, t, W) {
        f.axeGlow = 1;
        if (t < 18) { f.use({ py: 40, lean: -14, bend: -6, head: -18, nhx: 12, nhy: -28, fhx: 24, fhy: -14, ex: 'shout', nfx: -19, ffx: 18 }, .35); f.mid = holdAxe(-.3); f.inv = 2; if (t === 2) { f.voice('roar'); W.shake(8, 24); } }
        if (t === 18) { f.vy = 23.5; f.h = 1; f.vx = clamp((f.opp.x - f.x) / 47, -13, 13); Audio2.sfx('whooshH'); FX.dust(f.x, FLOOR, 12); }
        if (t > 18 && f.h > 0) { const up = f.vy > -4; f.inv = up ? 2 : 0; f.use(up ? { py: 50, lean: -18, nhx: 4, nhy: -30, fhx: 12, fhy: -28, ex: 'shout', nfx: -4, nfy: 26, nfa: 30, ffx: 12, ffy: 30, ffa: 14 } : { py: 49, lean: 26, nhx: 30, nhy: 2, fhx: 28, fhy: 4, ex: 'shout', nfx: -10, nfy: 18, nfa: 30, ffx: 8, ffy: 22, ffa: 14 }, .35); f.mid = holdAxe(up ? -.9 : 1.3); if (t % 3 === 0 && !W.headless) ghostOf(f, '#ff8a2e'); if (f.vy < -8) f.strike({ x0: -30, x1: 150, y0: -60, y1: f.H, dmg: 236, st: 30, bs: 22, kb: 12, id: 1, kd: 1, su: 1, vx: 9, vy: 14, mg: 0 }); }
        if (t > 20 && f.h <= 0 && !f.lt) { f.lt = t; f.vx = 0; W.shake(26, 34); Audio2.sfx('slam'); W.fire(f, 'yer', { x: f.x + f.dir * 90 }); W.fire(f, 'yer', { x: f.x - f.dir * 60, vx: -13 }); FX.ring(f.x + f.dir * 90, FLOOR, { r1: 330, sq: .22, w: 22, col: '#ffcf8a', life: 26 }); FX.junk(f.x + f.dir * 90, FLOOR, 16, ['#8b7f76', '#b8aca0', '#5e554e']); }
        if (f.lt) { const d = t - f.lt; f.use({ py: 30, lean: 40, bend: 10, tw: .5, nhx: 30, nhy: 27, fhx: 27, fhy: 25, ex: 'shout', nfx: -20, nfy: 2, nfa: 24, ffx: 19 }, .7); f.mid = holdAxe(1.95); if (d < 4) f.strike({ x0: -30, x1: 180, y0: 0, y1: f.H * .9, dmg: 236, st: 30, bs: 22, kb: 12, id: 1, kd: 1, su: 1, vx: 9, vy: 14, mg: 0 }); if (d > 36) f.endMove(); }
      },
    },
  },
  /* ------------------------------------------------ UĞUR */
  ugur: {
    sp1: {
      name: 'KARE DALGA', desc: 'Kafa kare olunca dalgası da kare olur.', dur: 48, proj: 1,
      step(f, t, W) {
        if (t < 14) f.use({ ...P.palmsW, ex: 'fight' }, .35);
        if (t === 14) { W.fire(f, 'kare', { x: f.x + f.dir * 100, y: f.y - f.H * .64 }); Audio2.sfx('square'); }
        if (t >= 14 && t < 36) f.use({ ...P.palmsH, ex: 'fight' }, .6);
      },
    },
    sp2: {
      name: 'KÜP KAFA', desc: 'Kafası beton olur, füze gibi dalar.', dur: 140,
      step(f, t, W) {
        if (t < 11) { f.use('squat', .4); if (t === 6) { f.cube = true; Audio2.sfx('stone'); FX.dust(f.x + f.dir * 10, f.y - f.H * .6, 8, 0, '#cfccc4'); } }
        if (t === 11) { f.vx = 14 * f.dir; f.vy = 6.4; f.h = 1; f.grav = .42; f.voice('ha'); Audio2.sfx('whooshH'); }
        if (t > 11 && f.h > 0 && !f.lt) {
          if (!f.conn) { f.use({ py: 46, rot: 74, lean: 0, bend: 0, head: 6, nhx: -10, nhy: 30, fhx: 2, fhy: 31, nfx: -5, nfy: 1, nfa: 60, ffx: 3, ffy: 2, ffa: 60, ex: 'flat' }, .5); f.strike({ x0: 0, x1: 172, y0: 90, y1: 236, dmg: 122, st: 23, bs: 17, kb: 11, id: 1, kd: 1, vx: 8, vy: 9 }); if (t % 3 === 0 && !W.headless) ghostOf(f, '#cfd6e6'); }
          else { if (!f.bnc) { f.bnc = 1; f.vx = -4.6 * f.dir; f.vy = 7.5; f.grav = .7; } f.use('jtuck', .3); }
        }
        if (t > 14 && f.h <= 0) { if (!f.lt) { f.lt = t; f.vx = 0; f.p.rot = 0; } f.use('land', .5); if (t - f.lt > 13) f.endMove(); }
      },
    },
    su: {
      name: 'SIRADAN YUMRUK', desc: 'Sadece bir yumruk. Gayet sıradan. Bir tane yeter.', dur: 78,
      step(f, t, W) {
        if (t < 26) { f.use({ py: 47, lean: -2, tw: -.8, nhx: -12, nhy: 8, fhx: 22, fhy: 6, ex: 'fight' }, .18); f.inv = 2; }
        if (t === 26) { Audio2.sfx('whooshH'); f.vx = 21 * f.dir; }
        if (t >= 26 && t < 52) { f.use({ ...P.hpH, ex: 'fight' }, .75); if (t === 34) f.vx = 0; if (t >= 28 && t < 36) f.strike({ x0: -10, x1: 158, y0: 40, y1: f.H * .98, dmg: 370, st: 34, bs: 30, kb: 15, id: 1, kd: 1, su: 1, vx: 20, vy: 12, mg: 0, one: 1, chipK: .3 }); }
      },
    },
  },
  /* ------------------------------------------------ SEZER */
  sezer: {
    sp1: {
      name: 'KOL FIRLATMA', desc: 'Kolunu çıkarıp fırlatır. Bumerang gibi geri gelir.', dur: 46, proj: 1,
      step(f, t, W) {
        if (f.armGone && t === 1) { f.endMove(); return; }
        if (t < 10) f.use({ lean: 2, tw: -.1, nhx: 4, nhy: 27, fhx: -9, fhy: 8, ft: 'grab', ex: 'grit' }, .45);
        if (t === 10) { f.noNear = true; Audio2.sfx('pop'); FX.word(f.x - f.dir * 20, f.y - f.H * .95, 'POP!', { size: 40, life: 22 }); f.voice('ha'); }
        if (t >= 10 && t < 21) { f.use({ py: 43, lean: -14, tw: .5, fhx: -14, fhy: -22, ft: 'grab', ex: 'grit', nfx: -19, ffx: 16 }, .4); f.over = holdArm(-2.2); }
        if (t === 21) { f.over = null; f.armGone = 1; W.fire(f, 'kol', { x: f.x + f.dir * 70, y: f.y - f.H * .7 }); Audio2.sfx('arm'); f.voice('shout'); }
        if (t >= 21 && t < 36) f.use({ py: 41, px: 4, lean: 24, tw: -.7, fhx: 42, fhy: 4, ft: 'open', ex: 'shout', nfx: -21, nfy: 1, nfa: 18, ffx: 18 }, .65);
      },
    },
    sp2: {
      name: 'KOL SOPASI', desc: 'Kolunu beyzbol sopası niyetine kullanır.', dur: 56,
      step(f, t, W) {
        if (f.armGone && t === 1) { f.endMove(); return; }
        if (t < 8) f.use({ lean: 2, tw: -.1, nhx: 4, nhy: 27, fhx: -9, fhy: 8, ft: 'grab', ex: 'grit' }, .5);
        if (t === 8) { f.noNear = true; Audio2.sfx('pop'); }
        if (t >= 8 && t < 18) { f.use({ py: 42, lean: -12, tw: .6, fhx: -12, fhy: -14, ft: 'grab', ex: 'grit', nfx: -19, ffx: 16 }, .45); f.over = holdArm(-2.5, 'fist'); }
        if (t === 18) { Audio2.sfx('whooshH'); f.voice('shout'); FX.add({ k: 'slash', x: f.x + f.dir * 10, y: f.y - f.H * .6, dir: f.dir, from: -2.2, to: .9, r: 205, in: .62, col: '#ffe9c0', life: 16 }); }
        if (t >= 18 && t < 40) { const q = Math.min(1, (t - 18) / 6); f.use({ py: 40, px: 5, lean: 22, tw: -.75, fhx: 33, fhy: 10, ft: 'grab', ex: 'shout', nfx: -21, nfy: 1, nfa: 18, ffx: 19 }, .6); f.over = holdArm(lerp(-1.9, .55, q), 'fist'); if (t < 26) f.strike({ x0: 0, x1: 208, y0: 40, y1: f.H * 1.02, dmg: 130, st: 24, bs: 18, kb: 11, id: 1, kd: 1, vx: 10, vy: 10, slap: 1 }); }
        if (t >= 40) f.over = holdArm(1.2, 'open');
        if (t === 54) { f.over = null; f.armBack(); }
      },
    },
    su: {
      name: 'TOKAT MANYAĞI', desc: 'İki kolu birden gider, rakibi tokat manyağı yapar.', dur: 230,
      step(f, t, W) {
        if (f.armGone && t === 1) { const k = W.proj.find(p => p.type === 'kol' && p.o === f); if (k) k.kill(true); f.armGone = 0; f.noNear = false; }
        if (t < 15) { f.use({ py: 46, lean: -4, nhx: -20, nhy: -6, fhx: 32, fhy: -6, nt: 'open', ft: 'open', ex: 'smile' }, .4); f.inv = 2; }
        if (t === 15) { f.noNear = f.noFar = true; f.armsGone = 1; W.fire(f, 'tokat', { x: f.x + f.dir * 70, y: f.y - f.H * .82 }); Audio2.sfx('pop'); Audio2.sfx('arm'); f.voice('shout'); FX.word(f.x, f.y - f.H - 10, 'POP POP!', { size: 44 }); }
        if (t > 15) { f.use({ py: 47, lean: -3 + Math.sin(t * .3) * 3, head: Math.sin(t * .3) * 6, ex: 'smile' }, .25); if (!f.armsGone && t > 40) f.endMove(); }
      },
    },
  },
};

/* ---------- galibiyet / giriş hareketleri ---------- */
const WIN = {
  mete(f, t) { const a = Math.floor(t / 26) % 2; f.use(a ? { py: 48, lean: -5, nhx: -17, nhy: -15, fhx: 25, fhy: -14, ex: 'smile' } : { py: 47, lean: 4, tw: .2, nhx: 9, nhy: 14, fhx: 22, fhy: 14, ex: 'smile' }, .2); f.glow = .5 + .5 * Math.sin(t * .12); },
  omar(f, t) { const s = Math.sin(t * .7) * 4; f.use(Math.floor(t / 70) % 2 ? { ...P.belly, lean: 18 + s, head: 4 + s } : { py: 47, lean: -8 + s * .6, head: -12 + s, ex: 'laugh', nhx: 6, nhy: 22, nt: 'open', fhx: 34, fhy: -2, ft: 'point' }, .3); if (t % 70 === 8) f.voice('laughBig'); },
  anil(f, t) { const i = Math.floor(t / 9) % 2, s = Math.sin(t * 2.2) * 1.6; f.use({ py: 46 - i * 1.6, lean: s, nhx: -14, nhy: -25 + s, fhx: 22, fhy: -26 - s, nt: 'open', ft: 'open', ex: 'smile', ...(i ? { nfx: -10, ffx: 14, ffy: 12, ffa: 10 } : { nfx: -2, nfy: 12, nfa: 20, ffx: 8 }) }, .5); if (t === 4) Audio2.sfx('kemence'); },
  bora(f, t) { const b = Math.sin(t * .42); f.use({ py: 47, lean: 6 + b * 7, bend: 10, head: 8 + b * 26, nhx: -6, nhy: -30, nt: 'horns', fhx: 17, fhy: 22, ex: t % 80 < 40 ? 'shout' : 'smile' }, .5); if (t === 6) f.voice('growl'); },
  ilker(f, t) { f.use({ py: 46, lean: -8, head: t % 90 < 36 ? -16 : 0, nhx: 6, nhy: -31, fhx: 22, fhy: 22, ex: t % 90 < 36 ? 'shout' : 'fight', nfx: -18, ffx: 17 }, .25); f.mid = holdAxe(.1); if (t === 4) f.voice('roar'); },
  ugur(f, t) { f.use(t < 46 ? { py: 48.5, lean: 0, bend: 0, nhx: -5, nhy: 30, fhx: 12, fhy: 29, nfx: -8, ffx: 8, ex: 'fight' } : { py: 48.5, lean: -2, bend: 0, nhx: -17, nhy: 11, fhx: 26, fhy: 11, nt: 'open', ft: 'open', nfx: -8, ffx: 8, ex: 'fight', head: 5 }, .22); },
  sezer(f, t) { if (t === 1) f.armBack(true); if (t === 14) { f.noNear = true; Audio2.sfx('pop'); } f.use({ py: 47, lean: -2, nhx: 4, nhy: 26, fhx: 10, fhy: -24, ft: 'grab', ex: 'smile', nfx: -9, ffx: 9 }, .25); if (t >= 14) f.over = holdArm(-1.35 + Math.sin(t * .22) * .42); },
};
