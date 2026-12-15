'use client';

import Link from 'next/link';
import { useDeferredValue, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import { COMPONENTS, CATEGORIES, TOTAL, type CategorySlug } from '@/app/lib/catalog';
import RbThumb from './RbThumb';
import ART from './art';

const CATS = [{ slug: 'all', label: 'All' }, ...CATEGORIES];
const SORTS = [
  { value: 'default', label: 'Curated' },
  { value: 'az', label: 'A–Z' },
];

export default function Browse({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  // the grid re-renders 221 cards; keep the input itself responsive while it does
  const deferred = useDeferredValue(query);

  // "/" jumps to search, unless it is being typed somewhere
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      const field = document.getElementById('component-search');
      if (!field) return;
      e.preventDefault();
      field.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const counts = useMemo<Record<string, number>>(() => {
    const out: Record<string, number> = { all: COMPONENTS.length };
    CATEGORIES.forEach(({ slug }) => {
      out[slug] = COMPONENTS.filter((c) => c.category === slug).length;
    });
    return out;
  }, []);

  const visible = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    const list = COMPONENTS.filter(
      (c) => (cat === 'all' || c.category === cat) && (!q || c.name.toLowerCase().includes(q)),
    );
    return sort === 'az' ? list.sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [cat, deferred, sort]);

  const catLabel = CATS.find((c) => c.slug === cat)?.label ?? 'All';
  const catBlurb = CATEGORIES.find((c) => c.slug === cat)?.blurb;
  const q = deferred.trim();
  const filtered = cat !== 'all' || !!q;
  const reset = () => {
    setQuery('');
    setCat('all');
  };

  return (
    <main className="browse">
      <div className="container">
        <header className="browse-head">
          <div className="browse-head-main">
            <p className="eyebrow">Free library</p>
            <h1>{cat === 'all' ? 'Components' : catLabel}</h1>
            <p className="section-sub">
              {catBlurb ??
                'Copy-paste React components, backgrounds and micro interactions. Every plate below runs live — open one to tune it, then take the source.'}
            </p>
          </div>
          <dl className="browse-facts">
            <div>
              <dt>Components</dt>
              <dd>{TOTAL}</dd>
            </div>
            <div>
              <dt>Categories</dt>
              <dd>{CATEGORIES.length}</dd>
            </div>
            <div>
              <dt>License</dt>
              <dd>MIT</dd>
            </div>
          </dl>
        </header>

        <div className="browse-toolbar">
          <SegmentedControl
            aria-label="Sort"
            className="tabs"
            value={sort}
            onValueChange={(next) => setSort(next ?? 'default')}
          >
            <SegmentedControlIndicator />
            {SORTS.map((s) => (
              <SegmentedControlItem key={s.value} value={s.value}>
                {s.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>

          <span className="browse-count" aria-live="polite">
            {filtered ? `${visible.length} of ${TOTAL}` : `${TOTAL} components`}
          </span>
          <span className="browse-active">
            {cat === 'all' ? 'All categories' : catLabel}
            {q ? ` · “${q}”` : ''}
            {filtered && (
              <button type="button" onClick={reset} aria-label="Clear search and filters">
                Clear
              </button>
            )}
          </span>

          <InputGroup className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="M16 16l4 4" />
            </svg>
            <Input
              id="component-search"
              type="search"
              aria-label="Search components"
              placeholder="Search components…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onValueChange={setQuery}
            />
            <kbd className="kbd" aria-hidden="true">
              /
            </kbd>
            <InputClear aria-label="Clear search">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </InputClear>
          </InputGroup>
        </div>

        <div className="browse-chips">
          <SegmentedControl
            aria-label="Filter by category"
            value={cat}
            onValueChange={(next) => setCat(next ?? 'all')}
          >
            {CATS.map(({ slug, label }) => (
              <SegmentedControlItem
                key={slug}
                value={slug}
                aria-label={`${label}, ${counts[slug]} components`}
              >
                {label}
                <span className="chip-count" aria-hidden="true">
                  {counts[slug]}
                </span>
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <div className="c-grid">
          {visible.map((c, i) => (
            <article
              className="c-card"
              key={`${c.category}/${c.slug}`}
              style={{ '--h': (i * 37) % 360 } as CSSProperties}
            >
              <RbThumb slug={c.slug} art={ART[c.category as CategorySlug]} />
              <Link
                className="c-hit"
                href={`/${c.category}/${c.slug}`}
                aria-label={`${c.name} — ${c.categoryLabel}`}
              />
              <div className="c-foot" aria-hidden="true">
                <b>{c.name}</b>
                <span className="c-cat">{c.categoryLabel}</span>
                <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12L12 4M6 4h6v6" />
                </svg>
              </div>
            </article>
          ))}
        </div>

        <footer className="browse-foot">
          <span>{TOTAL} components · free &amp; MIT</span>
          <a href="https://github.com/BeyteFlow/Pixel-Kit" target="_blank" rel="noreferrer">
            Source on GitHub ↗
          </a>
        </footer>

        {visible.length === 0 && (
          <div className="browse-empty">
            <p className="empty-title">
              Nothing matches {q ? `“${q}”` : 'that filter'}
              {cat === 'all' ? ' in the library' : ` in ${catLabel}`}.
            </p>
            <p className="empty-sub">
              Try a shorter word, or go back to the whole library.
            </p>
            <button type="button" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
