/* pages on desktop(computer) */
const HOME = 'small-room/index.html';   // the room to go back to
function closePanel() {
  if (window.parent !== window) { window.parent.postMessage({ type: 'close-panel' }, '*'); return; }   // inside the room pop-up
  if (window.opener && !window.opener.closed) {                                                      // opened in a new tab - close it, back to the room tab
    try { window.opener.focus(); } catch (e) {}
    window.close(); setTimeout(() => { location.href = HOME; }, 400);
  } else location.href = HOME;                                                                // opened on its own - go to the room
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.body.classList.contains('os')) closePanel(); });
document.addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('closeBtn'); if (b) b.addEventListener('click', closePanel);
  if (!document.body.classList.contains('os')) document.title = document.title + ' — ' + PORTFOLIO.name;
});
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const $ = id => document.getElementById(id);
const url = p => encodeURI(p);        // safe paths (folders with spaces)
