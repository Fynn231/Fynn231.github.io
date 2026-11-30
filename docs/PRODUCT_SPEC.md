# Product specification — Portfolio Studio

## 1. Premise
Fynn Anderson's work is a discography; the portfolio is the late-night recording studio it lives in.
The studio is the primary navigation surface. A conventional professional view of the **same content**
is always one click away.

## 2. Audiences & jobs
| Audience | Job | Path |
|---|---|---|
| Recruiter / hiring manager (BA, data analytics, business systems, SWE, cloud) | Find résumé, qualifications, contact in < 10 s | Persistent top bar → Résumé / Experience / Contact; `/resume/` route |
| Technical interviewer | Judge depth of a specific project | Direct link `/projects/<slug>/` (case study as tracklist) |
| Curious visitor | Explore, enjoy, remember | Studio scene, albums, radio |

## 3. Information architecture
```
/                      Studio (2.5D scene) + always-visible professional bar
/projects/             Discography (grid; conventional list fallback)
/projects/<slug>/      Album → case study (Tracks 01–06 + liner notes)
/experience/           Wall of Records (timeline view of the same records)
/skills/               Mixing Desk (channels → linked evidence)
/about/                Personal archive (the booth / notebook)
/resume/               HTML résumé + PDF download (only once approved)
/contact/              Email, GitHub, LinkedIn
```
Every studio hotspot maps 1:1 to one of these routes, so the scene is an alternate way into the same pages.

## 4. Studio layout (2.5D, isometric cutaway)
Room: walnut slat walls, dark acoustic panels, amber pools from ceiling cans, a magenta/purple LED strip along
the ceiling edge and under the desk. Camera fixed isometric; selection triggers a smooth "dolly" toward the object.

| Zone | Object | Route | Interaction |
|---|---|---|---|
| Centre | Analog **mixing desk** with meters | `/skills/` | Channels = capability areas; SOLO a channel to light up the albums/records that evidence it |
| Left wall | **Wall of Records** (framed discs, plaques) | `/experience/` | Focus a frame → record details |
| Right wall | **Record shelf / listening station** with crates | `/projects/` | Pull a sleeve → album opens → case study |
| Right wall shelf | **Studio radio** (tape-deck style) | persistent player | Station dial, transport, volume |
| Corner | **Vocal booth** (glass door, warm light) | `/about/` | Personal archive |
| Desk | **Session sheet** clipboard | `/resume/` | Opens résumé |
| Flanking | **Monitors** (speakers) | — | Cones pulse with real audio analyser data only when audio plays |

## 5. Features (priority order)
1. Professional bar + routes + résumé/contact (Phase 1) — must ship first.
2. Discography + case studies, content from collections.
3. Studio scene with hotspots and camera moves.
4. Wall of Records, Mixing Desk solo filtering.
5. Persistent radio (`AUDIO_CONTRACT.md`), audio-reactive meters/cones.
6. Personal archive.

## 6. Architecture
- **Astro static output**, `base` configured for GitHub Pages.
- **Content**: Astro content collections (`projects`, `records`, `channels`, `stations`, `profile`) with Zod
  schemas (`CONTENT_SCHEMA.md`). Both studio and conventional views render from these — no duplicated copy.
- **Scene**: CSS 3D transforms (`perspective` off, true isometric via `rotateX(60deg) rotateZ(45deg)`),
  cuboids generated from a typed scene description (`src/scenes/studio.ts`). Rationale: crisp at any DPI,
  no WebGL cost, DOM-native focus/ARIA, cheap camera moves. Three.js reserved for a possible single hero
  object (e.g. vinyl) only if it earns its weight (< 150 KB gz budget).
- **Islands**: the scene, the radio and the album viewer are client islands; everything else is static HTML.
- **Navigation**: Astro `<ClientRouter />` (view transitions) with the radio island marked
  `transition:persist` so audio does not restart on internal navigation. Fallback: full page loads still work;
  radio resumes position from `sessionStorage` but does not auto-play.
- **Audio**: single `AudioController` (HTMLAudioElement + Web Audio `AnalyserNode`), manifest-driven.
- **Tests**: Playwright (routes, keyboard path, reduced motion, radio state machine, base-path links, mobile).
- **CI/CD**: GitHub Actions → build + test → deploy to Pages (deploy job gated on manual approval until launch).

## 7. Non-goals
Free-roaming 3D, backends, CMS, analytics trackers, auth, paid hosting, skill percentage bars.

## 8. Open decisions (for Fynn)
- Visual direction approval (see prototype). Warmth vs. purple balance.
- Whether *Beyond the Track* sits in the main discography or a "B-sides / personal collection" crate.
- Domain: `<user>.github.io` root vs project path (affects `base`).
