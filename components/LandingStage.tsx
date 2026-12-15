'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import RbLive from './RbLive';

export interface StagePick {
  slug: string;
  name: string;
  category: string;
  href: string;
  tech: string;
  art: ReactNode;
  bleed?: boolean;
}

const CornerArrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12L12 4M6 4h6v6" />
  </svg>
);

/** Hero stage: one real registry component at a time, picked from the tabs under it. */
export default function LandingStage({ picks }: { picks: StagePick[] }) {
  const [slug, setSlug] = useState(picks[0].slug);
  const active = picks.find((p) => p.slug === slug) ?? picks[0];

  return (
    <figure className="stage-fig">
      <div className="stage-plate">
        <span className="stage-live">Live</span>
        <div className="stage-box" key={active.slug}>
          <RbLive slug={active.slug} bare bleed={active.bleed} fallback={active.art} />
        </div>
      </div>

      <figcaption className="stage-cap">
        <span className="stage-name">{active.name}</span>
        <span className="stage-meta">
          {active.category} · {active.tech}
        </span>
        <Link className="link-u stage-open" href={active.href}>
          Open <CornerArrow />
        </Link>
      </figcaption>

      <SegmentedControl
        aria-label="Preview a component"
        className="tabs stage-tabs"
        value={slug}
        onValueChange={(next) => next && setSlug(next)}
      >
        <SegmentedControlIndicator />
        {picks.map((p) => (
          <SegmentedControlItem key={p.slug} value={p.slug}>
            {p.name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </figure>
  );
}
