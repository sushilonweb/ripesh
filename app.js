/* ================================================================
   app.js — Main JavaScript (do not edit unless you know JS)
   ================================================================ */


/* ── Page navigation ────────────────────────────────────────── */
function goTo(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function restart() {
  passcodeInput = '';
  updateBoxes();
  blown = false;
  letterOpen = false;
  document.getElementById('env-flap').classList.remove('open');
  document.getElementById('letter-overlay').classList.remove('show');
  document.getElementById('env-hint').style.display = '';
  document.getElementById('blow-btn').style.display = '';
  document.getElementById('cake-wish').style.display = 'none';
  document.getElementById('cake-title').textContent = 'Make a wish ✨';
  document.querySelectorAll('.flame').forEach(f => f.classList.remove('out'));
  goTo('p-passcode');
}


/* ── Passcode logic ─────────────────────────────────────────── */
let passcodeInput = '';

document.getElementById('numpad').addEventListener('click', function (e) {
  const key = e.target.dataset.n;
  if (!key || key === '#') return;

  if (key === 'del') {
    passcodeInput = passcodeInput.slice(0, -1);
  } else if (passcodeInput.length < 4) {
    passcodeInput += key;
  }

  updateBoxes();

  if (passcodeInput.length === 4) {
    if (passcodeInput === CONFIG.PASSCODE) {
      setTimeout(() => goTo('p-ready'), 300);
    } else {
      const boxes = document.getElementById('code-display');
      boxes.classList.add('wrong-shake');
      setTimeout(() => {
        boxes.classList.remove('wrong-shake');
        passcodeInput = '';
        updateBoxes();
      }, 600);
    }
  }
});

function updateBoxes() {
  for (let i = 0; i < 4; i++) {
    const box = document.getElementById('cb' + i);
    if (i < passcodeInput.length) {
      box.textContent = '★';
      box.classList.add('filled');
    } else {
      box.textContent = '';
      box.classList.remove('filled');
    }
  }
}


/* ── Gift boxes ─────────────────────────────────────────────── */
function buildGifts() {
  const row = document.getElementById('gifts-row');
  CONFIG.GIFTS.forEach((msg, i) => {
    const box = document.createElement('div');
    box.className = 'gift-box';
    box.innerHTML = `
      <div class="gift-msg">${msg}</div>
      <div class="gift-icon">🎁</div>
    `;
    box.addEventListener('click', () => box.classList.toggle('opened'));
    row.appendChild(box);
  });
}


/* ── Birthday cake / candles ────────────────────────────────── */
let blown = false;

function buildCandles() {
  const row = document.getElementById('candles-row');
  for (let i = 1; i <= 6; i++) {
    row.innerHTML += `
      <div class="candle">
        <div class="flame" id="f${i}"></div>
        <div class="candle-body"></div>
      </div>`;
  }
}

function blowCandles() {
  if (blown) return;
  blown = true;
  document.querySelectorAll('.flame').forEach((f, i) => {
    setTimeout(() => f.classList.add('out'), i * 130);
  });
  setTimeout(() => {
    document.getElementById('cake-title').textContent = `Happy Birthday, ${CONFIG.HER_NAME}! 🎂`;
    document.getElementById('blow-btn').style.display = 'none';
    document.getElementById('cake-wish').style.display = 'block';
  }, 950);
}


/* ── Love letter ────────────────────────────────────────────── */
let letterOpen = false;

function buildLetter() {
  const card = document.getElementById('letter-card');
  const { greeting, body, signature } = CONFIG.LETTER;
  const paragraphs = body.split('\n\n').map(p => `<p>${p}</p>`).join('');
  card.innerHTML = `
    <button class="letter-close" onclick="closeLetter()">✕</button>
    <div class="letter-greeting">${greeting}</div>
    <div class="letter-body">${paragraphs}</div>
    <div class="letter-sig">${signature}</div>
  `;
}

function openLetter() {
  if (letterOpen) return;
  letterOpen = true;
  document.getElementById('env-flap').classList.add('open');
  document.getElementById('env-hint').style.display = 'none';
  // small delay so flap animation plays first
  setTimeout(() => {
    document.getElementById('letter-overlay').classList.add('show');
  }, 400);
}

function closeLetter(e) {
  // if clicking overlay background (not the card itself), close
  if (e && e.target !== document.getElementById('letter-overlay')) return;
  document.getElementById('letter-overlay').classList.remove('show');
}


/* ── Starfield (letter page) ────────────────────────────────── */
function buildStars() {
  const layer = document.getElementById('stars-layer');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('div');
    s.className = 'star-dot';
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${sz}px; height:${sz}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      --d:${2 + Math.random() * 3}s;
      --del:${Math.random() * 4}s;
    `;
    layer.appendChild(s);
  }
}


/* ── Confetti (countdown page) ──────────────────────────────── */
function buildConfetti() {
  const layer = document.getElementById('confetti-layer');
  const colors = ['#f9e5b0', '#c9a8f0', '#ffb6c1', '#a8d8ea', '#ffd700', '#ff9c9c'];
  for (let i = 0; i < 35; i++) {
    const c = document.createElement('div');
    c.className = 'conf-piece';
    c.style.cssText = `
      left:${Math.random() * 100}%;
      background:${colors[i % colors.length]};
      --fd:${4 + Math.random() * 5}s;
      --fdel:${Math.random() * 6}s;
    `;
    layer.appendChild(c);
  }
}


/* ── Countdown timer ────────────────────────────────────────── */
function tick() {
  let diff = CONFIG.BIRTHDAY - new Date();
  if (diff < 0) diff = 0;

  const d = Math.floor(diff / 86400000);
  diff -= d * 86400000;
  const h = Math.floor(diff / 3600000);
  diff -= h * 3600000;
  const m = Math.floor(diff / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-d').textContent = String(d).padStart(2, '0');
  document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
}


/* ── Final poem ─────────────────────────────────────────────── */
function buildPoem() {
  document.getElementById('cd-poem').innerHTML = CONFIG.POEM;
}


/* ── Init: run everything on page load ──────────────────────── */
window.addEventListener('load', () => {
  buildGifts();
  buildCandles();
  buildLetter();
  buildStars();
  buildConfetti();
  buildPoem();
  tick();
  setInterval(tick, 1000);
});
