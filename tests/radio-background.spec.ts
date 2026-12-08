import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

// Hidden tabs run timers about once a second (and phones can freeze them completely). The synth must neither leave
// holes nor fire all the missed notes at once. Headless Chrome doesn't throttle, so the test does it.
async function setup(page: Page) {
  await page.addInitScript(() => {
    const w = window as any;
    w.__notes = [];
    // Noise hits (hats, snares) have their own start(), so wrap both or half the beat goes unheard.
    for (const proto of [AudioScheduledSourceNode.prototype, AudioBufferSourceNode.prototype] as any[]) {
      const start = proto.start;
      proto.start = function (when = 0, ...rest: number[]) {
        if (when > 0) w.__notes.push({ when, now: this.context.currentTime });
        return start.call(this, when, ...rest);
      };
    }
    const real = window.setInterval.bind(window);
    window.setInterval = ((fn: () => void, ms = 0, ...a: unknown[]) => {
      let last = 0;
      return real(() => {
        if (w.__frozen) return;
        const t = performance.now();
        if (w.__hidden && t - last < 1000) return;
        last = t; fn();
      }, ms, ...a as []);
    }) as typeof window.setInterval;
    Object.defineProperty(document, 'hidden', { get: () => !!w.__hidden, configurable: true });
    Object.defineProperty(document, 'visibilityState', { get: () => (w.__hidden ? 'hidden' : 'visible'), configurable: true });
  });
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
}
const setHidden = (page: Page, v: boolean) => page.evaluate((v) => { (window as any).__hidden = v; document.dispatchEvent(new Event('visibilitychange')); }, v);
const notes = (page: Page) => page.evaluate(() => (window as any).__notes as { when: number; now: number }[]);
const late = (list: { when: number; now: number }[]) => list.filter((n) => n.when < n.now - 0.05).length;

test('a hidden tab keeps the beat: no holes and no late bursts', async ({ page }) => {
  await setup(page);
  await page.waitForTimeout(800);
  await page.evaluate(() => ((window as any).__notes = []));
  await setHidden(page, true);
  await page.waitForTimeout(4500);
  const list = await notes(page);
  expect(late(list), 'notes scheduled in the past').toBe(0);
  const times = [...new Set(list.map((n) => n.when))].sort((a, b) => a - b);
  const gap = Math.max(...times.slice(1).map((t, i) => t - times[i]));
  expect(gap, 'longest silence between notes (s)').toBeLessThan(0.7);
});

test('after being frozen, it picks up from now instead of replaying what it missed, and stays on air', async ({ page }) => {
  await setup(page);
  await page.waitForTimeout(800);
  await setHidden(page, true);
  await page.evaluate(() => { (window as any).__frozen = true; });
  await page.waitForTimeout(4000);
  await page.evaluate(() => { (window as any).__notes = []; (window as any).__frozen = false; });
  await setHidden(page, false);
  await page.waitForTimeout(1200);
  const list = await notes(page);
  expect(list.length).toBeGreaterThan(0);
  expect(late(list), 'notes scheduled in the past').toBe(0);
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
});
