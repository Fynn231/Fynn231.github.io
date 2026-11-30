import { test, expect } from '@playwright/test';
import { ROUTES } from './helpers';

for (const width of [320, 390, 768]) {
  test(`no horizontal overflow at ${width}px (A10)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      await page.goto(r);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over, `/${r}`).toBeLessThanOrEqual(0);
    }
    await ctx.close();
  });
}
