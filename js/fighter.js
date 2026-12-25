'use strict';
/* GANİLER — dövüşçü durum makinesi */

// wf/wb: yürüme, jx: zıplama ileri hızı, def: savunma çarpanı, bars: hız ve savunma göstergesi (güç ve enerji boy-kilodan hesaplanır)
const STATS = {
  mete: { wf: 4.5, wb: 3.6, jx: 6.8, def: 1.06, bob: [.115, .8], bars: [7, 7], flip: 1 },
  omar: { wf: 4.1, wb: 3.3, jx: 6.2, def: 1.19, bob: [.1, 1], bars: [6, 8] },
  anil: { wf: 4.8, wb: 3.8, jx: 6.9, def: 1.02, bob: [.17, 1], bars: [8, 6] },
  bora: { wf: 5, wb: 4.3, jx: 7.5, def: .9, bob: [.09, .7], bars: [10, 5] },
  ilker: { wf: 3.1, wb: 2.4, jx: 5, def: 1.04, bob: [.085, .8], bars: [2, 10] },
  ugur: { wf: 4.2, wb: 3.4, jx: 6.4, def: .88, bob: [.1, .4], bars: [6, 5] },
  sezer: { wf: 4.7, wb: 3.9, jx: 6.9, def: 1.23, bob: [.095, .9], bars: [8, 8] },
};
// boya göre kilo (kg / m²): düşükse ince ve atletik, yüksekse güçlü ama hantal
const powOf = ch => Math.pow(ch.kg / 85, .6);                                    // vuruş gücü doğrudan kiloyla artar
const powBar = ch => clamp(Math.round(4 + (ch.kg - 74) / 44 * 6), 1, 10);
const bulk = ch => ch.kg / (ch.cm / 100) ** 2;
const enMaxOf = ch => Math.round(clamp(100 + (25 - bulk(ch)) * 4, 60, 125));   // ince olanın deposu büyük
const enRegOf = ch => .5 * Math.pow(25 / bulk(ch), 1.3);                        // ve daha çabuk dolar
const heavyLag = ch => clamp(Math.round((bulk(ch) - 27) / 2.5), 0, 4);          // sert vuruştan sonra geç toparlanma (kare)
const jumpOf = ch => JUMP_V - clamp((bulk(ch) - 27) * .2, 0, 2);                // ağır olan daha alçak zıplar
const EN = { light: 6, heavy: 14, special: 22, throw: 14, wait: 26 };
const GRAV = .98, JUMP_V = 21;
const BTN = [['su', B_SU], ['sp', B_SP], ['hp', B_HP], ['hk', B_HK], ['lp', B_LP], ['lk', B_LK]];
const _poseCache = {};
const _boxCache = {};

class Fighter extends Actor {
  constructor(ch, pal, side, W) {
    super(ch, pal);
    this.W = W; this.side = side; this.palIdx = pal; this.S = Object.assign({ atk: powOf(ch) }, STATS[ch.id]); this.mvs = MOVES[ch.id];
    this.H = ch.cm * PPC; this.half = (ch.body.waist * .8 + 6.5) * this.U * .92;
    this.hpMin = 0;   // hikâyede yenilmez rakibin canı bunun altına inmez (bkz. Match.yazgi)
    this.hpMax = 1000; this.hp = this.lag = 1000; this.meter = 0; this.wins = 0; this.score = 0;
    this.enMax = this.en = enMaxOf(ch); this.enReg = enRegOf(ch); this.enT = 0; this.hv = heavyLag(ch); this.jv = jumpOf(ch);
    this.floorY = FLOOR + 6; this.inp = { f: 0, b: 0, u: 0, d: 0, g: 0 };
    this.spin = 0;
  }
  // f.kanser = { t, v } verilince dövüşçünün görünüşü de bozulur, null olunca düzelir (hastaPal: figure.js)
  get kanser() { return this._kn; }
  set kanser(k) { if (k && !this.sagPal) { this.sagPal = this.pal; this.pal = hastaPal(this.ch, this.pal); } else if (!k && this.sagPal) { this.pal = this.sagPal; this.sagPal = null; } this._kn = k; }
  get opp() { return this.W.f[1 - this.side]; }
  reset(x, dir) {
    this.x = x; this.h = 0; this.vx = this.vy = this.kb = 0; this.dir = dir; this.y = FLOOR;
    this.hp = this.lag = this.hpMax; this.stun = 0; this.combo = 0; this.comboDmg = 0; this.hs = 0; this.jug = 0; this.walkPh = 0;
    this.hist = []; this.buf = {}; this.inv = 0; this.dead = false; this.flash = 0; this.lagT = 0; this.en = this.enMax; this.enT = this.enFl = 0; this.weak = 0;
    this.armGone = this.armsGone = 0; this.noNear = this.noFar = false; this.noInk = false; this.grav = 0; this.kanser = null; this.yanlis = null; this.ritimK = 1;
    this.endMove(); this.go('idle');
    this.pose(this.poseOf(null), 1); this.p.rot = 0; this.resolve(); this.hair(true);
  }
  /* ---- pozlar ---- */
  poseOf(p) {
    if (typeof p === 'object' && p) return mkPose(this.ch.idle, p);
    const k = this.ch.id + (p || '');
    return _poseCache[k] || (_poseCache[k] = mkPose(this.ch.idle, p ? P[p] : {}));
  }
  use(p, k = .3) { this.tp = this.poseOf(p); this.tk = k; }
  // pal.metal (öfkeli Bora) ve pal.kizil (zazalı İlker Abi): bütün bağırışları growl olur
  voice(t) { Audio2.voice(this.ch.id, (this.pal.metal || this.pal.kizil) && (t === 'ha' || t === 'shout') ? 'growl' : t); }
  go(s) { this.s = s; this.st = 0; }
  endMove() {
    this.mv = null; this.sp = null; this.hb = null; this.conn = 0; this.hitIds = null; this.lt = 0; this.bnc = 0; this.float = 0; this.grav = 0;
    this.glow = 0; this.cube = false; this.spin = 0; this.under = this.mid = this.over = this.body = null; this.armor = 0; this.projInv = 0; this.axeGlow = 0;
    if (!this.armGone && !this.armsGone) { this.noNear = false; this.noFar = false; }
    if (this.s === 'attack' || this.s === 'special' || this.s === 'throw') this.go(this.h > 0 ? 'air' : 'idle');
  }
  armBack(quiet) { this.noNear = this.noFar = false; this.armGone = this.armsGone = 0; if (!quiet) { Audio2.sfx('pop'); FX.add({ k: 'star', x: this.x, y: this.y - this.H * .74, s: .5, kind: 'block', seed: 3, life: 9 }); } }

  /* ---- vuruş kutusu: pozdaki uzuvdan hesaplanır ---- */
  boxOf(mv, name) {
    const k = this.ch.id + name; if (_boxCache[k]) return _boxCache[k];
    const J = solve(this.ch.body, this.poseOf(mv.h)), U = this.U, L = mv.limb;
    let q;
    if (L === 'head') { const a = J.hb; q = [[a[0], a[1] - 14], [a[0] + 13, a[1] - 12]]; }
    else if (L === 'body') { q = [[0, J.pel[1] - 4], [this.ch.body.waist + this.ch.body.belly + 7, J.pel[1] - 20]]; }
    else {
      const M = { nh: [J.ne, J.nh, 9], fh: [J.fe, J.fh, 9], nf: [J.nk, J.nf, 9], ff: [J.fk, J.ff, 9] }[L], d = Math.hypot(M[1][0] - M[0][0], M[1][1] - M[0][1]) || 1;
      q = [M[0], M[1], [M[1][0] + (M[1][0] - M[0][0]) / d * M[2], M[1][1] + (M[1][1] - M[0][1]) / d * M[2]]];
    }
    const xs = q.map(p => p[0] * U), ys = q.map(p => -p[1] * U);
    return _boxCache[k] = { x0: Math.min(6, ...xs), x1: Math.max(...xs) + 5, y0: Math.min(...ys) - 16, y1: Math.max(...ys) + 16 };
  }
  toWorld(b) { const a = this.x + b.x0 * this.dir, z = this.x + b.x1 * this.dir; return { x0: Math.min(a, z), x1: Math.max(a, z), y0: this.y - b.y1, y1: this.y - b.y0 }; }
  hurt() {
    if (this.inv > 0 || this.s === 'down' || this.s === 'getup' || this.s === 'held' || this.s === 'win' || this.s === 'intro') return [];
    if (this.s === 'fall' && this.jug >= 3) return [];
    const w = this.half, H = this.H, L = [];
    const low = this.s === 'crouch' || (this.mv && this.mv.cr) || (this.s === 'hit' && this.wasCr) || (this.s === 'block' && this.inp.d);
    if (this.h > 0 && this.s !== 'special') L.push({ x0: -w * .85, x1: w * .9, y0: H * .2, y1: H * .94 });
    else L.push(low ? { x0: -w, x1: w * 1.3, y0: 0, y1: H * .69 } : { x0: -w * .95, x1: w * 1.05, y0: 0, y1: H * .93 });
    if (this.mv && !this.mv.laf && this.st >= this.mv.su - 1) { const b = this.boxOf(this.mv, this.mvN); L.push({ x0: 0, x1: b.x1 - 26, y0: b.y0 + 8, y1: b.y1 - 8 }); }
    return L.map(b => this.toWorld(b));
  }
  strike(b) { this.hb = b; }

  /* ---- girdi ---- */
  feed(bits, press) {
    const R = this.dir > 0, i = this.inp;
    i.f = bits & (R ? B_RT : B_LT) ? 1 : 0; i.b = bits & (R ? B_LT : B_RT) ? 1 : 0; i.u = bits & B_UP ? 1 : 0; i.d = bits & B_DN ? 1 : 0; i.g = bits & B_BL ? 1 : 0;
    if (i.f && i.b) i.f = i.b = 0;
    const d = i.d ? (i.f ? 3 : i.b ? 1 : 2) : i.u ? (i.f ? 9 : i.b ? 7 : 8) : i.f ? 6 : i.b ? 4 : 5;
    const h = this.hist; if (!h.length || h[h.length - 1][0] !== d) { h.push([d, this.t]); if (h.length > 16) h.shift(); }
    for (const [n, m] of BTN) { if (press & m) this.buf[n] = 7; else if (this.buf[n] > 0) this.buf[n]--; }
    this.mash = press ? (this.mash || 0) + 1 : this.mash || 0;
  }
  motion(seq, win) {
    let k = seq.length - 1; const h = this.hist;
    for (let i = h.length - 1; i >= 0 && k >= 0; i--) { if (this.t - (i + 1 < h.length ? h[i + 1][1] : this.t) > win) break; if (h[i][0] === seq[k]) k--; }
    return k < 0;
  }
  want() {
    const b = this.buf, pu = b.lp > 0 || b.hp > 0, ki = b.lk > 0 || b.hk > 0, full = this.meter >= 100;
    if (full && (b.su > 0 || (pu && this.motion([2, 3, 6, 2, 3, 6], 36)))) return 'su';
    if (b.sp > 0) return this.inp.d ? 'sp2' : 'sp1';
    if (pu && this.motion([6, 2, 3], 18)) return 'sp2';
    if (pu && this.motion([2, 3, 6], 16)) return 'sp1';
    if ((pu || ki) && this.motion([2, 1, 4], 16)) return 'sp2';
    for (const n of ['hp', 'hk', 'lp', 'lk']) if (b[n] > 0) return n;
    return null;
  }
  /* ---- enerji ---- */
  spend(v) { this.en = Math.max(0, this.en - v); this.enT = EN.wait; }
  tired() { if (!(this.enFl > 0)) this.W.note(this.side, 'ENERJİ BİTTİ!'); this.enFl = 40; }
  get guard() { return this.inp.g && this.h <= 0; }
  clearBuf() { this.buf = {}; }
  canSpecial(n) {
    const m = this.mvs[n]; if (!m) return false;
    if (n === 'su') return this.meter >= 100;
    if (this.ch.id === 'sezer' && (this.armGone || this.armsGone)) return false;
    if (m.proj && this.W.proj.some(p => p.o === this && !p.dead && p.type !== 'yer')) return false;
    return true;
  }
  startSpecial(n) {
    this.endMove(); this.clearBuf(); this.hist.length = 0;
    this.sp = this.mvs[n]; this.spN = n; if (n === 'su') this.ritimK = 1; this.spT = 0; this.conn = 0; this.hitIds = new Set(); this.go('special'); this.vx = 0; this.lt = 0; this.weak = 0;
    if (n === 'su') { this.meter = 0; this.W.superFlash(this, this.sp.name); } else this.spend(EN.special);
    if (n !== 'su') this.meter = Math.min(100, this.meter + 2);
  }
  startNormal(n) {
    if (this.ch.id === 'sezer') { if (this.armsGone) n = n.replace('p', 'k'); else if (this.armGone && n.endsWith('hp')) n = n.replace('hp', 'lp'); }
    // enerji yetmezse sert vuruş hafife döner, hafif vuruş zayıf çıkar
    if (!NORMALS[n].light && !NORMALS[n].air && this.en < EN.heavy) { this.tired(); n = n.replace('_h', '_l'); }
    const cost = n[2] === 'l' ? EN.light : EN.heavy; this.weak = this.en < cost ? 1 : 0; if (this.weak) this.tired(); this.spend(cost);
    const o = (this.ch.normals || {})[n];
    this.mv = o ? Object.assign({}, NORMALS[n], o) : NORMALS[n]; this.mvN = n; this.conn = 0; this.hitIds = new Set(); this.go('attack'); this.clearBuf();
    if (!this.mv.air) this.vx = 0;
    if (this.mv.laf) { this.voice('laf'); return; }
    Audio2.sfx(this.mv.light ? 'whoosh' : 'whooshH'); if (!this.mv.light && Math.random() < .5) this.voice('ha');
  }
  throwable() { const o = this; return o.h <= 0 && ['idle', 'crouch', 'attack', 'special', 'dizzy', 'laugh'].includes(o.s) && o.inv <= 0 && !(o.s === 'special' && o.armor); }

  act(ctx) {                          // ctx: 'n' nötr, 'a' hava, 'c' iptal
    const w = this.want(); if (!w) return false;
    if (w === 'su' || w === 'sp1' || w === 'sp2') {
      if (ctx === 'a') return false;
      if (this.canSpecial(w)) {
        if (w === 'su' || this.en >= EN.special) { this.startSpecial(w); return true; }
        this.tired(); this.buf.sp = 0;
      }
      if (ctx === 'c') return false;
      if (w !== 'su') { const f = ['hp', 'hk', 'lp', 'lk'].find(n => this.buf[n] > 0); if (f) { this.startNormal((this.inp.d ? 'c_' : 's_') + f); return true; } }
      return false;
    }
    if (ctx === 'a') { this.startNormal('j_' + w); return true; }
    if (ctx === 'c') { if (NORMALS['s_' + w].light && this.mv.light) { this.startNormal((this.inp.d ? 'c_' : 's_') + w); return true; } return false; }
    const o = this.opp, near = Math.abs(o.x - this.x) < this.half + o.half + 20;
    if (w === 'hp' && !this.inp.d && this.inp.g && near && o.throwable() && !this.noNear && !this.noFar) { this.startThrow(this.inp.b); return true; }
    this.startNormal((this.inp.d ? 'c_' : 's_') + w); return true;
  }
  startThrow(back) {
    const o = this.opp; this.endMove(); this.clearBuf(); this.go('throw'); this.thB = back; this.vx = 0; this.spend(EN.throw);
    o.endMove(); o.go('held'); o.vx = o.kb = 0; o.h = 0; o.dir = -this.dir; Audio2.sfx('grab');
  }

  /* ---- isabet alma ---- */
  blocking(b) {
    if (!(this.inp.b || this.inp.g) || this.h > 0) return false;
    if (!(this.s === 'idle' || this.s === 'crouch' || this.s === 'block')) return false;
    if (this.inp.g) return true;                          // blok tuşu her yüksekliği tutar
    if (b.lvl === 'l' && !this.inp.d) return false;
    if (b.lvl === 'h' && this.inp.d) return false;
    return true;
  }
  /* b: vuruş verisi, k: itme yönü, at: çarpma noktası, src: 'melee' | mermi */
  take(b, k, at, att, src) {
    const W = this.W, heavy = b.dmg >= 80 || b.kd;
    if (this.projInv > 0 && src !== 'melee' && !b.su) { FX.spark(at[0], at[1], 'block'); Audio2.sfx('block'); return 'null'; }
    const sup = b.su || b.sup || (src === 'melee' && att.s === 'special' && att.spN === 'su');   // süper bloklanamaz: kaçmak, zıplamak ya da önce vurmak gerekir
    if (sup && this.blocking(b)) { if (!this.delT) W.note(att.side, 'BLOK İŞLEMEZ!'); this.delT = 90; }
    else if (this.blocking(b)) {
      const chip = (src !== 'melee' || att.s === 'special') && b.dmg > 0 ? Math.round(b.dmg * (b.chipK || .12) * att.S.atk) : 0;
      this.hp = Math.max(this.hpMin, this.hp - chip); this.go('block'); this.bs = b.bs || 14; this.kb = k * (b.kb || 6) * 1.05; this.vx = 0;
      FX.spark(at[0], at[1], 'block', heavy ? 1.1 : .8); Audio2.sfx('block'); this.hs = att.hs = src === 'melee' ? (heavy ? 9 : 6) : 4; if (src !== 'melee') att.hs = 0;
      att.gain(b.mg === 0 ? 0 : 2); this.gain(2);
      this.spend(clamp(b.dmg * .13, 4, 16));
      if (this.hp <= 0) this.ko(k, b);
      else if (this.en <= 0) {                              // enerji biterse savunma dağılır
        this.en = this.enMax * .35; this.go('dizzy'); this.dz = 62; this.stun = 0; this.mash = 0;
        W.note(att.side, 'BLOK KIRILDI!'); Audio2.sfx('dizzy'); FX.spark(at[0], at[1], 'heavy', 1.3); W.shake(9, 14);
      }
      return 'block';
    }
    if (this.armor > 0 && this.s === 'special' && !b.su && src === 'melee') {   // zırh: darbeyi yarım yutar
      this.armor = 0; this.hp = Math.max(1, this.hp - Math.round(b.dmg * .5 * att.S.atk / this.S.def)); this.flash = 6; FX.spark(at[0], at[1], 'block', 1.2); Audio2.sfx('clank'); this.hs = att.hs = 6; return 'armor';
    }
    const counter = this.s === 'attack' && this.st < (this.mv ? this.mv.su : 0);
    const inCombo = this.s === 'hit' || this.s === 'fall' || this.s === 'laugh';
    att.comboN = inCombo ? (att.comboN || 0) + 1 : 1;
    const n = att.comboN, sc = b.su ? Math.max(.62, 1 - (n - 1) * .055) : Math.max(.3, 1 - (n - 1) * .13);
    let dmg = b.dmg * att.S.atk / this.S.def * sc * (att.weak && src === 'melee' ? .65 : 1) * (counter ? 1.2 : 1) * (b.su || (att.s === 'special' && att.spN === 'su') ? att.ritimK : 1) * (W.dmgMul ? W.dmgMul[att.side] : 1);
    dmg = Math.max(1, Math.round(dmg)); this.hp = Math.max(this.hpMin, this.hp - dmg); this.lagT = 40;
    att.comboD = n === 1 ? dmg : (att.comboD || 0) + dmg; att.comboT = 70; if (n > (att.maxCombo || 0)) att.maxCombo = n;
    att.score += Math.round(dmg / 10) * 100 + (n > 1 ? n * 100 : 0);
    att.gain(b.mg === 0 ? 0 : dmg * .075 + 1); this.gain(dmg * .05); this.stun += b.su ? 0 : dmg * .13;
    const high = (this.y - at[1]) > this.H * .58, wasAir = this.h > 0 || this.s === 'fall', cr = this.s === 'crouch' || (this.mv && this.mv.cr) || (this.s === 'hit' && this.wasCr);
    this.endMove(); this.flash = 5; this.mash = 0;
    // etki
    const big = b.dmg >= 200, laf = att.ch.laf, metal = att.pal.metal, kizil = att.pal.kizil;
    if (laf) { FX.ring(at[0], at[1], { col: '#ffb0c0', r1: heavy ? 90 : 56, w: 9 }); Audio2.sfx('pop'); }                       // Deniz: darbe yok, laf var
    else {
      FX.spark(at[0], at[1], heavy ? 'heavy' : 'hit', big ? 1.6 : heavy ? 1.05 : .9); FX.sweat(at[0], at[1], k, heavy ? 6 : 3);
      if (metal) { W.dist = Math.max(W.dist || 0, heavy ? 26 : 13); Audio2.sfx(heavy ? 'distH' : 'distL'); FX.ring(at[0], at[1], { col: '#ff2a3a', r1: heavy ? 190 : 100, w: 14 }); }   // W.dist: ekran bozulması (HikayeDovus çizer)
      else if (kizil) {                                    // zazalı İlker Abi: vuruşlar bas gibi iner, duman saçar. Ekran dalgalanmasını yine HikayeDovus çizer
        W.dist = Math.max(W.dist || 0, heavy ? 30 : 15); Audio2.sfx(heavy ? 'dumH' : 'dumL'); FX.ring(at[0], at[1], { col: '#9ae04a', r1: heavy ? 210 : 110, w: 16 });
        for (let i = 0; i < (heavy ? 9 : 4); i++) FX.add({ k: 'puff', x: at[0] + rnd(-16, 16), y: at[1] + rnd(-16, 16), vx: k * rnd(1, 7), vy: rnd(-3, 1), r: rnd(12, 30), col: pick(['#b8d8a0', '#8ab87a', '#e6f0d8', '#d84a3a']), life: 44 });
      } else Audio2.sfx(b.slap ? 'slap' : big ? 'hitX' : heavy ? 'hitH' : 'hitL');
    }
    if (heavy || Math.random() < .4) this.voice('hurt');
    if (counter) W.note(att.side, 'KARŞI!');
    if (heavy && !b.su && Math.random() < .5) FX.word(at[0] + k * 26, at[1] - 60, pick(laf ? ['OF!', 'YETER!', 'TAMAM YA!', 'BAŞIM!'] : metal ? ['DJENT!', 'BRRRÜT!', 'KRAAANG!', 'GRÖÖV!'] : kizil ? ['CİGCİG!', 'DUMAN!', 'ZAZAAA!', 'CÜRÜM!'] : ['KÜT!', 'ÇAT!', 'PAT!', 'GÜM!', 'TAK!']));
    if (big) { FX.word(at[0], at[1] - 100, pick(['GÜÜÜM!', 'ÇAAAT!', 'KÜÜÜT!']), { size: 96, life: 50 }); W.shake(24, 28); W.white = 7; } else if (heavy) W.shake(7, 12);
    const hs = b.one ? 26 : b.su ? (src === 'melee' ? 5 : 3) : heavy ? 11 : 7; this.hs = hs; if (src === 'melee') att.hs = hs;
    this.dir = -k;
    if (this.hp <= 0) { this.ko(k, b); return 'hit'; }
    if (b.laugh && !wasAir) { this.go('laugh'); this.lgh = b.laugh; this.kb = k * 3; this.voice('laugh'); return 'hit'; }
    if (b.kd || wasAir) { this.launch(k * (b.vx || (wasAir ? 4.6 : 5.6)), b.vy || (wasAir ? 7.5 : 9)); if (wasAir) this.jug++; }
    else { this.go('hit'); this.wasCr = cr; this.hst = (b.st || 16) + (counter ? 4 : 0); this.hh = high; this.kb = k * (b.kb || 6); this.vx = 0; }
    return 'hit';
  }
  launch(vx, vy) { this.go('fall'); this.vx = vx; this.vy = vy; if (this.h <= 0) this.h = 1; this.kb = 0; this.bounced = 0; this.grav = 0; }
  ko(k, b) { if (this.W.bitirme && !this.fatal && this.W.bitirme(this)) return;   // hikâyenin finali: düşmeden önce fatality sorulur (ritim.js, Bitiris)
    this.dead = true; this.hp = 0; this.endMove(); this.launch(k * Math.max(7, b.vx || 0), Math.max(10.5, b.vy || 0)); this.W.onKO(this); this.voice('ko'); }
  gain(v) { this.meter = clamp(this.meter + v, 0, 100); }

  /* ---- ana güncelleme ---- */
  step() {
    const W = this.W, o = this.opp;
    if (this.inv > 0) this.inv--; if (this.flash > 0) this.flash--; if (this.projInv > 0) this.projInv--; if (this.delT > 0) this.delT--;
    if (this.comboT > 0 && --this.comboT === 0) this.comboN = 0;
    if (this.lagT > 0) this.lagT--; else if (this.lag > this.hp) this.lag = Math.max(this.hp, this.lag - 9);
    this.stun = Math.max(0, this.stun - .085);
    if (this.enFl > 0) this.enFl--; if (this.yanlis && --this.yanlis.t <= 0) this.yanlis = null;
    if (this.enT > 0) this.enT--; else if (this.s !== 'attack' && this.s !== 'special' && this.s !== 'block') this.en = Math.min(this.enMax, this.en + this.enReg * (this.inp.g ? .4 : 1));
    if (this.hs > 0) { this.hs--; return; }
    this.st++; this.t++; if (--this.blink < -5) this.blink = irnd(70, 240);
    this.hb = null; this.use(null, .22);
    const i = this.inp, live = W.phase === 'fight';
    switch (this.s) {
      case 'idle': case 'crouch': {
        const nd = o.x >= this.x ? 1 : -1; if (nd !== this.dir) { this.dir = nd; const f = i.f; i.f = i.b; i.b = f; }
        this.vx = 0;
        if (!live) { this.s = 'idle'; break; }
        if (this.stun >= 62) { this.go('dizzy'); this.stun = 0; this.dz = 130; Audio2.sfx('dizzy'); break; }
        if (this.act('n')) break;
        if (i.g) { if (i.d) { this.s = 'crouch'; this.use('cblock', .5); } else { this.s = 'idle'; this.use('block', .5); } break; }
        if (i.u) { this.go('pre'); this.jd = i.f ? 1 : i.b ? -1 : 0; break; }
        if (i.d) { this.s = 'crouch'; const g = i.b && this.threat(); this.use(g ? 'cblock' : 'crouch', .42); break; }
        this.s = 'idle';
        if (i.b && this.threat()) { this.use('block', .45); break; }
        if (i.f || i.b) { this.vx = (i.f ? this.S.wf : -this.S.wb) * this.dir; this.walk(i.f ? 1 : -1); } else this.breathe();
        break;
      }
      case 'pre': this.use('squat', .55); if (this.st >= 4) { this.go('air'); this.h = 1; this.vy = this.jv; this.vx = this.jd * this.S.jx * this.dir; Audio2.sfx('jump'); FX.dust(this.x, FLOOR + 4, 4); } break;
      case 'air':
        if (live && this.act('a')) break;
        if (this.S.flip && this.jd) { const u = clamp((JUMP_V - this.vy) / (JUMP_V * 2), 0, 1); this.use('jtuck', .4); this.tp = Object.assign({}, this.tp, { rot: easeIO(clamp((u - .12) / .76, 0, 1)) * 360 * this.jd }); this.p.rot = this.tp.rot; } else this.use(this.vy > 7 ? 'jup' : this.vy > -9 ? 'jtuck' : 'jdown', .25);
        break;
      case 'attack': this.stepAttack(); break;
      case 'special': {
        this.spT++; const d = this.sp; d.step(this, this.spT, W);
        if (this.sp === d && this.spT >= d.dur) { this.float = 0; if (this.h > 0 && !this.vy) this.vy = -1; this.endMove(); }
        break;
      }
      case 'throw': this.stepThrow(); break;
      case 'held': this.use('hitH', .4); break;
      case 'block': { const c = i.d && this.h <= 0; this.use(c ? 'cblock' : 'block', .7); if (this.st >= this.bs) this.go(c ? 'crouch' : 'idle'); break; }
      case 'hit': this.use(this.wasCr ? 'hitC' : this.hh ? 'hitH' : 'hitL', .55); if (this.st >= this.hst) { this.go('idle'); } break;
      case 'laugh': { const s = Math.sin(this.st * .8) * 5; this.use({ ...P.belly, lean: 18 + s, head: 4 + s }, .4); if (this.st % 26 === 0) this.voice('laugh'); if (this.st >= this.lgh) this.go('idle'); break; }
      case 'dizzy': { const a = this.st * .09; this.use({ py: 43 + Math.sin(a * 2), lean: Math.sin(a) * 13, head: Math.sin(a + 1) * 20, nhx: 0 + Math.sin(a) * 4, nhy: 27, fhx: 14 + Math.sin(a) * 4, fhy: 26, nt: 'open', ft: 'open', ex: 'dizzy' }, .25); if (this.st >= this.dz - Math.min(70, this.mash * 5)) { this.go('idle'); this.stun = 0; } break; }
      case 'fall':
        this.use(this.vy > 0 ? 'fly' : 'fall', .3); break;
      case 'down': this.use('lie', .4); if (!this.dead && this.st > 26) this.go('getup'); break;
      case 'getup': this.use(this.st < 11 ? 'kneel' : 'crouch', .26); if (this.st >= 22) { this.go('idle'); this.inv = 7; this.jug = 0; if (this.stun >= 62) { this.go('dizzy'); this.stun = 0; this.dz = 130; Audio2.sfx('dizzy'); } } break;
      case 'win': WIN[this.ch.id](this, this.st); break;
      case 'intro': WIN[this.ch.id](this, this.st); break;
      case 'lose': this.use('lose', .15); break;
    }
    this.physics();
    if (this.s !== 'air' && Math.abs(this.p.rot) > 180) this.p.rot -= 360 * sgn(this.p.rot);
    approachPose(this.p, this.tp, this.tk);
  }
  threat() {
    const o = this.opp, d = Math.abs(o.x - this.x);
    if ((o.s === 'attack' || (o.s === 'special' && !o.sp.proj)) && d < 330) return true;
    return this.W.proj.some(p => p.o !== this && !p.dead && !p.spent && Math.abs(p.x - this.x) < 230 + p.w / 2 && (this.x - p.x) * (p.back ? -p.dir : p.dir) > -30);
  }
  breathe() {
    const [f, a] = this.S.bob, s = Math.sin(this.t * f), q = Math.sin(this.t * f + .8), t = Object.assign({}, this.poseOf(null));
    t.py += s * a * .9; t.lean += q * a * .9; t.nhy += q * a * 1.1; t.fhy += s * a * 1.2; t.nhx += s * a * .5; t.head += s * a;
    if (this.cevik) { const z = Math.abs(Math.sin(this.t * .19)); t.py += 1 + z * 3.4; t.nfy = z * 2.6; t.ffy = z * 2; t.nfa = z * 14; t.lean += Math.sin(this.t * .19) * 4; t.nhx += Math.sin(this.t * .38) * 4; t.fhx += Math.cos(this.t * .38) * 4; t.nhy -= 3; t.fhy -= 3; this.tp = t; this.tk = .45; return; }   // zazalı İlker Abi: boksör gibi yerinde sekiyor, yorgunluk duruşu yok
    if (this.hp < 250) { t.lean += 7; t.head += 8; t.py -= 1.5; t.ex = this.t % 90 < 45 ? 'grit' : t.ex; }
    if (this.kanser) { t.lean += 13; t.bend += 7; t.head += 12; t.py -= 2.5; t.ex = 'dizzy'; }   // iki büklüm
    this.tp = t; this.tk = .25;
  }
  // yürürken yumruk: üst gövde vuruşta, bacaklar adımda
  stride(d) { const p = this.tp; this.walk(d); const w = this.tp; this.tp = Object.assign({}, p); for (const k of ['nfx', 'nfy', 'nfa', 'ffx', 'ffy', 'ffa']) this.tp[k] = w[k]; this.tk = .6; }
  walk(d) {
    const sp = Math.abs(this.vx) / this.U, SL = 19; this.walkPh = (this.walkPh + d * sp * .6 / SL + 1) % 1;
    const F = ph => { ph = (ph % 1 + 1) % 1; if (ph < .6) return [SL * (.5 - ph / .6), 0, 0]; const q = (ph - .6) / .4; return [SL * (-.5 + easeIO(q)), Math.sin(q * Math.PI) * 5.5, Math.sin(q * Math.PI) * 16]; };
    const t = Object.assign({}, this.poseOf(null)), a = F(this.walkPh), b = F(this.walkPh + .5), s = Math.sin(this.walkPh * TAU);
    t.nfx = -11 + a[0]; t.nfy = a[1]; t.nfa = a[2]; t.ffx = 10 + b[0]; t.ffy = b[1]; t.ffa = b[2];
    t.py += .6 + Math.cos(this.walkPh * TAU * 2) * .9; t.nhx += s * 2; t.fhx -= s * 2; t.lean += d * 2;
    this.tp = t; this.tk = .5;
  }
  stepAttack() {
    const m = this.mv, t = this.st, tot = m.su + m.ac + m.rc * (this.cevik || 1) + (m.light || m.air ? 0 : this.hv), i = this.inp;
    if (!m.air) this.vx = m.cr || !(i.f || i.b) ? 0 : (i.f ? this.S.wf : -this.S.wb) * (m.kick ? .5 : .75) * this.dir;
    if (t <= m.su * .6) this.use(m.w, .5); else if (t <= m.su + m.ac + Math.min(5, m.rc * .3)) this.use(m.h, .72); else if (m.air) this.use(m.h, .3); else { this.use(m.cr ? 'crouch' : null, .27); }
    if (this.p.rot && m.air) this.p.rot = 0;
    if (m.laf && t === m.su + 1 && !this.W.headless) FX.laf(this.x + this.dir * (m.laf * .62), this.y - this.H * (m.cr ? .62 : .93), pick(this.ch.laflar), this.dir, m.light ? 25 : 32);
    if (t > m.su && t <= m.su + m.ac) { const b = m.laf ? { x0: 0, x1: m.laf, y0: m.air ? -30 : 20, y1: this.H } : this.boxOf(m, this.mvN); /* laf: kutu uzuvdan değil, sesin menzilinden */ this.hb = Object.assign({ id: 1, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1 }, m); }
    if (this.vx && !m.air && !m.kick) this.stride(i.f ? 1 : -1);
    // vurunca iptal (kombo)
    if (m.cancel && this.conn && t > m.su && t < m.su + m.ac + 12) { const w = this.want(); if (w && (w[0] === 's' || (m.light && t > m.su + m.ac)) && this.act('c')) return; }
    if (!m.air && t >= tot) { this.vx = 0; const c = m.cr && this.inp.d; this.mv = null; this.conn = 0; this.go(c ? 'crouch' : 'idle'); }
  }
  // Deniz'in "fırlatması": kimseyi kaldırmaz, karşısındakini lafa tutar; dinleyen kendiliğinden bayılır
  lafaTut() {
    const o = this.opp, t = this.st, d = this.dir, i = Math.floor(t / 7) % 2; this.use({ ...P.stand, lean: 6, nhx: i ? 12 : 4, nhy: i ? 2 : 14, fhx: i ? 16 : 19, fhy: i ? 8 : -12, nt: 'open', ft: 'open', ex: i ? 'laugh' : 'shout' }, .4);
    o.x = lerp(o.x, this.x + d * (this.half + o.half + 34), .3);
    if (t < 9 && o.buf.hp > 0 && o.s === 'held') { this.endMove(); o.go('idle'); o.kb = d * 9; this.W.note(o.side, 'KAÇIŞ!'); o.clearBuf(); return; }
    if (t % 12 === 3 && t < 34) { this.voice('laf'); if (!this.W.headless) FX.laf(this.x + d * 70, this.y - this.H * (1 + (t % 24 < 12 ? 0 : .14)), pick(this.ch.laflar), d, 24); }
    if (t === 36) { const dm = Math.round(118 * this.S.atk / o.S.def * (this.W.dmgMul ? this.W.dmgMul[this.side] : 1)); o.pend = dm; this.comboN = 1; this.comboD = dm; if (!this.W.headless) FX.word(o.x, o.y - o.H - 20, 'BAYILDI!', { size: 46 }); o.launch(d * 4, 5); o.jug = 3; this.gain(9); }
    if (t >= 48) this.endMove();
  }
  stepThrow() {
    if (this.ch.laf) { this.lafaTut(); return; }
    const o = this.opp, t = this.st, d = this.dir;
    if (t < 9) { this.use('grab', .5); o.x = this.x + d * (this.half + o.half * .7); if (o.buf.hp > 0 && t < 8 && o.s === 'held') { this.endMove(); o.go('idle'); this.kb = -d * 9; o.kb = d * 9; FX.spark((this.x + o.x) / 2, this.y - this.H * .7, 'block'); Audio2.sfx('block'); this.W.note(o.side, 'KAÇIŞ!'); o.clearBuf(); } return; }
    if (t < 19) { this.use('heave', .35); const u = (t - 9) / 10; o.x = lerp(o.x, this.x + d * 6, .3); o.h = lerp(o.h, this.H * .62, .3); o.p.rot = lerp(0, -92, u); return; }
    const dr = this.thB ? -d : d;
    if (t === 19) {
      this.use(this.thB ? 'tossB' : 'toss', .8); this.voice('shout'); Audio2.sfx('whooshH'); o.x = this.x + dr * 40; o.dir = -dr;
      const dm = Math.round(118 * this.S.atk / o.S.def * (this.W.dmgMul ? this.W.dmgMul[this.side] : 1)); o.pend = dm; this.comboN = 1; this.comboD = dm; o.launch(dr * 9.5, 8.5); o.jug = 3; this.gain(9);
    }
    if (t > 19 && t < 32) this.use(this.thB ? 'tossB' : 'toss', .4);
    if (t >= 40) this.endMove();
  }
  physics() {
    const W = this.W;
    if (this.kb) { this.x += this.kb; this.kb *= .84; if (Math.abs(this.kb) < .3) this.kb = 0; }
    this.x += this.vx;
    if (this.h > 0 && !this.float && this.s !== 'held') {
      this.h += this.vy; this.vy -= this.grav || (this.s === 'fall' ? .62 : GRAV);
      if (this.h <= 0) {
        this.h = 0;
        if (this.s === 'fall') {
          if (this.pend) { this.hp = Math.max(this.hpMin, this.hp - this.pend); this.lagT = 30; this.pend = 0; if (this.hp <= 0) { this.dead = true; W.onKO(this); this.voice('ko'); } }
          Audio2.sfx('thud'); FX.dust(this.x, FLOOR + 6, 9); W.shake(this.bounced ? 3 : 8, 10); W.onFall && W.onFall(this);
          if (!this.bounced && this.vy < -6) { this.bounced = 1; this.vy = 4.6; this.h = 1; this.vx *= .5; } else { this.go('down'); this.vx = 0; this.vy = 0; this.kb = this.vx * .5; }
        } else if (this.s === 'air' || (this.s === 'attack' && this.mv && this.mv.air)) { this.vx = this.vy = 0; this.p.rot = 0; this.mv = null; this.conn = 0; this.go('idle'); this.use('land', .7); Audio2.sfx('land'); FX.dust(this.x, FLOOR + 4, 3); }
        else this.vy = 0;
      }
    }
    this.y = FLOOR - this.h;
  }

  /* ---- çizim ---- */
  drawBody(c) {
    const q = this.spr || (this.spr = new FigSprite()); if (!this.noUpd) q.update(this, this.zoom || 1.07);
    c.save(); c.translate(this.x, this.y); if (this.spin) { const k = Math.cos(this.spin); c.scale(Math.abs(k) < .3 ? .3 * sgn(k) : k, 1); }
    if (this.kanser) c.scale(.88, .97);                      // eriyip gitmiş
    q.draw(c); c.restore();
  }
  drawShadow(c) { const k = clamp(1 - this.h / 520, .35, 1), w = (this.s === 'down' ? 150 : this.half * 1.9) * k; c.fillStyle = `rgba(10,4,20,${.42 * k})`; oval(c, this.x - (this.s === 'down' ? this.dir * 10 : 0), FLOOR + 9, w, 13 * k); c.fill(); }
  draw(c) {
    const W = this.W; c.save();
    if (this.hs > 0 && (this.s === 'hit' || this.s === 'fall' || this.s === 'block')) c.translate((this.hs % 2 ? 1 : -1) * Math.min(5, this.hs * .6), 0);
    if (this.s === 'getup' && this.st % 4 < 1) c.globalAlpha = .7;
    this.drawBody(c); c.restore();
    if (this.spin) {                   // balta izi
      const y = this.y - this.H * .52, a = this.spin; c.save(); c.translate(this.x, y);
      for (const [r, w, col, al] of [[132, 34, '#8fb7ff', .3], [126, 16, '#fff', .65]]) { c.strokeStyle = col; c.globalAlpha = al; c.lineWidth = w; c.lineCap = 'round'; for (const o of [0, Math.PI]) { c.beginPath(); c.ellipse(0, 0, r, r * .26, 0, a + o - 1.7, a + o); c.stroke(); } }
      c.globalAlpha = 1; c.save(); c.translate(Math.cos(a) * 112, Math.sin(a) * 30); c.rotate(Math.cos(a) >= 0 ? Math.PI / 2 : -Math.PI / 2); c.scale(this.U * (.7 + .3 * Math.abs(Math.cos(a))), this.U); c.translate(0, 22); drawAxe(c); c.restore(); c.restore();
    }
    if (this.kanser) {                 // kafanın üstünde dönüp duran laflar
      const h = this.world(this.headPt([0, -70])); for (let i = 0; i < 4; i++) { const a = this.W.t * .05 + i * TAU / 4; txt(c, ['bla', 'yani', 'şey', 'işte'][i], h[0] + Math.cos(a) * 62, h[1] + Math.sin(a) * 17, 21, { fill: '#c8f08a', st: OUT, sw: 5, it: 1, a: .55 + Math.sin(a) * .4 }); }
    }
    if (this.s === 'dizzy') {          // baş dönmesi: martılar
      const h = this.world(this.headPt([0, -62]));
      for (let i = 0; i < 3; i++) { const a = this.st * .09 + i * TAU / 3, x = h[0] + Math.cos(a) * 58, y = h[1] + Math.sin(a) * 15 - 8, w = Math.sin(this.st * .5 + i) * 8; c.save(); c.translate(x, y); c.scale(-Math.sin(a) >= 0 ? 1 : -1, 1); c.lineJoin = 'round'; c.strokeStyle = OUT; c.lineWidth = 5; const p = new Path2D(`M-13,1 C-4,-5 6,-5 13,-2 L18,0 L12,3 C4,7 -6,6 -13,1 Z`), q = new Path2D(`M-3,-1 L-10,${-13 + w} L5,-2 Z`); c.stroke(q); c.stroke(p); c.fillStyle = '#c9d2dc'; c.fill(q); c.fillStyle = '#fff'; c.fill(p); fillPoly(c, '#ffb01e', [12, -2, 20, .4, 12, 2.6]); dot(c, OUT, 9, -1, 1.3); c.restore(); }
    }
  }
}
