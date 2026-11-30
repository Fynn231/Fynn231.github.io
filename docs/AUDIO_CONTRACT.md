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
Directory: `public/audio/<station-id>/<asset_id>.mp3` (+ `<asset_id>.json` metadata per Avion's schema).
MP3 ≤ 160 kbps, 44.1 kHz stereo, ≤ 150 s; starting loudness about **−20 LUFS integrated, true peak ≤ −2 dBTP**
measured on the delivered file; loop points as frame counts. Opus only with measured benefit.
Engine: fetch after first Play → `decodeAudioData` → `AudioBufferSourceNode` (loopStart/loopEnd), ≤ 2 decoded
buffers held. Agreed with Avion on 2026-11-30 (`handoffs/outbox/2026-11-30-audio-contract-ack.md`).

Manifest (planned; today `src/data/stations.yaml` holds station metadata only):
```yaml
id: lounge                 # lounge | after | archives | focus
name: The Lounge
description: Melodic instrumental hip-hop.
tracks:
  - slug: walnut-hours
    title: Walnut Hours
    artist: Fynn Anderson & Avion   # truthful credit
    duration: 142.6                 # seconds
    sources:
      - { src: audio/lounge/studio-lounge-walnut-hours-v1.mp3, type: audio/mpeg }
    artwork: art/radio/lounge.webp  # optional
    clearance:
      origin: original | licensed | public-domain | cc
      licence: "All rights reserved, Fynn Anderson"   # or exact licence + URL
      evidence: EV-0101
      approvedBy: fynn
```
Build-time check rejects any track without `clearance.approvedBy` and an allowed `origin`, or whose Avion
metadata lacks `public_hosting_approved: true` and `human_listening_approved: true`.

## External listening (e.g. "Skittles" by JK Beats)
Commercial tracks are **never** hosted. They may appear only as an outbound link or an official embed
(Spotify/YouTube/SoundCloud) loaded on click, labelled as external, and excluded from the persistent player.

## Development audio
Until cleared assets exist, the prototype and dev builds use a **procedural Web Audio synth** (original,
generated in-browser) labelled "Dev signal — synthesized". It is clearly distinguished from real tracks.
