const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = [...filters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('.starter')];
  for (const button of buttons)
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      for (const control of buttons)
        control.setAttribute('aria-pressed', String(control === button));
      let visible = 0;
      for (const card of cards) {
        card.hidden = category !== 'all' && card.dataset.category !== category;
        if (!card.hidden) visible++;
      }
      document.getElementById('result-count').textContent =
        `${visible} starters to explore`;
    });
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
