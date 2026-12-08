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
stack: [React, TypeScript, Vite, Node.js, Socket.IO, Supabase, Docker, Render, Playwright, GitHub Actions]
channels: [swe, product]
attribution: I led product direction; implementation and review were AI-assisted. Libraries and frameworks belong to their authors.
cover: { alt: "A moonlit reading room: rain on a tall window, an open book and a warm desk lamp.", credit: "Original cover art, drawn in code for this site", licence: "Original" }
visibility: public
approvedBy: fynn
approvedOn: 2026-12-03
links:
  - { label: 'Try the live app', href: 'https://studyroom-xbro.onrender.com', kind: demo }
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/StudyRoom/tree/production', kind: repo }
evidence: [S01, S02, S03, studyroom-handoff-2026-12-03, studyroom-guest-capture-2026-12-07]
screensNote: From the live app in guest mode (no account needed; the free host can take a few seconds to wake). The study goal shown is a sample.
screens:
  - { file: studyroom-focus, alt: "StudyRoom focus timer over an illustrated greenhouse at dusk, with study methods below", caption: "Focus: a timer inside an animated room, with eight study methods" }
  - { file: studyroom-plan, alt: "StudyRoom planning page with a study goal and a button to break it into steps", caption: "Plan: turn a goal into steps, tasks and deadlines" }
  - { file: studyroom-music, alt: "StudyRoom music page with the original soundtrack, rain and volume controls", caption: "Music: an original soundtrack with optional rain" }
  - { file: studyroom-together, alt: "StudyRoom page for solo or party study and for sharing a session with a class", caption: "Together: study rooms, and sessions you can share as a link" }
openGates:
  - Approve title and narrative
  - Confirm music rights
  - Decide whether to show historical test counts
---

## The concept
A calm, private-first study workspace: a focus timer, editable study plans, original ambient music, animated rooms, and optional shared study rooms with a synced clock. You sit down to a deliberate session instead of opening yet another dashboard tab.

## The problem
Productivity tools tend to feel like spreadsheets, and studying with friends online usually means sharing more than you meant to. StudyRoom treats focus as a place you go to, and keeps your notes and plans private even when you study together.

## The architecture
- **Implemented:** a React + TypeScript + Vite client and a Node / Socket.IO server. Supabase handles sign-in and session checks.
- **Implemented:** **Party rooms.** Your personal clock and the room's shared clock are separate. Rooms stay in sync over Socket.IO, the host can lock the room or remove members, and dropped connections reconnect. Notes and plans are never broadcast to the room: joining, starting and sharing are always explicit.
- **Implemented:** **Planning without lock-in.** Plans with editable, reorderable steps, explicit note imports, and a deterministic scheduler that works from deadlines, effort, availability and breaks. AI wording polish is optional, never required.
- **Implemented:** six destinations (Study, Plan, Music, Together, Progress, Guide) with an optional walkthrough; 10 appearance presets plus custom gradients, and 12 "LOCKED IN" focus atmospheres; a separate, optional Manifest V3 browser extension that blocks distracting sites.
- **Implemented music:** *Wind over the Reading Terrace*, an original AI-assisted composition written as an explicit 48-bar score (6/8, 72 BPM, 120 s, seven sampled-instrument parts) and rendered reproducibly. The rain is synthesized separately. It is not a live recording.
- **Delivery:** Docker on Render, deployed automatically only after GitHub Actions passes format, typecheck, unit tests and the Playwright browser suite.

## The challenges
- **Green tests aren't the same as correct.** The site blocker's first design passed its tests, but review reproduced rules that got stranded after a session ended. I rejected it and redesigned around finite, pre-armed expiry and retry, rules scoped to each session, and explicit fail-open behaviour when the state is uncertain.
- Keeping a rich, animated environment calm instead of distracting, across six screen sizes from a 1440 px desktop down to a 325 px phone, with reduced-motion support.
- Making the soundtrack reproducible byte-for-byte from its score rather than a one-off export.

## The results
- **Verified historically:** at the 5 November 2026 checkpoint, 250 unit tests and 31 browser tests passed, along with typecheck, build and format checks, and the soundtrack reproduced byte-identically.
- **Verified historically:** the appearance and motion release passed 325 unit tests and 69 browser tests across six screen sizes, then shipped through CI to the hosted app.
- Each checkpoint describes that exact version of the code, not later changes.

## What's next
Finishing an unreleased appearance repair, signed-in testing of the hosted app on real devices, and completing the optional remembered Spotify connection, which is only partly wired.
