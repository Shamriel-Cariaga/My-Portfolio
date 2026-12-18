/* little sound effects (made with Web Audio, no files needed)
   • every button / link click = a small "blip" (automatic)
   • computer power-on (room), start-up (desktop appears), shut-down, windows opening / closing */
const SFX = (() => {
  let ctx;
  const enabled = () => !(typeof PORTFOLIO !== 'undefined' && PORTFOLIO.computerSounds === false);   // ★ js/data.js > computerSounds
  const get = () => { if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); } return ctx; };
  function tone(f, t0, d, type, v, to, dest) {
    const c = get(); if (!c) return; const t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || .1, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(dest || c.destination); o.start(t); o.stop(t + d + .05);
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function ready(fn, grace) {
    if (!enabled()) return; const c = get(); if (!c) return;
    if (c.state === 'running') { fn(); return; }
    c.resume().catch(() => {}); const t0 = Date.now();
    const h = () => { c.resume().then(() => { if (Date.now() - t0 < (grace || 5000)) fn(); }).catch(() => {}); };
    ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, h, { once: true }));
  }
  let wl = null;
  const api = {
    click()    { ready(() => { tone(740, 0, .05, 'square', .06); tone(1110, .035, .06, 'square', .045); }, 0); },
    /* windows / dialogs: a soft "pop" up when opening, down when closing (starts just after the click blip) */
    open()     { ready(() => tone(520, .07, .11, 'sine', .17, 800), 0); },
    close()    { ready(() => tone(800, .07, .11, 'sine', .17, 520), 0); },
    /* computer: power-on (in the room, when you click the monitor) · start-up (desktop appears) · shut-down */
    poweron()  { ready(() => { tone(170, 0, .4, 'sine', .2, 430); tone(430, .36, .16, 'sine', .15); tone(1200, 0, .03, 'square', .05); }, 0); },
    beep()     { ready(() => tone(980, 0, .09, 'sine', .14), 0); },
    /* computer BOOT sound: plays for exactly as long as the start-up CODE screen and fades out as the PixelOS loading screen begins:
       a soft rising hum + one gentle note for every line of code. No sudden ending. */
    boot(ms)   { ready(() => {
      const c = get(), D = (ms || 2900) / 1000, t = c.currentTime + .02, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(hz(36), t); o.frequency.exponentialRampToValueAtTime(hz(62), t + D);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.13, t + .5); g.gain.setValueAtTime(.13, t + Math.max(.6, D - .8)); g.gain.linearRampToValueAtTime(0, t + D);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + D + .05);
      const sc = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93]; for (let i = 0; i * .24 < D - .9; i++) tone(hz(sc[i % sc.length]), .15 + i * .24, .26, 'triangle', .07);
    }, 0); },
    /* computer START-UP chime: plays when the DESKTOP appears */
    startup()  { ready(() => { tone(hz(72), 0, .35, 'sine', .2); tone(hz(76), .2, .35, 'sine', .2); tone(hz(79), .4, .6, 'sine', .2); tone(hz(84), .4, .6, 'sine', .05); }, 0); },
    shutdown() { ready(() => { tone(hz(79), 0, .35, 'sine', .2); tone(hz(76), .2, .35, 'sine', .2); tone(hz(72), .4, .35, 'sine', .2); tone(hz(67), .6, .7, 'sine', .18); }, 0); },
    /* the SAME welcome sound, a little shorter, so it finishes before the room opens (played when you press a key on the Welcome screen) */
    welcomeShort() { if (!enabled()) return; const c = get(); if (!c) return;      // plays inside the key press itself, so it also works when the browser blocked sound until now
      const play = () => { [72, 76, 79, 84, 88].forEach((m, i) => { tone(hz(m), i * .07, .3, 'triangle', .11); tone(hz(m + 12), i * .07 + .02, .16, 'square', .035); }); tone(hz(60), 0, .62, 'triangle', .1); };
      if (c.state === 'running') play(); else c.resume().then(play).catch(() => {}); },
    welcome(g) { ready(() => { [72, 76, 79, 84, 88].forEach((m, i) => { tone(hz(m), i * .12, .35, 'triangle', .11); tone(hz(m + 12), i * .12 + .02, .2, 'square', .035); }); tone(hz(60), 0, 1.2, 'triangle', .1); }, g || 9000); },
    
    running() { const c = get(); return !!c && c.state === 'running'; },     //the browser is blocking sound until the first click / key
    welcomeStop(ms) {                      
      if (!wl) return 0; const c = get(), w = wl; wl = null; clearInterval(w.timer); ms = ms || 700;
      w.bus.gain.cancelScheduledValues(c.currentTime); w.bus.gain.setValueAtTime(w.bus.gain.value, c.currentTime); w.bus.gain.linearRampToValueAtTime(0.0001, c.currentTime + ms / 1000);
      setTimeout(() => { try { w.bus.disconnect(); } catch (e) {} }, ms + 100); return ms; },
    enter()    { ready(() => { [79, 84, 88, 91].forEach((m, i) => tone(hz(m), i * .06, .16, 'square', .06)); }, 0); },
    tick()     { ready(() => tone(520, 0, .03, 'square', .035), 0); },

    remote(name, arg) {
      if (!enabled()) return; const c = get();
      if (c && c.state === 'running') { api[name](arg); return; }
      if (window.opener && !window.opener.closed) { try { window.opener.postMessage({ type: 'sfx', name, arg }, '*'); return; } catch (e) {} }
      api[name](arg);
    }
  };
  /* automatic click sound on buttons / links / selects */
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest && e.target.closest('button, a, select, summary, [role=button], .clickable');
    if (t && !t.closest('[data-nosfx]')) api.click();
  }, true);
  return api;
})();
const sfx = SFX;   
