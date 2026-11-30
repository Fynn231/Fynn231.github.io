# Reference study (2026-11-30)

Studied via their public GitHub repos (README, file tree, key modules). Ideas only — no code, assets or
visual identity copied.

## thinngo2511.github.io (Edward Ngo)
- **Architecture**: one static page, plain HTML/CSS/JS, no build. Each section = text + a small canvas scene
  (`orrery.js`, `sim.js`, `rocket.js`, `globe.js`) sharing a tiny software 3D renderer (`tiny3d.js`) and a
  pixel palette (`pixels.js`). 404.html redirects legacy routes to anchors.
- **Storytelling**: every scene expresses an interest tied to the career (space → NASA). Interactions are
  playful but optional; the copy beside each scene is plain and scannable.
- **Audio**: `radio.js` synthesises static/telemetry with Web Audio — *off until pressed*, nothing created
  before the gesture, live sources tracked so stopping silences everything, reduced-motion respected.
- **Take-aways**: (1) scene + plain text side-by-side keeps it recruiter-friendly; (2) procedural audio avoids
  licensing entirely; (3) a shared micro-renderer keeps scenes consistent and light.

## ADFactory (devxaustin)
- **Architecture**: Astro (static, `base: '/ADFactory'`), plain CSS tokens, small TS scripts, three.js for
  models, content collection for projects (`stage`, `progress`, `links`), Pages via Actions. A
  `docs/PROJECT_KNOWLEDGE.md` acts as durable memory across sessions — same idea as our `TRACKER.md`.
- **Interaction**: a single metaphor (CRT on-screen menu) drives all navigation; projects have lifecycle
  stages (prototype → production → shipped) — analogous to our album `status`.
- **Performance lessons recorded there**: render 3D only when on screen (IntersectionObserver), lower FPS on
  phones, cap textures at 1024², anything in `public/` ships — keep originals elsewhere; use live
  `matchMedia` instead of one-time device detection; keep desktop and mobile layouts deliberately separate.
- **Take-aways**: (1) one strong metaphor applied consistently; (2) data-driven theming per category →
  per-album palettes; (3) explicit mobile layout rather than squeezing the desktop scene.

## What we do differently
- The *room itself* is the menu (spatial navigation), but a persistent professional bar gives a zero-exploration path.
- CSS-3D isometric scene instead of WebGL: DOM-native focus/ARIA, crisp, cheap.
- Content is evidence-gated at build time.
