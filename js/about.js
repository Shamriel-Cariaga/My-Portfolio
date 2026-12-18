/* About me */
(() => {
  const a = PORTFOLIO.about, c = PORTFOLIO.credit;
  $('content').innerHTML = `
  <div class="about">
    <div class="left">
      <div class="photo px"><img src="${esc(a.photo)}" alt="Photo of ${esc(PORTFOLIO.name)}"></div>
      <div class="h2">Skills</div>
      <div>${a.skills.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
      <p class="credit">${pixelIcon('star',{size:16,color:'#ffd86b'})} Inspired by <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>'s portfolio.</p>
    </div>
    <div>
      <h2>${esc(PORTFOLIO.name)}</h2>
      <div class="role">${esc(a.role)}</div>
      <div class="tagline">${esc(a.tagline)}</div>
      ${a.bio.map(p => `<p>${esc(p)}</p>`).join('')}
      <div class="facts px-dark">${a.facts.map(f => `<div class="fact">${pixelIcon(f.icon,{size:22})}<b>${esc(f.label)}</b><span>${esc(f.value)}</span></div>`).join('')}</div>
      <div class="h2">Education</div>
      ${(a.education || []).map(e => `<div class="edu px-dark"><div class="edu-school">${pixelIcon('book',{size:20,color:'#ffd86b'})} ${esc(e.school)}</div>
        <div class="edu-lvl">${esc(e.level)}</div><span class="tag">${esc(e.years)}</span><p>${esc(e.details)}</p></div>`).join('')}
    </div>
  </div>`;
})();
