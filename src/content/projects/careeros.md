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
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/CareerOS', kind: repo }
evidence: [S09, S10, S11, S12]
openGates:
  - Approve feature copy
  - Screenshots using synthetic data only
  - Repository and live links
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
Paused while StudyRoom comes first. The direction is to turn career progression into a game with experience points and rewards. That part is experimental and not released.
