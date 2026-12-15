# Pixel Kit

Pixel Kit is a working recreation of [reactbits.dev](https://www.reactbits.dev/) in Next.js, rebranded to Pixel Kit: the landing page plus a browsable library of all 221 free components, rendered live.

Component source is the open source React Bits registry (MIT); Pixel Kit repackages it with its own name, mark, vermilion accent and ink-and-paper palette.

The app itself is TypeScript (strict, `npm run typecheck`); the vendored registry components stay JavaScript exactly as upstream ships them.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build && npm start
npm run typecheck  # app code is TypeScript, strict
npm run check   # catalogue integrity (221 components, slugs, demo mapping)
```

## What works

- Landing page with the real `GradientWaves` shader in the hero, magnitude-faithful preset swaps (the five pills tween the shader and auto-cycle), a self-typing install terminal, hold-to-confirm button, contour/texture canvases, FAQ, theme toggle (persisted), responsive menu. Hero geometry follows the live site; the motion comparison lives in `.reanimate/hero/spec.md`.
- `/components` — search + five category filters over all 221 components, each card showing the real component (mounted only near the viewport, one shared observer for the grid; offscreen cards use `content-visibility: auto`).
- Free / Pro / Lifetime tier section: the 221 components are the free MIT set, Pro is the upstream React Bits Pro collection (checkout on reactbits.dev), so nothing here is behind a paywall.
- `/<category>/<slug>` — every component has a page: the real registry component rendered live (fetched from `@react-bits/<Name>-JS-CSS`, same sources `npx shadcn add` installs), a controls strip under the stage (sliders, colour pickers and switches wired to the demo props, with reset), install command, flavour tabs (JS/TS × CSS/Tailwind), facts, related, prev/next. Backgrounds render full-bleed like the live site.
- Category routes: `/text-animations`, `/animations`, `/components`, `/micro`, `/backgrounds`.
- Docs, Pro and other links point at the Pixel Kit GitHub repo; the "View original demo" link on each component page points at the upstream reactbits.dev demo.

## Component sources

`scripts/sync-components.mjs` pulls all 223 JS/CSS registry items from `https://reactbits.dev/r` into `components/rb/<Name>/` and writes `app/lib/rb-manifest.json`. `scripts/sync-props.mjs` scrapes each demo's `DEFAULT_PROPS` off the react-bits GitHub repo into `components/rb-props.json`, so the stage renders with the live site's settings. `scripts/make-rb-map.mjs` generates `components/rb-map.ts`, the slug → dynamic-import map. `components/RbLive.tsx` lazy-loads it with an error boundary that falls back to the styled preview.

All 221 pages mount the real component. Full-screen effects (splash cursor, blob cursor, image/pixel trails, dot grid) are contained inside the stage, and model viewer loads `public/assets/3d/sneaker.glb`. The two WebGPU components (aero shards, shape waves) render on browsers with `navigator.gpu` and keep the styled preview elsewhere; seven demos whose control state has to be resolved into props (rotating text, logo loop, prompt bar, glide select, jelly radio, warm tooltip, rubber segment) get their resolved values from the small `FIX` map in `components/RbLive.tsx`.

Known limit: 176 of the 221 demos publish a `DEFAULT_PROPS` object to scrape, so those pages get the controls strip, while 45 (mostly background demos whose defaults live in preset modules) render with their built-in defaults and no controls.

```bash
npm run sync    # re-sync sources + props + map after a registry update
```

Components copied from the Shadcn CLI are the real workflow; install commands follow the same `@react-bits/<Name>-<flavour>` registry naming.
