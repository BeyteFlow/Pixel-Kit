'use client';

import Link from 'next/link';
import { useDeferredValue, useMemo, useState, type CSSProperties } from 'react';
import { COMPONENTS, CATEGORIES, type CategorySlug } from '@/app/lib/catalog';
import RbThumb from './RbThumb';
import ART from './art';

export default function Browse({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory);
  const [query, setQuery] = useState('');
  // the grid re-renders 221 cards; keep the input itself responsive while it does
  const deferred = useDeferredValue(query);

  const counts = useMemo<Record<string, number>>(() => {
    const out: Record<string, number> = { all: COMPONENTS.length };
    CATEGORIES.forEach(({ slug }) => {
      out[slug] = COMPONENTS.filter((c) => c.category === slug).length;
    });
    return out;
  }, []);

  const visible = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return COMPONENTS.filter(
      (c) => (cat === 'all' || c.category === cat) && (!q || c.name.toLowerCase().includes(q)),
    );
  }, [cat, deferred]);

  return (
    <main className="browse">
      <div className="container">
        <p className="eyebrow">Library</p>
        <h1>Browse components</h1>
        <p className="section-sub">Every free component and background, in five categories.<br />Tune them yourself, or hand them to your agent.</p>

        <div className="browse-bar">
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></svg>
            <input
              type="search"
              placeholder="Search components…"
              autoComplete="off"
              spellCheck="false"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search components"
            />
          </label>
          <div className="cat-tabs" role="group" aria-label="Filter by category">
            {[{ slug: 'all', label: 'All' }, ...CATEGORIES].map(({ slug, label }) => (
              <button
                key={slug}
                type="button"
                className={`cat-tab${cat === slug ? ' is-active' : ''}`}
                aria-pressed={cat === slug}
                onClick={() => setCat(slug)}
              >
                {label} <span>{counts[slug]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="browse-meta">
          <span>{visible.length} component{visible.length === 1 ? '' : 's'}</span>
          <Link href="/">← Back to home</Link>
        </div>

        <div className="c-grid">
          {visible.map((c, i) => (
            <Link
              className="c-card"
              href={`/${c.category}/${c.slug}`}
              key={`${c.category}/${c.slug}`}
              style={{ '--h': (i * 37) % 360 } as CSSProperties}
            >
              <RbThumb slug={c.slug} art={ART[c.category as CategorySlug]} />
              <span className="c-foot">
                <b>{c.name}</b>
                <span className="c-cat">{c.categoryLabel}</span>
                <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12L12 4M6 4h6v6" /></svg>
              </span>
            </Link>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="browse-empty">No components match that search. Try a different name.</p>
        )}
      </div>
    </main>
  );
}
