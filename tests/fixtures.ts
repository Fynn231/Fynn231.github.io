/* Shared test fixture: a visitor who has already chosen studio view. Classic is the site's default, covered with a
   fresh context in tests/classic.spec.ts; the front door is covered in tests/entrance.spec.ts. */
import { test as base, expect } from '@playwright/test';
export const SEEN = () => { try { localStorage.setItem('studio-intro', 'seen'); if (!localStorage.getItem('studio-view')) localStorage.setItem('studio-view', 'studio'); } catch {} };
export const test = base.extend({
  context: async ({ context }, use) => { await context.addInitScript(SEEN); await use(context); },
});
export { expect };
