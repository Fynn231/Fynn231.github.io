// Verifies cover images referenced by projects exist, and every track listed in src/data/stations.yaml exists under public/, matches its size and sha256,
// and that no unlisted audio sits in public/audio (anything in public/ ships).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from 'yaml';

const stations = parse(fs.readFileSync('src/data/stations.yaml', 'utf8'));
const listed = new Set(), bad = [];
for (const st of stations) for (const t of st.tracks || []) {
  const p = path.join('public', t.file); listed.add(path.normalize(p));
  if (!fs.existsSync(p)) { bad.push(`${t.assetId}: missing ${p}`); continue; }
  const b = fs.readFileSync(p);
  if (b.length !== t.byteSize) bad.push(`${t.assetId}: size mismatch`);
  if (crypto.createHash('sha256').update(b).digest('hex') !== t.sha256) bad.push(`${t.assetId}: sha256 mismatch`);
}
const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
for (const f of walk(path.join('public', 'audio'))) if (!listed.has(path.normalize(f)) && !f.endsWith('.gitkeep')) bad.push(`unlisted audio file would ship: ${f}`);
for (const f of fs.readdirSync('src/content/projects')) {
  const m = fs.readFileSync(path.join('src/content/projects', f), 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const img = m && parse(m[1])?.cover?.image;
  if (img && !fs.existsSync(path.join('public', img))) bad.push(`${f}: cover image missing public/${img}`);
}
if (bad.length) { console.error('check-audio failed:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`check-audio: OK (${listed.size} track${listed.size === 1 ? '' : 's'})`);
