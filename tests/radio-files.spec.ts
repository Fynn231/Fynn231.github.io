import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

// A 2-second 440 Hz mono 16-bit WAV, generated in the test. No fixture audio is stored anywhere.
function wav(seconds = 2, freq = 440, rate = 44100): Buffer {
  const n = Math.floor(seconds * rate), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin((2 * Math.PI * freq * i) / rate) * 8000), 44 + i * 2);
  return b;
}

async function serveFixtures(page: Page, { tone = 200, missing = 404 } = {}) {
  const hits: string[] = [];
  await page.route('**/audio/fixture/*.wav', (route) => {
    const u = route.request().url(); hits.push(u);
    const status = u.endsWith('tone.wav') ? tone : missing;
    return status === 200 ? route.fulfill({ status, contentType: 'audio/wav', body: wav() }) : route.fulfill({ status, body: 'not found' });
  });
  return hits;
}
async function tuneFixture(page: Page) {
  await page.getByRole('button', { name: 'Stations' }).click();
  await page.locator('.stations label', { hasText: 'Test Fixture' }).click();
}
const state = (page: Page) => page.locator('.dock-full .dock-state');

test('file station loads only after Play, then plays the decoded track', async ({ page }) => {
  const hits = await serveFixtures(page);
  await page.goto('');
  await tuneFixture(page);
  await page.waitForTimeout(300);
  expect(hits).toHaveLength(0);                                   // lazy: nothing fetched before Play
  await page.locator('.dock-full .dock-play').click();
  await expect(state(page)).toHaveText('On air');
  await expect(page.locator('.fm-now .dock-title')).toHaveText('Fixture Tone');
  await expect(page.locator('.dock-fine')).toHaveText('Original music, cleared for this site.');
  expect(hits.filter((h) => h.endsWith('tone.wav'))).toHaveLength(1);
  await expect.poll(() => page.locator('.dock-prog').getAttribute('aria-valuenow')).not.toBe('0');
});

test('a track that fails to load is skipped with a visible message', async ({ page }) => {
  await serveFixtures(page);
  await page.goto('');
  await tuneFixture(page);
  await page.locator('.dock-full .dock-play').click();
  await expect(state(page)).toHaveText('On air');
  await page.getByRole('button', { name: 'Next sketch' }).click();        // → Fixture Missing (404)
  await expect(page.locator('.dock-msg')).toContainText('Couldn\'t load "Fixture Missing"');
  await expect(page.locator('.fm-now .dock-title')).toHaveText('Fixture Tone'); // skipped back to a playable track
  await expect(state(page)).toHaveText('On air');
});

test('a station where nothing loads says so instead of pretending to play', async ({ page }) => {
  await serveFixtures(page, { tone: 500, missing: 404 });
  await page.goto('');
  await tuneFixture(page);
  await page.locator('.dock-full .dock-play').click();
  await expect(state(page)).toHaveText('Coming soon');
  await expect(page.locator('.dock-msg')).toContainText("couldn't load right now");
});

test('file playback persists across navigation and resumes after pause', async ({ page }) => {
  await serveFixtures(page);
  await page.goto('');
  await tuneFixture(page);
  await page.locator('.dock-full .dock-play').click();
  await expect(state(page)).toHaveText('On air');
  await page.getByRole('button', { name: 'Close radio controls' }).click();
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/experience\/$/);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Paused');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air');
});
