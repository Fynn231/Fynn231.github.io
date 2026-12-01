import { test, expect } from './fixtures';

const ROUTES = ['', 'projects/', 'projects/studyroom/', 'projects/avion/', 'projects/careeros/', 'experience/', 'skills/', 'about/', 'resume/', 'contact/'];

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

test('public: only Fynn-approved entries ship (approved 2026-11-30)', async ({ page }) => {
  await page.goto('projects/');
  await expect(page.locator('.album-tile .t')).toHaveText(['StudyRoom', 'Avion', 'CareerOS']);
  await expect(page.locator('.obj.sleeve')).toHaveCount(3);
  for (const draft of ['esg-research', 'municipal-data', 'beyond-the-track']) {
    expect((await page.request.get(`projects/${draft}/`)).status(), draft).toBe(404);
  }
  await page.goto('experience/');
  await expect(page.locator('.record-list li')).toHaveCount(6);
  await expect(page.getByText('Division I Track & Field')).toHaveCount(0);
  await page.goto('about/');
  await expect(page.locator('.notebook h2')).toHaveText(["What's on the monitors", 'Next session']);
  await expect(page.getByRole('img', { name: /Illustrated studio host/ })).toBeVisible();
  await expect(page.getByText('Japanese & Korean electronic')).toBeVisible();
  await expect(page.getByText(/Skittles/)).toHaveCount(0);
  await expect(page.getByText('To be written with Fynn')).toHaveCount(0);
  await page.goto('contact/');
  await expect(page.getByRole('link', { name: 'github.com/Fynn231' })).toHaveAttribute('href', 'https://github.com/Fynn231');
});

test('public: radio still works', async ({ page }) => {
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
});
