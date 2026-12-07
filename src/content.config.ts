import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/* Evidence gate (docs/EVIDENCE_POLICY.md):
   - every entry declares visibility; only "public" entries ship in the public build;
   - a public entry must cite evidence IDs and carry Fynn's approval, or the build fails. */
const gate = {
  visibility: z.enum(['public', 'draft']).default('draft'),
  evidence: z.array(z.string()).default([]),
  approvedBy: z.literal('fynn').optional(),
  approvedOn: z.coerce.date().optional(),
};
type Gate = { visibility: 'public' | 'draft'; evidence: string[]; approvedBy?: 'fynn'; approvedOn?: Date };
const gated = <T extends Gate>(d: T) => d.visibility === 'draft' || (d.evidence.length > 0 && d.approvedBy === 'fynn' && !!d.approvedOn);
const gateMsg = { message: 'Public entries need evidence IDs plus approvedBy: fynn and approvedOn (docs/EVIDENCE_POLICY.md).' };

export const CHANNEL_IDS = ['swe', 'data', 'ba', 'cloud', 'ai', 'auto', 'product'] as const;
const channel = z.enum(CHANNEL_IDS);

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    catalog: z.string().regex(/^FA-\d{3}$/),
    order: z.number(),
    tagline: z.string(),
    genre: z.array(z.string()).min(1),
    status: z.enum(['active', 'paused', 'team-project', 'personal']),
    statusNote: z.string(),
    collection: z.enum(['discography', 'personal']),
    period: z.string().optional(),
    role: z.string().optional(),
    stack: z.array(z.string()).default([]),
    channels: z.array(channel).default([]),
    attribution: z.string(),
    /** image: approved final artwork under public/ (e.g. art/covers/avion.webp, 1200² WebP). Omit to use the code-drawn concept cover. */
    cover: z.object({ alt: z.string(), credit: z.string(), licence: z.string(), image: z.string().regex(/^art\/covers\/[a-z0-9-]+\.(webp|avif|jpg|png)$/).optional() }),
    /** Shown in Liner notes when there are no public links (e.g. "Private repository"). Without it, the row is hidden. */
    linksNote: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.url(), kind: z.enum(['repo', 'demo', 'doc', 'video']) })).default([]),
    /** Approved screenshots, 1440×900: public/art/screens/<file>.webp plus a <file>-800.webp thumbnail. Demo or synthetic data only. */
    screens: z.array(z.object({ file: z.string().regex(/^[a-z0-9-]+$/), alt: z.string(), caption: z.string() })).default([]),
    /** One line saying what data the screenshots show. */
    screensNote: z.string().optional(),
    openGates: z.array(z.string()).default([]),
    ...gate,
  }).refine(gated, gateMsg),
});

const records = defineCollection({
  loader: file('src/data/records.yaml'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['education', 'certification', 'experience', 'award', 'athletics']),
    org: z.string().optional(),
    period: z.string().optional(),
    summary: z.string(),
    frame: z.enum(['vinyl', 'plaque']),
    label: z.string().default('#f2a74b'),
    order: z.number(),
    channels: z.array(channel).default([]),
    caveat: z.string().optional(),
    ...gate,
  }).refine(gated, gateMsg),
});

const channels = defineCollection({
  loader: file('src/data/channels.yaml'),
  schema: z.object({ short: z.string().max(6), label: z.string(), blurb: z.string(), order: z.number() }),
});

/* A cleared audio asset (Avion delivery metadata, docs/AUDIO_CONTRACT.md). The build refuses any track that is
   not approved for public hosting AND listening-approved by Fynn, or that breaks the agreed size limits. */
const track = z.object({
  assetId: z.string().regex(/^studio-[a-z]+-[a-z0-9-]+-v\d+$/),
  title: z.string(),
  artist: z.string(),                       // composer_credit, truthful (e.g. "Fynn Anderson & Avion")
  file: z.string().regex(/^audio\/[a-z]+\/[a-z0-9-]+\.mp3$/), // path under public/
  durationSeconds: z.number().positive().max(150),
  sampleRate: z.number().int(),
  loopStartFrame: z.number().int().nonnegative().nullable().default(null),
  loopEndFrameExclusive: z.number().int().positive().nullable().default(null),
  loudnessLufs: z.number().nullable().default(null),
  truePeakDbtp: z.number().nullable().default(null),
  byteSize: z.number().int().positive().max(3 * 1024 * 1024),
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
  licenseRecordIds: z.array(z.string()).min(1),
  publicHostingApproved: z.literal(true, { message: 'Track not approved for public hosting.' }),
  humanListeningApproved: z.literal(true, { message: 'Track not listening-approved by Fynn.' }),
});

const stations = defineCollection({
  loader: file('src/data/stations.yaml'),
  schema: z.object({
    n: z.string(),
    name: z.string(),
    description: z.string(),
    order: z.number(),
    /** Fictional dial frequency, e.g. "88.1". */
    freq: z.string().regex(/^(8[8-9]|9\d|10[0-8])\.\d$/),
    mood: z.string(),
    accent: z.string().regex(/^#[0-9a-f]{6}$/i),
    /** Taste references only (artists Fynn listens to). Never shown as "now playing". */
    refs: z.array(z.string()).default([]),
    /** "synth" = in-browser procedural dev signal; "files" = cleared audio assets; "coming-soon" = nothing playable yet. */
    source: z.enum(['synth', 'files', 'coming-soon']),
    program: z.string().optional(),
    note: z.string().optional(),
    tracks: z.array(track).default([]),
  }).refine((st) => st.source !== 'files' || st.tracks.length > 0, { message: 'A "files" station needs at least one approved track.' }),
});

const archive = defineCollection({
  loader: file('src/data/archive.yaml'),
  schema: z.object({ title: z.string(), body: z.string(), order: z.number(), ...gate }).refine(gated, gateMsg),
});

const ym = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
export const LANES = ['education', 'work', 'leadership', 'research', 'awards', 'certifications', 'projects'] as const;
const timeline = defineCollection({
  loader: file('src/data/timeline.yaml'),
  schema: z.object({
    lane: z.enum(LANES),
    order: z.number(),
    title: z.string(),
    org: z.string().optional(),
    /** "YYYY-MM" or "YYYY" (year precision). Omit both for an undated entry. */
    start: ym.optional(),
    end: ym.optional(),
    note: z.string().optional(),
    /** Internal path (base-relative), e.g. "projects/avion/". */
    link: z.string().regex(/^[a-z0-9/#-]+$/).optional(),
    ...gate,
  }).refine(gated, gateMsg).refine((t) => !t.end || !!t.start, { message: 'An end date needs a start date.' })
    .refine((t) => !t.start || !t.end || t.end >= t.start, { message: 'Timeline end is before start.' }),
});

export const collections = { projects, records, channels, stations, archive, timeline };
