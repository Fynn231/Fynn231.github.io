/* Shared test fixture: marks the entrance as already seen, so tests start inside the studio
   (the entrance itself is covered in tests/entrance.spec.ts with a fresh context). */
import { test as base, expect } from '@playwright/test';
export const SEEN = () => { try { localStorage.setItem('studio-intro', 'seen'); } catch {} };
export const test = base.extend({
  context: async ({ context }, use) => { await context.addInitScript(SEEN); await use(context); },
});
export { expect };
