import { getCollection, type CollectionEntry } from 'astro:content';

/** Review builds include drafts (clearly marked). Public builds ship only approved, evidence-backed entries. */
export const REVIEW = import.meta.env.PUBLIC_REVIEW_BUILD === 'true';
const visible = (e: { data: { visibility?: string } }) => e.data.visibility === 'public' || REVIEW;
const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects', visible)).sort(byOrder);
export const getRecords = async () => (await getCollection('records', visible)).sort(byOrder);
export const getChannels = async () => (await getCollection('channels')).sort(byOrder);
export const getArchive = async () => (await getCollection('archive', visible)).sort(byOrder);
export const getStations = async () => (await getCollection('stations')).sort(byOrder);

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
