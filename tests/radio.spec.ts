import { test, expect } from './fixtures';

test('radio is silent until the visitor presses play (no autoplay)', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Standby');
  await page.waitForTimeout(800);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Standby');
});

test('plays, reports real progress and persists across navigation (A8, A9)', async ({ page }) => {
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
  await page.evaluate(() => ((window as any).__dock = document.getElementById('studio-radio')));
  const t0 = await page.locator('.dock-time').textContent();
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/projects\/$/);
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Skills' }).click();
  await expect(page).toHaveURL(/skills\/$/);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
  expect(await page.evaluate(() => (window as any).__dock === document.getElementById('studio-radio'))).toBe(true);
  await expect.poll(async () => page.locator('.dock-time').textContent()).not.toBe(t0);
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Paused');
});

test('stations: coming-soon station explains itself and disables play', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Stations' }).click();
  await page.locator('.stations label', { hasText: 'The Archives' }).click();
  await expect(page.locator('.dock-msg')).toContainText('Coming soon');
  await expect(page.locator('.dock-full .dock-play')).toBeDisabled();
  await page.locator('.stations label', { hasText: 'Overclock' }).click();
  await expect(page.locator('.dock-full .dock-play')).toBeEnabled();
});

test('Studio FM: six personal frequencies, a tuning dial and station lighting', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Stations' }).click();
  await expect(page.locator('.stations .st-name').first()).toHaveText('After Hours');
  expect((await page.locator('.stations .st-name').allTextContents()).slice(0, 6)).toEqual(['After Hours', 'Pocket Theory', 'Tokyo Signal', 'Overclock', 'Below the Surface', 'The Archives']);
  await expect(page.locator('.dock-freq')).toHaveText('88.1');
  await expect(page.locator('.fm-refs')).toHaveText('Odeal / Sasha Keable / Khari Taurii');
  // Keyboard tuning steps station to station.
  const dial = page.getByRole('slider', { name: 'Tuning dial' });
  await dial.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.fm-name')).toHaveText('Tokyo Signal');
  await expect(page.locator('.stations input[value="tokyo"]')).toBeChecked();
  await expect(dial).toHaveAttribute('aria-valuetext', '93.4 FM, Tokyo Signal');
  // Each synth station really plays; lighting follows the station.
  for (const id of ['tokyo', 'overclock', 'below', 'pocket', 'after']) {
    await page.locator(`.stations input[value="${id}"]`).check({ force: true });
    if (id === 'tokyo') await page.locator('.dock-full .dock-play').click();
    await expect(page.locator('.dock-full .dock-state')).toHaveText('On air · dev signal');
    await expect(page.locator('html')).toHaveAttribute('data-station', id);
  }
  const led = await page.locator('.led-strip').first().evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(led).not.toBe('rgb(243, 166, 255)');
});

test('station panel closes with the close button, Escape and an outside click', async ({ page }) => {
  await page.goto('skills/');
  const dock = page.locator('#studio-radio');
  await page.getByRole('button', { name: 'Stations' }).click();
  await expect(dock).toHaveClass(/open/);
  await page.getByRole('button', { name: 'Close radio controls' }).click();
  await expect(dock).not.toHaveClass(/open/);
  await page.getByRole('button', { name: 'Stations' }).click();
  await page.keyboard.press('Escape');
  await expect(dock).not.toHaveClass(/open/);
  await expect(page).toHaveURL(/skills\/$/); // Escape closed the dock, not the page
  await page.getByRole('button', { name: 'Stations' }).click();
  await page.locator('main h1').click();
  await expect(dock).not.toHaveClass(/open/);
});

test('open station panel stays below the top bar on short laptop screens', async ({ page }) => {
  for (const [w, h] of [[1440, 900], [1280, 720], [1366, 640]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('skills/');
    await page.getByRole('button', { name: 'Stations' }).click();
    const bar = await page.locator('header.probar').boundingBox();
    const dock = await page.locator('#studio-radio').boundingBox();
    expect(dock!.y, `${w}×${h}`).toBeGreaterThanOrEqual(bar!.y + bar!.height);
    await page.getByRole('button', { name: 'Close radio controls' }).click();
  }
});

test('if the audio clock stalls, the radio says so instead of claiming to be on air', async ({ page }) => {
  // Simulate a stuck output device: the context reports "running" but its clock never moves.
  await page.addInitScript(() => {
    const d = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime')!;
    Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get() { return Math.min(d.get!.call(this), 0.01); } });
  });
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Error', { timeout: 6000 });
  await page.getByRole('button', { name: 'Stations' }).click();
  await expect(page.locator('.dock-msg')).toContainText('No sound is reaching your speakers');
});
