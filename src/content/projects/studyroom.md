---
title: StudyRoom
catalog: FA-001
order: 1
collection: discography
tagline: An atmospheric study workspace with focus sessions, planning and original music.
genre: [Software, Productivity, Original audio]
status: active
statusNote: In active development
role: Product direction and AI-assisted engineering
stack: [React, TypeScript, Vite, Node.js, Socket.IO]
channels: [swe, product]
attribution: I led product direction; implementation and review were AI-assisted. Libraries and frameworks belong to their authors.
cover: { alt: "A moonlit reading room: rain on a tall window, an open book and a warm desk lamp.", credit: "Concept cover, code-drawn for this site", licence: "Original" }
visibility: public
approvedBy: fynn
approvedOn: 2026-11-30
links:
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/StudyRoom', kind: repo }
evidence: [S01, S02, S03]
openGates:
  - Approve title and narrative
  - Choose screenshots (no private rooms, profiles or plans) and confirm music rights
  - Decide whether to show historical test counts
  - Repository and live URLs
---

## The concept
An atmospheric study workspace that combines focus sessions, planning, original instrumental music, animated environments and opt-in shared rooms.

## The problem
Productivity tools tend to feel like spreadsheets. StudyRoom treats focus as a place you go to, so sitting down to work feels deliberate rather than like opening another tab.

## The architecture
- **Implemented:** a React + TypeScript + Vite interface with a Node / Socket.IO service and identity and session verification.
- **Implemented:** timer, intention, reflection and history; planning; six workspace destinations; an optional walkthrough; normal and "LOCKED IN" appearances.
- **Implemented:** a separate, optional Manifest V3 browser extension that blocks distracting domains.
- **Implemented music:** *Wind over the Reading Terrace*, an original AI-assisted composition written as an explicit 48-bar score (6/8, 72 BPM, 120 s, seven sampled-instrument parts) and rendered reproducibly. The rain is synthesized separately. It is not a live recording.

## The challenges
Keeping a rich, animated environment calm instead of distracting, and making the soundtrack reproducible byte-for-byte from its score rather than a one-off export.

## The results
- **Verified historically:** at the 5 November 2026 checkpoint, 250 unit tests and 31 browser tests passed, along with typecheck, build and format checks, and the soundtrack reproduced byte-identically. That checkpoint describes that tree, not later changes.

## What's next
Hosted, provider and device acceptance, finishing integrations that are partly wired (including remembered music-service connections), and final aesthetic sign-off.
