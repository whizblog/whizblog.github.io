import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { validateCatalog } from './catalog.mjs';
const catalog = JSON.parse(
  await readFile(new URL('../catalog.json', import.meta.url), 'utf8'),
);
validateCatalog(catalog);
const previewOrigin = new URL(
  process.env.PREVIEW_ORIGIN || 'https://whizblog.github.io',
).origin;
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ],
  );
const available = new Set();
for (const item of catalog) {
  for (const suffix of ['', '-mobile', '-dark', '-dark-mobile']) {
    const name = `${item.id}${suffix}`;
    try {
      const bytes = await readFile(
        new URL(`../site/assets/screenshots/${name}.jpg`, import.meta.url),
      );
      if (bytes[0] !== 0xff || bytes[1] !== 0xd8)
        throw new Error(`Invalid JPEG: ${name}`);
      available.add(name);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
}
const preview = (id, name) =>
  available.has(id) && available.has(id + '-dark')
    ? `<img src="/assets/screenshots/${id}.jpg" width="1440" height="1000" data-preview-light="/assets/screenshots/${id}.jpg" data-preview-dark="/assets/screenshots/${id}-dark.jpg" loading="lazy" alt="${escape(name)} homepage with the included sample content" />`
    : `<span class="embed-preview" aria-hidden="true"><iframe src="${previewOrigin}/${id}/" title="${escape(name)} live preview" loading="lazy" tabindex="-1"></iframe></span>`;
const categoryLabels = {
  blog: 'Blog',
  learning: 'Learning',
  product: 'Product',
  personal: 'Personal',
  business: 'Business',
  reference: 'Reference',
  events: 'Event',
  tools: 'Tool',
  media: 'Media',
  data: 'Data',
};
const cards = catalog
  .map(
    (
      item,
    ) => `<article class="starter" data-category="${item.category}" data-search="${escape([item.name, item.stack, item.design, item.description, ...item.patterns].join(' ').toLowerCase())}" id="${item.id}">
 <a class="preview ${item.color}" href="/${item.id}/" aria-label="Open the ${escape(item.name)} live demo"><span class="window-bar" aria-hidden="true"><span class="window-dots"><i></i><i></i><i></i></span><span>${item.id}.whiz-demo</span></span>${preview(item.id, item.name)}</a>
 <div class="starter-body"><div class="starter-meta"><span>${item.stack}</span><span>${categoryLabels[item.category]}</span><span>MIT</span><span>${escape(item.design)}</span></div><div class="starter-title"><h3>${escape(item.name)}</h3>${available.has(item.id + '-mobile') ? `<a class="mobile-view" href="/assets/screenshots/${item.id}-mobile.jpg" aria-label="View the ${escape(item.name)} mobile screenshot">Mobile view</a>` : ''}</div><p class="subtitle">${escape(item.subtitle)}</p><p class="description">${escape(item.description)}</p><ul class="patterns">${item.patterns.map((p) => `<li>${escape(p)}</li>`).join('')}</ul><label class="compare-choice"><input type="checkbox" data-compare="${item.id}" data-name="${escape(item.name)}" /> Compare layout</label><div class="card-actions"><a class="button small" href="/${item.id}/">Try live demo</a><a class="source" href="https://github.com/whizblog/${item.id}">View source</a><a class="template-link" href="https://github.com/new?template_name=${item.id}&amp;template_owner=whizblog">Use template</a></div></div>
 </article>`,
  )
  .join('\n');
await rm(new URL('../dist/', import.meta.url), {
  recursive: true,
  force: true,
});
await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await cp(
  new URL('../site/', import.meta.url),
  new URL('../dist/', import.meta.url),
  { recursive: true },
);
const html = (
  await readFile(new URL('../site/index.html', import.meta.url), 'utf8')
)
  .replace('<!-- STARTER_CARDS -->', cards)
  .replaceAll('STARTER_COUNT', String(catalog.length))
  .replace(
    /<img[^>]+src="\/assets\/screenshots\/(notebook|incident-room)\.jpg"[^>]*>/g,
    (_, id) => preview(id, id),
  );
await writeFile(new URL('../dist/index.html', import.meta.url), html);
await writeFile(new URL('../dist/.nojekyll', import.meta.url), '');
console.log(
  `Built gallery with ${catalog.length} starters and ${available.size} screenshots (live embedded previews when a capture is unavailable).`,
);
