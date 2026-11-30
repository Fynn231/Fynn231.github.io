import { test, expect } from '@playwright/test';

test('scene objects are real, named links (A2, A11)', async ({ page }) => {
  await page.goto('');
  const world = page.getByRole('navigation', { name: 'Studio objects' });
  for (const name of ['Mixing desk — Skills', 'Album wall — Projects', 'Wall of Records — Experience', 'Vocal booth — About', 'Session sheet — Résumé', 'Avion — album', 'Studio radio']) {
    await expect(world.getByRole('link', { name })).toHaveCount(1);
  }
});

test('clicking an album dollies the camera and opens its case study', async ({ page }) => {
  await page.goto('');
  // The <a> wrapper has no box of its own; visitors click its visible faces (the cover).
  await page.locator('a.obj[data-id="album:avion"] .cover').click();
  await expect(page).toHaveURL(/projects\/avion\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Avion' })).toBeVisible();
  await expect(page.locator('.tracks h2')).toHaveCount(6);
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'album:avion');
  await expect(page.locator('.camera')).toHaveAttribute('style', /scale\(/);
});

test('keyboard: Tab reaches a scene link, Enter opens, Escape returns home', async ({ page }) => {
  await page.goto('');
  const desk = page.getByRole('link', { name: 'Mixing desk — Skills' });
  await desk.focus();
  await expect(page.locator('.tip')).toHaveText('Mixing desk — Skills');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/skills\/$/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { level: 1, name: 'Fynn Anderson' })).toBeVisible();
});

test('solo on the mixing desk highlights matching work in the scene', async ({ page }) => {
  await page.goto('skills/');
  await page.getByRole('button', { name: 'Solo AI orchestration' }).click();
  await expect(page.getByRole('button', { name: 'Solo AI orchestration' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.obj.solo-match[data-id="album:avion"]')).toHaveCount(1);
  await expect(page.locator('.obj.solo-dim[data-id="album:esg-research"]')).toHaveCount(1);
  await expect(page.locator('.skills-list > li.on h3')).toHaveText('AI orchestration');
});

test('classic view hides the scene and keeps the same content', async ({ page }) => {
  await page.goto('projects/');
  await page.getByRole('button', { name: 'Classic view' }).click();
  await expect(page.locator('#stage')).toBeHidden();
  await expect(page.locator('.album-tile')).toHaveCount(6);
  await page.reload();
  await expect(page.locator('#stage')).toBeHidden();
});

test('reduced motion: camera moves are instant (A12)', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('skills/');
  await expect(page.locator('.camera')).toHaveClass(/instant/);
  await ctx.close();
});

test('works without JavaScript: scene links and content still render', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('projects/avion/');
  await expect(page.getByRole('heading', { level: 1, name: 'Avion' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Mixing desk — Skills' })).toHaveCount(1);
  await ctx.close();
});
