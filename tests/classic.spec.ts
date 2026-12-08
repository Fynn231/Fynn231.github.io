import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ROUTES } from './helpers';
// Fresh visitors, no stored choice: the site opens in classic view and the studio is opt-in.

test('a first visit (also from /start/) opens in classic view with the studio on offer', async ({ page }) => {
  for (const r of ['', 'start/']) {
    await page.goto(r);
    await expect(page).toHaveURL(/\/studio-test\/$/);
    await expect(page.locator('#entrance')).toBeHidden();
    await expect(page.locator('#stage')).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeVisible();
    await expect(page.locator('.home-work .showcase > li')).toHaveCount(3);
    const photo = page.getByRole('img', { name: /cap and gown/ });
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(720);
    await expect(page.locator('.xp-pill')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Studio view', exact: true })).toBeVisible();
  }
  await page.getByRole('link', { name: /Step into the studio/ }).click();
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.locator('#entrance')).toBeHidden({ timeout: 6000 });
  await expect(page.locator('#stage')).toBeVisible();
  await page.locator('.probar nav a', { hasText: 'Skills' }).click();
  await expect(page).toHaveURL(/skills\/$/);
  await expect(page.locator('#stage')).toBeVisible();              // the choice carries across pages…
  await page.getByRole('button', { name: 'Classic view' }).click();
  await page.goto('');
  await expect(page.locator('#stage')).toBeHidden();               // …and so does changing your mind
});

test('Studio view button: the door from home the first time, in place on other pages', async ({ page }) => {
  await page.goto('skills/');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Studio view', exact: true }).click();
  await expect(page).toHaveURL(/skills\/$/);
  await expect(page.locator('#stage')).toBeVisible();
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'desk');
  await expect(page.locator('.camera')).toHaveAttribute('style', /scale\(/);
  await page.getByRole('button', { name: 'Classic view' }).click();
  await page.goto('');
  await page.getByRole('button', { name: 'Studio view', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Fynn Anderson' })).toBeVisible();
});

test("Avion's page stays a plain case study in classic view until you ask for its world", async ({ page }) => {
  await page.goto('projects/avion/');
  await page.waitForTimeout(900);                                  // longer than the choice screen's delay
  const dialog = page.locator('dialog.av-choice'), html = page.locator('html');
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: "Enter Avion's world in studio view" }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: /Dark/ }).click();
  await expect(html).toHaveAttribute('data-reality', 'dark');
  await expect(page.locator('#stage .av-pin')).toHaveCount(8);
  await page.getByRole('button', { name: 'Classic view' }).click();
  await expect(html).not.toHaveAttribute('data-reality', /./);
  await page.reload();
  await expect(html).not.toHaveAttribute('data-reality', /./);
  await page.getByRole('button', { name: 'Studio view', exact: true }).click(); // the remembered side comes back with the studio
  await expect(html).toHaveAttribute('data-reality', 'dark');
});

test('classic view: no horizontal overflow at phone widths, no serious axe issues', async ({ page }) => {
  test.setTimeout(90_000);
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const r of ROUTES) {
      await page.goto(r);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width} /${r}`).toBeLessThanOrEqual(0);
      if (width === 320) continue;
      const bad = (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`), `${width} /${r}`).toEqual([]);
    }
  }
});

test('classic projects page: a row per project with story and links; the tools strip can be paused', async ({ page }) => {
  await page.goto('projects/');
  await expect(page.locator('.showcase > li')).toHaveCount(6);
  await expect(page.locator('.album-tile').first()).toBeHidden();
  await expect(page.getByRole('link', { name: 'Live demo: CareerOS' })).toBeVisible();
  await page.getByRole('link', { name: 'Case study: StudyRoom' }).click();
  await expect(page).toHaveURL(/projects\/studyroom\/$/);
  await page.goto('');
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.locator('.ticker ul').first()).toHaveCSS('animation-play-state', 'paused');
});

test('tablet widths: the name and the Studio view button stay fully on screen', async ({ page }) => {
  for (const width of [761, 800, 900, 1024, 1140, 1200]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('');
    for (const el of [page.locator('.intro h1 span').last(), page.getByRole('button', { name: 'Studio view', exact: true }), page.getByRole('link', { name: 'Back to the start' })]) {
      const box = (await el.boundingBox())!;
      expect(box.x + box.width, `${width}`).toBeLessThanOrEqual(width);
    }
    expect(await page.locator('.intro h1 span').last().evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().right <= innerWidth - 8; }), `${width} name`).toBe(true);
  }
});
