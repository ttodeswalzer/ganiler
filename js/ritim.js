'use strict';
/* GANİLER — dövüşün yerine geçen iki ekran. Fight.ara içinde yaşarlar; tick() 1 döndürünce dövüşe geri dönülür.
   RITIM   : oyuncu süper atınca açılır. Oklar daireye gelince aynı yöne basılır (1. oyuncu WASD, 2. oyuncu ok tuşları; kol ve çubuk da olur).
             Tutturulan her vuruşta dövüşçü zıplayan araba gibi yaylanıp rakibe vurur. Hasarı kendi vermez: isabet oranı süperin
             gücünü belirler (Fighter.ritimK: 0 - 1.35). Her okun puanı zamanlamanın sapmasıyla azalır, kaçan ok 0'dır; neredeyse hiç tutmazsa süper
             boşa gider. %80 ve üstünde rakip sersemler ve süper kaçmaz.
             Ayarlar > RİTİMLİ SÜPER ile kapanır. Bilgisayar, gösteri maçı ve denge ölçümü bu ekranı görmez (ritimK = 1).
   BITIRIS : Bora'nın final maçındaki fatality. Son vuruşta rakip düşmez, sırayla yön tuşu istenir. Zeynep ölmez: sonraki sahnede konuşuyor. */
const YON = [{ b: B_UP, a: 'up', r: -Math.PI / 2, q: '#5ae07a' }, { b: B_DN, a: 'down', r: Math.PI / 2, q: '#ffb01e' }, { b: B_LT, a: 'left', r: Math.PI, q: '#ff4a6a' }, { b: B_RT, a: 'right', r: 0, q: '#3ad0ff' }], YON_HEP = B_UP | B_DN | B_LT | B_RT;
// yuvarlak içinde ok, altında oyuncunun kendi tuşu
function okCiz(c, x, y, i, side, r = 34, o = {}) {
  const Y = YON[i]; c.save(); c.translate(x, y); c.globalAlpha = o.al === undefined ? 1 : o.al; const s = o.s || 1; c.scale(s, s); dot(c, '#05051a', 0, 0, r + 5); dot(c, o.col || Y.q, 0, 0, r); dot(c, 'rgba(255,255,255,.22)', 0, -r * .2, r * .74);
  c.save(); c.rotate(Y.r); poly(c, [r * .66, 0, r * .02, -r * .56, r * .02, -r * .22, -r * .6, -r * .22, -r * .6, r * .22, r * .02, r * .22, r * .02, r * .56]); c.lineJoin = 'round'; c.strokeStyle = '#05051a'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#fff'; c.fill(); c.restore();
  if (o.tus !== 0 && !Input.isTouch) txt(c, kl(side, Y.a), 0, r + 20, 22, { fill: '#fff', st: '#05051a', sw: 6 }); c.restore();
}

class Ritim {
  constructor(F, f) {
    this.F = F; this.f = f; this.o = f.opp; this.p = f.side; this.t = 0; this.n = 0; this.pu = 0; this.kombo = 0; this.yazi = null; this.isik = 0; this.son = 0; this.fx = [];
    const ara = [30, 27, 23, 20][Settings.diff]; this.ara = ara; this.hiz = 560 / (ara * 2.6); this.G = 11; this.T0 = 78;          // G: isabet penceresi (kare)
    this.L = []; let t = this.T0, e = -1; for (let i = 0; i < 8; i++) { let k = irnd(0, 3); if (k === e) k = (k + irnd(1, 3)) % 4; e = k; this.L.push({ t, k, d: 0 }); t += i % 4 === 2 && Settings.diff > 1 ? Math.round(ara * .75) : ara; } this.bit = t + 14;
    const mk = (q, d) => { const s = new Show(q.ch.id, q.palIdx, d, 1.24); s.a.pal = q.pal; return s; }; this.A = mk(f, 1); this.B = mk(this.o, -1); this.ya = { y: 0, v: 0, r: 0, s: 1 }; this.yb = { y: 0, v: 0, r: 0, s: 1 };
    Audio2.dim(.4); Audio2.sfx('start');
  }
  // yaylanma: yön yukarıysa hoplar, aşağıysa çöker, yanlarda sallanır
  yay(q, k, g) { if (k === 0) q.v = -15 * g; else if (k === 1) q.s = 1 - .3 * g; else q.r = (k === 2 ? -1 : 1) * .3 * g; if (k > 1) q.v = -5 * g; }
  tikla(q) { q.v += 1.5; q.y += q.v; if (q.y > 0) { q.y = 0; q.v = q.v > 4 ? -q.v * .42 : 0; } q.r *= .86; q.s += (1 - q.s) * .16; }
  vurdu(n, sap) {                                                             // sap: kaç kare geç (eksi: erken). 3 kareye kadar tam puan, pencerenin ucunda .25
    const s = Math.abs(sap), puan = s <= 3 ? 1 : 1 - .75 * (s - 3) / (this.G - 3), tam = s <= 3, laf = this.f.ch.laf, met = this.f.pal.metal; n.d = tam ? 2 : 1; this.pu += puan; this.kombo++; this.isik = 9; this.yazi = { s: tam ? 'TAM!' : puan > .6 ? 'İYİ' : sap < 0 ? 'ERKEN' : 'GEÇ', t: 0, q: tam ? ['#fff', '#ffe23a', '#ff8a0a'] : ['#fff', '#7af0c0'] };
    // Deniz kimseye dokunmaz: o ekranda da yalnızca konuşur
    const poz = laf ? { ...P.stand, lean: [-4, 8, 4, 6][n.k], nhx: 8, nhy: [-16, 14, 4, 12][n.k], fhx: 17, fhy: [-20, 8, -10, -4][n.k], nt: 'open', ft: 'open', ex: n.k % 2 ? 'laugh' : 'shout' } : P[['chpH', 'chkH', 'hkH', 'hpH'][n.k]];
    this.A.pose(poz); this.B.pose(P[['hitH', 'hitC', 'hitL', 'hitH'][n.k]]); this.pz = 15; this.yay(this.ya, n.k, 1); this.yay(this.yb, n.k, tam ? 1.15 : .8);
    Audio2.sfx(laf ? 'pop' : met ? 'distH' : this.f.pal.kizil ? 'dumH' : tam ? 'hitH' : 'hitL'); Audio2.sfx('square'); if (tam) this.f.voice(laf ? 'laf' : 'ha'); this.fx.push({ t: 0, tam, k: n.k, s: laf ? pick(this.f.ch.laflar) : null });
  }
  kacti(n) { n.d = -1; this.kombo = 0; this.yazi = { s: 'KAÇTI', t: 0, q: ['#fff', '#ff5a3a'] }; this.A.pose(P.hitL); this.B.pose({ ...P.stand, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'laugh' }); this.pz = 15; Audio2.sfx('err'); }
  get guc() { return this.oran < .1 ? 0 : 1.35 * this.oran; }                  // hasar çarpanı
  get oran() { return this.pu / this.L.length; }
  tick() {
    const t = ++this.t; if (this.isik > 0) this.isik--; if (this.yazi) this.yazi.t++; for (const q of this.fx) q.t++; this.fx = this.fx.filter(q => q.t < 20);
    if (this.pz > 0 && --this.pz === 0) { this.A.pose(null); this.B.pose(null); } this.tikla(this.ya); this.tikla(this.yb); this.A.tick(); this.B.tick();
    if (t >= this.T0 - this.ara * 2 && (t - this.T0) % this.ara === 0 && t < this.bit) { Audio2.sfx('dumL'); if (!this.pz) { this.ya.s = .95; this.yb.s = .95; } }   // tempo
    if (t < this.bit) {
      const bas = Input.yon[this.p] & YON_HEP; if (bas) { const n = this.L.filter(n => !n.d && Math.abs(n.t - t) <= this.G).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0]; if (n) { if (bas & YON[n.k].b) this.vurdu(n, t - n.t); else this.kacti(n); } }
      for (const n of this.L) if (!n.d && t > n.t + this.G) this.kacti(n); return 0;
    }
    if (t === this.bit) { const r = this.oran; Audio2.sfx(r >= .8 ? 'pickc' : r >= .45 ? 'ok' : 'err'); if (r >= .8) this.f.voice(this.f.ch.laf ? 'laf' : 'shout'); this.A.pose(null); }
    if (t < this.bit + 46) return 0; this.uygula(); return 1;
  }
  uygula() {
    const f = this.f, o = this.o, r = this.oran, W = f.W; f.ritimK = this.guc; if (!f.ritimK) { f.endMove(); f.go('idle'); W.note(f.side, 'SÜPER TUTMADI!'); return; }   // hiç tutturamadı: süper çıkmaz, çubuk da boşa gider
    W.note(f.side, `RİTİM %${Math.round(r * 100)}`); W.white = 5;
    if (r >= .8 && !o.dead && o.h <= 0 && o.inv <= 0 && ['idle', 'crouch', 'block', 'attack', 'hit', 'dizzy'].includes(o.s)) {        // sersem ve süperin menziline çekilir
      const [a, b] = (AIP[f.ch.id] || { sup: [100, 600] }).sup, d = clamp(Math.abs(o.x - f.x), a + 10, Math.max(a + 20, b * .75)); o.endMove(); o.vx = o.kb = 0; o.go('dizzy'); o.dz = 150; o.stun = 0; o.mash = 0; o.x = clamp(f.x + f.dir * d, 74, STAGE_W - 74);
    }
  }
  draw(c) {
    const t = this.t, id = this.f.ch.id, a = ACC[id], b = ACC2[id], vur = this.isik / 9, gir = easeOut(Math.min(1, t / 14)); bgRays(c, t, mix(b, '#05050f', .55), mix(a, '#0a0618', .62 - vur * .3), VW / 2, 330, 14, .006);
    // seyirci ve sahne
    c.fillStyle = 'rgba(4,3,16,.86)'; for (let i = 0; i < 26; i++) { const x = i * 52 - 10, y = 396 + (i * 37) % 26 - Math.abs(Math.sin(t * .1 + i * 2.1)) * 12; circ(c, x, y, 25); c.fill(); c.fillRect(x - 32, y + 16, 64, 120); if (i % 3 === 0) c.fillRect(x + 16, y - 46, 11, 70); }
    c.fillStyle = vgrad(c, 470, 720, mix(b, '#1a1430', .4), '#05050f'); c.fillRect(-60, 470, VW + 120, 320); c.save(); c.globalAlpha = .28 + vur * .3; for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) if ((r + i + Math.floor(t / this.ara)) % 3 === 0) { const y0 = 470 + r * r * 13, y1 = 470 + (r + 1) * (r + 1) * 13, k0 = 1 + r * .16, k1 = 1.16 + r * .16; fillPoly(c, a, [640 + (i - 6) * 120 * k0, y0, 640 + (i - 5) * 120 * k0, y0, 640 + (i - 5) * 120 * k1, y1, 640 + (i - 6) * 120 * k1, y1]); } c.restore();
    for (const s of [-1, 1]) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .13 + vur * .14; const w = Math.sin(t * .05 * s) * 120; fillPoly(c, a, [640 + s * 520, -20, 640 + s * 120 + w - 100, 560, 640 + s * 120 + w + 100, 560]); c.restore(); }
    // dövüşçüler: yaylanan gövde
    const ciz = (S, q, x) => { c.save(); c.translate(x, 566 + q.y); c.rotate(q.r); c.scale(1 + (1 - q.s) * .5, q.s); S.draw(c, 0, 0, q.y > -6); c.restore(); }; ciz(this.B, this.yb, lerp(1500, this.f.ch.laf ? 850 : 778, gir)); ciz(this.A, this.ya, lerp(-220, this.f.ch.laf ? 470 : 512, gir));
    for (const q of this.fx) { const u = q.t / 20, x = 690, y = [290, 520, 400, 350][q.k]; if (q.s) { c.save(); FXD.laf(c, { x: 660, y: 200, s: q.s, size: 30, dir: 1 }, u); c.restore(); } else { c.save(); FXD.star(c, { x, y, s: q.tam ? 1.5 : 1, kind: 'heavy', seed: q.k + 3, t: q.t, life: 20 }, u, 1 - u); c.restore(); } }
    // ok yolu
    const dok = Input.isTouch, X0 = 250, Y0 = dok ? 62 : 640;   // telefonda düğmeler altı kapattığı için yol üstte
    c.fillStyle = 'rgba(5,5,26,.86)'; c.fillRect(-60, Y0 - 52, VW + 120, 104); c.strokeStyle = a; c.lineWidth = 4; line(c, -60, Y0 - 52, VW + 60, Y0 - 52); line(c, -60, Y0 + 52, VW + 60, Y0 + 52); const nab = 1 + Math.max(0, 1 - ((t - this.T0) % this.ara + this.ara) % this.ara / 9) * .12;
    c.lineWidth = 9; c.strokeStyle = '#05051a'; circ(c, X0, Y0 - 8, 44 * nab); c.stroke(); c.lineWidth = 5; c.strokeStyle = vur ? '#ffe23a' : '#fff'; c.stroke();
    for (const n of this.L) { const x = X0 + (n.t - t) * this.hiz; if (n.d > 0 || x > VW + 60) continue; if (n.d < 0) { if (t - n.t < 30) okCiz(c, x, Y0 - 8 + (t - n.t), n.k, this.p, 30, { al: Math.max(0, 1 - (t - n.t) / 30), col: '#5a6080' }); } else okCiz(c, x, Y0 - 8, n.k, this.p, 30); }
    // başlık, sonuç
    const G0 = dok ? 126 : 92; if (!dok) big(c, this.f.sp ? this.f.sp.name : '', VW / 2, 52, 54, { max: 900 }); panel(c, 440, G0, 400, 26, { r: 6 }); c.fillStyle = vgrad(c, G0 + 4, G0 + 22, '#fff6b0', '#ffb01e'); c.fillRect(445, G0 + 5, 390 * this.oran, 16); c.fillStyle = '#fff'; c.fillRect(445 + 390 * .8, G0, 3, 26);
    if (t < this.T0 + 20) hint(c, Input.isTouch ? 'Ok daireye gelince çubuğu o yöne it' : 'Ok daireye gelince o yönün tuşuna bas', dok ? 176 : 546);
    if (this.kombo > 1) txt(c, `${this.kombo} SERİ`, 250, dok ? 240 : 190, 54, { it: 1, fill: GOLD, st: '#2a0a10', sw: 11 });
    if (this.yazi && this.yazi.t < 24 && t < this.bit) txt(c, this.yazi.s, X0, dok ? 146 : 556, 46, { it: 1, fill: this.yazi.q, st: '#05051a', sw: 10, scale: this.yazi.t < 5 ? 1.5 - this.yazi.t * .1 : 1 });
    if (t >= this.bit) { const r = this.oran, k = Math.min(1, (t - this.bit) / 7); c.save(); c.translate(VW / 2, 280); c.scale(lerp(2.6, 1, easeOut(k)), lerp(2.6, 1, easeOut(k))); c.globalAlpha = k; big(c, r >= .8 ? 'EFSANE!' : r >= .55 ? 'FENA DEĞİL' : r >= .25 ? 'İDARE EDER' : this.guc ? 'REZALET' : 'TUTMADI!', 0, 0, 128, { max: 1000 }); lab(c, this.guc ? `SÜPER GÜCÜ %${Math.round(this.guc * 100)}` : 'HASAR YOK', 0, 86, 34); c.restore(); }
    if (t < 10) { c.fillStyle = `rgba(255,255,255,${1 - t / 10})`; c.fillRect(-60, -60, VW + 120, VH + 120); }
  }
}

/* ================= BİTİRİŞ (Bora, 14. bölüm) ================= */
class Bitiris {
  constructor(F, f) {                                                       // f: bitirilecek olan
    this.F = F; this.f = f; this.b = f.opp; this.t = 0; this.ust = 1; this.ph = 0; this.i = 0; this.sure = [560, 480, 400, 340][Settings.diff]; this.yan = 0;
    this.L = [3, 1, 3, 0, 2, 0].map(k => k); if (Math.random() < .5) this.L = [1, 3, 0, 2, 1, 0];
    const M = F.M; M.phase = 'bitir'; M.pt = 0; M.proj.length = 0; M.slow = 0; f.hp = f.lag = 1; f.inv = 1e6; f.endMove(); f.go('dizzy'); f.dz = 1e6; f.h = 0; f.y = FLOOR; f.vx = f.vy = f.kb = 0; f.p.rot = 0;
    const b = this.b; if (b.h <= 0) { b.endMove(); b.go('idle'); } b.vx = b.kb = 0; Audio2.dim(.35); Audio2.sfx('gong'); Audio2.say('Bitir!');
  }
  tick() {
    const t = ++this.t, F = this.F, M = F.M; if (this.yan > 0) this.yan--;
    if (this.ph === 0) {
      M.tick([0, 0], [0, 0]); F.S.tick(M); this.f.dz = 1e6; if (t < 30) return 0;
      const bas = Input.yon[0] & YON_HEP; if (bas) { if (bas & YON[this.L[this.i]].b) { this.i++; Audio2.sfx('distL'); if (this.i >= this.L.length) { this.ph = 1; this.t = 0; this.ust = 0; this.kur(); } } else { this.i = 0; this.yan = 14; Audio2.sfx('err'); } }
      if (t > this.sure) { this.birak(0); return 1; } return 0;
    }
    return this.sinema();
  }
  birak(tam) { const M = this.F.M, f = this.f; M.phase = 'fight'; M.pt = 200; f.inv = 0; f.fatal = 1; f.ko(-f.dir, tam ? { vx: 12, vy: 15 } : {}); if (tam) M.note(0, 'FATALITY!'); }
  kur() {
    FX.clear(); const mk = (q, d) => { const s = new Show(q.ch.id, q.palIdx, d, 1.5); s.a.pal = q.pal; return s; }; this.A = mk(this.b, 1); this.B = mk(this.f, -1); this.A.a.mid = strapGuitar; this.by = 0; this.sars = 0; this.ak = 0; this.n = 0; Audio2.dim(.12); Audio2.sfx('gok'); Audio2.voice('bora', 'growl');
  }
  /* 0-70 ilk akor, 70-190 altı akor (röntgen), 190-250 rakip havada, solo; 250 yıldırım; 300 düşüş; 330 yazı; 470 son */
  sinema() {
    const t = this.t, A = this.A, B = this.B, k = Math.sin(t * 1.3); if (this.sars > 0) this.sars--; if (this.ak > 0) this.ak--; A.a.mid = strapGuitar;
    const gitar = { py: 45, lean: -4, head: t % 14 < 7 ? -10 : 18, nhx: 1, nhy: 24 + k * 4, fhx: 25, fhy: 12, ft: 'grab', ex: 'shout', nfx: -20, ffx: 18 };
    A.pose(t < 250 ? gitar : t < 300 ? { ...gitar, py: 41, head: -22, nhx: 6, nhy: -24, nt: 'horns' } : { ...P.stand, nhx: 1, nhy: 24, fhx: 17, fhy: -27, ft: 'horns', head: -6, ex: 'shout' });
    if (t < 70) B.pose({ ...P.stand, lean: -8, nhx: 13, nhy: -4, fhx: 22, fhy: -6, armFront: 1, ex: 'saskin' });
    if (t === 24) { Audio2.sfx('powerchord'); this.sars = 16; }
    if (t >= 70 && t < 190 && (t - 70) % 20 === 0) { this.n++; this.ak = 9; this.sars = 14; Audio2.sfx('distH'); Audio2.sfx('hitX'); this.f.voice('hurt'); B.pose(P[this.n % 2 ? 'hitH' : 'hitL']); }
    if (t === 190) { Audio2.sfx('solo'); B.pose({ ...P.stand, py: 48, lean: -16, head: -26, nhx: -22, nhy: -12, fhx: 26, fhy: -14, nt: 'open', ft: 'open', nfx: -10, nfy: 4, nfa: 40, ffx: 10, ffy: 5, ffa: 40, ex: 'shout' }); }
    if (t >= 190 && t < 270) this.by = lerp(this.by, -112, .07); if (t === 250) { Audio2.sfx('gok'); Audio2.sfx('slam'); Audio2.sfx('hitX'); this.ak = 26; this.sars = 40; this.f.voice('ko'); }
    if (t > 276 && this.by < 0) { this.by = Math.min(0, this.by + (t - 276) * 1.6); if (this.by === 0) { Audio2.sfx('slam'); this.sars = 26; B.pose(P.lie); B.a.pose(mkPose(B.a.ch.idle, P.lie), 1); } }
    if (t === 334) { Audio2.sfx('ko'); Audio2.sfx('powerchord'); Audio2.say('Fatality!'); }
    A.tick(); B.tick(); if (t < 480) return 0; this.birak(1); return 1;
  }
  draw(c) {
    if (this.ph === 0) {                                                    // dövüş ekranının üstüne: komut şeridi
      const t = this.t, k = t < 8 ? lerp(3, 1, easeOut(t / 8)) : 1 + Math.sin(t * .2) * .03; c.fillStyle = `rgba(20,0,6,${Math.min(.5, t * .02)})`; c.fillRect(-60, -60, VW + 120, VH + 120);
      c.save(); c.translate(VW / 2, 200); c.scale(k, k); big(c, 'BİTİR!', 0, 0, 130, { fill: ['#fff', '#ffb0a0', '#e01424', '#6a0410'] }); c.restore(); if (t < 24) return;
      const w = 92, x0 = VW / 2 - w * (this.L.length - 1) / 2 + (this.yan ? rnd(-9, 9) : 0); panel(c, x0 - 62, 268, w * (this.L.length - 1) + 124, 132, { ol: this.yan ? '#ff2a1a' : '#e8b83a' });
      this.L.forEach((q, i) => okCiz(c, x0 + i * w, 324, q, 0, 32, i < this.i ? { col: '#ffe23a' } : i === this.i ? { s: 1.12 + Math.sin(t * .3) * .06 } : { al: .55 }));
      const u = clamp(1 - (t - 30) / (this.sure - 30), 0, 1); c.fillStyle = '#05051a'; c.fillRect(390, 410, 500, 14); c.fillStyle = u < .3 ? '#ff2a1a' : '#ffe23a'; c.fillRect(393, 413, 494 * u, 8); hint(c, Input.isTouch ? 'Çubuğu sırayla bu yönlere it. Yanlışta baştan başlar.' : 'Yön tuşlarına sırayla bas. Yanlışta baştan başlar.', 452); return;
    }
    const t = this.t, sar = this.sars > 0 && Settings.shake ? this.sars * .6 : 0, R = this.ak > 0; c.save(); c.translate(rnd(-sar, sar), rnd(-sar, sar)); c.fillStyle = vgrad(c, 0, VH, '#05020a', '#2a0612', '#0a0206'); c.fillRect(-60, -60, VW + 120, VH + 120);
    // hoparlör duvarı ve ses halkaları
    for (let i = 0; i < 7; i++) for (let r = 0; r < 3; r++) { const x = i * 190 - 30, y = 500 - r * 150, s = 1 + (R ? .12 : Math.max(0, Math.sin(t * .6 + i + r)) * .04); bx(c, x, y - 140, 180, 146, '#15101a', '#000', 6, 4); for (const [q, w] of [['#2c2230', 56], ['#0c080e', 44], ['#3a1a26', 22 * s]]) dot(c, q, x + 90, y - 66, w); }
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const r = ((t * 13 + i * 130) % 780) + 40; c.strokeStyle = `rgba(255,30,60,${.4 * (1 - r / 820)})`; c.lineWidth = 14; c.beginPath(); c.arc(430, 380, r, -.9, .9); c.stroke(); } c.restore();
    c.fillStyle = vgrad(c, 590, 740, '#2a1420', '#050208'); c.fillRect(-60, 596, VW + 120, 200);
    if (t >= 250 && t < 272) { const q = seeded(t >> 1); for (const [w, col] of [[44, 'rgba(255,60,90,.6)'], [20, '#ffd0dc'], [8, '#fff']]) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); let x = 850; c.moveTo(x, -40); for (let y = 40; y < 420; y += 60) { x = 850 + (q() - .5) * 130; c.lineTo(x, y); } c.lineTo(850, 430); c.stroke(); } }
    this.A.draw(c, 400, 640); const isk = R && (t < 190 || t > 249);        // röntgen: gövde kararır, iskelet parlar
    c.save(); c.translate(850, 640 + this.by); if (t > 190 && t < 276) c.rotate(Math.sin(t * .2) * .1); this.B.draw(c, 0, 0, this.by > -5); if (isk) this.iskelet(c); c.restore();
    if (t > 290 && t % 4 < 3) for (let i = 0; i < 4; i++) { const u = ((t * .7 + i * 17) % 68) / 68; dot(c, `rgba(150,140,150,${.34 * (1 - u)})`, 800 + i * 34 + Math.sin(u * 7 + i) * 14, 600 - u * 210, 12 + u * 26); }
    if (isk) txt(c, ['KRAAANG!', 'DJENT!', 'BRRRÜT!', 'GRÖÖV!'][this.n % 4], 850, 150, 92, { it: 1, fill: ['#fff', '#ff5a7a', '#c8102a'], st: '#05020a', sw: 18 }); c.restore();
    if (t >= 250 && t < 262) { c.fillStyle = `rgba(255,255,255,${Settings.shake ? .9 * (1 - (t - 250) / 12) : .25})`; c.fillRect(0, 0, VW, VH); }
    if (t > 334) { const k = Math.min(1, (t - 334) / 9); c.save(); c.translate(VW / 2, 150); c.scale(lerp(3, 1, easeOut(k)), lerp(3, 1, easeOut(k))); c.globalAlpha = k; big(c, 'FATALITY', 0, 0, 176, { fill: ['#ff9a9a', '#e01424', '#7a0410'], max: 1100 }); c.restore(); if (t > 370) lab(c, 'SON NOTA. Kimse ölmedi, yalnızca kulakları çınlıyor.', VW / 2, 252, 30, '#ffd8dc', { max: 1000 }); }
    c.fillStyle = '#000'; const h = 46 * Math.min(1, t / 12); c.fillRect(-60, -60, VW + 120, 60 + h); c.fillRect(-60, VH - h, VW + 120, 60 + h);
  }
  iskelet(c) {
    const a = this.B.a, J = a.J, U = a.U * 1.5; c.scale(-U, U); if (a.p.rot) { c.translate(J.pel[0], J.pel[1]); c.rotate(a.p.rot * D2R); c.translate(-J.pel[0], -J.pel[1]); } c.lineCap = 'round';
    const kem = (...p) => { for (const [w, q] of [[5.4, 'rgba(20,4,40,.9)'], [2.8, '#f4ffe8']]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(...p[0]); for (const z of p.slice(1)) c.lineTo(...z); c.stroke(); for (const z of p) dot(c, q, z[0], z[1], w * .74); } };
    c.globalAlpha = .55; c.fillStyle = '#1a0630'; oval(c, (J.pel[0] + J.neck[0]) / 2, (J.pel[1] + J.neck[1]) / 2, 17, 22); c.fill(); c.globalAlpha = 1; kem(J.pel, J.neck, J.hb); kem(J.ns, J.ne, J.nh); kem(J.fs, J.fe, J.fh); kem(J.pel, J.nk, J.nf); kem(J.pel, J.fk, J.ff);
    c.strokeStyle = '#f4ffe8'; c.lineWidth = 1.8; for (let i = 1; i < 5; i++) { const u = i / 5.4, x = lerp(J.neck[0], J.pel[0], u), y = lerp(J.neck[1], J.pel[1], u); c.beginPath(); c.moveTo(x - 9, y + 2); c.quadraticCurveTo(x, y - 4, x + 9, y + 2); c.stroke(); }
    const h = a.headPt([2, -8]), r = 40 * J.hs; dot(c, 'rgba(20,4,40,.9)', h[0], h[1], r + 1.6); dot(c, '#f4ffe8', h[0], h[1], r); dot(c, '#1a0630', h[0] + 1, h[1], r * .26); dot(c, '#1a0630', h[0] + r * .62, h[1], r * .22); c.fillStyle = '#1a0630'; c.fillRect(h[0] - 1, h[1] + r * .5, r * .8, 1.4);
  }
}
