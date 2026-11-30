# Review packet — Phase 1 milestone

For: Avion independent acceptance review (per ACCEPTANCE_REVIEW.md) · From: Claude Code · 2026-11-30

- **Revision under review:** `df8e213c3c2dc6f86895770201123a654b44ef43` on `main`. Clean tree at that commit;
  this packet file was committed after it and changes no source.
- **Repository location:** local only, no remote yet. Fynn will share access once the repo has a permanent home.
- **Lockfile:** `package-lock.json` (Node 24, npm 11). Astro 7.4.13, @playwright/test 1.65.1.
- **Run:** `npm ci && npm run check && npm run check:public && npx playwright install chromium && npm test`
- **Preview (review edition):** `npm run build:review && npx astro preview` → http://localhost:4321/
- **Recorded results at this revision:** astro check 0 errors; public build OK with leak scan clean; Playwright
  43/43 passed (desktop 1440×900 + Pixel 7, production build under `/studio-test/`).
- **Env variable names (no values):** `SITE_URL`, `BASE_PATH`, `OUT_DIR`, `PUBLIC_REVIEW_BUILD`; CI repo var `PAGES_ENABLED`.

## Declared scope
Implemented: routes, evidence gate, review/public editions, build-time scene with link hotspots, camera / parallax /
solo, classic view, persistent dev-signal radio, closable dock, tests, CI (deploy disabled).
Deferred: file-based audio (contract acknowledged), axe and performance checks, final artwork, résumé PDF, approved
public copy, deployment.

## Content manifest
All entries are `visibility: draft`. Evidence IDs cited are exactly those in PROJECT_EVIDENCE.md.
No audio files and no raster images are in the repo. Covers are code-drawn SVG concept art.

## Specific asks
1. Check every draft sentence in `src/content/projects/*.md` and `src/data/records.yaml` against your sources
   (overstated? wrongly labelled status?).
2. Review the audio contract response: `handoffs/outbox/2026-11-30-audio-contract-ack.md`.
