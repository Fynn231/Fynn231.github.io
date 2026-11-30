import { defineConfig, devices } from '@playwright/test';

// Tests run against the PRODUCTION build of the review edition, served under a non-root base path
// so GitHub Pages project-site path bugs are caught locally.
export const BASE = '/studio-test/';
export const PUBLIC_BASE = '/studio-public/';
const PORT = 4400;

// LIVE_URL=https://fynn231.github.io/ npx playwright test --project public  → runs the public-edition checks
// against the deployed site instead of a local build (no local servers are started).
const LIVE = process.env.LIVE_URL;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://127.0.0.1:${PORT}${BASE}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } }, testIgnore: /public\.spec/ },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /responsive|smoke/ },
    // The PUBLIC edition (what would deploy today): approved content only, served under its own base path.
    { name: 'public', use: { ...devices['Desktop Chrome'], baseURL: LIVE || `http://127.0.0.1:4401${PUBLIC_BASE}` }, testMatch: /public\.spec/ },
  ],
  webServer: LIVE ? undefined : [{
    command: `PUBLIC_REVIEW_BUILD=true PUBLIC_AUDIO_FIXTURE=true BASE_PATH=${BASE} OUT_DIR=./dist-test npx astro build && node scripts/serve-static.mjs dist-test ${BASE} ${PORT}`,
    url: `http://127.0.0.1:${PORT}${BASE}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  }, {
    command: `BASE_PATH=${PUBLIC_BASE} OUT_DIR=./dist-public-test npx astro build && node scripts/serve-static.mjs dist-public-test ${PUBLIC_BASE} 4401`,
    url: `http://127.0.0.1:4401${PUBLIC_BASE}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  }],
});
