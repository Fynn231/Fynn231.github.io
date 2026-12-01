import { getCollection, type CollectionEntry } from 'astro:content';

/** Review builds include drafts (clearly marked). Public builds ship only approved, evidence-backed entries. */
export const REVIEW = import.meta.env.PUBLIC_REVIEW_BUILD === 'true';
const visible = (e: { data: { visibility?: string } }) => e.data.visibility === 'public' || REVIEW;
const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects', visible)).sort(byOrder);
export const getRecords = async () => (await getCollection('records', visible)).sort(byOrder);
export const getChannels = async () => (await getCollection('channels')).sort(byOrder);
export const getArchive = async () => (await getCollection('archive', visible)).sort(byOrder);
export const getTimeline = async () => (await getCollection('timeline', visible)).sort(byOrder);
export const getStations = async () => (await getCollection('stations')).sort(byOrder);

/** Radio config for the client. Test builds (PUBLIC_AUDIO_FIXTURE=true) add a fixture station whose audio is
    supplied by Playwright route interception — no fixture audio exists in the repo or any real build. */
export async function getRadioConfig() {
  const list = (await getStations()).map((s) => ({
    id: s.id, n: s.data.n, name: s.data.name, source: s.data.source, note: s.data.note,
    freq: s.data.freq, description: s.data.description, mood: s.data.mood, accent: s.data.accent, refs: s.data.refs,
    tracks: s.data.tracks.map((t) => ({
      title: t.title, artist: t.artist, url: url(t.file), duration: t.durationSeconds,
      loopStartFrame: t.loopStartFrame, loopEndFrame: t.loopEndFrameExclusive,
    })),
  }));
  if (import.meta.env.PUBLIC_AUDIO_FIXTURE === 'true') {
    list.push({ id: 'fixture', n: '99', name: 'Test Fixture', source: 'files', note: undefined, freq: '107.9', description: 'Test fixture', mood: 'Test fixture', accent: '#8fc27a', refs: [], tracks: [
      { title: 'Fixture Tone', artist: 'Test fixture', url: url('audio/fixture/tone.wav'), duration: 2, loopStartFrame: null, loopEndFrame: null },
      { title: 'Fixture Missing', artist: 'Test fixture', url: url('audio/fixture/missing.wav'), duration: 2, loopStartFrame: null, loopEndFrame: null },
    ] });
  }
  return list;
}

export type Project = CollectionEntry<'projects'>;
export type Record = CollectionEntry<'records'>;
export type Channel = CollectionEntry<'channels'>;

/** Base-path-aware internal URL (GitHub Pages project sites live under /<repo>/). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  const p = path.replace(/^\//, '');
  return base + p;
}

export const STATUS_LABEL: { [k: string]: string } = { active: 'Active', paused: 'Paused', 'team-project': 'Team project', personal: 'B-side' };
