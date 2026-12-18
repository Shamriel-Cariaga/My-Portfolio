/* Contacts */
(() => {
  const t = () => { const d = new Date(); let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, '0'); return h + ':' + m; };
  const tick = () => $('time').textContent = t(); tick(); setInterval(tick, 10000);
  const wifi = () => $('wifi').classList.toggle('off', !navigator.onLine); wifi(); addEventListener('online', wifi); addEventListener('offline', wifi);
  const setBat = p => { $('pct').textContent = p + '%'; $('lvl').style.width = p + '%'; $('lvl').parentNode.classList.toggle('low', p <= 20); };
  setBat(100);
  if (navigator.getBattery) navigator.getBattery().then(b => { const u = () => setBat(Math.round(b.level * 100)); u(); b.addEventListener('levelchange', u); }).catch(() => {});
  $('list').innerHTML =
    `<div class="who"><img src="${esc(PORTFOLIO.about.photo)}" alt=""><b>${esc(PORTFOLIO.name)}</b></div>` +
    PORTFOLIO.contacts.map(c => {
      const inner = `<span class="ic">${pixelIcon(c.icon,{size:26})}</span><span><small>${esc(c.label)}</small><span class="v">${esc(c.value)}</span></span>`;
      return c.href ? `<a class="row px" href="${esc(c.href)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="row px">${inner}</div>`;
    }).join('') +
    `<div class="mapcard px-dark"><div class="map-head"><span>${pixelIcon('pin',{size:18,color:'#ffd86b'})} Leaflet map · 10 locations</span>
      <a class="btn alt" href="${esc(url(PORTFOLIO.map))}" target="_blank" rel="noopener">New tab</a></div>
      <div class="mapwrap"><iframe src="${esc(url(PORTFOLIO.map))}" title="Leaflet map" loading="lazy"></iframe></div></div>`;
  /* the map only captures the mouse wheel after you click it, so the phone list can scroll */
  const card = document.querySelector('.mapcard');
  cover.addEventListener('click', () => cover.classList.add('off'));
  card.addEventListener('pointerleave', () => cover.classList.remove('off'));
})();
