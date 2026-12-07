import { test, expect, SEEN } from './fixtures';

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
  await ctx.addInitScript(SEEN);
  const page = await ctx.newPage();
  await page.goto('skills/');
  await expect(page.locator('.camera')).toHaveClass(/instant/);
  await ctx.close();
});

test('works without JavaScript: classic view with all content', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('projects/avion/');
  await expect(page.getByRole('heading', { level: 1, name: 'Avion' })).toBeVisible();
  await expect(page.locator('#stage')).toBeHidden();
  await expect(page.locator('.view-toggle')).toBeHidden(); // it would do nothing
  await ctx.close();
});

test('record deep link frames that record and list links re-frame it', async ({ page }) => {
  await page.goto('experience/#rec-aws');
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'record:aws');
  await page.locator('.rec-link', { hasText: 'CompTIA Security+' }).click();
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'record:secplus');
});

test('album page pulls its sleeve off the ledge', async ({ page }) => {
  await page.goto('projects/studyroom/');
  const sleeve = page.locator('.obj.sleeve[data-id="album:studyroom"]');
  await expect(sleeve).toHaveClass(/focused/);
  await expect.poll(() => sleeve.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none');
});

test('studio map points at scene objects and opens the radio', async ({ page }) => {
  await page.goto('');
  const map = page.getByRole('list', { name: 'In this studio' });
  await map.getByRole('link', { name: /Vocal booth/ }).hover();
  await expect(page.locator('.obj[data-id="booth"]')).toHaveClass(/hover/);
  await expect(page.locator('.tip')).toHaveText('Vocal booth — About');
  await map.getByRole('link', { name: /Studio radio/ }).click();
  await expect(page.locator('#studio-radio')).toHaveClass(/open/);
});

test('about page renders the personal archive from content', async ({ page }) => {
  await page.goto('about/');
  await expect(page.locator('.notebook h2')).toHaveText(["What's on the monitors", 'The listening shelf', 'Next session', 'What I work on', 'Education', 'Why I build', 'Idea board']);
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'booth');
});

test('monitors and synth open their About notes and keep the camera on them', async ({ page }) => {
  await page.goto('');
  await page.locator('.obj[data-id="speakers"] .spk').first().click();
  await expect(page).toHaveURL(/about\/#music$/);
  await expect(page.locator('#music h2')).toHaveText("What's on the monitors");
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'speakers');
  await page.goto('');
  await page.getByRole('link', { name: 'Synth — Next session' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/about\/#next$/);
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'synth');
  await page.reload();
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'synth');
});

test('back / forward and refresh keep the camera on the right object', async ({ page }) => {
  await page.goto('');
  await page.getByRole('navigation', { name: 'Professional' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'discography');
  await page.locator('a.album-tile', { hasText: 'Avion' }).click();
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'album:avion');
  await page.goBack();
  await expect(page).toHaveURL(/projects\/$/);
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'discography');
  await page.goForward();
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'album:avion');
  await page.reload();
  await expect(page.locator('.obj.focused')).toHaveAttribute('data-id', 'album:avion');
  await page.goBack(); await page.goBack();
  await expect(page.locator('main.intro')).toBeVisible();
  await expect(page.locator('.obj.focused')).toHaveCount(0);
});
