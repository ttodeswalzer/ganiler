'use strict';
/* GANİLER — sahneler: kapak, menüler, seçim ekranları, maç, turnuva */

const LV = [.12, .38, .68, .95], LVN = ['ÇAYLAK', 'NORMAL', 'ZOR', 'GANİ'], CPUD = [.65, .85, 1, 1.1];

const Game = {
  scene: null, stack: [], next: null, tr: null, t: 0,
  go(fn) { if (this.next) return; this.next = fn; this.tr = { t: 0 }; },
  push(s) { this.stack.push(s); }, pop() { const s = this.stack.pop(); if (s && s.leave) s.leave(); },
  tick() {
    this.t++;
    if (this.tr) {
      if (++this.tr.t === 13) { while (this.stack.length) this.pop(); if (this.scene && this.scene.leave) this.scene.leave(); const f = this.next; this.scene = f(); this.next = null; }
      if (this.tr && this.tr.t > 27) this.tr = null;
      if (this.next) return;
    }
    (this.stack[this.stack.length - 1] || this.scene).tick();
  },
  draw(c) {
    this.scene.draw(c); for (const s of this.stack) s.draw(c);
    if (this.tr) { // çapraz perde
      const q = this.tr.t < 13 ? easeOut(this.tr.t / 13) : 1 + easeIn((this.tr.t - 13) / 14), W = VW + 420;
      for (const [o, col] of [[0, '#ffd21e'], [34, '#d81a2a'], [70, '#05051a']]) { const a = q <= 1 ? -420 : (q - 1) * (W + 420) - 420, b = q <= 1 ? -420 + q * (W + 420) - o : VW + 420; const x0 = a + (q > 1 ? o : 0); if (b > x0) fillPoly(c, col, [x0, 740, x0 + 300, -20, b + 300, -20, b, 740]); }
    }
  },
};
// Haritalar ağır: menüdeyken boş zamanlarda tek tek hazırlanır
const Warm = { q: MAPS.slice(), t: 0, tick() { if (this.q.length && ++this.t % 50 === 0) { const m = this.q.shift(); if (!STAGES[m].L) STAGES[m].L = STAGES[m].build(); } } };
const mkStage = (m, out) => new Stage(m, out);

/* ================= KAPAK ================= */
let _line = null;
function lineup() {
  if (_line) return _line;
  const order = [['bigo', 58, 8], ['neydi', 156, 14], ['deniz', 246, 22], ['ugur', 334, 14], ['sezer', 424, 2], ['omar', 526, -8], ['ilker', 646, -18], ['mete', 770, -8], ['bora', 872, 2], ['anil', 962, 16], ['can', 1058, 10], ['kasket', 1150, 6], ['remi', 1236, 4]];
  const ps = { kasket: { ...P.stand, lean: -3, head: 6, nhx: 8, nhy: 22, fhx: 21, fhy: -4, ft: 'point', ex: 'flat' }, neydi: { ...P.stand, head: 8, nhx: 6, nhy: 22, fhx: 11, fhy: -21, ft: 'open', ex: 'saskin' }, ugur: { ...P.stand, ex: 'fight' }, sezer: { nhx: 4, nhy: 26, fhx: 20, fhy: -22, ft: 'open', ex: 'smile' }, omar: { lean: -6, head: -8, ex: 'laugh', nhx: 6, nhy: 21, nt: 'open', fhx: 24, fhy: 6 }, can: { ...P.stand, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'smirk' }, mete: { py: 46, lean: -4, nhx: -14, nhy: 14, fhx: 27, fhy: -4, ex: 'fight', nfx: -17, ffx: 16 }, ilker: { py: 45, lean: -4, nhx: -21, nhy: -25, fhx: 22, fhy: 20, ex: 'shout' }, bora: { py: 48, lean: -3, nhx: -4, nhy: 24, fhx: 18, fhy: -27, ft: 'horns', ex: 'shout' }, anil: { py: 46, lean: 2, nhx: 9, nhy: 12, fhx: 24, fhy: 3, ex: 'shout' }, bigo: { ...P.stand, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'smirk' }, remi: { ...P.stand, fhx: 18, fhy: -26, ft: 'horns', ex: 'flat' }, deniz: { ...P.stand, nhx: 8, nhy: 12, fhx: 24, fhy: -8, nt: 'open', ft: 'open', ex: 'laugh' } };
  const mk = f => { const k = mkCanvas(1280 * PRS, 470 * PRS), c = k.getContext('2d'); c.scale(PRS, PRS); f(c); return k; };
  const col = mk(c => { for (const i of [0, 12, 1, 11, 2, 10, 3, 9, 4, 8, 5, 7, 6]) { const [id, x, y] = order[i], a = new Actor(CH[id], 0); a.U *= 1.08; a.dir = i > 6 ? -1 : 1; a.x = x; a.y = 448 + y; a.pose(mkPose(CH[id].idle, ps[id]), 1); a.resolve(); a.hair(true); for (let q = 0; q < 50; q++) a.hair(); a.blink = 99; if (id === 'ilker') a.mid = holdAxe(.12); a.glow = id === 'mete' ? 1 : 0; a.draw(c); } });
  const fill = q => mk(c => { c.drawImage(col, 0, 0, 1280, 470); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = q; c.fillRect(0, 0, 3000, 3000); });
  return _line = { col, sil: fill('#0a0620'), rim: fill('#ff7a3a') };
}
const startTxt = () => Input.isTouch ? 'BAŞLAMAK İÇİN DOKUN' : document.hasFocus() ? 'BAŞLAMAK İÇİN BİR TUŞA BAS' : 'BAŞLAMAK İÇİN TIKLA';
class Title {
  constructor(quick) { this.t = quick ? 70 : 0; this.idle = 0; Input.solo = true; Audio2.music('title'); lineup(); logo(); STAGES.kadikoy.L || (STAGES.kadikoy.L = STAGES.kadikoy.build()); }
  tick() {
    this.t++; this.idle++; Warm.tick(); if (this.t === 16) Audio2.sfx('slam'); if (this.t === 62) Audio2.sfx('gong');
    if (Input.any) { this.idle = 0; if (this.t < 60) this.t = 60; else { Audio2.sfx('start'); Audio2.voice('omar', 'laugh'); Game.go(() => new Menu()); } }
    if (this.idle > 1150) { const a = pick(IDS), b = pick(IDS.filter(i => i !== a)); Game.go(() => new Fight({ a, b, map: pick(MAPS), mode: 'demo' })); }
  }
  draw(c) {
    const t = this.t, L = STAGES.kadikoy.L, cam = { x: 300 + Math.sin(t * .004) * 200 }, F = lineup(), lit = clamp((t - 60) / 14, 0, 1);
    L.sky.draw(c, cam); L.far.draw(c, cam); L.hay.draw(c, cam); c.fillStyle = vgrad(c, 0, VH, 'rgba(14,6,50,.62)', 'rgba(60,8,50,.34)', 'rgba(8,2,30,.92)'); c.fillRect(-20, -20, VW + 40, VH + 40);
    c.save(); c.globalAlpha = .1; c.globalCompositeOperation = 'lighter'; bgRays2(c, t, 640, 230); c.restore();
    c.drawImage(F.rim, -5, 262, 1290, 470); c.drawImage(F.sil, 0, 262, 1280, 470); if (lit > 0) { c.globalAlpha = lit; c.drawImage(F.col, 0, 262, 1280, 470); c.globalAlpha = 1; }
    c.fillStyle = vgrad(c, 560, VH, 'rgba(8,2,30,0)', 'rgba(8,2,30,.9)'); c.fillRect(-20, 560, VW + 40, 180);
    const u = clamp(t / 16, 0, 1), k = lerp(5, 1, easeIn(u)), K = logo(), sh = t > 16 && t < 30 ? (30 - t) * .8 : 0;
    c.save(); c.translate(VW / 2 + rnd(-sh, sh), 172 + rnd(-sh, sh)); c.scale(k * .98, k * .98); c.globalAlpha = Math.min(1, u * 1.4); put(c, K, -450, -165); c.restore();
    if (t > 60 && t < 74) { c.fillStyle = `rgba(255,255,255,${1 - (t - 60) / 14})`; c.fillRect(-20, -20, VW + 40, VH + 40); }
    if (t > 74 && t % 56 < 38) big(c, startTxt(), VW / 2, 640, 46, { fill: ['#fff', '#ffe89a'], sw: 9, sw2: 0, st2: null });
    lab(c, 'KREDİ 01', VW - 40, 700, 22, '#ffe23a', { al: 'right' }); lab(c, '© 2026 GANİLER', 40, 700, 20, '#c8d4f4', { al: 'left' });
  }
}
function bgRays2(c, t, x, y) { c.fillStyle = '#ffb45a'; for (let i = 0; i < 16; i++) { const q = i / 16 * TAU + t * .003; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(q) * 1300, y + Math.sin(q) * 1300); c.lineTo(x + Math.cos(q + .19) * 1300, y + Math.sin(q + .19) * 1300); c.fill(); } }

/* ================= ANA MENÜ ================= */
class Menu {
  constructor(sub) {
    this.t = 0; Input.solo = true; Audio2.music('title');
    const main = new List([
      { s: 'HİKÂYE', d: 'Sezer’in sevgilisi kaçırıldı. Ganiler semt semt onu arıyor. Küfür içerir.', f: () => Game.go(() => new HikayeMenu()) },
      { s: 'TEK OYUNCU', d: 'Turnuva ya da tek maç. Rakip bilgisayar.', f: () => this.set(solo) },
      { s: 'İKİ OYUNCU', d: Input.isTouch ? 'İkinci oyuncu için klavye ya da oyun kolu bağlamak gerekir.' : 'Aynı klavyede ya da oyun kollarıyla karşılıklı kapışın.', f: () => Game.go(() => new Select('two')) },
      { s: 'ANTRENMAN', d: 'Süre yok, can bitmez. Hareketleri burada çalış.', f: () => Game.go(() => new Select('train')) },
      { s: 'HAREKET LİSTESİ', d: 'Herkesin özel gücü, canlı gösterimli.', f: () => Game.push(new Moves()) },
      { s: 'AYARLAR', d: 'Zorluk, raunt, ses ve tuşlar.', f: () => Game.push(new Options()) },
    ], { x: 96, y: 304, h: 64, w: 430, z: 45 });
    const solo = new List([
      { s: 'TURNUVA', d: 'On rakibi sırayla yen, kupayı al. Haritalar arasında gezersin.', f: () => Game.go(() => new Select('arcade')) },
      { s: 'SERBEST DÖVÜŞ', d: 'Rakibini ve haritanı kendin seç.', f: () => Game.go(() => new Select('free')) },
      { s: 'GERİ', d: 'Ana menü.', f: () => this.set(main) },
    ], { x: 96, y: 372, h: 70, w: 430, z: 48 });
    this.main = main; this.L = sub ? solo : main; this.k = irnd(0, 6); this.next();
  }
  set(l) { this.L = l; l.t = 0; this.sl = 0; Audio2.sfx('ok'); }
  next() { this.k = (this.k + 1) % IDS.length; const id = IDS[this.k]; this.sh = new Show(id, 0, -1, 1.72); this.st = 0; }
  tick() {
    this.t++; this.st++; Warm.tick(); Audio2.mute = 1; this.sh.tick(); Audio2.mute = 0; if (this.st === 210) this.sh.win = 1; if (this.st > 430) this.next();
    if (Input.menu.back) { if (this.L !== this.main) { this.set(this.main); } else { Audio2.sfx('back'); Game.go(() => new Title(1)); } return; }
    const q = this.L.tick(); if (q) { if (q.s !== 'TEK OYUNCU' && q.s !== 'GERİ') Audio2.sfx('ok'); q.f(); }
  }
  draw(c) {
    const id = IDS[this.k], u = easeOut(clamp(this.st / 16, 0, 1)); bgMenu(c, this.t, ACC[id], ACC2[id]);
    c.save(); c.translate(960, 0); fillPoly(c, 'rgba(255,255,255,.08)', [-180, 740, 90, -20, 300, -20, 30, 740]); c.restore();
    txt(c, CH[id].name, 1250 + (1 - u) * 300, 604, 128, { it: 1, al: 'right', fill: 'rgba(255,255,255,.16)', max: 760 });
    this.sh.draw(c, 950 + (1 - u) * 420, 640); big(c, CH[id].name, 1230 + (1 - u) * 300, 588, 62, { al: 'right', max: 460 }); lab(c, CH[id].about, 1230 + (1 - u) * 300, 636, 22, '#fff', { al: 'right', max: 620 });
    c.save(); c.translate(330, 128); c.scale(.62, .62); put(c, logo(), -450, -165); c.restore();
    this.L.draw(c); hint(c, this.L.it[this.L.i].d);
  }
}

/* ================= KARAKTER SEÇİMİ ================= */
class Select {
  constructor(mode, keep) {
    this.mode = mode; this.t = 0; this.cur = keep ? keep.map(i => IDS.indexOf(i)) : [0, 4]; this.ok = [0, 0]; this.pal = [0, 0]; this.ph = 0; this.done = 0; this.sh = [null, null]; this.tm = [0, 0];
    this.solo = mode !== 'two'; Input.solo = this.solo; Audio2.music('select'); this.need = mode === 'arcade' ? 1 : 2; this.refresh(0); if (mode === 'two') this.refresh(1);
  }
  // 7 sütun x 2 satır; IDS.length'inci hücre RASTGELE. 13'ten fazla karakter olursa burası ve mv değişmeli
  cell(i) { return [388 + (i % 7) * 72.4, 404 + Math.floor(i / 7) * 124, 67, 118]; }
  refresh(p) { const id = IDS[this.cur[p]]; this.sh[p] = id ? new Show(id, 0, p ? -1 : 1, 1.5) : null; this.tm[p] = 0; }
  mv(p, dx, dy) { const i = this.cur[p], x = (i % 7 + dx + 7) % 7, y = (Math.floor(i / 7) + dy + 2) % 2; let n = y * 7 + x; if (n > IDS.length) n = dx > 0 ? 7 : IDS.length; if (n !== i) { this.cur[p] = n; this.refresh(p); Audio2.sfx('move'); } }
  alt(b) { return Input.padBits & b ? b & B_HP : b & (B_LK | B_HK); }   // kolda A onay, Y ikinci renk
  pickc(p, alt) {
    if (this.cur[p] === IDS.length) { const o = this.ok[1 - p] ? this.cur[1 - p] : -1; this.cur[p] = pick(IDS.map((_, i) => i).filter(i => i !== o)); this.refresh(p); }
    const id = IDS[this.cur[p]]; let q = alt ? 1 : 0; if (this.ok[1 - p] && this.cur[1 - p] === this.cur[p] && this.pal[1 - p] === q) q = 1 - q;
    this.pal[p] = q; this.ok[p] = 1; this.sh[p] = new Show(id, q, p ? -1 : 1, 1.5); this.sh[p].win = 1; this.tm[p] = 40; Audio2.sfx('pickc'); Audio2.voice(id, id === 'bora' || id === 'remi' ? 'growl' : id === 'deniz' ? 'laf' : id === 'omar' ? 'laughBig' : id === 'ilker' ? 'roar' : 'shout'); Audio2.say(CH[id].name.toLocaleLowerCase('tr'));
  }
  tick() {
    this.t++; Warm.tick(); this.tm[0]++; this.tm[1]++; for (const s of this.sh) if (s) s.tick();
    const m = Input.menu, M = Input.mouse;
    if (this.done) { if (--this.done === 0) this.fin(); return; }
    if (m.back) { Audio2.sfx('back'); if (this.ok[1]) { this.ok[1] = 0; this.refresh(1); } else if (this.ok[0]) { this.ok[0] = 0; this.ph = 0; if (this.solo) this.sh[1] = null; this.refresh(0); } else Game.go(() => new Menu(this.mode === 'free' || this.mode === 'arcade')); return; }
    if (this.solo) {
      const p = this.ph; if (m.left) this.mv(p, -1, 0); if (m.right) this.mv(p, 1, 0); if (m.up) this.mv(p, 0, -1); if (m.down) this.mv(p, 0, 1);
      let hit = -1; for (let i = 0; i <= IDS.length; i++) if ((M.moved || M.click) && inR(M, this.cell(i))) hit = i; if (hit >= 0 && hit !== this.cur[p]) { this.cur[p] = hit; this.refresh(p); Audio2.sfx('move'); }
      const b = Input.press[0], alt = this.alt(b); if (m.ok || (b & B_HK) || (M.click && hit >= 0)) { this.pickc(p, alt); if (p === 0 && this.need === 2) { this.ph = 1; if (this.cur[1] === this.cur[0]) this.cur[1] = (this.cur[0] + 4) % IDS.length; this.refresh(1); } else this.done = 64; }
    } else {
      for (let p = 0; p < 2; p++) {
        if (this.ok[p]) continue; const b = Input.press[p]; if (b & B_LT) this.mv(p, -1, 0); if (b & B_RT) this.mv(p, 1, 0); if (b & B_UP) this.mv(p, 0, -1); if (b & B_DN) this.mv(p, 0, 1);
        if (b & (B_LP | B_HP | B_LK | B_HK | B_SP | B_SU | B_ST) || (p === 0 && (Input.codes.has('Enter') || Input.codes.has('Space'))) || (p === 1 && Input.codes.has('NumpadEnter'))) this.pickc(p, this.alt(b));
      }
      if (M.click) { const p = this.ok[0] ? 1 : 0; for (let i = 0; i <= IDS.length; i++) if (!this.ok[p] && inR(M, this.cell(i))) { this.cur[p] = i; this.refresh(p); this.pickc(p, 0); } }
      if (this.ok[0] && this.ok[1]) this.done = 70;
    }
  }
  fin() {
    const a = IDS[this.cur[0]], b = IDS[this.cur[1]], pa = this.pal[0], pb = this.pal[1], mode = this.mode;
    if (mode === 'arcade') Game.go(() => new Ladder(new Cup(a, pa))); else Game.go(() => new MapSel({ a, b, pa, pb, mode, p2: mode === 'two' }));
  }
  side(c, p, id) {
    const R = p, x = R ? 1090 : 190, u = easeOut(clamp(this.tm[p] / 12, 0, 1)), col = R ? '#2a6ae0' : '#e02a2a';
    c.save(); c.beginPath(); c.rect(R ? 894 : -60, 0, 446, 656); c.clip(); const g = c.createLinearGradient(R ? VW : 0, 0, R ? 900 : 380, 0); g.addColorStop(0, alpha(id ? ACC[id] : '#5a6080', .85)); g.addColorStop(1, alpha(id ? ACC2[id] : '#1a2040', 0)); c.fillStyle = g; c.fillRect(R ? 894 : -60, 0, 446, 660);
    if (this.sh[p]) this.sh[p].draw(c, x + (R ? 1 : -1) * (1 - u) * 260, 640); else if (this.cur[p] === IDS.length) txt(c, '?', x, 380, 380, { it: 1, fill: 'rgba(0,0,0,.5)', st: 'rgba(255,255,255,.5)', sw: 6 }); c.restore();
    const nm = id ? CH[id].name : 'RASTGELE', nx = R ? VW - 26 : 26, al = R ? 'right' : 'left'; big(c, nm, nx, 612, nm.length > 7 ? 56 : 72, { al, max: 350 }); if (id) lab(c, CH[id].nick, nx, 654, 23, '#ffe23a', { al, max: 350 });
    txt(c, R ? (this.mode === 'two' ? '2P' : this.mode === 'train' ? 'KUKLA' : 'CPU') : '1P', nx, 104, 40, { it: 1, al, fill: '#fff', st: col, sw: 10 }); if (this.ok[p] && this.t % 24 < 16) txt(c, 'HAZIR!', R ? VW - 190 : 190, 520, 54, { it: 1, fill: '#fff', st: col, sw: 12, st2: '#fff', sw2: 18, rot: -.08 });
  }
  info(c, id, x, w, col) {
    const y = 96; panel(c, x, y, w, 284, { ol: col }); if (!id) { txt(c, '?', x + w / 2, y + 140, 160, { it: 1, fill: '#ffe23a', st: '#05051a', sw: 14 }); lab(c, 'KADER SEÇSİN', x + w / 2, y + 250, 24); return; }
    const C = CH[id], n = w < 300, S = STATS[id]; lab(c, `${C.cm} CM   ${C.kg} KG`, x + w / 2, y + 26, n ? 20 : 23, '#ffe23a', { max: w - 24 }); if (!n) lab(c, C.build, x + w / 2, y + 52, 19, '#c8d4f4', { max: w - 24 });
    ['GÜÇ', 'HIZ', 'SAVUNMA', 'ENERJİ'].forEach((s, i) => { const Y = y + (n ? 50 : 74) + i * (n ? 21 : 22), val = [powBar(C), S.bars[0], S.bars[1], clamp(Math.round(enMaxOf(C) / 12), 1, 10)][i], bx0 = x + (n ? 92 : 132), bw = w - (n ? 108 : 156); lab(c, s, x + 16, Y, n ? 15 : 18, '#fff', { al: 'left' }); for (let j = 0; j < 10; j++) { c.fillStyle = j < val ? ['#ff5a3a', '#3ad0ff', '#5ae07a', '#ffd21e'][i] : 'rgba(255,255,255,.14)'; const q = bw / 10; fillPoly(c, c.fillStyle, [bx0 + j * q + 3, Y - 8, bx0 + (j + 1) * q, Y - 8, bx0 + (j + 1) * q - 3, Y + 7, bx0 + j * q, Y + 7]); } });
    const m = MOVES[id], Y = y + (n ? 138 : 163); lab(c, 'ÖZEL GÜÇ', x + w / 2, Y, n ? 16 : 19, '#7adcff'); txt(c, m.sp1.name, x + w / 2, Y + 27, n ? 23 : 32, { it: 1, fill: GOLD, st: '#05051a', sw: 6, max: w - 24 }); c.save(); const l = wrap(c, m.sp1.desc, w - 34, n ? 15 : 18); l.slice(0, 3).forEach((s, i) => lab(c, s, x + w / 2, Y + 54 + i * (n ? 18 : 21), n ? 15 : 18, '#fff', { sw: 0, st: null })); c.restore(); lab(c, 'SÜPER: ' + m.su.name, x + w / 2, y + 264, n ? 15 : 18, '#ffb0a0', { max: w - 20 });
  }
  draw(c) {
    bgMenu(c, this.t, '#2448c0', '#0a1040'); const id = this.cur.map(i => IDS[i]), two = this.mode === 'two' || this.ph === 1;
    this.side(c, 0, id[0]); if (this.sh[1] || this.ph === 1 || !this.solo) this.side(c, 1, id[1]); else { txt(c, 'VS', 1090, 360, 190, { it: 1, fill: 'rgba(255,255,255,.08)' }); if (this.mode === 'arcade') { lab(c, `${IDS.length - 1} RAKİP`, 1090, 330, 44, '#ffe23a', { it: 1, w: 900 }); lab(c, '1 KUPA', 1090, 384, 44, '#fff', { it: 1, w: 900 }); } }
    big(c, this.ph === 1 ? (this.mode === 'train' ? 'KUKLANI SEÇ' : 'RAKİBİNİ SEÇ') : 'DÖVÜŞÇÜNÜ SEÇ', VW / 2, 46, 52);
    if (!this.solo) { this.info(c, id[0], 392, 242, '#ff4a3a'); this.info(c, id[1], 646, 242, '#4fb0ff'); } else this.info(c, id[this.ph], 392, 496, this.ph ? '#4fb0ff' : '#ff4a3a');
    for (let i = 0; i <= IDS.length; i++) {
      const [x, y, w, h] = this.cell(i), k = IDS[i]; c.fillStyle = '#05051a'; c.fillRect(x - 3, y - 3, w + 6, h + 6); c.fillStyle = k ? vgrad(c, y, y + h, ACC[k], ACC2[k]) : vgrad(c, y, y + h, '#4a5488', '#1a2050'); c.fillRect(x, y, w, h); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      const sel = [0, 1].some(p => this.cur[p] === i && (p === 0 || two)); if (k) { put(c, portrait(k, 0, 95, 118, 1.4, { ex: sel ? (this.ok[0] && this.cur[0] === i ? 'shout' : 'smirk') : 'fight', cy: .56 }), x - 14, y); if (!sel) { c.fillStyle = 'rgba(8,8,50,.34)'; c.fillRect(x, y, w, h); } } else txt(c, '?', x + w / 2, y + h / 2 + 4, 92, { it: 1, fill: '#ffe23a', st: '#05051a', sw: 10 });
      c.restore(); c.strokeStyle = '#c8d4f4'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
    }
    for (let p = 0; p < 2; p++) { if (p && !two) continue; const [x, y, w, h] = this.cell(this.cur[p]), col = p ? '#2a8aff' : '#ff2a2a', g = this.ok[p] ? 0 : Math.sin(this.t * .22) * 2.5, same = two && this.cur[0] === this.cur[1], q = same && p ? 6 : 0; c.lineWidth = 8; c.strokeStyle = '#fff'; c.strokeRect(x - g + q, y - g + q, w + g * 2 - q * 2, h + g * 2 - q * 2); c.lineWidth = 5; c.strokeStyle = this.ok[p] || this.t % 12 < 8 ? col : '#ffe23a'; c.strokeRect(x - g + q, y - g + q, w + g * 2 - q * 2, h + g * 2 - q * 2); const L = p ? (this.mode === 'two' ? '2P' : 'CPU') : '1P'; txt(c, L, p ? x + w - 6 : x + 6, p ? y + h - 4 : y + 6, 28, { it: 1, al: p ? 'right' : 'left', fill: '#fff', st: col, sw: 8 }); }
    hint(c, Input.isTouch ? 'Dövüşçüye dokun, seçilsin' : this.solo ? 'YÖN TUŞLARI: seç     ENTER / YUMRUK: onayla     TEKME: ikinci renk     ESC: geri' : `1P: ${kl(0, 'up')} ${kl(0, 'left')} ${kl(0, 'down')} ${kl(0, 'right')} + ${kl(0, 'lp')}      2P: OKLAR + ${kl(1, 'lp')} / ${keyLabel(Settings.keys[1].lp[1])}      TEKME: ikinci renk      ESC: geri`);
  }
}

/* ================= HARİTA SEÇİMİ ================= */
const _thumb = {};
function thumb(m) { if (_thumb[m]) return _thumb[m]; const k = mkCanvas(284 * PRS, 160 * PRS), c = k.getContext('2d'), s = 284 / VW * PRS; c.scale(s, s); const S = new Stage(m, IDS); S.t = 260; S.crowd.l = S.crowd.l.slice(0, 6); if (S.o) S.o = S.o.map((_, i) => i % 3 ? 0 : .8); S.back(c, { x: { kadikoy: 330, grange: 300, modsan: 300, camsan: 300, uskudar: 260, yenidogan: 260, havacilar: 380, kule: 310, ankara: 300, batum: 330 }[m] }); S.front(c, { x: 310 }); k.w = 284; k.h = 160; return _thumb[m] = k; }
class MapSel {
  constructor(o) { this.o = o; this.t = 0; this.i = Math.max(0, MAPS.indexOf(o.map || HOME[o.b])); this.S = {}; this.done = 0; Input.solo = true; Audio2.music('select'); this.ct = 0; }
  st(m) { return this.S[m] || (this.S[m] = mkStage(m, [this.o.a, this.o.b])); }
  // son hücre (i === MAPS.length) RASTGELE
  cell(i) { const n = MAPS.length + 1, a = Math.min(250, 1244 / n); return [640 - a * n / 2 + 6 + i * a, 510, a - 12, 160]; }
  tick() {
    this.t++; this.ct++; const m = Input.menu, M = Input.mouse; if (this.i < MAPS.length) this.st(MAPS[this.i]).tick(null);
    if (this.done) { if (--this.done === 0) { const o = { ...this.o, map: this.i >= MAPS.length ? pick(MAPS) : MAPS[this.i] }; Game.go(() => new Versus(o)); } return; }
    if (m.back) { Audio2.sfx('back'); Game.go(() => new Select(this.o.mode, [this.o.a, this.o.b])); return; }
    const mv = d => { this.i = (this.i + d + MAPS.length + 1) % (MAPS.length + 1); this.ct = 0; Audio2.sfx('move'); }; if (m.left || m.up) mv(-1); if (m.right || m.down) mv(1);
    let hit = -1; for (let i = 0; i <= MAPS.length; i++) if ((M.moved || M.click) && inR(M, this.cell(i))) hit = i; if (hit >= 0 && hit !== this.i) { this.i = hit; this.ct = 0; Audio2.sfx('move'); }
    if (m.ok || (M.click && hit >= 0)) { this.done = 34; Audio2.sfx('pickc'); if (this.i < MAPS.length) Audio2.say(STAGES[MAPS[this.i]].name.toLocaleLowerCase('tr')); }
  }
  draw(c) {
    bgMenu(c, this.t, this.i < MAPS.length ? STAGES[MAPS[this.i]].col : '#5a6ad0', '#0a1040'); const X = 250, Y = 82, W = 780, H = 400;
    c.save(); rr(c, X, Y, W, H, 8); c.lineWidth = 14; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#ffd21e'; c.stroke(); c.clip();
    if (this.i < MAPS.length) { const s = W / VW * 1.02, S = this.st(MAPS[this.i]); c.save(); c.translate(X - 8, Y - 34); c.scale(s, s); const cam = { x: 310 - Math.cos(this.ct * .007) * 300, z: 1 }; S.back(c, cam); S.front(c, cam); c.restore(); } else { c.fillStyle = '#10143a'; c.fillRect(X, Y, W, H); const q = Math.floor(this.t / 9) % MAPS.length; if (STAGES[MAPS[q]].L) c.drawImage(thumb(MAPS[q]), X, Y - 20, W, W * .5625); c.fillStyle = 'rgba(10,10,50,.6)'; c.fillRect(X, Y, W, H); txt(c, '?', X + W / 2, Y + H / 2 + 6, 280, { it: 1, fill: GOLD, st: '#05051a', sw: 22 }); }
    c.fillStyle = vgrad(c, Y + H - 110, Y + H, 'rgba(5,5,26,0)', 'rgba(5,5,26,.92)'); c.fillRect(X, Y + H - 110, W, 110); c.restore();
    const n = this.i < MAPS.length ? STAGES[MAPS[this.i]] : { name: 'RASTGELE', sub: 'Nereye denk gelirse' }, u = easeOut(clamp(this.ct / 10, 0, 1)); big(c, n.name, VW / 2 + (1 - u) * 200, Y + H - 52, 58, { max: 740 }); lab(c, n.sub, VW / 2, Y + H - 12, 22, '#ffe23a');
    big(c, 'HARİTA SEÇ', VW / 2, 42, 50); for (const [p, d] of [[0, 1], [1, -1]]) { const id = p ? this.o.b : this.o.a; c.save(); rr(c, p ? VW - 214 : 30, 150, 184, 230, 8); c.fillStyle = vgrad(c, 150, 380, ACC[id], ACC2[id]); c.lineWidth = 9; c.strokeStyle = '#05051a'; c.stroke(); c.fill(); c.clip(); put(c, portrait(id, p ? this.o.pb : this.o.pa, 184, 230, 2, { dir: d, cy: .42 }), p ? VW - 214 : 30, 150); c.restore(); c.lineWidth = 3; c.strokeStyle = p ? '#4fb0ff' : '#ff4a3a'; rr(c, p ? VW - 214 : 30, 150, 184, 230, 8); c.stroke(); lab(c, CH[id].name, p ? VW - 122 : 122, 402, 28, '#fff', { it: 1, w: 900, max: 190 }); }
    for (let i = 0; i <= MAPS.length; i++) { const [x, y, w, h] = this.cell(i), on = i === this.i; c.save(); if (on) { c.translate(x + w / 2, y + h / 2); c.scale(1.04, 1.04); c.translate(-x - w / 2, -y - h / 2); } c.fillStyle = '#05051a'; c.fillRect(x - 5, y - 5, w + 10, h + 10); if (i < MAPS.length && STAGES[MAPS[i]].L) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); put(c, thumb(MAPS[i]), x + w / 2 - 142, y); c.restore(); } else { c.fillStyle = vgrad(c, y, y + h, '#4a5488', '#1a2050'); c.fillRect(x, y, w, h); if (i >= MAPS.length) txt(c, '?', x + w / 2, y + h / 2 - 8, 110, { it: 1, fill: '#ffe23a', st: '#05051a', sw: 12 }); } if (!on) { c.fillStyle = 'rgba(8,8,50,.5)'; c.fillRect(x, y, w, h); } c.fillStyle = 'rgba(5,5,26,.8)'; c.fillRect(x, y + h - 34, w, 34); txt(c, i < MAPS.length ? STAGES[MAPS[i]].name : 'RASTGELE', x + w / 2, y + h - 16, w < 200 ? 20 : 24, { it: 1, fill: on ? '#ffe23a' : '#fff', max: w - 16 }); c.lineWidth = on ? 6 : 2; c.strokeStyle = on ? (this.done ? (this.t % 6 < 3 ? '#fff' : '#ff2a2a') : '#ff2a2a') : '#c8d4f4'; c.strokeRect(x, y, w, h); c.restore(); }
  }
}

/* ================= VS ================= */
class Versus {
  constructor(o) { this.o = o; this.t = 0; Input.solo = true; Audio2.music('vs'); this.A = [portrait(o.a, o.pa || 0, 860, 600, 4.3, { ex: 'grit', cy: .47 }), portrait(o.b, o.pb || 0, 860, 600, 4.3, { ex: 'grit', dir: -1, cy: .47 })]; }
  tick() { this.t++; if (this.t === 24) { this.S = mkStage(this.o.map, [this.o.a, this.o.b]); } if (this.t === 30) { Audio2.sfx('slam'); Audio2.say(`${CH[this.o.a].name.toLocaleLowerCase('tr')}, ${CH[this.o.b].name.toLocaleLowerCase('tr')} karşısında`); } if (this.t > 168 || (this.t > 50 && (Input.menu.ok || Input.mouse.click))) { const o = this.o, S = this.S; Game.go(() => new Fight(o, S)); this.t = 60; } }
  draw(c) {
    const o = this.o, k = easeOut(clamp(this.t / 14, 0, 1)), t = this.t; c.fillStyle = '#05051a'; c.fillRect(-60, -60, VW + 120, VH + 120);
    for (const p of [0, 1]) { const d = p ? 1 : -1, id = p ? o.b : o.a; c.save(); c.translate(d * (1 - k) * 760, 0); c.beginPath(); if (p) { c.moveTo(710, -20); c.lineTo(1340, -20); c.lineTo(1340, 590); c.lineTo(560, 590); } else { c.moveTo(-60, -20); c.lineTo(700, -20); c.lineTo(550, 590); c.lineTo(-60, 590); } c.closePath(); c.save(); c.clip(); const g = c.createLinearGradient(p ? 1280 : 0, 0, 640, 600); g.addColorStop(0, ACC[id]); g.addColorStop(1, ACC2[id]); c.fillStyle = g; c.fillRect(-60, -20, 1400, 620); c.strokeStyle = 'rgba(255,255,255,.28)'; const R = seeded(p + 5); for (let i = 0; i < 24; i++) { const y = R() * 600, s = 12 + R() * 22, x = ((R() * 1900 - d * t * s) % 1900 + 1900) % 1900 - 300; c.lineWidth = 1 + R() * 4; line(c, x, y, x + 160 + R() * 140, y); } put(c, this.A[p], p ? 530 : -110, 0); c.restore(); c.lineWidth = 7; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    c.fillStyle = '#05051a'; c.fillRect(-60, 590, VW + 120, 200); c.fillStyle = '#ffd21e'; c.fillRect(-60, 588, VW + 120, 5);
    big(c, CH[o.a].name, 60 - (1 - k) * 500, 520, 92, { al: 'left', max: 480 }); big(c, CH[o.b].name, VW - 60 + (1 - k) * 500, 520, 92, { al: 'right', max: 480 }); lab(c, CH[o.a].nick, 64 - (1 - k) * 500, 566, 25, '#fff', { al: 'left' }); lab(c, CH[o.b].nick, VW - 64 + (1 - k) * 500, 566, 25, '#fff', { al: 'right' });
    if (t > 20) { const q = clamp((t - 20) / 10, 0, 1), z = lerp(4, 1, easeIn(q)), sh = t > 30 && t < 42 ? (42 - t) : 0; c.save(); c.translate(632 + rnd(-sh, sh), 290 + rnd(-sh, sh)); c.scale(z, z); c.globalAlpha = q; big(c, 'VS', 0, 0, 210, { sw: 20, sw2: 34 }); c.restore(); }
    txt(c, STAGES[o.map].name, VW / 2, 636, 50, { it: 1, fill: '#fff', st: '#d81a2a', sw: 10 }); lab(c, STAGES[o.map].sub, VW / 2, 686, 22, '#ffe23a'); if (o.cup) txt(c, `RAKİP ${o.cup.i + 1} / ${o.cup.order.length}`, 645, 44, 38, { it: 1, fill: '#fff', st: '#05051a', sw: 9 }); if (t > 30 && t < 38) { c.fillStyle = `rgba(255,255,255,${1 - (t - 30) / 8})`; c.fillRect(-60, -60, VW + 120, VH + 120); }
  }
}

/* ================= MAÇ ================= */
class Fight {
  constructor(o, S) {
    const demo = o.mode === 'demo', tr = o.mode === 'train', d = Settings.diff; this.o = o; this.demo = demo; this.t = 0; Input.solo = !o.p2; this.top = 0;
    const lv = o.lvl === undefined ? (demo ? .72 : LV[d]) : o.lvl; this.dummy = 0;
    this.M = new Match({ a: o.a, b: o.b, pa: o.pa || 0, pb: o.pb === undefined ? (o.a === o.b ? 1 : 0) : o.pb, cpu: [demo, demo || (!o.p2 && !tr)], lvl: lv, rounds: Settings.rounds, time: Settings.time || 1e6, training: tr, quick: tr, dmgMul: o.p2 || demo ? null : [1, CPUD[d]], ...o.mac });   // o.mac: hikâye maçının ek ayarları
    this.ara = null; this.M.ritimBasla = f => this.ritim(f);   // ara: dövüşün yerine geçen ekran (Ritim, Bitiris). Game.stack kullanılmaz, yoksa dokunmatik tuşlar gizlenir
    if (o.score) this.M.f[0].score = o.score; if (tr) { this.M.phase = 'fight'; this.M.pt = 90; }
    this.S = S || mkStage(o.map, [o.a, o.b]); Audio2.music(STAGES[o.map].music, { restart: 1, delay: .3 }); this.bon = null;
  }
  leave() { Audio2.dim(1); FX.clear(); }
  /* Süper girişi bitince Match çağırır. Yalnızca insan oyuncuda ritim ekranı açılır; bilgisayarın süperi eskisi gibi */
  ritim(f) { if (this.demo || this.M.ai[f.side] || !Settings.ritim) return; this.ara = new Ritim(this, f); }
  // Ekran 60'tan hızlıysa iki oyun adımının arası hesaplanır: hareket akıcı görünür
  mark() { const M = this.M, k = this.pv || (this.pv = {}); k.t = Game.t; k.x = M.cam.x; k.z = M.cam.z; k.f = M.f.map(f => [f.x, f.y]); for (const p of M.proj) { p.px = p.x; p.py = p.y; } }
  lerpIn() {
    const M = this.M, k = this.pv, a = Fast.al; if (!k || k.t !== Game.t || a >= 1) return null;
    const L = (o, x, y) => { const X = o.x, Y = o.y; if (Math.abs(X - x) < 70 && Math.abs(Y - y) < 70) { o.x = lerp(x, X, a); o.y = lerp(y, Y, a); } return () => { o.x = X; o.y = Y; }; };
    const u = M.f.map((f, i) => { (f.spr || (f.spr = new FigSprite())).update(f, f.zoom || 1.07); f.noUpd = 1; const r = L(f, ...k.f[i]); return () => { r(); f.noUpd = 0; }; });
    for (const p of M.proj) if (p.px !== undefined) u.push(L(p, p.px, p.py));
    const C = M.cam, x = C.x, z = C.z; if (Math.abs(x - k.x) < 70) { C.x = lerp(k.x, x, a); C.z = lerp(k.z, z, a); } u.push(() => { C.x = x; C.z = z; }); return u;
  }
  tick() {
    const M = this.M; this.t++; this.mark();
    if (this.demo) { if (Input.any || this.t > 1700) { Game.go(() => new Title(1)); return; } }
    else if (Input.menu.start || this.wantPause) { this.wantPause = 0; if (M.phase !== 'done') { Audio2.sfx('back'); Game.push(new Pause(this)); return; } }
    if (this.ara) { if (this.ara.tick()) { this.ara = null; Audio2.dim(1); } return; }
    let b = Input.bits, p = Input.press;
    if (this.o.mode === 'train') { const f = M.f[1]; let v = 0; if (this.dummy === 1) v = f.x > M.f[0].x ? B_RT : B_LT; if (this.dummy === 1 && M.f[0].mv && M.f[0].mv.lvl === 'l') v |= B_DN; if (this.dummy === 2) v = B_DN; if (this.dummy === 3 && !M.ai[1]) M.ai[1] = new AI(M, 1, LV[Settings.diff]); if (this.dummy !== 3) M.ai[1] = null; b = [b[0], v]; p = [p[0], 0]; }
    M.tick(b, p); this.S.tick(M);
    const low = M.phase === 'fight' && M.f.some(f => f.hp < 250) && this.o.mode !== 'train'; Audio2.tempo(low ? 1.14 : 1); Audio2.dim(M.sf ? .35 : M.phase === 'ko' ? .5 : 1);
    if (M.result && !this.bon) { const w = M.result.w; this.bon = { t: 0, a: 0, b: 0 }; if (w >= 0 && !this.demo) { const f = M.f[w]; this.bon = { t: 0, w, tm: Settings.time ? Math.ceil(M.time / TSEC) * 100 : 0, hp: Math.round(f.hp) * 10, pf: M.result.perfect ? 30000 : 0 }; f.score += this.bon.tm + this.bon.hp + this.bon.pf; } } if (this.bon) this.bon.t++;
    if (M.phase === 'done') { const w = M.winner(); if (w >= 0 || this.over()) this.finish(w); else { this.bon = null; M.startRound(); } }
  }
  over() { const R = Settings.rounds; return this.M.round >= R * 2 + 1; }
  finish(w) {
    if (this.fin) return; this.fin = 1; const o = this.o, M = this.M, sc = Math.max(M.f[0].score, o.p2 ? M.f[1].score : 0); if (this.demo) { Game.go(() => new Title(1)); return; }
    if (sc > Settings.hi) { Settings.hi = sc; Store.save(); } if (w < 0) w = M.f[0].hp >= M.f[1].hp ? 0 : 1;
    const r = { w, o, score: M.f[0].score, combo: M.f[0].maxCombo || 0 }; Game.go(() => new WinQuote(r));
  }
  draw(c) { const u = this.lerpIn(); try { this.paint(c); } finally { if (u) for (const f of u) f(); } }
  paint(c) {
    if (this.ara && !this.ara.ust) { this.ara.draw(c); return; }
    const M = this.M, cam = M.cam, F = M.f, act = f => f.s === 'attack' || f.s === 'special' || f.s === 'throw'; let sx = 0, sy = 0; if (M.shT > 0 && !Game.stack.length) { const k = M.sh * M.shT / M.shM; sx = rnd(-k, k); sy = rnd(-k, k) * .7; }
    if (act(F[0])) this.top = 0; else if (act(F[1])) this.top = 1;
    c.save(); c.translate(VW / 2 + sx, FLOOR + sy); c.scale(cam.z, cam.z); c.translate(-VW / 2, -FLOOR);
    const kof = Settings.shake && M.phase === 'ko' && M.pt < 13; if (kof) bgRays(c, this.t * 3, '#d81a1a', '#ffe23a', M.f.find(f => f.dead).x - cam.x, 420, 22, .01); else drawBack(c, this.S, cam);
    if (M.sf) { const k = Math.min(1, M.sf.t / 6, (M.sf.dur - M.sf.t) / 6); c.fillStyle = `rgba(4,2,26,${.74 * k})`; c.fillRect(-120, -120, VW + 240, VH + 240); }
    c.save(); c.translate(-cam.x, 0); if (!kof) for (const f of F) f.drawShadow(c); FX.draw(c, true); F[1 - this.top].draw(c); F[this.top].draw(c); for (const p of M.proj) if (!p.dead) p.draw(c); FX.draw(c, false); c.restore();
    if (!kof) this.S.front(c, cam); c.restore();
    if (M.white > 0 && Settings.shake) { c.fillStyle = `rgba(255,255,255,${M.white / 9})`; c.fillRect(0, 0, VW, VH); }
    HUD.draw(c, M, this); if (M.sf) HUD.superCut(c, M.sf); HUD.call(c, M, this.o);
    if (this.bon && this.bon.w !== undefined && !this.o.p2 && this.bon.w === 0 && M.phase !== 'done') { const B = this.bon, n = B.t - 30; if (n > 0 && B.t < 186) { [['SÜRE', B.tm], ['CAN', B.hp], ['KUSURSUZ', B.pf]].filter(q => q[1] > 0).forEach(([s, v], i) => { if (n > i * 14) { const y = 400 + i * 40; lab(c, s, 610, y, 30, '#fff', { al: 'right', it: 1, w: 900 }); lab(c, String(Math.round(v * Math.min(1, (n - i * 14) / 24))), 670, y, 32, '#ffe23a', { al: 'left', it: 1, w: 900 }); } }); } }
    if (this.ara) this.ara.draw(c);
    if (this.demo) { if (this.t % 60 < 40) big(c, 'DEMO', VW / 2, 190, 60); hint(c, startTxt(), 640); }
    if (this.o.mode === 'train' && M.phase === 'fight') { const m = MOVES[this.o.a]; const o = { sw: 0, st: null, max: 470 }; c.fillStyle = 'rgba(4,4,20,.78)'; rr(c, 396, 648, 488, 62, 8); c.fill(); lab(c, `${kl(0, 'sp')}: ${m.sp1.name}     ↓ + ${kl(0, 'sp')}: ${m.sp2.name}`, VW / 2, 665, 20, '#dfe8ff', o); lab(c, `${kl(0, 'su')}: ${m.su.name}     ${Input.isTouch ? 'MOLA' : 'ESC'}: menü`, VW / 2, 692, 20, '#dfe8ff', o); }
  }
}
class Pause {
  constructor(F) {
    this.F = F; this.t = 0; const tr = F.o.mode === 'train', it = [{ s: 'DEVAM', f: () => Game.pop() }];
    if (tr) it.push({ s: 'KUKLA', val: () => ['DURSUN', 'SAVUNSUN', 'EĞİLSİN', 'DÖVÜŞSÜN'][F.dummy], adj: d => { F.dummy = (F.dummy + d + 4) % 4; } });
    it.push({ s: 'HAREKET LİSTESİ', f: () => Game.push(new Moves(F.o.a)) }, { s: 'AYARLAR', f: () => Game.push(new Options(1)) }); if (F.o.mode !== 'arcade' && F.o.mode !== 'hikaye') it.push({ s: 'KARAKTER SEÇ', f: () => Game.go(() => new Select(F.o.mode, [F.o.a, F.o.b])) }); it.push({ s: 'ANA MENÜYE DÖN', f: () => Game.go(() => new Menu()) });
    this.L = new List(it, { x: 440, y: 400 - it.length * 30, h: 62, w: 400, z: 42 }); Audio2.dim(.3);
  }
  leave() { Audio2.dim(1); }
  tick() { this.t++; if (this.t > 2 && (Input.codes.has('Escape') || (Input.menu.start && !Input.menu.ok))) { Game.pop(); return; } const q = this.L.tick(); if (q) { Audio2.sfx('ok'); q.f(); } }
  draw(c) { c.fillStyle = 'rgba(4,4,26,.66)'; c.fillRect(-60, -60, VW + 120, VH + 120); const y = this.L.o.y - 116, h = this.L.it.length * 62 + 106; panel(c, 390, y, 500, h); big(c, 'MOLA', VW / 2, y + 48, 58); this.L.draw(c); }
}

/* ================= GALİBİYET SÖZÜ ================= */
class WinQuote {
  constructor(r) {
    this.r = r; this.t = 0; const o = r.o, w = r.w; Input.solo = true; this.w = w ? o.b : o.a; this.l = w ? o.a : o.b; const pw = w ? o.pb : o.pa, pl = w ? o.pa : o.pb;
    this.q = pick(CH[this.w].quotes); this.pw = portrait(this.w, pw || 0, 440, 400, 3.3, { ex: 'smirk', cy: .48 }); this.pl = portrait(this.l, pl || 0, 440, 400, 3.3, { ex: 'ko', dir: -1, bruised: 1, cy: .5 }); Audio2.music(o.mode === 'arcade' && w ? 'cont' : 'win'); if (this.w === 'omar') Audio2.voice('omar', 'laughBig');
    this.L = o.mode === 'arcade' ? null : new List([{ s: 'RÖVANŞ', f: () => Game.go(() => new Versus(o)) }, { s: 'KARAKTER SEÇ', f: () => Game.go(() => new Select(o.mode, [o.a, o.b])) }, { s: 'HARİTA SEÇ', f: () => Game.go(() => new MapSel(o)) }, { s: 'ANA MENÜ', f: () => Game.go(() => new Menu()) }], { x: 932, y: 530, h: 44, w: 266, z: 31 });
  }
  tick() {
    this.t++; const n = Math.floor(this.t / 2); if (n <= this.q.length && this.t % 6 === 0) Audio2.sfx('move'); const go = Input.menu.ok || Input.mouse.click;
    if (this.L && this.t > 50) { const q = this.L.tick(); if (q) { Audio2.sfx('ok'); q.f(); } return; }
    if (go && n < this.q.length) { this.t = this.q.length * 2; return; }
    if (!this.L && ((go && this.t > 40) || this.t > 420)) { const o = this.r.o; o.score = this.r.score; if (this.r.w === 0) { const C = o.cup; C.i++; C.score = this.r.score; if (C.i >= C.order.length) Game.go(() => new Ending(C)); else Game.go(() => new Ladder(C)); } else Game.go(() => new Continue(o)); }
  }
  draw(c) {
    const u = easeOut(clamp(this.t / 14, 0, 1)); bgMenu(c, this.t, ACC[this.w], ACC2[this.w]);
    const fr = (x, id, k, d, col) => { c.save(); c.translate(d * (1 - u) * 600, 0); c.fillStyle = '#05051a'; c.fillRect(x - 8, 58, 456, 416); c.fillStyle = vgrad(c, 66, 466, ACC[id], ACC2[id]); c.fillRect(x, 66, 440, 400); c.save(); c.beginPath(); c.rect(x, 66, 440, 400); c.clip(); if (d > 0) { c.fillStyle = 'rgba(30,20,50,.55)'; c.fillRect(x, 66, 440, 400); } put(c, k, x, 66); c.restore(); c.lineWidth = 5; c.strokeStyle = col; c.strokeRect(x, 66, 440, 400); c.restore(); };
    fr(110, this.w, this.pw, -1, '#ffd21e'); fr(730, this.l, this.pl, 1, '#8a94b8'); big(c, 'KAZANAN', 330, 48, 44); lab(c, 'KAYBEDEN', 950, 48, 34, '#c8d4f4', { it: 1, w: 900 });
    const W = this.L ? 820 : 1180; panel(c, 50, 496, W, 200); big(c, CH[this.w].name, 84, 530, 42, { al: 'left', sw2: 0, st2: null }); const l = wrap(c, this.q, W - 80, 36); let n = Math.floor(this.t / 2); l.forEach((s, i) => { const p = s.slice(0, Math.max(0, n)); n -= s.length; lab(c, p, 84, 584 + i * 46, 36, '#fff', { al: 'left', raw: 1 }); });
    if (this.L) { panel(c, 890, 496, 350, 200); if (this.t > 50) this.L.draw(c); } else if (this.t > this.q.length * 2 && this.t % 40 < 26) txt(c, '▼', 1196, 668, 26, { fill: '#ffe23a' });
  }
}

/* ================= TURNUVA ================= */
class Cup {
  constructor(a, pa) { this.a = a; this.pa = pa; this.i = 0; this.score = 0; this.cont = 0; const boss = a === 'ilker' ? 'mete' : 'ilker', r = IDS.filter(i => i !== a && i !== boss); for (let i = r.length - 1; i > 0; i--) { const j = irnd(0, i); [r[i], r[j]] = [r[j], r[i]]; } this.order = [...r, boss]; }
  next() { const b = this.order[this.i], L = clamp(LV[Settings.diff] + (this.i - (this.order.length - 1) / 2) * .33 / this.order.length + (this.i === this.order.length - 1 ? .06 : 0), .06, 1); return { a: this.a, pa: this.pa, b, pb: 0, map: HOME[b], mode: 'arcade', cup: this, lvl: L, score: this.score }; }
}
// Kabataslak İstanbul haritası
// Turnuva haritasındaki yerler: [x, y, ad nerede ('s' sağda, 'l' solda, 'a' altta)]
const PIN = { kadikoy: [612, 452, 'a'], uskudar: [590, 330, 's'], grange: [742, 404, 's'], camsan: [972, 380, 's'], modsan: [880, 290, 's'], yenidogan: [1010, 196, 's'], havacilar: [842, 506, 's'], kule: [524, 384, 'l'],
  ankara: [1210, 480, 'l'], batum: [1216, 136, 'l'] }   // bu ikisi İstanbul'da değil: haritanın doğu kenarında, şehir dışı;
function cityMap(c, t) {
  c.fillStyle = vgrad(c, 80, 560, '#2f7fc4', '#1a4a94'); c.fillRect(-60, -60, VW + 120, VH + 120); c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = (i * 137 + t * .3) % 1400 - 60, y = 90 + (i * 83) % 560; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 9, y - 7, x + 18, y); c.quadraticCurveTo(x + 27, y - 7, x + 36, y); c.stroke(); }
  const land = (p, q) => { smooth(c, p, true); c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 20; c.stroke(); c.strokeStyle = '#1a3a2a'; c.lineWidth = 6; c.stroke(); c.fillStyle = q; c.fill(); };
  land([[-140, -80], [420, -80], [566, 40], [552, 120], [500, 190], [484, 250], [440, 272], [380, 262], [330, 250], [372, 290], [420, 318], [414, 356], [340, 372], [200, 392], [60, 420], [-140, 440]], '#7fb05a'); land([[640, -80], [1440, -80], [1440, 640], [1180, 610], [1000, 590], [860, 548], [752, 512], [664, 492], [578, 470], [570, 420], [560, 352], [548, 296], [560, 236], [620, 150], [650, 60]], '#8fbf62'); for (const [x, y, r] of [[610, 600, 22], [664, 634, 17], [712, 662, 26]]) { oval(c, x, y, r, r * .6); c.strokeStyle = '#1a3a2a'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#7fb05a'; c.fill(); }
  c.strokeStyle = '#e8dcc0'; c.lineWidth = 7; c.setLineDash([14, 9]); c.beginPath(); const yol = (...l) => l.forEach((m, i) => { const [x, y] = PIN[m]; if (!i) c.moveTo(x, y); else { const [a, b] = PIN[l[i - 1]]; c.quadraticCurveTo((a + x) / 2 + 14, (b + y) / 2 - 18, x, y); } }); yol('uskudar', 'kadikoy', 'grange', 'camsan', 'modsan', 'yenidogan'); yol('kadikoy', 'havacilar', 'camsan'); yol('uskudar', 'kule'); yol('yenidogan', 'batum'); yol('havacilar', 'ankara'); c.stroke(); c.setLineDash([]); c.strokeStyle = '#d8dce8'; c.lineWidth = 5; line(c, 498, 196, 566, 232); c.strokeStyle = '#1a3a2a'; const R = seeded(8); for (let i = 0; i < 46; i++) { const e = i % 3, x = e ? 700 + R() * 560 : R() * 400, y = e ? 110 + R() * 400 : 100 + R() * 230; if (Object.values(PIN).some(q => Math.hypot(q[0] - x, q[1] - y) < 74 || (x > q[0] - 30 && x < q[0] + 300 && Math.abs(y - q[1] + 36) < 30)) || Math.abs(y - 150) < 26 && x > 1040 || Math.abs(y - 190) < 26 && x < 250) continue; if (i % 4 === 0) { bx(c, x, y, 16, 22, '#e8d0b0', '#1a3a2a', 2); bx(c, x + 16, y + 7, 13, 15, '#d89a7a', '#1a3a2a', 2); } else { circ(c, x, y, 8 + R() * 6); c.fillStyle = '#4f8a42'; c.fill(); c.lineWidth = 2; c.stroke(); } }
  lab(c, 'AVRUPA', 170, 190, 26, '#fff', { it: 1, a: .7 }); lab(c, 'ANADOLU', 790, 112, 26, '#fff', { it: 1, a: .7 }); lab(c, 'MARMARA', 330, 520, 26, '#bfe0ff', { it: 1, a: .7, sw: 0, st: null });
}
class Ladder {
  constructor(C) { this.C = C; this.t = 0; this.o = C.next(); Input.solo = true; Audio2.music('select'); this.from = C.i ? PIN[HOME[C.order[C.i - 1]]] : [420, 610]; this.to = PIN[this.o.map]; }
  tick() { this.t++; Warm.tick(); if (this.t === 30) Audio2.sfx('horn'); if (this.t === 104) Audio2.sfx('ok'); if (this.t > 230 || (this.t > 24 && (Input.menu.ok || Input.mouse.click))) { const o = this.o; Game.go(() => new Versus(o)); this.t = 105; } if (Input.menu.back) Game.go(() => new Menu(1)); }
  draw(c) {
    const C = this.C, t = this.t, k = easeIO(clamp((t - 24) / 80, 0, 1)); cityMap(c, t);
    const x = lerp(this.from[0], this.to[0], k), y = lerp(this.from[1], this.to[1], k) - Math.sin(k * Math.PI) * 90; c.strokeStyle = '#ff2a2a'; c.lineWidth = 5; c.setLineDash([12, 9]); c.beginPath(); c.moveTo(...this.from); for (let i = 1; i <= 20; i++) { const q = i / 20 * k; c.lineTo(lerp(this.from[0], this.to[0], q), lerp(this.from[1], this.to[1], q) - Math.sin(q * Math.PI) * 90); } c.stroke(); c.setLineDash([]);
    for (const m of MAPS) { const [a, b, yer] = PIN[m], on = m === this.o.map && k >= 1, s = on ? 1.15 + Math.sin(t * .2) * .08 : 1; c.save(); c.translate(a, b); c.scale(s, s); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-26, -30, -22, -60, 0, -60); c.bezierCurveTo(22, -60, 26, -30, 0, 0); c.fillStyle = on ? '#ff2a2a' : '#ffb01e'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#05051a'; c.stroke(); dot(c, '#fff', 0, -38, 10); c.restore(); lab(c, STAGES[m].name, a + { a: -14, l: -30, s: 30 }[yer], b + (yer === 'a' ? 26 : -32), 23, '#fff', { it: 1, w: 900, al: { a: 'center', l: 'right', s: 'left' }[yer] }); }
    // yolcu: oyuncunun kafası
    if (k < 1 || t % 20 < 14) { c.save(); circ(c, x, y - 62, 34); c.lineWidth = 9; c.strokeStyle = '#05051a'; c.stroke(); c.fillStyle = ACC[C.a]; c.fill(); c.save(); c.clip(); put(c, portrait(C.a, C.pa, 76, 72, 1.02, { cy: .54 }), x - 38, y - 98); c.restore(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    c.fillStyle = 'rgba(5,5,26,.86)'; c.fillRect(-60, -60, VW + 120, 128); c.fillRect(-60, 536, VW + 120, 260); big(c, 'TURNUVA', 40, 36, 50, { al: 'left' }); lab(c, `SKOR ${fmt(C.score)}`, VW - 96, 36, 28, '#ffe23a', { al: 'right' });
    C.order.forEach((id, i) => { const a = Math.min(164, 1210 / C.order.length), X = 640 - a * C.order.length / 2 + 8 + i * a, Y = 556, on = i === C.i, w = a - 16; c.fillStyle = '#05051a'; c.fillRect(X - 5, Y - 5, w + 10, 118); c.fillStyle = vgrad(c, Y, Y + 108, ACC[id], ACC2[id]); c.fillRect(X, Y, w, 108); c.save(); c.beginPath(); c.rect(X, Y, w, 108); c.clip(); const dn = i < C.i; put(c, portrait(id, 0, w, 108, 1.45, { ex: dn ? 'ko' : 'fight', dir: -1, bruised: dn, cy: .56 }), X, Y); if (!on) { c.fillStyle = dn ? 'rgba(8,8,40,.55)' : 'rgba(8,8,40,.32)'; c.fillRect(X, Y, w, 108); } if (dn) { c.lineCap = 'round'; for (const [q, z] of [['#05051a', 17], ['#ff2a2a', 10]]) { c.strokeStyle = q; c.lineWidth = z; line(c, X + 30, Y + 16, X + w - 30, Y + 92); line(c, X + w - 30, Y + 16, X + 30, Y + 92); } } c.restore(); c.lineWidth = on ? 6 : 2; c.strokeStyle = on ? (t % 16 < 9 ? '#ff2a2a' : '#ffe23a') : '#c8d4f4'; c.strokeRect(X, Y, w, 108); lab(c, CH[id].name, X + w / 2, Y + 130, 22, on ? '#ffe23a' : '#fff', { it: 1, w: 900, max: w }); });
  }
}
class Continue {
  constructor(o) { this.o = o; this.t = 0; this.n = 9; this.k = portrait(o.a, o.pa || 0, 520, 460, 3.6, { ex: 'dizzy', bruised: 1, cy: .5 }); this.k2 = portrait(o.a, o.pa || 0, 520, 460, 3.6, { ex: 'ko', bruised: 1, cy: .5 }); Audio2.music('cont'); Input.solo = true; }
  tick() {
    this.t++; if (this.over) { if (++this.over > 220 || (this.over > 60 && Input.any)) Game.go(() => new Title(1)); return; }
    if (this.t > 20 && (Input.menu.ok || Input.menu.start || Input.mouse.click) && !Input.codes.has('Escape')) { this.o.cup.score = 0; this.o.cup.cont++; Audio2.sfx('coin'); Audio2.sfx('start', .2); const C = this.o.cup; Game.go(() => new Versus(C.next())); return; }
    if (this.t % 66 === 0) { this.n--; if (this.n >= 0) Audio2.sfx('tick'); }
    if (this.n < 0 || (this.t > 20 && Input.codes.has('Escape'))) { this.n = 0; this.over = 1; Audio2.stop(.4); Audio2.sfx('ko'); Audio2.say('Oyun bitti'); }
  }
  draw(c) { c.fillStyle = vgrad(c, 0, VH, '#1a0a2a', '#05030f'); c.fillRect(-60, -60, VW + 120, VH + 120); c.save(); if (this.over) c.globalAlpha = 0; rr(c, 120, 130, 500, 460, 14); c.fillStyle = vgrad(c, 130, 590, ACC2[this.o.a], '#0a0618'); c.fill(); c.save(); c.clip(); put(c, this.t % 90 < 60 ? this.k : this.k2, 110, 134); c.restore(); rr(c, 120, 130, 500, 460, 14); c.lineWidth = 9; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#e8b83a'; c.stroke(); c.restore(); if (this.over) { big(c, 'OYUN BİTTİ', VW / 2, 330, 150); lab(c, `SKOR ${fmt(this.o.score || 0)}`, VW / 2, 450, 40, '#ffe23a'); return; } big(c, 'DEVAM?', 900, 200, 110); const k = 1 + Math.max(0, 1 - (this.t % 66) / 12) * .5; c.save(); c.translate(900, 390); c.scale(k, k); big(c, String(this.n), 0, 0, 230); c.restore(); if (this.t % 40 < 28) lab(c, Input.isTouch ? 'EKRANA DOKUN' : 'ENTER’A BAS', 900, 570, 38, '#fff', { it: 1, w: 900 }); lab(c, Input.isTouch ? 'Devam edersen skor sıfırlanır.' : 'Devam edersen skor sıfırlanır.  ESC: pes et', 900, 620, 22, '#a8b4dc', { sw: 0, st: null }); }
}
function cupDraw(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = '#4a2406'; c.lineWidth = 5; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 36, -108); c.bezierCurveTo(d * 78, -112, d * 70, -58, d * 24, -56); c.lineWidth = 15; c.stroke(); c.strokeStyle = '#ffc81e'; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#4a2406'; } c.lineWidth = 5; c.beginPath(); c.moveTo(-42, -122); c.lineTo(42, -122); c.bezierCurveTo(42, -62, 20, -48, 9, -42); c.lineTo(9, -22); c.lineTo(28, -12); c.lineTo(-28, -12); c.lineTo(-9, -22); c.lineTo(-9, -42); c.bezierCurveTo(-20, -48, -42, -62, -42, -122); c.closePath(); const g = c.createLinearGradient(-42, 0, 42, 0); g.addColorStop(0, '#ff9a0a'); g.addColorStop(.35, '#fff6b0'); g.addColorStop(.6, '#ffc81e'); g.addColorStop(1, '#c8700a'); c.fillStyle = g; c.fill(); c.stroke(); bx(c, -34, -12, 68, 22, '#5a2a1a', '#2a0e06', 5, 3); txt(c, 'GANİ', 0, -88, 21, { fill: '#8a3a06', it: 1 }); c.restore(); }
class Ending {
  constructor(C) { this.C = C; this.t = 0; this.S = mkStage('kadikoy', [C.a]); this.sh = new Show(C.a, C.pa, 1, 1.12); this.sh.win = 1; this.L = CH[C.a].ending; this.i = 0; this.c = 0; this.cr = 0; Audio2.music('ending'); FX.clear(); if (C.score > Settings.hi) { Settings.hi = C.score; Store.save(); } this.roll = [['GANİLER', 1], ['', 0], ['OYNAYANLAR', 2], ...CHARS.map(q => [`${q.name}  ·  ${q.nick}`, 0]), ['', 0], ['MEKÂNLAR', 2], ...MAPS.map(m => [STAGES[m].name, 0]), ['', 0], ['ÇAYLAR', 2], ['Modsan Çay Ocağı', 0], ['', 0], [C.cont ? `${C.cont} kez devam ettin. Gani gibi.` : 'Hiç devam hakkı kullanmadın. Helal.', 0], [`SKOR ${fmt(C.score)}`, 2], ['', 0], ['OYNADIĞIN İÇİN SAĞ OL', 1]]; }
  tick() { this.t++; this.S.tick(null); this.S.crowd.ex = 90; this.sh.tick(); const go = Input.menu.ok || Input.mouse.click; if (this.t % 170 === 20) Audio2.sfx('crowd'); if (this.t % 7 === 0) FX.add({ k: 'bit', x: rnd(0, VW), y: -20, vx: rnd(-1, 1), vy: rnd(2, 4), g: .01, r: rnd(3, 7), col: pick(['#ff4a6a', '#ffe23a', '#4adfff', '#7aff8a', '#fff']), life: 260 }); FX.tick(); if (this.i < 3) { this.c++; if (go && this.t > 20) { if (this.c < this.L[this.i].length * 2) this.c = 999; else { this.i++; this.c = 0; } } else if (this.c > this.L[this.i].length * 2 + 190) { this.i++; this.c = 0; } } else { this.cr += go ? 9 : 1.1; if (this.cr > this.roll.length * 52 + 760) Game.go(() => new Title(1)); } }
  draw(c) { const cam = { x: 210, z: 1 }; this.S.back(c, cam); this.sh.draw(c, 640, 640); cupDraw(c, 800, 636, 1.15); FX.draw(c, false); if (this.i < 3) { big(c, 'ŞAMPİYON', VW / 2, 80, 90); panel(c, 90, 588, 1100, 112); const l = wrap(c, this.L[this.i], 1030, 32); let n = Math.floor(this.c / 2); l.forEach((s, i) => { lab(c, s.slice(0, Math.max(0, n)), VW / 2, (l.length > 1 ? 625 : 645) + i * 40, 32, '#fff', { raw: 1 }); n -= s.length; }); } else { c.fillStyle = `rgba(5,5,26,${Math.min(.72, this.cr / 200)})`; c.fillRect(-60, -60, VW + 120, VH + 120); this.roll.forEach(([s, z], i) => { const y = 760 + i * 52 - this.cr; if (y > -60 && y < 780 && s) z === 1 ? big(c, s, VW / 2, y, 70) : lab(c, s, VW / 2, y, z ? 36 : 30, z ? '#ffe23a' : '#fff', z ? { it: 1, w: 900 } : {}); }); } }
}

/* ================= AYARLAR ================= */
class Options {
  constructor(inGame) {
    const S = Settings, cy = (k, a) => d => { S[k] = a[(a.indexOf(S[k]) + d + a.length) % a.length]; Store.save(); }, vol = k => (d, w) => { S[k] = w && S[k] + d > 10 ? 0 : clamp(S[k] + d, 0, 10); Audio2.vol(); Store.save(); }, bar = v => v ? '▮'.repeat(Math.ceil(v / 2)) + ' ' + v : 'KAPALI'; this.t = 0;
    const it = []; if (!inGame) it.push({ s: 'ZORLUK', val: () => LVN[S.diff], adj: cy('diff', [0, 1, 2, 3]), d: 'Bilgisayarın kafası ne kadar çalışsın?' }, { s: 'RAUNT', val: () => ({ 1: 'TEK', 2: '3’TE 2', 3: '5’TE 3' })[S.rounds], adj: cy('rounds', [1, 2, 3]), d: 'Maçı almak için kaç raunt kazanmak gerekir.' }, { s: 'SÜRE', val: () => S.time ? String(S.time) : 'SINIRSIZ', adj: cy('time', [60, 99, 0]), d: 'Bir rauntun kaç saniye sürdüğü.' });
    it.push({ s: 'MÜZİK', val: () => bar(S.music), adj: vol('music'), d: 'Müzik sesi.' }, { s: 'EFEKT', val: () => bar(S.sfx), adj: vol('sfx'), d: 'Vuruş ve karakter sesleri.' }, { s: 'ANONSÖR', val: () => S.voice ? 'AÇIK' : 'KAPALI', adj: cy('voice', [0, 1]), d: 'Cihazında Türkçe konuşma sesi varsa rauntları okur.' }, { s: 'SARSINTI VE FLAŞ', val: () => S.shake ? 'AÇIK' : 'KAPALI', adj: cy('shake', [0, 1]), d: 'Sert vuruşlarda ekran titresin, parlasın mı?' }, { s: 'RİTİMLİ SÜPER', val: () => S.ritim ? 'AÇIK' : 'KAPALI', adj: cy('ritim', [0, 1]), d: 'Süper atınca yön tuşlarıyla ritim ekranı açılsın mı?' }, { s: 'TUŞLARI DEĞİŞTİR', f: () => Game.push(new Keys()), d: 'İki oyuncu için tuş ataması.' });
    if (!inGame) it.push({ s: 'VARSAYILANLAR', f: () => { Object.assign(S, { diff: 1, rounds: 2, time: 99, music: 6, sfx: 8, voice: 1, shake: 1, ritim: 1, keys: cloneKeys(DEFAULT_KEYS) }); Audio2.vol(); Store.save(); }, d: 'Her şeyi ilk haline döndür.' }); it.push({ s: 'GERİ', f: () => Game.pop(), d: 'Kaydedildi, geri dön.' });
    this.L = new List(it, { x: 300, y: 398 - it.length * 24, h: 48, w: 680, z: 33 });
  }
  tick() { this.t++; if (Input.menu.back) { Audio2.sfx('back'); Game.pop(); return; } const q = this.L.tick(); if (q) { Audio2.sfx('ok'); q.f(); } }
  draw(c) { bgMenu(c, this.t, '#7a2ab8', '#1a0a3a'); big(c, 'AYARLAR', VW / 2, 44, 54); panel(c, 240, this.L.o.y - 42, 800, this.L.it.length * 48 + 32); this.L.draw(c); hint(c, this.L.it[this.L.i].d + (this.L.it[this.L.i].adj ? '     (← → ile değiştir)' : '')); }
}
class Keys {
  constructor() { this.t = 0; this.r = 0; this.p = 0; this.w = 0; }
  cell(p, r) { return [470 + p * 370, 140 + r * 38.5, 330, 37]; }
  tick() {
    this.t++; const m = Input.menu, M = Input.mouse, n = ACT_LIST.length;
    if (this.w) { if (++this.w > 3) { const k = [...Input.codes].find(k => k !== 'Escape'); if (Input.codes.has('Escape')) { this.w = 0; Audio2.sfx('back'); } else if (k) { const K = Settings.keys, a = ACT_LIST[this.r], old = K[this.p][a][0]; for (const q of K) for (const b in q) { const j = q[b].indexOf(k); if (j >= 0) { if (j === 0 && !(q === K[this.p] && b === a)) q[b] = [old, ...q[b].slice(1)].filter((v, i, z) => z.indexOf(v) === i); else q[b].splice(j, 1); } } K[this.p][a] = [k, ...K[this.p][a].filter(v => v !== k && v !== old)]; Store.save(); this.w = 0; Audio2.sfx('ok'); } } return; }
    if (m.back) { Audio2.sfx('back'); Game.pop(); return; }
    const mv = (d, e) => { this.r = (this.r + d + n + 1) % (n + 1); this.p = (this.p + e + 2) % 2; Audio2.sfx('move'); }; if (m.up) mv(-1, 0); if (m.down) mv(1, 0); if (m.left || m.right) mv(0, 1);
    let hit = 0; if (M.moved || M.click) { for (let p = 0; p < 2; p++) for (let r = 0; r < n; r++) if (inR(M, this.cell(p, r))) { this.p = p; this.r = r; hit = 1; } if (inR(M, [470, 612, 340, 50])) { this.r = n; hit = 1; } }
    if (m.ok || (M.click && hit)) { if (this.r === n) { Audio2.sfx('ok'); Game.pop(); } else { this.w = 1; Audio2.sfx('ok'); } }
  }
  draw(c) {
    bgMenu(c, this.t, '#2a7ab8', '#0a1a3a'); big(c, 'TUŞLAR', VW / 2, 50, 58); panel(c, 90, 92, 1110, 516); lab(c, '1. OYUNCU', 635, 120, 28, '#ff8a7a', { it: 1, w: 900 }); lab(c, '2. OYUNCU', 1005, 120, 28, '#7ac0ff', { it: 1, w: 900 });
    ACT_LIST.forEach((a, r) => { const y = 140 + r * 38.5 + 17; lab(c, ACT_NAME[a], 120, y, 26, '#fff', { al: 'left', it: 1, w: 900 }); for (let p = 0; p < 2; p++) { const [x, Y, w, h] = this.cell(p, r), on = this.p === p && this.r === r; rr(c, x, Y, w, h - 4, 6); c.fillStyle = on ? (this.w ? '#ffd21e' : '#c8102a') : 'rgba(255,255,255,.1)'; c.fill(); const K = Settings.keys[p][a]; txt(c, on && this.w ? 'BİR TUŞA BAS…' : K.map(keyLabel).join('  /  ') || '—', x + w / 2, Y + h / 2 - 1, 24, { w: 700, fill: on && this.w ? '#1a0a10' : '#fff', max: w - 16 }); } });
    const on = this.r === ACT_LIST.length; rr(c, 470, 614, 340, 46, 6); c.fillStyle = on ? '#c8102a' : 'rgba(5,5,26,.7)'; c.fill(); txt(c, 'GERİ', 640, 638, 32, { it: 1 }); hint(c, this.w ? 'Atamak istediğin tuşa bas. ESC: vazgeç' : `ENTER: tuşu değiştir     Oyun kolu ${Input.padCount ? 'bağlı (' + Input.padCount + ')' : 'takılırsa kendiliğinden çalışır'}`);
  }
}

/* ================= HAREKET LİSTESİ ================= */
class Moves {
  constructor(id) { this.t = 0; this.i = Math.max(0, IDS.indexOf(id || 'mete')); this.fx = FX.list; FX.list = []; this.load(); }
  leave() { FX.list = this.fx; Audio2.mute = 0; }
  yer(i) { const n = IDS.length, a = Math.min(126, 1180 / n); return [640 - a * n / 2 + 5 + i * a, 84, a - 10, 84]; }
  load() { const a = IDS[this.i], b = IDS[(this.i + 3) % IDS.length]; FX.list = []; this.M = new Match({ a, b, quick: 1, training: 1 }); this.M.phase = 'fight'; this.M.pt = 99; this.k = 0; this.n = 40; this.cyc = 0; }
  tick() {
    this.t++; const m = Input.menu, M = Input.mouse; if (m.back || m.ok) { Audio2.sfx('back'); Game.pop(); return; } const mv = d => { this.i = (this.i + d + IDS.length) % IDS.length; Audio2.sfx('move'); this.load(); }; if (m.left || m.up) mv(-1); if (m.right || m.down) mv(1);
    if (M.click) { for (let i = 0; i < IDS.length; i++) if (inR(M, this.yer(i))) { if (i !== this.i) { this.i = i; Audio2.sfx('move'); this.load(); } return; } Audio2.sfx('back'); Game.pop(); return; }
    const W = this.M, f = W.f[0], o = W.f[1], sv = Settings.shake; Settings.shake = 0; Audio2.mute = this.cyc > 2; if (--this.n <= 0 && f.s === 'idle' && o.s === 'idle' && !W.proj.length) { const q = ['sp1', 'sp2', 'su'][this.k]; this.k = (this.k + 1) % 3; this.cyc++; const d = { sp1: 420, sp2: f.ch.id === 'ugur' ? 270 : f.ch.id === 'ilker' ? 330 : 170, su: f.ch.id === 'ugur' ? 170 : f.ch.id === 'ilker' ? 300 : 420 }[q]; f.x = STAGE_W / 2 - d / 2; o.x = f.x + d; f.dir = 1; o.dir = -1; o.hp = o.lag = 1000; f.meter = 100; this.cur = q; f.startSpecial(q); this.n = 120; } W.tick([0, 0], [0, 0]); Settings.shake = sv; Audio2.mute = 0;
  }
  draw(c) {
    const id = IDS[this.i], m = MOVES[id], C = CH[id]; bgMenu(c, this.t, ACC[id], ACC2[id]); big(c, 'HAREKET LİSTESİ', VW / 2, 40, 48);
    IDS.forEach((k, i) => { const [x, y, w] = this.yer(i), on = i === this.i; c.fillStyle = '#05051a'; c.fillRect(x - 4, y - 4, w + 8, 92); c.fillStyle = vgrad(c, y, y + 84, ACC[k], ACC2[k]); c.fillRect(x, y, w, 84); c.save(); c.beginPath(); c.rect(x, y, w, 84); c.clip(); put(c, portrait(k, 0, w, 84, 1.2, { cy: .56 }), x, y); if (!on) { c.fillStyle = 'rgba(8,8,40,.5)'; c.fillRect(x, y, w, 84); } c.restore(); c.lineWidth = on ? 5 : 2; c.strokeStyle = on ? '#ffe23a' : '#c8d4f4'; c.strokeRect(x, y, w, 84); });
    // canlı gösterim
    const X = 40, Y = 190, W = 560, H = 330; c.save(); rr(c, X, Y, W, H, 8); c.lineWidth = 12; c.strokeStyle = '#05051a'; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#ffd21e'; c.stroke(); c.clip(); c.fillStyle = vgrad(c, Y, Y + H, '#8aa4c8', '#c8d4e4', '#7a86a0'); c.fillRect(X, Y, W, H); c.fillStyle = '#5a6684'; c.fillRect(X, Y + H - 66, W, 66); const s = .56; c.translate(X + W / 2, Y + H - 34); c.scale(s, s); const M = this.M; c.translate(-M.cam.x - VW / 2, -FLOOR); if (M.sf) { c.fillStyle = 'rgba(4,2,26,.6)'; c.fillRect(-200, -400, 3000, 1400); } for (const f of M.f) f.drawShadow(c); FX.draw(c, true); M.f[1].draw(c); M.f[0].draw(c); for (const p of M.proj) p.draw(c); FX.draw(c, false); c.restore();
    if (this.cur) txt(c, m[this.cur].name, X + W / 2, Y + 30, 30, { it: 1, fill: GOLD, st: '#05051a', sw: 7, max: W - 30 }); big(c, C.name, X + 6, 556, 50, { al: 'left', max: 330 }); lab(c, C.about, X + 6, 598, 22, '#fff', { al: 'left', max: 560 }); lab(c, kl(0, 'bl') + ': blok    ' + kl(0, 'bl') + ' + ' + kl(0, 'hp') + ' yakında: fırlatma', X + 6, 634, 20, '#c8d4f4', { al: 'left', max: 560 }); lab(c, '↓↘→ + yumruk ve →↓↘ + yumruk da özel güçleri çıkarır', X + 6, 662, 20, '#c8d4f4', { al: 'left', max: 560 });
    [['sp1', kl(0, 'sp'), 'ÖZEL'], ['sp2', '↓ + ' + kl(0, 'sp'), 'ÖZEL 2'], ['su', kl(0, 'su'), 'SÜPER']].forEach(([q, k, n], i) => { const y = 190 + i * 160, on = this.cur === q; panel(c, 630, y, 610, 146, { ol: on ? '#ff4a3a' : '#e8b83a' }); rr(c, 650, y + 18, 118, 62, 8); c.fillStyle = q === 'su' ? '#c8102a' : '#1c4fd0'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); txt(c, k, 709, y + 50, 36, { fill: '#fff', max: 104 }); lab(c, n, 709, y + 106, 20, '#ffe23a'); txt(c, m[q].name, 794, y + 42, 36, { it: 1, al: 'left', fill: GOLD, st: '#05051a', sw: 7, max: 430 }); const l = wrap(c, m[q].desc, 420, 21); l.forEach((s, j) => lab(c, s, 794, y + 80 + j * 26, 21, '#fff', { al: 'left', sw: 0, st: null })); });
    hint(c, Input.isTouch ? 'Yüzlere dokun: karakter değiştir' : '← → : karakter değiştir     ESC: geri');
  }
}
