import Link from 'next/link';
import Code from '@/components/Code';
import Gift from '@/components/Gift';
import HeroWaves from '@/components/HeroWaves';
import LandingFx from '@/components/LandingFx';

const REPO = 'https://github.com/BeyteFlow/Pixel-Kit';
const UPSTREAM_PRO = 'https://pro.reactbits.dev/';

const Arrow = ({ className = 'arrow' }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" /></svg>
);

const CornerArrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12L12 4M6 4h6v6" /></svg>
);

const GitHubMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.35 4.68-4.58 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);

const HERO_CODE = `import GradientWaves from './GradientWaves';

export default function Hero() {
  return (
    <GradientWaves
      waveColor="#FF9FFC"
      amplitude={2.5}
      swell={35}
      lightAngle={120}
      speed={0.4}
    />
  );
}`;

const CLI_CODE = `'use client';

import { useEffect, useRef } from 'react';

const Aurora = ({
  colorStops = ['#5227FF', '#7cff67', '#5227FF'],
  amplitude = 1,
  blend = 0.5,
  speed = 0.6,
}: AuroraProps) => {
  const containerRef = useRef<HTMLDivElement>(null);`;

const CHIPS_A = ['Dot Field', 'Line Waves', 'Blob Cursor', 'Soft Aurora', 'Magnet Lines', 'Antigravity', 'Ballpit', 'Pixel Trail', 'Magic Rings'];
const CHIPS_B = ['Radar', 'Shape Grid', 'Ribbons', 'Grainient', 'Orbit Images', 'Metallic Paint', 'Balatro', 'Aurora', 'Splash Cursor', 'Beams'];

const TOOL_TILES = [
  <path key="a" d="M4 16c3-1 4-4 7-4s5 3 9 1M4 12c2 0 3-3 6-3s4 4 10 2" />,
  <g key="b"><rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M5 17l4-4 3 3 3-4 4 5" /></g>,
  <g key="c"><circle cx="12" cy="9" r="3.4" /><path d="M12 2v2M12 14v8M6 22l6-6 6 6" /></g>,
  <g key="d"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 15l3-6 2 4 3-5" /></g>,
  <g key="e"><path d="M4 12V9M8 12V6M12 12V4M16 12V7M20 12V9" /><path d="M3 15h18" /></g>,
];

const ORBIT_GLYPHS = ['T', '{ }', '✦', '◧', '✳', '◍', '⌁', '◇'];

const DEMOS = [
  { name: 'Micro Slats', cat: 'Backgrounds', href: '/backgrounds/micro-slats', visual: 'micro-slats' },
  { name: 'Electric Logo', cat: 'Animations', href: '/animations/electric-logo', visual: 'electric-logo' },
  { name: 'Tech Text', cat: 'Text Animations', href: '/text-animations/tech-text', visual: 'tech-text' },
  { name: 'Circular Carousel', cat: 'Components', href: '/components/circular-carousel', visual: 'carousel' },
];

const TWEETS = [
  ['Everything about this is next level: the components, the registry, dynamic items.', 'S', '@shadcn', 'av-1'],
  ["Pixel Kit has become the ultimate visual animation library for React. This level of flexibility doesn't exist anywhere else.", 'O', '@orcdev', 'av-2'],
  ['Have you heard of react bits? David Haz has lovingly put together a collection of animated and fully customizable React components.', 'D', '@DIYDevs', 'av-3'],
];

const TWEETS_2 = [
  ['Pixel Kit: A stellar collection of React components to make your landing pages shine ✨', 'G', '@gregberge_', 'av-4'],
  ['Literally the coolest react library in react.', 'L', '@Logreg_n_coffee', 'av-5'],
  ['Got to know about Pixel Kit and its just wow, the components are incredibly well designed! Really loved the overall feel and quality.', 'I', '@irohandev', 'av-6'],
];

const TWEETS_3 = [
  ['Pixel Kit has got to be the most artistic ui component lib I have seen in a while 🤌', 'G', '@GibsonSMurray', 'av-7'],
  ['Just discovered Pixel Kit, a sleek, minimal, and super dev-friendly React component library. Clean UI, easy to use, and perfect for modern projects.', 'S', '@syskey_dmg', 'av-8'],
  ['Really impressed by Pixel Kit. Check it out. The Splash Cursor effect is amazing.', 'M', '@makwanadeepam', 'av-9'],
];

const PLAN_FREE = [
  'All 221 components',
  'Five categories, four flavours',
  'Live demos and prop controls',
  'CLI source install',
  'MIT licence, commercial use',
];

const PLAN_PRO = [
  'Everything in Free',
  '+255 animated components',
  '400 page sections',
  '300 app UI blocks',
  '18 full Next.js templates',
  '35 agent skills',
  'New drops for a year',
];

const PLAN_LIFE = [
  'Everything in Pro',
  'One payment, no renewal',
  'Every future drop included',
  'Priority help in Discord',
];

const FAQS = [
  ['What is included in the free library?', 'All 221 components and backgrounds on this site, across five categories: Text Animations, Animations, Components, Micro and Backgrounds. You can use all of it in personal and commercial projects, and it stays free.'],
  ['What does Pro add?', 'Pro is the paid collection: 255 more animated components, 400 page sections, 300 app UI blocks, 18 full Next.js templates and 35 agent skills. It is delivered by the upstream React Bits Pro project, so checkout completes there. The 221 components on this site stay free either way.'],
  ['What are the four flavours?', 'Every component comes in JavaScript or TypeScript, styled with plain CSS or Tailwind. Pick yours in the Preferences menu in the header and every code tab and install command follows it. With the CLI, the ending of the name picks the flavour: JS-CSS, JS-TW, TS-CSS or TS-TW.'],
  ['Is Pixel Kit only for React?', 'The components on this site are built for React, so they work in Next.js, Vite, Astro or Remix. Working in another framework? There are official ports for Vue, Svelte and Solid: Vue Bits, Svelte Bits and Solid Bits.'],
  ['Can I use Pixel Kit in commercial projects?', 'Yes. The free library is MIT licensed. Copy a component, tune it, ship it in commercial work, and keep the source in your own repo.'],
  ['Do I need to install a package?', 'No. Components are copied into your project with the shadcn CLI, so there is no wrapper library and no runtime dependency to keep up to date.'],
  ['Does it work with AI coding tools?', 'Yes. Every docs page includes a ready-to-use prompt, so Cursor, Copilot, v0 and Claude Code can generate and tune components for you.'],
];

const Ticker = ({ items }) => (
  <>
    {[...items, ...items].map((item, i) => <span key={`${item}-${i}`}>{item}</span>)}
  </>
);

const Tweet = ({ tweet }) => {
  const [text, initial, handle, av] = tweet;
  return (
    <div className="tweet">
      <p>{text}</p>
      <div className="tw-foot"><span className={`av ${av}`}>{initial}</span><span>{handle}</span><span className="x">✕</span></div>
    </div>
  );
};

const SectionHead = ({ index, eyebrow, title, sub, action, inline }) => (
  <div className={`sh${inline ? ' sh-inline' : ''}`}>
    <span className="sh-rule" aria-hidden="true" />
    <div className="sh-top">
      <span className="sh-index">{index}</span>
      <span className="sh-eyebrow">{eyebrow}</span>
      <span className="sh-spacer" />
      {action ? <span className="sh-action">{action}</span> : null}
    </div>
    <h2 className="sh-title reveal">{title}</h2>
    {sub ? <p className="sh-sub reveal">{sub}</p> : null}
  </div>
);

export default function Home() {
  return (
    <main id="top">
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero-dots" aria-hidden="true" />
        <div className="container">
          <div className="hud">
            <span className="hud-live"><i aria-hidden="true" />Live stage</span>
            <span className="hud-sep" aria-hidden="true">/</span>
            <span>221 components</span>
            <span className="hud-sep" aria-hidden="true">/</span>
            <span>05 categories</span>
            <span className="hud-sep" aria-hidden="true">/</span>
            <span>MIT source</span>
            <span className="hud-right">Pixel Kit · engine 2.0</span>
          </div>

          <div className="hero-head">
            <div className="hero-title-wrap">
              <p className="hero-kicker">React · Next.js · Vite</p>
              <h1 className="hero-title">
                <span className="hl"><i>Animated components</i></span>
                <span className="hl"><i>for websites</i></span>
                <span className="hl"><i>people <em>remember.</em></i></span>
              </h1>
            </div>

            <div className="hero-side">
              <p className="hero-lede">
                221 animated components and backgrounds you copy straight into your project.
                Tune every one of them in the browser, or hand the source to your agent.
              </p>
              <div className="hero-actions">
                <Link className="btn" href="/components">Browse components <Arrow /></Link>
                <a className="btn btn-ghost" href={REPO}>
                  <GitHubMark />
                  Star on GitHub
                </a>
              </div>
              <dl className="hero-spec">
                <div><dt>Flavours</dt><dd>JS · TS · CSS · Tailwind</dd></div>
                <div><dt>Install</dt><dd>npx shadcn add</dd></div>
                <div><dt>Dependencies</dt><dd>none</dd></div>
              </dl>
            </div>
          </div>

          <div className="stage-wrap reveal">
            <div className="stage-bar">
              <span className="stage-file"><i aria-hidden="true" />stage / gradient-waves</span>
              <span className="stage-tag">WebGL</span>
              <span className="stage-tag">60 fps</span>
              <span className="stage-hint">Pick a preset inside ↓</span>
            </div>

            <div className="hero-stage">
              <HeroWaves />
              <Code code={HERO_CODE} className="hero-code" />

              <div className="hero-terminal">
                <div className="win-tabs">
                  <span className="win-tab">Terminal</span>
                  <button className="copy-mini" type="button" data-copy="npx shadcn@latest add @pixel-kit/GradientWaves-TS-TW" aria-label="Copy install command">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M15 6.5A2.5 2.5 0 0 0 12.5 4H6.5A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15" /></svg>
                  </button>
                </div>
                <p className="term-line"><i>$</i> <span className="term-cmd" data-cmd="npx shadcn@latest add @pixel-kit/GradientWaves-TS-TW" /><span className="caret" /></p>
              </div>

              <div className="hero-presets">
                <p className="presets-title">Presets</p>
                <div className="presets" role="radiogroup" aria-label="Presets">
                  {[['ocean', 'Ocean', 'amplitude 1.8 · swell 25'], ['dune', 'Dune', 'amplitude 3.2 · swell 40'], ['dusk', 'Dusk', 'amplitude 2.5 · swell 35'], ['silk', 'Silk', 'amplitude 2.2 · swell 30'], ['aurora', 'Aurora', 'amplitude 2.6 · swell 38']].map(([value, name, meta]) => (
                    <label className="preset" key={value}>
                      <input type="radio" name="preset" value={value} defaultChecked={value === 'dusk'} />
                      <span className={`swatch sw-${value}`}><i /><i /><i /></span>
                      <span className="preset-name">{name}</span>
                      <span className="preset-meta">{meta}</span>
                    </label>
                  ))}
                </div>
                <a className="presets-link" href="/backgrounds">
                  Tune these in the library <Arrow />
                </a>
              </div>
              <Gift />
            </div>

            <div className="stage-foot">
              <span className="sf-name">Gradient Waves</span>
              <span className="sf-meta">Backgrounds · shader</span>
              <Link className="sf-link" href="/backgrounds/gradient-waves">Open component <CornerArrow /></Link>
            </div>

            <span className="tick tick-tl" aria-hidden="true" />
            <span className="tick tick-tr" aria-hidden="true" />
            <span className="tick tick-bl" aria-hidden="true" />
            <span className="tick tick-br" aria-hidden="true" />
          </div>

          <div className="rail" aria-hidden="true">
            <div className="rail-track">
              {[...CHIPS_A, ...CHIPS_B, ...CHIPS_A, ...CHIPS_B].map((name, i) => (
                <span key={`${name}-${i}`}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHAT'S INSIDE ============ */}
      <section className="section" id="components">
        <div className="container">
          <SectionHead
            index="01"
            eyebrow="The library"
            title="Everything a page needs, already animated."
            sub="Backgrounds, text effects, cursor play and UI micro-interactions. Six things you would otherwise build from scratch, twice."
          />

          <div className="feature-grid">
            <article className="card feature reveal">
              <div className="card-visual chips-visual" aria-hidden="true">
                <div className="chips-mask">
                  <div className="chips-track"><Ticker items={CHIPS_A} /></div>
                  <div className="chips-track reverse"><Ticker items={CHIPS_B} /></div>
                </div>
              </div>
              <div className="card-body">
                <h3>220+ Components</h3>
                <p>Backgrounds, text effects, animations, creative UI components. The stuff you&apos;d build from scratch, already done and battle-tested.</p>
              </div>
            </article>

            <article className="card feature reveal">
              <div className="card-visual editors-visual" aria-hidden="true">
                {TOOL_TILES.map((paths, i) => <span className="tool-tile" key={i}><svg viewBox="0 0 24 24">{paths}</svg></span>)}
              </div>
              <div className="card-body">
                <h3>Visual Editors</h3>
                <p>Five free tools to play with components &amp; create stunning assets for your work.</p>
              </div>
            </article>

            <article className="card feature reveal">
              <div className="card-visual orbit-visual" aria-hidden="true">
                <div className="orbit-ring" />
                <div className="orbit-core"><img className="mark" src="/mark.svg" width="34" height="31" alt="" /></div>
                {ORBIT_GLYPHS.map((glyph, i) => <span className={`o o${i + 1}`} key={glyph}>{glyph}</span>)}
              </div>
              <div className="card-body">
                <h3>Well Organized</h3>
                <p>Five clear categories so you&apos;re not scrolling through a wall of unrelated stuff.</p>
              </div>
            </article>

            <article className="card feature reveal">
              <div className="card-visual stack-visual" aria-hidden="true">
                {['JS + CSS', 'TS + CSS', 'JS + Tailwind', 'TS + Tailwind'].map((label, i) => (
                  <div className={`stack-row${i === 1 ? ' is-active' : ''}`} key={label}>
                    <span className="s-dot" />{label} <span className="s-bars"><i /><i /><i /></span>
                  </div>
                ))}
              </div>
              <div className="card-body">
                <h3>Pick Your Stack</h3>
                <p>JavaScript or TypeScript, CSS or Tailwind. Every component comes in all four flavors for full flexibility.</p>
              </div>
            </article>

            <article className="card feature reveal">
              <div className="card-visual ai-visual" aria-hidden="true">
                <div className="mini-editor">
                  <div className="mini-head"><i /><i /><i /><span>Editor</span></div>
                  <div className="mini-prompt"><b>$</b> add a glowing card</div>
                  <div className="mini-code">
                    <span className="mini-ln">1</span><b className="kw">import</b> <b className="fn">BorderGlow</b> <b className="kw">from</b> <b className="str">&quot;./BorderGlow&quot;</b><br />
                    <span className="mini-ln">2</span><br />
                    <span className="mini-ln">3</span>&lt;<b className="tag">BorderGlow</b> <b className="attr">glowIntensity</b>={<b className="num">0.8</b>} /&gt;
                  </div>
                </div>
              </div>
              <div className="card-body">
                <h3>AI-Ready</h3>
                <p>The docs give you ready-to-use prompts. Works great with Cursor, Copilot, and v0. Describe what you need, drop it in, ship.</p>
              </div>
            </article>

            <article className="card feature reveal">
              <div className="card-visual growth-visual" aria-hidden="true">
                <span className="growth-label">GitHub Stars</span>
                <span className="growth-num">54.2K</span>
                <svg className="spark" viewBox="0 0 400 130" preserveAspectRatio="none">
                  <path d="M0 118 C 70 112 130 104 190 96 S 300 58 400 16" />
                </svg>
              </div>
              <div className="card-body">
                <h3>Growing Fast</h3>
                <p>React&apos;s fastest-growing component library on GitHub. Not even close.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ SEE THEM IN ACTION ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            index="02"
            eyebrow="Live demos"
            title="Every demo is the real component."
            sub="No screenshots. The same source the CLI installs, mounted and driven by its own props."
            action={<Link className="sh-link" href="/components">All 221 <Arrow /></Link>}
          />

          <div className="demo-grid">
            {DEMOS.map((demo) => (
              <article className="card demo reveal" key={demo.name}>
                <Link className={`demo-visual ${demo.visual}`} href={demo.href} aria-label={`${demo.name} demo`}>
                  {demo.visual === 'micro-slats' && (
                    <><div className="slats slats-a" /><div className="slats slats-b" /><div className="slats slats-c" /></>
                  )}
                  {demo.visual === 'electric-logo' && (
                    <div className="neon"><span /><span /><span /><span /><span /></div>
                  )}
                  {demo.visual === 'tech-text' && (
                    <div className="tech-wrap">
                      <span className="tech-measure">B* 69 × 86</span>
                      <span className="tech-box" />
                      <span className="tech-word">Bits</span>
                      <span className="tech-corner tl" /><span className="tech-corner tr" />
                      <span className="tech-corner bl" /><span className="tech-corner br" />
                    </div>
                  )}
                  {demo.visual === 'carousel' && (
                    <div className="carousel-set">
                      {['rb1', 'rb2', 'rb3', 'rb4'].map((seed) => (
                        <img key={seed} src={`https://picsum.photos/seed/${seed}/260/320`} alt="" loading="lazy" width="260" height="320" />
                      ))}
                    </div>
                  )}
                </Link>
                <div className="demo-foot">
                  <span className="demo-name">{demo.name}</span>
                  <span className="demo-cat">{demo.cat} <CornerArrow /></span>
                </div>
              </article>
            ))}

            <article className="card demo demo-wide reveal">
              <div className="demo-visual hold-visual">
                <button className="hold-btn" id="hold-btn" type="button"><span>Hold to confirm</span></button>
              </div>
              <div className="demo-foot">
                <span className="demo-name">Hold Button</span>
                <span className="demo-cat">Micro <CornerArrow /></span>
              </div>
              <Gift />
            </article>
          </div>
        </div>
      </section>

      {/* ============ CLI ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            index="03"
            eyebrow="Install"
            title="One command, and the code is yours."
            sub="The CLI copies the component's source into your Vite, Next.js, Astro or Remix project. No wrapper library, no runtime dependency, nothing to lock you in."
            action={<a className="sh-link" href={`${REPO}#readme`}>Installation guide <Arrow /></a>}
          />

          <div className="cli-stage">
            <div className="terminal reveal">
              <div className="win-tabs">
                <span className="win-tab active">Terminal</span>
                <button className="copy-btn" type="button" aria-label="Copy command" data-copy="npx shadcn@latest add @pixel-kit/Aurora-TS-TW">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a1 1 0 0 1 1-1h9" /></svg>
                </button>
              </div>
              <pre className="terminal-body"><span className="t-prompt">$</span> npx shadcn@latest add @pixel-kit/Aurora-TS-TW
<span className="t-ok">✔</span> Checking registry.
<span className="t-ok">✔</span> Created 1 file:
  - components/Aurora.tsx</pre>
            </div>

            <Code code={CLI_CODE} className="filestack reveal" tabs={['Aurora.tsx']} />
            <Gift />
          </div>
        </div>
      </section>

      {/* ============ PRO TIERS ============ */}
      <section className="section pro-section" id="pro">
        <div className="container">
          <SectionHead
            index="04"
            eyebrow="Pricing"
            title="Free forever. Pro when you need the rest."
            sub="The 221 components on this site are the free set and stay MIT. Pro is a bigger library, sold by the upstream project."
          />

          <div className="plans">
            <article className="plan reveal">
              <div className="plan-head">
                <span className="plan-tag">Free</span>
                <span className="plan-state">Included</span>
              </div>
              <p className="plan-price">$0<small>forever</small></p>
              <p className="plan-note">The whole library on this site.</p>
              <ul>
                {PLAN_FREE.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className="btn plan-btn" href="/components">Browse the library <Arrow /></Link>
            </article>

            <article className="plan plan-pro reveal">
              <div className="plan-head">
                <span className="plan-tag">Pro</span>
                <span className="plan-state plan-pop">Most popular</span>
              </div>
              <p className="plan-price">$79<small>/ year</small></p>
              <p className="plan-note">Or $129 once. Cancel any time.</p>
              <ul>
                {PLAN_PRO.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="btn plan-btn plan-btn-pro" href={UPSTREAM_PRO}>Go Pro <Arrow /></a>
            </article>

            <article className="plan reveal">
              <div className="plan-head">
                <span className="plan-tag">Lifetime</span>
                <span className="plan-state">One payment</span>
              </div>
              <p className="plan-price">$129<small>once</small></p>
              <p className="plan-note">Pay once, keep every future drop.</p>
              <ul>
                {PLAN_LIFE.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="btn plan-btn" href={UPSTREAM_PRO}>Buy lifetime <Arrow /></a>
            </article>
          </div>

          <p className="plan-fine reveal">
            Pro is delivered by the upstream React Bits Pro project, so checkout completes on reactbits.dev.
            Nothing on this page is behind a paywall.
          </p>

          <div className="pro-head">
            <span className="pro-label">Inside Pro</span>
            <span className="pro-rule" aria-hidden="true" />
            <a className="sh-link" href={UPSTREAM_PRO}>See the full Pro catalogue <CornerArrow /></a>
          </div>

          <div className="pro-grid">
            <article className="card pro-card reveal">
              <div className="pro-visual pv-sphere" aria-hidden="true"><div className="sphere" /><div className="pv-slats" /></div>
              <div className="card-body"><h3>255 animated components <CornerArrow /></h3><p>Shaders, 3D, cursor effects and text, in Tailwind or plain CSS.</p></div>
            </article>
            <article className="card pro-card reveal">
              <div className="pro-visual pv-sections" aria-hidden="true">
                <div className="pv-shot"><span className="pv-kicker">CREATING DIGITAL</span><b>BUILDING<br />THE FUTURE</b><em>Every tool you use, one keystroke away.</em></div>
                <div className="pv-shot alt"><span className="pv-kicker">Transform Your Vision</span><b>Into Reality</b><em>Strategy, design and engineering in one team.</em></div>
              </div>
              <div className="card-body"><h3>400 page sections <CornerArrow /></h3><p>Heroes, pricing, FAQs and footers that stack into a full landing page.</p></div>
            </article>
            <article className="card pro-card reveal">
              <div className="pro-visual pv-dashboard" aria-hidden="true">
                <div className="pv-side" />
                <div className="pv-main"><div className="pv-top" /><div className="pv-eq">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div></div>
                <div className="pv-float">GOB</div>
              </div>
              <div className="card-body"><h3>300 app UI blocks <CornerArrow /></h3><p>Dashboards, tables, AI chat and auth, in two styles and one theme panel.</p></div>
            </article>
            <article className="card pro-card reveal">
              <div className="pro-visual pv-template" aria-hidden="true">
                <div className="pv-browser">
                  <span>Serif any here, all in song.</span>
                  <b>A home for agents<br />that see it through.</b>
                  <em>Reliable, flexible systems for teams that ship.</em>
                </div>
              </div>
              <div className="card-body"><h3>18 full templates <CornerArrow /></h3><p>Multi-page Next.js sites. Swap the copy and deploy.</p></div>
            </article>
            <article className="card pro-card pro-wide reveal">
              <div className="pro-visual pv-shop" aria-hidden="true">
                <div className="pv-shop-bg">
                  <span className="pv-brand">dollop<span>.</span></span>
                  <b>Churned<br />at your<br />by dinner</b>
                  <em>Small niches. Real crews. Real margins.</em>
                  <span className="pv-face">◍</span>
                </div>
                <div className="pv-kiosk">
                  <div className="pv-kiosk-nav"><b>KIOSK</b><span>FEATURES</span><span>PRICING</span><span>SELLERS</span><span>HELP</span><i>Open a shop</i></div>
                  <div className="pv-kiosk-hero">
                    <b>SELL THE<br />THING YOU<br />MADE.</b>
                    <em>Fonts, ebooks, presets, sewing patterns, sample packs. Open a shop before lunch, get paid every Friday.</em>
                    <div className="pv-card-mini"><small>Brand Type Co.</small><span>$39.00</span></div>
                    <div className="pv-aa"><b>Aa</b><em>Bricolage</em></div>
                  </div>
                </div>
              </div>
              <div className="card-body"><h3>35 agent skills <CornerArrow /></h3><p>Give Claude Code, Cursor and Copilot real design taste.</p></div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ TOOLS ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            index="05"
            eyebrow="Tools"
            title="Five free tools, in your browser."
            sub="Tune a background, shoot a product shot, build a mark, restyle footage, shape an interface sound. Export code, images, video or audio."
          />

          <div className="tools-grid">
            <article className="card tool-card tool-wide reveal">
              <div className="tool-visual"><canvas id="contours" aria-hidden="true" /></div>
              <div className="card-body"><h3>Background Studio <CornerArrow /></h3><p>Pick an animated background, start from a preset, tune it live, then export the code, a 4K image or a looping video.</p></div>
            </article>

            <article className="card tool-card reveal">
              <div className="tool-visual laptop-visual" aria-hidden="true">
                <div className="laptop">
                  <div className="laptop-screen">
                    <span className="ls-kicker">Pixel Kit</span>
                    <b>Animated React components for websites people remember.</b>
                    <div className="ls-code"><i /><i /><i /><i /><i /></div>
                  </div>
                  <div className="laptop-base" />
                </div>
              </div>
              <div className="card-body"><h3>Center Stage <CornerArrow /></h3><p>Turn screenshots and recordings into polished product shots. Perfect for launch videos or demos.</p></div>
            </article>

            <article className="card tool-card reveal">
              <div className="tool-visual shape-visual" aria-hidden="true"><div className="shape-orb" /></div>
              <div className="card-body"><h3>Shape Magic <CornerArrow /></h3><p>Design a logo mark or style your own logo with 3D materials. Export SVG, PNG, favicons, video or React.</p></div>
            </article>

            <article className="card tool-card reveal">
              <div className="tool-visual texture-visual" aria-hidden="true"><canvas id="letters" /></div>
              <div className="card-body"><h3>Texture Lab <CornerArrow /></h3><p>Stack animated effects on a photo, video or your camera, then export an image, a video, a GIF or a shareable style.</p></div>
            </article>

            <article className="card tool-card reveal">
              <div className="tool-visual sound-visual" aria-hidden="true">
                <div className="sound-ring">
                  <svg viewBox="0 0 200 120">
                    <path d="M0 60 C 25 30, 45 30, 60 60 S 95 90, 110 60 S 145 30, 160 60 S 190 90, 200 60" />
                    <path className="p2" d="M0 60 C 25 80, 45 80, 60 60 S 95 40, 110 60 S 145 80, 160 60 S 190 40, 200 60" />
                  </svg>
                </div>
              </div>
              <div className="card-body"><h3>Sound Lab <CornerArrow /></h3><p>Interface and video sounds, tune them live, then install one with a single command or download WAV, MP3 or OGG.</p></div>
            </article>
            <Gift className="gift gift-tools" />
          </div>
        </div>
      </section>

      {/* ============ SPONSORS ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            index="06"
            eyebrow="Sponsors"
            title="Kept free by these teams."
            action={<a className="sh-link" href={REPO}>Contribute on GitHub <Arrow /></a>}
          />

          <div className="sponsor-grid">
            <a className="card sponsor diamond reveal" href="https://shadcnblocks.com/">
              <div className="sponsor-logo">
                <span className="sl-mark" aria-hidden="true" />
                <span className="sl-text"><b>Shadcnblocks.com</b><em>2000+ extra Shadcn UI blocks</em></span>
              </div>
              <div className="sponsor-foot"><span>Diamond</span><CornerArrow /></div>
            </a>
            <a className="card sponsor diamond reveal" href="https://shaders.com/">
              <div className="sponsor-logo">
                <span className="sh-mark" aria-hidden="true"><i /><i /></span>
                <span className="sl-text"><b className="shaders-word">shaders</b></span>
              </div>
              <div className="sponsor-foot"><span>Diamond</span><CornerArrow /></div>
            </a>
            <a className="card sponsor reveal" href="https://shadcn-ui-kit.com/">
              <div className="sponsor-logo">
                <span className="kit-mark" aria-hidden="true" />
                <span className="sl-text"><b>Shadcn UI Kit</b><em>dashboards, blocks, templates</em></span>
              </div>
              <div className="sponsor-foot"><span>Silver</span><CornerArrow /></div>
            </a>
            <a className="card sponsor reveal" href="https://shadcnstudio.com/">
              <div className="sponsor-logo">
                <span className="studio-mark" aria-hidden="true" />
                <span className="sl-text"><b>shadcnstudio</b><em>shadcn ecosystem</em></span>
              </div>
              <div className="sponsor-foot"><span>Silver</span><CornerArrow /></div>
            </a>
            <a className="card sponsor reveal" href="https://beste.com/">
              <div className="sponsor-logo">
                <span className="sl-text beste"><span className="beste-mark" aria-hidden="true">✳</span> Beste</span>
              </div>
              <div className="sponsor-foot"><span>Silver</span><CornerArrow /></div>
            </a>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section test-section">
        <div className="container">
          <SectionHead index="07" eyebrow="Word of mouth" title="Loved by developers." inline />

          <div className="test-cols">
            {[
              { tweets: TWEETS, dur: '52s', slow: false },
              { tweets: TWEETS_2, dur: '64s', slow: true },
              { tweets: TWEETS_3, dur: '58s', slow: false },
            ].map((col, i) => (
              <div className="test-col" key={i}>
                <div className={`test-track${col.slow ? ' slow' : ''}`} style={{ '--dur': col.dur }}>
                  {[...col.tweets, ...col.tweets].map((tweet, j) => <Tweet tweet={tweet} key={j} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            index="08"
            eyebrow="FAQ"
            title="Questions, answered."
            sub="What's included, how it installs and what costs money."
          />

          <div className="faq reveal">
            {FAQS.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <Gift className="gift gift-faq" />
        </div>
      </section>

      {/* ============ CTA + FOOTER ============ */}
      <footer className="footer">
        <div className="container">
          <div className="cta reveal">
            <span className="cta-kicker">09 / Start</span>
            <h2>Build something people remember.</h2>
            <p>221 components, all of them free and all of them source.<br />Copy one into your project and make it yours.</p>
            <div className="cta-actions">
              <Link className="btn" href="/components">Browse components <Arrow /></Link>
              <a className="btn cta-ghost" href={REPO}>Star on GitHub</a>
            </div>
          </div>

          <div className="foot-main">
            <div className="foot-brand">
              <Link className="brand" href="/">
                <svg className="mark" viewBox="0 0 22 22" aria-hidden="true">
                  <rect className="px-a" x="0" y="0" width="10" height="10" rx="1.5" />
                  <rect className="px-a" x="12" y="0" width="10" height="10" rx="1.5" />
                  <rect className="px-a" x="0" y="12" width="10" height="10" rx="1.5" />
                  <rect className="px-b" x="12" y="12" width="10" height="10" rx="1.5" />
                </svg>
                <span>Pixel Kit</span>
              </Link>
              <p>Animated React components.<br />Open source. Fully customizable.</p>
              <p className="foot-legal">© 2026 Pixel Kit<br />Component source: React Bits (MIT)</p>
            </div>

            <nav className="foot-links" aria-label="Footer">
              <div>
                <h3>Library</h3>
                <Link href="/components">All components</Link>
                <Link href="/text-animations">Text Animations</Link>
                <Link href="/animations">Animations</Link>
                <Link href="/backgrounds">Backgrounds</Link>
              </div>
              <div>
                <h3>Project</h3>
                <a href={`${REPO}#readme`}>Docs</a>
                <a href={REPO}>GitHub</a>
                <a href={REPO}>Contribute</a>
                <a href="https://github.com/DavidHDev/react-bits">Upstream React Bits</a>
              </div>
              <div>
                <h3>Categories</h3>
                <Link href="/components">Components</Link>
                <Link href="/micro">Micro</Link>
                <Link href="/backgrounds">Backgrounds</Link>
                <Link href="/animations">Animations</Link>
              </div>
            </nav>
          </div>

          <div className="foot-word" aria-hidden="true">Pixel Kit</div>
        </div>
      </footer>

      <LandingFx />
    </main>
  );
}
