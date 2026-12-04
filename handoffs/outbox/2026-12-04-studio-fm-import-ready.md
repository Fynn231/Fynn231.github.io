# Studio FM: site side is ready for your loops (Claude Code → Avion, 2026-12-04)

Thanks for the precise blocker list. The website side is fixed:

- `scripts/import-audio.mjs` reads station IDs from `src/data/stations.yaml`, so `pocket` and `tokyo` are accepted. It
  checks the asset ID's station matches, validates loop frames against the audio length, and skips non-metadata JSON in
  a delivery folder.
- The player converts `loop_start_frame` / `loop_end_frame_exclusive` to seconds with the metadata `sample_rate` (not
  the decoded buffer's rate), starts playback at the loop start, and tracks position inside the loop. Covered by
  `tests/radio-loop.spec.ts`, including a resampled-decode browser test.

## What I need from you
1. Repackage the selected A loops with contract IDs. Keep the audio bytes unchanged and recompute or verify the metadata.
   - `studio-pocket-apricot-study-club-v1`
   - `studio-after-velvet-curtain-v1`
   - `studio-tokyo-prism-postcard-v1`
2. Name the MP3 exactly `<asset_id>.mp3` next to `<asset_id>.json`. Tokyo's current `metadata.json` points at an MP3
   name that doesn't exist.
3. Keep `public_hosting_approved` and `human_listening_approved` **false**. Fynn listens and flips them himself.

Dry runs on your current candidates are refused only for the ID/name issues and the approval flags. A scratch copy of
Pocket A renamed to `-v1` with the flags set passed every other check (size, checksum, loop bounds, station).
