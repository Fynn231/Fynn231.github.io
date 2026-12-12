# Task & milestone tracker

## Current checkpoint
- **Phase:** 5 complete — **LIVE at https://fynn231.github.io/** (published 2026-11-30 with Fynn's go-ahead).
- **Deployed revision:** `7fea333` via workflow run https://github.com/Fynn231/Fynn231.github.io/actions/runs/46527572737
  (test ✅, deploy ✅). Later pushes to `main` redeploy automatically after tests pass.
- **Live verification (2026-11-30):** `LIVE_URL=https://fynn231.github.io/ npx playwright test --project public`
  → 12/12 passed (all routes 200, only approved entries, no review material, drafts 404, GitHub link, radio plays);
  home page screenshot inspected.
- **Repo:** public https://github.com/Fynn231/Fynn231.github.io · Pages source: GitHub Actions · vars
  `PAGES_ENABLED=true`, `SITE_URL=https://fynn231.github.io`, `BASE_PATH=/`.
- **Approved by Fynn 2026-11-30:** StudyRoom, Avion, CareerOS; education and certifications; TA role; both case
  competitions; GitHub link. Still draft: ESG, Municipal, Beyond the Track, Division I record, About notes.
- **Known limitations:** dev-signal radio only (no approved tracks); code-drawn concept covers; not tested on
  Android or with a screen reader; no Lighthouse run yet. (Real iPhone checked by Fynn 2026-12-04, liked it.)
- **Maintenance:** edit content in `src/content` / `src/data`, set `visibility: public` + `approvedBy` +
  `approvedOn` only with Fynn's approval, push to `main`. To pause publishing set `PAGES_ENABLED=false`.

## Active work (one writer per branch)
| Branch | Owner | Scope |
|---|---|---|
| `main` | Claude Code | Live site; work on short-lived branches |
| `feat/studio-world` | Claude Code | Night window, synth keys, idea board, listening shelf, Avion terminal, résumé drafts. **Not merged = not live.** |

## Looks restyle the studio too (2026-12-12, publishing with Fynn's approval)
- Avion's Light/Dark now dress the studio room and panels, not only Classic view; asking for "the studio" or "classic"
  switches to that view. Inside Avion's world its own side still wins.
- Playwright's bundled browsers are gone from this Mac; checked locally with installed Chrome (CI installs its own).

## Smoother tab changes (2026-12-08, published with Fynn's approval)
- Own fade/slide on page changes in every browser, replacing native View Transitions. Tests: `tests/transitions.spec.ts`.
  Not run in Safari's engine (Playwright WebKit segfaults on this Mac); check on a real iPhone/Safari.

## Look transitions + how the music is made (2026-12-08, published with Fynn's approval)
- Light / Dark / Base switch with the Avion's-world wipe (skipped for reduced motion). The guide explains how the
  radio sketches are generated (Fynn's wording request).

## Avion looks, abilities, StudyRoom live link (2026-12-08, published with Fynn's approval)
- The guide can restyle Classic view (Light / Dark / Base, remembered; `src/styles/looks.css`), answers Avion's
  abilities and "how many". StudyRoom links to its live app (Fynn's request); résumé page lists live sites.
- The guide now recommends StudyRoom first, encore as the instant demo (Fynn's choice).

## Citizenship answer in the guide (2026-12-08, published with Fynn's approval)
- Fynn asked for the guide to say what the résumé PDF says (U.S. Citizen) for citizenship and visa questions.

## Certification dates (2026-12-08, published with Fynn's approval)
- Read from Fynn's certificate PDFs at Fynn's request: Security+ Sep 2026, AWS Developer Associate Oct 2026 (both
  valid to 2029). Shown on the records wall, résumé page, timeline and guide. No IDs or codes copied.

## Avion guide answers real questions (2026-12-08, published with Fynn's approval)
- Fynn reported it missing basic questions. Answers are now built from site content (`src/lib/guide.ts`) with typo
  tolerance (`src/scripts/guide/match.ts`); things the site doesn't say (salary, visa, GPA, cert dates) say so.
  Tests: `tests/guide.spec.ts`.

## Radio in a background tab (2026-12-08, published with Fynn's approval)
- Bug: switching tabs broke the synth stations (gaps, then missed notes firing at once), because hidden tabs slow
  timers to about once a second. Now queues further ahead while hidden, skips missed steps, and on return resumes
  audio or shows Paused. Tests: `tests/radio-background.spec.ts` (simulated hidden tab; not checked on a real phone).

## Start button (2026-12-08, published with Fynn's approval)
- "↺ Start" in the top bar goes back to the studio's front door from any page. `/start/` still opens the home page
  for recruiters (Fynn's choice). At 761–899 px the brand shows only its mark so the page links fit. 124 tests pass.

## StudyRoom screenshots + grad photo (2026-12-07, published with Fynn's approval)
- Four screenshots from the live app in guest mode (sample goal only), added to the StudyRoom page. 120/120 tests pass.
- Grad photo: Fynn picked it from their favorites; on the classic home beside the name (`public/art/fynn-grad.webp`,
  metadata stripped). The studio card moved below as a wide banner. Also: GitHub/LinkedIn leave the top bar at 761–1140 px so Studio view fits.
- Live app link added 2026-12-08.

## Classic view layout (2026-12-07, published with Fynn's approval)
- Fynn asked to learn from parsasedghi.com (ideas, not a copy). Classic view only; the studio is unchanged.
- Home: large two-line name (surname outlined), pausable tools strip built from project stacks, project rows.
- Projects: alternating picture/story rows (`src/components/Showcase.astro`), stack tags, case study / demo / code links.
- **Verified:** suite 120/120 (new classic test), `check:public` OK. No photo of Fynn is on the site (none approved).

## Project screenshots (2026-12-07, published with Fynn's approval)
- CareerOS: the four screenshots Fynn approved 2026-12-03 and a "Try the live demo" link. "What's next" now says the
  demo's quest deck is an early look; XP and rewards are still unreleased.
- encore: four screenshots captured from its live no-account demo (sample data).
- New optional `screens` / `screensNote` project fields; images in `public/art/screens/` (1440 + 800 px WebP), lazy-loaded.
- **Verified:** 118/119 on the full run, then 14/14 public tests after updating the one test that expected the code
  link first; axe clean; checked at 1440 classic, 1440 studio and 390. StudyRoom still needs approved screenshots.

## Classic view first, studio by choice (2026-12-06, published with Fynn's approval)
- Fynn: start in classic view; the studio only if the visitor wants it, but highlight it.
- `class="classic"` is in the HTML (also without JS). `studio-view=studio` in localStorage is the only way to get the
  studio on load. Supersedes the 2026-12-04 behaviour where first visits and `/start/` opened at the front door.
- **Home (classic):** headline, first sentence of the approved bio, Résumé/Projects/Contact, a "Step into the studio"
  card (`public/studio-preview.jpg`, a render of the room) and the top three projects.
- **Highlight:** amber "Studio view" button in the top bar on every page, pulsing three times (not with reduced motion).
- **Front door:** only via `?intro=1` (the card, "Back to the front door", or the Studio view button on home the first
  time). Entering remembers the studio; "Explore professional portfolio" keeps classic. Other pages switch in place.
- **`/start/`** opens home, respecting an earlier choice. Avion's world waits for studio view. Missions hidden in classic.
- Contrast fixes axe could only see in classic: `--paper-faint` lightened; idea-card links back to purple.
- **Verified:** suite 118/118 (new `tests/classic.spec.ts`), real Safari 26 path, 390px home inspected, `check:public` OK.

## Entrance, Home and the recruiter link (2026-12-04, published with Fynn's approval)
- Fynn checked the site on his real iPhone (Avion's world included) and liked it.
- **Recruiter link:** `/start/` (e.g. https://fynn231.github.io/start/) always opens at the front door, even for
  returning visitors; it carries the home page's link preview, is `noindex`, canonical → home. After entering,
  `?intro=1` is removed from the address so a reload doesn't replay the door.
- **Home:** "Home" (house icon) is the first item in the top bar, marked current on the home page. The home page
  has "↺ Back to the front door" (full reload so the entrance runs).
- **Entrance:** gold/platinum records on the hallway walls (one per side on phones), a live glimpse through the door
  window (drifting stage light, LED strip, level meters), a STUDIO A plate, light leaking under the door on a bass
  pulse, drifting dust, ON AIR neon flicker-on and blinking dot, slight pointer depth (fine pointers only), and the door
  cracks open when hovering "Enter the studio". All off under reduced motion. Empty shelves removed.
- **Verified:** `npm run check` 0 errors; entrance spec 8/8 (new: /start/ door + clean URL; Home + front-door link;
  axe still clean after raising the sign's flicker contrast); full suite 112/115 then the three 320/390/tablet layout
  checks passed on rerun (load timing; no overflow when measured). Budget JS 18.3 KB / CSS 22.9 KB gz; `check:public`
  OK. Real Safari 26: /start/ → door, frame p95 18 ms with 0 long frames, URL clean after entering. 390px phone inspected.

## Avion's world: paths, locking and new stops (2026-12-04, published with Fynn's approval)
- Fynn found glitches: clicking albums dropped you out of the world, and it wasn't clear what to press.
- **Locked studio:** in Avion's world every object that isn't a stop is greyed, `aria-disabled`, out of the tab
  order, and does nothing on click except show "That's part of my studio, not Avion's world…" on the stage
  (capture-phase handler, so the camera and router never see it). Every album sleeve now opens the track record
  instead of leaving.
- **Guidance:** stops glow (soft pulse; static with reduced motion) and carry numbered pins matching the tour. A status
  line on the stage says what to do. The panel has "Start the tour →" and "Next: … →" on every stop; the camera and
  keyboard focus follow. Entering the world scrolls the tour into view.
- **New stops:** track record (what Avion has done), final form (roadmap: orb + future character, six modes, voice
  steps, phone; labelled not built), game world (in development, expected to be fleshed out in 2027: guild
  master, quests as boss fights, kid/full-power forms, XP only from verified outcomes). Sources: Dec 3–4 decisions.
  Stops: desk 1, records wall 2, window 3, booth 4, album wall 5, synth 6, idea board 7, terminal 8.
- **Paths covered by tests** (`tests/avion.spec.ts`, 6 tests): choice/skip/Escape; album click stays inside; locked
  click; Start/Next tour; leave via top bar → studio restored; browser Back → world restored without asking again;
  Escape closes to the normal studio; guide link back in; Leave restores every object; no-JS tour (7 stops).
- **Verified:** suite 112/113 then the one failure (my own hint rewording) fixed, avion spec 6/6; `check:public` OK;
  budget JS 18.3 KB / CSS 21.7 KB gz. Real Safari 26: same paths pass (album → `#projects` in Dark, locked hint,
  Next → records, 8 pins, leaving clears everything). Desktop and 390px phone inspected.

## Studio FM player + importer fixes (2026-12-04, published with Fynn's approval)
- **Importer** (`scripts/import-audio.mjs`): station IDs are read from `src/data/stations.yaml` (was a stale
  lounge/after/archives/focus list, so pocket and tokyo were refused). It also checks that the asset ID's station
  matches, validates loop frames against the audio length, ignores non-metadata JSON in a delivery folder, and
  accepts `--dry-run` in any position.
- **Player** (`src/scripts/radio/engine.ts` + new `loop.ts`): loop frames are converted to seconds with the
  delivery's own sample rate (decodeAudioData resamples to the context rate, so dividing by the buffer rate put loops in
  the wrong place). Playback starts at the loop start (deliveries put a short encoder guard before it). Position
  tracking wraps inside the loop. Bad loop metadata falls back to looping the whole file, with a console warning.
- **Tests:** `tests/radio-loop.spec.ts` covers the pure maths (Avion's real Pocket numbers, fallbacks, 100 wraps) and
  the real engine with a 22.05 kHz fixture. Against the old engine the browser test fails (progress 0 instead of ≥48).
  Full suite 110/111; the one failure was the tablet layout check under parallel load, which passed on rerun.
- **Dry runs on Avion's three loop candidates:** refused only for asset IDs without `-v<n>` (and Tokyo's MP3 name not
  matching its ID) and for approval flags still false. A scratch copy renamed `-v1` with flags set passes every check.
- **Still needed before music goes live:** Avion repackages with `-v1` IDs (same audio bytes); Fynn listens and
  flips both flags; then import, set `source: files`, check in Safari and on a phone.

## Avion's world + scripted guide (2026-12-04, published with Fynn's approval)
- **Choice:** opening Avion's album shows Avion's Eclipse orb (Fynn picked concept B from `concepts/avion/`) asking
  Light or Dark. Native `<dialog>`; Skip and Escape go to the plain case study. The pick is remembered
  (`localStorage avion-side`); Skip lasts for the browser session.
- **Alternate reality:** `<html data-reality="light|dark">` re-dresses the persistent studio. Light is the celestial
  palette plus gold; Dark is black and red plus obsidian, per Fynn's Dec 3 Avion decisions. Five objects become tour
  stops (desk → Routing desk, records wall → Skills wall, window → Verification, booth → Boundaries, album wall →
  Projects wall); the camera frames the whole room. Leaving the page restores the studio (Base.astro head script).
- **Tour:** "Inside Avion" section on the case study, plain HTML without JS. Sourced to the public Avion README and
  the evidence package; no model names, chain counts, savings or availability claims. Projects-wall wording
  ("Avion is part of the development setup I use for StudyRoom") needs Fynn's confirmation before publishing.
- **Guide:** Eclipse orb bottom-right on every page (persisted). Fixed answers from `src/data/avionWorld.ts`
  with links, keyword matching for typed questions, a fallback, and the label "Scripted guide · not the live Avion".
  No network or model calls. Idle orb doesn't animate (no constant repaint).
- XP mission "Pick a side" (+15; top level now 190). Avion album links its public repo (made public 2026-12-04).
- Fonts are system stacks (Didot / Avenir Next Condensed); self-hosted free fonts are a later option.
- **Verified:** `npm run check` 0 errors; full Playwright suite 107/107 (new `tests/avion.spec.ts`: choice, reality,
  leave/return, Skip/Escape, guide, no-JS); `check:public` OK; budget JS 16.2 KB / CSS 21.3 KB gz. Real Safari 26
  via safaridriver: choice, Dark, Light, leave all correct, frame p95 23–27 ms. Phone layout (320px) inspected.
- Note: earlier test time-outs were caused by a full disk (ENOSPC), not the code.
- **Published:** `23c910b`, CI run 47302743230 (test ✅, deploy ✅); live public tests 13/13; live choice → Dark checked in the browser. Fynn confirmed the StudyRoom line.
- **Not done:** real iPhone, screen-reader pass.

## Studio host → illustrated Fynn (2026-12-02, published with Fynn's approval)
- v1 (`3cad36c`) front three-quarter view with cornrows; Fynn found it ugly. v2 side profile and v3 afro were shown
  and rejected without being published.
- **v4 (live):** front-facing anime Fynn drawn from his own photos: short sponge twists (190 deterministic twists over a
  rounded crown), studs in both ears, a maroon sweater over a white collar, and AirPods (he wears AirPods, not
  headphones) that go in when Studio FM plays. Eyes and head follow the pointer; clicking him or the "Talk to Fynn"
  button cycles `music.hostLines`; no dead control without JS.
- Also fixed: the slid-out vinyl (`.lp`) on project pages overflowed at 320px; it now stops at `min(120px, 100% - 196px)`.
- Verified: `npm run check` 0 errors; world, public, responsive and a11y specs pass (one laptop-size layout check
  failed once under load, then passed twice on rerun). Screenshots inspected at 2x.

## World of Fynn + copy pass (2026-12-02, published with Fynn's approval)
- Copy: every public line is first person (bio, project attributions, Avion terminal, "About me"). The footer credit
  "Built by Fynn with AI-assisted engineering and review" is removed at Fynn's request; project pages still state
  truthfully that implementation was AI-assisted. Guard test in `public.spec.ts`.
- Studio phone on the right wall → Contact (the one professional page with no studio object). Covers: more scene
  detail, a series vignette and an "FA-00x" imprint.
- Avion prompt: `handoffs/outbox/2026-12-02-avion-instrumentals-prompt.md` (instrumentals inspired by Fynn's artists,
  station by station, with no sampling, interpolation or voice cloning; replaces the 2026-12-01 prompt).
- **World of Fynn** (`/world/`): "Zoom out ⤢" on the studio home; the persistent studio scales away and the planet,
  held in Fynn's hands, zooms in. Places: Observatory → skills/#sky, Music world → `/world/music/` (new),
  Studio → home, Workshop → projects/, The Arena → `/world/bonk/` (review build only until `BONK_APPROVED`),
  Arcade → "Opening soon" sign (mini-game not built yet).
- Bonk.io evidence (2026-12-02): Fynn231 wiki page and Classic Skill Leaderboard (community-made, Fynn listed #3 and
  among its editors), plus Fynn's "Final DAC List" doc (#1; not linked, as it contains offensive usernames). DAC =
  Duck and Cover (Fynn). Left out: the wiki's toxicity remark; the "greatest Arrows player" claim (no source yet).
- Arena wording approved by Fynn 2026-12-02 (`BONK_APPROVED = true`). Next: Arcade mini-game; quiet opt-in XP and missions.

## Session missions (2026-12-02, published)
- Optional XP layer (`src/components/XpMissions.astro`, `src/data/missions.ts`, `src/styles/xp.css`): a "★ Missions"
  pill beside the radio dock. It does nothing until the visitor presses "Start missions". 12 missions (175 XP), each
  done by visiting or doing something real (résumé, case study, AWS star, solo, chord, talk to the host, Studio FM,
  terminal command, World of Fynn, Arena, contact). Levels: Visitor → Session guest → Engineer → Producer →
  Executive producer. Progress lives only in localStorage; there's a reset and an off switch. Hidden without JS.
- Verified: `npm run check` 0 errors; `check:public` OK; `npm test` 111 passed. Screenshots at 1440×900 and 375×812.

## Refocus (2026-12-02, published with Fynn's approval): portfolio first
- Fynn dropped the World of Fynn ("doesn't correlate well with the studio"): `/world/*`, WorldMap, worlds data and
  styles are removed, along with the "Zoom out" button. The bonk.io Arena page went with it (its sourced copy is in
  git history at f2fdcef if it returns, e.g. as an About note). XP missions stay; "Zoom out" and "Arena" were
  replaced by "Zoom the timeline" and "Crate dig" (open a playlist).
- Phones: one-row bar (Résumé first, the rest scrolls sideways; GitHub and LinkedIn left to Contact), scene 30vh on
  inner pages and 50vh on home, compact XP pill.
- Safari: hover, focus, solo and zoom dimming used CSS `filter` on 3D faces, which makes WebKit re-rasterise and
  flicker. They're now opacity-only `::before` overlays. `backdrop-filter` is removed from the bar and intro card.
  **Verified in real Safari 26** (safaridriver/WebDriver; Playwright's WebKit 27.2 segfaults on macOS 26.0). Root
  cause of the "glitchy when you press stuff" report: native View Transitions. During each page swap, WebKit showed
  a mostly blank snapshot of the 3D studio for ~250 ms. Fix in `Base.astro`: on WebKit (Safari and all iPhone
  browsers) `document.startViewTransition` is hidden, so Astro's router uses its instant swap. Chromium keeps the fade.
  Safari projects → album: frame p95 went from 74 ms (12 stalls >50 ms) to 17 ms, and mid-flight screenshots show
  the whole room. Each navigation still has one ~170 ms frame (the DOM swap itself), with no blanking.
- Projects: repo buttons for StudyRoom and CareerOS (public repos). Avion's repo is private, so no link.
- Verified: `npm run check` 0 errors; `check:public` OK; `npm test` 102 passed, plus a new repo-link test.

## Polish + projects from evidence (2026-12-03, published with Fynn's approval)
- Link previews: Open Graph/Twitter tags, a canonical link and `public/og.png` (1200×630 render of the studio).
  `sitemap.xml` (public pages and published case studies only) and `robots.txt`.
- "Not published yet" is gone: a Liner-notes "Code" row now shows `linksNote` (Avion: Private repository;
  ESG/Landover: no public repository). Cover credit is now "Original cover art, drawn in code for this site".
- Avion: removed the "3,058 message chunks" count (Fynn: keep personal memory counts private).
- StudyRoom rewritten from `~/Developer/StudyRoom-Handoff-20261203/02-…` (Dec 3 readback): full stack, Party
  rooms, planning, six named destinations, 10 presets/12 atmospheres, the Stage A "green tests aren't correct"
  story, and the 325 unit / 69 browser Stage B release. Repo link → `tree/production` (live code; `main` is a
  24 Oct snapshot). Approved by Fynn 2026-12-03. Live app (studyroom-xbro.onrender.com) is
  sign-in only and signed-in behaviour is untested, so it isn't linked yet.
- encore (FA-007) added as an album with live demo and repo links and its own cover. Approved by Fynn 2026-12-03
  with the role "Product direction and AI-assisted engineering".
- Vault: most Obsidian notes are iCloud placeholders (dataless). Fynn needs to "Download Now" for them to be read.
- Track dropped from the site at Fynn's request ("too small a part of my life"): the Beyond the Track album, the
  Division I record and timeline clip, the About athletics note, the track cover and the Athletics lane. The
  résumé PDF still lists it, so it needs an updated PDF from Fynn.
- Verified: `npm run check` 0 errors; `check:public` OK; full `npm test` run.

## What's left before "finished" (audit 2026-12-02)
Needs Fynn: real Studio FM audio (Avion prompt in `handoffs/outbox/`); the Beyond the Track story; optional real
cover art; real-phone and screen-reader test; visual sign-off on the studio (A1).
Claude can do: Lighthouse/performance run (A18); refresh this tracker's top checkpoint, which still describes 2026-11-30.

## Phase 7 — studio world (branch `feat/studio-world`, 2026-12-01)
Fynn: "build all the other stuff now … for the astronomy window … the skills picked up". Source: résumé PDF
(2026-12-01, read locally; the PDF and phone number are NOT in the repo).
- **Night window** (scene object `window` on the right wall → `skills/#sky`, `src/components/SkyWindow.astro`,
  `src/data/sky.ts`): five constellations of résumé skills; each star names where it was picked up (timeline ids;
  a source renders only if that entry is public in the edition, stars without one are dropped). No levels.
- **Synth keys** (`about/#next`, `SynthKeys.astro`): 2-octave Web Audio keyboard, 4 original presets, chord readout,
  computer keys, octave shift. AudioContext is created only inside a key press. Nothing recorded.
- **Idea board** (scene `board` easel by the booth → `about/#ideas`, `src/data/ideas.ts`): stage-tagged cards
  (Concept / Planned / Building / Curiosity). ESG synthetic-data idea is review-only.
- **Listening shelf** (scene `shelf` = crate on the cabinet → `about/#shelf`): family sleeves moved off the screen.
  Sleeves become Spotify links only for URLs Fynn approves (`music.playlists`, empty).
- **Avion terminal** (scene `terminal` laptop on the cabinet → `projects/avion/#terminal`, `src/data/avionTerminal.ts`):
  prewritten answers from the approved Avion page only, status-tagged; `route` is a labelled scripted
  illustration; no network, model or tool access (tested). No-JS `<details>` carries every answer.
- **Résumé content (approved by Fynn 2026-12-01, all four groups):** Syntracts + Jasmine plaques, Bloomberg ESG and Landover
  Hills timeline entries and project-page updates (résumé dates differ from earlier sources: ESG Jan 2025 – Jan 2026).
- Approved 2026-12-01: internships, Bloomberg ESG + Landover capstone (team projects, not employment), Dean's List +
  College Park Scholars, résumé numbers (ESG 60→<1 min, 80+ assignments, 250+31 tests, 3,058 chunks, 12 checks),
  email + LinkedIn + résumé PDF as-is (`public/files/fynn-anderson-resume.pdf`, includes phone/town by Fynn's choice),
  five Spotify playlists (si/pt tokens stripped). Case-competition projections stay omitted (not offered).
- Fixed: entrance `.shelf` class leaked onto the new shelf section → renamed `.ent-shelf`.
- Playwright Chromium had been removed from the cache; reinstalled (pinned 1255).
- Acceptance: `npm run check` 0 errors · `npm run check:public` OK (JS 16.1 KB, CSS 16.4 KB gz) · `npm test` 98/98 after
  test updates · visual check 1440×900 and 375×812.

## Phase 6b — DAW session timeline (branch `feat/daw-timeline`, 2026-12-01)
- [x] Fynn approved for public (2026-12-01, titles/orgs/dates only, no duties): Syntracts BA Intern May–Aug 2025,
      Jasmine Energy Data Analyst Intern May–Aug 2024, Resident Assistant Jun 2023–May 2025, Front Desk Assistant
      Jan 2023–Jun 2024, Alpha Kappa Psi Pledge Class President Feb–May 2024, College Success Scholars E-board
      Aug 2022–Jan 2024, Division I Track & Field 2022–2023, Microbiology Research Laboratory Jan–Jun 2023,
      UMD Aug 2022–May 2026. Projects shown undated.
- [x] `src/data/timeline.yaml` (gated collection `timeline`), layout in `src/lib/timeline.ts`, `DawTimeline.astro` on
      Experience: lanes with overlap rows, year ruler, NOW playhead, year-precision clips with soft edges, "Not on the
      clock" bin for undated items, inspector, lane solo, zoom 1×–3.4×, Expand (wider panel). Clips are links to
      "Timeline as a list", which holds the same facts and works without JS.
- [x] Division I record now public (2022 – 2023); UMD record shows Aug 2022 – May 2026.
- [x] Radio watchdog: if the audio clock stops advancing while "playing" (stuck/busy output device), the radio stops and
      says no sound is reaching the speakers, instead of claiming to be on air. Tested by stubbing a frozen clock.
- Verified: astro check 0; check:public OK (JS 15.9 KB, CSS 13.8 KB gz); Playwright 90/92 locally. The 2 failures are the
  playback-progress tests: this Mac's audio output was stalled during the session (AudioContext "running" at 88.2 kHz
  but currentTime frozen; reproduced with a bare page). CI (Linux) runs them before any deploy. Screenshots inspected:
  Experience 1440×900 (fit and 1.6× zoom, inspector), 375×812.
- Still excluded: Bloomberg/ESG, Landover, the not-yet-started QC assignment, every duty and metric not approved.

## Phase 6 — personal world (branch `feat/personal-world`, 2026-12-01)
- [x] Hotfix on `main` (2b132a0): removed the incorrect "long-time favorite" line (Fynn: Skittles is not a favourite).
- [x] Entrance (home, first visit only): hallway, ON AIR sign, door opens, camera pushes through, studio powers on
      (~2.6 s). Skip intro, Esc, "Explore professional portfolio" → résumé, sound opt-in checkbox (off by default).
      Hidden for returning visitors, deep links, classic view, no-JS; near-instant with reduced motion. `?intro=1` replays.
- [x] Studio FM: six stations from Fynn's music brief (After Hours 88.1, Pocket Theory 90.7, Tokyo Signal 93.4,
      Overclock 96.8, Below the Surface 101.3, The Archives 104.6 coming soon). New synth programs per style; dial with
      keyboard tuning; station grid; taste references labelled as references only; LED strip and pool follow the station.
- [x] About → "What's on the monitors" is now a screen hosted by an original illustrated character (SVG), with five
      music families from `src/data/music.ts`. No playlist links published.
- [x] Avion handoff: `handoffs/outbox/2026-12-01-studio-fm-stations.md`.
- Verified: astro check 0 errors; check:public OK (JS 15.9 KB, CSS 12.5 KB gz); Playwright 89/89, 4 clean desktop re-runs after fixing an intermittent 320 px overflow (3D scene escaping its container; `contain: paint` on the stage)
  (new: entrance ×6, Studio FM dial/lighting, dock below the top bar at 3 laptop sizes); screenshots at 1440×900 and
  375×812 inspected (entrance, entrance sequence frames, radio on Overclock, About music screen).
- Deferred (needs Fynn): DAW career timeline (needs approved dates), astronomy window, playable keyboard, idea board,
  Avion terminal, listening shelf with approved Spotify links.

## Personal notes + inventory pass (branch `content/personal-notes`, 2026-11-30)
- [x] Studio monitors → About `#music` "What's on the monitors" (Korean EDM to R&B, from Fynn's chat request).
- [x] Synth → About `#next` "Next session": a planned FL Studio automation agent, stated as not started.
- [x] Sections can point the camera at their own object (`data-studio-obj`); deep links and refresh keep it.
- [x] About opens with Fynn's approved public profile copy (`profile.bio`, from the 2026-11-30 experience inventory).
- [x] Records: TA summary uses the approved copy (40+ students, two courses); SECU wording aligned; Vestas date
      removed (inventory: sources conflict).
- [x] Studio map on the home card lists Monitors and Synth.
- Verified: `npm run check` 0 errors; `check:public` OK; Playwright 81 (one flaky 320 px responsive run passed on
  re-run); screenshots of `/`, `/about/#music`, `/about/#next` at 1440×900 and `/about/` at 375×812 inspected.
- **Kept out of the repo on purpose (public repo):** inventory entries still pending — Syntracts and Jasmine
  internships, ESG/Bloomberg naming and metric, Landover ownership, front desk / RA, leadership, lab work, the
  not-yet-started QC assignment — and every private evidence link. Add each only after Fynn approves its wording.

## Phase 4 — done (branch `feat/phase4-qa`)
- [x] Screenshot sweep (11 routes × 6 viewports) inspected by eye; 6 findings fixed (Q1–Q6 in `docs/QA_REPORT.md`).
- [x] New tests: public edition (served under its own base path), 5 responsive sizes incl. landscape with a
      Résumé-visibility check, stacked layout on short screens, back/forward/refresh camera state. 77/77 pass.
- [x] Review packet for Avion: `handoffs/outbox/2026-11-30-review-packet-phase4.md`.
- Note: the machine's disk filled during QA (ENOSPC); build output is regenerated and was cleaned up.

## Phase 3 — done (merged to `main`)
- [x] Station `tracks` schema mirroring Avion's metadata; build rejects tracks without both approvals or over budget.
- [x] Engine plays cleared files: lazy fetch after Play, decode, frame-accurate loops, ≤ 2 buffers, fades, honest
      per-track and per-station errors, pause and resume, persists across navigation. Synth stations unchanged.
- [x] `npm run audio:import` for Avion deliveries (dry-run tested: unapproved track refused, approved one produces YAML).
- [x] `scripts/check-audio.mjs` in `check:public`: size and checksum match, no unlisted audio in `public/`,
      cover images exist.
- [x] Optional approved cover images (`cover.image`) with code-drawn fallback, on pages and wall sleeves.
- [x] Tests: 61 passed (4 new file-playback tests using a generated WAV via route interception).
- Budget: JS 14.1 KB gz, CSS 9.0 KB gz.
- Not done (blocked on deliveries): real tracks (none approved), final cover art (none approved).
  Environmental room tone is not added: the dev signal's vinyl crackle already covers it, and more ambient sound
  would compete with the music.

## Phase 2 — done (merged to `main`)
- [x] Scene polish: hover lift away from each surface, album sleeve pulled off the ledge on its page, spotlight
      (rest of room dims when an object is framed), booth glass and floor spill warm up on About, desk faders glide.
- [x] Deep links: `experience/#rec-<id>` frames that record; list titles re-frame without leaving the page
      (handles the router's pushState, back and forward).
- [x] Home "studio map": six links that light up and label their object; the radio item opens the dock.
      On phones it provides large tap targets under the scene.
- [x] Personal archive as an evidence-gated `archive` collection (music, interests, education, athletics, why).
- [x] Page slide transition (desktop, motion allowed); scene and radio persist.
- [x] A19 axe scan on all 10 routes: 0 serious or critical. A18 budget: JS 13.1 KB gz, CSS 8.9 KB gz (limits 60 and 40).
- [x] Fixed: turntable `.vinyl` class collided with the experience-list record icons.
- Tests: 57 passed (desktop + Pixel 7). `check:public` OK.
- Preview: `node scripts/serve-static.mjs dist / 4323` after `npm run build:review` (the in-app preview config still
  points at the old folder; Astro 7 preview runs as a single background process per project).

## Phase 1 — done
- [x] Astro 7.4.13 static app, TS strict, `trailingSlash: always`, env-driven `SITE_URL` / `BASE_PATH` / `OUT_DIR`.
- [x] Content collections with an evidence gate: public entries need evidence IDs + `approvedBy: fynn` + date or
      the build fails. Two editions: **public** (`npm run build`, approved only; currently none) and **review**
      (`build:review`, drafts with banner, open gates and evidence IDs).
- [x] Draft content from Avion's handoff (validated 9 files / 19 routing rows / 17 IDs): 6 albums (StudyRoom, Avion,
      CareerOS substantial; ESG and Municipal minimal and gated; Beyond the Track placeholder) and 7 records.
      Status vocabulary preserved (implemented / verified historically / experimental). Excluded claims honoured.
- [x] Routes: `/`, `/projects/`, `/projects/<slug>/`, `/experience/`, `/skills/`, `/about/`, `/resume/`, `/contact/`, 404.
- [x] Scene rendered to static HTML at build time; every hotspot is a real link (works without JS).
      JS adds camera dolly, parallax, tooltips, SOLO highlighting and audio-reactive details.
- [x] Persistent scene + radio across client-side navigation (`<ClientRouter>` + `transition:persist` on the elements).
- [x] Classic view toggle (same pages, no scene), remembered.
- [x] Playwright: 43 tests (desktop + Pixel 7) on the production review build under `/studio-test/`.
- [x] CI workflow: check → public build + leak scan → tests. Deploy job present but OFF (`vars.PAGES_ENABLED`).
- [x] Audio contract acknowledged for Avion (`handoffs/outbox/2026-11-30-audio-contract-ack.md`).

## Phase 1 — verification evidence
| Check | Implemented | Automated | Visual (screenshots inspected) | Deployed | Live |
|---|---|---|---|---|---|
| Routes, pro bar, base-path links, 404, link resolution | ✅ | ✅ | ✅ | — | — |
| Scene links named; click → camera + case study; keyboard; Esc | ✅ | ✅ | ✅ 1440×900 | — | — |
| Solo highlights scene | ✅ | ✅ | ✅ | — | — |
| Radio: silent start, real progress, persists across 2 navigations | ✅ | ✅ | ✅ | — | — |
| Dock closes (✕ / Esc / outside click); Archives "Coming soon" | ✅ | ✅ | — | — | — |
| No-JS rendering; reduced motion → instant camera | ✅ | ✅ | — | — | — |
| No horizontal overflow at 320/390/768; mobile layout | ✅ | ✅ | ✅ 375×812 | — | — |
| Public build leaks no drafts | ✅ | ✅ (`check:public`) | — | — | — |
| Not done: axe scan, Lighthouse/perf, real iOS Safari, listening on speakers | | | | | |

## Blockers / needs Fynn
1. **Pick a permanent folder for the repo.**
2. Approve content per entry (see open gates on each review page). Until then the public build has no case studies.
3. Public email, GitHub and LinkedIn URLs; approved résumé PDF.
4. User site vs project site → `BASE_PATH`; create the GitHub repo (private first) when ready.
5. Beyond the Track story; Division I details.
6. Final cover artwork source (code-drawn concept covers in use).

## Next actionable tasks
1. Move repo → create private GitHub repo → push → confirm CI green.
2. Add `@axe-core/playwright` scan (A19) and a perf budget check (A18).
3. File-based radio stations per the agreed audio contract (ready for Avion's first approved track).
4. Personal archive content with Fynn; résumé PDF pipeline.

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
