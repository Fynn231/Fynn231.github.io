import { defineConfig, devices } from '@playwright/test';

// Tests run against the PRODUCTION build of the review edition, served under a non-root base path
// so GitHub Pages project-site path bugs are caught locally.
export const BASE = '/studio-test/';
const PORT = 4400;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://127.0.0.1:${PORT}${BASE}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /responsive|smoke/ },
  ],
  webServer: {
    command: `PUBLIC_REVIEW_BUILD=true PUBLIC_AUDIO_FIXTURE=true BASE_PATH=${BASE} OUT_DIR=./dist-test npx astro build && node scripts/serve-static.mjs dist-test ${BASE} ${PORT}`,
    url: `http://127.0.0.1:${PORT}${BASE}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
