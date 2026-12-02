import type { Page } from '@playwright/test';
export const ROUTES = ['', 'projects/', 'projects/studyroom/', 'projects/avion/', 'projects/careeros/', 'experience/', 'skills/', 'about/', 'resume/', 'contact/', 'world/', 'world/music/'];
export function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return errors;
}
