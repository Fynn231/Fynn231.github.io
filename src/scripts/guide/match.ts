/* Question matching for the scripted guide. No model: it normalizes the question, forgives small typos and picks the
   answer whose keys fit best. Kept separate from the component so tests can run it directly. */
export type Look = 'light' | 'dark' | 'base';
export interface Intent {
  id: string; chip?: string; say: string; links: [string, string][];
  look?: Look;        // restyles Classic view
  looks?: boolean;    // offer the Light / Dark / Base buttons under the answer
  names?: string[];   // a specific thing (a project, an employer, a skill): beats everything general
  keys?: string[];    // a topic
  hints?: string[];   // only decides when nothing else does
}

const ALIASES: [RegExp, string][] = [
  [/study[\s-]+room/g, 'studyroom'], [/career[\s-]+os/g, 'careeros'], [/sec(urity)?\s*(\+|plus)/g, 'securityplus'],
  [/next\.?js/g, 'nextjs'], [/node\.?js/g, 'nodejs'], [/c\+\+/g, 'cplusplus'], [/c#/g, 'csharp'], [/linked[\s-]+in/g, 'linkedin'],
  [/git[\s-]+hub/g, 'github'], [/e[\s-]?mail/g, 'email'], [/r[ée]sum[ée]/g, 'resume'], [/grad(uat(e|ed|es|ing|ion))?\b/g, 'graduate'],
];
const stem = (w: string) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);

export function normalize(q: string): string[] {
  let s = q.toLowerCase().replace(/[’']s\b/g, '').replace(/[’']/g, '');
  for (const [re, to] of ALIASES) s = s.replace(re, to);
  return s.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean).map(stem);
}

/** Edit distance where swapping two neighbouring letters counts once ("graudate"). */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

// Everyday words that must never be "corrected" into a key.
const COMMON = normalize('what when where which who how does did has have was were are is his her their him them they the a an of in on at to for with about from and or me my you your it that this one any some tell show give can could would should list more like best good just also here there time year long much many meaning life world make made use used get got');
const FOLLOW_UP = new Set(normalize('it that stack tech technology demo link code language built try'));

export function createMatcher(intents: Intent[]) {
  const compiled = intents.map((it) => ({
    it, keys: ([[it.names, 100], [it.keys, 10], [it.hints, 2]] as [string[] | undefined, number][])
      .flatMap(([list, weight]) => (list || []).map((k) => { const words = normalize(k); return { words, score: weight * words.length }; })),
  }));
  const vocab = new Set([...COMMON, ...compiled.flatMap((c) => c.keys.flatMap((k) => k.words))]);

  const fix = (w: string) => {
    if (vocab.has(w) || w.length < 5) return w;
    const max = w.length >= 9 ? 2 : 1;
    let best = w, bestD = max + 1;
    for (const v of vocab) {
      if (v[0] !== w[0] || Math.abs(v.length - w.length) > max) continue;
      const d = distance(w, v);
      if (d < bestD) { best = v; bestD = d; }
    }
    return best;
  };
  const contains = (words: string[], key: string[]) => words.some((_, i) => key.every((k, j) => words[i + j] === k));

  /** `last` is the previous answer, so "what's it built with?" stays on the same project. */
  return function match(q: string, last?: Intent | null): Intent | null {
    const words = normalize(q).map(fix);
    let best: Intent | null = null, score = 0;
    for (const { it, keys } of compiled) {
      const s = keys.reduce((n, k) => n + (contains(words, k.words) ? k.score : 0), 0);
      if (s > score) { score = s; best = it; }
    }
    // "how many?" on its own is about the list just given (those answers start with the number).
    if (score < 10 && last && contains(words, ['how', 'many'])) return last;
    if (score < 100 && last?.id.startsWith('project-') && words.some((w) => FOLLOW_UP.has(w))) return last;
    return best;
  };
}
