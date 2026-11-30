# Handoff contracts (Claude Code ⇄ Avion ⇄ Fynn)

All exchanges are files. No shared memory, credentials, or live tool access is assumed.
Templates: `docs/handoffs/*.md`. Inbound folder: `handoffs/inbox/`, outbound: `handoffs/outbox/`.
Private material never enters this repo — only IDs and public-safe derivatives.

| Contract | Producer → Consumer | Template | Gate |
|---|---|---|---|
| Project evidence package | Avion → Claude | `handoffs/EVIDENCE_PACKAGE.md` | Fynn approves public-safe items |
| Music assets & metadata | Avion → Claude | `handoffs/MUSIC_DELIVERY.md` | Clearance + loudness spec (`AUDIO_CONTRACT.md`) |
| Original artwork | Avion / Fynn → Claude | `handoffs/ARTWORK_DELIVERY.md` | Licence + Fynn art approval |
| Review findings | Avion → Claude | `handoffs/REVIEW_FINDINGS.md` | Claude triages; Fynn arbitrates disputes |
| Release acceptance | Claude → Avion → Fynn | `handoffs/RELEASE_ACCEPTANCE.md` | Fynn signs off before deploy |

## Concurrency
Before starting, the producer records the branch name it will write to in `docs/TRACKER.md` → "Active work".
Never two writers on one branch or overlapping paths.
