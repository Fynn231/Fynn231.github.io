import { test, expect } from '@playwright/test';

test('first visit: entrance shows, Enter plays the sequence, then never again', async ({ page }) => {
  await page.goto('');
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
  await page.reload();
  await expect(ent).toBeHidden();
});

test('sound opt-in starts Studio FM on entry', async ({ page }) => {
  await page.goto('');
  await page.getByLabel('Turn on Studio FM as I walk in').check();
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal', { timeout: 6000 });
});

test('skip, Escape and the professional link all get out immediately', async ({ page }) => {
  await page.goto('');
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
});

test('deep links, classic view and no-JS never see the entrance', async ({ browser }) => {
  const a = await browser.newPage();
  await a.goto('about/');
  await expect(a.locator('#entrance')).toHaveCount(0);
  await a.evaluate(() => localStorage.setItem('studio-view', 'classic'));
  await a.goto('');
  await expect(a.locator('#entrance')).toBeHidden();
  await a.close();
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const b = await ctx.newPage();
  await b.goto('');
  await expect(b.locator('#entrance')).toBeHidden();
  await expect(b.locator('main h1')).toBeVisible();
  await ctx.close();
});

test('reduced motion: entering is near-instant', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('#entrance')).toBeHidden({ timeout: 800 });
  await ctx.close();
});

test('entrance passes axe (no serious or critical issues)', async ({ page }) => {
  const AxeBuilder = (await import('@axe-core/playwright')).default;
  await page.goto('');
  await expect(page.locator('#entrance')).toBeVisible();
  const r = await new AxeBuilder({ page }).include('#entrance').analyze();
  expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
});

test('recruiter link /start/ always opens at the front door, then the address is clean', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Skip intro' }).click();          // a returning visitor…
  await page.goto('start/');                                                // …still gets the door from the link
  await expect(page).toHaveURL(/\?intro=1$/);
  await expect(page.getByRole('dialog', { name: 'Fynn Anderson' })).toBeVisible();
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('#entrance')).toBeHidden({ timeout: 6000 });
  await expect(page).not.toHaveURL(/intro=/);
  await page.reload();
  await expect(page.locator('#entrance')).toBeHidden();
});

test('Home in the top bar, and the front-door link on the home page', async ({ page }) => {
  await page.goto('about/');
  const home = page.locator('.probar nav a', { hasText: 'Home' });
  await expect(home).not.toHaveAttribute('aria-current', /./);
  await home.click();
  await expect(page).toHaveURL(/\/studio-test\/$|^[^?]*\/$/);
  await expect(home).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: /Back to the front door/ }).click();
  await expect(page.getByRole('dialog', { name: 'Fynn Anderson' })).toBeVisible();
});
