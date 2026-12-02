# Prompt for Avion: original music for Studio FM (Fynn → Avion, 2026-12-01)

Paste everything below the line into Avion.

---

You're composing original instrumental music for Studio FM, the radio inside my portfolio site
(https://fynn231.github.io/). Claude Code handles the website side. Your job is the music, its rights record and
its delivery files. The contracts you already wrote still apply: `AUDIO_ASSET_CONTRACT.md` and `SOUNDTRACK_PLAN.md`
in the StudioPortfolio-Support handoff folder, with Claude's decisions in
`portfolio-studio/handoffs/outbox/2026-11-30-audio-contract-ack.md`. Where this prompt differs, this prompt wins.

## What I want first
Three **16-bar audition sketches**, one per station, each a genuinely different idea (its own motif, harmony,
bass line and drum grammar, not one loop with three presets):

| Order | Station (ID) | Direction | Mood references (taste only) |
|---|---|---|---|
| 1 | Pocket Theory (`pocket`, 90.7) | Jazz-influenced, melodic instrumental hip-hop. Playful, bouncy, memorable piano or keys motif, swung drums, warm round bass. This is the station closest to the feel I like in "Skittles" (JK Beats). | Nujabes, Hiromi, Anomalie |
| 2 | After Hours (`after`, 88.1) | Atmospheric alternative R&B / neo-soul. Warm bass, expressive keys, layered textures, laid-back pocket. | Odeal, Sasha Keable, Khari Taurii |
| 3 | Overclock (`overclock`, 96.8) | Artcore / rhythm-game electronic. Intricate fast piano runs, dramatic build and development. | AZALI, tn-shi, Sakuzyo, xi |

Later, same process: Tokyo Signal (`tokyo`, 93.4): kawaii future bass, bright and colourful (Snail's House,
PSYQUI). Below the Surface (`below`, 101.3): underground rap instrumental, melodic trap, dark bells, heavy 808s
(Skyte, prettifun, midwxst).

What ties my taste together is **intricacy**: piano passages, layered production, beat switches. Music that makes
you wonder how someone built it. It still has to sit behind someone reading a portfolio, so it shouldn't be
exhausting.

## Hard rules
- 100% original. The references are moods only. Never sample, transcribe, interpolate or imitate a specific
  recording, and that includes "Skittles". Don't download or upload any commercial recording.
- Only use instruments and samples whose licence allows a rendered track on a public website. Record each one's
  source and licence. If provenance is unclear, use synthesis instead.
- No purchases, subscriptions, paid APIs or new installs without asking me first.
- Credit truthfully, e.g. "Fynn Anderson & Avion". Never describe a track as a live performance.
- Nothing is public until I've listened. Keep `public_hosting_approved` and `human_listening_approved` **false**
  in every file you send. I flip them myself after listening.

## Step 1: send me auditions
For each sketch: a private MP3 preview, a short note (tempo, key, form, what makes it distinct) and its
rights status. I'll pick, reject or ask for changes. A technical pass doesn't count as my approval.

## Step 2: after I pick, deliver finished loops
For each approved piece, one folder containing `<asset_id>.mp3` and `<asset_id>.json`:
- Asset ID: `studio-<station>-<slug>-v<n>`, e.g. `studio-pocket-patch-cable-parade-v1`.
- MP3: 44.1 kHz stereo, at most 160 kbps, **at most 150 seconds**, at most 3 MB. Loop it seamlessly, with A/B
  contrast and fills so repeat listening doesn't get stale.
- Loudness about −20 LUFS integrated, true peak no higher than −2 dBTP, **measured on the delivered MP3**.
- Loop points: `loop_start_frame` / `loop_end_frame_exclusive` from the decoded MP3's actual frame count.
- JSON fields per the contract: asset_id, title, version, composer_credit, status, bpm, meter, key,
  duration_seconds, sample_rate, channels, loop_start_frame, loop_end_frame_exclusive, loop_encoding_notes,
  loudness_lufs, true_peak_dbtp, byte_size, sha256, source_score_sha256, license_record_ids,
  public_hosting_approved, human_listening_approved. Leave unmeasured values null. Don't guess.
- Keep WAV masters, scores, MIDI, sample banks and render scripts in your own workspace. Only the MP3 and JSON go
  to the website.

Claude imports a folder with `npm run audio:import -- <folder> <station> --dry-run` (the dry run checks it
without copying), and the build refuses any track that isn't fully approved.

## Report back with
What you made, where the files are, what you measured and how, each piece's rights status, and anything you
couldn't verify.
