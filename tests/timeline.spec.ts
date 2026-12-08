import { test, expect } from './fixtures';

test('DAW timeline: lanes, clips, inspector, solo and zoom', async ({ page }) => {
  await page.goto('experience/');
  const daw = page.locator('#timeline');
  await expect(daw.getByRole('heading', { name: 'Session timeline' })).toBeVisible();
  await expect(daw.locator('.lane-name')).toHaveText(['Education', 'Work', 'Leadership', 'Research', 'Awards', 'Certifications', 'Projects']); // dated team projects (ESG, Landover) add a lane
  // Overlapping roles stack on separate rows instead of hiding each other.
  const ra = await daw.locator('.clip[data-id="ra"]').boundingBox(), fd = await daw.locator('.clip[data-id="front-desk"]').boundingBox();
  expect(Math.abs(ra!.y - fd!.y)).toBeGreaterThan(20);
  // Inspector.
  await daw.getByRole('link', { name: /Data Analyst Intern, Jasmine Energy/ }).click();
  await expect(daw.locator('.daw-inspector')).toContainText('Data Analyst Intern');
  await expect(daw.locator('.daw-inspector')).toContainText('May – Aug 2024 · 4 months');
  await expect(page).toHaveURL(/experience\/$/); // no jump: the click is handled in place
  // Undated items live in the bin, not on the clock.
  await daw.locator('.bin-clip', { hasText: 'Avion' }).click();
  await expect(daw.locator('.daw-inspector')).toContainText('In development');
  await expect(daw.locator('.daw-inspector a')).toHaveAttribute('href', /projects\/avion\/$/);
  // Solo dims the other tracks.
  await daw.getByRole('button', { name: 'Solo Work' }).click();
  await expect(daw.locator('.lane[data-lane="education"]')).toHaveCSS('opacity', '0.28');
  await daw.getByRole('button', { name: 'Solo Work' }).click();
  await expect(daw.locator('.lane[data-lane="education"]')).toHaveCSS('opacity', '1');
  // Zoom widens the arrangement.
  const w1 = await daw.locator('.daw-grid').evaluate((e) => e.getBoundingClientRect().width);
  await daw.getByRole('button', { name: 'Zoom in' }).click();
  await expect(daw.locator('.zoom-v')).toHaveText('1.6×');
  expect(await daw.locator('.daw-grid').evaluate((e) => e.getBoundingClientRect().width)).toBeGreaterThan(w1 * 1.4);
  // Expand widens the page panel.
  const p1 = (await page.locator('main.page').boundingBox())!.width;
  await daw.getByRole('button', { name: 'Expand' }).click();
  await expect.poll(async () => (await page.locator('main.page').boundingBox())!.width).toBeGreaterThan(p1 + 200);
});

test('timeline without JS: clips link to the list, which holds the same facts', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('experience/');
  await page.locator('.clip[data-id="syntracts"]').click();
  await expect(page).toHaveURL(/#tl-syntracts$/);
  const li = page.locator('#tl-syntracts');
  await expect(li).toContainText('Business Analyst Intern');
  await expect(li).toContainText('Syntracts');
  await expect(li).toContainText('May – Aug 2025');
  await ctx.close();
});
