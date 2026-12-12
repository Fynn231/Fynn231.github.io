import { test, expect } from './fixtures';
import AxeBuilder from '@axe-core/playwright';

// Questions a recruiter might type, including the ones that failed on the live site (2026-12-08).
const CASES: [string, RegExp][] = [
  ['what year did Fynn graduate', /May 2026/],
  ['when did Fynn graudate', /May 2026/],
  ['when did Fynn get his certifcations', /AWS Certified.*earned Oct 2026.*Security\+ \(earned Sep 2026\)/],
  ['what is avion', /personal AI operating layer/],
  ['what is encore', /^encore: .*Spotify.*Built with/],
  ['what is study room', /^StudyRoom: .*study workspace/],
  ['whats careeros', /^CareerOS: /],
  ['tell me about the ESG project', /^ESG Equity Research/],
  ['what did he do at Syntracts', /Business Analyst Intern at Syntracts.*contract-review/],
  ['jasmine energy?', /Data Analyst Intern at Jasmine Energy/],
  ['where did Fynn go to school', /University of Maryland/],
  ['what is his GPA', /doesn't list a GPA/],
  ['does he know python', /Python is listed/],
  ['experience with docker?', /Docker is listed/],
  ['does he know java', /don't see that one/],
  ['is he AWS certified', /AWS Certified Developer.*Oct 2026/],
  ['when did he get security+', /September 2026.*September 2029/],
  ['any internships', /Syntracts.*Jasmine Energy/],
  ['work experience', /roles so far/],
  ['has he won anything', /first places/],
  ['what projects has he built', /6 projects here/],
  ['what are his skills', /Skills on this site include/],
  ['who is Fynn', /Fynn Anderson is/],
  ['how can I email him', /fynnanderson231@gmail\.com/],
  ['what is his salary expectation', /won't guess/],
  ['where does he live', /won't guess/],
  ['is he a US citizen', /lists U\.S\. Citizen/],
  ['will he need visa sponsorship?', /lists U\.S\. Citizen/],
  ['is he available to start', /won't guess/],
  ['what music does he like', /R&B/],
  ['did he use AI to build these', /AI-assisted/],
  ['did he work at Bloomberg', /wasn't employed by Bloomberg/],
  ['where does he work now', /doesn't list a current job/],
  ['did he go to grad school', /no graduate study/],
  ['can he do data analysis', /Data analytics: yes/],
  ['has he used kubernetes', /don't see that one/],
  ['which project should I look at first? any you recommend?', /^Start with StudyRoom/],
  ['how did he make the music', /^Fynn programmed it/],
  ['did he compose the music on the website', /^Fynn programmed it/],
  ['how are the songs generated?', /^Fynn programmed it/],
  ['what are avions abilities', /^My abilities/],
  ['what can Avion do?', /^My abilities/],
  ['what projects has Fynn done', /^6 projects here/],
  ['how many', /^6 projects here/],
  ['how many certifications does he have', /^2 certifications/],
  ['how many internships', /^2 internships/],
  ['can you turn light mode', /^Light side on/],
  ['go back to normal', /^Back to the base form/],
  ['what is the meaning of life', /I only know what's on this site/],
];

test('the guide answers recruiter questions, typos included', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  const input = page.locator('#guide-in');
  for (const [q, answer] of CASES) {
    await input.fill(q);
    await input.press('Enter');
    await expect.soft(page.locator('.guide-log .g-avion').last().locator('p').first(), q).toHaveText(answer);
  }
  // A follow-up stays on the project just asked about.
  for (const q of ['what is encore', 'what is it built with?']) { await input.fill(q); await input.press('Enter'); }
  await expect(page.locator('.guide-log .g-avion').last()).toContainText('SQLite');
});

test('Avion restyles whichever view you are in: Light and Dark stick across pages, Base puts it back', async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem('studio-view')) localStorage.setItem('studio-view', 'studio'); });
  await page.goto('about/');
  const html = page.locator('html');
  await expect(html).not.toHaveAttribute('data-look', /./);
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  await page.locator('#guide-in').fill('can you turn light mode');
  await page.locator('#guide-in').press('Enter');
  await expect(html).toHaveAttribute('data-look', 'light');
  await expect(html).not.toHaveClass(/classic/); // stays in the studio
  await expect(page.locator('main.page')).toHaveCSS('background-color', 'rgba(255, 253, 247, 0.97)');
  await expect(page.locator('.floor').first()).toHaveCSS('background-image', /rgb\(247, 244, 236\)/);
  await page.locator('.g-looks button[data-look="dark"]').last().click();
  await expect(html).toHaveAttribute('data-look', 'dark');
  await page.locator('.probar nav a', { hasText: 'Skills' }).click();
  await expect(page).toHaveURL(/skills\/$/);
  await expect(html).toHaveAttribute('data-look', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('data-look', 'dark');
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  const ask = async (q: string) => { await page.locator('#guide-in').fill(q); await page.locator('#guide-in').press('Enter'); };
  await ask('base form');
  await expect(html).not.toHaveAttribute('data-look', /./);
  // Naming a view goes there.
  await ask('turn classic view dark');
  await expect(html).toHaveClass(/classic/);
  await ask('turn the studio mode dark');
  await expect(html).not.toHaveClass(/classic/);
  await expect(html).toHaveAttribute('data-look', 'dark');
  await expect(page.locator('.floor').first()).toHaveCSS('background-image', /rgb\(23, 17, 26\)/);
});

test('Avion looks: Light and Dark keep readable contrast on every page', async ({ page }) => {
  test.setTimeout(360_000);
  for (const [view, look] of [['classic', 'light'], ['classic', 'dark'], ['studio', 'light'], ['studio', 'dark']]) {
    await page.goto('');
    await page.evaluate(([v, l]) => { localStorage.setItem('studio-view', v); localStorage.setItem('avion-look', l); }, [view, look]);
    for (const r of ['', 'about/', 'experience/', 'projects/', 'projects/studyroom/', 'skills/', 'resume/', 'contact/']) {
      await page.goto(r);
      await page.waitForTimeout(400);
      const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      expect(violations.flatMap((v) => v.nodes.map((n) => n.target.join(' '))), `${view} ${look} /${r}`).toEqual([]);
    }
  }
});

test('Avion\'s Light/Dark choice stays readable when a look is already on', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('studio-view', 'studio'); localStorage.setItem('avion-look', 'light'); });
  await page.goto('projects/avion/');
  await expect(page.locator('.av-ask')).toBeVisible();
  await expect(page.locator('.av-ask')).toHaveCSS('color', 'rgb(184, 169, 148)');
});

test('on the Avion page, asking for a side changes it too, and the front door keeps its own colours', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('studio-view', 'classic'); if (!localStorage.getItem('avion-side')) localStorage.setItem('avion-side', 'light'); });
  await page.goto('projects/avion/');
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  await page.locator('#guide-in').fill('turn the studio mode dark');
  await page.locator('#guide-in').press('Enter');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-reality', 'dark');
  await expect(page.locator('dialog.av-choice')).not.toBeVisible();
  await page.goto('?intro=1');
  await expect(html).toHaveClass(/entering/);
  await expect(html).toHaveCSS('--paper', '#efe6d8');
});

test('switching looks plays the crossing-over wipe, and skips it with reduced motion', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('studio-view', 'classic');
    new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => { const c = (n as Element).className; if (typeof c === 'string' && c.startsWith('av-wipe')) ((window as any).__wipes ||= []).push(c); }))).observe(document, { childList: true, subtree: true });
  });
  const ask = async (q: string) => { await page.locator('#guide-in').fill(q); await page.locator('#guide-in').press('Enter'); };
  const wipes = () => page.evaluate(() => (window as any).__wipes || []);
  await page.goto('');
  await page.getByRole('button', { name: /Ask Avion/ }).click();
  for (const [q, look] of [['light mode', 'light'], ['dark mode', 'dark']]) { await ask(q); await expect(page.locator('html')).toHaveAttribute('data-look', look); }
  await ask('base form');
  await expect(page.locator('html')).not.toHaveAttribute('data-look', /./);
  expect(await wipes()).toEqual(['av-wipe av-wipe-light', 'av-wipe av-wipe-dark', 'av-wipe av-wipe-base']);
  await expect(page.locator('.av-wipe')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ask('dark mode');
  await expect(page.locator('html')).toHaveAttribute('data-look', 'dark');
  expect(await wipes()).toHaveLength(3);
});
