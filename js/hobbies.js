/* fills hobbies.html from PORTFOLIO.hobbies */
(() => {
  $('content').innerHTML = `<div class="cards">${PORTFOLIO.hobbies.map(h => `
    <article class="card px"><div class="ic">${pixelIcon(h.icon,{size:36})}</div><h3>${esc(h.name)}</h3><p>${esc(h.desc)}</p></article>`).join('')}</div>`;
})();
