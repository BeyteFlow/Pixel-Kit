// Extracts the demo DEFAULT_PROPS from the react-bits GitHub repo so every
// component renders with the same settings as the live demos.
import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';

const manifest = JSON.parse(await readFile('app/lib/rb-manifest.json', 'utf8'));
const tree = await (
  await fetch('https://api.github.com/repos/DavidHDev/react-bits/git/trees/main?recursive=1', {
    headers: { 'user-agent': 'local-dev' },
  })
).json();

const demos = new Map();
const presetFiles = new Map();
for (const t of tree.tree) {
  const m = t.path.match(/^src\/demo\/[^/]+\/([^/]+)Demo\.jsx$/);
  if (m) demos.set(m[1], t.path);
  const p = t.path.match(/^src\/demo\/.*\/presets\/([^/]+)\.(js|jsx|ts|tsx)$/);
  if (p) presetFiles.set(p[1], t.path);
}

const matchBrace = (src, open) => {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (!depth) return i;
    } else if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      for (i++; i < src.length && src[i] !== quote; i++) if (src[i] === '\\') i++;
    }
  }
  return src.length - 1;
};

const jsonSafe = (v) => v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean';
const clean = (v) => {
  if (jsonSafe(v)) return v;
  if (Array.isArray(v)) {
    const kept = v.map(clean).filter((x) => x !== undefined);
    return kept.length ? kept : undefined;
  }
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, val] of Object.entries(v)) {
      const c = clean(val);
      if (c !== undefined) out[k] = c;
    }
    return out;
  }
  return undefined;
};

const result = {};
const missing = [];

const extract = (src) => {
  const declRe = /const\s+([A-Za-z0-9_]+)\s*=\s*\{/g;
  const ctx = vm.createContext({});
  let m;
  while ((m = declRe.exec(src))) {
    const open = m.index + m[0].length - 1;
    const close = matchBrace(src, open);
    const literal = src.slice(open, close + 1);
    try {
      vm.runInContext(`${m[1]} = ${literal}`, ctx, { timeout: 200 });
    } catch {
      /* references an import; skip */
    }
  }
  return clean(ctx.DEFAULT_PROPS);
};

for (const item of manifest) {
  let props = null;
  const path = demos.get(item.dir);
  if (path) {
    const src = await (await fetch(`https://raw.githubusercontent.com/DavidHDev/react-bits/main/${path}`)).text();
    props = extract(src);
  }
  if (!props && presetFiles.has(item.dir)) {
    const src = await (await fetch(`https://raw.githubusercontent.com/DavidHDev/react-bits/main/${presetFiles.get(item.dir)}`)).text();
    props = extract(src);
  }
  if (props && Object.keys(props).length) result[item.slug] = props;
  else missing.push(`${item.dir} (no DEFAULT_PROPS)`);
}

await writeFile('components/rb-props.json', JSON.stringify(result, null, 1) + '\n', 'utf8');
console.log(`props for ${Object.keys(result).length}/${manifest.length} components`);
if (missing.length) console.log('missing:', missing.slice(0, 25).join(', '));
