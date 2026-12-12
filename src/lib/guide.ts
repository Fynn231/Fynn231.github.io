/* The scripted guide's answers. Facts are read from the same content the pages use, so the public build only ever
   answers from approved entries and nothing here can drift from the site. If the site doesn't say it, the guide says so.
   Avion speaks about Fynn in the third person: it's Avion's voice, not Fynn's. */
import { url, getProjects, getRecords, getTimeline, getChannels } from './content';
import { profile } from '../data/profile';
import { sky } from '../data/sky';
import { music } from '../data/music';
import type { Intent } from '../scripts/guide/match';

export const FALLBACK = "I only know what's on this site, so I can't answer that one. Ask me about school, certifications, jobs, projects, skills or how to reach Fynn.";

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const when = (d?: string, names = MONTHS) => { if (!d) return ''; const [y, m] = d.split('-'); return m ? `${names[+m - 1]} ${y}` : y; };
const span = (a?: string, b?: string) => (a ? (b && b !== a ? `${when(a)} – ${when(b)}` : when(a)) : '');
const sentence = (s: string) => (/[.!?]$/.test(s) ? s : s + '.');
const listed = (a: string[]) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const third = (s: string) => s.replace(/\bMy\b/g, 'Fynn’s').replace(/\bmy\b/g, 'his');

// Other ways people name an entry. Anything not listed is matched by its own title.
const NAMES: Record<string, string[]> = {
  syntracts: ['syntracts', 'business analyst intern'], jasmine: ['jasmine', 'jasmine energy', 'data analyst intern'],
  ta: ['teaching assistant', 'teaching', 'ta', 'taught'], ra: ['resident assistant', 'ra', 'resident life'],
  'front-desk': ['front desk'], microbio: ['microbiology', 'research lab', 'laboratory'],
  css: ['college success scholar', 'executive board'], akpsi: ['alpha kappa psi', 'akpsi', 'fraternity', 'pledge class'],
  secu: ['secu', 'smith case'], vestas: ['vestas', 'power to x', 'hydrogen'],
  studyroom: ['studyroom'], careeros: ['careeros'], encore: ['encore', 'spotify stats'],
  'esg-research': ['esg', 'equity research', 'bloomberg'], 'municipal-data': ['capstone', 'landover', 'municipal'],
};

export async function buildGuide(): Promise<Intent[]> {
  const [projects, records, timeline, channels] = await Promise.all([getProjects(), getRecords(), getTimeline(), getChannels()]);
  const out: Intent[] = [];
  const add = (i: Omit<Intent, 'links'> & { links?: [string, string][] }) =>
    out.push({ ...i, links: (i.links || []).map(([h, l]) => [/^(https?:|mailto:)/.test(h) ? h : url(h), l]) });

  const entry = (id: string) => timeline.find((t) => t.id === id);
  const record = (id: string) => records.find((r) => r.id === id);
  const lane = (name: string) => timeline.filter((t) => t.data.lane === name);
  const at = (t: (typeof timeline)[number]) => `${t.data.title}${t.data.org ? ` at ${t.data.org}` : ''}${t.data.start ? ` (${span(t.data.start, t.data.end)})` : ''}`;
  const resume: [string, string] = ['resume/', 'Résumé'], contact: [string, string] = ['contact/', 'Contact Fynn'], wall: [string, string] = ['experience/', 'Wall of Records'];

  // — The basics a recruiter asks first —
  add({ id: 'resume', chip: 'Résumé', say: "Fynn's résumé is on the music stand. There's a PDF too.", names: ['resume', 'cv'], keys: ['pdf'],
    links: [['resume/', 'Open the résumé']] });

  const umd = entry('umd');
  if (umd) {
    const school = `${umd.data.title}, ${umd.data.org}`;
    add({ id: 'graduate', say: `Fynn graduated in ${when(umd.data.end, FULL)}: ${school}.`,
      names: ['graduate', 'class of', 'finish school', 'finish college', 'still in school', 'a student'], links: [wall] });
    add({ id: 'education', say: `Fynn studied at the University of Maryland, ${span(umd.data.start, umd.data.end)}: ${umd.data.title}.${record('umd')?.data.summary?.includes('Dean') ? ' Also Dean’s List (4 semesters) and College Park Scholars – STS.' : ''}`,
      keys: ['education', 'school', 'college', 'university', 'umd', 'maryland', 'degree', 'major', 'minor', 'study', 'studied', 'astronomy', 'information science'], links: [wall] });
    add({ id: 'gpa', say: `The site doesn't list a GPA.${record('umd')?.data.summary?.includes('Dean') ? ' It does list Dean’s List for 4 semesters.' : ''} You can ask Fynn directly.`,
      names: ['gpa', 'grade point', 'dean list'], links: [contact] });
    add({ id: 'grad-school', say: `The site lists one degree, ${umd.data.title}, and no graduate study.`, names: ['graduate school', 'master', 'phd', 'mba'], links: [wall] });
  }

  const certs = records.filter((r) => r.data.kind === 'certification');
  if (certs.length) add({ id: 'certs', say: `${certs.length} certifications: ${listed(certs.map((c) => c.data.title + (c.data.period ? ` (earned ${c.data.period})` : '')))}.`,
    names: ['certification', 'certificate', 'certified', 'cert', 'credential'], links: [wall] });
  if (record('aws')) add({ id: 'aws', chip: 'Cloud & AWS', say: `${record('aws')!.data.summary} As a teaching assistant, Fynn also helped students troubleshoot AWS, Docker, Linux and networking.`,
    names: ['aws', 'amazon web service'], keys: ['cloud', 'devops'], links: [['skills/#sky', 'Skills: the night window'], wall] });
  if (record('secplus')) add({ id: 'secplus', say: `Yes. ${record('secplus')!.data.summary}`,
    names: ['securityplus', 'comptia', 'cybersecurity'], links: [wall] });

  // — Work, leadership, awards —
  const work = lane('work');
  if (work.length) add({ id: 'experience', chip: 'Experience', say: `${work.length} roles so far: ${[...work].reverse().map(at).join('; ')}.`,
    keys: ['experience', 'job', 'work history', 'worked', 'employment', 'employer', 'role', 'position', 'company'], links: [wall] });
  const latest = [...work].sort((a, b) => (b.data.end || '').localeCompare(a.data.end || ''))[0];
  if (latest) add({ id: 'current', say: `The site doesn't list a current job. The most recent role on it is ${at(latest)}.`,
    names: ['work now', 'current job', 'current role', 'current employer', 'currently employed', 'currently working at', 'employed'], links: [wall, contact] });
  const interns = work.filter((t) => /intern/i.test(t.data.title));
  if (interns.length) add({ id: 'internships', say: `${interns.length} internships: ${[...interns].reverse().map(at).join('; ')}.`, names: ['internship', 'intern', 'interned'], links: [wall] });
  const lead = lane('leadership');
  if (lead.length) add({ id: 'leadership', say: `${lead.length} leadership roles: ${lead.map(at).join('; ')}.`, names: ['leadership', 'leader', 'club', 'extracurricular'], keys: ['organization'], links: [['experience/', 'Experience']] });
  const awards = lane('awards');
  if (awards.length) add({ id: 'awards', say: `${awards.length} first places: Fynn's teams won ${listed(awards.map((a) => a.data.title.replace(/ — 1st place$/, '')))}.`,
    keys: ['award', 'competition', 'case competition', 'win', 'won', 'achievement', 'honor'], links: [wall] });
  for (const t of [...work, ...lead, ...lane('research'), ...awards]) {
    const r = record(t.id) || record(`${t.id}-case`);
    const detail = r?.data.summary || (t.data.note && !/not shown/.test(t.data.note) ? t.data.note : '');
    add({ id: `time-${t.id}`, say: `${sentence(at(t))}${detail ? ' ' + sentence(detail) : ''}`, names: NAMES[t.id] || [t.data.title], links: [wall] });
  }

  // — Projects —
  const disc = projects.filter((p) => p.data.collection === 'discography');
  add({ id: 'start', chip: 'Best project to start with', say: "Start with StudyRoom: the biggest build, and you can open the live app without an account (give it a few seconds to wake). For something instant, try encore's demo. And I'm biased, but my own album shows how he thinks about systems.",
    names: ['best project', 'start with', 'favorite project', 'recommend', 'biggest', 'impressive', 'proudest'], links: [['projects/studyroom/', 'StudyRoom'], ['https://studyroom-xbro.onrender.com', 'Open the live app'], ['projects/encore/', 'encore'], ['projects/', 'All projects']] });
  add({ id: 'projects', say: `${disc.length} projects here: ${listed(disc.map((p) => p.data.title))}. Ask me about any of them.`,
    keys: ['project', 'portfolio', 'built', 'build', 'made', 'app', 'demo'], hints: ['work'], links: [['projects/', 'All projects']] });
  for (const p of projects) {
    if (p.id === 'avion') continue; // Avion answers for itself below
    const d = p.data;
    add({ id: `project-${p.id}`, say: `${d.title}: ${sentence(third(d.tagline))}${d.stack?.length ? ` Built with ${listed(d.stack)}.` : ''}${d.statusNote ? ` Status: ${sentence(d.statusNote)}` : ''}`,
      names: NAMES[p.id] || [d.title],
      links: [[`projects/${p.id}/`, 'Case study'], ...(d.links || []).map((l) => [l.href, l.kind === 'demo' ? 'Live demo' : 'Code'] as [string, string])] });
  }
  if (projects.some((p) => p.id === 'esg-research')) add({ id: 'bloomberg-job', say: "No, Fynn wasn't employed by Bloomberg. The ESG Equity Research work was a team consulting project that used Bloomberg data.",
    names: ['work at bloomberg', 'work for bloomberg', 'intern at bloomberg', 'employed by bloomberg'], links: [['projects/esg-research/', 'Case study']] });
  add({ id: 'avion', chip: 'What is Avion?', say: "I'm Avion, Fynn's personal AI operating layer, built on Hermes Agent. On this site I'm only a scripted guide. Open my album to step into my side of the studio.",
    names: ['avion', 'hermes'], keys: ['who are you', 'are you real', 'are you ai', 'chatbot'], hints: ['you', 'ai', 'agent', 'assistant'], links: [['projects/avion/', "Enter Avion's world"]] });
  add({ id: 'avion-abilities', say: "My abilities, from my case study: I keep project context between sessions, use tools, route harder tasks to a stronger model with a fallback if a provider fails, and verify work with real evidence. Voice worked locally in November 2026: dictation in, a spoken reply out. More is on the roadmap, and on this site I'm only a script.",
    names: ['avion ability', 'avion abilities', 'avion do', 'avion feature', 'avion capability', 'avion capabilities', 'avion power', 'avion work', 'your ability', 'your abilities', 'can you do', 'you capable'],
    keys: ['ability', 'abilities'], links: [['projects/avion/', 'Full case study']] });

  // — Looks: Avion restyles Classic view —
  add({ id: 'looks', chip: 'Light / dark mode', say: 'I can restyle the site my way, in Classic view or the studio: Light, Dark, or leave it in its base form.', looks: true,
    names: ['theme', 'color scheme', 'colour', 'color', 'appearance', 'change the look', 'change look'] });
  add({ id: 'look-light', say: 'Light side on: starlight, gold and open sky. Pick Base any time to put it back.', look: 'light', looks: true,
    names: ['light mode', 'light theme', 'light side', 'light version', 'turn light', 'go light', 'celestial', 'lights on'], keys: ['light'] });
  add({ id: 'look-dark', say: 'Dark side on: black glass and red signal. Pick Base any time to put it back.', look: 'dark', looks: true,
    names: ['dark mode', 'dark theme', 'dark side', 'dark version', 'turn dark', 'go dark', 'obsidian', 'lights off'], keys: ['dark'] });
  add({ id: 'look-base', say: 'Back to the base form.', look: 'base', looks: true,
    names: ['base form', 'base mode', 'base look', 'base theme', 'normal mode', 'default theme', 'default look', 'original look', 'original theme', 'back to normal', 'reset theme'], keys: ['base', 'normal', 'original', 'reset'] });
  add({ id: 'ai-built', say: 'The project pages say it plainly: Fynn led the product direction, and engineering was AI-assisted. Each case study spells out what Fynn’s part was.',
    names: ['ai assisted', 'use ai', 'used ai', 'by himself', 'by themselves', 'build it alone', 'write the code', 'vibe code'], links: [['projects/', 'Case studies']] });

  // — Skills: one answer per skill, with where it came from —
  const stars = sky.flatMap((c) => c.stars);
  add({ id: 'skills', say: `Skills on this site include ${listed(stars.filter((s) => s.from.some(entry)).map((s) => s.name))}.`,
    keys: ['skill', 'tech stack', 'stack', 'technology', 'tool', 'language', 'programming', 'coding', 'good at', 'strength'], links: [['skills/', 'Skills'], resume] });
  const SKILL_NAMES: Record<string, string[]> = {
    networking: ['networking', 'network'], security: ['security'], api: ['api', 'rest api', 'testing'], sql: ['sql', 'database'], validation: ['data validation'],
    reporting: ['visualization', 'reporting', 'dashboard'], excel: ['excel', 'power bi', 'powerbi', 'spreadsheet'], automation: ['automation', 'automate'],
    requirements: ['requirement'], stakeholders: ['stakeholder', 'communication'], research: ['research skill', 'synthesis'],
    teaching: ['explaining', 'explain technical'], 'ai-workflows': ['ai workflow', 'ai skill', 'llm', 'prompt'], permissions: ['permission'], 'ai-eval': ['evaluating ai'],
    git: ['git'], python: ['python'], typescript: ['typescript', 'javascript'], react: ['react'], nextjs: ['nextjs'], docker: ['docker', 'container'], linux: ['linux'],
  };
  for (const s of stars) {
    if (s.id === 'aws') continue;
    const from = s.from.map(entry).filter(Boolean).map((t) => t!.data.title.replace(/ — 1st place$/, ''));
    if (!from.length && !s.note) continue;
    add({ id: `skill-${s.id}`, say: `Yes, ${s.name} is listed. ${from.length ? `It comes from: ${from.join('; ')}.` : third(s.note!)}`,
      names: SKILL_NAMES[s.id] || [s.name], links: [['skills/#sky', 'Skills: the night window']] });
  }
  add({ id: 'unlisted', say: "I don't see that one listed here. The Skills page and résumé show what is, and you can ask Fynn about anything else.",
    hints: ['know', 'familiar', 'proficient', 'experience with', 'he used', 'he use', 'worked with'], links: [['skills/', 'Skills'], resume, contact] });

  // — Kinds of work ("can he do data analysis?") —
  const CHANNEL_NAMES: Record<string, string[]> = {
    swe: ['software', 'developer', 'full stack', 'frontend', 'front end', 'backend', 'swe'], data: ['data analysis', 'data analytic', 'data analyst', 'analytic', 'data science'],
    ba: ['business analysis', 'business analyst', 'consulting'], cloud: ['cloud engineer', 'infrastructure'], ai: ['ai engineering', 'ai orchestration', 'machine learning'], product: ['product manager', 'product management', 'product development'],
  };
  for (const c of channels) {
    const shown = [...projects.filter((p) => (p.data.channels as string[]).includes(c.id)).map((p) => p.data.title),
      ...records.filter((r) => (r.data.channels as string[]).includes(c.id)).map((r) => r.data.title)];
    if (CHANNEL_NAMES[c.id] && shown.length) add({ id: `area-${c.id}`, say: `${c.data.label}: yes, it's part of the work here. It shows up in ${listed(shown)}.`,
      names: CHANNEL_NAMES[c.id], links: [['skills/', 'Skills'], resume] });
  }

  // — Reaching Fynn, and things the site doesn't say —
  add({ id: 'contact', chip: 'Contact', say: `Pick up the studio phone.${profile.email ? ` Email: ${profile.email}.` : ''} LinkedIn and GitHub are on the Contact page too.`,
    keys: ['contact', 'email', 'reach', 'hire', 'interview', 'get in touch', 'message', 'talk to'], links: [contact] });
  if (profile.linkedin) add({ id: 'linkedin', say: "Here's Fynn's LinkedIn.", names: ['linkedin'], links: [[profile.linkedin, 'LinkedIn']] });
  if (profile.github) add({ id: 'github', say: "Here's Fynn's GitHub.", keys: ['github', 'repo', 'repository', 'source code'], links: [[profile.github, 'GitHub']] });
  // From the published résumé PDF; Fynn asked for the guide to say it (2026-12-08).
  add({ id: 'citizenship', say: "Fynn's résumé lists U.S. Citizen.",
    names: ['citizen', 'citizenship', 'us citizen', 'visa', 'sponsorship', 'sponsor', 'work authorization', 'authorized to work', 'work permit', 'green card'], links: [resume] });
  add({ id: 'ask-fynn', say: "That isn't on this site, and I won't guess. It's a good one to ask Fynn directly.",
    names: ['salary', 'pay', 'compensation', 'relocate', 'relocation', 'remote', 'location', 'located', 'based', 'he live', 'she live', 'they live', 'fynn live', 'how old', 'age', 'birthday', 'phone number', 'available', 'availability', 'start date', 'notice period', 'looking for', 'open to', 'reference', 'married', 'single', 'weakness', 'interested in', 'what role', 'kind of role'],
    links: [contact, resume] });

  // — The person —
  add({ id: 'who', say: "Fynn Anderson is a University of Maryland Information Science graduate (minor in Astronomy) working across software, data and business systems. AWS and Security+ certified, with internships in data and business analysis, and a love of music that runs through the whole site.",
    keys: ['what does he do', 'what does fynn do', 'who is fynn', 'about fynn', 'who is he', 'about him', 'about them', 'tell me about', 'background', 'summary', 'introduce', 'why hire', 'why should', 'who'], hints: ['about', 'fynn'], links: [['about/', 'About Fynn'], resume] });
  add({ id: 'music', say: `Almost always listening to something: ${listed(music.families.map((f) => f.name))}. ${third(music.thread.replace(/\bme\b/g, 'Fynn'))}`,
    keys: ['music', 'listen', 'listening', 'artist', 'genre', 'song', 'playlist', 'hobby', 'hobbie', 'interest', 'free time', 'for fun'], links: [['about/#music', "What's on the monitors"]] });
  add({ id: 'next', say: 'Next on the synth is an automated agent for FL Studio, where software and music share a desk. It hasn’t started yet.',
    keys: ['next', 'working on', 'future', 'plan', 'upcoming', 'fl studio'], links: [['about/#next', 'Next session']] });

  // — The site itself —
  add({ id: 'plain', say: "Prefer a plain page? That's Classic view, and it's how the site opens. If you're in the studio, press Classic view in the top bar to come back.",
    keys: ['plain', 'classic', 'simple', 'text only', 'accessible'], links: [] });
  add({ id: 'studio', say: 'Press Studio view in the top bar and the whole portfolio becomes a recording studio you can walk around. Same content, more fun.',
    keys: ['studio', '3d', 'room', 'interactive', 'explore'], links: [] });
  // How the radio's sketches are made (src/scripts/radio/engine.ts). Revisit if recorded tracks ever go on air.
  add({ id: 'radio', say: "Fynn programmed it. There are no recordings or samples: your browser builds each sketch live with the Web Audio API. Every station sets its own tempo, chords, scale and drum pattern, software synths play the parts, and a seeded random generator writes a short melody that repeats with small changes, so a sketch comes out the same each time. Nothing plays until you press play.",
    names: ['radio', 'studio fm', 'make the music', 'made the music', 'make this music', 'make the song', 'make these song', 'made these song', 'compose', 'composed', 'composer', 'music on the website', 'music on the site', 'music on this website', 'music on this site', 'website music', 'site music', 'who made the music', 'how is the music', 'how was the music', 'music generated', 'song generated'],
    keys: ['station', 'sound', 'play music'], links: [['https://github.com/Fynn231/Fynn231.github.io/blob/main/src/scripts/radio/engine.ts', 'Read the music code']] });
  add({ id: 'site', say: 'This site is built with Astro, TypeScript and CSS 3D, and its source is public on GitHub.',
    names: ['this website', 'this site', 'this portfolio'], links: [['https://github.com/Fynn231/Fynn231.github.io', 'Source code']] });

  add({ id: 'hello', say: 'Hi! Ask me about Fynn’s school, certifications, jobs, projects or skills.', keys: ['what can you tell', 'what can i ask', 'what do you know'], hints: ['hi', 'hello', 'hey', 'yo', 'help'] });
  add({ id: 'thanks', say: 'Any time. The Contact page is the way to reach Fynn.', hints: ['thank', 'thx', 'cool', 'great', 'nice', 'bye'], links: [contact] });
  return out;
}
