// A18 size budget on a production build: gzipped JS and CSS totals.
// Usage: node scripts/check-budget.mjs <distDir>
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dir = path.join(process.argv[2] || 'dist', '_astro');
const BUDGET = { '.js': 60 * 1024, '.css': 40 * 1024 };
const total = { '.js': 0, '.css': 0 };
for (const f of fs.readdirSync(dir)) {
  const ext = path.extname(f);
  if (ext in total) total[ext] += zlib.gzipSync(fs.readFileSync(path.join(dir, f))).length;
}
let ok = true;
for (const ext of Object.keys(BUDGET)) {
  const kb = (total[ext] / 1024).toFixed(1), max = (BUDGET[ext] / 1024).toFixed(0);
  const pass = total[ext] <= BUDGET[ext]; ok &&= pass;
  console.log(`${pass ? 'OK  ' : 'FAIL'} ${ext.slice(1).toUpperCase()} ${kb} KB gz (budget ${max} KB)`);
}
process.exit(ok ? 0 : 1);
