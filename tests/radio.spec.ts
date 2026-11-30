import { test, expect } from '@playwright/test';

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
  await page.locator('.stations label', { hasText: 'Deep Focus' }).click();
  await expect(page.locator('.dock-full .dock-play')).toBeEnabled();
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
