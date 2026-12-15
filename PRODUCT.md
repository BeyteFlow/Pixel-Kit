# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

React developers building landing pages and marketing surfaces who want an animated detail (a text reveal, a shader background, a micro interaction) and do not want to write it from scratch. Their job, in one sitting: find the effect, watch it run, adjust it, and copy source they own.

Confirmed second audience: other developers who look at this build itself, as a reference for how a catalogue-driven component site is put together.

## Product Purpose

A browsable library of 221 free animated React components and backgrounds, in five categories, where every entry is a real demo with adjustable controls and copy-ready source. It exists so a developer can go from "I want that effect" to installed code without leaving the page or adding a package.

For this build specifically: it starts as a recreation of reactbits.dev and is intended to become its own product with its own identity.

## Positioning

The page is the component. Every component page mounts the actual registry source (the same code `npx shadcn add` installs) rather than a screenshot or a mock, with the original demo's control surface wired live. Nothing is a wrapper library: source is copied into the user's project, so there is no runtime dependency to keep current.

## Operating Context

- Dark theme by default, light theme available and persisted (`localStorage` key `pk-theme`).
- Four flavours of every component: JavaScript or TypeScript, plain CSS or Tailwind. Names encode it (`<Name>-JS-CSS`, `-JS-TW`, `-TS-CSS`, `-TS-TW`).
- Category routes: `/text-animations`, `/animations`, `/components`, `/micro`, `/backgrounds`, plus `/<category>/<slug>` detail pages with live stage, controls strip, install command, code tabs, related and prev/next.
- Local workflow: `npm run dev`, `npm run build`, `npm run check` (catalogue integrity), `npm run sync` (pull registry sources, demo props, import map).
- Docs and Pro entries point at the Pixel Kit GitHub repo; each component page links to the upstream reactbits.dev demo.

## Capabilities and Constraints

- 221 components across 5 categories, enforced by `check.mjs` against `app/lib/rb-manifest.json`.
- Component sources live in `components/rb/<Name>/`; `components/rb-props.json` holds scraped demo defaults; `components/rb-map.js` is the generated slug to dynamic-import map.
- Known limits, deliberately accepted: 45 of 221 demos publish no `DEFAULT_PROPS`, so they render with built-in defaults and no controls strip; the two WebGPU components render only where `navigator.gpu` exists and fall back to a styled preview; seven demos resolve control state into props through a small `FIX` map.
- Next.js 16 App Router, React 19, no TypeScript in app code; components ship in both flavours regardless.
- Chosen: the product is Pixel Kit, with a Free / Pro ($79 per year) / Lifetime ($129) tier layout on the landing page. Pro is the upstream React Bits Pro collection and checkout completes on reactbits.dev; the 221 components here stay free and MIT.

## Brand Commitments

Binding: catalogue, category names, flavour terminology and page structure stay true to reactbits.dev. The name, mark and palette are Pixel Kit's own: vermilion `#ff4d1f` accent on ink and bone paper neutrals, 2×2 pixel-grid mark, sharp 3px corners, Archivo display with IBM Plex Mono annotations. The landing reads as a printed specimen book: masthead, one live plate, an index strip, then plates that mount real components.

Inherited and now handled: the "React Bits" name, wordmark and tweets are replaced; the Pro pricing claims ($79/year, $129 lifetime, `pro.reactbits.dev`) are gone, with Pro reframed as upstream. Component source remains MIT React Bits and is credited in the footer and README. Nothing inherited presents itself as this product's own evidence.

Voice: direct, developer-to-developer, specific about mechanism, no marketing abstraction. Refinement of craft may change layout, type and motion; it does not rewrite claims.

## Evidence on Hand

Real: the 221 registry component sources, their demo default props, `public/assets/3d/sneaker.glb`, and the integrity check. The build's visual work is measured against the live reactbits.dev geometry, documented in `.reanimate/hero/spec.md`.

Absent and must not be fabricated: any testimonial, customer, benchmark, download count, pricing or press that would be this product's own. The tweets in `app/page.jsx` are other people's real posts about reactbits.dev with the name swapped; they are not proof of this build.

## Product Principles

1. The demo is the documentation. If a component is described, it runs on the same page, with the controls that matter to it.
2. Show the real thing. Registry source, real shader geometry, real props. Placeholders and mock screenshots are regressions.
3. Source over dependency. What ships to the user is code they own and can edit.
4. Fidelity where the copy is borrowed, craft where the execution is ours. Never improve a claim, always improve the rendering of it.
5. Stay honest about provenance until the product has its own identity. Linked-out features are labelled as the original site's.
