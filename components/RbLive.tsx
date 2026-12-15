'use client';

import { Component, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { RB, RB_GPU } from './rb-map';
import PROPS_JSON from './rb-props.json';

type Props = Record<string, unknown>;

const PROPS = PROPS_JSON as Record<string, Props>;

// demo-only keys from the live site's control panel, not component props
const DROP = new Set(['preset', 'showCallback']);

// The live demo resolves its own control state into props (a "formats" preset id
// becomes an options array). Copy the resolved values here instead of passing
// the control values straight through.
const FIX: Record<string, Props> = {
  'rotating-text': { texts: ['Pixel Kit', 'Animate anything', 'Copy one file'] },
  'logo-loop': { logos: ['React', 'Next', 'Motion', 'GSAP'].map((t) => ({ node: t })) },
  'prompt-bar': { models: undefined, efforts: undefined, dictation: undefined },
  'glide-select': { options: undefined },
  'jelly-radio': { items: undefined },
  'warm-tooltip': {
    content: 'Pixel Kit',
    children: (
      <span className="rb-trigger" style={{ padding: '10px 18px', border: '1px solid var(--line-2)', borderRadius: 10 }}>
        Hover me
      </span>
    ),
  },
  'rubber-segment': { items: ['Day', 'Week', 'Month'] },
  // page-level demo wrappers, reproduced for the contained stage
  'splash-cursor': { contained: true },
  'image-trail': {
    items: [287, 1001, 1025, 1026, 1027, 1028, 1029, 1030].map(
      (id) => `https://picsum.photos/id/${id}/300/300`
    ),
  },
  'model-viewer': { url: '/assets/3d/sneaker.glb' },
  // demo logo asset doesn't ship in this repo
  'staggered-menu': { logoUrl: '/mark.svg' },
};

class Boundary extends Component<{ fallback: ReactNode; children?: ReactNode }, { dead: boolean }> {
  constructor(props: { fallback: ReactNode; children?: ReactNode }) {
    super(props);
    this.state = { dead: false };
  }

  static getDerivedStateFromError() {
    return { dead: true };
  }

  render() {
    return this.state.dead ? this.props.fallback : this.props.children;
  }
}

interface RbLiveProps {
  slug: string;
  fallback?: ReactNode;
  bleed?: boolean;
  bare?: boolean;
}

/** Renders the real registry component for a slug, client-only, with the preview as fallback. */
export default function RbLive({ slug, fallback = null, bleed = false, bare = false }: RbLiveProps) {
  const [Comp, setComp] = useState<ComponentType<Props> | null>(null);
  const [failed, setFailed] = useState(false);
  const [height, setHeight] = useState(0);
  const [gpu, setGpu] = useState(false);
  const wrap = useRef<HTMLDivElement | null>(null);

  // demo defaults, minus keys that only made sense on the live site's own page
  const base = useMemo<Props>(
    () => ({
      ...Object.fromEntries(
        Object.entries(PROPS[slug] || {}).filter(
          ([k, v]) =>
            !DROP.has(k) &&
            // demo-only asset paths (images/logos) that don't exist in this repo
            !(typeof v === 'string' && /^\/?(src\/)?assets\//.test(v))
        )
      ),
      ...FIX[slug],
    }),
    [slug]
  );
  const [props, setProps] = useState(base);
  const [rev, setRev] = useState(0);
  useEffect(() => setProps(base), [base]);

  useEffect(() => {
    setGpu(!!(navigator as Navigator & { gpu?: unknown }).gpu);
  }, []);

  // Some stacks draw past their own box (cards fan out); grow the stage to fit
  // instead of clipping them. Monotonic: resizing the box can rescale content,
  // so never shrink back mid-measure.
  useEffect(() => {
    if (!Comp || !wrap.current) return;
    const floor = Math.round(wrap.current.getBoundingClientRect().height);
    const ro = new ResizeObserver(() => {
      if (!wrap.current) return;
      const need = Math.ceil(wrap.current.scrollHeight);
      if (need > 0) setHeight((h) => Math.max(h, floor, Math.min(need, 1200)));
    });
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [Comp]);

  useEffect(() => {
    const load = RB[slug];
    if (!load) {
      setFailed(true);
      return;
    }
    let alive = true;
    load()
      .then((mod) => {
        if (!alive) return;
        const found = (mod.default || Object.values(mod).find((v) => typeof v === 'function')) as
          | ComponentType<Props>
          | undefined;
        if (found) setComp(() => found);
        else setFailed(true);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (failed) return fallback;
  if (!Comp) return fallback;
  if (RB_GPU.has(slug) && !gpu) return fallback;

  const children = (props.children as ReactNode) ?? (props.text === undefined ? 'Pixel Kit' : undefined);

  // Only primitive demo props (and hex colour lists) are editable; objects need real controls.
  const isHexList = (v: unknown): v is string[] =>
    Array.isArray(v) && v.length > 0 && v.every((c) => typeof c === 'string' && /^#[0-9a-f]{3,8}$/i.test(c));
  const controls = Object.entries(props).filter(
    ([k, v]) =>
      k !== 'children' &&
      !(FIX[slug] && k in FIX[slug]) &&
      (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' || isHexList(v))
  ) as [string, string | number | boolean | string[]][];
  const label = (k: string) => k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

  return (
    <div className="rb-host">
      <div className={bleed ? 'rb-live rb-live-bleed' : 'rb-live'} ref={wrap} style={!bare && height ? { height } : undefined}>
        <Boundary fallback={fallback}>
          <Comp key={rev} {...props}>{children}</Comp>
        </Boundary>
      </div>

      {!bare && controls.length > 0 && (
        <div className="rb-controls">
          <div className="rb-controls-head">
            <span>Controls</span>
            <button type="button" onClick={() => { setProps(base); setRev((r) => r + 1); }}>Reset</button>
          </div>
          <div className="rb-controls-grid">
            {controls.map(([key, value]) => (
              <label className="rb-control" key={key}>
                <span className="rb-control-name">{label(key)}</span>
                {Array.isArray(value) ? (
                  <span className="rb-control-colors">
                    {value.map((c, i) => (
                      <input
                        key={i}
                        type="color"
                        value={c.slice(0, 7)}
                        onChange={(e) =>
                          setProps((p) => ({
                            ...p,
                            [key]: (p[key] as string[]).map((x, j) => (j === i ? e.target.value : x)),
                          }))
                        }
                      />
                    ))}
                  </span>
                ) : typeof value === 'boolean' ? (
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setProps((p) => ({ ...p, [key]: e.target.checked }))}
                  />
                ) : typeof value === 'number' ? (
                  <span className="rb-control-range">
                    <input
                      type="range"
                      min={value < 0 ? Math.floor(value * 2) : 0}
                      max={value === 0 ? 1 : Math.abs(value) * 2}
                      step={Number.isInteger(value) ? 1 : value < 2 ? 0.05 : 0.1}
                      value={value}
                      onChange={(e) => setProps((p) => ({ ...p, [key]: Number(e.target.value) }))}
                    />
                    <output>{value}</output>
                  </span>
                ) : (
                  <span className="rb-control-text">
                    {/^#[0-9a-f]{3,8}$/i.test(value) && (
                      <input
                        type="color"
                        value={value.slice(0, 7)}
                        onChange={(e) => setProps((p) => ({ ...p, [key]: e.target.value }))}
                      />
                    )}
                    <input
                      type="text"
                      value={value}
                      spellCheck={false}
                      onChange={(e) => setProps((p) => ({ ...p, [key]: e.target.value }))}
                    />
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
