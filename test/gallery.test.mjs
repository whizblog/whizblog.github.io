import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateCatalog } from '../scripts/catalog.mjs';
test('the catalog covers twenty-four experiences with the original blogs and codelabs', async () => {
  const catalog = validateCatalog(
    JSON.parse(
      await readFile(new URL('../catalog.json', import.meta.url), 'utf8'),
    ),
  );
  assert.equal(catalog.filter((s) => s.category === 'blog').length, 2);
  assert.equal(catalog.filter((s) => s.category === 'learning').length, 2);
  assert.ok(catalog.length >= 24);
  assert.equal(new Set(catalog.map((s) => s.id)).size, catalog.length);
  assert.equal(new Set(catalog.map((s) => s.design)).size, catalog.length);
  assert.ok(new Set(catalog.map((s) => s.category)).size >= 10);
});
test('duplicate starter ids cannot produce ambiguous demo links', async () => {
  const catalog = JSON.parse(
    await readFile(new URL('../catalog.json', import.meta.url), 'utf8'),
  );
  catalog[1].id = catalog[0].id;
  assert.throws(() => validateCatalog(catalog), /duplicate/);
});
