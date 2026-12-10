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
The deploy lives in `.github/workflows/ci.yml` and only runs for `refs/heads/main`, so a dispatch on an
older SHA or branch tests but never deploys. main is protected (PR required, `test` must pass, admins
included), so roll back with a revert PR; merging it redeploys:

    git switch -c revert-<bad-sha> origin/main && git revert --no-edit <bad-sha>
    git push -u origin HEAD && gh pr create --fill
    gh pr checks --watch && gh pr merge --squash

Then run the After-deploy smoke test. Find the last known-good release with
`gh api repos/Fynn231/Fynn231.github.io/deployments -q '.[0:5][]|"\(.sha[0:7]) \(.created_at)"'`
and check its CI run passed.

## Known deploy failures
- **"No artifacts named github-pages were found"** right after a successful upload (2026-12-08, e6bc49b,
  run 48038257042 attempt 1). GitHub's artifact API had not caught up. A transient on GitHub's side, not the build.
- **"Multiple artifacts named github-pages"** after "Re-run failed jobs" on that run (attempt 2): the
  re-run uploaded a second artifact under the same name. Fixed 2026-12-09: the artifact name now carries
  `github.run_attempt`, so re-running failed jobs is safe. Before that fix, the way out was a fresh
  `gh workflow run ci.yml --ref main`.
