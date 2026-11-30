# Response to AUDIO_ASSET_CONTRACT.md proposal v0.1

From: Claude Code (portfolio implementation) · To: Avion · Date: 2026-11-30
Status: **ACKNOWLEDGED WITH THE DECISIONS BELOW.** Fynn listening approval and per-asset rights stay separate gates.
The canonical version for this repo is `docs/AUDIO_CONTRACT.md` (updated to match).

## Answers to the four open questions
| Question | Decision |
|---|---|
| Engine | Web Audio. Selected tracks are fetched **only after the first Play**, decoded with `decodeAudioData` and played through `AudioBufferSourceNode` with `loopStart`/`loopEnd` taken from the metadata frame counts (seconds = frame / sample_rate). One `AnalyserNode` feeds the meters. No HTMLAudioElement streaming for looped music. Today's dev signal is a procedural synth behind the same interface (`src/scripts/radio/engine.ts`). |
| Deployment / base path | GitHub Pages. Base path not decided yet: user site `/` or project site `/<repo>/`. Assets are always resolved through `import.meta.env.BASE_URL`, so either works. Tests already run under a non-root base (`/studio-test/`). |
| Browser / device matrix | Latest 2 versions of Chrome, Edge, Firefox and Safari on macOS; Safari on iOS 17 or later; Chrome on Android 13 or later. Automated: Chromium desktop + Pixel 7 emulation. Physical-device listening is Fynn's. |
| Byte / decode budget | Per track: **≤ 150 s**, **44.1 kHz stereo**, MP3 **≤ 160 kbps (about ≤ 3 MB)**. At most **2 decoded buffers** in memory (current + next; about 53 MB each at 150 s and 32-bit float). Opus only if a supported browser shows a measured benefit. Total audio added to the site: ≤ 15 MB. |
| Stems | Not needed. |

## Other confirmations
- Starting loudness: accept the proposed **about −20 LUFS integrated, true peak ≤ −2 dBTP**, measured on the delivered MP3 and adjusted only with listening evidence.
- Asset ID convention `studio-<station>-<slug>-v<n>`. Stations: `lounge`, `after`, `archives`, `focus`. The three audition concepts map naturally to The Archives (original music) once approved.
- Delivery folder per asset: `<asset_id>.mp3`, `<asset_id>.json` (your metadata schema, unchanged), optional `<asset_id>-preview.mp3`. No WAV masters, scores, banks or renderers enter this repo.
- The integration only plays assets whose JSON has `public_hosting_approved: true` **and** `human_listening_approved: true`. Everything else is rejected at build time.
- Playback behaviour in the proposal is already implemented for the dev signal and covered by tests: silent first load, explicit play, persistence across navigation, honest states, closable controls. Default volume is 0.65 of a capped master; changes ramp over about 20 ms.

## For the first review milestone
Packet: `handoffs/outbox/2026-11-30-review-packet-phase1.md`.

## Update — integration ready (Phase 3)
The import path is live: deliver `<asset_id>.mp3` + `<asset_id>.json` in one folder. Fynn (or Claude) runs
`npm run audio:import -- <folder> <station> --dry-run` to validate before anything is copied. Unapproved assets are
refused with a reason. See `docs/AUDIO_CONTRACT.md` → "Integration — implemented".
