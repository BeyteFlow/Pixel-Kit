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

- Dark theme by default, light theme available and persisted (`localStorage` key `rb-theme`).
- Four flavours of every component: JavaScript or TypeScript, plain CSS or Tailwind. Names encode it (`<Name>-JS-CSS`, `-JS-TW`, `-TS-CSS`, `-TS-TW`).
- Category routes: `/text-animations`, `/animations`, `/components`, `/micro`, `/backgrounds`, plus `/<category>/<slug>` detail pages with live stage, controls strip, install command, code tabs, related and prev/next.
- Local workflow: `npm run dev`, `npm run build`, `npm run check` (catalogue integrity), `npm run sync` (pull registry sources, demo props, import map).
- Docs, Tools, Pro and Sponsors entries currently link out to the live reactbits.dev site.

## Capabilities and Constraints

- 221 components across 5 categories, enforced by `check.mjs` against `app/lib/rb-manifest.json`.
- Component sources live in `components/rb/<Name>/`; `components/rb-props.json` holds scraped demo defaults; `components/rb-map.js` is the generated slug to dynamic-import map.
- Known limits, deliberately accepted: 45 of 221 demos publish no `DEFAULT_PROPS`, so they render with built-in defaults and no controls strip; the two WebGPU components render only where `navigator.gpu` exists and fall back to a styled preview; seven demos resolve control state into props through a small `FIX` map.
- Next.js 16 App Router, React 19, no TypeScript in app code; components ship in both flavours regardless.
- Undecided: the future product's own name, brand, voice, pricing and catalogue. Nothing has been chosen.

## Brand Commitments

Binding for now: copy, catalogue, category names, flavour terminology and page structure stay true to reactbits.dev while the build is a recreation.

Inherited, not owned: the "React Bits" name, the wordmark and mark, the testimonial tweets, and the Pro pricing claims ($79/year, $129 lifetime, `pro.reactbits.dev`). These belong to the original site. They must not be presented as this product's own evidence or brand once it stops being a recreation. Replacing them is an open decision, not a licence to invent replacements.

Voice: direct, developer-to-developer, specific about mechanism, no marketing abstraction. Refinement of craft may change layout, type and motion; it does not rewrite claims.

## Evidence on Hand

Real: the 221 registry component sources, their demo default props, `public/assets/3d/sneaker.glb`, and the integrity check. The build's visual work is measured against the live reactbits.dev geometry, documented in `.reanimate/hero/spec.md`.

Absent and must not be fabricated: any testimonial, customer, benchmark, download count, pricing or press that would be this product's own. The tweets in `app/page.jsx` are other people's real posts about reactbits.dev, not proof of this build.

## Product Principles

1. The demo is the documentation. If a component is described, it runs on the same page, with the controls that matter to it.
2. Show the real thing. Registry source, real shader geometry, real props. Placeholders and mock screenshots are regressions.
3. Source over dependency. What ships to the user is code they own and can edit.
4. Fidelity where the copy is borrowed, craft where the execution is ours. Never improve a claim, always improve the rendering of it.
5. Stay honest about provenance until the product has its own identity. Linked-out features are labelled as the original site's.
