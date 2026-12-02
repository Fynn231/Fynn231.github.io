import { test, expect } from './fixtures';

const ROUTES = ['', 'projects/', 'projects/studyroom/', 'projects/avion/', 'projects/careeros/', 'experience/', 'skills/', 'about/', 'resume/', 'contact/'];

for (const r of ROUTES) {
  test(`public /${r}: renders, no review material, no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByText(/review build/i)).toHaveCount(0);
    await expect(page.locator('.draft-box, .caveat')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test('public: only Fynn-approved entries ship (approved 2026-11-30)', async ({ page }) => {
  await page.goto('projects/');
  await expect(page.locator('.album-tile .t')).toHaveText(['StudyRoom', 'Avion', 'CareerOS', 'ESG Equity Research', 'Town of Landover Hills Capstone']);
  await expect(page.locator('.obj.sleeve')).toHaveCount(5);
  for (const draft of ['beyond-the-track']) {
    expect((await page.request.get(`projects/${draft}/`)).status(), draft).toBe(404);
  }
  // World of Fynn: the bonk.io world (wording approved by Fynn 2026-12-02) ships without a draft flag; the arcade stays a sign.
  await page.goto('world/');
  await expect(page.locator('.wm-list a[href$="world/bonk/"]')).toHaveCount(1);
  await expect(page.locator('.wm-list li[data-place="arcade"]')).toContainText('Opening soon');
  await page.goto('world/bonk/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fynn231 on bonk.io');
  await expect(page.locator('.caveat')).toHaveCount(0);
  await expect(page.getByText(/toxic/i)).toHaveCount(0);
  await page.goto('experience/');
  await expect(page.locator('.record-list li')).toHaveCount(9);
  await expect(page.locator('.record-list').getByText('Division I Track & Field', { exact: true })).toBeVisible();
  // Timeline: approved 2026-12-01 entries only; pending inventory items never ship.
  await expect(page.locator('.lane .clip')).toHaveCount(13);
  await expect(page.locator('.bin-clip')).toHaveCount(6);
  await expect(page.getByText(/Bloomberg[^.]*(employ|intern|job)/i)).toHaveCount(0);
  for (const pending of ['Gilead', 'Fountain Group', '240', '421-8130'])
    await expect(page.getByText(pending, { exact: false })).toHaveCount(0);
  await page.goto('about/');
  await expect(page.locator('.notebook h2')).toHaveText(["What's on the monitors", 'The listening shelf', 'Next session', 'Idea board']);
  // Idea board: concepts are labelled; the draft ESG idea and any pending client names stay out.
  await expect(page.locator('.idea')).toHaveCount(7);
  // Shelf: family sleeves are artwork; only the five approved playlists are links, with tracking/invite tokens stripped.
  await expect(page.locator('div.lp-sleeve')).toHaveCount(5);
  await expect(page.locator('a.lp-sleeve')).toHaveCount(5);
  for (const href of await page.locator('a.lp-sleeve').evaluateAll((as) => as.map((a) => a.getAttribute('href'))))
    expect(href).toMatch(/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]{22}$/);
  await expect(page.getByRole('img', { name: /Illustrated studio host/ })).toBeVisible();
  await expect(page.getByText('Japanese & Korean electronic')).toBeVisible();
  await expect(page.getByText(/Skittles/)).toHaveCount(0);
  await expect(page.getByText('To be written with Fynn')).toHaveCount(0);
  await page.goto('skills/');
  await expect(page.locator('#sky .star')).toHaveCount(23);
  await page.goto('contact/');
  await expect(page.getByText(/AI-assisted engineering and review/)).toHaveCount(0);
  // Everything on the public site speaks in Fynn's own first-person voice.
  for (const r of ['about/', 'projects/studyroom/', 'projects/careeros/', 'projects/avion/', 'projects/esg-research/', 'projects/municipal-data/', 'contact/']) {
    await page.goto(r);
    const body = await page.locator('main').innerText();
    expect(body, r).not.toMatch(/\bFynn('s)? (designed|worked|translated|is a|led)|by Fynn\b|\bnot Fynn's\b|About Fynn/);
  }
  await page.goto('contact/');
  await expect(page.getByRole('link', { name: 'github.com/Fynn231' })).toHaveAttribute('href', 'https://github.com/Fynn231');
  await expect(page.getByRole('link', { name: 'fynnanderson231@gmail.com' })).toHaveAttribute('href', 'mailto:fynnanderson231@gmail.com');
  await expect(page.getByRole('link', { name: /linkedin\.com\/in\/fynn-anderson/ })).toBeVisible();
  await page.goto('resume/');
  const pdf = page.getByRole('link', { name: 'Download PDF' });
  expect((await page.request.get(await pdf.getAttribute('href') as string)).headers()['content-type']).toContain('pdf');
});

test('public: radio still works', async ({ page }) => {
  await page.goto('');
  await page.locator('.dock-bar .dock-play').click();
  await expect(page.locator('.dock-bar .dock-state')).toHaveText('On air · dev signal');
});
