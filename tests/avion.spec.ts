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
  await page.locator('.guide-log a', { hasText: 'Contact Fynn' }).last().click();
  await expect(page).toHaveURL(/contact\/$/);
  await expect(page.locator('.guide-panel')).toBeHidden();
});

test('avion world without JavaScript: the tour is plain content and nothing pops up', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('projects/avion/');
  await expect(page.getByRole('heading', { name: 'Inside Avion' })).toBeVisible();
  await expect(page.locator('.av-stops li')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: /final form/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /game world/i })).toBeVisible();
  await expect(page.locator('dialog.av-choice')).toBeHidden();
  await expect(page.locator('#avion-guide')).toBeHidden();
  await ctx.close();
});

const enterDark = async (page: import('@playwright/test').Page) => {
  await page.goto('projects/');
  await page.evaluate(() => { localStorage.removeItem('avion-side'); sessionStorage.clear(); });
  await page.locator('a.album-tile[href$="projects/avion/"]').first().click();
  await page.locator('dialog.av-choice').getByRole('button', { name: /Dark/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'dark');
};

test("avion world paths: albums stay inside, other objects are locked, the tour leads the way", async ({ page }) => {
  await enterDark(page);
  const stage = page.locator('#stage');
  await expect(stage.locator('.av-hint')).toContainText('glowing object');
  await expect(stage.locator('.av-pin')).toHaveCount(8);
  // Any album sleeve → the track record, not another project.
  await stage.locator('a.obj.sleeve[data-id="album:studyroom"]').evaluate((el) => (el as HTMLElement).click());
  await expect(page).toHaveURL(/projects\/avion\/(\?.*)?#projects$/);
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'dark');
  await expect(stage).toHaveAttribute('data-focus', 'discography');
  // Locked objects do nothing but explain.
  const speakers = stage.locator('a.obj[data-id="speakers"]');
  await expect(speakers).toHaveAttribute('aria-disabled', 'true');
  await expect(speakers).toHaveAttribute('tabindex', '-1');
  await speakers.evaluate((el) => (el as HTMLElement).click());
  await expect(page).toHaveURL(/#projects$/);
  await expect(stage.locator('.av-hint')).toContainText("not Avion's world");
  // The tour: Start → stop 1, Next → stop 2; the camera follows and focus lands on the stop.
  await page.getByRole('link', { name: 'Start the tour →' }).click();
  await expect(stage).toHaveAttribute('data-focus', 'desk');
  await page.locator('#routing .av-next').click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(stage).toHaveAttribute('data-focus', 'records');
  await expect(page.locator('#skills')).toBeFocused();
  await stage.locator('a.obj[data-id="synth"]').evaluate((el) => (el as HTMLElement).click());
  await expect(page).toHaveURL(/#final-form$/);
  await stage.locator('a.obj[data-id="board"]').evaluate((el) => (el as HTMLElement).click());
  await expect(page).toHaveURL(/#game-world$/);
  await page.locator('#game-world .av-next').click();
  await expect(page).toHaveURL(/#terminal$/);
});

test('avion world paths: back/forward, Escape and the guide keep the studio consistent', async ({ page }) => {
  await enterDark(page);
  const stage = page.locator('#stage');
  // Leave through the top bar, then come back with the browser's Back button.
  await page.locator('.probar nav a', { hasText: 'Experience' }).click();
  await expect(page).toHaveURL(/experience\/$/);
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  await expect(stage.locator('.av-pin')).toHaveCount(0);
  await expect(stage.locator('.av-locked')).toHaveCount(0);
  await expect(stage.locator('a.obj[data-id="speakers"]')).not.toHaveAttribute('aria-disabled', /./);
  await page.goBack();
  await expect(page).toHaveURL(/projects\/avion\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'dark');
  await expect(stage.locator('.av-pin')).toHaveCount(8);
  await expect(page.locator('dialog.av-choice')).toBeHidden();
  // Escape closes the album back to the (normal) studio.
  await page.locator('main').click({ position: { x: 20, y: 200 } });
  await page.keyboard.press('Escape');
  await expect(page).not.toHaveURL(/avion/);
  await expect(page.locator('html')).not.toHaveAttribute('data-reality', /./);
  // The guide's link brings you back in, on the remembered side.
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  await page.locator('.guide-chips').getByRole('button', { name: 'What is Avion?' }).click();
  await page.locator('.guide-log a', { hasText: "Enter Avion's world" }).click();
  await expect(page).toHaveURL(/projects\/avion\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-reality', 'dark');
  // Leaving the world in place restores every object.
  await page.getByRole('button', { name: "Leave Avion's world" }).click();
  await expect(stage.locator('.av-pin, .av-locked, .av-stop')).toHaveCount(0);
  await expect(stage.locator('a.obj[data-id="desk"]')).toHaveAttribute('href', /skills\/$/);
  await expect(stage.locator('.av-hint')).toHaveCount(0);
});
