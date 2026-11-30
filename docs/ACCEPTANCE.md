# Acceptance criteria

Each criterion is tracked in five separate columns — they are not interchangeable:
**Impl** (code exists) · **Auto** (automated test passes) · **Visual** (screenshot inspected & approved) ·
**Deploy** (in a Pages build) · **Live** (verified on the deployed URL).

| # | Criterion | How verified |
|---|---|---|
| A1 | Coherent, original, polished 2.5D studio | Fynn visual approval of desktop + mobile screenshots |
| A2 | Studio hotspots map to real routes; meaningful interactions | Playwright: each hotspot → panel/route |
| A3 | Professional bar visible on every page without scrolling/exploring | Playwright at 1440×900 and 375×812 |
| A4 | Résumé reachable in ≤ 1 click; contact reachable in ≤ 1 click | Playwright |
| A5 | ≥ 3 substantial, evidence-backed case studies | Content check: `visibility: public` + verified evidence |
| A6 | Album artwork original or licensed, credit + licence recorded | Schema check on `cover.licence` |
| A7 | Interactive albums and record frames | Playwright + visual |
| A8 | Radio plays cleared audio; real state shown; no autoplay | Playwright with fixture audio: states, errors |
| A9 | Playback persists across internal navigation | Playwright: play → navigate 3 routes → `currentTime` advanced, not reset |
| A10 | Responsive desktop + mobile | Screenshots 1440, 1024, 768, 390, 375 |
| A11 | Full keyboard operation; visible focus; Esc closes | Playwright keyboard-only path |
| A12 | `prefers-reduced-motion` honoured | Playwright with emulated media |
| A13 | No broken internal/external essential links; base path correct | Link checker on `dist/` |
| A14 | No invented or placeholder achievements on public pages | Build-time evidence check + grep for "pending" in `dist/` = 0 |
| A15 | `npm run build` + `npm test` green in CI | GitHub Actions |
| A16 | Pages deployment verified after authorisation | Manual + Playwright against live URL |
| A17 | Docs sufficient for another maintainer | Avion independent review |
| A18 | Performance: LCP < 2.5 s (mid mobile), JS for scene < 60 KB gz | Lighthouse CI |
| A19 | Accessibility: axe-core 0 serious/critical | Playwright + @axe-core/playwright |

## Acceptance commands (from Phase 1)
```bash
npm ci
npm run check      # astro check + content/evidence validation
npm run build
npm test           # playwright against `astro preview` (production build)
```
