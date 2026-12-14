# Reference shortlist

**Status:** inconclusive · **Viewport:** desktop

## Brief

Rebuild the landing page for Pixel Kit: a dark, technical library of 221 animated React components. Visitors are React developers who want a live demo and copy-ready source. Feel: precise editorial layout, high contrast, arcade-pixel accent, kinetic but readable; the component demo itself is the hero.

## Criteria

- **must** `component-library` — Component library or dev tool product — not covered
- **must** `dark-technical` — Dark, technical interface — not covered
- **nice** `kinetic-type` — Kinetic or editorial typography — covered
- **nice** `motion-story` — Scroll-driven motion — covered

## Candidates

### Lorenzi (`lorenzi`)

**Decision:** recommend

- Live URL: https://lorenzi.world/
- Why: No measured hard-constraint failure; motion none measured \(ScrollTrigger/scrub/pin scan only; bundled or CSS/IO motion not measured\).
- Surfaced by: kinetic-type, motion-story
- Stack: static
- Structure: document scroll, 13608px, 7 bands
- Motion: none measured (0 triggers, 0 scrubs, 0 pins; globals only)
- 3D: detected (three)
- A11y: unknown

**Unknowns**

- a11y
- motion-unmeasured

### Andrey Solin - Portfolio (`andrey-solin-portfolio`)

**Decision:** recommend

- Live URL: https://www.andreysol.in/
- Why: No measured hard-constraint failure; motion none measured \(ScrollTrigger/scrub/pin scan only; bundled or CSS/IO motion not measured\).
- Surfaced by: kinetic-type
- Stack: next
- Structure: document scroll, 9540px, 12 bands
- Motion: none measured (0 triggers, 0 scrubs, 0 pins; globals only)
- 3D: detected (three)
- A11y: unknown

**Unknowns**

- a11y
- motion-unmeasured

### M-MODE (`m-mode`)

**Decision:** consider

- Live URL: https://m-mode.cam
- Why: Stack evidence is missing, so hard constraints are unproven.
- Surfaced by: kinetic-type, motion-story
- Stack: not measured
- Structure: document scroll, 11692px, 11 bands
- Motion: none measured (0 triggers, 0 scrubs, 0 pins; globals only)
- 3D: detected (three)
- A11y: unknown

**Unknowns**

- stack
- a11y
- motion-unmeasured

## Excluded

_None._

## Unknowns

- `lorenzi`: a11y
- `lorenzi`: motion-unmeasured
- `andrey-solin-portfolio`: a11y
- `andrey-solin-portfolio`: motion-unmeasured
- `m-mode`: stack
- `m-mode`: a11y
- `m-mode`: motion-unmeasured

## Limitations

- a11y: not measured \(no accessibility peer configured\)
- search: component-library query was not sent to the remote listing fetch; only tags filter the remote list; search: component-library returned cards but none matched
- search: dark-technical query was not sent to the remote listing fetch; only tags filter the remote list; search: dark-technical returned cards but none matched
- search-capped: kinetic-type matched 605; only the first 50 were considered.
- search-capped: motion-story matched 325; only the first 50 were considered.
- pool-truncated: dropped 78 non-seed candidate\(s\) beyond the 20-site cap.
- budget: best-effort; in-flight probes may finish. Reached the 180s limit; remaining probes or screenshots were skipped.
- stack probe failed for m-mode: page.goto: Timeout 15000ms exceeded. Call log: \[2m - navigating to "https://m-mode.cam/", waiting until "load" \[22m
- stack probe failed for 11-production-portfolio: page.goto: Timeout 15000ms exceeded. Call log: \[2m - navigating to "https://odin11adtsat.ru/en/production", waiting until "load" \[22m
- motion probe failed for 11-production-portfolio: page.goto: Timeout 45000ms exceeded. Call log: \[2m - navigating to "https://odin11adtsat.ru/en/production", waiting until "load" \[22m
- stack probe failed for apocalypse-coffee-roasters: page.goto: Timeout 15000ms exceeded. Call log: \[2m - navigating to "https://apocalypsecoffee.com/", waiting until "load" \[22m
- stack probe failed for aqm2: page.goto: Timeout 15000ms exceeded. Call log: \[2m - navigating to "https://aqm2.ai/", waiting until "load" \[22m
- structure probe failed for aqm2: page.goto: net::ERR_EMPTY_RESPONSE at https://aqm2.ai/ Call log: \[2m - navigating to "https://aqm2.ai/", waiting until "load" \[22m
- motion probe failed for aqm2: page.goto: net::ERR_EMPTY_RESPONSE at https://aqm2.ai/ Call log: \[2m - navigating to "https://aqm2.ai/", waiting until "load" \[22m
- budget: capture stopped before thumbnails/screenshots for lorenzi.

## Artifacts

- Markdown: `shortlist.md`
- HTML: `shortlist.html`
- JSON: `shortlist.json`
- Reference decision (kept): `reference-decision.json`
