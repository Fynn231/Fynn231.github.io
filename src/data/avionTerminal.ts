/* Replica Avion terminal (studio object "terminal"). Every answer is prewritten from the APPROVED public Avion page
   (src/content/projects/avion.md, approved 2026-11-30). It runs entirely in the visitor's browser and has no
   connection to Avion, its memory, tools, models, credentials or Fynn's machine. Providers stay unnamed
   (open gate on the Avion page). Status tags keep "configured", "verified historically" and "experimental" apart. */
export interface Topic { cmd: string; title: string; lines: string[] }

export const TERMINAL_NOTICE = 'Replica terminal. Prewritten answers, running in your browser. Not connected to Avion, its memory, tools or models.';

export const topics: Topic[] = [
  { cmd: 'about', title: 'What Avion is', lines: [
    'Avion is a personal AI operating layer built on Hermes Agent (by Nous Research).',
    'It combines persistent project context, tool execution, task-scoped coordination and evidence-backed verification.',
    "Fynn designed the operating layer and customized it with AI assistance. Hermes and third-party providers are not Fynn's work.",
  ] },
  { cmd: 'architecture', title: 'Architecture', lines: [
    '[implemented]  portable control-plane repository: skills, authority, source-preservation and recovery procedures',
    '[implemented]  deterministic task-complexity upgrade',
    '[implemented]  bounded notification retries',
    '[configured · 30 Nov 2026]  ordered fallback chain for the main agent, identical chain for delegated workers',
    '[résumé-reported]  knowledge retrieval over 3,058 message chunks indexed in SQLite',
  '[verified historically]  local verification runner in an isolated worktree',
    '[experimental · not activated]  least-privilege note reader and session-scoped tool access (12 bounded checks passed)',
  ] },
  { cmd: 'failover', title: 'Model failover', lines: [
    'The main agent has an ordered fallback chain: if one model provider is unavailable, the next in the list is tried.',
    'Delegated workers use an identical chain.',
    'Status: configuration verified on 30 Nov 2026. That is configuration, not proof that a provider is available or that money is saved.',
    'Providers are not named here yet.',
  ] },
  { cmd: 'verify', title: 'Verification pipeline', lines: [
    'A local verification runner records pinned sources and policies, real exit codes and output.',
    'It rejects stale inputs and handles timeouts and cleanup, all in an isolated worktree.',
    'Status: verified historically. Everything Avion reports carries the date and scope it applies to.',
  ] },
  { cmd: 'voice', title: 'Voice', lines: [
    'Observed 16 Nov 2026: local speech-to-text and text-to-speech worked end to end.',
    'Dictation in, spoken reply out, music paused automatically.',
  ] },
  { cmd: 'status', title: 'Status', lines: [
    'In active development.',
    'Hard part: separating "configured" from "working", and historical results from current ones.',
  ] },
  { cmd: 'next', title: "What's next", lines: [
    'Reliable restricted voice turns, task cancellation, a mobile experience, storage reliability and broader verified routing.',
  ] },
  { cmd: 'privacy', title: 'What this terminal is not', lines: [
    'This page cannot reach Avion. There is no network call, no model, no memory and no tool access behind it.',
    'It only prints text that is already published on the Avion project page.',
  ] },
];

/** `route`: a scripted replay of how a task moves through the configured design. Illustration, not a live run. */
export const routeDemo: string[] = [
  '# illustration: a scripted replay, nothing is executing',
  'task  "summarize this week\'s project notes" (example)',
  'rules  deterministic task-complexity check decides whether to upgrade the task [implemented]',
  'route  main agent → provider 1 of the ordered fallback chain [configured · 30 Nov 2026]',
  'miss  provider 1 unavailable (simulated in this replay)',
  'fallback provider 2 of the same chain takes over [configured · 30 Nov 2026]',
  'delegate a worker sub-task uses an identical chain [configured · 30 Nov 2026]',
  'verify  runner records pinned sources, real exit code and output [verified historically]',
  'report  result is reported with the date and scope it applies to',
];
