const slides = Array.from(document.querySelectorAll('.slide'));
const dotsWrap = document.getElementById('dots');
const counter = document.getElementById('counter');
const progressBar = document.getElementById('progressBar');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let current = 0;

function buildDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'dot-nav';
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.addEventListener('click', () => goTo(index));
    dotsWrap.appendChild(dot);
  });
}

function updateUI() {
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === current);
  });

  Array.from(dotsWrap.children).forEach((dot, index) => {
    dot.classList.toggle('active', index === current);
  });

  const total = String(slides.length).padStart(2, '0');
  const now = String(current + 1).padStart(2, '0');
  counter.textContent = `${now} / ${total}`;
  progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
}

function goTo(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  current = index;
  updateUI();
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    goTo(current + 1);
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goTo(current - 1);
  }
});

buildDots();
updateUI();
