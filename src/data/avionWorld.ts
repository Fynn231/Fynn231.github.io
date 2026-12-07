/* Avion's world: the alternate-reality studio on Avion's album page, and the scripted guide that appears sitewide.

   Honesty rules (EVIDENCE_POLICY.md):
   - The guide is scripted. Its answers are written here, from this site's own approved content. It never calls a
     model, never reaches the real Avion, and says so in its own UI.
   - Every stop below is sourced to the public Avion repository README (github.com/Fynn231/Avion, made public by Fynn
     2026-12-04) or to the sanitized evidence package (StudioPortfolio-Support/handoff/PROJECT_EVIDENCE.md, S04–S08).
   - No model names, provider chain, counts of chain entries, savings or availability claims (public gate in
     AVION_ROUTING.md). */

export type Side = 'light' | 'dark';

export interface Stop {
  id: string;          // section anchor on the Avion page
  obj: string;         // studio object that becomes this stop in Avion's world
  label: string;       // tooltip / aria-label for that object while in Avion's world
  title: string;
  body: string[];
  source: string;
}

export const stops: Stop[] = [
  {
    id: 'routing', obj: 'desk', label: 'Routing desk — how Avion picks a model',
    title: 'The routing desk',
    body: [
      "Before the first model call, a deterministic rule looks at how complex the task is. Routine work stays on the everyday route; complex coding, investigation and high-stakes work is upgraded to a stronger model. That's proactive allocation.",
      "If a provider fails anyway, Hermes' built-in fallback walks down an ordered chain. That's reactive failover, and I keep the two separate on purpose. Counting, hashing and validation go to plain scripts instead of a model.",
      'A configured chain is configuration, not proof that every provider is available, and I don\'t claim it saves money.',
    ],
    source: 'Public Avion repository (README and routing policy)',
  },
  {
    id: 'skills', obj: 'records', label: "Skills wall — Avion's operating procedures",
    title: 'The skills wall',
    body: [
      'Skills are reusable operating procedures: context retrieval, project handoff, verification and controlled orchestration. They live in the public control-plane repository, so they can be reviewed like code.',
      'Voice works locally too. On 16 Nov 2026 I confirmed dictation in, a spoken reply out, and the music pausing automatically. Continuous voice and task cancellation are still on the roadmap.',
    ],
    source: 'Public Avion repository; voice test observed 16 Nov 2026',
  },
  {
    id: 'verification', obj: 'window', label: 'Verification window — evidence, not vibes',
    title: 'The verification window',
    body: [
      'A local verification runner records the pinned sources and policies it used, the real exit codes and output, rejects stale inputs, and handles timeouts and cleanup, all inside an isolated worktree.',
      'Every result carries the date and scope it applies to, so "configured", "worked once" and "works now" never blur together.',
    ],
    source: 'Dated verification records (Nov 2026)',
  },
  {
    id: 'boundaries', obj: 'booth', label: 'The booth — what Avion may and may not touch',
    title: 'The booth: authority boundaries',
    body: [
      'Avion runs with explicit authority boundaries. The public repository is a sanitized control plane: no credentials, session database, transcripts, personal vault, résumés or provider tokens, and a check script fails any publication candidate that includes known private artifacts.',
      'Experimental: a least-privilege note reader and session-scoped tool access passed 12 bounded checks and two independent reviews. They are not switched on yet.',
    ],
    source: 'Public Avion repository; checkpoint of 18 Nov 2026',
  },
  {
    id: 'projects', obj: 'discography', label: "Track record — what Avion has done",
    title: 'The track record',
    body: [
      "This portfolio: Avion prepared the sourced evidence package that every case study here is checked against, and it reviews milestones. It also composed original instrumentals for Studio FM; I've picked three, and they go on air once I've signed off on the final loops.",
      'StudyRoom: Avion is part of the development setup I use for StudyRoom.',
      'Avion itself: it maintains its own control plane, skills and patches, including the routing patch and its regression tests, proposed back to Hermes.',
      'Voice: dictation in, a spoken reply out, and interrupting an answer mid-stream, all checked on my Mac in November 2026.',
    ],
    source: 'Project records for this portfolio; public Avion repository; dated Avion checkpoints (Nov 2026)',
  },
  {
    id: 'final-form', obj: 'synth', label: 'Final form — where Avion is headed',
    title: 'The final form (where it\'s headed)',
    body: [
      "Roadmap, not built yet. Avion is one intelligence with two looks: the compact orb you've met on this site, for everyday use on the desktop, and an original anime-inspired character for conversation and immersive modes. The character design isn't chosen yet.",
      'Six modes share that identity: Compact, Conversation, Command Center, Development, Research and Mobile, each in the Light or Dark theme you just picked. Its visuals should always show its real state: listening, speaking, researching, running a task, waiting for my approval, or hitting an error.',
      'Voice comes in steps: reliable push-to-talk first, then a local "Hey Avion" wake word, with a visible mic status, mute and quiet hours. On my phone, a dedicated Avion web app plus Siri and Shortcuts.',
    ],
    source: "Avion product decisions, 3–4 Dec 2026 (direction set; designs still need approval)",
  },
  {
    id: 'game-world', obj: 'board', label: 'Game world — in development',
    title: 'The game world (in development)',
    body: [
      "In development with Claude as a side project, and I expect it to be far more fleshed out in 2027. It turns Avion's real task board into a small fantasy RPG.",
      'Avion is the guild master who hands out quests, which are real tasks. When it joins a party it leads the team. Each task plays out as a boss fight, with agents taking roles like lead attack, defense, scouting and support. Avion rests in a small "kid" form and switches to a full-power form while it works, with cutscenes between.',
      "The rule I care about most: XP only comes from verified outcomes, so the game can't reward work that didn't actually happen. The game only visualizes what's going on; Avion stays the real orchestrator. The inspiration is classic party RPGs: guild halls, quest boards and boss fights.",
    ],
    source: 'Avion product decisions, 3 Dec 2026 (in development; nothing public yet)',
  },
];

export const SIDES: Record<Side, { name: string; sigil: string; line: string }> = {
  light: { name: 'Light', sigil: '✦ The celestial side', line: 'Gold, starlight and open sky.' },
  dark: { name: 'Dark', sigil: '▲ The obsidian side', line: '// black glass, red signal, night shift' },
};

export const GUIDE_NOTICE = 'Scripted guide · answers come from this site · not the live Avion';

export interface Intent { id: string; chip?: string; keys: string[]; say: string; links: [string, string][] }

/** Avion speaks about Fynn in the third person: it's Avion's voice, not Fynn's. Links are site paths (base added at build). */
export const intents: Intent[] = [
  { id: 'resume', chip: 'Résumé', keys: ['resume', 'résumé', 'cv', 'pdf'], say: "Fynn's résumé is on the music stand. There's a PDF too.", links: [['resume/', 'Open the résumé']] },
  { id: 'start', chip: 'Best project to start with', keys: ['start', 'best', 'project', 'projects', 'demo', 'build', 'built', 'portfolio', 'work'], say: "Short on time? Try encore, a live demo you can click straight away. For the biggest build, read StudyRoom. And I'm biased, but my own album shows how he thinks about systems.", links: [['projects/encore/', 'encore'], ['projects/studyroom/', 'StudyRoom'], ['projects/', 'All projects']] },
  { id: 'cloud', chip: 'Cloud & AWS', keys: ['aws', 'cloud', 'docker', 'linux', 'devops', 'certified', 'certification', 'security', 'network'], say: 'Fynn holds AWS Certified Developer – Associate and CompTIA Security+. As a teaching assistant he helped students troubleshoot AWS, Docker, Linux and networking. The night window on the Skills page shows where he picked each of these up.', links: [['skills/#sky', 'Skills: the night window'], ['experience/', 'Experience']] },
  { id: 'experience', chip: 'Experience', keys: ['experience', 'job', 'jobs', 'intern', 'teaching', 'ta', 'competition', 'award', 'education', 'school', 'umd', 'maryland', 'degree'], say: 'Fynn studied Information Science at the University of Maryland, with a minor in Astronomy. His experience, teaching and case-competition wins hang on the Wall of Records.', links: [['experience/', 'Wall of Records']] },
  { id: 'avion', chip: 'What is Avion?', keys: ['avion', 'you', 'ai', 'agent', 'assistant', 'hermes', 'who are you'], say: "I'm Avion, Fynn's personal AI operating layer, built on Hermes Agent. On this site I'm only a scripted guide. Open my album to step into my side of the studio.", links: [['projects/avion/', "Enter Avion's world"]] },
  { id: 'about', keys: ['about', 'who', 'fynn', 'music', 'hobby', 'hobbies', 'listen'], say: "The vocal booth is Fynn's About page: who he is, what he listens to, and what he's building next.", links: [['about/', 'About Fynn']] },
  { id: 'contact', chip: 'Contact', keys: ['contact', 'email', 'reach', 'hire', 'hiring', 'linkedin', 'phone', 'talk'], say: 'Pick up the studio phone. His email, LinkedIn and GitHub are all there.', links: [['contact/', 'Contact Fynn']] },
  { id: 'plain', keys: ['plain', 'classic', 'simple', 'text', 'accessible', 'skip'], say: "Prefer a plain page? That's Classic view, and it's how the site opens. If you're in the studio, press Classic view in the top bar to come back.", links: [] },
  { id: 'studio', keys: ['studio', '3d', 'room', 'interactive', 'explore'], say: 'Press Studio view in the top bar and the whole portfolio becomes a recording studio you can walk around. Same content, more fun.', links: [] },
];

export const FALLBACK = "I only know what's on this site, so I can't answer that one. Try one of these:";
