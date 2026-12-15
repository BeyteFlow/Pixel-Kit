import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import LandingFx from '@/components/LandingFx';
import LandingStage from '@/components/LandingStage';
import RbThumb from '@/components/RbThumb';
import ART from '@/components/art';
import { CATEGORIES, COMPONENTS, TOTAL, getByCategory, type CategorySlug } from './lib/catalog';

const REPO = 'https://github.com/BeyteFlow/Pixel-Kit';
const UPSTREAM = 'https://github.com/DavidHDev/react-bits';
const INSTALL = 'npx shadcn@latest add @react-bits/Aurora-TS-TW';

const Arrow = ({ className = 'arrow' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h9M8.5 4l4 4-4 4" />
  </svg>
);

const CornerArrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12L12 4M6 4h6v6" />
  </svg>
);

const GitHubMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.35 4.68-4.58 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  </svg>
);

const bySlug = new Map(COMPONENTS.map((c) => [c.slug, c]));

const PICK = (slug: string, tech: string, bleed = false) => {
  const c = bySlug.get(slug)!;
  return {
    slug,
    name: c.name,
    category: c.categoryLabel,
    href: `/${c.category}/${c.slug}`,
    tech,
    art: ART[c.category],
    bleed,
  };
};

const STAGE = [
  PICK('gradient-waves', 'OGL shader', true),
  PICK('tech-text', 'canvas type'),
  PICK('magic-bento', 'React · grid'),
  PICK('dither-veil', 'canvas · grain', true),
];

const SHELF = [
  'text-loop',
  'masked-heading',
  'logo-loop',
  'click-spark',
  'spotlight-card',
  'orb',
  'pulse-heart',
  'holo-mosaic',
].map((slug) => bySlug.get(slug)!);

const SUPPORTERS = [
  ['Shadcnblocks', 'https://shadcnblocks.com/'],
  ['Shadcn UI Kit', 'https://shadcn-ui-kit.com/'],
  ['shadcnstudio', 'https://shadcnstudio.com/'],
  ['Beste', 'https://beste.com/'],
];

const FAQS = [
  [
    'What is included?',
    'All 221 components and backgrounds on this site, across five categories: Text Animations, Animations, Components, Micro and Backgrounds. Everything here is free, in personal and commercial projects alike.',
  ],
  [
    'What are the four flavours?',
    'Every component comes in JavaScript or TypeScript, styled with plain CSS or Tailwind. Pick yours in the Preferences menu in the header and every code tab and install command follows it. With the CLI, the ending of the name picks the flavour: JS-CSS, JS-TW, TS-CSS or TS-TW.',
  ],
  [
    'Is Pixel Kit only for React?',
    'The components on this site are built for React, so they work in Next.js, Vite, Astro or Remix. Working in another framework? There are official ports for Vue, Svelte and Solid: Vue Bits, Svelte Bits and Solid Bits.',
  ],
  [
    'Can I use Pixel Kit in commercial projects?',
    'Yes. The free library is MIT licensed. Copy a component, tune it, ship it in commercial work, and keep the source in your own repo.',
  ],
  [
    'Do I need to install a package?',
    'No. Components are copied into your project with the shadcn CLI, so there is no wrapper library and no runtime dependency to keep up to date.',
  ],
];

const Head = ({ title, note, action }: { title: ReactNode; note?: ReactNode; action?: ReactNode }) => (
  <div className="head reveal">
    <div className="head-row">
      <h2>{title}</h2>
      {action ? <span className="head-action">{action}</span> : null}
    </div>
    {note ? <p className="head-note">{note}</p> : null}
  </div>
);

export default function Home() {
  return (
    <main className="home">
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="container">
          <div className="mast">
            <span className="mast-brand">Open source specimen archive</span>
            <span className="mast-mid">React 19 · Next 16 · Vite</span>
            <span>{TOTAL} parts · MIT</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="display">
                Animated parts
                <br />
                for the <em>web.</em>
              </h1>
              <p className="hero-sub">
                {TOTAL} React components, backgrounds and micro interactions. Every plate on this
                site is the real registry source — tune it in the browser, then copy the file into
                your project.
              </p>
              <div className="lede-actions">
                <Link className="btn" href="/components">
                  Browse components <Arrow />
                </Link>
                <a className="link-u" href={REPO}>
                  <GitHubMark /> GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="install-line">
                <span className="install-label">Install</span>
                <code className="term-cmd" data-cmd={INSTALL} />
                <button
                  className="copy-mini"
                  type="button"
                  data-copy={INSTALL}
                  aria-label="Copy install command"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a1 1 0 0 1 1-1h9" />
                  </svg>
                </button>
              </p>
            </div>

            <LandingStage picks={STAGE} />
          </div>
        </div>
      </section>

      {/* ============ CATEGORY INDEX ============ */}
      <section className="section">
        <div className="container">
          <Head
            title="Five shelves, one library."
            note="Text, motion, interface pieces, micro interactions and backgrounds. Pick a shelf, or open the whole index and filter it yourself."
            action={
              <Link className="link-u" href="/components">
                All {TOTAL} components <Arrow />
              </Link>
            }
          />

          <ol className="index-rows reveal">
            {CATEGORIES.map((cat, i) => (
              <li key={cat.slug}>
                <Link href={`/${cat.slug}`}>
                  <span className="ir-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ir-name">{cat.label}</span>
                  <span className="ir-blurb">{cat.blurb}</span>
                  <span className="ir-count">{getByCategory(cat.slug).length} parts</span>
                  <CornerArrow />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ SHELF ============ */}
      <section className="section">
        <div className="container">
          <Head
            title="A few off the shelf."
            note="Eight of the 221, mounted from the same source the CLI installs. No screenshots and no mock interface anywhere on this site."
            action={
              <Link className="link-u" href="/components">
                Browse components <Arrow />
              </Link>
            }
          />

          <div className="c-grid shelf-grid">
            {SHELF.map((c) => (
              <article
                className="c-card reveal"
                key={`${c.category}/${c.slug}`}
                style={{ '--h': (c.name.length * 37) % 360 } as CSSProperties}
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
                  <CornerArrow />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INSTALL ============ */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-copy">
              <Head
                title="One command, and the file is yours."
                note="The CLI copies the component source into your Next.js, Vite, Astro or Remix project. No wrapper package, no runtime dependency, nothing that can drift out of date."
              />
              <dl className="facts-list">
                <div>
                  <dt>Components</dt>
                  <dd>{TOTAL}, all free</dd>
                </div>
                <div>
                  <dt>Flavours</dt>
                  <dd>JS · TS · CSS · Tailwind</dd>
                </div>
                <div>
                  <dt>Install</dt>
                  <dd>shadcn CLI</dd>
                </div>
                <div>
                  <dt>Runtime deps</dt>
                  <dd>none</dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>MIT</dd>
                </div>
              </dl>
              <a className="link-u" href={`${REPO}#readme`}>
                Installation guide <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="term reveal">
              <div className="term-bar">
                <span className="term-tab">Terminal</span>
                <button
                  className="copy-mini"
                  type="button"
                  data-copy={INSTALL}
                  aria-label="Copy install command"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a1 1 0 0 1 1-1h9" />
                  </svg>
                </button>
              </div>
              <pre className="term-body">
                <span className="t-p">$</span> {INSTALL}
                {'\n'}
                <span className="t-ok">ok</span> Checking registry{'\n'}
                <span className="t-ok">ok</span> Created 1 file{'\n'}
                {'     components/Aurora.tsx'}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ============ UPSTREAM CREDIT ============ */}
      <section className="upstream">
        <div className="container up-in">
          <p>
            <b>Built on React Bits.</b> The component source comes from DavidHDev&apos;s MIT
            library. Thanks to its supporters:{' '}
            {SUPPORTERS.map(([name, href], i) => (
              <span key={name}>
                {i > 0 ? ', ' : ''}
                <a href={href}>{name}</a>
              </span>
            ))}
            .
          </p>
          <a className="link-u" href={UPSTREAM}>
            Upstream <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section">
        <div className="container">
          <div className="faq-split">
            <Head
              title="Questions, answered."
              note="What is included, how it installs and how you can use it. Still stuck? Open an issue on GitHub."
            />
            <div className="faq reveal">
              {FAQS.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA + FOOTER ============ */}
      <footer className="foot">
        <div className="container">
          <div className="foot-cta reveal">
            <h2>
              Start with
              <br />
              one part.
            </h2>
            <div className="foot-cta-side">
              <p>
                Pick a specimen, tune it, copy the file. No account, no paywall, no build step in
                the way.
              </p>
              <div className="lede-actions">
                <Link className="btn" href="/components">
                  Browse components <Arrow />
                </Link>
                <a className="link-u" href={REPO}>
                  <GitHubMark /> GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="foot-main">
            <div className="foot-brand">
              <Link className="brand" href="/">
                <svg className="mark" viewBox="0 0 22 22" aria-hidden="true">
                  <rect className="px-a" x="0" y="0" width="10" height="10" />
                  <rect className="px-a" x="12" y="0" width="10" height="10" />
                  <rect className="px-a" x="0" y="12" width="10" height="10" />
                  <rect className="px-b" x="12" y="12" width="10" height="10" />
                </svg>
                <span>Pixel Kit</span>
              </Link>
              <p>
                Animated React components.
                <br />
                Open source. Fully customisable.
              </p>
              <p className="foot-legal">
                © 2026 Pixel Kit
                <br />
                Component source: React Bits (MIT)
              </p>
            </div>

            <nav className="foot-links" aria-label="Footer">
              <div>
                <h3>Library</h3>
                <Link href="/components">Components</Link>
                <Link href="/text-animations">Text Animations</Link>
                <Link href="/animations">Animations</Link>
                <Link href="/backgrounds">Backgrounds</Link>
              </div>
              <div>
                <h3>Project</h3>
                <a href={`${REPO}#readme`}>Docs</a>
                <a href={REPO}>GitHub</a>
                <a href={`${REPO}#readme`}>Contribute</a>
                <a href={UPSTREAM}>Upstream React Bits</a>
              </div>
              <div>
                <h3>Categories</h3>
                <Link href="/components">Components</Link>
                <Link href="/micro">Micro</Link>
                <Link href="/backgrounds">Backgrounds</Link>
                <Link href="/text-animations">Text Animations</Link>
              </div>
            </nav>
          </div>

          <div className="foot-word" aria-hidden="true">
            Pixel Kit
          </div>
        </div>
      </footer>

      <LandingFx />
    </main>
  );
}
