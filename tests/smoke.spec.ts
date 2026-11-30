import { test, expect } from '@playwright/test';
import { ROUTES, collectErrors } from './helpers';
import { BASE } from '../playwright.config';

for (const r of ROUTES) {
  test(`route /${r} renders with professional bar and no errors`, async ({ page }) => {
    const errors = collectErrors(page);
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    const nav = page.getByRole('navigation', { name: 'Professional' });
    for (const name of ['About', 'Experience', 'Projects', 'Skills', 'Résumé', 'Contact']) await expect(nav.getByRole('link', { name })).toBeVisible();
    // every internal link respects the base path
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const h of hrefs) expect(h.startsWith(BASE), `${h} should start with ${BASE}`).toBeTruthy();
    expect(errors).toEqual([]);
  });
}

test('résumé and contact are one click from the home page (A4)', async ({ page }) => {
  await page.goto('');
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Résumé' }).click();
  await expect(page).toHaveURL(/resume\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Résumé' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Get in touch' })).toBeVisible();
});

test('unknown routes show the 404 page', async ({ page }) => {
  const res = await page.goto('no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: /nothing on this channel/i })).toBeVisible();
});

test('internal links all resolve (A13)', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const r of ROUTES) {
    await page.goto(r);
    for (const h of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href.split('#')[0]))) seen.add(h);
  }
  for (const u of seen) expect((await request.get(u)).status(), u).toBe(200);
});
