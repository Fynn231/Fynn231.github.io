# Audio asset integration contract (Studio Radio)

## Player responsibilities (Claude Code)
- One persistent `AudioController` per tab; UI islands subscribe to it. Survives internal navigation via
  Astro `<ClientRouter />` + `transition:persist="radio"`.
- States: `idle` → `loading` → `playing` ⇄ `paused`; `error` (per track) and `unavailable` (station empty /
  browser cannot decode). The UI shows the **actual** state from media events (`playing`, `pause`,
  `waiting`, `error`), never an optimistic one.
- No audible autoplay. First play requires a user gesture. Volume default 0.65, remembered in `localStorage`.
- Controls: play/pause, prev/next, station select, seek/progress, volume, mute. All are native buttons /
  range inputs with labels; keyboard: Space (when focused), ←/→ seek, M mute.
- Visualisation from a Web Audio `AnalyserNode`; when unsupported or reduced-motion, show a static meter.
- Failure: skip to next track after an `error`; if every track in a station fails → station `unavailable`
  with a clear message. Never loop infinite retries.
- Media Session API metadata (title, artist, artwork) for lock-screen controls on mobile.

## Asset deliverables (Avion or other approved source)
Directory: `public/audio/<station-id>/<track-slug>.{m4a,ogg}` (AAC 192 kbps + Opus 128 kbps fallback),
loudness **-16 LUFS integrated, -1 dBTP**, 44.1 kHz, seamless loop points optional.

Manifest: `src/content/stations/<station-id>.yaml`
```yaml
id: lounge                 # lounge | after-hours | archives | deep-focus
name: The Lounge
description: Melodic instrumental hip-hop.
tracks:
  - slug: walnut-hours
    title: Walnut Hours
    artist: Fynn Anderson & Avion   # truthful credit
    duration: 142.6                 # seconds
    sources:
      - { src: audio/lounge/walnut-hours.m4a, type: audio/mp4 }
      - { src: audio/lounge/walnut-hours.ogg, type: audio/ogg }
    artwork: art/radio/lounge.webp  # optional
    clearance:
      origin: original | licensed | public-domain | cc
      licence: "All rights reserved, Fynn Anderson"   # or exact licence + URL
      evidence: EV-0101
      approvedBy: fynn
```
Build-time check rejects any track without `clearance.approvedBy` and an allowed `origin`.

## External listening (e.g. "Skittles" by JK Beats)
Commercial tracks are **never** hosted. They may appear only as an outbound link or an official embed
(Spotify/YouTube/SoundCloud) loaded on click, labelled as external, and excluded from the persistent player.

## Development audio
Until cleared assets exist, the prototype and dev builds use a **procedural Web Audio synth** (original,
generated in-browser) labelled "Dev signal — synthesized". It is clearly distinguished from real tracks.
