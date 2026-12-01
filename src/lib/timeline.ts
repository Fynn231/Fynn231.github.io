/* Timeline layout, computed at build time: month positions, overlap rows per lane and the undated zone. */
export const LANE_META: Record<string, { label: string; color: string }> = {
  education: { label: 'Education', color: '#f2a74b' },
  work: { label: 'Work', color: '#8fc27a' },
  leadership: { label: 'Leadership', color: '#c99ac0' },
  athletics: { label: 'Athletics', color: '#ff8a64' },
  research: { label: 'Research', color: '#7fd3ff' },
  awards: { label: 'Awards', color: '#ffd28f' },
  certifications: { label: 'Certifications', color: '#b65cf0' },
  projects: { label: 'Projects', color: '#d8c7a6' },
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export interface TlInput { id: string; lane: string; title: string; org?: string; start?: string; end?: string; note?: string; link?: string }
export interface Clip extends TlInput { left: number; width: number; row: number; dates: string; months: number | null; approx: boolean; undated: boolean }

/** Month index from "YYYY-MM" or "YYYY" (year precision: start → Jan, end → Dec). */
const idx = (s: string, isEnd: boolean) => { const [y, m] = s.split('-').map(Number); return y * 12 + (m ? m - 1 : isEnd ? 11 : 0); };

export function formatDates(start?: string, end?: string): string {
  if (!start) return 'Undated';
  const f = (s: string) => { const [y, m] = s.split('-'); return m ? `${MONTHS[Number(m) - 1]} ${y}` : y; };
  if (!end || end === start) return f(start);
  const [sy, sm] = start.split('-'), [ey, em] = end.split('-');
  if (sm && em && sy === ey) return `${MONTHS[Number(sm) - 1]} – ${MONTHS[Number(em) - 1]} ${ey}`;
  return `${f(start)} – ${f(end)}`;
}

export function layout(items: TlInput[], from: string, to: string) {
  const t0 = idx(from, false), t1 = idx(to, true) + 1, span = t1 - t0, total = span;
  const pct = (u: number) => (u / total) * 100;
  const dated = items.filter((i) => i.start), undated = items.filter((i) => !i.start);
  const lanes = Object.keys(LANE_META).map((lane) => {
    const rows: number[] = []; // end index of the last clip in each row
    const clips: Clip[] = dated.filter((i) => i.lane === lane).map((i) => {
      const s = Math.max(idx(i.start!, false), t0), e = Math.min(idx(i.end || i.start!, true) + 1, t1);
      let row = rows.findIndex((end) => end <= s);
      if (row === -1) { row = rows.length; rows.push(0); }
      rows[row] = e;
      const months = idx(i.end || i.start!, true) - idx(i.start!, false) + 1;
      return { ...i, left: pct(s - t0), width: pct(Math.max(e - s, 1)), row, dates: formatDates(i.start, i.end), months, approx: !i.start!.includes('-'), undated: false };
    });
    return { lane, ...LANE_META[lane], clips, rows: Math.max(1, rows.length) };
  }).filter((l) => l.clips.length);
  const bin: Clip[] = undated.map((i) => ({ ...i, left: 0, width: 0, row: 0, dates: 'Undated', months: null, approx: false, undated: true }));
  const years: { year: number; left: number }[] = [];
  for (let y = Math.ceil(t0 / 12); y * 12 < t1; y++) years.push({ year: y, left: pct(y * 12 - t0) });
  const quarters: number[] = [];
  for (let q = t0; q < t1; q += 3) quarters.push(pct(q - t0));
  return { lanes, bin, years, quarters, pct, t0, t1 };
}
