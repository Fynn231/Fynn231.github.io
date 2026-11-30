# CLAUDE.md — Portfolio Studio

Fynn Anderson's personal portfolio: an interactive 2.5D recording studio that doubles as a
professional portfolio. Premise: *my life's work is my discography; the portfolio is the studio it lives in.*

## Read first (in this order)
1. `docs/TRACKER.md` — current phase, last checkpoint, blockers, next actionable task.
2. `docs/PRODUCT_SPEC.md` — what we are building and why.
3. `docs/DESIGN_SYSTEM.md` — visual language, tokens, scene rules.
4. `docs/EVIDENCE_POLICY.md` — what may appear on the public site. **Non-negotiable.**

Other references: `docs/CONTENT_SCHEMA.md`, `docs/AUDIO_CONTRACT.md`, `docs/ACCEPTANCE.md`,
`docs/HANDOFFS.md` (+ `docs/handoffs/` templates), `docs/RELEASE.md`, `docs/REFERENCE_STUDY.md`, `docs/ART_BRIEF.md`.

## Hard rules
- Treat this repository as public from day one. Never commit `private/`, credentials, tokens, private source code
  from other projects, job-search data, or unapproved conversations.
- No invented credentials, awards, metrics, dates or affiliations. Unverified content stays out of public pages
  (see `docs/EVIDENCE_POLICY.md`). In prototypes it must be visibly labelled "pending verification".
- Do not modify StudyRoom, CareerOS, Avion, Hermes, knowledge-depot, or global agent configuration.
- No copyrighted commercial audio or unlicensed images in the repo or deployment. The radio must never claim
  a track is playing when it is not. No audible autoplay.
- No paid services, APIs, databases, auth, or recurring costs without Fynn's approval.
- Do not make repositories or content public, and do not deploy, without Fynn's explicit approval.
- The studio is an enhancement; the professional path (About, Experience, Projects, Skills, Résumé, Contact)
  must work without it — keyboard, screen reader, reduced motion, no JS for core content.

## Stack (target, Phase 1+)
Astro 7 (static output) · TypeScript · content collections with Zod schemas · CSS + CSS 3D transforms for the
2.5D scene (Three.js only if justified and documented) · Playwright · GitHub Actions · GitHub Pages
(account for `base` path in every asset/link — use `import.meta.env.BASE_URL`).

## Working conventions
- Update `docs/TRACKER.md` at every checkpoint: revision, done, blockers, acceptance commands, next task.
- Small focused changes; no speculative features or heavy dependencies.
- Verify visually in a real browser (screenshots) before claiming a UI change works; verify the production
  build, not only the dev server.
- One agent per branch/file set at a time (see `AGENTS.md`).

## Current state
Phase 1 (professional foundation) + early Phase 2/3: Astro app in `src/`, studio scene rendered at build time
(`src/lib/scene.ts`), persistent radio (`src/scripts/radio/engine.ts`). `prototype/` is the frozen Phase 0 concept.

## Commands
```bash
npm run dev            # review edition (drafts visible) at localhost:4321
npm run build          # PUBLIC edition: only approved entries
npm run build:review   # review edition (drafts, clearly marked)
npm run check          # astro check (types + content schema)
npm run check:public   # public build + leak scan
npm test               # Playwright vs production review build under /studio-test/
```
Note: Astro 7 allows one `astro preview` per project; tests use `scripts/serve-static.mjs` instead.
