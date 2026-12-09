import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

// Records what happens to the page content during one tab change.
const watch = (page: Page) => page.evaluate(() => {
  const w = window as any; w.__log = [];
  const tick = () => {
    const m = document.querySelector('main#content')!, h = document.documentElement;
    w.__log.push({ o: +getComputedStyle(m).opacity, cls: [h.classList.contains('leaving'), h.classList.contains('arriving')] });
    if (w.__log.length < 90) requestAnimationFrame(tick);
  };
  tick();
});

for (const view of ['classic', 'studio']) {
  test(`tab to tab fades out and back in (${view} view), then leaves nothing behind`, async ({ page }) => {
    await page.addInitScript((v) => { localStorage.setItem('studio-view', v); localStorage.setItem('studio-intro', 'seen'); }, view);
    await page.goto('about/');
    await watch(page);
    await page.locator('.probar nav a', { hasText: 'Skills' }).click();
    await expect(page).toHaveURL(/skills\/$/);
    await expect(page.getByRole('heading', { name: 'Capabilities' })).toBeVisible();
    await expect(page.locator('main#content')).toHaveCSS('opacity', '1');
    const log: { o: number; cls: boolean[] }[] = await page.evaluate(() => (window as any).__log);
    expect(log.some((f) => f.cls[0]), 'faded out').toBe(true);
    expect(log.some((f) => f.cls[1] && f.o < 0.9), 'faded in').toBe(true);
    await expect(page.locator('html')).not.toHaveClass(/leaving|arriving/);
    await page.goBack();
    await expect(page).toHaveURL(/about\/$/);
    await expect(page.locator('main#content')).toHaveCSS('opacity', '1');
  });
}

test('reduced motion: tabs change with no fade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('about/');
  await watch(page);
  await page.locator('.probar nav a', { hasText: 'Skills' }).click();
  await expect(page.getByRole('heading', { name: 'Capabilities' })).toBeVisible();
  const log: { o: number; cls: boolean[] }[] = await page.evaluate(() => (window as any).__log);
  expect(log.some((f) => f.cls[0] || f.cls[1] || f.o < 1)).toBe(false);
});
