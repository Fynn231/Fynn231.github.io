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
    cover: z.object({ alt: z.string(), credit: z.string(), licence: z.string() }),
    links: z.array(z.object({ label: z.string(), href: z.url(), kind: z.enum(['repo', 'demo', 'doc', 'video']) })).default([]),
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

const stations = defineCollection({
  loader: file('src/data/stations.yaml'),
  schema: z.object({
    n: z.string(),
    name: z.string(),
    description: z.string(),
    order: z.number(),
    /** "synth" = in-browser procedural dev signal; "files" = cleared audio assets (docs/AUDIO_CONTRACT.md); "coming-soon" = nothing playable yet. */
    source: z.enum(['synth', 'files', 'coming-soon']),
    program: z.string().optional(),
    note: z.string().optional(),
  }),
});

const archive = defineCollection({
  loader: file('src/data/archive.yaml'),
  schema: z.object({ title: z.string(), body: z.string(), order: z.number(), ...gate }).refine(gated, gateMsg),
});

export const collections = { projects, records, channels, stations, archive };
