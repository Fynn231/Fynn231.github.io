import { test, expect } from './fixtures';

test("avion world: choose a side, the studio changes, and leaving restores it", async ({ page }) => {
  await page.goto('projects/');
  await page.evaluate(() => { localStorage.removeItem('avion-side'); sessionStorage.clear(); });
  await page.goto('projects/avion/');
  const dialog = page.locator('dialog.av-choice');
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  await dialog.getByRole('button', { name: /Dark/ }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'dark');
  // Five studio objects become the tour's stops.
  const desk = page.locator('#stage .obj[data-id="desk"]');
  await expect(desk).toHaveAttribute('href', '#routing');
  await expect(desk).toHaveAttribute('aria-label', /Routing desk/);
  await page.getByRole('button', { name: 'Switch to the light side' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'light');
  // Anywhere else, the normal studio.
  await page.locator('.probar nav a', { hasText: 'Skills' }).click();
  await expect(page).toHaveURL(/skills\/$/);
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  await expect(desk).toHaveAttribute('href', /skills\/$/);
  // Coming back remembers the side, without asking again.
  await page.goto('projects/avion/');
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'light');
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: "Leave Avion's world" }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  await expect(page.getByRole('button', { name: "Enter Avion's world" })).toBeVisible();
});

test('avion world: Skip and Escape go straight to the case study', async ({ page }) => {
  await page.goto('projects/');
  await page.evaluate(() => { localStorage.removeItem('avion-side'); sessionStorage.clear(); });
  await page.goto('projects/avion/');
  await expect(page.locator('dialog.av-choice')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.av-choice')).toBeHidden();
  await expect(page).toHaveURL(/projects\/avion\/$/); // Escape closed the choice, not the page
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  await expect(page.getByRole('heading', { name: 'Inside Avion' })).toBeVisible();
});

test('avion guide: scripted answers with links, honest label', async ({ page }) => {
  await page.goto('experience/');
  const orb = page.getByRole('button', { name: /Ask Avion/ });
  await orb.click();
  await expect(page.getByText('not the live Avion')).toBeVisible();
  await page.locator('.guide-chips').getByRole('button', { name: 'Résumé' }).click();
  await expect(page.locator('.guide-log a', { hasText: 'Open the résumé' })).toHaveAttribute('href', /resume\/$/);
  await page.locator('#guide-in').fill('what is the meaning of life');
  await page.keyboard.press('Enter');
  await expect(page.locator('.guide-log')).toContainText("I only know what's on this site");
  await page.locator('#guide-in').fill('how do I contact him?');
  await page.keyboard.press('Enter');
  await page.locator('.guide-log a', { hasText: 'Contact Fynn' }).click();
  await expect(page).toHaveURL(/contact\/$/);
  await expect(page.locator('.guide-panel')).toBeHidden();
});

test('avion world without JavaScript: the tour is plain content and nothing pops up', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('projects/avion/');
  await expect(page.getByRole('heading', { name: 'Inside Avion' })).toBeVisible();
  await expect(page.locator('.av-stops li')).toHaveCount(5);
  await expect(page.locator('dialog.av-choice')).toBeHidden();
  await expect(page.locator('#avion-guide')).toBeHidden();
  await ctx.close();
});
