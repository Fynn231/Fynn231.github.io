# Project evidence & approval policy

The site is a job-search tool. One fabricated or inflated claim costs more than any visual polish gains.

## Rules
1. **No claim without evidence.** Every factual statement on a public page (role, dates, technologies,
   metrics, outcomes, awards, credentials, collaborators) must cite an evidence ID with status `verified`.
2. **No invention to fill space.** Missing evidence → omit the claim, or keep the entry `visibility: draft`.
   Never substitute plausible-sounding numbers.
3. **Approval before publication.** Fynn approves each public entry (`approvedBy: fynn`, `approvedOn`).
   Screenshots, documents, the résumé PDF, audio and artwork each need explicit public-distribution approval.
4. **Private stays private.** Evidence files (code excerpts, emails, grades, internal docs) live outside this
   repository — recommended `~/Developer/portfolio-studio-private/evidence/`. The repo only stores IDs.
5. **Third parties.** Name collaborators, clients (e.g. Bloomberg, Landover Hills) or employers only in ways
   that are factual and non-confidential; confirm no NDA or client restriction. Use descriptive phrasing
   ("ESG equity research consulting project using Bloomberg data") rather than implied endorsement.
6. **Metaphor ≠ claim.** Framed records/plaques are styling. Never label anything "gold", "platinum",
   "certified" (music sense) or imply music-industry recognition.

## Evidence register (private) — one row per item
| Field | Example |
|---|---|
| `id` | `EV-0007` |
| `subject` | `careeros` |
| `claim` | "Built X using Y" |
| `source` | path / URL in private store, commit SHA, credential URL |
| `public_safe` | yes / no / redact |
| `status` | `unverified` · `verified` · `rejected` |
| `verified_by` / `on` | `avion-review` / `2026-12-02` |

## Status of candidate content (as of 2026-11-30)
Everything listed in the brief is **unverified** until an evidence package arrives:
StudyRoom, Avion, CareerOS, Bloomberg ESG project, Landover Hills integration, Beyond the Track;
UMD education, AWS Certified Developer – Associate, CompTIA Security+, TA role, case competitions,
professional/leadership experience, Division I athletics. The prototype shows these with a visible
"pending verification" label and generic placeholder track text only.
