'use client';

import { useState } from 'react';
import { codeHtml } from '@/app/lib/highlight';
import { pascal } from '@/app/lib/catalog';

const FLAVORS = [
  { id: 'TS-TW', label: 'TS + Tailwind', ext: 'tsx', ts: true },
  { id: 'TS-CSS', label: 'TS + CSS', ext: 'tsx', ts: true },
  { id: 'JS-TW', label: 'JS + Tailwind', ext: 'jsx', ts: false },
  { id: 'JS-CSS', label: 'JS + CSS', ext: 'jsx', ts: false },
];

export default function DetailCode({ name, slug, category }: { name: string; slug: string; category: string }) {
  const [flavor, setFlavor] = useState(FLAVORS[0]);
  const [copied, setCopied] = useState('');
  const comp = pascal(name);
  const install = `npx shadcn@latest add @react-bits/${comp}-${flavor.id}`;

  const usage = `import ${comp} from './${comp}';

export default function Page() {
  return (
    <div style={{ height: '100vh' }}>
      <${comp} />
    </div>
  );
}`;

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1400);
    } catch (e) {}
  };

  return (
    <>
      <div className="panel install-panel">
        <div className="panel-head">
          <span>Install</span>
          <button className={`copy${copied === 'install' ? ' ok' : ''}`} type="button" onClick={() => copy(install, 'install')}>
            {copied === 'install' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="panel-body">
          <div className="install-row"><code>{install}</code></div>
          <p className="side-note">Copies the source into your project. No package, no wrapper.</p>
        </div>
      </div>

      <div className="code-card">
        <div className="code-top">
          {FLAVORS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`flavor${f.id === flavor.id ? ' is-active' : ''}`}
              aria-pressed={f.id === flavor.id}
              onClick={() => setFlavor(f)}
            >
              {f.label}
            </button>
          ))}
          <button className={`copy${copied === 'usage' ? ' ok' : ''}`} type="button" onClick={() => copy(usage, 'usage')}>
            {copied === 'usage' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="code" dangerouslySetInnerHTML={{ __html: codeHtml(usage) }} />
      </div>

      <p className="side-note">
        Drop it in <code>components/</code>, tune it, or open{' '}
        <a href={`https://www.reactbits.dev/${category}/${slug}`} target="_blank" rel="noopener">the upstream docs</a>{' '}
        for every prop.
      </p>
    </>
  );
}
