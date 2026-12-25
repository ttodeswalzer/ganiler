'use strict';
/* GANİLER — ara sahne motoru: konuşma kutusu, yürüyen oyuncular, Getz, çekici.
   İçerik burada değil hikaye.js'te durur. Bir sahne, sırayla işlenen adımlardan oluşur:

   ['sezer', 'metin', 'smile']          konuşma (üçüncüsü yüz ifadesi: heads.js EXPR). Kimse konuşmuyorsa ['anlat', 'metin']
   { gir: { gulnaz: { x, dir, poz, pal } } }  sahneye oyuncu ekle      { cik: ['gulnaz'] }  oyuncu çıkar
   { git: { gulnaz: 900 }, v: 4, yan: 1 }  yürüt. yan: 1 beklemeden sıradaki adıma geçer
   { poz: { gulnaz: 'otur' } }             duruş: POZ ya da poses.js P anahtarı, null = dövüş duruşu, 'kazan' = zafer hareketi
   { yon: { gulnaz: -1 } }                 yüzünü çevir (1 sağ, -1 sol)
   { tut: { bigo: fn } }                eline eşya ver: fn(c, A), null = bırak
   { kam: 500 }  { bekle: 60 }  { ses: 'horn' }  { muzik: 'title' }  { titre: 12 }
   { kart: 'yazı' }                     karartıp zaman geçti kartı gösterir; kart: 'x', yap: fn ekran karanlıkken çalışır
   { yap: S => ... }                    serbest. S = Sahne; false dönerse sonraki karede yeniden çağrılır (animasyon beklemek için)
   Konumlar dövüş dünyasının koordinatı: 0..STAGE_W (1900), kamera S.kam ile S.kam + 1280 arasını görür. */

const POZ = {
  dur: { ...P.stand },
  otur: { py: 27, px: -4, lean: 2, bend: 2, nhx: 17, nhy: 17, fhx: 21, fhy: 15, nfx: 11, nfy: 0, nfa: 0, ffx: 17, ffy: 0, ffa: 0, nt: 'open', ft: 'open', ex: 'smile' },
  isaret: { ...P.stand, lean: 5, fhx: 40, fhy: 2, ft: 'point', ex: 'shout' },
  kollar: { ...P.stand, nhx: 13, nhy: 19, fhx: 9, fhy: 17, armFront: 1, ex: 'smirk' },
  eller: { ...P.stand, lean: -4, nhx: 14, nhy: 2, fhx: 24, fhy: 0, nt: 'open', ft: 'open', ex: 'saskin' },
  uzat: { ...P.stand, lean: 14, fhx: 38, fhy: 14, ft: 'grab', ex: 'smirk' },
  gitar: { py: 47, lean: -3, head: 6, nhx: 1, nhy: 24, fhx: 25, fhy: 12, ft: 'grab', ex: 'flat', nfx: -12, ffx: 12 }, telefon: { ...P.stand, fhx: 15, fhy: -4, ft: 'grab', head: 8, ex: 'flat' },
  yat: { ...P.lie }, diz: { ...P.kneel }, tehdit: { ...P.stand, lean: 12, head: 6, ex: 'fight' },
  yumruk: { ...P.hpH, ex: 'shout' }, sendele: { ...P.stand, py: 43, px: -6, lean: -20, head: -16, nhx: -6, nhy: 2, fhx: 14, fhy: -8, nt: 'open', ft: 'open', ex: 'hurt', nfx: -20, ffx: 14 },   // ara sahnede kavga
  basi: { ...P.stand, nhx: 3, nhy: 22, fhx: 14, fhy: -14, ft: 'open', ex: 'flat' },
};

/* ---------- eşyalar ---------- */
// 2005 model okyanus mavisi Hyundai Getz, yandan. (0, 0) = iki tekerin ortası, yer hizası. Sağa bakar.
function getz(c, x, y, o = {}) {
  const [M, H, S] = o.renk || ['#1478b4', '#3ba6dc', '#0b4a78'],   // renk: başka bir arabaysa [orta, açık, koyu], yazısı da çıkmaz
     OL = '#14101c', yol = o.yol || 0;
  c.save(); c.translate(x, y + Math.sin((o.t || 0) * .7) * (o.motor ? 1.3 : 0)); c.scale(o.dir || 1, 1); c.rotate(o.egim || 0); c.lineJoin = 'round'; c.lineCap = 'round';
  c.fillStyle = 'rgba(4,2,16,.4)'; oval(c, 0, 2, 380, 17); c.fill();
  // gövde: kısa burun, dik bagaj
  const b = new Path2D('M-352,-58 L-356,-128 C-356,-150 -350,-162 -342,-172 L-306,-262 C-298,-280 -284,-287 -262,-289 C-170,-296 -60,-294 6,-282 C42,-274 74,-248 146,-186 C214,-180 276,-166 318,-146 C340,-136 350,-120 352,-96 L354,-58 C354,-46 346,-42 334,-42 L-334,-42 C-346,-42 -352,-46 -352,-58 Z');
  c.strokeStyle = OL; c.lineWidth = 12; c.stroke(b); c.fillStyle = vgrad(c, -290, -42, H, M, S); c.fill(b);
  c.save(); c.clip(b); c.fillStyle = 'rgba(255,255,255,.32)'; c.beginPath(); c.moveTo(-356, -160); c.quadraticCurveTo(-60, -186, 340, -140); c.lineTo(340, -133); c.quadraticCurveTo(-60, -176, -356, -150); c.fill(); c.fillStyle = '#24232c'; c.fillRect(-360, -74, 720, 40); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-360, -74, 720, 4); c.restore();
  // camlar ve içeridekiler: o.on (direksiyon), o.arka
  const w1 = new Path2D('M-62,-184 L-62,-268 C-30,-268 -10,-266 4,-262 C34,-252 66,-222 104,-184 Z'), w2 = new Path2D('M-196,-184 L-192,-268 L-78,-269 L-78,-184 Z'), w3 = new Path2D('M-302,-184 L-276,-252 C-272,-264 -266,-267 -254,-268 L-212,-268 L-214,-184 Z');
  for (const [p, kim, px] of [[w1, o.on, -50], [w2, o.arka, -196], [w3, null, 0]]) {
    c.strokeStyle = OL; c.lineWidth = 8; c.stroke(p); c.fillStyle = vgrad(c, -270, -184, '#5a86a8', '#22344a'); c.fill(p); c.save(); c.clip(p);
    if (kim) { const k = portrait(kim, 0, 120, 110, .82, { ex: o.ex || 'smirk', cy: .5 }); put(c, k, px, -276); if (p === w1) { c.strokeStyle = OL; c.lineWidth = 7; c.beginPath(); c.ellipse(66, -190, 8, 24, .4, 0, TAU); c.stroke(); } }
    fillPoly(c, 'rgba(255,255,255,.2)', [px + 70, -180, px + 92, -180, px + 134, -290, px + 112, -290]); c.restore();
  }
  // kapı çizgileri, kollar, çıta, ayna
  c.strokeStyle = 'rgba(8,20,40,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-70, -182); c.lineTo(-70, -70); c.moveTo(118, -180); c.quadraticCurveTo(130, -120, 112, -70); c.moveTo(-206, -182); c.quadraticCurveTo(-214, -130, -176, -72); c.stroke();
  for (const X of [-60, -194]) bx(c, X, -160, 34, 9, H, OL, 2.6, 4); c.fillStyle = '#1c2a3c'; c.fillRect(-300, -112, 560, 10); bx(c, 86, -206, 32, 26, M, OL, 4, 8);
  // farlar, stop, plaka, yakıt kapağı
  fillPoly(c, '#f4f8ff', [286, -154, 322, -140, 342, -114, 300, -122]); c.strokeStyle = OL; c.lineWidth = 4; c.stroke(); dot(c, '#ffe9a0', 316, -128, 8); fillPoly(c, '#e01c2c', [-352, -168, -334, -176, -326, -116, -354, -112]); c.stroke(); c.fillStyle = '#ff9a3a'; c.fillRect(-350, -132, 20, 9); bx(c, 326, -86, 26, 13, '#ffb43a', OL, 3, 3); circ(c, -276, -140, 13); c.strokeStyle = 'rgba(8,20,40,.6)'; c.lineWidth = 2.6; c.stroke();
  if (!o.renk) txt(c, 'GETZ', -262, -92, 20, { fill: '#e8eef8', it: 1 }); if (o.far) { c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(330, 0, 700, 0); g.addColorStop(0, 'rgba(255,240,180,.55)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(326, -140); c.lineTo(700, -190); c.lineTo(700, 0); c.lineTo(326, -112); c.fill(); c.globalCompositeOperation = 'source-over'; }
  // tekerler: çelik jant kapağı
  for (const X of [-226, 226]) { c.fillStyle = OL; c.beginPath(); c.arc(X, -56, 70, Math.PI, 0); c.fill(); dot(c, OL, X, -52, 57); dot(c, '#2c2a32', X, -52, 51); c.save(); c.translate(X, -52); c.rotate(yol / 52); dot(c, '#c4cad6', 0, 0, 34); c.fillStyle = '#6a7284'; for (let i = 0; i < 7; i++) { c.rotate(TAU / 7); c.fillRect(-3.4, 11, 6.8, 18); } dot(c, '#e8ecf4', 0, 0, 9); c.restore(); }
  c.restore();
}
// Kafe takımı: sandalye arkada, masa önde çizilir
const kafe = {
  sandalye(c, x, y, d) { c.strokeStyle = '#14101c'; c.lineJoin = 'round'; for (const [w, col] of [[13, '#14101c'], [7, '#c88044']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(x - d * 44, y - 136); c.lineTo(x - d * 34, y - 50); c.lineTo(x - d * 42, y); c.moveTo(x - d * 34, y - 50); c.lineTo(x + d * 26, y - 50); c.lineTo(x + d * 32, y); c.stroke(); } },
  masa(c, x, y, dolu = 1) {
    bx(c, x - 7, y - 84, 14, 84, '#5a606e', '#14101c', 4); bx(c, x - 40, y - 8, 80, 10, '#5a606e', '#14101c', 4, 4); bx(c, x - 78, y - 96, 156, 14, '#f0ece2', '#14101c', 4.6, 6); if (!dolu) return;
    for (const d of [-48, 34]) { bx(c, x + d - 9, y - 117, 20, 20, '#fff', '#14101c', 3.4, 4); c.fillStyle = '#6a4028'; c.fillRect(x + d - 7, y - 115, 16, 5); }
    c.fillStyle = '#fff'; oval(c, x - 6, y - 98, 27, 5); c.fill(); c.strokeStyle = '#14101c'; c.lineWidth = 3; c.stroke(); if (dolu > 1) { fillPoly(c, '#6a3420', [x - 24, y - 101, x + 14, y - 101, x + 10, y - 126, x - 20, y - 122]); c.stroke(); c.fillStyle = '#fff4e4'; c.fillRect(x - 21, y - 114, 32, 4); dot(c, '#e01c2c', x - 6, y - 129, 5); }   // pasta (dolu = 2)
  },
};
const cekiciP = { x: 0, dir: 1, t: 0 };                      // süper hareketteki çekiciyi sahnede de kullan
function cekiciCiz(c, x, dir, t) { Object.assign(cekiciP, { x, dir, t }); c.save(); PROJ.cekici.draw(c, cekiciP); c.restore(); }

/* ---------- oyuncu: Show'un yürüyebilen hali ---------- */
class Oyuncu extends Show {
  constructor(id, o) { super(id, o.pal || 0, o.dir || 1, 1.07); this.x = o.x; this.hedef = null; this.poz(o.poz === undefined ? 'dur' : o.poz); for (let i = 0; i < 20; i++) super.tick(); }
  poz(p) { const a = this.a; this.win = 0; a.endMove(); if (this.tutF) a.over = this.tutF; if (p === 'kazan') { this.win = 1; return; } this.fix = p === null ? null : typeof p === 'string' ? POZ[p] || P[p] : p; }
  tut(f) { this.tutF = f; this.a.over = f; }
  tick(v) {
    const a = this.a;
    if (this.hedef != null) {         // != : Show kurucusu tick'i hedef daha tanımsızken çağırır
      const d = this.hedef - this.x, s = Math.sign(d); if (Math.abs(d) <= v) { this.x = this.hedef; this.hedef = null; a.vx = 0; }
      else {
        this.x += s * v; a.dir = s; a.vx = v * s; a.t++; this.t++; if (--a.blink < -5) a.blink = irnd(70, 240);
        a.walk(1); Object.assign(a.tp, { lean: a.tp.lean - 2, nhx: 0, nhy: 25, fhx: 12, fhy: 24, nt: 'open', ft: 'open', ex: 'flat' }); a.tp.nhx += Math.sin(a.walkPh * TAU) * 9; a.tp.fhx -= Math.sin(a.walkPh * TAU) * 9;   // gardsız, kol sallayarak yürü
        approachPose(a.p, a.tp, .45); a.resolve(); a.hair(); return;
      }
    }
    if (this.cal) { const t = this.t, k = Math.sin(t * 1.25); this.fix = { ...POZ.gitar, head: 6 + Math.sin(t * .31) * 14, nhy: 24 + k * 2.6, fhy: 12 + Math.sin(t * .13) * 3 }; this.a.mid = strapGuitar;
      if (this.cal === 2) {                                              // death metal: çift tempolu sağ el, saç savurma, arada böğürme
        const g = t % 110 > 40 && t % 110 < 84; this.fix = { ...POZ.gitar, py: 44 + Math.sin(t * .5) * 1.2, lean: g ? -8 : 10 + Math.sin(t * .5) * 9, head: g ? -14 : 12 + Math.sin(t * .5) * 28, nhx: 1, nhy: 24 + Math.sin(t * 2.4) * 3, fhx: 25, fhy: 12 + Math.sin(t * .4) * 4, nfx: -18, ffx: 18, ex: g ? 'shout' : 'grit' };
        if (t % 110 === 42) { Audio2.voice('remi', 'growl'); FX.word(this.x + 60, FLOOR - 470, pick(['BRÖÖÖRGH!', 'GRUAAAH!', 'ÖÖÖAAARGH!']), { size: 64, life: 46, fill: ['#fff', '#ff5a5a', '#8a0a1a'] }); }
      } }   // cal: gitar çalıyor (Remi)
    super.tick();
  }
}

/* ---------- sahne ---------- */
class Sahne {
  constructor(D, bitti) {
    this.D = D; this.bitti = bitti; this.t = 0; this.i = -1; this.kam = this.kamH = D.kam === undefined ? 310 : D.kam; this.kutu = 0; this.o = {}; this.kr = 0; this.esc = 0; this.sars = 0; this.v = {}; Input.solo = true;
    this.S = mkStage(D.harita, IDS); if (D.bos) this.S.crowd.l.length = 0; FX.clear(); Audio2.music(D.muzik || STAGES[D.harita].music);
    this.gir(D.kadro || {}); if (D.kur) D.kur(this); this.sonraki();
  }
  leave() { FX.clear(); Audio2.dim(1); }
  gir(k) { for (const id in k) { this.o[id] = new Oyuncu(id, k[id]); if (k[id].cal) this.o[id].cal = k[id].cal; } }
  bit() { if (this.son) return; this.son = 1; this.bitti(); }
  sonraki() {
    for (; ;) {
      this.i++; this.at = 0; const q = this.a = this.D.adim[this.i]; if (!q) { this.konus = null; this.bit(); return; }
      if (Array.isArray(q)) { this.konus = { id: q[0], s: q[1], ex: q[2] || 'flat', n: 0 }; return; }
      if (q.gir) this.gir(q.gir); if (q.cik) for (const id of q.cik) delete this.o[id];
      if (q.poz) for (const id in q.poz) this.o[id].poz(q.poz[id]); if (q.yon) for (const id in q.yon) this.o[id].a.dir = q.yon[id]; if (q.tut) for (const id in q.tut) this.o[id].tut(q.tut[id]);
      if (q.kam !== undefined) this.kamH = q.kam; if (q.ses) Audio2.sfx(q.ses); if (q.muzik) Audio2.music(q.muzik); if (q.titre) this.sars = q.titre;
      if (q.git) { this.hiz = q.v || 4; for (const id in q.git) this.o[id].hedef = q.git[id]; }
      this.konus = null; const bekler = !q.kart && q.yap && q.yap(this) === false;          // yap önce çalışır, aynı adımdaki bekle sonra sayılır
      if (q.kart || q.bekle || (q.git && !q.yan) || bekler) return;
    }
  }
  tick() {
    this.t++; this.at++; this.S.tick(null); FX.tick(); for (const id in this.o) this.o[id].tick(this.hiz || 4);
    if (this.esc > 0) this.esc--; if (this.sars > 0) this.sars--; this.kam += (this.kamH - this.kam) * .07; this.kutu += ((this.konus ? 1 : 0) - this.kutu) * .16;
    if (this.son) return; const m = Input.menu, q = this.a;
    if (m.back) { if (this.esc) { Audio2.sfx('back'); this.bit(); return; } this.esc = 130; Audio2.sfx('move'); }
    if (this.konus) {
      const k = this.konus, dol = k.n >= k.s.length; if (!dol) { k.n += .75; if (this.t % 7 === 0 && k.id !== 'anlat') Audio2.sfx('move'); }
      if (this.at > 6 && (m.ok || Input.mouse.click)) { if (!dol) k.n = k.s.length; else { Audio2.sfx('ok'); this.sonraki(); } } return;
    }
    if (q.kart) { this.kr = Math.min(1, this.at < 110 ? this.at / 18 : (130 - this.at) / 20); if (this.at === 24 && q.yap) q.yap(this); if (this.at > 129) { this.kr = 0; this.sonraki(); } return; }
    if (q.bekle) { if (this.at >= q.bekle) this.sonraki(); return; }
    if (q.git && !q.yan) { if (Object.keys(q.git).every(id => !this.o[id] || this.o[id].hedef === null)) this.sonraki(); return; }
    if (q.yap) { if (q.yap(this) !== false) this.sonraki(); }
  }
  draw(c) {
    const cam = { x: this.kam, z: 1 }, D = this.D, k = this.kutu, s = this.sars && Settings.shake ? this.sars * .6 : 0;
    c.fillStyle = '#05051a'; c.fillRect(-60, -60, VW + 120, VH + 120);
    // konuşma varken dünya yukarı kayar: kutu kimsenin ayağını kapatmaz
    c.save(); c.beginPath(); c.rect(0, 0, VW, VH); c.clip(); c.translate(rnd(-s, s), rnd(-s, s) - k * 128); drawBack(c, this.S, cam); c.translate(-cam.x, 0); FX.draw(c, true); if (D.arka) D.arka(c, this);
    for (const id in this.o) { const o = this.o[id]; o.draw(c, o.x, o.derin ? FLOOR + o.derin : FLOOR); } if (D.on) D.on(c, this); FX.draw(c, false); c.restore();
    const b = 34; c.fillStyle = '#05051a'; c.fillRect(0, 0, VW, b); c.fillRect(0, VH - b - k * 152, VW, b + k * 152 + 4);
    if (k > .5 && this.konus) this.konusCiz(c, clamp((k - .5) * 2.4, 0, 1));
    if (this.kr > 0) { c.fillStyle = `rgba(4,4,20,${this.kr})`; c.fillRect(-60, -60, VW + 120, VH + 120); c.globalAlpha = this.kr; lab(c, this.a.kart, VW / 2, VH / 2, 46, '#fff', { it: 1, w: 900, max: 1100 }); c.globalAlpha = 1; }
    lab(c, this.esc ? (Input.isTouch ? 'BİR DAHA GERİ: SAHNEYİ ATLA' : 'BİR DAHA ESC: SAHNEYİ ATLA') : (Input.isTouch ? 'GERİ: ATLA' : 'ESC: ATLA'), 1180, 18, 17, this.esc ? '#ffe23a' : '#8a94b8', { al: 'right', sw: 0, st: null });
  }
  konusCiz(c, al) {
    const q = this.konus, an = q.id === 'anlat', dolu = q.n >= q.s.length, A = this.o[q.id], pal = A ? this.D.kizil && q.id === 'ilker' ? CH.ilker.pals.length - 1 : A.a.palIdx || 0 : q.pal || 0;
    c.save(); c.globalAlpha = al; const x = an ? 120 : 236, w = an ? 1040 : 1010; panel(c, x, 548, w, 154, { ol: an ? '#6a78a8' : ACC[q.id] });
    if (!an) {
      const ex = !dolu && q.id !== 'anlat' && (this.t >> 3) % 2 && ['flat', 'smile', 'smirk', 'fight', 'uzgun'].includes(q.ex) ? 'konus' : q.ex;   // ağız oynat
      c.save(); rr(c, 26, 510, 194, 192, 12); c.fillStyle = vgrad(c, 510, 702, ACC[q.id], ACC2[q.id]); c.fill(); c.lineWidth = 7; c.strokeStyle = '#05051a'; c.stroke(); c.clip(); put(c, portrait(q.id, pal, 194, 192, 1.72, { ex, cy: .47 }), 26, 510); c.restore(); rr(c, 26, 510, 194, 192, 12); c.lineWidth = 3; c.strokeStyle = '#ffe9a8'; c.stroke();
      c.font = `italic 900 30px ${FONT}`; const ad = CH[q.id].name, nw = c.measureText(ad).width + 44; fillPoly(c, '#05051a', [250, 566, 262, 526, 262 + nw, 526, 250 + nw, 566]); fillPoly(c, ACC[q.id], [256, 562, 266, 530, 256 + nw, 530, 246 + nw, 562]); txt(c, ad, 256 + nw / 2, 547, 30, { it: 1, fill: '#fff', st: '#05051a', sw: 5 });
    }
    const L = q.L || (q.L = wrap(c, q.s, w - 70, 29)); let n = Math.floor(q.n), y = an ? 625 - (L.length - 1) * 18 : 596; for (const s of L) { if (n <= 0) break; txt(c, s.slice(0, n), an ? 640 - (c.font = `700 29px ${FONT}`, c.measureText(s).width / 2) : x + 32, y, 29, { w: 700, al: 'left', fill: an ? '#c8d4f4' : '#fff' }); n -= s.length + 1; y += 37; }
    if (dolu && this.t % 40 < 26) fillPoly(c, '#ffe23a', [x + w - 40, 676, x + w - 18, 676, x + w - 29, 690]); c.restore();
  }
}
