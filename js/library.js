/* bookshelf */
(() => {
  const books = PORTFOLIO.books, content = $('content'), heights = [92, 97, 100, 94, 98];   /* spine heights in % of the shelf */
  const head = $('libTitle');
  function shelf() {
    head.textContent = 'Reading Library'; content.classList.add('noscroll');
    content.innerHTML = `<div class="lib2"><div class="leftcol"><div class="case"><div class="shelf">${books.map((b, i) => `
      <button class="spine${b.wide ? ' wide' : ''}" data-i="${i}" style="--c:${esc(b.color)};--p:${heights[i % heights.length]}" aria-label="${esc(b.title)}"><span>${esc(b.spine || b.title)}</span></button>`).join('')}</div></div>
      <div class="shelf-sum px" id="acts"></div><p class="lib-note">${esc(PORTFOLIO.libraryNote || '')}</p></div>
      <aside class="bk-card px" id="card"></aside></div>`;
    content.querySelectorAll('.spine').forEach(s => s.addEventListener('click', () => pick(+s.dataset.i)));
    pick(window.__pick == null ? Math.floor(books.length / 2) : window.__pick);
  }
  function pick(i) {
    window.__pick = i; const b = books[i];
    content.querySelectorAll('.spine').forEach(s => s.classList.toggle('on', +s.dataset.i === i));
    /* right side = cover, then small Read / About buttons, then title */
    $('card').innerHTML = `<div class="bk-cover" style="--c:${esc(b.color)}"><img src="${esc(b.cover)}" alt="Cover of ${esc(b.title)}">${b.coverHasTitle ? '' : `<b>${esc(b.title)}</b>`}</div>
      <h3>${esc(b.title)}</h3>${b.author ? `<div class="by">${esc(b.author)}</div>` : ''}<span class="tag" style="margin-top:8px">${esc(b.type)}</span>
      <div class="cover-btns"><button class="btn md" id="readBtn">Read</button>${b.about ? `<a class="btn md alt" href="${esc(b.about)}" target="_blank" rel="noopener">About</a>` : ''}</div>`;
    /* below the shelf = the summary */
    $('acts').innerHTML = `<h4>Summary</h4><p>${esc(b.blurb)}</p>${b.credit ? `<p class="cr-line"><b>Credit:</b> ${esc(b.credit)}</p>` : ''}`;
    $('readBtn').addEventListener('click', () => reader(b));
  }

  /* ---------- reader ---------- */
  const only = new URLSearchParams(location.search).get('only');
  function wireBack() { const el = $('back'); if (el) el.addEventListener('click', shelf); }
  function reader(b) {
    head.textContent = b.title; content.classList.remove('noscroll');
    const back = only ? '' : `<button class="btn alt" id="back">&lt; Library</button>`; 
    if (b.read === 'bible') return bible(b, back);
    if (b.images) return images(b, back);
    other(b, back);
  }

  function images(b, back) {
    content.innerHTML = `<div class="reader-bar">${back}<h2>${esc(b.title)}</h2></div><div class="pages-reader" id="pg"></div><p class="end-note" id="endn" hidden>- end -</p>${b.credit ? `<p class="cr-line">Credit: ${esc(b.credit)}</p>` : ''}`;
    wireBack();
    const exts = ['jpg', 'png', 'jpeg', 'webp'], nm = i => String(i).padStart(3, '0'), pg = $('pg');
    const probe = (ei, ok, no) => { if (ei >= exts.length) return no(); const im = new Image(); im.onload = () => ok(ei); im.onerror = () => probe(ei + 1, ok, no); im.src = url(b.images + '001.' + exts[ei]); };
    probe(0, ei => {
      const add = i => { const im = document.createElement('img'); im.alt = 'Page ' + i; im.onload = () => add(i + 1); im.onerror = () => { im.remove(); $('endn').hidden = false; }; im.src = url(b.images + nm(i) + '.' + exts[ei]); pg.appendChild(im); };
      add(1);
    }, () => { if (b.pdf || (b.pages && b.pages.length) || (b.chapters && b.chapters.length)) other(b, back);
      else content.innerHTML = `<div class="reader-bar">${back}</div><div class="note-box px"><p>No pages yet.</p><p>Put your pictures in <b>${esc(b.images)}</b> and name them <b>001.jpg, 002.jpg, 003.jpg ...</b></p></div>`, wireBack(); });
  }
  
  function bible(b, back) {
    content.innerHTML = `<div class="reader-bar">${back}<h2>${esc(b.title)}</h2><span class="tag">Loading...</span></div>`;
    wireBack();
    const go = () => {
      const B = window.BIBLE_KJV, OT = 39;                       // books 0-38 = Old Testament, 39-65 = New Testament
      let bi = +(sessionStorage.getItem('bk') || 0), ci = +(sessionStorage.getItem('cp') || 0); if (!B[bi] || !B[bi].c[ci]) { bi = 0; ci = 0; }
      const side = () => bi < OT ? 'old' : 'new';
      content.innerHTML = `<div class="reader-bar">${back}<h2>Holy Bible</h2>
        <div class="seg" role="tablist"><button id="fOld" role="tab">Old Testament</button><button id="fNew" role="tab">New Testament</button></div></div>
        <div class="reader-bar"><select id="bk"></select><select id="cp"></select><button class="btn" id="pv">&lt; Prev</button><button class="btn" id="nx">Next &gt;</button></div>
        <div class="read-layout">${HL.bar()}<div class="verses" id="txt"></div></div>${b.credit ? `<p class="cr-line">Credit: ${esc(b.credit)}</p>` : ''}`; HL.bind();
      const bs = $('bk'), cs = $('cp');
      const books = () => {                                      // the filter: only books of the chosen testament
        const from = side() === 'old' ? 0 : OT, to = side() === 'old' ? OT : B.length;
        bs.innerHTML = B.slice(from, to).map((x, k) => `<option value="${from + k}">${esc(x.n)}</option>`).join(''); bs.value = bi;
        $('fOld').classList.toggle('on', side() === 'old'); $('fNew').classList.toggle('on', side() === 'new');
      };
      const chapters = () => { cs.innerHTML = B[bi].c.map((_, i) => `<option value="${i}">Chapter ${i + 1}</option>`).join(''); cs.value = ci; };
      const show = () => { try { sessionStorage.setItem('bk', bi); sessionStorage.setItem('cp', ci); } catch (e) {}
        $('txt').innerHTML = `<h3>${esc(B[bi].n)} ${ci + 1}<small>${side() === 'old' ? 'Old Testament' : 'New Testament'}</small></h3>` + B[bi].c[ci].map((v, k) => `<p><sup>${k + 1}</sup>${esc(v)}</p>`).join(''); HL.attach($('txt'), 'bible-' + bi + '-' + ci); $('content').scrollTop = 0; };
      const all = () => { books(); chapters(); show(); };
      all();
      $('fOld').addEventListener('click', () => { if (side() !== 'old') { bi = 0; ci = 0; all(); } });
      $('fNew').addEventListener('click', () => { if (side() !== 'new') { bi = OT; ci = 0; all(); } });
      bs.addEventListener('change', () => { bi = +bs.value; ci = 0; chapters(); show(); });
      cs.addEventListener('change', () => { ci = +cs.value; show(); });
      $('nx').addEventListener('click', () => { if (ci < B[bi].c.length - 1) ci++; else if (bi < B.length - 1) { bi++; ci = 0; } all(); });
      $('pv').addEventListener('click', () => { if (ci > 0) ci--; else if (bi > 0) { bi--; ci = B[bi].c.length - 1; } all(); });
      wireBack();
    };
    if (window.BIBLE_KJV) go(); else { const s = document.createElement('script'); s.src = 'js/bible-kjv.js'; s.onload = go; document.head.appendChild(s); }
  }
  { const b = only && books.find(x => x.id === only); if (b) reader(b); else shelf(); }
})();
