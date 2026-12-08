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
  for (const frame of document.querySelectorAll('.embed-preview iframe')) {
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
