import { test, expect } from './fixtures';
import { loopWindow, loopPosition } from '../src/scripts/radio/loop';

// ---- pure loop maths (runs in Node, no browser) ----
test('loop window converts source frames with the metadata rate, not the decoded rate', () => {
  // Avion's Pocket candidate: 44.1 kHz frames [22050, 2310482) in a 52.89 s file, decoded at 48 kHz.
  const w = loopWindow({ sampleRate: 44100, loopStartFrame: 22050, loopEndFrame: 2310482 }, 2332532 / 44100);
  expect(w.ok).toBe(true);
  expect(w.start).toBeCloseTo(0.5, 6);
  expect(w.end).toBeCloseTo(2310482 / 44100, 6);
  // The old bug: dividing by a 48 kHz buffer rate would have put the loop start at 0.459 s.
  expect(Math.abs(w.start - 22050 / 48000)).toBeGreaterThan(0.04);
});

test('loop window falls back to the whole file for missing or out-of-range metadata', () => {
  expect(loopWindow({ sampleRate: 44100, loopStartFrame: null, loopEndFrame: null }, 10)).toEqual({ start: 0, end: 10, ok: true, reason: undefined });
  expect(loopWindow({ sampleRate: null, loopStartFrame: 0, loopEndFrame: 100 }, 10).ok).toBe(false);
  expect(loopWindow({ sampleRate: 44100, loopStartFrame: 0, loopEndFrame: 44100 * 11 }, 10).ok).toBe(false);   // past the end
  expect(loopWindow({ sampleRate: 44100, loopStartFrame: 500, loopEndFrame: 500 }, 10).ok).toBe(false);        // empty loop
  // One frame of rounding at the end is tolerated and clamped.
  const w = loopWindow({ sampleRate: 44100, loopStartFrame: 0, loopEndFrame: 441001 }, 10);
  expect(w.ok).toBe(true); expect(w.end).toBe(10);
});

test('loop position starts at the offset and wraps inside the loop, repeatedly', () => {
  const w = { start: 0.5, end: 2.5 };
  expect(loopPosition(0, 0.5, w)).toBeCloseTo(0.5);
  expect(loopPosition(1.9, 0.5, w)).toBeCloseTo(2.4);
  expect(loopPosition(2.1, 0.5, w)).toBeCloseTo(0.6);            // first wrap
  expect(loopPosition(2 * 100 + 0.25, 0.5, w)).toBeCloseTo(0.75); // after 100 loops
  for (let t = 0; t < 50; t += 0.37) { const p = loopPosition(t, 0.5, w); expect(p).toBeGreaterThanOrEqual(0.5); expect(p).toBeLessThan(2.5); }
});

// ---- the real engine, in the browser ----
function wav(seconds: number, rate: number, freq = 440): Buffer {
  const n = Math.floor(seconds * rate), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin((2 * Math.PI * freq * i) / rate) * 8000), 44 + i * 2);
  return b;
}

test('file station starts at the loop start and stays inside the loop (22.05 kHz source, resampled on decode)', async ({ page }) => {
  // Fixture metadata: 22.05 kHz frames [22050, 44100) of a 2 s tone → loop 1.0–2.0 s, i.e. progress 50–100%.
  await page.route('**/audio/fixture/loop.wav', (route) => route.fulfill({ status: 200, contentType: 'audio/wav', body: wav(2, 22050) }));
  await page.goto('');
  await page.getByRole('button', { name: 'Stations' }).click();
  await page.locator('.stations label', { hasText: 'Test Loop' }).click();
  await page.locator('.dock-full .dock-play').click();
  await expect(page.locator('.dock-full .dock-state')).toHaveText('On air');
  const prog = async () => Number(await page.locator('.dock-prog').getAttribute('aria-valuenow'));
  expect(await prog()).toBeGreaterThanOrEqual(48);   // began at 1.0 s, not 0
  const seen: number[] = [];
  for (let i = 0; i < 14; i++) { await page.waitForTimeout(200); seen.push(await prog()); }   // ~2.8 s: at least two wraps
  expect(Math.min(...seen), seen.join(',')).toBeGreaterThanOrEqual(48);
  expect(Math.max(...seen)).toBeLessThanOrEqual(100);
  expect(seen.some((v, i) => i > 0 && v < seen[i - 1]), `wrapped: ${seen.join(',')}`).toBe(true);
});
