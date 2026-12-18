/* the ROOM (small-room/index.html)
   • HOTSPOTS: every clickable thing in the picture
   • hover object glows + its name follows the cursor
   • click opens its page */
(() => {
  const W = 1672, H = 941;                 // size of small-room/room.png (pixels)
  const CFG = window.ROOM_CONFIG || {}, BASE = CFG.base || '';
  const HOTSPOTS = CFG.hotspots;

  const $ = id => document.getElementById(id);
  const hitsEl = $('hits'), glow = $('glow'), glowWrap = $('glowWrap'), label = $('label'),
        sparks = $('sparks'), notesEl = $('notes'), modal = $('modal'), view = $('view'), frame = $('frame');
  const clip = poly => 'polygon(' + poly.map(p => (p[0]/W*100).toFixed(3) + '% ' + (p[1]/H*100).toFixed(3) + '%').join(',') + ')';
  let current = null, lastFocus = null, mx = 0, my = 0;

  /* ---------- label text ---------- */
  function labelText(h) { return h.label; }
  function placeLabel(x, y) {
    const w = label.offsetWidth, h = label.offsetHeight;
    label.style.transform = 'translate(' + Math.min(Math.max(8, x + 18), innerWidth - w - 8) + 'px,' + Math.min(y + 22, innerHeight - h - 8) + 'px)';
  }

  /* ---------- hover / focus ---------- */
  function show(h, x, y) {
    current = h; glow.style.clipPath = clip(h.poly); glowWrap.classList.add('on');
    label.textContent = labelText(h); label.classList.add('on'); placeLabel(x, y);
  }
  function hide() { current = null; glowWrap.classList.remove('on'); label.classList.remove('on'); }

  /* ---------- build hotspots + twinkles ---------- */
  HOTSPOTS.forEach(h => {
    const b = document.createElement('button');
    b.className = 'hit'; b.type = 'button'; b.setAttribute('aria-label', h.label);
    b.style.clipPath = clip(h.poly);
    b.addEventListener('pointerenter', e => { mx = e.clientX; my = e.clientY; show(h, mx, my); });
    b.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; placeLabel(mx, my); });
    b.addEventListener('pointerleave', hide);
    b.addEventListener('focus', () => { const r = b.getBoundingClientRect(), c = room(h); show(h, c[0], c[1]); });
    b.addEventListener('blur', hide);
    b.addEventListener('click', () => activate(h, b));
    hitsEl.appendChild(b);

    const xs = h.poly.map(p => p[0]), ys = h.poly.map(p => p[1]);
    const s = document.createElement('i'); s.className = 'spark';
    s.style.left = ((Math.min(...xs) + Math.max(...xs)) / 2 / W * 100) + '%';
    s.style.top  = (Math.min(...ys) / H * 100) + '%';
    s.style.animationDelay = (Math.random() * 2).toFixed(2) + 's';
    sparks.appendChild(s);
  });
  function room(h) {
    const r = $('room').getBoundingClientRect(), xs = h.poly.map(p => p[0]), ys = h.poly.map(p => p[1]);
    return [r.left + (Math.min(...xs) + Math.max(...xs)) / 2 / W * r.width, r.top + Math.max(...ys) / H * r.height];
  }

  /* ---------- hanging sign on the door (navigation) ---------- */
  const sign = $('sign'); if (CFG.sign) Object.assign(sign.style, CFG.sign); if (CFG.image) glow.style.backgroundImage = "url('" + CFG.image + "')";
  sign.innerHTML = '<div class="ropes"></div><div class="board"><h4>NAVIGATE</h4>' +
    HOTSPOTS.map(h => '<div class="srow" data-id="' + h.id + '"><span>' + h.obj + '</span><b>' + h.label.replace('Music Box', 'Music') + '</b></div>').join('') + '</div>';
  sign.querySelectorAll('.srow').forEach(b => {
    const h = HOTSPOTS.find(x => x.id === b.dataset.id);
    b.addEventListener('pointerenter', e => { mx = e.clientX; my = e.clientY; show(h, mx, my); });
    b.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; placeLabel(mx, my); });
    b.addEventListener('pointerleave', hide);
  });   /* the sign only highlights (not clickable) */

  /* ---------- click ---------- */
  function activate(h, btn) {
    if (h.id === 'computer') sfx.poweron();          /* power-on sound (this click lets the browser play audio) */
    lastFocus = btn; openPage(h);
  }

  /* ---------- pop-up pages ---------- */
  function openPage(h) {
    hide();
    if (h.newTab) { window.open(BASE + h.page, '_blank'); return; }   /* computer - new tab */
    SFX.open(); view.src = BASE + h.page; modal.dataset.size = h.size || 'panel';
    frame.style.animation = 'none'; frame.offsetWidth; frame.style.animation = '';
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
    view.addEventListener('load', () => { try { view.contentWindow.focus(); } catch (e) {} }, { once: true });
  }
  function closePage() {
    SFX.close();
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open');
    view.src = 'about:blank'; if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  modal.addEventListener('pointerdown', e => { if (e.target === modal) closePage(); });
  window.addEventListener('message', e => {
    if (e.data && e.data.type === 'close-panel') closePage();
    /* the computer (new tab) asks this tab to play its start-up / shut-down sounds */
    if (e.data && e.data.type === 'sfx' && ['beep', 'boot', 'startup', 'shutdown', 'poweron'].includes(e.data.name)) SFX[e.data.name](e.data.arg);
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closePage();
    if ((e.key === 'h' || e.key === 'H') && !modal.classList.contains('open')) document.body.classList.toggle('reveal');
  });
})();
