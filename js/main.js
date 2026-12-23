function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const explorer = document.getElementById('feature-grid');
FEATURES.forEach(({ title, text, items }, index) => {
  const folder = el('details', '', 'folder');
  folder.open = index === 0;
  const summary = el('summary');
  summary.append(el('span', title), el('small', String(items.length)));
  const list = el('ul');
  items.forEach((item) => list.append(el('li', item)));
  folder.append(summary, el('p', text), list);
  explorer.append(folder);
});

const tabs = document.getElementById('template-tabs');
const tags = document.getElementById('template-list');

function showGroup(index) {
  [...tabs.children].forEach((tab, i) => tab.setAttribute('aria-selected', i === index));
  const names = TEMPLATES[index].items.split(/, (?![^(]*\))/);
  tags.replaceChildren(...names.map((name) => el('li', name)));
}

TEMPLATES.forEach(({ group }, index) => {
  const tab = el('button', group);
  tab.type = 'button';
  tab.setAttribute('role', 'tab');
  tab.addEventListener('click', () => showGroup(index));
  tabs.append(tab);
});
showGroup(0);
