'use client';

import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import RbLive from './RbLive';

// Design canvas each thumbnail is laid out on, then scaled down to the tile width
// (must match .rb-thumb in globals.css).
const W = 560;

/* One observer and one resize listener for the whole grid. Per-card observers
   cost more than the previews they gate once a page holds 200+ cards. */
const visible = new Map<Element, (on: boolean) => void>();
let io: IntersectionObserver | null = null;

function watchVisible(el: Element, fn: (on: boolean) => void) {
  io ??= new IntersectionObserver(
    (entries) => entries.forEach((e) => visible.get(e.target)?.(e.isIntersecting)),
    { rootMargin: '400px 0px' },
  );
  visible.set(el, fn);
  io.observe(el);
  return () => {
    visible.delete(el);
    io?.unobserve(el);
  };
}

const widths = new Set<() => void>();
let debounce: ReturnType<typeof setTimeout> | undefined;

function watchWidth(fn: () => void) {
  if (widths.size === 0) {
    window.addEventListener('resize', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => widths.forEach((f) => f()), 150);
    });
  }
  widths.add(fn);
  return () => widths.delete(fn);
}

// ponytail: a preview runs only while its card is near the viewport. Mount, not
// cache: 221 live components resident at once is what this is avoiding.
function RbThumb({ slug, art }: { slug: string; art: ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [on, setOn] = useState(false);
  const [w, setW] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setW(el.getBoundingClientRect().width);
    measure();
    const unwatchVisible = watchVisible(el, setOn);
    const unwatchWidth = watchWidth(measure);
    return () => {
      unwatchVisible();
      unwatchWidth();
    };
  }, []);

  return (
    <span className="c-tile" ref={ref}>
      {on && w > 0 ? (
        <span className="rb-thumb" style={{ transform: `scale(${w / W})` }}>
          <RbLive slug={slug} bare fallback={art} />
        </span>
      ) : (
        art
      )}
    </span>
  );
}

export default memo(RbThumb);
