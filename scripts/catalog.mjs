export function validateCatalog(catalog) {
  if (!Array.isArray(catalog) || catalog.length < 24)
    throw new Error('Expected at least twenty-four published starters.');
  const ids = new Set();
  for (const item of catalog) {
    if (
      !/^[a-z]+(?:-[a-z]+)*$/.test(item.id) ||
      ids.has(item.id) ||
      ![
        'blog',
        'learning',
        'product',
        'personal',
        'business',
        'reference',
        'events',
        'tools',
        'media',
        'data',
      ].includes(item.category) ||
      !['Astro', 'Next.js'].includes(item.stack) ||
      !Array.isArray(item.patterns) ||
      item.patterns.length !== 3
    )
      throw new Error('Invalid or duplicate starter.');
    for (const field of ['name', 'subtitle', 'description', 'color', 'design'])
      if (typeof item[field] !== 'string' || !item[field])
        throw new Error(`Missing ${field}.`);
    ids.add(item.id);
  }
  return catalog;
}
