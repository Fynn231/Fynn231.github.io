/* Idea board (studio object "board"). Only approved concepts and next steps, each with an honest stage:
   concept  = an idea, nothing built yet
   planned  = decided, not started
   building = in development now
   curiosity = something I'm into, not a project
   `public: false` items render only in the review edition. Sources: Fynn's chat and brief, approved project pages. */
export type Stage = 'concept' | 'planned' | 'building' | 'curiosity';
export interface Idea { id: string; title: string; body: string; stage: Stage; link?: { href: string; label: string }; public: boolean; evidence: string[] }

export const STAGE_LABEL: Record<Stage, string> = { concept: 'Concept', planned: 'Planned', building: 'Building', curiosity: 'Curiosity' };

export const ideas: Idea[] = [
  { id: 'fl-agent', title: 'An automated agent for FL Studio', stage: 'planned', public: true, evidence: ['chat-2026-11-30'],
    body: "Where my software work and my music share the same desk. It hasn't started yet. When it does, it gets an album on the wall.",
    link: { href: 'about/#next', label: 'Try the synth' } },
  { id: 'studio-fm', title: 'Original music for Studio FM', stage: 'planned', public: true, evidence: ['AUDIO_CONTRACT', 'chat-2026-12-01'],
    body: "Today the stations play sketches generated live in your browser. The plan is original tracks made with Avion, added only once each one is cleared and I've listened to it." },
  { id: 'avion-next', title: 'Avion, beyond the desk', stage: 'building', public: true, evidence: ['S04', 'S05'],
    body: 'Reliable restricted voice turns, task cancellation and a mobile experience for my personal AI operating layer.',
    link: { href: 'projects/avion/', label: 'Avion' } },
  { id: 'careeros-game', title: 'Career progression as a game', stage: 'concept', public: true, evidence: ['S09'],
    body: 'Experience points and rewards for the steps of a job search, built into CareerOS. Experimental and not released.',
    link: { href: 'projects/careeros/', label: 'CareerOS' } },
  { id: 'esg-synthetic', title: 'The ESG workflow, rebuilt on synthetic data', stage: 'concept', public: true, evidence: ['P1', 'chat-2026-12-01'],
    body: 'A recreation of the ESG research formatting workflow using made-up data, so it can be shown without anything proprietary.',
    link: { href: 'projects/esg-research/', label: 'ESG Equity Research' } },
  { id: 'flow', title: 'The neuroscience of flow', stage: 'curiosity', public: true, evidence: ['brief-2026-12-01'],
    body: "Athletic and creative flow states fascinate me: concentration, and what's happening in the brain when you enter the zone." },
  { id: 'sky', title: 'Astronomy and complex systems', stage: 'curiosity', public: true, evidence: ['brief-2026-12-01', 'P1'],
    body: 'I minored in astronomy, and I still read about space exploration, human cognition and complex systems.',
    link: { href: 'skills/#sky', label: 'Look out the window' } },
];
