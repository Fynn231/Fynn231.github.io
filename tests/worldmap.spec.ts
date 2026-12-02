import { test, expect } from './fixtures';

test('zooming out: the studio gives way to the World of Fynn and back', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'Zoom out ⤢' }).click();
  await expect(page).toHaveURL(/\/world\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The World of Fynn');
  expect(await page.evaluate(() => (document.getElementById('stage') as HTMLElement & { inert: boolean }).inert)).toBe(true);
  await expect(page.getByRole('img', { name: /World of Fynn: a small planet held in two hands/ })).toBeVisible();
  // Every place is either a real link or a plainly labelled sign; nothing pretends to be a control.
  const items = page.locator('.wm-list li');
  await expect(items).toHaveCount(6);
  await expect(page.locator('.wm-list li[data-place="arcade"] a')).toHaveCount(0);
  await expect(page.locator('.wm-list li[data-place="arcade"]')).toContainText('Opening soon');
  for (const href of await page.locator('.wm-list a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!)))
    expect((await page.request.get(href.split('#')[0])).status(), href).toBe(200);
  await page.getByRole('link', { name: 'zoom back into the studio' }).click();
  await expect(page).toHaveURL(/\/studio-test\/$/);
  expect(await page.evaluate(() => (document.getElementById('stage') as HTMLElement & { inert: boolean }).inert)).toBe(false);
});

test('music world: families, artists and a tune-in that switches Studio FM only when pressed', async ({ page }) => {
  await page.goto('world/music/');
  await expect(page.locator('.mw-fam')).toHaveCount(5);
  await expect(page.locator('.mw-fam').first()).toContainText('Odeal');
  expect(await page.evaluate(() => document.documentElement.dataset.radio)).not.toBe('playing');
  await page.getByRole('button', { name: /Tune Studio FM to 90\.7/ }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.station)).toBe('pocket');
});

test('the Arena: first-person and sourced', async ({ page }) => {
  await page.goto('world/bonk/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fynn231 on bonk.io');
  await expect(page.locator('.arena-timeline li')).toHaveCount(6);
  await expect(page.locator('.arena-sources a')).toHaveCount(2);
  await expect(page.getByText(/toxic/i)).toHaveCount(0);
  await expect(page.locator('a[href*="docs.google.com"]')).toHaveCount(0);
});
