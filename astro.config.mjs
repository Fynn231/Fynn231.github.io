// @ts-check
import process from 'node:process';
import { defineConfig } from 'astro/config';

// GitHub Pages: SITE_URL = https://<user>.github.io, BASE_PATH = /<repo> for a project site or / for a user site.
// Both come from the environment so the same source builds for local preview, tests and Pages.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base,
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || './dist',
  output: 'static',
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
