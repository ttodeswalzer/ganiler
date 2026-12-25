'use strict';
/* GANİLER — ses: efektler, karakter sesleri ve müzik.
   Hiç ses dosyası yok; hepsi WebAudio ile anında üretilir. */

const Audio2 = (() => {
  let ac = null, out, sfxG, musG, echo, verb, noise, brown, sazB, cur = null, timer = 0, last = {}, duck = 1;
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const midi = s => { const m = /^([a-g])([#b]?)(-?\d)$/.exec(s); if (!m) throw new Error('nota: ' + s); return (+m[3] + 1) * 12 + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const R = (a, b) => a + Math.random() * (b - a);

  /* ---------- kurulum ---------- */
  function curve(k) { const n = 1024, a = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; a[i] = Math.tanh(k * x) / Math.tanh(k); } return a; }
  const CV = { soft: curve(3), hard: curve(14), fuzz: curve(36) };
  function buf(sec, fn) { const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * sec), ac.sampleRate), d = b.getChannelData(0); fn(d, ac.sampleRate); return b; }
  function init(ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && !AC) return false;
    ac = ctx || new AC(); last = {};
    const lim = ac.createDynamicsCompressor();
    lim.threshold.value = -13; lim.knee.value = 14; lim.ratio.value = 7; lim.attack.value = .003; lim.release.value = .18;
    out = ac.createGain(); out.gain.value = .8; out.connect(lim); lim.connect(ac.destination);
    sfxG = ac.createGain(); sfxG.connect(out); musG = ac.createGain(); musG.connect(out);
    noise = buf(2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    brown = buf(3, d => { let v = 0; for (let i = 0; i < d.length; i++) { v = (v + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = v * 3.4; } });
    // Tel sesi (Karplus-Strong): bağlama ve temiz gitar bundan çalınır, 220 Hz
    sazB = buf(2.2, (d, sr) => {
      const N = Math.round(sr / 220), r = new Float32Array(N); let lp = 0;
      for (let i = 0; i < N; i++) { lp = lp * .35 + (Math.random() * 2 - 1) * .65; r[i] = lp; }
      for (let i = 0; i < d.length; i++) { const j = i % N, k = (j + 1) % N; d[i] = r[j]; r[j] = (r[j] * .52 + r[k] * .48) * .9965; }
    });
    // kısa oda yankısı + gecikme
    verb = ac.createConvolver();
    const ir = ac.createBuffer(2, ac.sampleRate * 1.1, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = .32; verb.connect(vg); vg.connect(sfxG);
    echo = ac.createDelay(1); echo.delayTime.value = .27; const fb = ac.createGain(); fb.gain.value = .3; const eg = ac.createGain(); eg.gain.value = .3;
    echo.connect(fb); fb.connect(echo); echo.connect(eg); eg.connect(musG);
    vol();
    ac.onstatechange = () => { if (ac.state === 'running' && want && !cur) music(want.n, want.o); };
    return true;
  }
  function vol() {
    if (!ac) return;
    const q = v => Math.pow(v / 10, 1.5), t = ac.currentTime;
    sfxG.gain.setTargetAtTime(q(Settings.sfx) * 1.05, t, .02);
    musG.gain.setTargetAtTime(q(Settings.music) * .62 * duck, t, .05);
  }
  function unlock() {
    if (!ac && !init()) return;
    if (ac.state === 'suspended') ac.resume();
    if (want && !cur) music(want.n, want.o);
    voices();
  }

  /* ---------- temel taşlar ---------- */
  function env(t, v, a, d, dst) {
    const n = ac.createGain(); n.gain.setValueAtTime(.0001, t); n.gain.linearRampToValueAtTime(v, t + a); n.gain.exponentialRampToValueAtTime(.0001, t + a + d); n.connect(dst || sfxG); return n;
  }
  // salınıcı: frekans f0'dan f1'e kayar
  function os(t, type, f0, f1, a, d, v, dst) {
    const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + a + d);
    o.connect(env(t, v, a, d, dst)); o.start(t); o.stop(t + a + d + .03); return o;
  }
  // süzülmüş gürültü
  function nz(t, type, f0, f1, q, a, d, v, dst, b) {
    const s = ac.createBufferSource(); s.buffer = b || noise; s.loop = true; const f = ac.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + a + d);
    s.connect(f); f.connect(env(t, v, a, d, dst)); s.start(t, Math.random() * 1.4); s.stop(t + a + d + .03);
  }
  // çınlayan metal
  function metal(t, f, ps, d, v, dst) { ps.forEach((p, i) => os(t, i % 2 ? 'square' : 'triangle', f * p, f * p * .996, .001, d / (1 + i * .35), v / (1 + i * .8), dst)); }
  function drive(cv, lp, v, dst) { const i = ac.createGain(), s = ac.createWaveShaper(), f = ac.createBiquadFilter(), o = ac.createGain(); s.curve = CV[cv]; f.type = 'lowpass'; f.frequency.value = lp; o.gain.value = v; i.connect(s); s.connect(f); f.connect(o); o.connect(dst || sfxG); return i; }

  /* ---------- efektler ---------- */
  const SFX = {
    hitL(t) { nz(t, 'bandpass', 2100, 800, .8, .001, .07, 1.1); os(t, 'sine', 210, 85, .001, .09, .75); nz(t, 'highpass', 3600, 3600, .5, .001, .022, .6); },
    hitH(t) { nz(t, 'lowpass', 3200, 320, .7, .001, .17, 1.15); os(t, 'sine', 165, 44, .001, .22, 1.05); nz(t, 'bandpass', 1100, 420, 1, .001, .1, .9); nz(t, 'highpass', 4200, 4200, .5, .001, .035, .7); },
    hitX(t) { SFX.hitH(t); const d = drive('hard', 2600, .4); os(t, 'sawtooth', 120, 32, .001, .34, .8, d); nz(t + .01, 'lowpass', 5200, 180, .7, .001, .42, .9); os(t, 'sine', 92, 26, .002, .5, 1); },
    slap(t) { nz(t, 'bandpass', 2600, 1500, 1.4, .001, .055, 1.7); nz(t, 'highpass', 5200, 5200, .5, .001, .02, .9); os(t, 'triangle', 460, 190, .001, .05, .5); },
    whoosh(t) { nz(t, 'bandpass', 700, 2100, 1.3, .05, .1, 1.2); },
    whooshH(t) { nz(t, 'bandpass', 380, 1500, 1.1, .08, .2, 1.3); os(t, 'sine', 130, 70, .05, .16, .15); },
    block(t) { nz(t, 'bandpass', 1300, 800, 1, .001, .07, 1.7); os(t, 'square', 330, 170, .001, .07, .34); os(t, 'triangle', 980, 700, .001, .06, .5); },
    clank(t) { metal(t, 640, [1, 1.51, 2.13, 2.92, 3.81], .42, .32); nz(t, 'highpass', 4000, 4000, .5, .001, .03, .7); },
    grab(t) { nz(t, 'bandpass', 900, 500, 1.4, .002, .08, .9); nz(t + .07, 'bandpass', 1200, 600, 1.4, .002, .07, .7); },
    jump(t) { nz(t, 'bandpass', 420, 1200, 1.1, .01, .1, .8); os(t, 'sine', 170, 330, .01, .09, .3); },
    land(t) { nz(t, 'lowpass', 620, 130, .7, .001, .1, .7); os(t, 'sine', 95, 46, .001, .09, .5); },
    thud(t) { nz(t, 'lowpass', 800, 80, .7, .001, .25, 1.2); os(t, 'sine', 90, 32, .001, .28, 1.1); },
    pop(t) { os(t, 'sine', 300, 1250, .002, .05, .7); os(t + .05, 'sine', 950, 280, .001, .05, .45); nz(t + .04, 'bandpass', 2400, 1800, 2, .001, .02, .6); },
    arm(t) { for (let i = 0; i < 6; i++) nz(t + i * .085, 'bandpass', 520, 1500, 1.8, .03, .045, .5 - i * .05); },
    charge(t) { const f = drive('soft', 1700, .3); os(t, 'sawtooth', 90, 420, .16, .2, .4, f); nz(t, 'bandpass', 600, 4200, 2, .2, .14, .3); },
    dragon(t) { const f = drive('hard', 1500, .4); os(t, 'sawtooth', 150, 62, .05, .6, .5, f); os(t, 'sawtooth', 157, 65, .05, .6, .5, f); nz(t, 'bandpass', 420, 1900, 1.2, .12, .5, .8); },
    dragonBig(t) { const f = drive('fuzz', 1300, .5); os(t, 'sawtooth', 130, 40, .1, 1.3, .6, f); os(t, 'sawtooth', 138, 43, .1, 1.3, .6, f); nz(t, 'bandpass', 260, 1700, .9, .3, 1.1, 1); os(t, 'sine', 70, 26, .02, 1.1, .8); },
    roll(t) { const g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); g.gain.value = .6; l.frequency.value = 13; lg.gain.value = .5; l.connect(lg); lg.connect(g.gain); g.connect(sfxG); l.start(t); l.stop(t + 1.2); nz(t, 'lowpass', 420, 240, .8, .05, 1, 2.2, g, brown); nz(t, 'bandpass', 900, 700, 2, .05, .8, .22, g); },
    fish(t) { const p = R(.85, 1.25); nz(t, 'bandpass', 1700 * p, 620 * p, 1.6, .001, .06, .8); os(t, 'sine', 820 * p, 260 * p, .001, .06, .4); },
    kemence(t) { const f = ac.createBiquadFilter(); f.type = 'peaking'; f.frequency.value = 1900; f.Q.value = 1.2; f.gain.value = 11; f.connect(sfxG); f.connect(verb); 'a4 b4 c5 b4 c5 d5 c5 b4 a4 b4 g4 a4 a4 b4 a4'.split(' ').forEach((n, i) => { const h = hz(midi(n)), s = t + i * .072; os(s, 'sawtooth', h, h, .012, .075, .2, f); os(s, 'sawtooth', h * 1.5, h * 1.5, .012, .06, .07, f); }); },
    whistle(t) { for (let i = 0; i < 9; i++) os(t + i * .035, 'sine', i % 2 ? 2350 : 2050, i % 2 ? 2300 : 2000, .006, .034, .22); os(t + .33, 'sine', 2250, 1700, .01, .2, .24); },
    wave(t) { nz(t, 'lowpass', 260, 2600, .6, .7, 1.1, 1.3); nz(t + .5, 'bandpass', 900, 3000, .6, .3, 1, .5); os(t, 'sine', 52, 34, .4, 1.4, .8); },
    distL(t) { const d = drive('fuzz', 2400, .3); os(t, 'sawtooth', 82.4, 78, .001, .1, .6, d); os(t, 'sawtooth', 123.5, 118, .001, .1, .5, d); nz(t, 'lowpass', 3000, 500, .7, .001, .07, .6); },   // öfkeli Bora'nın hafif ve sert vuruşu
    distH(t) { const d = drive('fuzz', 2800, .42); for (const h of [61.7, 62.2, 92.5, 123.4]) os(t, 'sawtooth', h, h * .94, .001, .42, .5, d); os(t, 'sine', 120, 38, .001, .26, 1); nz(t, 'lowpass', 4000, 300, .7, .001, .14, .8); },
    dumL(t) { os(t, 'sine', 98, 40, .001, .22, 1.1); nz(t, 'lowpass', 1400, 300, .7, .001, .09, .8); },   // zazalı İlker Abi'nin hafif ve sert vuruşu: derin bas, arkasından üfleme
    dumH(t) { const d = drive('soft', 700, .5); os(t, 'sine', 84, 26, .001, .6, 1.4); os(t, 'sawtooth', 55, 34, .001, .5, .6, d); nz(t, 'lowpass', 2600, 160, .7, .001, .2, 1); nz(t + .06, 'bandpass', 900, 260, .8, .05, .5, .5); },
    motor(t) { const d = drive('soft', 900, .4); os(t, 'sawtooth', 58, 128, .25, .8, .6, d); os(t, 'square', 29, 64, .25, .8, .4, d); nz(t, 'bandpass', 500, 1500, .8, .3, .7, .4); },
    para(t) { for (let i = 0; i < 9; i++) metal(t + i * .06, 1500 + (i * 397) % 900, [1, 1.51, 2.7], .22, .2); [523, 659, 784, 1047].forEach((f, i) => os(t + i * .07, 'square', f, f, .004, .26, .3)); },   // Can'ın kasası: kazanma zili ve para
    gok(t) { nz(t, 'lowpass', 900, 60, .6, .01, 1.9, 1.1); os(t, 'sine', 62, 30, .02, 1.1, .7); },   // gök gürültüsü
    chug(t) { const d = drive('fuzz', 2600, .34); [0, .1, .2, .4].forEach(s => { os(t + s, 'sawtooth', 82.4, 82, .002, .08, .5, d); os(t + s, 'sawtooth', 123.5, 123, .002, .08, .4, d); }); },
    solo(t) { const d = drive('hard', 3800, .24); d.gain.value = 1; const e = ac.createGain(); e.gain.value = .3; e.connect(verb); 'e4 g4 a4 b4 d5 e5 g5 e5 d5 e5 g5 a5 b5 a5 g5 e5 d5 e5 b4 d5 e5 g5 b5 d6 e6'.split(' ').forEach((n, i) => { const h = hz(midi(n)); os(t + i * .068, 'sawtooth', h * .97, h, .003, .09, .55, d); os(t + i * .068, 'square', h * .97, h * 1.004, .003, .08, .2, d); }); },
    powerchord(t) { const d = drive('fuzz', 3000, .42); [82.4, 82.9, 123.5, 164.8, 165.6].forEach(h => os(t, 'sawtooth', h, h, .003, 1.3, .4, d)); nz(t, 'highpass', 5000, 5000, .5, .001, .8, .35); },
    fridge(t) { os(t, 'square', 100, 98, .01, .4, .14); nz(t, 'lowpass', 900, 200, .7, .001, .12, 1); metal(t + .06, 300, [1, 1.7, 2.6], .25, .26); nz(t + .1, 'highpass', 6000, 3500, .5, .05, .3, .18); },
    slam(t) { nz(t, 'lowpass', 3500, 60, .7, .001, .9, 1.8, null, brown); nz(t, 'lowpass', 5000, 160, .7, .001, .5, 1.2); os(t, 'sine', 95, 22, .001, .9, 1.4); for (let i = 0; i < 7; i++) nz(t + .12 + i * R(.05, .09), 'bandpass', R(600, 2200), 400, 2, .001, .05, .4); },
    square(t) { [220, 330, 440, 660].forEach((h, i) => os(t + i * .035, 'square', h, h, .001, .07, .3)); os(t + .14, 'square', 660, 110, .001, .22, .26); },
    stone(t) { nz(t, 'lowpass', 1200, 200, .8, .001, .2, 1.1); os(t, 'triangle', 140, 64, .001, .14, .7); nz(t + .05, 'bandpass', 2600, 1500, 3, .001, .05, .5); },
    super(t) { const f = drive('soft', 5200, .3); os(t, 'sawtooth', 70, 1500, .3, .16, .5, f); nz(t, 'highpass', 900, 7500, .6, .34, .12, .6); [1318, 1976, 2637, 3951].forEach((h, i) => { os(t + .4, 'sine', h, h, .002, 1.1 - i * .15, .22, sfxG); os(t + .4, 'sine', h, h, .002, .9, .1, verb); }); os(t + .4, 'sine', 120, 38, .002, .6, 1); },
    ko(t) { SFX.hitX(t); os(t, 'sawtooth', 220, 28, .002, 1.2, .3, drive('hard', 900, .5)); nz(t, 'lowpass', 4200, 90, .7, .002, 1.3, 1); nz(t, 'bandpass', 1500, 500, .7, .002, .5, .7, verb); },
    gong(t) { [98, 163, 229, 311, 408, 522, 671].forEach((h, i) => { os(t, 'sine', h * 1.01, h, .004, 2.3 - i * .22, .34 / (1 + i * .35)); }); nz(t, 'bandpass', 2400, 900, .7, .002, .5, .4); },
    fight(t) { SFX.powerchord(t); os(t, 'sine', 130, 40, .001, .3, 1); nz(t, 'lowpass', 4000, 400, .6, .001, .3, .8); },
    tick(t) { os(t, 'square', 1480, 1480, .001, .04, .2); os(t, 'sine', 740, 740, .001, .05, .3); },
    dizzy(t) { for (let i = 0; i < 6; i++) os(t + i * .13, 'sine', 2100 + (i % 3) * 320, 2900 + (i % 2) * 260, .01, .07, .16); },
    // menü
    move(t) { os(t, 'square', 700, 720, .001, .035, .16); nz(t, 'highpass', 4000, 4000, .5, .001, .012, .3); },
    ok(t) { os(t, 'square', 587, 587, .001, .06, .2); os(t + .06, 'square', 880, 880, .001, .14, .2); os(t, 'sine', 150, 60, .001, .14, .8); nz(t, 'lowpass', 3000, 400, .7, .001, .1, .5); },
    back(t) { os(t, 'square', 520, 260, .001, .1, .3); nz(t, 'lowpass', 1600, 400, .7, .001, .05, .4); },
    err(t) { os(t, 'square', 150, 140, .001, .09, .22); os(t + .11, 'square', 150, 140, .001, .12, .22); },
    coin(t) { os(t, 'square', 988, 988, .001, .07, .2); os(t + .075, 'square', 1319, 1319, .001, .42, .22); },
    start(t) { SFX.powerchord(t); SFX.gong(t); nz(t, 'lowpass', 6000, 200, .7, .002, .8, .9); },
    pickc(t) { SFX.ok(t); const d = drive('hard', 3000, .26); [146.8, 220, 293.7].forEach(h => os(t + .06, 'sawtooth', h, h, .003, .55, .4, d)); },
    // mekân sesleri
    gull(t) { const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2100; f.Q.value = 1; f.connect(sfxG); f.connect(verb); [0, .24, .42, .58].forEach((s, i) => { os(t + s, 'sawtooth', 1500 - i * 90, 980 - i * 60, .03, .15 - i * .02, .11, f); }); },
    horn(t) { const f = drive('soft', 620, .34); [87.3, 88.1, 130.8, 174.6].forEach(h => os(t, 'sawtooth', h * .985, h, .18, 1.9, .22, f)); os(t, 'sawtooth', 87, 87, .1, 1.5, .1, verb); },
    bell(t) { for (let i = 0; i < 3; i++) metal(t + i * .19, 1760, [1, 1.5, 2.4], .3, .1); },
    door(t) { for (let i = 0; i < 16; i++) nz(t + i * .055 + Math.sin(i) * .01, 'bandpass', R(900, 2200), 700, 2.4, .001, .04, .34); nz(t, 'lowpass', 500, 260, .7, .1, .8, .7, null, brown); SFX.clank(t + .95); },
    glass(t) { for (let i = 0; i < 10; i++) os(t + R(0, .2), 'sine', R(2400, 6800), R(2200, 6400), .001, R(.06, .3), .1); nz(t, 'highpass', 5200, 5200, .5, .001, .18, .5); },
    drip(t) { os(t, 'sine', 700, 1500, .002, .06, .24); },
    hammer(t) { metal(t, 900, [1, 1.62, 2.7, 3.3], .2, .17); },
    air(t) { nz(t, 'highpass', 3000, 5200, .6, .01, .35, .16); },
    crowd(t) { const f = ac.createGain(); f.gain.value = 1; f.connect(sfxG); f.connect(verb); nz(t, 'bandpass', 620, 1100, .8, .25, 1.3, .55, f); nz(t, 'bandpass', 1500, 1900, 1, .3, 1.1, .3, f); for (let i = 0; i < 6; i++) vox(t + R(0, .25), { f: [R(130, 260), R(200, 330), R(150, 220)], d: R(.7, 1.1), v: 'oa', vol: .1, s: R(.9, 1.2) }); },
  };
  const GAP = { hitL: .03, hitH: .03, hitX: .05, whoosh: .04, fish: .03, block: .04, pop: .05, move: .02, arm: .2 };
  const live = () => ac && Settings.sfx > 0 && (ac.state === 'running' || ac.startRendering);
  function sfx(n, at = 0) {
    if (!live() || api.mute) return;
    const f = SFX[n], t = ac.currentTime + .004 + at;
    if (!f || t - (last[n] ?? -9) < (GAP[n] || .03)) return;
    last[n] = t; f(t);
  }

  /* ---------- karakter sesleri: formant sentezi ---------- */
  const FM = { a: [760, 1180, 2550], e: [520, 1820, 2500], i: [290, 2250, 3000], o: [520, 880, 2450], u: [330, 820, 2300], y: [310, 1700, 2350], h: [560, 1450, 2500], w: [430, 1100, 2400] };
  function vox(t, o) {
    const d = o.d, g = env(t, .9 * (o.vol || .6), o.a || .018, d - (o.a || .018), o.dst || sfxG), s = o.s || 1, V = [...o.v], fs = [0, 1, 2].map(k => {
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = [6, 9, 11][k]; V.forEach((c, i) => { const h = FM[c][k] * s, at = t + d * i / Math.max(1, V.length - 1) * .8; if (i) f.frequency.linearRampToValueAtTime(h, at); else f.frequency.setValueAtTime(h, t); });
      const a = ac.createGain(); a.gain.value = [2.6, 1.9, .9][k]; f.connect(a); a.connect(g); return f;
    });
    if (o.wet) { const w = ac.createGain(); w.gain.value = o.wet; g.connect(w); w.connect(verb); }
    let src = ac.createGain(); src.gain.value = 1;
    if (o.r) { const sh = ac.createWaveShaper(); sh.curve = CV[o.r > .6 ? 'fuzz' : 'hard']; const am = ac.createGain(); am.gain.value = 1 - o.r * .5; const l = ac.createOscillator(); l.type = 'square'; l.frequency.value = o.rf || 38; const lg = ac.createGain(); lg.gain.value = o.r * .5; l.connect(lg); lg.connect(am.gain); l.start(t); l.stop(t + d + .05); src.connect(sh); sh.connect(am); fs.forEach(f => am.connect(f)); }
    else fs.forEach(f => src.connect(f));
    for (const k of [1, 1.006]) { const w = ac.createOscillator(); w.type = 'sawtooth'; const F = o.f; F.forEach((h, i) => { const at = t + d * i / Math.max(1, F.length - 1); if (i) w.frequency.linearRampToValueAtTime(h * k, at); else w.frequency.setValueAtTime(h * k, t); }); const q = ac.createGain(); q.gain.value = .32; w.connect(q); q.connect(src); w.start(t); w.stop(t + d + .04); }
    const b = ac.createBufferSource(); b.buffer = noise; b.loop = true; const bg = ac.createGain(); bg.gain.setValueAtTime(o.b === undefined ? .22 : o.b, t); bg.gain.linearRampToValueAtTime((o.b === undefined ? .22 : o.b) * .3, t + d); b.connect(bg); bg.connect(src); b.start(t, Math.random()); b.stop(t + d + .04);
  }
  const VC = {
    mete: { f: 128, s: .97, r: .12 }, omar: { f: 112, s: .92, r: 0 }, anil: { f: 158, s: 1.04, r: .16 }, bora: { f: 106, s: .95, r: .12 },
    ilker: { f: 84, s: .85, r: .5 }, ugur: { f: 122, s: 1, r: 0 }, sezer: { f: 146, s: 1.05, r: 0 },
    berko: { f: 138, s: 1, r: .2 }, tayfo: { f: 176, s: 1.1, r: .08 }, baron: { f: 88, s: .87, r: .35 }, gulnaz: { f: 225, s: 1.18, r: 0 }, can: { f: 116, s: .95, r: .16 }, nihat: { f: 144, s: 1.06, r: .05 }, levan: { f: 100, s: .9, r: .25 }, zibo: { f: 104, s: .93, r: .3 }, kaan: { f: 124, s: .98, r: .14 }, vehbi: { f: 92, s: .84, r: .55 }, deniz: { f: 214, s: 1.16, r: .02 }, zeynep: { f: 176, s: 1.02, r: .3 }, hidir: { f: 112, s: .93, r: .4 }, bigo: { f: 98, s: .9, r: .4 }, remi: { f: 134, s: 1.02, r: .1 }, sarp: { f: 118, s: .96, r: .2 }, sevko: { f: 108, s: .92, r: .45 }, cemo: { f: 150, s: 1.05, r: 0 },
  };
  function voice(id, ty) {
    if (!live() || api.mute) return;
    const c = VC[id] || VC.mete, t = ac.currentTime + .005, k = R(.94, 1.07), f = c.f * k, B = { s: c.s, r: c.r }, key = id + ty;
    if (t - (last[key] ?? -9) < .12) return; last[key] = t;
    if (ty === 'ha') vox(t, { ...B, f: [f * 1.35, f * 1.6, f * 1.1], v: 'ha', d: .2, vol: 1.25, b: .5 });
    else if (ty === 'shout') { if (id === 'ugur') vox(t, { ...B, f: [f, f * 1.05], v: 'ea', d: .3, vol: .6 }); else if (id === 'anil') { vox(t, { ...B, f: [f * 1.5, f * 2.1], v: 'uy', d: .2, vol: .75 }); vox(t + .2, { ...B, f: [f * 2.2, f * 2.3, f * 1.5], v: 'ha', d: .4, vol: .8, wet: .4 }); } else vox(t, { ...B, r: Math.max(.2, c.r), f: [f * 1.5, f * 2.2, f * 1.7], v: 'hya', d: .46, vol: 1.15, wet: .4 }); }
    else if (ty === 'laf') for (let i = 0; i < 3; i++) vox(t + i * .085, { ...B, f: [f * R(1.1, 1.5), f * R(.95, 1.25)], v: pick(['ha', 'ea', 'uy', 'oa', 'ew']), d: .075, vol: .7, b: .2 });   // hızlı hızlı konuşma
    else if (ty === 'roar') vox(t, { s: c.s * .95, r: .7, rf: 31, f: [f * 1.1, f * 1.9, f * 1.6, f * .9], v: 'waao', d: 1.05, vol: 1, wet: .6, b: .5 });
    else if (ty === 'growl') { vox(t, { s: .88, r: .9, rf: 27, f: [72, 84, 60], v: 'uoa', d: 1, vol: 1.05, wet: .7, b: 1.1 }); vox(t, { s: 1.1, r: .9, rf: 41, f: [96, 110, 70], v: 'oa', d: .8, vol: .5, b: 1.4 }); }
    else if (ty === 'laugh' || ty === 'laughBig') { const n = ty === 'laugh' ? 4 : 8; for (let i = 0; i < n; i++) vox(t + i * .135, { ...B, f: [f * (1.75 - i * .06), f * (1.35 - i * .05)], v: 'ha', d: .115, vol: ty === 'laugh' ? .6 : .85, b: .5, wet: .2 }); }
    else if (ty === 'hurt') vox(t, { ...B, r: Math.max(.15, c.r), f: [f * R(1.5, 1.8), f * 1.05], v: pick(['wo', 'uh', 'ew', 'aw']), d: R(.17, .25), vol: 1.15, b: .4 });
    else if (ty === 'ko') { vox(t, { ...B, r: Math.max(.3, c.r), f: [f * 2.1, f * 1.9, f * .8], v: 'aao', d: 1.15, vol: .95, wet: 1 }); }
  }

  /* ---------- anonsör: cihazda Türkçe ses varsa ---------- */
  let trv = null;
  function voices() { try { const v = speechSynthesis.getVoices().filter(v => /^tr/i.test(v.lang)); trv = v.find(v => /tolga|ahmet|male|erkek/i.test(v.name)) || v[0] || null; } catch (e) { trv = null; } }
  function say(s) {
    if (!Settings.voice || Settings.sfx <= 0 || !ac || api.mute) return;
    try {
      if (!trv) voices(); if (!trv) return;
      const u = new SpeechSynthesisUtterance(s); u.voice = trv; u.lang = 'tr-TR'; u.rate = 1.12; u.pitch = .5; u.volume = clamp(Settings.sfx / 8, 0, 1);
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* konuşma desteği yok: gong ve ekran yazısı yeter */ }
  }

  /* ================= MÜZİK =================
     Nota dizisi: "a3:3" = 3 adım süren la, ".:2" = es, "!d2" = avuç içi susturma, "e3+g#3" = akor. */
  const seq = s => { const m = new Map(); let p = 0; for (const k of s.trim().split(/[\s|]+/)) { const c = k.split(':'), l = +(c[1] || 1); let n = c[0]; if (n !== '.') { const q = n[0] === '!'; if (q) n = n.slice(1); m.set(p, { l, q, n: n.split('+').map(midi) }); } p += l; } return { m, len: p }; };
  const drum = o => { const m = new Map(); let len = 0; for (const k in o) { const s = o[k].replace(/\|/g, ''); len = Math.max(len, s.length); } for (const k in o) { const s = o[k].replace(/\|/g, ''); for (let i = 0; i < len; i++) { const c = s[i % s.length]; if (c !== '.') { if (!m.has(i)) m.set(i, []); m.get(i).push([k, c === 'x' ? .75 : c === 'X' ? 1 : .38]); } } } return { m, len, d: 1 }; };
  const T = (i, s, v = 1, x) => ({ i, v, ...x, ...seq(s) });
  const D = (o, v = 1) => ({ i: 'dr', v, ...drum(o) });

  const SONGS = {
    /* Kapak: ağır, törensel rock */
    title: () => ({
      bpm: 116, spb: 4, order: 'IABAB', loop: 1, parts: {
        I: { len: 64, tr: [T('brass', 'd3+a3:12 f3+c4:4 | g3+d4:12 f3+c4:4 | bb2+f3:12 c3+g3:4 | a2+e3:16', .8), T('bass', 'd1:12 f1:4 g1:12 f1:4 bb0:12 c1:4 a0:16'), D({ t: 'X.....X.X...X...|X.....X.X...X...|X.....X.X...X.X.|X.X.X.X.XXXXXXXX', c: 'X...............|................|X...............|................' })] },
        A: { len: 128, tr: [
          T('gtr', 'd2:3 !d2 !d2:2 d2:2 !d2:2 !d2:2 f2:4 | bb1:3 !bb1 !bb1:2 bb1:2 !bb1:2 !bb1:2 a1:4 | c2:3 !c2 !c2:2 c2:2 !c2:2 !c2:2 g2:4 | a1:3 !a1 !a1:2 a1:2 a1:4 c#2:4', .8),
          T('bass', 'd1:2 d1:2 d1:2 d1:2 d1:2 d1:2 f1:2 f1:2 | bb0:2 bb0:2 bb0:2 bb0:2 bb0:2 bb0:2 a0:2 a0:2 | c1:2 c1:2 c1:2 c1:2 c1:2 c1:2 g1:2 g1:2 | a0:2 a0:2 a0:2 a0:2 a0:2 a0:2 c#1:2 c#1:2'),
          T('lead', 'd4:3 e4 f4:4 a4:6 g4:2 | f4:4 d4:4 bb3:4 f4:4 | e4:3 f4 g4:4 c5:6 bb4:2 | a4:8 c#4:4 e4:4 | d5:3 c5 a4:4 f4:4 a4:4 | bb4:6 a4:2 g4:4 f4:4 | g4:4 bb4:4 a4:4 e4:4 | d4:10 .:2 a3:2 c4:2', .8),
          D({ k: 'X.....x.X.x.....', s: '....X.......X..-', h: 'x.x.x.x.x.x.x.x.', c: 'X...............|................|................|................' })] },
        B: { len: 64, tr: [
          T('gtr', 'g2:6 !g2:2 f2:4 g2:4 | a2:6 !a2:2 g2:4 f2:4 | bb2:8 c3:8 | a2:4 !a1:2 !a1:2 a2:4 !a1:2 !a1:2', .8), T('bass', 'g1:4 g1:4 f1:4 g1:4 a1:4 a1:4 g1:4 f1:4 bb1:4 bb1:4 c1:4 c1:4 a0:4 a0:4 a0:4 a0:4'),
          T('brass', 'g3+d4:8 bb3+f4:8 | a3+e4:8 c4+f4:8 | bb3+f4:8 c4+g4:8 | c#4+a4:16', .75), T('lead', 'd5:6 c5:2 bb4:4 a4:4 | c5:6 bb4:2 a4:4 g4:4 | f4:4 g4:4 a4:4 bb4:4 | a4:4 g4:2 f4:2 e4:4 c#4:4', .7),
          D({ k: 'X.x...x.X.x...x.', s: '....X.......X...|....X.......X...|....X.......X...|....X...X.X.XXXX', o: 'x...x...x...x...' })] },
      },
    }),
    /* Karakter seçimi: zıplayan funk */
    select: () => ({
      bpm: 122, spb: 4, order: 'AABA', loop: 1, parts: {
        A: { len: 64, tr: [
          T('bass', 'a1:2 .:1 a1 c2:2 d2:2 .:2 e2:2 g2:2 e2:2 | a1:2 .:1 a1 g1:2 a1:2 .:2 c2:2 d2 d#2 e2:2 | f1:2 .:1 f1 a1:2 c2:2 .:2 d2:2 c2:2 a1:2 | g1:2 .:1 g1 b1:2 d2:2 .:2 e2:2 d2:2 b1:2', 1.1),
          T('org', '.:4 a3+c4+e4:1 .:5 a3+c4+e4:1 .:1 a3+c4+e4:2 .:2 | .:4 a3+c4+g4:1 .:5 a3+c4+g4:1 .:1 a3+c4+e4:2 .:2 | .:4 a3+c4+f4:1 .:5 a3+c4+f4:1 .:1 a3+c4+f4:2 .:2 | .:4 b3+d4+g4:1 .:5 b3+d4+g4:1 .:1 b3+d4+f4:2 .:2', .8),
          T('saz', 'a4:2 c5:2 e5:2 d5:2 c5:1 d5:1 c5:2 a4:4 | .:2 g4:2 a4:2 c5:2 d5:2 d#5:1 d5:1 c5:4 | a4:2 c5:2 f5:2 e5:2 c5:1 d5:1 c5:2 a4:4 | .:2 b4:2 d5:2 g5:2 f5:2 d5:2 b4:4', .7),
          D({ k: 'X..x..x.X.....x.', s: '....X.......X..-', h: 'x-x-x-x-x-x-x-x-', p: '....x.......x...' })] },
        B: { len: 64, tr: [
          T('bass', 'd2:2 d2:2 a1:2 d2:2 f2:2 f2:2 d2:2 c2:2 | a1:2 a1:2 e1:2 a1:2 c2:2 c2:2 a1:2 g1:2 | f1:2 f1:2 c2:2 f1:2 g1:2 g1:2 d2:2 g1:2 | e1:2 e1:2 b1:2 e1:2 e2:2 d2:2 b1:2 g#1:2', 1.1),
          T('gtr', 'd2:4 .:2 d2:2 f2:4 .:4 | a1:4 .:2 a1:2 c2:4 .:4 | f1:4 .:4 g1:4 .:4 | e1:8 !e1:2 !e1:2 !e1:2 !e1:2', .6), T('lead', 'f4:4 a4:4 d5:6 c5:2 | c5:4 a4:4 e4:8 | a4:4 c5:4 b4:4 d5:4 | e5:8 d5:4 b4:4', .55),
          D({ k: 'X...x...X...x...', s: '....X.......X...|....X.......X...|....X.......X...|....X.......XXXX', h: 'x-x-x-x-x-x-x-x-' })] },
      },
    }),
    /* Kadıköy: hicaz makamı, darbuka, rock gitar */
    kadikoy: () => ({
      bpm: 128, spb: 4, order: 'RABAB', loop: 1, loopTo: 1, parts: {
        R: { len: 64, tr: [T('gtr', '!d2:2 !d2 !d2 d#2:2 !d2:2 !d2:2 f#2:2 !d2:2 d#2:2 | !d2:2 !d2 !d2 g2:2 f#2:2 d#2:2 d2:6', .8), T('bass', 'd1:2 d1 d1 eb1:2 d1:2 d1:2 f#1:2 d1:2 eb1:2 | d1:2 d1 d1 g1:2 f#1:2 eb1:2 d1:6'), D({ D: 'X.....x.X.......', T: '..x-..x...x-x-x-', k: 'X.......X.......' })] },
        A: { len: 128, tr: [
          T('gtr', '!d2:2 !d2 !d2 d#2:2 !d2:2 !d2:2 f#2:2 !d2:2 d#2:2 | !d2:2 !d2 !d2 g2:2 f#2:2 d#2:2 d2:6', .62), T('bass', 'd1:2 d1 d1 eb1:2 d1:2 d1:2 f#1:2 d1:2 eb1:2 | d1:2 d1 d1 g1:2 f#1:2 eb1:2 d1:6'),
          T('saz', 'a4:3 bb4 a4:2 g4:2 f#4:3 g4 a4:4 | g4:2 f#4:2 eb4:2 f#4:2 d4:8 | d5:3 c5 bb4:2 a4:2 bb4:3 a4 g4:4 | a4:2 g4:2 f#4:2 eb4:2 d4:8 | d5:2 eb5:2 d5:2 c5:2 d5:4 bb4:4 | c5:2 d5:2 c5:2 bb4:2 a4:8 | bb4:3 a4 g4:2 f#4:2 g4:2 a4:2 bb4:2 g4:2 | a4:2 f#4:2 g4:2 eb4:2 d4:8', 1.15),
          D({ D: 'X.....x.X.......', T: '..x-..x...x-x-x-', k: 'X.....x.X.......', s: '....X.......X...', h: 'x.x.x.x.x.x.x.x.' })] },
        B: { len: 128, tr: [
          T('gtr', 'g2:4 !g2:2 !g2:2 g2:4 !g2:2 !g2:2 | f2:4 !f2:2 !f2:2 f2:4 !f2:2 !f2:2 | eb2:4 !eb2:2 !eb2:2 eb2:4 !eb2:2 !eb2:2 | d2:4 !d2:2 !d2:2 d2:2 eb2:2 f#2:2 eb2:2', .72),
          T('bass', 'g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 | f1:2 f1:2 f1:2 f1:2 f1:2 f1:2 f1:2 f1:2 | eb1:2 eb1:2 eb1:2 eb1:2 eb1:2 eb1:2 eb1:2 eb1:2 | d1:2 d1:2 d1:2 d1:2 d1:2 eb1:2 f#1:2 eb1:2'),
          T('lead', 'g4:6 a4:2 bb4:4 a4:2 g4:2 | a4:6 g4:2 f4:4 c4:4 | g4:6 f4:2 eb4:4 g4:2 f4:2 | f#4:4 eb4:2 f#4:2 d4:8 | d5:6 c5:2 bb4:4 d5:4 | c5:6 bb4:2 a4:4 f4:4 | bb4:4 a4:4 g4:4 bb4:4 | a4:4 f#4:4 d4:8', .8),
          D({ k: 'X.x...x.X.x...x.', s: '....X.......X..-', o: 'x...x...x...x...', T: '..x-..x-..x-..x-', c: 'X...............|................|................|................' })] },
      },
    }),
    /* Grange: paspal blues-rock, üçlemeli */
    grange: () => ({
      bpm: 118, spb: 3, order: 'AAB', loop: 1, parts: (() => {
        const rif = r => `${r[0]}:2 ${r[0]}:1 ${r[1]}:2 ${r[2]}:1 ${r[3]}:2 ${r[4]}:1 ${r[5]}:2 ${r[3]}:1`, E = ['e2', 'g2', 'g#2', 'b2', 'c#3', 'd3'], A = ['a2', 'c3', 'c#3', 'e3', 'f#3', 'g3'], B = ['b2', 'd3', 'd#3', 'f#3', 'g#3', 'a3'];
        const br = [E, E, E, E, A, A, E, E, B, A, E, B], low = br.map(r => r.map(n => n.slice(0, -1) + (n.slice(-1) - 1)));
        const org = br.map(r => { const k = r === E ? 'g#3+d4' : r === A ? 'g3+c#4' : 'a3+d#4'; return `.:3 .:2 ${k}:1 .:3 ${k}:2 .:1`; }).join(' ');
        const d = { k: 'X.....X..x..', s: '...X.....X..', h: 'x.-x.-x.-x.-' };
        return {
          A: { len: 144, tr: [T('crunch', br.map(rif).join(' '), .85), T('bass', low.map(rif).join(' '), 1), T('org', org, .55), D(d),
            T('harp', '.:3 b4:2 d5 e5:3 d5:2 b4 | a4:2 b4 g4:3 e4:6 | .:3 b4:2 d5 e5:3 g5:2 e5 | d5:2 b4 a4:2 bb4 b4:6 | .:3 e5:2 d5 c5:2 a4 g4:3 | a4:2 c5 d5:2 c5 a4:6 | .:3 b4:2 a4 g4:2 a4 b4:3 | d5:2 b4 a4:2 g4 e4:6 | f#4:2 a4 b4:3 d#5:3 f#5:3 | e5:2 d5 c5:2 a4 g4:3 a4:3 | b4:2 bb4 a4:2 g4 e4:3 g4:2 g#4 | b4:3 a4:2 g4 f#4:3 b3:3', .9)] },
          B: { len: 144, tr: [T('crunch', br.map(rif).join(' '), .7), T('bass', low.map(rif).join(' '), 1), D({ ...d, o: 'x..x..x..x..' }),
            T('lead', 'e5:3 g5:3 b5:3 a5:2 g5 | e5:6 .:6 | b4:2 d5 e5:3 d5:2 e5 g5:3 | e5:2 d5 b4:2 a4 g4:3 e4:3 | a4:3 c5:3 e5:3 g5:2 e5 | d5:2 c5 a4:3 .:6 | e5:2 e5 g5:2 e5 d5:2 b4 a4:3 | b4:6 .:6 | b4:3 d#5:3 f#5:3 a5:3 | g5:2 e5 c5:3 a4:3 c5:3 | e5:2 d5 b4:2 bb4 a4:2 g4 e4:3 | .:3 f#4:3 a4:3 b4:3', .8)] },
        };
      })(),
    }),
    /* Modsan: örs ritimli endüstriyel metal */
    modsan: () => ({
      bpm: 140, spb: 4, order: 'RAABB', loop: 1, loopTo: 1, parts: {
        R: { len: 32, tr: [T('gtr', '!e2 !e2 . !e2 !e2 . !e2:2 f2:2 !e2 !e2 g2:2 f2:2 | !e2 !e2 . !e2 !e2 . !e2:2 bb2:2 a2:2 g2:2 f2:2', .9), D({ a: 'X...x.x.X...x...', k: 'X...X...X...X...' })] },
        A: { len: 64, tr: [
          T('gtr', '!e2 !e2 . !e2 !e2 . !e2:2 f2:2 !e2 !e2 g2:2 f2:2 | !e2 !e2 . !e2 !e2 . !e2:2 bb2:2 a2:2 g2:2 f2:2', .85), T('bass', 'e1 e1 . e1 e1 . e1:2 f1:2 e1 e1 g1:2 f1:2 | e1 e1 . e1 e1 . e1:2 bb1:2 a1:2 g1:2 f1:2'),
          T('sq', 'e4:3 f4 e4:2 b3:2 c4:4 b3:4 | a3:2 b3:2 c4:2 a3:2 b3:8 | e4:3 f4 g4:2 f4:2 e4:4 b4:4 | a4:2 g4:2 f4:2 g4:2 e4:8', .75),
          D({ k: 'X.xX.xX.X.xX.xX.', s: '....X.......X...', a: '..x...x...x...x.', h: 'x.x.x.x.x.x.x.x.' })] },
        B: { len: 64, tr: [
          T('gtr', 'c2:4 !c2:2 !c2:2 c2:4 !c2 !c2 !c2:2 | d2:4 !d2:2 !d2:2 d2:4 !d2 !d2 !d2:2 | e2:4 !e2:2 !e2:2 e2:4 !e2 !e2 !e2:2 | f2:4 !f2:2 !f2:2 f2:4 g2:2 f2:2', .85), T('bass', 'c1:2 c1:2 c1:2 c1:2 c1:2 c1:2 c1:2 c1:2 | d1:2 d1:2 d1:2 d1:2 d1:2 d1:2 d1:2 d1:2 | e1:2 e1:2 e1:2 e1:2 e1:2 e1:2 e1:2 e1:2 | f1:2 f1:2 f1:2 f1:2 f1:2 f1:2 g1:2 f1:2'),
          T('lead', 'g4:4 e4:2 g4:2 c5:6 b4:2 | a4:4 f4:2 a4:2 d5:6 c5:2 | b4:6 g4:2 b4:4 e5:4 | c5:4 a4:4 f4:4 a4:4', .75),
          D({ k: 'X.X.X.X.X.X.X.X.', s: '....X.......X..-', a: 'X.......X.......', o: 'x...x...x...x...', c: 'X...............|................|................|................' })] },
      },
    }),
    /* Çamsan: AVM önü, gece gezmesi havasında org ve saz */
    camsan: () => ({
      bpm: 124, spb: 4, order: 'AABB', loop: 1, parts: {
        A: { len: 64, tr: [
          T('bass', 'e1:3 e1 e1:2 g1:2 a1:3 g1 e1:4 | e1:3 e1 e1:2 g1:2 b1:3 a1 g1:4 | c1:3 c1 c1:2 e1:2 g1:3 e1 c1:4 | b0:3 b0 b0:2 d#1:2 f#1:3 d#1 b0:4', 1.05),
          T('org', '.:4 e3+g3+b3:2 .:6 e3+g3+b3:2 .:2 | .:4 e3+g3+b3:2 .:6 e3+a3+c4:2 .:2 | .:4 c3+e3+g3:2 .:6 c3+e3+g3:2 .:2 | .:4 b2+d#3+f#3:2 .:6 b2+d#3+a3:2 .:2', .65),
          T('saz', 'e4:2 f#4 g4 b4:4 a4:2 g4:2 f#4:4 | g4:2 a4 b4 d5:4 c5:2 b4:2 a4:4 | c5:3 b4 a4:2 g4:2 e4:4 g4:4 | f#4:2 a4:2 g4:2 f#4:2 d#4:4 b3:4', 1),
          D({ D: 'X.....x.X.......', T: '..x-..x...x-x-x-', k: 'X.......X.......', h: 'x-x-x-x-x-x-x-x-' })] },
        B: { len: 64, tr: [
          T('gtr', 'a2:4 !a2:2 !a2:2 a2:4 !a2:4 | g2:4 !g2:2 !g2:2 g2:4 !g2:4 | c2:4 !c2:2 !c2:2 d2:4 !d2:4 | e2:4 !e2:2 !e2:2 b2:4 !b2:4', .7),
          T('bass', 'a1:2 a1:2 a1:2 a1:2 a1:2 a1:2 a1:2 a1:2 | g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 g1:2 | c1:2 c1:2 c1:2 c1:2 d1:2 d1:2 d1:2 d1:2 | e1:2 e1:2 e1:2 e1:2 b0:2 b0:2 b0:2 b0:2'),
          T('lead', 'c5:6 b4:2 a4:4 e5:4 | d5:6 c5:2 b4:4 g4:4 | e5:4 d5:4 f#5:4 a5:4 | g5:8 f#5:4 d#5:4', .65),
          D({ k: 'X.x...x.X.x...x.', s: '....X.......X..-', o: 'x...x...x...x...' })] },
      },
    }),
    /* Üsküdar: akşam çayı, ağır nihavent */
    uskudar: () => ({
      bpm: 104, spb: 4, order: 'AABA', loop: 1, parts: {
        A: { len: 64, tr: [
          T('bass', 'd1:4 a1:2 d1:2 f1:4 a1:4 | bb0:4 f1:2 bb0:2 d1:4 f1:4 | g0:4 d1:2 g0:2 bb0:4 d1:4 | a0:4 e1:2 a0:2 c#1:4 e1:4', 1.05), T('org', 'd3+f3+a3:16 | d3+f3+bb3:16 | d3+g3+bb3:16 | c#3+e3+a3:16', .5),
          T('saz', 'a4:4 f4:2 g4:2 a4:6 bb4:2 | a4:2 g4:2 f4:4 d4:8 | g4:4 bb4:2 a4:2 g4:4 f4:2 e4:2 | e4:3 f4 e4:2 d4:2 c#4:4 a3:4', 1.1), D({ D: 'X.......X..x....', T: '..x-..x...x-..x-', k: 'x.......x.......' })] },
        B: { len: 64, tr: [
          T('bass', 'f1:4 c2:4 a1:4 c2:4 | c1:4 g1:4 e1:4 g1:4 | bb0:4 f1:4 d1:4 f1:4 | a0:4 e1:4 c#1:4 e1:4'), T('gtr', 'f2:8 !f2:4 !f2:4 | c2:8 !c2:4 !c2:4 | bb1:8 !bb1:4 !bb1:4 | a1:8 !a1:4 !a1:4', .5),
          T('lead', 'c5:6 a4:2 f4:4 a4:4 | g4:6 e4:2 c4:4 e4:4 | d5:6 c5:2 bb4:4 a4:4 | g4:4 e4:4 c#4:4 e4:4', .7), D({ k: 'X.....x.X.......', s: '....X.......X..-', h: 'x-x-x-x-x-x-x-x-', T: '..x-..x-..x-..x-' })] },
      },
    }),
    /* Yenidoğan: minibüs teybi, dokuz sekizlik */
    yenidogan: () => ({
      bpm: 132, spb: 4, order: 'AABB', loop: 1, parts: {
        A: { len: 72, tr: [
          T('bass', 'a1:4 a1:4 e1:4 a1:6 | a1:4 c2:4 e1:4 a1:6 | d1:4 d1:4 a1:4 d1:6 | e1:4 e1:4 b1:4 e1:6', 1.05), T('org', '.:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:6 | .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:6 | .:2 a3+d4+f4:2 .:2 a3+d4+f4:2 .:2 a3+d4+f4:2 .:6 | .:2 g#3+b3+e4:2 .:2 g#3+b3+e4:2 .:2 g#3+b3+e4:2 .:6', .6),
          T('saz', 'e5:2 d5:2 c5:2 b4:2 c5:2 d5:2 c5:2 b4:2 a4:2 | a4:2 c5:2 e5:4 d5:2 c5:2 b4:2 c5:2 a4:2 | f5:2 e5:2 d5:2 c5:2 d5:2 e5:2 f5:2 e5:2 d5:2 | e5:4 d5:2 c5:2 b4:4 g#4:2 b4:2 e5:2', 1), D({ D: 'X...X...X...X.....', T: '..x...x...x...x-x-', k: 'X.......X.........', p: '............x...x.' })] },
        B: { len: 72, tr: [
          T('bass', 'f1:4 f1:4 c1:4 f1:6 | g1:4 g1:4 d1:4 g1:6 | a1:4 a1:4 e1:4 a1:6 | e1:4 e1:4 b0:4 e1:6', 1.05), T('gtr', 'f2:4 !f2:4 !f2:4 f2:6 | g2:4 !g2:4 !g2:4 g2:6 | a2:4 !a2:4 !a2:4 a2:6 | e2:4 !e2:4 !e2:4 e2:6', .6),
          T('lead', 'a4:4 c5:4 f5:4 e5:6 | d5:4 b4:4 g4:4 b4:6 | c5:4 e5:4 a5:4 g5:6 | g#5:4 e5:4 b4:4 e5:6', .7), D({ D: 'X...X...X...X.....', T: '..x-..x-..x-..x-x-', k: 'X...X...X...X.....', s: '....x.......X...x.' })] },
      },
    }),
    /* Havacılar: açık havada yürüyüş, majör gitar pop */
    havacilar: () => ({
      bpm: 126, spb: 4, order: 'AABB', loop: 1, parts: {
        A: { len: 64, tr: [
          T('bass', 'g1:2 g1:2 d1:2 g1:2 b1:2 g1:2 d1:2 b0:2 | e1:2 e1:2 b0:2 e1:2 g1:2 e1:2 b0:2 g0:2 | c1:2 c1:2 g1:2 c1:2 e1:2 c1:2 g0:2 c1:2 | d1:2 d1:2 a1:2 d1:2 f#1:2 d1:2 a0:2 d1:2'), T('org', 'g3+b3+d4:8 g3+b3+d4:8 | g3+b3+e4:8 g3+b3+e4:8 | g3+c4+e4:8 g3+c4+e4:8 | f#3+a3+d4:8 f#3+a3+d4:8', .5),
          T('saz', 'd5:4 b4:2 d5:2 g5:6 f#5:2 | e5:4 d5:2 b4:2 g4:8 | c5:4 e5:2 d5:2 c5:4 b4:2 a4:2 | b4:4 a4:4 f#4:4 d4:4', .9), D({ k: 'X.....x.X.x.....', s: '....X.......X..-', h: 'x.x.x.x.x.x.x.x.' })] },
        B: { len: 64, tr: [
          T('gtr', 'c2:4 !c2:2 !c2:2 c2:4 !c2:4 | g2:4 !g2:2 !g2:2 g2:4 !g2:4 | a2:4 !a2:2 !a2:2 a2:4 !a2:4 | d2:4 !d2:2 !d2:2 d2:4 !d2:4', .6), T('bass', 'c1:4 c1:4 c1:4 c1:4 | g1:4 g1:4 g1:4 g1:4 | a0:4 a0:4 a0:4 a0:4 | d1:4 d1:4 d1:4 d1:4'),
          T('lead', 'e5:6 d5:2 c5:4 e5:4 | d5:6 b4:2 g4:8 | c5:4 e5:4 a5:6 g5:2 | f#5:8 d5:8', .7), D({ k: 'X.x...x.X.x...x.', s: '....X.......X...', o: 'x...x...x...x...' })] },
      },
    }),
    /* Ankara: iki zamanlı oyun havası, bağlama önde */
    ankara: () => ({
      bpm: 118, spb: 4, order: 'AABB', loop: 1, parts: {
        A: { len: 64, tr: [
          T('bass', 'a1:4 e1:4 a1:4 e1:4 | a1:4 e1:4 g1:4 d1:4 | f1:4 c1:4 g1:4 d1:4 | e1:4 b0:4 a1:4 e1:4', 1.05), T('org', '.:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 | .:2 a3+c4+e4:2 .:2 a3+c4+e4:2 .:2 g3+b3+d4:2 .:2 g3+b3+d4:2 | .:2 a3+c4+f4:2 .:2 a3+c4+f4:2 .:2 g3+b3+d4:2 .:2 g3+b3+d4:2 | .:2 g#3+b3+e4:2 .:2 g#3+b3+e4:2 .:2 a3+c4+e4:2 .:2 a3+c4+e4:2', .55),
          T('saz', 'a4 b4 c5 b4 a4:2 e5:2 d5 c5 b4 c5 a4:4 | c5 d5 e5 d5 c5:2 e5:2 d5 c5 b4 a4 b4:4 | a4 c5 f5 e5 d5:2 c5:2 b4 d5 g5 f5 e5:4 | e5 d5 c5 b4 c5:2 b4:2 a4:4 e4:4', 1.1), D({ D: 'X...X...X...X...', T: '..x-..x-..x-x-x-', k: 'X.......X.......' })] },
        B: { len: 64, tr: [
          T('bass', 'd1:4 a1:4 d1:4 a1:4 | c1:4 g1:4 c1:4 g1:4 | f1:4 c1:4 f1:4 c1:4 | e1:4 b0:4 e1:4 b0:4', 1.05), T('gtr', 'd2:4 !d2:4 d2:4 !d2:4 | c2:4 !c2:4 c2:4 !c2:4 | f2:4 !f2:4 f2:4 !f2:4 | e2:4 !e2:4 e2:4 !e2:4', .55),
          T('lead', 'f5:2 e5:2 d5:4 a4:4 d5:4 | e5:2 d5:2 c5:4 g4:4 c5:4 | c5:2 a4:2 f4:4 a4:4 c5:4 | b4:4 g#4:4 e4:4 b4:4', .65), D({ D: 'X...X...X...X...', T: '..x-..x-..x-..x-', k: 'X...X...X...X...', s: '....x.......x...' })] },
      },
    }),
    /* Zazalı İlker Abi: ağır, kalın, ağdalı riff */
    cigcig: () => ({
      bpm: 92, spb: 4, order: 'AAB', loop: 0, parts: {
        A: { len: 64, tr: [
          T('gtr', 'd2:6 f2:2 g2:4 d2:4 | d2:6 g#2:2 g2:4 f2:4 | d2:6 f2:2 g2:4 a2:4 | c3:4 a2:2 g2:2 f2:4 d2:4', 1), T('bass', 'd1:6 f1:2 g1:4 d1:4 | d1:6 g#1:2 g1:4 f1:4 | d1:6 f1:2 g1:4 a1:4 | c1:4 a1:2 g1:2 f1:4 d1:4', 1.15),
          T('org', 'd3+a3:16 | d3+g#3:16 | d3+a3:16 | c3+f3:16', .5), D({ k: 'X.....x.X.......', s: '....X.......X...', h: 'x...x...x...x...', D: 'X.......X.......' })] },
        B: { len: 64, tr: [
          T('gtr', 'a#1:8 c2:8 | d2:12 c2:4 | a#1:8 g1:8 | a1:8 c2:4 c#2:4', 1), T('bass', 'a#0:8 c1:8 | d1:12 c1:4 | a#0:8 g1:8 | a1:8 c1:4 c#1:4', 1.15),
          T('lead', 'd4:4 f4:4 g4:2 g#4:2 g4:4 | f4:4 d4:8 c4:4 | d4:4 f4:4 a#4:4 a4:4 | g4:2 f4:2 e4:4 c#4:8', .7), D({ k: 'X.....x.X...x...', s: '....X.......X.x.', c: 'x...x...x...x...' })] },
      },
    }),
    /* Batum: altı sekizlik kıyı dansı, akordeon gibi org */
    batum: () => ({
      bpm: 138, spb: 3, order: 'AABB', loop: 1, parts: {
        A: { len: 48, tr: [
          T('bass', 'e1:3 b1:3 e1:3 b1:3 | c1:3 g1:3 c1:3 g1:3 | d1:3 a1:3 d1:3 a1:3 | b0:3 f#1:3 b0:3 f#1:3', 1.05), T('gtr', 'e2:3 !e2:3 e2:3 !e2:3 | c2:3 !c2:3 c2:3 !c2:3 | d2:3 !d2:3 d2:3 !d2:3 | b1:3 !b1:3 b1:3 !b1:3', .5),
          T('org', 'g4 f#4 e4 b4:3 a4 g4 f#4 g4:3 | e4 g4 c5 e5:3 d5 c5 b4 c5:3 | d5 c5 a4 f#4:3 a4 b4 c5 a4:3 | b4 a4 g4 f#4:3 d#4:3 b3:3', .95), D({ D: 'X..X..X..X..', T: '.-x.-x.-x-xx', k: 'X.....X.....' })] },
        B: { len: 48, tr: [
          T('bass', 'a1:3 e1:3 a1:3 e1:3 | e1:3 b1:3 e1:3 b1:3 | c1:3 g1:3 d1:3 a1:3 | b0:3 f#1:3 b0:3 f#1:3', 1.05), T('org', 'a3+c4+e4:6 a3+c4+e4:6 | g3+b3+e4:6 g3+b3+e4:6 | g3+c4+e4:6 f#3+a3+d4:6 | f#3+b3+d#4:6 f#3+a3+b3:6', .55),
          T('lead', 'e5:3 c5:3 a4:3 c5:3 | b4:3 g4:3 e4:6 | g4:3 c5:3 e5:3 d5:3 | d#5:6 b4:6', .75), D({ k: 'X..X..X..X..', s: '......X.....', h: 'x.xx.xx.xx.x' })] },
      },
    }),
    /* Remi'nin şarkısı: hikâyede Grange sahnesinde çalar, ağır ve kısa bir metal döngüsü */
    remi: () => ({
      bpm: 152, spb: 4, order: 'AAB', loop: 1, parts: {
        A: { len: 64, tr: [T('gtr', '!e2 !e2 !e2 e2:3 !e2 !e2 g2:2 f#2:2 !e2 !e2 bb2:2 | !e2 !e2 !e2 e2:3 !e2 !e2 a2:2 g2:2 f#2:2 f2:2 | !e2 !e2 !e2 e2:3 !e2 !e2 g2:2 f#2:2 !e2 !e2 bb2:2 | c3:4 b2:4 bb2:4 f2:4', .95), T('bass', 'e1 e1 e1 e1:3 e1 e1 g1:2 f#1:2 e1 e1 bb1:2 | e1 e1 e1 e1:3 e1 e1 a1:2 g1:2 f#1:2 f1:2 | e1 e1 e1 e1:3 e1 e1 g1:2 f#1:2 e1 e1 bb1:2 | c1:4 b0:4 bb0:4 f1:4'), D({ k: 'XXX.X.XXX.X.XXX.', s: '....X.......X...', o: 'x...x...x...x...', c: 'X...............|................|................|................' })] },
        B: { len: 64, tr: [T('gtr', 'e2:8 g2:8 | a2:8 bb2:8 | e2:8 c3:8 | b2:16', .9), T('bass', 'e1:8 g1:8 | a1:8 bb1:8 | e1:8 c1:8 | b0:16'), T('lead', 'e5:2 g5:2 b5:2 g5:2 e5:2 d5:2 b4:2 d5:2 | c5:2 e5:2 a5:2 e5:2 bb4:2 d5:2 f5:2 d5:2 | e5:4 b4:4 c5:4 g4:4 | f#5:8 d#5:8', .85), D({ k: 'X.X.X.X.X.X.X.X.', s: '........X.......', o: 'x...x...x...x...', c: 'X...............|................|X...............|................' })] },
      },
    }),
    /* Remi'nin son sahnesi: death metal. Kaçış ritmi (blast beat), tremolo rif, sonra yarım tempoda ağır bölüm. Böğürtü ara sahneden gelir (Oyuncu.cal === 2) */
    death: () => ({
      bpm: 196, spb: 4, order: 'AABC', loop: 1, parts: {
        A: { len: 64, tr: [T('gtr', 'e2 e2 e2 e2 f2 f2 e2 e2 e2 e2 bb2 bb2 a2 a2 f2 f2 | e2 e2 e2 e2 f2 f2 e2 e2 g2 g2 f#2 f#2 f2 f2 d#2 d#2 | e2 e2 e2 e2 f2 f2 e2 e2 e2 e2 bb2 bb2 a2 a2 f2 f2 | c3 c3 b2 b2 bb2 bb2 a2 a2 g#2 g#2 g2 g2 f#2 f#2 f2 f2', 1), T('bass', 'e1:4 f1:2 e1:4 bb1:2 a1:2 f1:2 | e1:4 f1:2 e1:2 g1:2 f#1:2 f1:2 d#1:2 | e1:4 f1:2 e1:4 bb1:2 a1:2 f1:2 | c1:2 b0:2 bb0:2 a0:2 g#0:2 g0:2 f#0:2 f0:2', 1.1), D({ k: 'X.X.X.X.X.X.X.X.', s: '.X.X.X.X.X.X.X.X', o: 'x...x...x...x...', c: 'X...............|................|X...............|........X.......' })] },
        B: { len: 64, tr: [T('gtr', 'e2 e2 e2 e2 e2 e2 e2 e2 f2 f2 f2 f2 f2 f2 f2 f2 | bb2 bb2 bb2 bb2 bb2 bb2 bb2 bb2 a2 a2 a2 a2 a2 a2 a2 a2 | e2 e2 e2 e2 e2 e2 e2 e2 g2 g2 g2 g2 g2 g2 g2 g2 | f#2 f#2 f#2 f#2 f2 f2 f2 f2 d#2 d#2 d#2 d#2 d2 d2 d2 d2', .9), T('bass', 'e1:8 f1:8 | bb1:8 a1:8 | e1:8 g1:8 | f#1:4 f1:4 d#1:4 d1:4', 1.1), T('lead', 'e5:4 f5:4 bb5:4 a5:4 | g#5:6 f5:2 e5:8 | b4 c5 e5 f5 g5 f5 e5 c5 bb4 c5 e5 g5 bb5 g5 e5 c5 | a#5:8 b5:8', .6), D({ k: 'XXXXXXXXXXXXXXXX', s: '....X.......X...', o: 'x...x...x...x...', c: 'X...............|................|X...............|................' })] },
        C: { len: 64, tr: [T('gtr', '!e2 !e2 . !e2 . !e2 !e2 . e2:4 f2:4 | !e2 !e2 . !e2 . !e2 !e2 . bb2:4 a2:4 | !e2 !e2 . !e2 . !e2 !e2 . e2:4 f2:4 | d2:8 c#2:8', 1.1), T('bass', 'e1 e1 . e1 . e1 e1 . e1:4 f1:4 | e1 e1 . e1 . e1 e1 . bb1:4 a1:4 | e1 e1 . e1 . e1 e1 . e1:4 f1:4 | d1:8 c#1:8', 1.2), D({ k: 'XX.X.XX.X...X...', s: '........X.......', c: 'X...X...X...X...', t: '................|................|................|X.X.X.X.XXXXXXXX' })] },
      },
    }),
    /* Fırtınadaki kule ve öfkeli Bora: çift kros, tremolo rifler, ağır koro */
    kule: () => ({
      bpm: 172, spb: 4, order: 'IAABAABC', loop: 1, loopTo: 1, parts: {
        I: { len: 64, tr: [T('org', 'e3+g3+b3:32 | c3+e3+g3:16 b2+d#3+f#3:16', .8), T('gtr', '.:32 e2:16 c2:8 b1:8', .9), T('bass', '.:32 e1:16 c1:8 b0:8'), D({ t: '................|................|X...X...X...X...|X.X.X.X.XXXXXXXX', c: '................|................|X...............|X.......X.......' })] },
        A: { len: 64, tr: [T('gtr', '!e2 !e2 !e2 f2:1 !e2 !e2 g2:2 !e2 !e2 !e2 bb2:1 !e2 !e2 a2:2 | !e2 !e2 !e2 f2:1 !e2 !e2 g2:2 c3:3 b2:3 bb2:2 | !e2 !e2 !e2 f2:1 !e2 !e2 g2:2 !e2 !e2 !e2 bb2:1 !e2 !e2 a2:2 | f2:4 g2:4 bb2:4 b2:4', 1), T('bass', 'e1 e1 e1 f1 e1 e1 g1:2 e1 e1 e1 bb1 e1 e1 a1:2 | e1 e1 e1 f1 e1 e1 g1:2 c1:3 b0:3 bb0:2 | e1 e1 e1 f1 e1 e1 g1:2 e1 e1 e1 bb1 e1 e1 a1:2 | f1:4 g1:4 bb1:4 b0:4'), D({ k: 'XxXxXxXxXxXxXxXx', s: '....X.......X...', o: 'x...x...x...x...', c: 'X...............|................|X...............|................' })] },
        B: { len: 64, tr: [T('gtr', 'e2:8 c2:8 | g2:8 d2:8 | e2:8 c2:8 | b1:16', .95), T('bass', 'e1:2 e1:2 e1:2 e1:2 c1:2 c1:2 c1:2 c1:2 | g1:2 g1:2 g1:2 g1:2 d1:2 d1:2 d1:2 d1:2 | e1:2 e1:2 e1:2 e1:2 c1:2 c1:2 c1:2 c1:2 | b0:2 b0:2 b0:2 b0:2 b0:2 b0:2 b0:2 b0:2'), T('org', 'e3+g3+b3:8 e3+g3+c4:8 | d3+g3+b3:8 d3+f#3+a3:8 | e3+g3+b3:8 e3+g3+c4:8 | d#3+f#3+b3:16', .8), T('lead', 'b4:6 g4:2 c5:6 b4:2 | d5:6 b4:2 a4:4 f#4:4 | b4:4 e5:4 g5:4 e5:4 | f#5:8 d#5:8', .85), D({ k: 'X.X.X.X.X.X.X.X.', s: '....X.......X..-', o: 'x...x...x...x...', c: 'X.......X.......|X.......X.......|X.......X.......|X...............' })] },
        C: { len: 32, tr: [T('gtr', 'e2:3 . e2:3 . f2:4 e2:4 | e2:3 . e2:3 . bb2:4 a2:4', 1), T('bass', 'e1:3 . e1:3 . f1:4 e1:4 | e1:3 . e1:3 . bb1:4 a1:4'), D({ k: 'X...X...X.X.X...', s: '........X.......', a: 'x...x...x...x...', c: 'X...............|X...............' })] },
      },
    }),
    vs: () => ({ bpm: 132, spb: 4, order: 'A', parts: { A: { len: 32, tr: [T('gtr', 'd2:3 d2:3 d2:2 f2:3 g2:3 a2:2 | bb2:3 a2:3 c3:2 d3:8', .95), T('brass', 'd3+a3:3 d3+a3:3 d3+a3:2 f3+c4:3 g3+d4:3 a3+e4:2 | bb3+f4:3 a3+e4:3 c4+g4:2 d4+a4:8', .8), D({ k: 'X..X..X.X..X..X.', s: 'X..X..X.X..X..X.|X..X..X.XXXX....', c: '................|........X.......' })] } } }),
    win: () => ({ bpm: 126, spb: 4, order: 'AB', loop: 1, loopTo: 1, parts: {
      A: { len: 48, tr: [T('brass', 'd4+f#4:2 d4+f#4 d4+f#4 g4+b4:3 f#4+a4 e4+g4:2 a4+c#5:6 | b4+d5:4 a4+c#5:4 g4+b4:4 a4+c#5:4 | d5+f#5:12 .:4', .85), T('gtr', 'd2:4 g2:4 a2:8 | b1:4 a1:4 g1:4 a1:4 | d2:16', .7), T('bass', 'd1:4 g1:4 a1:8 b0:4 a0:4 g0:4 a0:4 d1:16'), D({ k: 'X...X...X.......', s: '..XX....X...X...|....X.......XXXX|X...............', c: 'X...............|................|X...............' })] },
      B: { len: 64, tr: [T('bass', 'd1:4 d1:2 d1:2 a0:4 a0:4 | g0:4 g0:2 g0:2 a0:4 a0:4'), T('saz', 'f#4:2 a4:2 d5:4 c#5:2 d5:2 a4:4 | b4:2 a4:2 g4:4 a4:8 | f#4:2 a4:2 d5:4 e5:2 f#5:2 e5:4 | d5:2 b4:2 c#5:4 d5:8', .9), T('org', 'f#3+a3:8 e3+a3:8 | d3+g3+b3:8 c#3+e3+a3:8', .5), D({ k: 'X.....x.X.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, .8)] } } }),
    cont: () => ({ bpm: 84, spb: 4, order: 'A', loop: 1, parts: { A: { len: 64, tr: [T('bass', 'd1:2 d1:6 d1:2 d1:6 | bb0:2 bb0:6 a0:2 a0:6', 1.1), T('org', 'd3+f3+a3:16 | d3+f3+bb3:8 c#3+e3+a3:8', .5), T('saz', '.:4 a4:2 f4:2 e4:4 d4:4 | .:4 g4:2 f4:2 e4:8 | .:4 a4:2 bb4:2 a4:4 f4:4 | e4:4 f4:2 e4:2 c#4:8', .9), D({ r: 'x...x...x...x...' }, .8)] } } }),
    ending: () => ({ bpm: 96, spb: 4, order: 'AABB', loop: 1, parts: {
      A: { len: 128, tr: [T('org', 'd3+f#3+a3:16 | c#3+e3+a3:16 | d3+f#3+b3:16 | d3+g3+b3:16', .6), T('bass', 'd1:6 d1:2 a1:8 | a0:6 a0:2 e1:8 | b0:6 b0:2 f#1:8 | g0:6 g0:2 a0:8'), T('saz', 'f#4:4 a4:4 d5:6 c#5:2 | e5:4 c#5:4 a4:8 | d5:4 b4:4 f#4:6 g4:2 | b4:4 a4:2 g4:2 a4:8 | f#4:4 a4:4 d5:4 f#5:4 | e5:6 d5:2 c#5:8 | b4:4 d5:4 f#5:6 e5:2 | d5:4 b4:4 c#5:8', 1), D({ k: 'X.....x.X.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, .8)] },
      B: { len: 64, tr: [T('gtr', 'g1:8 a1:8 | b1:8 a1:8 | g1:8 a1:8 | d2:16', .6), T('bass', 'g1:4 g1:4 a1:4 a1:4 | b1:4 b1:4 a1:4 a1:4 | g1:4 g1:4 a1:4 a1:4 | d1:4 d1:4 d1:4 d1:4'), T('lead', 'b4:4 d5:4 c#5:4 e5:4 | d5:4 f#5:4 e5:8 | g5:4 f#5:4 e5:4 c#5:4 | d5:16', .75), D({ k: 'X...x...X...x...', s: '....X.......X...', o: 'x...x...x...x...', c: 'X...............|................|................|................' })] } } }),
  };

  const DR = {
    k(t, v, g) { os(t, 'sine', 165, 42, .001, .2, v * 1.15, g); nz(t, 'lowpass', 3500, 900, .7, .001, .014, v * .5, g); },
    s(t, v, g) { nz(t, 'highpass', 1500, 1200, .6, .001, .15, v * .62, g); nz(t, 'bandpass', 900, 500, .9, .001, .07, v * .5, g); os(t, 'triangle', 240, 150, .001, .09, v * .55, g); },
    h(t, v, g) { nz(t, 'highpass', 7600, 7600, .7, .001, .035, v * .24, g); },
    o(t, v, g) { nz(t, 'highpass', 6600, 6600, .7, .001, .2, v * .22, g); },
    c(t, v, g) { nz(t, 'highpass', 4400, 5200, .5, .001, 1.3, v * .38, g); },
    t(t, v, g) { os(t, 'sine', 128, 58, .001, .34, v * .95, g); nz(t, 'lowpass', 900, 200, .7, .001, .07, v * .4, g); },
    p(t, v, g) { for (const d of [0, .012, .026]) nz(t + d, 'bandpass', 1500, 1300, 1.4, .001, .06, v * .4, g); },
    r(t, v, g) { os(t, 'square', 1720, 1700, .001, .025, v * .14, g); },
    a(t, v, g) { metal(t, 860, [1, 1.59, 2.31, 3.17], .3, v * .2, g); nz(t, 'highpass', 6000, 6000, .6, .001, .02, v * .3, g); },
    D(t, v, g) { os(t, 'sine', 148, 82, .001, .26, v * .95, g); nz(t, 'lowpass', 700, 200, .7, .001, .04, v * .4, g); },
    T(t, v, g) { nz(t, 'bandpass', 2700, 2100, 3.2, .001, .055, v * .95, g); os(t, 'triangle', 830, 760, .001, .05, v * .26, g); },
  };
  // çalgılar: (zaman, nota[], süre, susturulmuş mu, şiddet, hatlar)
  const INS = {
    gtr(t, n, d, q, v, B) { for (const r of n) for (const [s, a] of [[0, 1], [7, .8], [12, .5]]) for (const e of [-5, 5]) strum(t, hz(r + s) * Math.pow(2, e / 1200), d, q, v * a * .34, B.gtr); },
    crunch(t, n, d, q, v, B) { for (const r of n) for (const [s, a] of [[0, 1], [7, .7]]) strum(t, hz(r + s), d * .9, q, v * a * .4, B.gtr); },
    lead(t, n, d, q, v, B) {
      for (const r of n) for (const [ty, e, a] of [['sawtooth', -4, .3], ['sawtooth', 4, .3], ['square', 0, .14]]) {
        const o = ac.createOscillator(), g = ac.createGain(), f = hz(r) * Math.pow(2, e / 1200), L = d * .96; o.type = ty; o.frequency.setValueAtTime(f * .975, t); o.frequency.linearRampToValueAtTime(f, t + .03);
        if (L > .24) { const w = ac.createOscillator(), wg = ac.createGain(); w.frequency.value = 5.6; wg.gain.setValueAtTime(0, t); wg.gain.linearRampToValueAtTime(f * .009, t + .3); w.connect(wg); wg.connect(o.frequency); w.start(t); w.stop(t + L + .1); }
        g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * a, t + .012); g.gain.setTargetAtTime(v * a * .72, t + .03, .16); g.gain.setTargetAtTime(.0001, t + L, .03); o.connect(g); g.connect(B.lead); o.start(t); o.stop(t + L + .2);
      }
    },
    harp(t, n, d, q, v, B) { // ağız mızıkası
      for (const r of n) { const f = hz(r), L = d * .9, bp = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(); bp.type = 'peaking'; bp.frequency.value = 1700; bp.gain.value = 9; bp.Q.value = .9; w.frequency.value = 6.2; wg.gain.value = L > .2 ? .14 * v : 0; w.connect(wg); wg.connect(g.gain); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .3, t + .03); g.gain.setTargetAtTime(.0001, t + L, .04); bp.connect(g); g.connect(B.lead); w.start(t); w.stop(t + L + .2);
        for (const [m, a] of [[1, .5], [1.004, .4], [2, .16]]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * m * .96, t); o.frequency.linearRampToValueAtTime(f * m, t + .06); const og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(bp); o.start(t); o.stop(t + L + .2); } }
    },
    bass(t, n, d, q, v, B) { for (const r of n) { const f = hz(r), L = d * .88, lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(1100, t); lp.frequency.exponentialRampToValueAtTime(320, t + Math.min(.3, L)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .62, t + .006); g.gain.setTargetAtTime(v * .42, t + .02, .1); g.gain.setTargetAtTime(.0001, t + L, .025); lp.connect(g); g.connect(B.dry); for (const [ty, m, a] of [['sawtooth', 2, .34], ['triangle', 1, .9], ['square', 1, .18]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = ty; o.frequency.value = f * m; og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + L + .2); } } },
    saz(t, n, d, q, v, B) { for (const r of n) for (const [s, c, a, dl] of [[0, -5, .62, 0], [0, 6, .5, .008], [12, 2, .26, .014]]) { const b = ac.createBufferSource(), g = ac.createGain(); b.buffer = sazB; b.playbackRate.value = hz(r + s) / 220 * Math.pow(2, c / 1200); g.gain.setValueAtTime(v * a, t + dl); g.gain.setTargetAtTime(.0001, t + Math.max(.2, d * 1.1), .09); b.connect(g); g.connect(B.dry); g.connect(B.wet); b.start(t + dl); b.stop(t + dl + Math.max(.2, d * 1.1) + .5); } },
    org(t, n, d, q, v, B) { for (const r of n) for (const [m, a] of [[1, .5], [2, .3], [3, .16], [4, .08]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz(r) * m; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * a * .3, t + .012); g.gain.setTargetAtTime(.0001, t + d * .92, .035); o.connect(g); g.connect(B.dry); o.start(t); o.stop(t + d + .25); } },
    brass(t, n, d, q, v, B) { for (const r of n) { const lp = ac.createBiquadFilter(), g = ac.createGain(), L = d * .9; lp.type = 'lowpass'; lp.Q.value = 1.4; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(3000, t + .07); lp.frequency.setTargetAtTime(1500, t + .1, .2); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .2, t + .035); g.gain.setTargetAtTime(.0001, t + L, .06); lp.connect(g); g.connect(B.dry); g.connect(B.wet); for (const e of [-7, 0, 7]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(r) * Math.pow(2, e / 1200); o.connect(lp); o.start(t); o.stop(t + L + .4); } } },
    sq(t, n, d, q, v, B) { for (const r of n) for (const e of [-6, 6]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = hz(r) * Math.pow(2, e / 1200); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .13, t + .005); g.gain.setTargetAtTime(v * .07, t + .03, .1); g.gain.setTargetAtTime(.0001, t + d * .85, .02); o.connect(g); g.connect(B.dry); g.connect(B.wet); o.start(t); o.stop(t + d + .15); } },
  };
  function strum(t, f, d, q, v, dst) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .003);
    if (q) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1500, t); lp.frequency.exponentialRampToValueAtTime(300, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + .1); o.connect(lp); lp.connect(g); g.connect(dst); o.start(t); o.stop(t + .12); }
    else { g.gain.setTargetAtTime(v * .8, t + .01, .3); g.gain.setTargetAtTime(.0001, t + d * .95, .018); o.connect(g); g.connect(dst); o.start(t); o.stop(t + d + .12); }
  }
  let want = null; const cache = {};
  function buses(dst) {
    const G = ac.createGain(); G.gain.value = 1; G.connect(dst);
    const dry = ac.createGain(); dry.connect(G); const wet = ac.createGain(); wet.gain.value = .5; wet.connect(echo);
    const mkd = (cv, pre, lp, hp, v) => { const i = ac.createGain(), s = ac.createWaveShaper(), l = ac.createBiquadFilter(), h = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), o = ac.createGain(); i.gain.value = pre; s.curve = CV[cv]; l.type = 'lowpass'; l.frequency.value = lp; l.Q.value = .8; h.type = 'highpass'; h.frequency.value = hp; pk.type = 'peaking'; pk.frequency.value = 750; pk.gain.value = -4; pk.Q.value = .8; o.gain.value = v; i.connect(s); s.connect(h); h.connect(pk); pk.connect(l); l.connect(o); o.connect(G); return [i, o]; };
    const [gtr] = mkd('hard', .85, 3300, 95, .3), [lead, lo] = mkd('soft', 1, 3900, 180, .36); lo.connect(wet);
    return { G, dry, wet, gtr, lead, dr: dry };
  }
  function music(n, o = {}) {
    want = { n, o };
    if (!ac || (ac.state !== 'running' && !o.force)) return;
    if (cur && cur.n === n && !o.restart) return;
    kill(.12);
    if (!SONGS[n]) return;
    const S = cache[n] || (cache[n] = SONGS[n]());
    cur = { n, S, oi: 0, st: 0, t: ac.currentTime + (o.delay || .06), k: 1, B: buses(musG) };
    if (!timer && !o.force) timer = setInterval(pump, 35);
    pump();
  }
  function kill(f) { if (!cur) return; const g = cur.B.G, t = ac.currentTime; cur = null; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + f); setTimeout(() => { try { g.disconnect(); } catch (e) { /* zaten kopuk */ } }, f * 1000 + 700); }
  function stop(f = .3) { want = null; if (ac) kill(f); }
  function pump(hor) {
    if (!cur || (!hor && ac.state !== 'running')) return;
    const now = ac.currentTime, lim = hor || now + .15; if (cur.t < now - .2) cur.t = now + .04;
    while (cur && cur.t < lim) {
      const S = cur.S, P = S.parts[S.order[cur.oi]], sp = 60 / (S.bpm * cur.k) / S.spb;
      for (const r of P.tr) {
        const e = r.m.get(cur.st % r.len); if (!e) continue;
        if (r.d) for (const [k, v] of e) DR[k](cur.t, v * r.v * .82, cur.B.dr); else INS[r.i](cur.t, e.n, e.l * sp, e.q, r.v, cur.B);
      }
      cur.st++; cur.t += sp;
      if (cur.st >= P.len) { cur.st = 0; cur.oi++; if (cur.oi >= S.order.length) { if (!S.loop) { cur = null; want = null; return; } cur.oi = S.loopTo || 0; } }
    }
  }
  function tempo(k) { if (cur) cur.k = k; }
  // süper anında müzik kısılsın
  function dim(v) { if (duck !== v) { duck = v; vol(); } }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });

  const api = { mute: 0, unlock, sfx, voice, say, music, stop, tempo, dim, vol, get on() { return !!ac && ac.state === 'running'; }, get trVoice() { return trv && trv.name; }, get song() { return cur && cur.n; }, _test: { init, SFX, SONGS, vox, VC, pump, get ac() { return ac; }, voiceAt: voice } };
  return api;
})();
