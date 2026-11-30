# Public content schema

All public copy lives in Astro content collections under `src/content/` and is validated by Zod in
`src/content.config.ts`. Studio and conventional views render from the same entries. A build **fails** if
an entry marked `visibility: public` lacks `evidence` IDs with `status: verified` (see `EVIDENCE_POLICY.md`).

## Shared fields
```ts
visibility: 'public' | 'draft'          // draft entries never render in production builds
evidence: string[]                       // IDs into the private evidence register (e.g. "EV-0007")
approvedBy?: 'fynn'                      // required when visibility = public
approvedOn?: Date
```

## `projects` (albums) — `src/content/projects/<slug>.md`
```ts
{
  title: string                          // "StudyRoom"
  catalog: string                        // "FA-001"
  tagline: string                        // one line, e.g. "An immersive study experience."
  genre: string[]                        // ["Software", "Productivity"] — displayed as genre tags
  status: 'released' | 'in-production' | 'demo' | 'archived'
  collection: 'discography' | 'personal' // personal = "B-sides" crate (e.g. Beyond the Track)
  period: { start: string; end?: string } // "2025-09"
  role: string
  stack: string[]
  channels: ChannelId[]                  // links to Mixing Desk channels
  cover: { src: string; alt: string; credit: string; licence: string }
  palette: { bg: string; accent: string; ink: string }
  links?: { label: string; href: string; kind: 'repo'|'demo'|'doc'|'video' }[]
  tracks: {                              // body sections; labels adaptable
    n: number; title: string; slug: string // "01", "The concept"
  }[]
  credits?: { name: string; role: string; url?: string }[]  // only with collaborator consent
  results?: { claim: string; evidence: string }[]           // every result cites an evidence ID
  ...shared
}
```
Markdown body: one `## Track 0n — Title` heading per track; liner notes in a final `## Liner notes` section.

## `records` (Wall of Records) — `src/content/records/<slug>.md`
```ts
{ title: string; kind: 'education'|'certification'|'experience'|'award'|'athletics'|'leadership'
  org: string; period: { start: string; end?: string }; summary: string
  frame: 'vinyl'|'plaque'|'cassette'; finish: 'walnut'|'amber'|'smoke'
  credentialUrl?: string                  // verification link (e.g. Credly) if public
  channels: ChannelId[]; ...shared }
```
Records are visual metaphors only — no "gold/platinum" wording.

## `channels` (Mixing Desk) — `src/content/channels.yaml`
```ts
{ id: ChannelId; label: string; short: string /* ≤ 6 chars for strip label */; blurb: string }
// No numeric proficiency. Evidence comes from projects/records that reference the channel.
```
Initial IDs: `swe`, `data`, `ba`, `cloud`, `ai`, `auto`, `product`.

## `stations` (radio) — see `AUDIO_CONTRACT.md` for the manifest schema.

## `profile` — `src/content/profile.yaml`
name, headline, location (optional), email, links (GitHub, LinkedIn), résumé PDF path, availability line.
