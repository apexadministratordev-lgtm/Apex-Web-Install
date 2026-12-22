function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const grid = document.getElementById('feature-grid');
FEATURES.forEach(({ title, text, items }) => {
  const card = el('article', '', 'card');
  const list = el('ul');
  items.forEach((item) => list.append(el('li', item)));
  card.append(el('h3', title), el('p', text), list);
  grid.append(card);
});

const table = document.getElementById('template-list');
TEMPLATES.forEach(({ group, items }) => {
  const row = el('div', '', 'row');
  row.append(el('dt', group), el('dd', items));
  table.append(row);
});
