import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { COMPONENTS, CATEGORIES, getComponent } from './app/lib/catalog.js';

assert.equal(CATEGORIES.length, 5, 'five categories');
assert.equal(COMPONENTS.length, 221, '221 components');

const slugs = new Set();
for (const c of COMPONENTS) {
  assert.match(c.slug, /^[a-z0-9-]+$/, `slug "${c.slug}" is url safe`);
  const key = `${c.category}/${c.slug}`;
  assert.ok(!slugs.has(key), `duplicate ${key}`);
  slugs.add(key);
  assert.ok(getComponent(c.category, c.slug), `lookup ${key}`);
}

// real @react-bits registry sources, one row per live component page
const manifest = JSON.parse(await readFile(new URL('./app/lib/rb-manifest.json', import.meta.url), 'utf8'));
assert.ok(manifest.length >= 220, `rb manifest has ${manifest.length} components`);
for (const row of manifest) {
  assert.ok(getComponent(row.category, row.slug), `manifest row ${row.slug} exists in the catalogue`);
  assert.match(row.entry, /\.(jsx|tsx)$/, `${row.slug} entry is a component file`);
}

const live = COMPONENTS.filter((c) => manifest.some((m) => m.slug === c.slug)).length;
console.log(`ok — ${COMPONENTS.length} components, ${CATEGORIES.length} categories, ${live} real registry sources`);
