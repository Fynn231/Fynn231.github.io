# AGENTS.md — who does what in this repository

## Roles
| Agent | Role | Owns | Must not |
|---|---|---|---|
| **Claude Code** (primary) | Implementation owner, frontend architect | All code, build, CI, docs in this repo | Touch other repos; assume access to Avion memory/tools |
| **Avion** (Hermes ecosystem) | Supporting specialist | Evidence packages, truthful copy drafts, original soundtrack, artwork deliverables (if produced), independent acceptance reviews | Push to a branch another agent is working on; commit private evidence |
| **Fynn** | Creative director, approver | Aesthetic decisions, content approval, publication approval | — |

Avion is **optional** for running or developing the site. Nothing in the build, tests or runtime may depend
on Avion being reachable.

## How agents communicate
Only through explicit artefacts — never shared memory or credentials:
- Inbound deliverables land in `handoffs/inbox/<date>-<kind>-<slug>/` (public-safe material only) using the
  templates in `docs/handoffs/`. Private evidence stays **outside** this repo
  (recommended: `~/Developer/portfolio-studio-private/`), referenced by ID only.
- Outbound requests and review packages go in `handoffs/outbox/`.
- Every handoff has a manifest (`MANIFEST.md`) stating source, licence/clearance, approval status, checksum list.

## Branch & file discipline
- `main` is protected by convention: changes arrive via short-lived branches (`feat/…`, `content/…`, `audio/…`, `review/…`).
- One writer per branch. Avion works on `content/*`, `audio/*` or `review/*` branches only and never edits
  `src/components/**`, `src/scenes/**` or CI unless a task explicitly assigns it.
- Content changes touch `src/content/**` and `public/audio|art/**` only.

## Definition of done for any agent task
1. Change matches `docs/ACCEPTANCE.md` criteria it claims.
2. `npm run check && npm run build && npm test` pass (from Phase 1 on).
3. `docs/TRACKER.md` updated with revision and evidence.
4. No unverified claim reaches a public page.
