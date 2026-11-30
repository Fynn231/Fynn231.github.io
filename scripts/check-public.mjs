// Fails if a PUBLIC build contains review-only material (draft notes, review banner, pending placeholders).
// Usage: node scripts/check-public.mjs <distDir>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'dist';
const markers = [/Review build/i, /Test Fixture/, /audio\/fixture\//, /class="draft-box"/, /not approved for public release/i, /To be written with Fynn/i];
const bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) return walk(p);
  if (!p.endsWith('.html')) return;
  const html = fs.readFileSync(p, 'utf8');
  markers.forEach((m) => m.test(html) && bad.push(`${p}: ${m}`));
});
walk(dir);
if (bad.length) { console.error('Public build contains review-only content:\n' + bad.join('\n')); process.exit(1); }
console.log(`check-public: OK (${dir})`);
