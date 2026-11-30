import { test, expect } from '@playwright/test';

const ROUTES = ['', 'projects/', 'experience/', 'skills/', 'about/', 'resume/', 'contact/'];

for (const r of ROUTES) {
  test(`public /${r}: renders, no review material, no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByText(/review build/i)).toHaveCount(0);
    await expect(page.locator('.draft-box, .caveat')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test('public: with nothing approved yet, pages show honest empty states', async ({ page }) => {
  await page.goto('projects/');
  await expect(page.getByText('Case studies are being prepared')).toBeVisible();
  await expect(page.locator('.obj.sleeve')).toHaveCount(0);   // no albums on the wall either
  await page.goto('experience/');
  await expect(page.getByText('Experience entries are being confirmed')).toBeVisible();
  const res = await page.goto('projects/avion/');
  expect(res?.status()).toBe(404);                              // draft case studies are not built at all
});

test('public: radio still works', async ({ page }) => {
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
});
