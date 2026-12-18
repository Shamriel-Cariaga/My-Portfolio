/* welcome screen */
document.getElementById('who').textContent = PORTFOLIO.name;
document.title = 'Welcome to ' + PORTFOLIO.name + "'s Portfolio";

// twinkling pixel stars
const box = document.getElementById('stars');
for (let i = 0; i < 70; i++) {
  const s = document.createElement('i'); if (i % 3) s.className = 's';
  s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%';
  s.style.animationDelay = (Math.random() * 2.4).toFixed(2) + 's'; box.appendChild(s);
}

let go = false;
function enter(delay) {
  if (go) return; go = true;
  document.getElementById('fade').classList.add('on');
  setTimeout(() => { location.href = 'small-room/index.html'; }, delay || 650);
}
/* 1) "Loading...." bar  -  2) Welcome screen appears at once + the welcome SOUND EFFECT */
let loaded = false, blocked = false;
function enter2() {
  if (!loaded || go) return;
  SFX.welcomeShort(); enter(800);      //any key = the welcome sound effect plays, then the room opens
}
['keydown', 'pointerdown'].forEach(ev => window.addEventListener(ev, enter2));
const bar = document.getElementById('ldBar'); let pct = 0;
/* "Loading" - "Loading." - … - "Loading...." and back again (ping-pong) */
const dotsEl = document.getElementById('dots'); let dn = 0, dd = 1;
const dotTimer = setInterval(() => { dotsEl.textContent = '.'.repeat(dn); if (dn === 4) dd = -1; else if (dn === 0) dd = 1; dn += dd; }, 220);
const ld = setInterval(() => {
  pct += 12.5; bar.style.width = Math.min(pct, 100) + '%';
  if (pct >= 100) { clearInterval(ld); clearInterval(dotTimer);
    setTimeout(() => {                                                   //the loading bar is full
      document.getElementById('loading').classList.add('gone');          //the loading screen goes away
      blocked = !SFX.running();           
      if (!blocked) SFX.welcome();        //the welcome SOUND EFFECT plays BEFORE the Welcome screen appears
      setTimeout(() => {                  //the Welcome screen appears right after the sound starts
        document.body.classList.add('ready'); setTimeout(() => loaded = true, 300);
      }, blocked ? 0 : 600);
    }, 120); }
}, 260);

// inspiration credit (edit it in js/data.js > credit)
const cred = document.getElementById('cred'); cred.textContent = PORTFOLIO.credit.name; cred.href = PORTFOLIO.credit.url;
cred.addEventListener('pointerdown', e => e.stopPropagation());   // clicking the link does not enter the room
cred.addEventListener('keydown', e => e.stopPropagation());
