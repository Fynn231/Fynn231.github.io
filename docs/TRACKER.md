# Task & milestone tracker

## Current checkpoint
- **Phase:** 0 — Discovery & preproduction (awaiting creative-director approval of visual direction)
- **Date:** 2026-11-30
- **Revision:** see `git log -1` (Phase 0 checkpoint commit)
- **Repo location:** temporary session folder. Recommended permanent home: `~/Developer/portfolio-studio/`
  (private evidence in `~/Developer/portfolio-studio-private/`, never inside the repo). No remote yet.

## Active work (one writer per branch)
| Branch | Owner | Scope |
|---|---|---|
| `main` | Claude Code | Phase 0 docs + prototype |

## Phase 0 — done
- [x] Inspected environment: Node 24.22, npm 11.19, git 2.50, gh 2.104, Python 3.9. Astro latest 7.4.13,
      @playwright/test 1.65.1, three 0.187 (from npm registry). No image-generation tool available.
- [x] Studied both reference portfolios via their public repos → `docs/REFERENCE_STUDY.md`.
- [x] Inspected the six supplied visual references (studio ×2, album art ×6 refs, radio UI, 2.5D studio).
- [x] Documentation set: CLAUDE.md, AGENTS.md, PRODUCT_SPEC, DESIGN_SYSTEM, CONTENT_SCHEMA, EVIDENCE_POLICY,
      AUDIO_CONTRACT, ACCEPTANCE, HANDOFFS (+5 templates), RELEASE, ART_BRIEF, this tracker.
- [x] Locally viewable prototype `prototype/` (static; no build):
  - CSS-3D isometric studio built from a scene description (walnut walls, foam, amber washes, magenta LED
    strip, console, monitors, record cabinet, turntable, radio, wall of records, booth door, music stand, synth).
  - Hotspots: desk → Skills, cabinet/sleeves → Discography/albums, frames → Experience, booth → About,
    session sheet → Résumé, radio → player. Camera dolly, subtle parallax, hover/focus rims, tooltips.
  - Panels: discography grid, album case-study view (tracks 01–06, liner notes, LP slide-out), records list,
    mixing desk with SOLO → highlights linked albums/records in the scene, about notebook, résumé, contact.
  - Professional bar always visible; hash routes as stand-ins for real routes (`#/projects/avion` deep link).
  - List view rendering the same data conventionally.
  - Studio FM radio: play/pause, prev/next, 4 stations, volume/mute, progress, real analyser visualiser,
    Media Session metadata, honest states (Standby / Tuning / On air · dev signal / Paused / No signal).
    Audio = procedural Web Audio synth (original, no files). "The Archives" intentionally empty → tests the
    unavailable path. Speaker cones, VU needles, console screen, turntable and IN SESSION lamp react to audio.
  - 6 code-drawn concept covers (SVG) following `docs/ART_BRIEF.md` — placeholders, not final art.

## Phase 0 — verification evidence (graphical browser, local static server)
| Check | Result |
|---|---|
| Renders at 800×600, 1280×800, 1440×900, 375×812; no console errors | ✅ screenshots inspected |
| Hotspot → camera dolly + panel (projects, album, skills) | ✅ |
| SOLO lights channel strip, lists linked items, dims unrelated scene objects | ✅ |
| Radio plays after gesture; state `playing`; progress advances; visualiser live | ✅ (JS state + screenshot) |
| Empty station → `unavailable`, play disabled, message shown, no auto-resume | ✅ |
| Keyboard: Tab to hotspot (ring + label), Enter opens, focus to heading, Esc closes & restores focus | ✅ |
| List view (same data) | ✅ |
| Reduced-motion | ⚠️ CSS + JS paths implemented, **not yet tested** with emulated media |
| Audible quality of dev audio | ⚠️ not judged by ear (no audio output in test browser) — Fynn to listen |
| Fixed during QA: turntable class collided with tracklist titles; dock label overflow; mobile scene too small |

## Blockers / needs Fynn
1. **Approve visual direction** (or redirect) before Phase 1–2 investment.
2. Evidence packages for ≥3 projects (Avion `EVIDENCE_PACKAGE.md`) — nothing is verified yet.
3. Public email, GitHub and LinkedIn URLs; approved résumé PDF.
4. Decide: GitHub user site (`<user>.github.io`) vs project site → sets `base`.
5. *Beyond the Track*: main discography or B-sides crate (prototype: B-sides).
6. Artwork source for final covers (no generator here) — see `docs/ART_BRIEF.md`.

## Next actionable task (Phase 1)
Move repo to its permanent folder → `npm create astro@latest` (minimal, TS strict) in place → port tokens to
`src/styles/tokens.css` → content collections from `docs/CONTENT_SCHEMA.md` with evidence gate → routes
(`/`, `/projects/[slug]/`, `/experience/`, `/skills/`, `/about/`, `/resume/`, `/contact/`) → ProBar layout →
Playwright smoke tests → GitHub Actions CI (deploy job gated). Then port the scene (Phase 2) from
`prototype/js/scene.js` into a typed `src/scenes/studio.ts` island.

## Acceptance commands
- Phase 0: open `prototype/index.html` directly, or `python3 -m http.server 4321 --directory prototype`.
- Phase 1+: see `docs/ACCEPTANCE.md`.
