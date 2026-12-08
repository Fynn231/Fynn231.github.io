import { test, expect } from './fixtures';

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
  ['work experience', /Roles so far/],
  ['has he won anything', /placed first/],
  ['what projects has he built', /The projects here/],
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
