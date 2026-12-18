/* HIGHLIGHTER for the Bible.
   Pick a colour, then select a phrase with the mouse/finger. Highlights are saved in this browser (localStorage).
   Eraser = click a highlight to remove it. "Clear page" removes all highlights of the page. */
const HL = (() => {
  const COLORS = { y: '#ffe58a', p: '#f7b8e6', g: '#a8ecdc', b: '#b9c8ff' };
  let mode = null, root = null, key = '';
  const K = () => 'pixelroom.hl.' + key;
  const load = () => { try { return JSON.parse(localStorage.getItem(K())) || []; } catch (e) { return []; } };
  const save = a => { try { localStorage.setItem(K(), JSON.stringify(a)); } catch (e) {} };
  const nodes = r => { const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), a = []; let n; while ((n = w.nextNode())) a.push(n); return a; };
  function render() {
    if (!root) return;
    root.querySelectorAll('mark.hl').forEach(m => m.replaceWith(...m.childNodes)); root.normalize();
    load().forEach(h => { let pos = 0;
      nodes(root).forEach(n => { const len = n.nodeValue.length, s = Math.max(h.s, pos), e = Math.min(h.e, pos + len);
        if (s < e) { const r = document.createRange(); r.setStart(n, s - pos); r.setEnd(n, e - pos); const m = document.createElement('mark'); m.className = 'hl hl-' + h.c; m.dataset.id = h.id; r.surroundContents(m); }
        pos += len; }); });
  }
  function onUp() {
    if (!mode || mode === 'erase') return; const sel = getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const r = sel.getRangeAt(0); if (!root.contains(r.commonAncestorContainer)) return;
    const pre = document.createRange(); pre.selectNodeContents(root); pre.setEnd(r.startContainer, r.startOffset);
    const s = pre.toString().length, e = s + r.toString().length; if (e <= s) return;
    const a = load(); a.push({ id: String(Date.now()) + Math.floor(Math.random() * 99), s, e, c: mode }); save(a); sel.removeAllRanges(); render();
  }
  function onClick(ev) { if (mode !== 'erase') return; const m = ev.target.closest && ev.target.closest('mark.hl'); if (!m) return; save(load().filter(h => h.id !== m.dataset.id)); render(); }
  function sync() {
    document.querySelectorAll('[data-hl]').forEach(b => b.classList.toggle('on', b.dataset.hl === mode || (b.dataset.hl === 'off' && !mode)));
    const h = document.getElementById('hlHint'); if (h) h.textContent = mode === 'erase' ? 'Click a highlight to remove it' : mode ? 'Now select a phrase to highlight it' : 'Pick a colour, then select a phrase';
    if (root) root.classList.toggle('hl-on', !!mode);
  }
  return {
    bar() { return `<div class="hl-bar"><span>Highlighter</span><div class="hl-sws">${Object.entries(COLORS).map(([k, c]) => `<button class="hl-sw" data-hl="${k}" style="background:${c}" title="Highlight colour" aria-label="Highlight colour ${k}"></button>`).join('')}</div>
      <button class="btn md" data-hl="erase">Eraser</button><button class="btn md alt" data-hl="off">Off</button><button class="btn md alt" data-hl="clear">Clear page</button><small id="hlHint"></small></div>`; },
    bind() { document.querySelectorAll('[data-hl]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.hl; if (v === 'clear') { save([]); render(); return; } mode = v === 'off' ? null : v; sync(); })); sync(); },
    attach(r, k) { if (root !== r) { r.addEventListener('mouseup', onUp); r.addEventListener('touchend', () => setTimeout(onUp, 30)); r.addEventListener('click', onClick); } root = r; key = k; render(); sync(); }
  };
})();
