---
title: Avion
catalog: FA-002
order: 2
collection: discography
tagline: A personal AI operating layer with persistent context, tools and evidence-backed verification.
genre: [AI, Agent orchestration, Systems]
status: active
statusNote: In active development
role: Operating design and AI-assisted customization
stack: [Hermes Agent, Python, Local STT/TTS]
channels: [ai, auto, swe]
attribution: Built on Hermes Agent by Nous Research. I designed Avion's operating layer and customized it with AI assistance; Hermes and third-party providers are not my work.
cover: { alt: "Fine white geometric lines converging on nested, rotating squares around a glowing core.", credit: "Original cover art, drawn in code for this site", licence: "Original" }
visibility: public
approvedBy: fynn
approvedOn: 2026-11-30
links:
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/Avion', kind: repo }
evidence: [S04, S05, S06, S07, S08]
openGates:
  - Approve assistant identity and how much architecture to show
  - Decide whether to name the model and provider chain
  - Screenshots without private prompts, memory, logs or account configuration
---

## The concept
A personal AI operating layer built on Hermes that combines persistent project context, tool execution, task-scoped coordination and evidence-backed verification.

## The problem
General-purpose assistants forget context between sessions, and they can't tell "I did it" apart from "I checked that it worked". Avion is built to keep that context and to show its evidence.

## The architecture
- **Implemented:** a portable control-plane repository with skills, authority, source-preservation and recovery procedures, a deterministic task-complexity upgrade and bounded notification retries.
- **Configuration verified (30 Nov 2026):** an ordered fallback chain for the main agent and an identical chain for delegated workers. This is configuration, not proof that a provider is available or that money is saved.
- **Résumé-reported:** knowledge retrieval over message history indexed in SQLite.
- **Verified historically:** a local verification runner records pinned sources and policies, real exits and output, rejects stale inputs and handles timeouts and cleanup, all in an isolated worktree.

## The challenges
Making verification honest: separating "configured" from "working", and historical results from current ones. Everything Avion reports carries the date and scope it applies to.

## The results
- **Observed (16 Nov 2026):** local speech-to-text and text-to-speech worked end-to-end: dictation in, spoken reply out, music paused automatically.
- **Experimental:** a least-privilege note reader and session-scoped tool-access components passed 12 bounded checks and two independent reviews. They are not activated yet.

## What's next
Reliable restricted voice turns, task cancellation, a mobile experience, storage reliability and broader verified routing.
