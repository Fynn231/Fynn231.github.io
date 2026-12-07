---
title: encore
catalog: FA-007
order: 1.5
collection: discography
tagline: My whole Spotify listening history as stats, stories and games, running entirely on your own device.
genre: [Software, Data, Music]
status: active
statusNote: Live, with a no-account demo
role: Product direction and AI-assisted engineering
stack: [Python (standard library), SQLite, JavaScript, HTML, CSS, IndexedDB, Spotify Web API (PKCE)]
channels: [swe, data, product]
attribution: I led product direction; implementation was AI-assisted. Spotify is a trademark of Spotify AB; encore is not affiliated with it.
cover: { alt: "A vinyl record over a glowing grid of listening-time squares, like a heatmap at night.", credit: "Original cover art, drawn in code for this site", licence: "Original" }
visibility: public
approvedBy: fynn
approvedOn: 2026-12-03
evidence: [encore-readme-2026-12-04, encore-live-2026-12-03]
screensNote: From the no-account demo. It's sample data, not my own listening.
screens:
  - { file: encore-dashboard, alt: "encore dashboard with last played song, minutes listened, streams, streak and skip rate", caption: "Dashboard: any time range, compared with the one before" }
  - { file: encore-heatmaps, alt: "encore heatmaps of listening by weekday and hour, and for every day of the past year", caption: "When you listen, by the hour and across the year" }
  - { file: encore-play, alt: "encore Play mode, a crate of eight illustrated record sleeves", caption: "Play mode: your history as a crate of records" }
  - { file: encore-listener-card, alt: "encore Listener Card titled Faithful Looper with a radar chart and trait scores", caption: "Listener Card: a collectible built from your habits" }
links:
  - { label: 'Try the live demo', href: 'https://fynn231.github.io/encore/', kind: demo }
  - { label: 'Source code on GitHub', href: 'https://github.com/Fynn231/encore', kind: repo }
openGates: []
---

## The concept
A personal stats.fm. encore keeps every song I play in a local database and turns it into a dashboard, a story about any stretch of time, and a handful of games built from my own listening.

## The problem
Spotify shows you a year-end recap once a year, and the live API only remembers your last 50 plays. I wanted my entire history, every day, without handing it to another company's servers.

## The architecture
- **Implemented:** a Python server that uses only the standard library: no dependencies beyond the Python that ships with macOS. It signs in with Spotify using PKCE (no client secret), syncs new plays every 2 minutes into SQLite, and can run at login.
- **Implemented:** imports Spotify's full Extended Streaming History export. Imports are de-duplicated, an export play replaces an overlapping live-synced one because it carries exact listening time, skips and device, and IP addresses and private-session flags are never stored.
- **Implemented:** a dashboard with time ranges and period-over-period change, top artists, tracks and albums with rank movement, a weekday × hour heatmap, a daily calendar, insights (discoveries, songs on repeat, forgotten favourites, skip habits), artist and track pages, and ⌘K search.
- **Implemented:** **Play mode.** *Liner Notes* plays any period back as a vinyl record with credits and a hidden track; *Discography* splits my history into eras automatically; *Head to Head*, *Time Machine* and a collectible *Listener Card*.
- **Implemented:** a friends version that runs entirely in the browser. Someone drops in their own export and it's analysed and stored on their device (IndexedDB), works offline, and can be deleted from the menu. Nothing is uploaded.

## The challenges
Merging two imperfect sources (a live API that only sees 50 plays, and a slow but complete export) into one honest timeline without double-counting, and keeping private data private by design rather than by policy.

## The results
- Live on GitHub Pages, with a demo mode so anyone can explore it without a Spotify account.

## What's next
More Play mode games and polish from friends using the browser version.
