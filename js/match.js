'use strict';
/* GANİLER — maç dünyası: raundlar, çarpışmalar, kamera, yapay zeka */

const TSEC = 46;                     // oyundaki bir "saniye" (kare)
const hitRect = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

class Match {
  constructor(o) {
    this.o = o; this.headless = !!o.headless; this.proj = []; this.notes = []; this.t = 0; this.pt = 0; this.round = 0;
    this.f = [new Fighter(CH[o.a], o.pa || 0, 0, this)]; this.f.push(new Fighter(CH[o.b], o.pb || 0, 1, this));
    /* Takım maçı (hikâye modu): o.takim = [[id, id], [id, id]]. Sahadaki dövüşçü hep this.f[taraf],
       bekleyen takim[taraf] içinde durur. İlk sıradaki id, o.a / o.b ile aynı olmalı. */
    this.takim = o.takim ? o.takim.map((l, i) => l.map((id, k) => k ? new Fighter(CH[id], 0, i, this) : this.f[i])) : null;
    this.degT = [0, 0]; this.dus = [0, 0]; this.aiDeg = [irnd(420, 800), irnd(420, 800)]; this.ft = 0;
    if (o.yenilmez !== undefined) for (const f of this.ekip(o.yenilmez)) f.hpMin = 260;
    this.dmgMul = o.dmgMul; this.maxT = o.time || 99;
    this.ai = [0, 1].map(i => o.cpu && o.cpu[i] ? new AI(this, i, o.lvl === undefined ? .45 : o.lvl) : null);
    this.cam = { x: (STAGE_W - VW) / 2, z: 1 }; this.sh = 0; this.shT = 0; this.white = 0; this.slow = 0;
    this.startRound();
  }
  startRound() {
    this.round++; this.phase = 'intro'; this.pt = this.round > 1 ? 34 : 0; this.time = this.maxT * TSEC; this.proj.length = 0; FX.clear(); this.sf = null; this.slow = 0; this.notes.length = 0; this.result = null;
    this.f[0].reset(STAGE_W / 2 - 200, 1); this.f[1].reset(STAGE_W / 2 + 200, -1);
    if (this.round === 1 && !this.headless && !this.o.quick) for (const f of this.f) f.go('intro');
    if (this.takim) this.takim.forEach((l, i) => l.forEach(f => f !== this.f[i] && f.reset(this.f[i].x, this.f[i].dir)));
    this.cam.x = (STAGE_W - VW) / 2; this.cam.z = 1;
  }
  ekip(i) { return this.takim ? this.takim[i] : [this.f[i]]; }
  yedek(i) { return this.takim && this.takim[i].find(f => f !== this.f[i] && !f.dead); }
  // Dövüşçü değiştir: yedek yukarıdan atlar. zorla: sahadaki yere serildi, bekleme ve durum şartı aranmaz
  degis(i, zorla) {
    const a = this.f[i], b = this.yedek(i); if (!b) return false;
    if (!zorla && (this.degT[i] > 0 || !['idle', 'crouch'].includes(a.s) || a.h > 0 || this.proj.some(p => p.o === a && !p.dead))) return false;
    b.endMove(); b.go('air'); Object.assign(b, { x: a.x, dir: a.dir, h: 250, y: FLOOR - 250, vx: 0, vy: -5, jd: 0, kb: 0, hs: 0, stun: 0, hist: [], buf: {}, inv: 26, comboN: 0, comboT: 0, wins: a.wins, score: a.score });
    b.pose(b.poseOf('jdown'), 1); b.resolve(); b.hair(true);
    this.f[i] = b; this.degT[i] = 150; if (this.ai[i]) this.ai[i] = new AI(this, i, this.ai[i].L);
    if (!this.headless) { FX.dust(a.x, FLOOR + 4, 10); FX.ring(a.x, FLOOR - 120, { col: '#ffe27a', r1: 170 }); } Audio2.sfx('whooshH'); this.note(i, `${b.ch.name} GİRDİ!`);
    return true;
  }
  takimTick(press) {
    for (let i = 0; i < 2; i++) {
      if (this.degT[i] > 0) this.degT[i]--;
      if (this.dus[i] && ++this.dus[i] > 84) { this.dus[i] = 0; this.degis(i, true); continue; }
      const a = this.f[i], b = this.yedek(i); if (!b || a.dead) continue;
      b.hp = b.lag = Math.min(b.hpMax, b.hp + .1);                        // kenarda bekleyen yavaşça toparlar
      if (!this.ai[i]) { if (press && press[i] & B_TG) this.degis(i); }
      else if (--this.aiDeg[i] <= 0 || (a.hp < 300 && b.hp > a.hp + 200 && Math.random() < .01)) { if (this.degis(i)) this.aiDeg[i] = irnd(420, 900); }
    }
  }
  /* Kaybetmesi yazılmış maç (o.yenilmez = kazanacak taraf). Kazanacak tarafın canı hpMin'in altına inmez ve geri dolar;
     oyuncu kaçıp dursa bile vuruşlar zamanla sertleşir, 80 saniyede maç kendiliğinden biter. */
  yazgi() {
    const w = this.o.yenilmez, l = this.f[1 - w], f = this.f[w]; this.ft++;
    if (f.hp <= f.hpMin && this.ft - (this.yzN || -999) > 240) { this.yzN = this.ft; this.note(w, 'BANA MISIN DEMİYOR!'); }
    if (f.hp < 620 && f.s !== 'hit' && f.s !== 'fall') f.hp = Math.min(620, f.hp + 2.2);
    if (this.ft > 2400) f.S.atk *= 1.0005;
    if (this.ft > 4800 && !l.dead && l.h <= 0) { FX.spark(l.x, l.y - l.H * .7, 'heavy', 1.6); Audio2.sfx('hitX'); l.ko(-l.dir, {}); }
  }
  /* Zamanla işleyen hasar (Deniz'in süperi). f.kanser = { t: kalan kare, v: kare başına can }. Blok, zırh, kombo saymaz;
     raunt başında reset() temizler. Can biterse dövüşçü yere yığılır. */
  kanserTick(f) {
    const k = f.kanser; if (f.dead || --k.t <= 0) { f.kanser = null; return; }
    f.hp = Math.max(f.hpMin, f.hp - k.v); f.lagT = 10;
    if (k.t % 80 === 0 && !this.headless) { FX.word(f.x + rnd(-30, 30), f.y - f.H - 26, pick(['OF...', 'BİTMEDİ Mİ?', 'BAŞIM...', 'ALLAH’IM...', 'KANSER OLDUM']), { size: 32, life: 46, fill: ['#eaffc0', '#8ad03a'] }); f.flash = 3; }
    if (f.hp <= 0) { if (f.s === 'held') f.hp = 1; else f.ko(-f.dir, {}); }
  }
  fire(f, type, o) { const p = new Proj(this, f, type, o); if (f.s === 'special' && f.spN === 'su') p.sup = 1; this.proj.push(p); return p; }   // sup: süperden çıktı, bloklanamaz
  shake(v, t = 16) { if (Settings.shake) { this.sh = Math.max(this.sh * (this.shT > 0 ? 1 : 0), v); this.shT = Math.max(this.shT, t); this.shM = Math.max(t, 1); } }
  note(side, s) { this.notes.push({ side, s, t: 0 }); if (this.notes.length > 4) this.notes.shift(); }
  superFlash(f, name) { this.sf = { f, name, t: 0, dur: this.headless ? 2 : 56 }; Audio2.sfx('super'); FX.ring(f.x, f.y - f.H * .6, { r0: 200, r1: 20, col: '#ffe27a', life: 24, w: 16 }); }
  onKO(f) {
    if (this.phase === 'fight' && this.yedek(f.side)) {                   // takım arkadaşı ayakta: raunt bitmez
      if (!this.dus[f.side]) { this.dus[f.side] = 1; f.inv = 1e6; this.white = 5; this.slow = 40; Audio2.sfx('ko'); this.shake(14, 22); }
      return;
    }
    if (this.phase === 'fight') { this.phase = 'ko'; this.pt = 0; this.slow = 84; this.white = 6; Audio2.sfx('ko'); this.shake(18, 26); }
  }
  tick(bits, press) {
    this.t++;
    if (this.shT > 0) this.shT--; if (this.white > 0) this.white--;
    for (const n of this.notes) n.t++; while (this.notes.length && this.notes[0].t > 80) this.notes.shift();
    if (this.sf) {                     // süper girişi: dünya donar
      const s = this.sf, f = s.f; s.t++; f.t++;
      f.tp = f.poseOf({ py: 42, lean: -8, bend: -4, head: -6, nhx: -10, nhy: 18, fhx: 22, fhy: 17, nfx: -19, ffx: 17, ex: f.ch.id === 'ugur' ? 'fight' : 'shout' }); approachPose(f.p, f.tp, .2);
      if (!this.headless) { f.resolve(); f.hair(); FX.tick(); }
      if (s.t >= s.dur) { this.sf = null; if (this.ritimBasla) this.ritimBasla(f); }   // Fight bağlar: oyuncunun süperi ritim ekranını açar (ritim.js)
      return;
    }
    this.pt++;
    if (this.slow > 0) { this.slow--; if (this.slow % 3) return; }
    const F = this.f, live = this.phase === 'fight';
    for (let i = 0; i < 2; i++) {
      let b = live ? (bits ? bits[i] : 0) : 0, p = live ? (press ? press[i] : 0) : 0;
      if (this.ai[i]) { b = live ? this.ai[i].tick() : 0; p = b & ~(this.ai[i].last || 0); this.ai[i].last = b; }
      F[i].feed(b, p);
    }
    F[0].step(); F[1].step();
    if (live) for (const f of F) if (f.kanser) this.kanserTick(f);
    if (live && this.takim) this.takimTick(press);
    if (live && this.o.yenilmez !== undefined) this.yazgi();
    this.bodies();
    for (const p of this.proj) if (!p.dead) p.tick();
    this.hits();
    this.proj = this.proj.filter(p => !p.dead);
    if (!this.headless) { for (const f of F) { f.resolve(); if (f.hs <= 0) f.hair(); } }
    FX.tick();
    this.camera();
    this.flow();
  }
  bodies() {
    const [a, b] = this.f, L = 74, R = STAGE_W - 74, cl = this.cam.x + 52, cr = this.cam.x + VW - 52;
    const free = f => ['held', 'fall', 'down', 'throw'].includes(f.s);
    if (!free(a) && !free(b) && a.h < b.H * .72 && b.h < a.H * .72) {
      const mn = a.half + b.half, dx = b.x - a.x, d = Math.abs(dx);
      if (d < mn) { const s = dx === 0 ? (a.dir > 0 ? 1 : -1) : sgn(dx), k = (mn - d) / 2; a.x -= s * k; b.x += s * k; if (a.x < L) { b.x += L - a.x; } if (a.x > R) { b.x -= a.x - R; } if (b.x < L) { a.x += L - b.x; } if (b.x > R) { a.x -= b.x - R; } }
    }
    for (const f of this.f) { const lo = Math.max(L, cl), hi = Math.min(R, cr); f.wall = f.x <= lo + 1 ? -1 : f.x >= hi - 1 ? 1 : 0; f.x = clamp(f.x, lo, hi); }
  }
  hits() {
    const F = this.f, pend = [];
    for (let i = 0; i < 2; i++) {
      const a = F[i], d = F[1 - i], b = a.hb; if (!b || a.hs > 0 || !a.hitIds || a.hitIds.has(b.id)) continue;
      const r = a.toWorld(b);
      for (const h of d.hurt()) if (hitRect(r, h)) { pend.push([a, d, b, [(Math.max(r.x0, h.x0) + Math.min(r.x1, h.x1)) / 2, (Math.max(r.y0, h.y0) + Math.min(r.y1, h.y1)) / 2]]); break; }
    }
    for (const [a, d, b, at] of pend) {
      if (a.hitIds) a.hitIds.add(b.id);
      let k = d.x === a.x ? a.dir : sgn(d.x - a.x); if (b.id >= 80) k = sgn(d.x - a.x) || a.dir;
      const res = d.take(b, k, at, a, 'melee');
      if (a.mv || a.sp) a.conn = res === 'block' ? 1 : 2;
      if (d.wall && sgn(d.wall) === k && a.h <= 0 && a.s !== 'special') a.kb = -k * (b.kb || 6) * .85;
    }
    // mermiler
    for (const p of this.proj) {
      if (p.dead || p.cool > 0 || p.spent || p.hits <= 0) continue;
      const d = F[1 - p.o.side], r = p.box();
      for (const h of d.hurt()) if (hitRect(r, h)) {
        const at = [clamp(p.x, h.x0, h.x1), clamp(p.y, h.y0 + 10, h.y1 - 10)], res = d.take(p, p.back ? -p.dir : sgn(p.vx || 1) * p.dir, at, p.o, p);
        if (res === 'null') { p.hits = 1; p.onHit(d, true); if (!p.keep) p.kill(); } else p.onHit(d, res === 'block');
        break;
      }
    }
    for (let i = 0; i < this.proj.length; i++) for (let j = i + 1; j < this.proj.length; j++) {
      const p = this.proj[i], q = this.proj[j]; if (p.dead || q.dead || p.o === q.o || !p.solid || !q.solid) continue;
      if (hitRect(p.box(), q.box())) { const x = (p.x + q.x) / 2, y = (p.y + q.y) / 2; FX.spark(x, y, 'block', 1.3); Audio2.sfx('block'); for (const z of [p, q]) { z.hits--; z.cool = z.gap; } const hp = p.hits, hq = q.hits; if (hp <= 0 || !q.su && p.su === undefined) p.kill(); if (hq <= 0 || !p.su && q.su === undefined) q.kill(); }
    }
  }
  camera() {
    const [a, b] = this.f, d = Math.abs(a.x - b.x), c = this.cam;
    c.x = lerp(c.x, clamp((a.x + b.x) / 2 - VW / 2, 0, STAGE_W - VW), .16);
    c.z = lerp(c.z, this.phase === 'ko' && this.pt < 90 ? 1.16 : d < 420 ? 1.07 : 1, .06);
  }
  flow() {
    const F = this.f, n = this.pt;
    if (this.phase === 'intro') {
      if (n === 74) for (const f of F) if (f.s === 'intro') { f.endMove(); f.armBack(true); f.go('idle'); }
      if (n === 60) Audio2.say(this.last() ? 'Son raunt!' : ['Birinci raunt!', 'İkinci raunt!', 'Üçüncü raunt!', 'Dördüncü raunt!', 'Beşinci raunt!'][this.round - 1] || 'Son raunt!');
      if (n === 62) Audio2.sfx('gong');
      if (n === 118) { Audio2.say('Dövüş!'); Audio2.sfx('fight'); }
      if (n >= (this.headless ? 1 : 132) || this.headless) { this.phase = 'fight'; this.pt = 0; for (const f of F) if (f.s === 'intro') { f.endMove(); f.go('idle'); } }
    } else if (this.phase === 'fight') {
      if (this.o.training) { for (const f of F) { if (f.s === 'idle' && f.st > 40 && f.hp < f.hpMax) f.hp = f.lag = Math.min(f.hpMax, f.hp + 12); if (f.meter < 100) f.meter = Math.min(100, f.meter + .4); } }
      else if (--this.time <= 0) { this.time = 0; this.phase = 'time'; this.pt = 0; Audio2.say('Süre doldu!'); Audio2.sfx('gong'); }
      if (this.time > 0 && this.time < 11 * TSEC && this.time % TSEC === 0 && !this.o.training) Audio2.sfx('tick');
    } else if (this.phase === 'ko' || this.phase === 'time') {
      const T0 = this.headless ? 1 : this.phase === 'ko' ? 108 : 60;
      if (n >= T0 && !this.result) this.decide();
      if (n > T0 && this.result && this.result.w >= 0) {
        const w = F[this.result.w], l = F[1 - this.result.w];
        if (!this.posed && w.h <= 0 && ['idle', 'crouch'].includes(w.s)) { this.posed = 1; w.endMove(); w.go('win'); w.inv = 9; if (this.phase === 'time' && ['idle', 'crouch'].includes(l.s)) { l.endMove(); l.go('lose'); } }
      }
      if (n >= T0 + (this.headless ? 1 : 190)) { this.posed = 0; this.phase = 'done'; this.pt = 0; }
    }
  }
  last() { const [a, b] = this.f, R = this.o.rounds || 2; return this.round > 1 && (a.wins === R - 1 && b.wins === R - 1); }
  decide() {
    const [a, b] = this.f, R = this.o.rounds || 2; let w = -1;
    if (a.hp > b.hp) w = 0; else if (b.hp > a.hp) w = 1;
    const perfect = w >= 0 && !this.takim && this.f[w].hp >= this.f[w].hpMax;
    if (w >= 0) this.f[w].wins++; else if (a.wins < R - 1 && b.wins < R - 1) { a.wins++; b.wins++; }
    this.result = { w, perfect, ko: this.phase === 'ko' };
    Audio2.say(w < 0 ? 'Berabere!' : perfect ? 'Kusursuz!' : CH[this.f[w].ch.id].name.toLocaleLowerCase('tr') + ' kazandı!');
  }
  winner() { const R = this.o.rounds || 2; return this.f[0].wins >= R ? 0 : this.f[1].wins >= R ? 1 : -1; }
}

/* ================= YAPAY ZEKA ================= */
// rush: ileri atılan özel [ad, en az, en çok uzaklık], near: yakın dövüş özeli, sup: süper menzili
const AIP = {
  mete: { aa: 'sp2', sup: [120, 700] },
  omar: { near: ['sp2', 90, 205], sup: [100, 700] },
  anil: { rush: ['sp2', 120, 300], sup: [60, 900] },
  bora: { rush: ['sp2', 110, 270], sup: [150, 900], keep: 1 },
  ilker: { rush: ['sp1', 90, 290], rush2: ['sp2', 230, 540], sup: [120, 620] },
  ugur: { rush: ['sp1', 150, 430], near: ['sp2', 60, 170], sup: [60, 215] },
  sezer: { near: ['sp2', 100, 225], sup: [120, 620] },
};
class AI {
  constructor(W, side, lvl) { this.W = W; this.side = side; this.L = lvl; this.q = []; this.wait = 20; this.key = ''; this.gd = null; this.r = AIP[W.f[side].ch.id]; }
  push(b, n = 1, c) { this.q.push({ b, n, c }); return this; }
  // komut -> bit: F ileri, B geri, D aşağı, U yukarı + düğme adları
  bits(s) {
    const m = this.W.f[this.side]; let v = 0;
    for (const k of s.split('+')) v |= k === 'F' ? (m.dir > 0 ? B_RT : B_LT) : k === 'B' ? (m.dir > 0 ? B_LT : B_RT) : k === 'D' ? B_DN : k === 'U' ? B_UP : ACT[k] || 0;
    return v;
  }
  tick() {
    const W = this.W, m = W.f[this.side], o = m.opp, L = this.L, d = Math.abs(o.x - m.x), R = Math.random;
    if (['dizzy', 'laugh'].includes(m.s)) return W.t % 7 < 3 ? B_LP : 0;
    const free = m.s === 'idle' || m.s === 'crouch' || m.s === 'block';
    // --- tehdit algısı: her tehdit için bir kez zar atılır
    const p = W.proj.find(p => p.o !== m && !p.dead && !p.spent && Math.abs(p.x - m.x) < Math.abs(p.vx) * 24 + p.w / 2 + 30 && (m.x - p.x) * (p.back ? -p.dir : p.dir) > -40);
    const mel = (o.s === 'attack' && o.st <= (o.mv ? o.mv.su + o.mv.ac : 9)) || (o.s === 'special' && !o.sp.proj);
    const key = p ? 'p' + p.id : mel && d < 300 ? 'a' + (W.t - o.st) : '';
    if (key && key !== this.key) {
      this.key = key; const r = R(), pb = lerp(.12, .9, L);
      if (p ? p.sup : o.s === 'special' && o.spN === 'su') { if (r < pb * .7 && free) { this.q = []; this.push(d < 260 ? 'U+F' : 'U', 3); } this.gd = null; }   // süper bloklanamaz: üstünden atlamayı dener
      else if (p && r < pb) {
        if (!p.su && R() < .42 && d > 170 && free && p.h < 160) { this.q = []; this.push(d > 330 ? 'U+F' : 'U', 3).push(R() < .7 && d < 460 ? 'hk' : '', 2); this.gd = null; }
        else this.gd = { t: 34 + (p.su ? 60 : 0), low: p.lvl === 'l' || R() < .3 };
      } else if (!p && r < pb && free) { const lv = o.mv && o.mv.lvl; this.gd = { t: 15 + (o.s === 'special' ? 40 : 0), low: lv === 'l' ? R() < lerp(.3, .96, L) : lv === 'h' ? R() > lerp(.4, .94, L) : R() < .5 }; }
    }
    if (this.gd) { if (--this.gd.t <= 0 || (!key && m.s !== 'block' && this.gd.t < 24)) this.gd = null; else if (free) { this.q = []; return this.bits(this.gd.low ? 'D+B' : 'B'); } }
    // --- sıradaki komutlar
    if (this.q.length) {
      const s = this.q[0];
      if (s.c && !s.c(m, o)) { this.q = []; return 0; }
      const v = this.bits(typeof s.b === 'function' ? s.b() : s.b); if (--s.n <= 0) this.q.shift(); return v;
    }
    if (m.s === 'air') { if (m.vy < 2 && d < 190 && !this.ja) { this.ja = 1; if (R() < lerp(.4, .95, L)) return this.bits(R() < .6 ? 'hk' : 'hp'); } return 0; }
    this.ja = 0;
    if (!free) return 0;
    if (o.s === 'down' || o.s === 'getup') { if (d > 210) return this.bits('F'); if (this.wait-- > 0) return this.bits(R() < .02 ? 'B' : ''); }
    // --- havadan gelene karşı
    if (o.h > 70 && o.vy < 3 && d < 200 && o.s !== 'fall' && this.aaK !== W.t - o.st) { this.aaK = W.t - o.st; if (R() < lerp(.08, .85, L)) { const a = this.r.aa; this.push(a ? 'D' : 'D', 1).push(a ? 'D+sp' : 'D+hp', 2); return 0; } }
    if (--this.wait > 0) return this.idleMove(d, o);
    this.wait = Math.round(lerp(30, 7, L) * rnd(.6, 1.4));
    if (m.en < EN.special && R() < lerp(.25, .75, L)) { if (d < 230) this.go('B', irnd(12, 26)); else this.wait = irnd(10, 24); return 0; }   // yorulunca soluklanır
    this.think(m, o, d);
    return 0;
  }
  idleMove(d, o) { if (this.mvT > 0) { this.mvT--; return this.bits(this.mvD); } return 0; }
  go(b, n) { this.mvD = b; this.mvT = n; this.wait = Math.min(this.wait, n); }
  combo(m, near) {
    const L = this.L, hit = f => f.conn > 0, sp = () => { const r = this.r; if (m.meter >= 100 && r.sup[0] < 170 && Math.random() < .8) return 'su'; if (m.ch.id === 'mete') return Math.random() < .5 ? 'D+sp' : 'sp'; if (m.ch.id === 'ilker') return Math.random() < .6 ? 'sp' : 'D+sp'; if (r.rush || r.near) return Math.random() < .7 ? 'D+sp' : 'sp'; return 'sp'; };
    if (Math.random() < lerp(.15, .95, L)) {
      const k = Math.random();
      if (k < .45) this.push('D+lk', 2).push('D', 5).push('D+lp', 2, hit).push('D', 5, hit).push(sp, 2, hit);
      else if (k < .75) this.push('hp', 2).push('', 8).push(sp, 2, hit);
      else this.push('lp', 2).push('', 5).push('lp', 2, hit).push('', 5, hit).push('lk', 2, hit).push('', 5, hit).push(sp, 2, hit);
    } else this.push(pick(['lp', 'lk', 'hp', 'D+lk', 'hk']), 2);
  }
  think(m, o, d) {
    const L = this.L, R = Math.random, r = this.r, reach = m.half + o.half, inr = (a, k = 1) => a && d >= a[1] && d <= a[2] && R() < k;
    const stunned = o.s === 'dizzy' || o.s === 'laugh', rec = (o.s === 'attack' && o.mv && o.st > o.mv.su + o.mv.ac) || (o.s === 'special' && o.spT > 24);
    // süper
    if (m.meter >= 100 && d >= r.sup[0] && d <= r.sup[1] && o.s !== 'down' && o.h <= 0 && R() < (stunned || rec ? lerp(.4, .95, L) : lerp(.05, .2, L))) { this.push('su', 2); return; }
    if (stunned || (rec && R() < lerp(.2, .9, L))) { if (d > reach + 60) { this.go('F', 6); this.wait = 2; return; } this.combo(m); return; }
    if (d > 440) {
      const k = R(); const pr = m.mvs.sp1.proj && m.canSpecial('sp1');
      if (pr && k < (r.keep ? .5 : .34)) this.push('sp', 2);
      else if (inr(r.rush2, .4)) this.push('D+sp', 2);
      else if (k < .82) this.go('F', irnd(14, 34)); else if (k < .92) this.push('U+F', 3).push('', 2); else this.go('B', irnd(8, 18));
    } else if (d > reach + 70) {
      const k = R();
      if (inr(r.rush, .3)) this.push(r.rush[0] === 'sp1' ? 'sp' : 'D+sp', 2);
      else if (inr(r.rush2, .28)) this.push('D+sp', 2);
      else if (inr(r.near, .34)) this.push('D+sp', 2);
      else if (k < .15 && m.mvs.sp1.proj) this.push('sp', 2);
      else if (k < .32) this.push('U+F', 3).push('', 2);
      else if (k < .52 && d < reach + 130) this.push(pick(['hk', 'D+hk', 'hk', 'lk']), 2);
      else if (k < .86) this.go('F', irnd(6, 20)); else this.go('B', irnd(8, 20));
    } else {
      const k = R();
      if (k < .42) this.combo(m);
      else if (k < .54 && d < reach + 18 && o.throwable()) this.push(R() < .5 ? 'bl+hp' : 'B+bl+hp', 2);
      else if (k < .66) this.push('D+hk', 2);
      else if (inr(r.near, .5)) this.push('D+sp', 2);
      else if (k < .76) this.push(pick(['hp', 'hk']), 2);
      else if (k < .86) this.go('B', irnd(10, 26));
      else if (k < .92) this.push(pick(['U+B', 'U', 'U+F']), 3).push('', 2);
      else this.go('D+B', irnd(10, 24));
    }
  }
}
