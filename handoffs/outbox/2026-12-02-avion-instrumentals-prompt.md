# Prompt for Avion: instrumentals for Studio FM (Fynn → Avion, 2026-12-02)

Replaces `2026-12-01-avion-audio-prompt.md`. Paste everything below the line into Avion.

---

I want you to make original instrumentals for Studio FM, the radio inside my portfolio site
(https://fynn231.github.io/). Each station is built around artists I actually listen to. Make beats and
instrumentals that feel like they belong on a playlist next to them: their sound, energy, production
techniques and arrangement habits. The music still has to be ours. Take the influence, not the songs.

Claude Code handles the website. You handle the music, its rights record and the delivery files. Your
`AUDIO_ASSET_CONTRACT.md` and `SOUNDTRACK_PLAN.md` (StudioPortfolio-Support handoff folder) and Claude's
`portfolio-studio/handoffs/outbox/2026-11-30-audio-contract-ack.md` still apply. Where this prompt differs, this
prompt wins.

## The stations

| Station (ID) | Make instrumentals inspired by | What to go for |
|---|---|---|
| Pocket Theory (`pocket`, 90.7) | Nujabes, Hiromi, Anomalie, Masego | Jazz-hop: dusty swung drums, warm Rhodes and piano chords with real voice leading, a memorable keys melody, walking or round bass. Playful and bouncy. |
| After Hours (`after`, 88.1) | Odeal, Sasha Keable, Khari Taurii, Daniel Caesar, Jhené Aiko | Alternative R&B and neo-soul beats: lush extended chords, soft guitar or keys, deep warm bass, laid-back drums, airy pads. Late-night feel, room left for an imagined vocal. |
| Tokyo Signal (`tokyo`, 93.4) | Snail's House, PSYQUI | Kawaii future bass: bright supersaw chords, pitched vocal-chop-style synth leads (synthesised, no real voices), sparkly arps, bouncy sidechain, big colourful drops. |
| Overclock (`overclock`, 96.8) | AZALI, tn-shi, Sakuzyo, xi | Artcore and rhythm-game music: fast intricate piano runs over breakbeats, dramatic build and release, orchestral hits, a beat switch or two. |
| Below the Surface (`below`, 101.3) | Skyte, prettifun, midwxst, Isaiah Rashad | Underground and melodic trap: dark bell and pluck melodies, gliding 808s, crisp hi-hat rolls, spacey atmosphere, a switch-up halfway. |
| The Archives (`archives`, 104.6) | Polyphia, Yoko Shimomura, Sheena Ringo | Optional wildcard station: technical guitar-style riffs (synth or licensed guitar), game-soundtrack melody writing, unexpected chord turns. Only if the first five are done. |

What ties my taste together is **intricacy**: piano passages, layered production, beat switches. Music that
makes you wonder how someone built it. It plays behind someone reading a portfolio, so it shouldn't wear them out.

## Order of work
1. One **16-bar audition** per station for Pocket Theory, After Hours and Overclock first. Each needs its own
   motif, harmony, bass line and drum pattern, not one loop with three presets.
2. Then Tokyo Signal and Below the Surface.
3. The Archives last, and only if I ask for it.

For each audition send a private MP3 preview, a short note (tempo, key, form, which artist influences you drew on
and how) and its rights status. I'll pick, reject or ask for changes. Passing your own technical checks isn't my
approval.

## Hard rules
- "Inspired by" means the genre, sound palette, drum style, chord language and arrangement. Never sample,
  transcribe, interpolate or recreate any specific song, melody, hook, vocal or recognisable riff by these
  artists or anyone else. Don't clone or imitate any real singer's voice. Don't download or upload any
  commercial recording, stems or acapellas.
- Only use instruments, presets and samples whose licence allows a rendered track on a public website. Record each
  one's source and licence. If provenance is unclear, synthesise it instead.
- No purchases, subscriptions, paid APIs or new installs without asking me first.
- Credit truthfully: "Fynn Anderson & Avion". Never describe a track as a live performance, and never title or tag
  a track with an artist's name (no "type beat" names).
- Nothing is public until I've listened. Keep `public_hosting_approved` and `human_listening_approved` **false** in
  every file you send. I flip them myself.

## Delivery after I pick
One folder per approved piece containing `<asset_id>.mp3` and `<asset_id>.json`:
- Asset ID: `studio-<station>-<slug>-v<n>`, e.g. `studio-pocket-patch-cable-parade-v1`.
- MP3: 44.1 kHz stereo, at most 160 kbps, **at most 150 seconds**, at most 3 MB. Loop it seamlessly, with A/B
  sections and fills so it doesn't get stale on repeat.
- Loudness about −20 LUFS integrated and true peak no higher than −2 dBTP, both **measured on the delivered MP3**.
- Loop points: `loop_start_frame` / `loop_end_frame_exclusive` from the decoded MP3's actual frame count.
- JSON fields per the contract: asset_id, title, version, composer_credit, status, bpm, meter, key,
  duration_seconds, sample_rate, channels, loop_start_frame, loop_end_frame_exclusive, loop_encoding_notes,
  loudness_lufs, true_peak_dbtp, byte_size, sha256, source_score_sha256, license_record_ids,
  public_hosting_approved, human_listening_approved. Leave anything you didn't measure as null. Don't guess.
- WAV masters, project files, MIDI, sample banks and render scripts stay in your workspace. Only the MP3 and JSON
  go to the website.

Claude imports a folder with `npm run audio:import -- <folder> <station> --dry-run` (the dry run checks without
copying), and the site refuses any track that isn't fully approved.

## Report back with
What you made, where the files are, what you measured and how, each piece's rights status, which influences you
used for each, and anything you couldn't verify.
