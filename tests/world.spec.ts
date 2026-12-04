import { test, expect } from './fixtures';

test('studio world objects are real links to real sections', async ({ page }) => {
  await page.goto('');
  for (const [id, path, hash] of [['window', 'skills/', 'sky'], ['board', 'about/', 'ideas'], ['terminal', 'projects/avion/', 'terminal'], ['shelf', 'about/', 'shelf']]) {
    const a = page.locator(`.obj.hot[data-id="${id}"]`);
    await expect(a, id).toHaveCount(1);
    await expect(a).toHaveAttribute('href', new RegExp(`${path.replace(/\//g, '\\/')}#${hash}$`));
  }
  await page.locator('.studio-map a[data-studio-target="window"]').click();
  await expect(page).toHaveURL(/skills\/#sky$/);
  await expect(page.locator('#sky')).toBeVisible();
  await expect(page.locator('#stage')).toHaveAttribute('data-focus', 'window');
});

test('night window: stars name where each skill was picked up', async ({ page }) => {
  await page.goto('skills/');
  const sky = page.locator('#sky');
  await sky.getByRole('link', { name: 'REST API testing (Software)' }).click();
  await expect(sky.locator('.sky-inspector')).toContainText('Business Analyst Intern at Syntracts');
  await expect(page).toHaveURL(/skills\/$/);
  // No proficiency levels or percentages anywhere in the window.
  await expect(sky.getByText(/%|expert|proficien/i)).toHaveCount(0);
});

test('synth: silent until played, keys and chords respond', async ({ page }) => {
  await page.addInitScript(() => {
    const Real = window.AudioContext;
    (window as any).__ctx = 0;
    window.AudioContext = class extends Real { constructor(o?: AudioContextOptions) { super(o); (window as any).__ctx++; } } as typeof AudioContext;
  });
  await page.goto('about/#next');
  const syn = page.locator('#synth-keys');
  await expect(syn).toBeVisible();
  expect(await page.evaluate(() => (window as any).__ctx)).toBe(0); // no audio before a key press
  const key = (semi: number) => syn.locator(`.kb [data-semi="${semi}"]`);
  await key(0).focus();
  for (const k of ['a', 'd', 'g']) await page.keyboard.down(k);
  await expect(syn.locator('.synth-lcd')).toHaveText('C chord');
  await expect(key(4)).toHaveClass(/on/);
  for (const k of ['a', 'd', 'g']) await page.keyboard.up(k);
  await expect(syn.locator('.synth-lcd')).toHaveText('Ready');
  expect(await page.evaluate(() => (window as any).__ctx)).toBe(1);
  await syn.getByRole('button', { name: 'Octave up' }).click();
  await expect(syn.locator('.syn-oct')).toHaveText('C5');
});

test('Avion terminal: prewritten, labelled, never touches the network', async ({ page }) => {
  await page.goto('projects/avion/#terminal');
  await page.locator('dialog.av-choice').getByRole('button', { name: 'Skip to the case study' }).click();
  const term = page.locator('#terminal');
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await expect(term.locator('.term-out')).toContainText('Not connected to Avion');
  const input = term.locator('#term-in');
  await input.fill('help'); await input.press('Enter');
  await expect(term.locator('.term-out')).toContainText('failover');
  await input.fill('failover'); await input.press('Enter');
  await expect(term.locator('.term-out')).toContainText('configuration, not proof');
  await input.fill('sudo rm -rf'); await input.press('Enter');
  await expect(term.locator('.term-out')).toContainText('no shell, files, network or permissions');
  await term.getByRole('button', { name: 'route' }).click();
  await expect(term.locator('.term-out')).toContainText('illustration: a scripted replay, nothing is executing');
  await expect(term.locator('.term-out')).toContainText('[verified historically]');
  expect(requests).toEqual([]);
});

test('terminal content is readable without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('projects/avion/');
  await expect(page.locator('#terminal .term-window')).toBeHidden();
  await page.locator('#terminal summary').click();
  await expect(page.locator('#terminal .term-static')).toContainText('ordered fallback chain');
  await ctx.close();
});

test('idea board separates concepts from finished work', async ({ page }) => {
  await page.goto('about/#ideas');
  const board = page.locator('#ideas');
  await expect(board.locator('.stage-tag').first()).toBeVisible();
  for (const t of await board.locator('.stage-tag').allTextContents()) expect(['Concept', 'Planned', 'Building', 'Curiosity']).toContain(t);
  await expect(board.locator('.idea', { hasText: 'FL Studio' }).locator('.stage-tag')).toHaveText('Planned');
});

test('illustrated Fynn: talks when asked, AirPods follow the radio, no dead control without JS', async ({ page, browser }) => {
  await page.goto('about/');
  const host = page.getByRole('img', { name: /anime-style drawing of Fynn/ });
  await expect(host).toBeVisible();
  const bubble = page.locator('.listen .bubble');
  await expect(bubble).toContainText("I'm Fynn");
  const talk = page.getByRole('button', { name: /Talk to Fynn/ });
  await talk.click();
  await expect(bubble).toContainText('Studio FM');
  await talk.click();
  await expect(bubble).toContainText('original sketches');
  await expect(page.locator('.host .ph-on')).toHaveCSS('opacity', '0');
  await page.evaluate(() => { document.documentElement.dataset.radio = 'playing'; });
  await expect(page.locator('.host .ph-on')).toHaveCSS('opacity', '1');
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto('about/');
  await expect(p.getByRole('img', { name: /anime-style drawing of Fynn/ })).toBeVisible();
  await expect(p.getByRole('button', { name: /Talk to Fynn/ })).toHaveCount(0);
  await ctx.close();
});

test('studio phone on the wall leads to Contact', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('a.obj[data-id="phone"]')).toHaveAttribute('href', /contact\/$/);
  await expect(page.locator('.studio-map a[data-studio-target="phone"]')).toHaveText(/Studio phone/);
});
