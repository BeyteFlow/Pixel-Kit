'use client';

import { useEffect, useRef, useState } from 'react';
import RbLive from './RbLive';

// Design canvas each thumbnail is laid out on, then scaled down to the tile width.
const W = 420;
const H = 315;

// ponytail: 221 live components can't all run at once — mount only tiles near the
// viewport, and drop them again once they scroll far away to free canvases/rAFs.
export default function RbThumb({ slug, art }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [w, setW] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
      rootMargin: '400px 0px',
    });
    io.observe(el);
    // Render at 600×450 and shrink, so a full-page demo reads correctly in a tile.
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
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
