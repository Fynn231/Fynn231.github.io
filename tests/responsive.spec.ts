import { test, expect, SEEN } from './fixtures';
import { ROUTES } from './helpers';

const SIZES: [string, number, number][] = [['320', 320, 640], ['390', 390, 844], ['tablet', 768, 1024], ['landscape phone', 844, 390], ['laptop', 1280, 720]];

for (const [name, width, height] of SIZES) {
  test(`${name} (${width}×${height}): no horizontal overflow; Résumé link fully visible (A3, A10)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height } });
    await ctx.addInitScript(SEEN);
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      await page.goto(r);
      const over = await page.evaluate(() => {
        const o = document.documentElement.scrollWidth - window.innerWidth;
        if (o <= 0) return o;
        const wide = [...document.querySelectorAll('body *')].filter((e) => !e.closest('#stage') && e.getBoundingClientRect().right > innerWidth + 1).slice(0, 4)
          .map((e) => `${e.tagName}.${String((e as HTMLElement).className).slice(0, 40)}→${Math.round(e.getBoundingClientRect().right)}`);
        const st = document.getElementById('stage')!, cs = getComputedStyle(st);
        return `${location.pathname} ${o}px stage[contain=${cs.contain} overflow=${cs.overflow} pos=${cs.position} w=${Math.round(st.getBoundingClientRect().width)} sw=${st.scrollWidth}] ${document.readyState}: ${wide.join(' | ')}`;
      });
      expect(over, `/${r}`).toBeLessThanOrEqual(0);
      const box = await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Résumé' }).boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= width && box.y + box.height <= height, `Résumé visible on /${r}`).toBeTruthy();
    }
    await ctx.close();
  });
}

test('short landscape uses the stacked layout (content not hidden behind the scene)', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 } });
  await ctx.addInitScript(SEEN);
  const page = await ctx.newPage();
  await page.goto('');
  expect(await page.locator('main').evaluate((el) => getComputedStyle(el).position)).not.toBe('fixed');
  await ctx.close();
});
