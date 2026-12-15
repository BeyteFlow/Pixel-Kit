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
  { value: 'featured', label: 'Featured' },
  { value: 'az', label: 'A–Z' },
];

/* The rail stacks down the side on wide screens and wraps into chips above the
   grid below 900px. ui-sdk follows `orientation` for its arrow keys. */
function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = matchMedia('(min-width: 900px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return wide;
}

export default function Browse({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const wide = useWide();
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
    const list = COMPONENTS.filter(
      (c) => (cat === 'all' || c.category === cat) && (!q || c.name.toLowerCase().includes(q)),
    );
    return sort === 'az' ? list.sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [cat, deferred, sort]);

  const catLabel = CATS.find((c) => c.slug === cat)?.label ?? 'All';

  return (
    <main className="browse">
      <div className="container">
        <header className="browse-head">
          <div>
            <p className="eyebrow">Free library</p>
            <h1>Components</h1>
            <p className="section-sub">
              {TOTAL} animated components, backgrounds and micro interactions. All free — open a plate to
              play with it and copy the source.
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
          <InputGroup className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="M16 16l4 4" />
            </svg>
            <Input
              type="search"
              aria-label="Search components"
              placeholder="Search components…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onValueChange={setQuery}
            />
            <InputClear aria-label="Clear search">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </InputClear>
          </InputGroup>

          <SegmentedControl
            aria-label="Sort"
            className="sort"
            value={sort}
            onValueChange={(next) => setSort(next ?? 'featured')}
          >
            <SegmentedControlIndicator />
            {SORTS.map((s) => (
              <SegmentedControlItem key={s.value} value={s.value}>
                {s.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <div className="browse-body">
          <aside className="browse-rail">
            <p className="rail-title">Categories</p>
            <SegmentedControl
              aria-label="Filter by category"
              orientation={wide ? 'vertical' : 'horizontal'}
              value={cat}
              onValueChange={(next) => setCat(next ?? 'all')}
            >
              <SegmentedControlIndicator />
              {CATS.map(({ slug, label }) => (
                <SegmentedControlItem key={slug} value={slug}>
                  {label}
                  <span className="rail-count">{counts[slug]}</span>
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <p className="rail-foot">
              Free &amp; MIT. Built on <a href="https://www.reactbits.dev/" target="_blank" rel="noreferrer">React Bits ↗</a>
            </p>
          </aside>

          <section className="browse-results" aria-label="Components">
            <div className="browse-meta">
              <span className="browse-count" aria-live="polite">
                {visible.length} / {TOTAL}
              </span>
              <span>
                {cat === 'all' ? 'All categories' : catLabel}
                {deferred.trim() ? ` · “${deferred.trim()}”` : ''}
              </span>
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
                    <span className="c-idx">{String(i + 1).padStart(3, '0')}</span>
                    <b>{c.name}</b>
                    <span className="c-cat">{c.categoryLabel}</span>
                    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 12L12 4M6 4h6v6" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>

            {visible.length === 0 && (
              <div className="browse-empty">
                <p>Nothing matches “{deferred.trim()}” in {cat === 'all' ? 'the library' : catLabel}.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCat('all');
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
