// QA screenshot sweep: every route × viewport, on a production build served Pages-style.
// Usage: npm run build:review && node qa/screens.mjs   (writes qa/screens/<size>/<route>.png)
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const PORT = 4410, BASE = '/';
const ROUTES = ['', 'projects/', 'projects/avion/', 'projects/esg-research/', 'projects/beyond-the-track/', 'experience/', 'skills/', 'about/', 'resume/', 'contact/', 'missing/'];
const SIZES = { desktop: [1440, 900], laptop: [1280, 720], tablet: [768, 1024], phone: [390, 844], small: [320, 640], landscape: [844, 390] };

const server = spawn('node', ['scripts/serve-static.mjs', 'dist', BASE, String(PORT)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 600));
const browser = await chromium.launch();
try {
  for (const [name, [w, h]] of Object.entries(SIZES)) {
    fs.mkdirSync(`qa/screens/${name}`, { recursive: true });
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    for (const r of ROUTES) {
      await page.goto(`http://127.0.0.1:${PORT}${BASE}${r}`);
      await page.waitForTimeout(1100); // camera settles
      await page.screenshot({ path: `qa/screens/${name}/${(r || 'home').replace(/\//g, '_').replace(/_$/, '') || 'home'}.jpg`, type: 'jpeg', quality: 70 });
    }
    await page.close();
  }
} finally { await browser.close(); server.kill(); }
console.log('screens written to qa/screens/');
