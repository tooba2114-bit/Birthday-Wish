// Slide Navigation
function goToStep(stepNumber) {
  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  document.getElementById(`step-${stepNumber}`).classList.add('active');
  launchConfetti(25);

  if (stepNumber === 7) {
    initScratchCard();
  }
}

// Blow Candles
let candlesLeft = 5;
function blowCandle(el) {
  if (el.classList.contains('out')) return;
  el.classList.add('out');
  candlesLeft--;
  const status = document.getElementById('wish-status');
  if (candlesLeft > 0) {
    status.textContent = `${candlesLeft} ${candlesLeft === 1 ? 'candle' : 'candles'} left to blow out...`;
  } else {
    status.textContent = 'Make sure it comes true! Your wish is made.';
    document.getElementById('after-wish-btn').classList.remove('hidden');
    launchConfetti(40);
  }
}

// Cut Cake
function cutCake() {
  const box = document.getElementById('cut-cake-box');
  if (box.classList.contains('cut')) return;
  box.classList.add('cut');
  document.getElementById('cut-status').textContent = 'Yay! Happy Birthday, Apa!';
  document.getElementById('after-cut-btn').classList.remove('hidden');
  launchConfetti(45);
}

// Balloons
function popBalloon(btn, msg) {
  btn.classList.add('popped');
  document.getElementById('balloon-msg').textContent = msg;
  launchConfetti(18);
}

// Auto-generate 24 Photos Grid (.jpeg)
const photoGrid = document.getElementById('photo-grid');
for (let i = 1; i <= 24; i++) {
  const item = document.createElement('div');
  item.className = 'photo-item';
  const imgSrc = `images/photo${i}.jpeg`;
  item.innerHTML = `<img src="${imgSrc}" alt="Memory ${i}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x200/2b1742/f9a8d4?text=Photo+${i}'">`;
  item.onclick = () => openLightbox(imgSrc);
  photoGrid.appendChild(item);
}

// Lightbox
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// Scratch Card
function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  const ctx = canvas.getContext('2d');
  ctx.globalCompositeOperation = 'source-over';
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#f59e0b');
  grad.addColorStop(1, '#fbbf24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#78350f';
  ctx.font = 'bold 18px Segoe UI';
  ctx.textAlign = 'center';
  ctx.fillText('Scratch Here ✨', canvas.width / 2, canvas.height / 2 + 6);

  let isDrawing = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const scratch = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  canvas.onmousedown = () => (isDrawing = true);
  window.onmouseup = () => (isDrawing = false);
  canvas.onmousemove = scratch;

  canvas.ontouchstart = () => (isDrawing = true);
  window.ontouchend = () => (isDrawing = false);
  canvas.ontouchmove = scratch;
}

// Confetti
function launchConfetti(count = 30) {
  const container = document.getElementById('confetti-container');
  const colors = ['#f9a8d4', '#c084fc', '#fbbf24', '#ffffff', '#f472b6'];
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = Math.random() * 2 + 2 + 's';
    container.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}