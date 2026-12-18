/* projects  */
(() => {
  const P = PORTFOLIO, $w = $('windows'), $t = $('tasks'), screen = $('screen');
  /* Projects, Welcome and Other Codes */
  const NOTES = P.notes;
  let z = 10, n = 0; const open = {};
  document.title = 'Computer';

  /* ---------- run "other codes" live ---------- */
  function srcdocFor(c) {
    if (c.lang && c.lang.toLowerCase() === 'javascript')
      return '<body style="margin:0;background:#0f0b22;color:#8fe3d6;font:18px monospace;padding:14px"><pre id="o" style="white-space:pre-wrap"></pre><script>' +
        'const o=document.getElementById("o");const L=console.log;console.log=(...a)=>{o.textContent+=a.join(" ")+"\\n";L(...a)};' +
        'window.onerror=m=>{o.textContent+="Error: "+m+"\\n"};<\/script><script>' + c.code + '<\/script></body>';
    return c.code;
  }
  function liveTarget(item) {            // → { src | srcdoc, tab }
    if (item.live) return { src: encodeURI(item.live), tab: encodeURI(item.live) };
    const html = srcdocFor(item); return { srcdoc: html, tab: () => URL.createObjectURL(new Blob([html], { type: 'text/html' })) };
  }

  /* ---------- the three core programs ---------- */
  const core = {
    projects: { title: 'Projects', icon: 'folder', desk: 'left', cls: 'big', after(body, win) { listNav(body, win); }, render: () => `
      <div class="toolrow"><span class="h2">All my activities (${P.projects.length})</span><a class="btn alt" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub</a></div><p class="pnote">Tip: click an activity, then use the Up / Down arrow keys. Enter = Live.</p>` +
      P.projects.map((p, i) => `
      <article class="proj px">
        <div class="thumb" style="${p.image ? `background-image:url('${esc(encodeURI(p.image))}')` : ''}">${p.image ? '' : pixelIcon('code',{size:56})}</div>
        <div><h3>${esc(p.title)}</h3><div class="yr">${esc(p.year)}</div><p>${esc(p.desc)}</p>
          <div>${(p.tags||[]).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          ${p.live ? `<button class="btn" data-live="p${i}">Live</button><button class="btn alt" data-tab="p${i}">New tab</button>` : ''}
        </div></article>`).join('') || '<p class="empty">No projects yet.</p>' },
    codes: { title: 'Other Codes', icon: 'code', desk: 'left', cls: 'big', render: () => `<div class="toolrow"><span class="h2">Extra code you can run (${P.otherCodes.length})</span></div><p class="pnote">Tip: click a card, then use the Up / Down arrow keys. Enter = Live.</p>` + P.otherCodes.map((c, i) => `
      <article class="proj px">
        <div class="thumb" style="${c.image ? `background-image:url('${esc(encodeURI(c.image))}')` : ''}">${c.image ? '' : pixelIcon('code',{size:56})}</div>
        <div><h3>${esc(c.title || c.name)}</h3><div class="yr">${esc(c.year || '')}${c.year ? ' · ' : ''}${esc(c.name)} (${esc(c.lang)})</div><p>${esc(c.desc || '')}</p>
          <div>${(c.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <button class="btn" data-live="c${i}">Live</button><button class="btn alt" data-tab="c${i}">New tab</button>
        </div>
        <pre class="codeview" id="cv${i}" hidden>${c.code.split('\n').map(l => `<span class="ln">${esc(l) || ' '}</span>`).join('')}</pre>
      </article>`).join('') || '<p class="empty">No code yet.</p>',
      after(body, win) {
    listNav(body, win);
} },
    notes: { title: 'Welcome', icon: 'star', desk: 'left', render: () => `
      <div class="tabs">${NOTES.map((x, i) => `<button data-i="${i}" class="${i ? '' : 'on'}">${esc(x.file)}</button>`).join('')}</div>
      <div class="pad" id="pad"></div>`,
      after(body) {
        const pad = body.querySelector('#pad'), tabs = body.querySelectorAll('.tabs button'); let timer;
        const btn = `<a class="btn pad-btn" href="${esc(P.credit.url)}" target="_blank" rel="noopener">Visit ${esc(P.credit.name)}'s portfolio</a>`;
        const type = i => { clearInterval(timer); tabs.forEach(b => b.classList.toggle('on', +b.dataset.i === i)); const s = NOTES[i].text, withBtn = NOTES[i].links === 'credit'; let k = 0; pad.classList.remove('done');
          timer = setInterval(() => { pad.textContent = s.slice(0, k += 2);
            if (k >= s.length) { clearInterval(timer); pad.classList.add('done'); pad.innerHTML = esc(s) + (withBtn ? '\n\n' + btn : ''); } }, 16); };   /* ★ the button sits at the END of the text */
        tabs.forEach(b => b.addEventListener('click', () => type(+b.dataset.i))); type(0);
      } }
  };
  /* ↑ ↓ arrow keys move the highlighted card (Projects / Other Codes); Enter = Live */
  function listNav(body, win) {
    const cards = () => [...body.querySelectorAll('.proj')]; let cur = -1;
    const sel = i => { const c = cards(); if (!c.length) return; cur = Math.max(0, Math.min(i, c.length - 1)); c.forEach((x, k) => x.classList.toggle('sel', k === cur)); c[cur].scrollIntoView({ block: 'nearest' }); };
    body.addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) { cur = cards().indexOf(c); cards().forEach((x, k) => x.classList.toggle('sel', k === cur)); } });
    const key = e => {
      if (!body.isConnected) { document.removeEventListener('keydown', key); return; }
      if (!win.el.classList.contains('active') || (e.target.closest && e.target.closest('input,textarea,select'))) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); sel(cur < 0 ? 0 : cur + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); sel(cur < 0 ? 0 : cur - 1); }
      else if (e.key === 'Enter' && cur >= 0 && !(e.target.closest && e.target.closest('button,a'))) { const b = cards()[cur].querySelector('[data-live]'); if (b) b.click(); }
    };
    document.addEventListener('keydown', key);
  }
  /* windows can be RESIZED from every edge and corner */
  function resizer(el, id) {
    ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach(d => {
      const h = document.createElement('i'); h.className = 'rz rz-' + d; el.appendChild(h);
      h.addEventListener('pointerdown', e => {
        if (el.classList.contains('max')) return; e.preventDefault(); e.stopPropagation(); show(id); h.setPointerCapture(e.pointerId);
        const r = { x: e.clientX, y: e.clientY, l: el.offsetLeft, t: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }, D = $('desktop');
        const mv = ev => { const dx = ev.clientX - r.x, dy = ev.clientY - r.y; let l = r.l, t = r.t, w = r.w, hh = r.h;
          if (d.includes('e')) w = Math.max(300, Math.min(r.w + dx, D.clientWidth - r.l)); if (d.includes('s')) hh = Math.max(180, Math.min(r.h + dy, D.clientHeight - r.t));
          if (d.includes('w')) { w = Math.max(300, r.w - dx); l = r.l + (r.w - w); } if (d.includes('n')) { hh = Math.max(180, r.h - dy); t = Math.max(0, r.t + (r.h - hh)); hh = r.h + (r.t - t); }
          el.style.left = l + 'px'; el.style.top = t + 'px'; el.style.width = w + 'px'; el.style.height = hh + 'px'; };
        const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); };
        h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up);
      });
    });
  }
  const ORDER = ['projects', 'codes', 'notes'];   /* Start-menu order */
  const APPS = {}; ORDER.forEach(id => { APPS[id] = core[id] || DESKAPPS[id]; });

  /* ---------- desktop icons (left) + Start menu ---------- */
  const iconBtn = (id, icon, label, extra) => `<button class="icon" ${extra}><span class="ic">${pixelIcon(icon,{size:36})}</span><span class="t">${esc(label)}</span></button>`;
  const left = Object.entries(APPS).filter(([, a]) => a.desk === 'left');
  $('icons').innerHTML = left.map(([id, a]) => iconBtn(id, a.icon, a.title, `data-app="${id}" data-pos="${id}"`)).join('');
  /* icons can be DRAGGED anywhere on the desktop; their places are remembered */
  const PK = 'pixelroom.iconpos2'; let saved = {}; try { saved = JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) {}
  function placeIcons() {
    const H = $('desktop').clientHeight, W = $('desktop').clientWidth, rows = Math.max(1, Math.floor((H - 10) / 104));
    const slots = []; for (let col = 0; slots.length < 40; col++) for (let r = 0; r < rows; r++) slots.push([14 + col * 112, 14 + r * 104]); 
    let k = 0;
    document.querySelectorAll('#icons .icon').forEach(el => {
      const id = el.dataset.pos; let x, y;
      if (saved[id]) [x, y] = saved[id];
      else [x, y] = slots[k++];
      el.style.left = Math.max(0, Math.min(x, W - 100)) + 'px'; el.style.top = Math.max(0, Math.min(y, H - 90)) + 'px';
    });
  }
  placeIcons(); addEventListener('resize', placeIcons);
  document.querySelectorAll('#icons .icon').forEach(el => {
    let sx, sy, ox, oy, moved = false, down = false;
    el.addEventListener('pointerdown', e => { down = true; moved = false; sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 7) return; moved = true;
      el.style.left = Math.max(0, Math.min(ox + dx, $('desktop').clientWidth - 100)) + 'px'; el.style.top = Math.max(0, Math.min(oy + dy, $('desktop').clientHeight - 90)) + 'px'; });
    el.addEventListener('pointerup', () => { down = false; if (moved) { saved[el.dataset.pos] = [el.offsetLeft, el.offsetTop]; try { localStorage.setItem(PK, JSON.stringify(saved)); } catch (e) {} } });
    el.addEventListener('click', e => { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; } }, true);   // a drag is not a click
  });
  $('startBtn').innerHTML = pixelIcon('star', { size: 16 }) + 'Start';
  $('startMenu').innerHTML = Object.entries(APPS).map(([id, a]) => `<button class="mi" data-app="${id}">${pixelIcon(a.icon,{size:22})}${esc(a.title)}</button>`).join('') +
    `<hr><button class="mi off" id="miOff">${pixelIcon('power',{size:22})}Shut Down</button>`;
  $('mark').innerHTML = 'PixelOS · ' + esc(P.name) + "'s PC<br>inspired by " + esc(P.credit.name);
  document.querySelectorAll('[data-app]').forEach(b => b.addEventListener('click', () => { openApp(b.dataset.app); menu(false); }));
  function menu(v) { $('startMenu').hidden = !v; $('startBtn').classList.toggle('on', v); }
  $('startBtn').addEventListener('click', e => { e.stopPropagation(); menu($('startMenu').hidden); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#startMenu,#startBtn')) menu(false); });
  $('miOff').addEventListener('click', shutdown);

  /* ---------- windows ---------- */
  function makeWindow(id, title, icon, bodyHTML, opts) {
    if (open[id]) { show(id); return open[id]; }
    opts = opts || {};
    const el = document.createElement('section'); el.className = 'win' + (opts.cls ? ' ' + opts.cls : '');
    const off = (n++ % 6) * 28; el.style.left = (130 + off) + 'px'; el.style.top = (18 + off) + 'px';
    el.innerHTML = `<div class="wbar"><span class="tt">${pixelIcon(icon,{size:16})}${esc(title)}</span>${opts.extra || ''}<button class="mn" aria-label="Minimise" title="Minimise">_</button><button class="mx" aria-label="Maximise" title="Maximise">&#9633;</button><button class="cl" aria-label="Close" title="Close">X</button></div><div class="wbody">${bodyHTML}</div>`;
    $w.appendChild(el); SFX.open();
    const task = document.createElement('button'); task.className = 'task'; task.textContent = title; $t.appendChild(task);
    const w = open[id] = { el, task, id };
    el.addEventListener('pointerdown', () => show(id));
    task.addEventListener('click', () => (el.classList.contains('min') || !el.classList.contains('active')) ? show(id) : mini(id));
    el.querySelector('.mn').addEventListener('click', () => mini(id));
    const mx = () => { el.classList.toggle('max'); el.querySelector('.mx').innerHTML = el.classList.contains('max') ? '&#10064;' : '&#9633;'; };
    el.querySelector('.mx').addEventListener('click', mx);
    el.querySelector('.wbar').addEventListener('dblclick', e => { if (!e.target.closest('button')) mx(); });
    el.querySelector('.cl').addEventListener('click', () => { SFX.close(); if (w.onClose) w.onClose(); el.remove(); task.remove(); delete open[id]; });
    drag(el, el.querySelector('.wbar')); resizer(el, id); show(id); return w;
  }
  function openApp(id) {
    if (open[id]) { show(id); return open[id]; }
    const a = APPS[id], w = makeWindow(id, a.title, a.icon, a.render(), { cls: a.cls || '' });
    const body = w.el.querySelector('.wbody'); if (a.after) a.after(body, w);
    bindLive(body); return w;
  }
  function bindLive(body) {
    body.querySelectorAll('[data-live]').forEach(b => b.addEventListener('click', () => openLive(b.dataset.live)));
    body.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => openTab(b.dataset.tab)));
  }
  const itemOf = key => key[0] === 'p' ? P.projects[+key.slice(1)] : P.otherCodes[+key.slice(1)];
  function openTab(key) { const t = liveTarget(itemOf(key)).tab; window.open(typeof t === 'function' ? t() : t, '_blank'); }
  function openLive(key) {                 // run a project/code INSIDE the desktop
    const item = itemOf(key), id = 'live:' + key, t = liveTarget(item), title = item.title || item.name;
    if (open[id]) { show(id); return; }
    const w = makeWindow(id, title, 'code', '<iframe class="live" title="' + esc(title) + '"></iframe>',
      { cls: 'live-win big', extra: '<button class="rl" title="Reload" aria-label="Reload">&#8635;</button><button class="nt" title="Open in new tab" aria-label="Open in new tab">&#8599;</button>' });
    const fr = w.el.querySelector('iframe'), set = () => { if (t.src) fr.src = t.src; else fr.srcdoc = t.srcdoc; };
    set(); w.el.querySelector('.rl').addEventListener('click', () => { fr.removeAttribute('src'); fr.removeAttribute('srcdoc'); setTimeout(set, 30); });
    w.el.querySelector('.nt').addEventListener('click', () => openTab(key));
  }
  function show(id) { Object.values(open).forEach(o => { o.el.classList.remove('active'); o.task.classList.remove('on'); });
    const o = open[id]; o.el.classList.remove('min'); o.el.classList.add('active'); o.task.classList.add('on'); o.el.style.zIndex = ++z; }
  function mini(id) { const o = open[id]; o.el.classList.add('min'); o.el.classList.remove('active'); o.task.classList.remove('on'); }
  function drag(el, bar) {
    bar.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || el.classList.contains('max')) return; const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop; bar.setPointerCapture(e.pointerId);
      const mv = ev => { el.style.left = Math.max(-200, Math.min(ev.clientX - sx, $('desktop').clientWidth - 80)) + 'px'; el.style.top = Math.max(0, Math.min(ev.clientY - sy, $('desktop').clientHeight - 40)) + 'px'; };
      const up = () => { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); };
      bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up);
    });
  }
  DESK.open = openApp;
  /* ---------- desktop wallpaper (replace assets/images/wallpaper.png to change it) ---------- */
  $('desktop').style.background = "url('assets/images/wallpaper.png') center/cover no-repeat"; $('desktop').style.imageRendering = 'pixelated';

  /* ---------- clock ---------- */
  const tick = () => { const d = new Date(); $('clock').textContent = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); }; tick(); setInterval(tick, 10000);

  /* ---------- boot: 1) start-up code  2) "Loading..." bar in the middle  3) desktop + Welcome ---------- */
  const fill = l => l.replace(/\{name\}/g, P.name).replace(/\{projects\}/g, P.projects.length).replace(/\{codes\}/g, P.otherCodes.length)
                     .replace(/\{notes\}/g, NOTES.length);
  const code = (P.bootCode && P.bootCode.length ? P.bootCode : ['$ boot --portfolio {name}']).map(fill);
  const post = $('post'); const LINE_MS = 240, END_MS = 700, bootMs = code.length * LINE_MS + END_MS; let li = 0;
  SFX.remote('boot', bootMs);          /* the boot sound lasts exactly until the PixelOS loading screen starts */
  function typeLine() {
    if (li >= code.length) return setTimeout(loading, END_MS);
    post.textContent += code[li++] + '\n'; setTimeout(typeLine, LINE_MS);
  }
  function loading() {
    post.style.display = 'none'; $('boot').classList.add('loadphase'); $('biosBox').hidden = false; const bar = $('bootBar'); let p = 0;
    const de = $('pdots'); let dn = 0, dd = 1; const dt = setInterval(() => { de.textContent = '.'.repeat(dn); if (dn === 4) dd = -1; else if (dn === 0) dd = 1; dn += dd; }, 260);   /* starting up - starting up. - .. - ... - .... and back */
    const bt = setInterval(() => { bar.style.width = Math.min(100, p += 8) + '%';
      if (p >= 100) { clearInterval(bt); clearInterval(dt); setTimeout(() => { $('boot').classList.add('done'); SFX.remote('startup'); setTimeout(() => openApp('notes'), 900); }, 400); } }, 250);
  }
  typeLine();

  /* ---------- shut down → back to the room (home) ---------- */
  function shutdown() {
    menu(false); SFX.remote('shutdown'); $('shutdown').hidden = false; let p = 0; const b = $('downBar');
    const sd = $('sdots'); let sn = 0, sdir = 1; const sdt = setInterval(() => { sd.textContent = '.'.repeat(sn); if (sn === 4) sdir = -1; else if (sn === 0) sdir = 1; sn += sdir; }, 260);   /* shutting down - shutting down. - .. - ... - .... and back */
    const t = setInterval(() => { b.style.width = (p += 6) + '%'; if (p >= 100) { clearInterval(t); clearInterval(sdt); screen.classList.add('off'); setTimeout(closePanel, 900); } }, 170);
  }
})();
