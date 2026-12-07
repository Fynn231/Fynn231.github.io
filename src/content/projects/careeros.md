---
title: CareerOS
catalog: FA-003
order: 3
collection: discography
tagline: A private career workspace from job discovery to follow-ups.
genre: [Product engineering, Career automation]
status: paused
statusNote: Paused to prioritize StudyRoom
role: Product direction and AI-assisted engineering
stack: [Next.js, TypeScript, Supabase]
channels: [swe, product, auto]
attribution: I led product direction; engineering and review were AI-assisted.
cover: { alt: "A winding stone staircase climbing through emerald haze toward a gold-lit tower.", credit: "Original cover art, drawn in code for this site", licence: "Original" }
visibility: public
approvedBy: fynn
approvedOn: 2026-11-30
links:
  - { label: 'Try the live demo', href: 'https://fynn231.github.io/CareerOS/', kind: demo }
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/CareerOS', kind: repo }
evidence: [S09, S10, S11, S12, careeros-screenshots-2026-12-03]
screensNote: From the public demo. Every role, employer and application shown is fictional.
screens:
  - { file: careeros-quest-deck, alt: "CareerOS quest deck with an illustrated Junior Cloud Developer card beside notes on fit", caption: "Quest deck: each role is a card, with notes on why it fits" }
  - { file: careeros-mission-brief, alt: "CareerOS Final bosses tab with a Backend Engineer card and its mission brief", caption: "Final bosses: stretch roles, with a practice mission" }
  - { file: careeros-party, alt: "CareerOS party screen listing three saved fictional roles", caption: "Your party: roles saved to come back to" }
  - { file: careeros-tracker, alt: "CareerOS application tracker with search, application cards and a summary by stage", caption: "Classic tracker: applications, stages and follow-ups" }
openGates:
  - Approve feature copy
---

## The concept
A private career workspace that connects real job discovery, a daily queue, résumé preparation, an evidence-aware qualification review, application tracking and follow-ups.

## The problem
Job searching is scattered across boards, documents and memory. CareerOS puts it in one place and makes each day's next step obvious.

## The architecture
- **Implemented:** a Next.js + TypeScript + Supabase workspace with bounded discovery from Greenhouse and Lever boards, a Today queue, a private PDF/DOCX résumé library, source-aware preparation, a transient qualification review, owner preferences, contacts and follow-ups, and JSON export.

## The challenges
Keeping a career tool honest. A qualification review should point to evidence instead of flattering, and nothing should look like an application was sent when it wasn't.

## The results
- **Verified historically (21 and 26 Oct 2026):** signed-in end-to-end checks covered create/update/delete, follow-ups, contacts, reloads, a real provider refresh, and the full Discovery → Today → Prepare → internally marked "Applied" → tracker flow. Synthetic test data was cleaned up afterwards. No real employer applications were involved.

## What's next
Paused while StudyRoom comes first. The direction is to turn career progression into a game. The demo's quest deck is an early look; experience points and rewards are experimental and not released.
