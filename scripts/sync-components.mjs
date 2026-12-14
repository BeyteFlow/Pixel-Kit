// Pulls the real React Bits sources from the shadcn registry the npx CLI uses.
// `npx shadcn@latest add @react-bits/<Name>-JS-CSS` fetches exactly these files.
import { mkdir, writeFile, rm, readFile } from 'node:fs/promises';
import path from 'node:path';

const REG = 'https://reactbits.dev/r';
const OUT = path.resolve('components/rb');
const MANIFEST = path.resolve('app/lib/rb-manifest.json');

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const catalog = await import('../app/lib/catalog.js');
const byNorm = new Map();
for (const c of catalog.COMPONENTS) {
  byNorm.set(norm(c.name), c);
  byNorm.set(norm(c.slug), c);
}

const registry = await (await fetch(`${REG}/registry.json`)).json();
const items = registry.items.filter((i) => i.name.endsWith('-JS-CSS'));
console.log(`registry: ${items.length} JS-CSS items`);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const manifest = [];
const missing = [];

for (let i = 0; i < items.length; i += 8) {
  const batch = items.slice(i, i + 8);
  await Promise.all(batch.map(async (item) => {
    const comp = byNorm.get(norm(item.title));
    if (!comp) { missing.push(item.title); return; }
    const res = await fetch(`${REG}/${item.name}.json`);
    if (!res.ok) { missing.push(`${item.title} (${res.status})`); return; }
    const data = await res.json();
    const dirName = item.title;
    const dir = path.join(OUT, dirName);
    await mkdir(dir, { recursive: true });

    const files = [];
    let entry = null;
    for (const f of data.files || []) {
      if (!f.content) continue;
      const base = f.target ? path.basename(f.target) : path.basename(f.path);
      await writeFile(path.join(dir, base), f.content, 'utf8');
      files.push(base);
      if (/\.(jsx|tsx|js|ts)$/.test(base) && (!entry || (f.content.length > entry.size))) {
        entry = { file: base, size: f.content.length };
      }
    }
    if (!entry) { missing.push(`${item.title} (no entry)`); return; }

    manifest.push({
      slug: comp.slug,
      category: comp.category,
      name: comp.name,
      dir: dirName,
      entry: `${dirName}/${entry.file}`,
      files,
      deps: data.dependencies || [],
    });
  }));
  process.stdout.write(`\r${Math.min(i + 8, items.length)}/${items.length}`);
}

manifest.sort((a, b) => a.slug.localeCompare(b.slug));
await writeFile(MANIFEST, JSON.stringify(manifest, null, 1) + '\n', 'utf8');
console.log(`\nwrote ${manifest.length} components, ${missing.length} unmatched`);
if (missing.length) console.log('unmatched:', missing.slice(0, 40).join(', '));

const deps = new Set();
for (const m of manifest) for (const d of m.deps) deps.add(d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@'));
console.log('deps:', [...deps].sort().join(' '));
