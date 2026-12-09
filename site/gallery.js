const controls = document.querySelector('[data-gallery-controls]');
if (controls) {
  controls.hidden = false;
  const search = document.getElementById('starter-search');
  const category = document.getElementById('starter-category');
  const cards = [...document.querySelectorAll('.starter')];
  function filter() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      card.hidden = !(
        card.dataset.search.includes(query) &&
        (category.value === 'all' || card.dataset.category === category.value)
      );
      if (!card.hidden) count++;
    }
    document.getElementById('result-count').textContent =
      count + ' ' + (count === 1 ? 'starter' : 'starters') + ' to explore';
    document.getElementById('empty-search').hidden = count > 0;
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
}

const previewResize = new ResizeObserver((entries) => {
  for (const entry of entries)
    entry.target.style.setProperty(
      '--embed-scale',
      String(entry.contentRect.width / 1440),
    );
});
for (const preview of document.querySelectorAll('.embed-preview'))
  previewResize.observe(preview);

function syncPreviews() {
  const theme = document.documentElement.dataset.theme;
  for (const frame of document.querySelectorAll(
    '.embed-preview iframe,[data-compare-frame]',
  )) {
    const url = new URL(frame.src);
    if (url.searchParams.get('theme') !== theme) {
      url.searchParams.set('theme', theme);
      frame.src = url.href;
    }
  }
}
window.addEventListener('whiz:themechange', syncPreviews);
syncPreviews();

window.addEventListener('whiz:themechange', syncPreviewImages);
function syncPreviewImages() {
  const key =
    document.documentElement.dataset.theme === 'dark'
      ? 'previewDark'
      : 'previewLight';
  for (const image of document.querySelectorAll('img[data-preview-light]'))
    image.src = image.dataset[key];
}
syncPreviewImages();

const comparisons = [...document.querySelectorAll('[data-compare]')],
  bar = document.getElementById('compare-bar'),
  dialog = document.getElementById('compare-dialog');
function compareSelection() {
  const selected = comparisons.filter((c) => c.checked);
  bar.hidden = !selected.length;
  document.getElementById('compare-count').textContent =
    selected.length + ' of 2 selected';
  document.getElementById('open-comparison').disabled = selected.length !== 2;
  for (const c of comparisons) c.disabled = selected.length === 2 && !c.checked;
}
for (const c of comparisons) c.addEventListener('change', compareSelection);
document.getElementById('clear-comparison').addEventListener('click', () => {
  comparisons.forEach((c) => (c.checked = false));
  compareSelection();
});
document.getElementById('open-comparison').addEventListener('click', () => {
  const panes = document.getElementById('compare-panes');
  panes.replaceChildren();
  for (const c of comparisons.filter((c) => c.checked)) {
    const pane = document.createElement('section'),
      heading = document.createElement('h3'),
      frame = document.createElement('iframe');
    heading.textContent = c.dataset.name;
    frame.title = c.dataset.name + ' interactive demo';
    frame.dataset.compareFrame = '';
    frame.src =
      '/' +
      c.dataset.compare +
      '/?theme=' +
      document.documentElement.dataset.theme;
    pane.append(heading, frame);
    panes.append(pane);
  }
  dialog.showModal();
});
document.getElementById('close-comparison').addEventListener('click', () => {
  dialog.close();
  document.getElementById('compare-panes').replaceChildren();
});
