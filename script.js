const root = document.documentElement;
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const themeToggle = document.getElementById('themeToggle');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Theme switcher (starts in dark mode; choice is remembered in this browser)
const savedTheme = localStorage.getItem('shobitha-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
function updateThemeButton() {
  const light = root.dataset.theme === 'light';
  themeToggle.querySelector('.theme-icon').textContent = light ? '☾' : '☼';
  themeToggle.querySelector('.theme-label').textContent = light ? 'DARK' : 'LIGHT';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('shobitha-portfolio-theme', root.dataset.theme);
  updateThemeButton();
});

// Current year
const year = new Date().getFullYear();
document.getElementById('year').textContent = year;
document.getElementById('currentYear').textContent = year;

// Typing headline
const typingWord = document.getElementById('typingWord');
const words = ['digital', 'data-driven', 'creative', 'intelligent'];
let wordIndex = 0, charIndex = words[0].length, deleting = false;
function typeLoop() {
  const word = words[wordIndex];
  if (!deleting) {
    charIndex++;
    typingWord.textContent = word.slice(0, charIndex);
    if (charIndex >= word.length) { deleting = true; setTimeout(typeLoop, 1350); return; }
  } else {
    charIndex--;
    typingWord.textContent = word.slice(0, charIndex);
    if (charIndex <= 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; }
  }
  setTimeout(typeLoop, deleting ? 55 : 95);
}
setTimeout(typeLoop, 1500);

// Scroll reveal and active navigation
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(section => revealObserver.observe(section));
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
}), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Project filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  projectCards.forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
}));

// Project detail dialogs
const projectDetails = {
  campus: { type: 'WEB APPLICATION · PHP · MYSQL', title: 'Campus Connect', description: 'A college-focused social and academic communication platform concept. It brings students, staff and administrators into one space for posts, events, messaging and academic updates. The intended stack is HTML, CSS and JavaScript on the frontend with PHP and MySQL on the backend.', tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'] },
  care: { type: 'HEALTHCARE CONCEPT · PHP', title: 'Smart Discharge Care', description: 'A post-discharge care support concept designed to help patients keep track of instructions and stay informed after leaving the hospital. The project uses PHP for backend development.', tags: ['PHP', 'Web Development', 'Healthcare'] },
  toys: { type: 'DATA ANALYTICS · POWER BI', title: 'Toys Sales Dashboard', description: 'A Power BI dashboard project exploring toys sales data for 2013. The dashboard presents sales information through visual summaries to make patterns and key figures easier to understand.', tags: ['Power BI', 'Data Visualization', 'Analytics'] }
};
const dialog = document.getElementById('projectDialog');
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  const project = projectDetails[button.dataset.open];
  document.getElementById('dialogType').textContent = project.type;
  document.getElementById('dialogTitle').textContent = project.title;
  document.getElementById('dialogDescription').textContent = project.description;
  const tags = document.getElementById('dialogTags');
  tags.replaceChildren(...project.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
  dialog.showModal();
}));
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

// Subtle pointer-following cursor and 3D tilt (desktop only)
const cursorDot = document.querySelector('.cursor-dot');
const cursorGlow = document.querySelector('.cursor-glow');
const finePointer = window.matchMedia('(pointer: fine)').matches;
if (finePointer) {
  window.addEventListener('pointermove', event => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll('a, button, .tilt-card').forEach(item => {
    item.addEventListener('pointerenter', () => cursorGlow.classList.add('hovering'));
    item.addEventListener('pointerleave', () => cursorGlow.classList.remove('hovering'));
  });
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  const heroArt = document.getElementById('heroArt');
  heroArt.addEventListener('pointermove', event => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroArt.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  heroArt.addEventListener('pointerleave', () => { heroArt.style.transform = ''; });
}

// Lightweight animated particle field
const canvas = document.getElementById('particleCanvas');
const context = canvas.getContext('2d');
let particles = [], canvasWidth = 0, canvasHeight = 0, animationFrame;
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = window.innerWidth; canvasHeight = window.innerHeight;
  canvas.width = canvasWidth * ratio; canvas.height = canvasHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(65, Math.floor(canvasWidth / 20));
  particles = Array.from({ length: count }, () => ({ x: Math.random() * canvasWidth, y: Math.random() * canvasHeight, r: Math.random() * 1.5 + .4, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
}
function drawParticles() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  const light = root.dataset.theme === 'light';
  context.fillStyle = light ? 'rgba(105,82,190,.35)' : 'rgba(177,163,255,.48)';
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
    if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;
    context.beginPath(); context.arc(p.x, p.y, p.r, 0, Math.PI * 2); context.fill();
  });
  animationFrame = requestAnimationFrame(drawParticles);
}
resizeCanvas();
drawParticles();
window.addEventListener('resize', resizeCanvas, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelAnimationFrame(animationFrame);
  else drawParticles();
});
