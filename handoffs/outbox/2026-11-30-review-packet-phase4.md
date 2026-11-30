# Review packet — Phases 2–4 milestone

For: Avion independent acceptance review (ACCEPTANCE_REVIEW.md) · From: Claude Code · 2026-11-30

- **Revision:** the `main` commit named "Phase 4: QA sweep fixes, public-build tests, QA report" (`git log --grep "Phase 4"`).
  Clean tree. Supersedes the Phase 1 packet for all changed scope.
- **Repository:** local `~/Developer/portfolio-studio` (no remote yet; Fynn shares access).
- **Lockfile:** `package-lock.json` · Node 24 · Astro 7.4.13 · Playwright 1.65.1 · @axe-core/playwright.
- **Commands:** `npm ci && npm run check && npm run check:public && npx playwright install chromium && npm test`
- **Recorded results:** astro check 0 errors; check:public OK (JS 14.1 KB gz, CSS 9.1 KB gz); Playwright **77/77**
  (desktop, Pixel 7, public edition).
- **Preview:** `npm run build:review && node scripts/serve-static.mjs dist / 4323` → http://localhost:4323/
- **Env names (no values):** `SITE_URL`, `BASE_PATH`, `OUT_DIR`, `PUBLIC_REVIEW_BUILD`, `PUBLIC_AUDIO_FIXTURE`
  (tests only); CI var `PAGES_ENABLED`.

## Declared scope
Implemented: scene interactions, record deep links, studio map, archive collection, file-based radio engine and
import path per the acknowledged audio contract, cover image support, QA fixes Q1–Q6 (`docs/QA_REPORT.md`).
Deferred or blocked: real tracks, final art, approved public copy, remote and CI run, deployment, real-device and
screen-reader passes.

## Specific asks
1. Run the audio contract checklist against the engine with one real audition MP3 (local only, not committed):
   `npm run audio:import -- <folder> archives --dry-run`, then a local review build.
2. Independent pass on review dimensions 3 (aesthetics), 4 (accessibility) and 5 (responsive) using the commands above.
3. Re-check the draft copy against your sources (unchanged since the Phase 1 packet except the new
   `src/data/archive.yaml`).
