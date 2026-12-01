/* The night window: what Fynn has picked up, drawn as constellations.
   Source: Fynn's résumé (2026-12-01) skills section and the role/project each skill is tied to there, plus his
   2026-12-01 chat asking for "the info I've learned … the skills picked up" in the window.
   `from` points at timeline entry ids. A source only renders when that entry is public in the current edition,
   so draft entries (e.g. pending projects) never leak into the public build. No proficiency levels, by design. */
export interface Star { id: string; name: string; from: string[]; note?: string; bright?: boolean }
export interface Constellation { id: string; name: string; theme: string; color: string; stars: Star[] }

export const SKY_EVIDENCE = ['resume-2026-12-01', 'chat-2026-12-01'];

export const sky: Constellation[] = [
  {
    id: 'rack', name: 'The Server Rack', theme: 'Cloud & infrastructure', color: '#f2a74b',
    stars: [
      { id: 'aws', name: 'AWS', from: ['aws', 'ta'], bright: true },
      { id: 'docker', name: 'Docker', from: ['ta', 'landover'] },
      { id: 'linux', name: 'Linux', from: ['ta'] },
      { id: 'networking', name: 'Networking', from: ['ta'] },
      { id: 'security', name: 'Security', from: ['secplus'], bright: true },
    ],
  },
  {
    id: 'compiler', name: 'The Compiler', theme: 'Software', color: '#7c9cf0',
    stars: [
      { id: 'python', name: 'Python', from: ['ta', 'bloomberg'] },
      { id: 'typescript', name: 'TypeScript', from: ['studyroom', 'careeros'], bright: true },
      { id: 'react', name: 'React', from: ['studyroom'] },
      { id: 'nextjs', name: 'Next.js', from: ['careeros'] },
      { id: 'git', name: 'Git', from: ['ta'] },
      { id: 'api', name: 'REST API testing', from: ['syntracts'] },
    ],
  },
  {
    id: 'ledger', name: 'The Ledger', theme: 'Data & analytics', color: '#57c7a8',
    stars: [
      { id: 'sql', name: 'SQL', from: ['avion', 'landover'] },
      { id: 'validation', name: 'Data validation', from: ['jasmine', 'syntracts'], bright: true },
      { id: 'reporting', name: 'Reporting & visualization', from: ['jasmine'] },
      { id: 'excel', name: 'Excel & Power BI', from: [], note: 'Listed in my toolkit.' },
      { id: 'automation', name: 'Workflow automation', from: ['jasmine', 'bloomberg'] },
    ],
  },
  {
    id: 'compass', name: 'The Compass', theme: 'Business analysis', color: '#e07a7a',
    stars: [
      { id: 'requirements', name: 'Requirements analysis', from: ['syntracts', 'landover'], bright: true },
      { id: 'stakeholders', name: 'Stakeholder communication', from: ['landover'] },
      { id: 'research', name: 'Research & synthesis', from: ['secu', 'vestas', 'bloomberg'] },
      { id: 'teaching', name: 'Explaining technical problems', from: ['ta'] },
    ],
  },
  {
    id: 'agent', name: 'The Agent', theme: 'AI systems', color: '#c99ac0',
    stars: [
      { id: 'ai-workflows', name: 'AI assistant workflows', from: ['avion'], bright: true },
      { id: 'permissions', name: 'Tool permission boundaries', from: ['avion'] },
      { id: 'ai-eval', name: 'Evaluating AI output', from: ['syntracts'] },
    ],
  },
];
