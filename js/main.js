'use strict';
/* GANİLER — açılış: ekran ölçüsü, dokunmatik tuşlar, sabit 60 karelik döngü */

(() => {
  const $ = id => document.getElementById(id), cv = $('oyun'), box = $('ekran'), pad = $('kol'), fs = $('tam');
  const c = cv.getContext('2d', { alpha: false });
  const coarse = matchMedia('(pointer: coarse)').matches;
  Input.isTouch = coarse;
  let q = 1.5, scale = 1, inFight = null, hz = 60;              // q: çözünürlük tavanı, yavaş cihazda düşer

  /* ---------- ekran ölçüsü ---------- */
  function fit() {
    const W = innerWidth, H = innerHeight, tall = coarse && W / H < 1.35;
    document.body.classList.toggle('dik', tall); document.body.classList.toggle('dokun', coarse);
    const w = Math.min(W, H * 16 / 9), h = w * 9 / 16;
    cv.style.width = box.style.width = w + 'px'; cv.style.height = box.style.height = h + 'px';
    scale = Math.max(.6, Math.min(q, w * (devicePixelRatio || 1) / VW));
    const pw = Math.round(VW * scale), ph = Math.round(VH * scale);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    Fast.px = scale; Fast.tx = Math.max(1, scale);
  }
  addEventListener('resize', fit); addEventListener('orientationchange', fit);

  /* ---------- dokunmatik kol ---------- */
  if (coarse) {
    const stick = $('cubuk'), nub = stick.firstElementChild; let sb = 0, bb = 0; const put = () => { Input.touch = sb | bb; };
    const steer = e => {
      const r = stick.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, d = Math.hypot(x, y); let v = 0;
      if (d > .22) { const a = Math.round(Math.atan2(y, x) / (Math.PI / 4)) & 7; v = [B_RT, B_RT | B_DN, B_DN, B_LT | B_DN, B_LT, B_LT | B_UP, B_UP, B_RT | B_UP][a]; }
      const k = Math.min(1, d) / (d || 1); nub.style.transform = `translate(${x * k * 34}%, ${y * k * 34}%)`; Input.touchTap |= v & ~sb; sb = v; put();
    };
    const drop = () => { sb = 0; nub.style.transform = ''; put(); };
    stick.addEventListener('pointerdown', e => { e.preventDefault(); stick.setPointerCapture(e.pointerId); Audio2.unlock(); steer(e); });
    stick.addEventListener('pointermove', e => { if (stick.hasPointerCapture(e.pointerId)) steer(e); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) stick.addEventListener(n, drop);
    for (const b of pad.querySelectorAll('[data-b]')) {
      const m = ACT[b.dataset.b], up = () => { bb &= ~m; b.classList.remove('on'); put(); };
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); bb |= m; Input.touchTap |= m; Input.anyKey = 1; b.classList.add('on'); put(); Audio2.unlock(); });
      for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, up);
    }
    $('mola').addEventListener('pointerdown', e => { e.preventDefault(); Input.tapped.add('Escape'); Audio2.unlock(); });
    document.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- tam ekran, odak, duraklatma ---------- */
  if (!document.fullscreenEnabled) fs.hidden = true;
  fs.addEventListener('click', () => { const d = document, p = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen(); if (p && p.catch) p.catch(() => { fs.hidden = true; }); fs.blur(); window.focus(); });
  const halt = () => { const s = Game.scene; if (s instanceof Fight && !s.demo && !Game.stack.length) s.wantPause = 1; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) halt(); }); addEventListener('blur', halt);

  /* ---------- döngü ---------- */
  const STEP = 1000 / 60; let last = 0, acc = 0, sum = 0, cnt = 0, bad = 0, first = 0, fixed = 0, fast = 0;
  function level(v) { Fast.lv = v; const Q = QUAL[v]; q = Q.q; Fast.rate = v === 0 && Fast.best < 7 && hz < 80 ? 1 : Q.rate; fit(); }
  function guard(fn) {
    try { fn(); } catch (e) {                    // bir sahne patlarsa oyun donmasın, menüye dönsün
      console.error(e); if (++bad > 6) return; Audio2.mute = 0; FX.clear(); Game.stack.length = 0; Game.tr = Game.next = null; Game.scene = new Menu();
    }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = now - last; last = now; const raw = dt; if (dt > 400 || dt < 0) dt = STEP; if (Math.abs(dt - STEP) < 1.6) dt = STEP;
    acc += dt; let n = 0;
    while (acc >= STEP - .01 && n < 4) { acc -= STEP; n++; Input.poll(); guard(() => Game.tick()); Input.endTick(); }
    if (n === 4) acc = 0;
    const live = Game.scene instanceof Fight && !Game.stack.length; if (raw < 12.5) { if (fast < 40) fast++; } else if (fast) fast--;
    const smooth = live && fast > 20 && Fast.lv < 2; Fast.al = smooth ? clamp(acc / STEP, 0, 1) : 1; if (!n && !smooth) return; Fast.n++;
    c.setTransform(scale, 0, 0, scale, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; guard(() => Game.draw(c));
    const inF = Game.scene instanceof Fight && !Game.stack.length; if (inF !== inFight) { inFight = inF; document.body.classList.toggle('dovus', inF); }
    // yavaşlama ölçülür ölçülmez kalite bir basamak iner; hiç işe yaramıyorsa (tarayıcı 30 kareye sabitlemişse) geri çıkar
    if (live && !document.hidden && raw < 250) {
      cnt++; sum += Math.min(raw, 90); if (cnt >= 45) {
        const m = sum / cnt; cnt = sum = 0; if (m < 12 && hz < 80) { hz = 1000 / m; level(Fast.lv); }
        if (!fixed && m > 18.6) { if (!first) first = m; if (Fast.lv < 3) level(Fast.lv + 1); else { fixed = 1; if (m > first * .93) level(1); } }
      }
    }
  }

  /* ---------- başla ---------- */
  Store.load(); Input.init(cv); Fast.main = c; fit();
  const fonts = document.fonts ? Promise.all(['900 40px Kanit', 'italic 900 40px Kanit', '700 40px Kanit'].map(f => document.fonts.load(f, 'GANİLERşğ'))) : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]).catch(() => { }).then(() => {
    probeSpeed();
    // ekran kartı kullanılamıyorsa (donanım hızlandırma kapalı) hafif kaliteden başla
    let hw = true; try { hw = !!document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true }); } catch (e) { hw = false; }
    level(!hw || Fast.best > 16 ? 2 : coarse || Fast.best > 10 ? 1 : 0); $('yukle').remove(); Game.scene = new Title(); last = performance.now(); requestAnimationFrame(frame); window.focus();
  });
})();
