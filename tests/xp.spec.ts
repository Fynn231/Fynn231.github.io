import { test, expect } from './fixtures';

test('missions: off until opted in, then exploring earns XP that persists across pages', async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => localStorage.removeItem('studio-xp'));
  await page.reload();
  const pill = page.locator('.xp-pill');
  await expect(pill).toHaveText(/Missions/);
  // Visiting a page before opting in earns nothing.
  await page.goto('resume/');
  await pill.click();
  await expect(page.getByRole('button', { name: 'Start missions' })).toBeVisible();
  await page.getByRole('button', { name: 'Start missions' }).click();
  await expect(pill).toHaveText(/Visitor · 10 XP/); // the page you're on counts once you opt in
  await page.keyboard.press('Escape');
  await expect(page.locator('.xp-panel')).toBeHidden();
  await page.goto('skills/');
  await page.locator('button.solo').first().click();
  await expect(page.locator('.xp-toast')).toContainText('Solo a channel');
  await page.locator('a[href$="#sky-aws"]').click();
  await expect(pill).toHaveText(/Session guest · 45 XP/);
  await page.goto('contact/');
  await expect(pill).toHaveText(/55 XP/);
  await pill.click();
  await expect(page.locator('.xp-list li.done')).toHaveCount(4);
  await page.getByRole('button', { name: 'Turn missions off' }).click();
  await expect(pill).toHaveText(/Missions/);
});

test('missions: nothing shows without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('about/');
  await expect(page.locator('.xp-pill')).toBeHidden();
  await ctx.close();
});
