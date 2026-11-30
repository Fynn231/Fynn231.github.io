# Release & deployment

## Hosting
GitHub Pages via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`). No paid services.
- User site (`<user>.github.io` repo) → `base: '/'`.
- Project site (e.g. `portfolio-studio` repo) → `base: '/portfolio-studio'`. All internal links and assets
  must go through `import.meta.env.BASE_URL`; Playwright runs against a preview with the same base.

## Pipeline (`.github/workflows/ci.yml`, Phase 1)
1. `npm ci` → `npm run check` → `npm run build` → `npx playwright install --with-deps chromium` → `npm test`.
2. On `main`, upload `dist/` as Pages artifact.
3. `deploy` job uses the `github-pages` environment with **required reviewer = Fynn** until launch approval.

## Pre-publication checklist (requires Fynn)
- [ ] Repo visibility change approved (private → public).
- [ ] Every public content entry approved; no `draft`/pending text in `dist/` (`grep -ri "pending" dist` = 0).
- [ ] Résumé PDF approved, metadata stripped (`exiftool -all= resume.pdf`).
- [ ] Audio + artwork clearance recorded.
- [ ] `RELEASE_ACCEPTANCE.md` completed.

## After deploy
- Run `LIVE_URL=https://fynn231.github.io/ npx playwright test --project public`.
- Record in `docs/TRACKER.md`: deployed URL, commit SHA, workflow run URL, date, known limitations.

## Rollback
Re-run the deploy workflow on the previous good commit (`gh workflow run deploy.yml --ref <sha>`).
