# QA report — Phase 4 (2026-11-30)

Scope: review edition + public edition, production builds, served the way GitHub Pages serves them
(`scripts/serve-static.mjs`, non-root base paths). Revision: see `git log -1` on `main` after the Phase 4 merge.

## Method
1. **Screenshot sweep** (`node qa/screens.mjs` after `npm run build:review`): 11 routes × 6 viewports
   (1440×900, 1280×720, 768×1024, 390×844, 320×640, 844×390), inspected by eye. Output in `qa/screens/` (not committed).
2. **Automated** (`npm test`): 77 Playwright tests in three projects: desktop, Pixel 7, and public edition.
3. **Static checks:** `astro check` (0 errors), `npm run check:public` (audio and art integrity, public build,
   leak scan, size budget).

## Findings and fixes
| # | Severity | Where | Finding | Fix | Verified |
|---|---|---|---|---|---|
| Q1 | Major | 844×390 landscape | Intro card covered the studio; radio covered the card | Short screens (≤ 520 px tall) use the stacked layout | Screenshot + test |
| Q2 | Major | 320 px | "Résumé" cut off at the edge of the scrolling nav | Nav wraps to two rows; bar is sticky on phones | Screenshot + test (Résumé link fully in view at all sizes) |
| Q3 | Minor | 768 px tablet | Tracklist text squeezed by desktop indent; narrow panel | Full-width tracks ≤ 1100 px; panel ≥ 420 px on desktop layout | Screenshot |
| Q4 | Minor | All pages with a panel (incl. 404) | "Explore the studio" hint ran underneath the panel | Hint hidden whenever a page panel is open | Screenshot |
| Q5 | Minor | Résumé | Disabled "Download PDF" looked active | Dashed, muted disabled style | Screenshot |
| Q6 | Major (regression, caught by new test) | 320/390 Projects | 30 px horizontal overflow from the Q3 panel width | Panel width rule limited to desktop layout | Test |

## Coverage (from `docs/ACCEPTANCE.md`)
| # | Criterion | Impl | Auto | Visual | Deploy | Live |
|---|---|---|---|---|---|---|
| A1 | Polished, original 2.5D studio | ✅ | — | ✅ desktop/tablet/phone; Fynn approved direction | — | — |
| A2 | Hotspots → real routes | ✅ | ✅ | ✅ | — | — |
| A3/A4 | Pro bar on every page; résumé/contact ≤ 1 click | ✅ | ✅ (5 sizes) | ✅ | — | — |
| A5 | ≥ 3 evidence-backed case studies | Drafts ✅ | Gate ✅ | — | **Blocked: Fynn approval** | — |
| A6 | Original/licensed art | Concept SVG ✅, image path ✅ | ✅ | ✅ | Final art pending | — |
| A7 | Interactive albums and plaques | ✅ | ✅ | ✅ | — | — |
| A8 | Radio with cleared audio, honest state, no autoplay | ✅ dev signal + file engine | ✅ incl. fixtures | ✅ | Real tracks pending | — |
| A9 | Playback persists across navigation | ✅ | ✅ synth + files | ✅ | — | — |
| A10 | Responsive | ✅ | ✅ 320 → 1440, landscape | ✅ | — | — |
| A11 | Keyboard, focus, Esc | ✅ | ✅ | ✅ | — | — |
| A12 | Reduced motion | ✅ | ✅ (instant camera) | not screenshot-checked | — | — |
| A13 | Links resolve, base path | ✅ | ✅ both editions | — | — | — |
| A14 | No unapproved claims public | ✅ | ✅ leak scan + public tests | — | — | — |
| A15 | Build + tests in CI | Workflow ✅ | Local ✅ | — | **No remote yet** | — |
| A16 | Verified Pages deployment | — | — | — | **Blocked: Fynn authorisation** | — |
| A18 | Performance budget | ✅ JS 14.1 KB gz, CSS 9.1 KB gz | ✅ | — | — | Lighthouse not run |
| A19 | axe: 0 serious/critical | ✅ | ✅ 10 routes | — | — | — |

## Not covered (stated plainly)
- Real iOS Safari, Android Chrome and Firefox: only Chromium (desktop + Pixel 7 emulation) is automated.
- Listening on real speakers: the dev signal has only been judged by Fynn ("loving the songs").
- Lighthouse or Core Web Vitals on a deployed URL: nothing deployed yet.
- Screen-reader walkthrough with VoiceOver or NVDA: axe and role checks only.
