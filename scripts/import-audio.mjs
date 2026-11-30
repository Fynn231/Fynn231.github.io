// Import an Avion audio delivery (docs/AUDIO_CONTRACT.md, handoffs/outbox/2026-11-30-audio-contract-ack.md).
// Usage: node scripts/import-audio.mjs <deliveryDir> <stationId> [--dry-run]
// For each <asset_id>.json + <asset_id>.mp3 pair: validates metadata, size and checksum, refuses anything not
// approved for public hosting AND listening-approved, copies the MP3 to public/audio/<station>/, and prints the
// YAML to paste under that station's `tracks:` in src/data/stations.yaml (then set `source: files`).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [dir, station, flag] = process.argv.slice(2);
const STATIONS = ['lounge', 'after', 'archives', 'focus'];
if (!dir || !STATIONS.includes(station)) { console.error('Usage: node scripts/import-audio.mjs <deliveryDir> <lounge|after|archives|focus> [--dry-run]'); process.exit(2); }
const dry = flag === '--dry-run';
const REQUIRED = ['asset_id', 'title', 'composer_credit', 'duration_seconds', 'sample_rate', 'byte_size', 'sha256', 'license_record_ids', 'public_hosting_approved', 'human_listening_approved'];
const problems = [], yaml = [];

for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.endsWith('-preview.json'))) {
  const meta = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const id = meta.asset_id, mp3 = path.join(dir, `${id}.mp3`), err = (m) => problems.push(`${f}: ${m}`);
  for (const k of REQUIRED) if (meta[k] === undefined) err(`missing field ${k}`);
  if (!/^studio-[a-z]+-[a-z0-9-]+-v\d+$/.test(id || '')) err(`asset_id "${id}" does not match studio-<station>-<slug>-v<n>`);
  if (meta.public_hosting_approved !== true) err('public_hosting_approved is not true');
  if (meta.human_listening_approved !== true) err('human_listening_approved is not true (needs Fynn\'s listening approval)');
  if (!Array.isArray(meta.license_record_ids) || !meta.license_record_ids.length) err('no license_record_ids');
  if (meta.duration_seconds > 150) err(`duration ${meta.duration_seconds}s exceeds 150s budget`);
  if (meta.sample_rate !== 44100) problems.push(`${f}: note — sample_rate ${meta.sample_rate} (agreed 44100)`);
  if (!fs.existsSync(mp3)) { err(`missing ${id}.mp3`); continue; }
  const bytes = fs.readFileSync(mp3);
  if (bytes.length > 3 * 1024 * 1024) err(`MP3 is ${(bytes.length / 1048576).toFixed(2)} MB (budget 3 MB)`);
  if (bytes.length !== meta.byte_size) err(`byte_size ${meta.byte_size} ≠ actual ${bytes.length}`);
  const sha = crypto.createHash('sha256').update(bytes).digest('hex');
  if (sha !== meta.sha256) err('sha256 mismatch');
  if (problems.some((p) => p.startsWith(f + ':') && !p.includes('note —'))) continue;
  const dest = path.join('public', 'audio', station, `${id}.mp3`);
  if (!dry) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(mp3, dest); }
  yaml.push([
    `    - assetId: ${id}`, `      title: ${JSON.stringify(meta.title)}`, `      artist: ${JSON.stringify(meta.composer_credit)}`,
    `      file: audio/${station}/${id}.mp3`, `      durationSeconds: ${meta.duration_seconds}`, `      sampleRate: ${meta.sample_rate}`,
    `      loopStartFrame: ${meta.loop_start_frame ?? 'null'}`, `      loopEndFrameExclusive: ${meta.loop_end_frame_exclusive ?? 'null'}`,
    `      loudnessLufs: ${meta.loudness_lufs ?? 'null'}`, `      truePeakDbtp: ${meta.true_peak_dbtp ?? 'null'}`,
    `      byteSize: ${bytes.length}`, `      sha256: ${sha}`, `      licenseRecordIds: ${JSON.stringify(meta.license_record_ids)}`,
    `      publicHostingApproved: true`, `      humanListeningApproved: true`,
  ].join('\n'));
}
if (problems.length) console.error('Problems:\n  ' + problems.join('\n  '));
if (yaml.length) console.log(`\n${dry ? '[dry run] would add' : 'Copied. Add'} under station "${station}" (and set source: files):\n  tracks:\n` + yaml.join('\n'));
process.exit(problems.some((p) => !p.includes('note —')) ? 1 : 0);
