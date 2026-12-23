const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const ICONS = [
  'M3 7h6l2 2h10v10H3z',
  'M9 7l-5 5 5 5M15 7l5 5-5 5',
  'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
  'M12 4v11M7 10l5 5 5-5M5 20h14',
  'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
];
const grid = document.getElementById('feature-grid');
FEATURES.forEach(({ title, text, items }, index) => {
  const card = el('article', '', 'card reveal');
  const icon = el('span', '', 'icon');
  icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[index % ICONS.length]}"/></svg>`;
  const list = el('ul');
  items.forEach((item) => list.append(el('li', item)));
  card.append(icon, el('h3', title), el('p', text), list);
  grid.append(card);
});

const chips = document.getElementById('template-tabs');
const tags = document.getElementById('template-list');

function showGroup(index) {
  [...chips.children].forEach((chip, i) => chip.setAttribute('aria-selected', i === index));
  const names = TEMPLATES[index].items.split(/, (?![^(]*\))/);
  tags.replaceChildren(...names.map((name, i) => {
    const tag = el('li', name);
    tag.style.animationDelay = `${i * 45}ms`;
    return tag;
  }));
}

TEMPLATES.forEach(({ group }, index) => {
  const chip = el('button', group);
  chip.type = 'button';
  chip.setAttribute('role', 'tab');
  chip.addEventListener('click', () => showGroup(index));
  chips.append(chip);
});
showGroup(0);

const views = [...document.querySelectorAll('[data-view]')];
const shots = [...document.querySelectorAll('.shot')];
const caption = document.getElementById('caption');
const showcase = document.querySelector('.showcase');
let current = 0;
let timer;

function showView(index) {
  current = index;
  views.forEach((view, i) => view.setAttribute('aria-selected', i === index));
  shots.forEach((shot, i) => shot.classList.toggle('on', i === index));
  caption.textContent = views[index].dataset.text;
}

views.forEach((view, index) => view.addEventListener('click', () => {
  clearInterval(timer);
  showcase.classList.remove('auto');
  showView(index);
}));

if (!still) {
  showcase.classList.add('auto');
  timer = setInterval(() => showView((current + 1) % views.length), 4500);
}

function countUp(node) {
  const end = Number(node.dataset.count);
  const start = performance.now();
  requestAnimationFrame(function step(now) {
    const progress = Math.min((now - start) / 1200, 1);
    node.textContent = Math.round(end * (1 - (1 - progress) ** 3));
    if (progress < 1) requestAnimationFrame(step);
  });
}

if (!still && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('seen');
      target.querySelectorAll('[data-count]').forEach(countUp);
      observer.unobserve(target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
}

const toast = document.getElementById('toast');
let toastTimer;
document.querySelectorAll('.js-download').forEach((link) => link.addEventListener('click', () => {
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), 6000);
}));
