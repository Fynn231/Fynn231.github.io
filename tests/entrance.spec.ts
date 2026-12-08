import { test, expect } from '@playwright/test';

test('front door: Enter plays the sequence, then the studio is remembered without the door', async ({ page }) => {
  await page.goto('?intro=1');
  const ent = page.getByRole('dialog', { name: 'Fynn Anderson' });
  await expect(ent).toBeVisible();
  await expect(page.getByRole('button', { name: 'Enter the studio' })).toBeFocused();
  expect(await page.locator('#stage').evaluate((e) => (e as HTMLElement).inert)).toBe(true);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Standby'); // no sound unless asked
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(ent).toBeHidden({ timeout: 6000 });
  await expect(page.locator('main#content')).toBeFocused();
  expect(await page.locator('#stage').evaluate((e) => (e as HTMLElement).inert)).toBe(false);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('Standby');
  await expect(page).not.toHaveURL(/intro=/);
  await page.reload();
  await expect(ent).toBeHidden();
  await expect(page.locator('#stage')).toBeVisible();
});

test('sound opt-in starts Studio FM on entry', async ({ page }) => {
  await page.goto('?intro=1');
  await page.getByLabel('Turn on Studio FM as I walk in').check();
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal', { timeout: 6000 });
});

test('skip, Escape and the professional link all get out immediately', async ({ page }) => {
  await page.goto('?intro=1');
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.locator('#entrance')).toBeHidden();
  await page.goto('?intro=1');
  await expect(page.locator('#entrance')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#entrance')).toBeHidden();
  await page.goto('?intro=1');
  await page.getByRole('link', { name: 'Explore professional portfolio' }).click();
  await expect(page).toHaveURL(/resume\/$/);
  await expect(page.locator('#entrance')).toHaveCount(0);
  await expect(page.locator('#stage')).toBeHidden(); // the professional link means classic view
});

test('the door never appears uninvited: first visit, studio visitors, deep links, no-JS', async ({ browser }) => {
  const a = await browser.newPage();
  for (const view of [null, 'studio']) {
    await a.goto('about/');
    await expect(a.locator('#entrance')).toHaveCount(0);
    if (view) await a.evaluate((v) => localStorage.setItem('studio-view', v), view);
    await a.goto('');
    await expect(a.locator('#entrance')).toBeHidden();
  }
  await a.close();
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const b = await ctx.newPage();
  await b.goto('?intro=1');
  await expect(b.locator('#entrance')).toBeHidden();
  await expect(b.locator('main h1')).toBeVisible();
  await ctx.close();
});

test('reduced motion: entering is near-instant', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('?intro=1');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('#entrance')).toBeHidden({ timeout: 800 });
  await ctx.close();
});

test('entrance passes axe (no serious or critical issues)', async ({ page }) => {
  const AxeBuilder = (await import('@axe-core/playwright')).default;
  await page.goto('?intro=1');
  await expect(page.locator('#entrance')).toBeVisible();
  const r = await new AxeBuilder({ page }).include('#entrance').analyze();
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
});

test('Home in the top bar, and the front-door link on the home page', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('studio-view', 'studio'));
  await page.goto('about/');
  const home = page.locator('.probar nav a', { hasText: 'Home' });
  await expect(home).not.toHaveAttribute('aria-current', /./);
  await home.click();
  await expect(page).toHaveURL(/\/studio-test\/$|^[^?]*\/$/);
  await expect(home).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: /Back to the front door/ }).click();
  await expect(page.getByRole('dialog', { name: 'Fynn Anderson' })).toBeVisible();
});

test('the Start button in the top bar goes back to the front door from any page', async ({ page }) => {
  await page.goto('projects/');
  await page.getByRole('link', { name: 'Back to the start' }).click();
  await expect(page.getByRole('button', { name: 'Enter the studio' })).toBeVisible();
});
