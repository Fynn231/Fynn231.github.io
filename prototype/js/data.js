/* Prototype content. Mirrors docs/CONTENT_SCHEMA.md. EVERYTHING here is status "pending":
   descriptions come only from Fynn's brief; no details have been verified yet.
   In Phase 1 this moves to Astro content collections. */
window.STUDIO_DATA = {
  profile: {
    name: 'Fynn Anderson',
    headline: 'Software · Data · Business systems · AI',
    links: [
      { label: 'GitHub', href: null },
      { label: 'LinkedIn', href: null },
    ],
  },

  channels: [
    { id: 'swe', short: 'SWE', label: 'Software engineering' },
    { id: 'data', short: 'DATA', label: 'Data analytics' },
    { id: 'ba', short: 'BIZ', label: 'Business analysis' },
    { id: 'cloud', short: 'CLOUD', label: 'Cloud infrastructure' },
    { id: 'ai', short: 'AI', label: 'AI orchestration' },
    { id: 'auto', short: 'AUTO', label: 'Automation' },
    { id: 'product', short: 'PROD', label: 'Product development' },
  ],

  albums: [
    { slug: 'studyroom', cat: 'FA-001', title: 'StudyRoom', genre: ['Software', 'Productivity', 'Original audio'],
      tagline: 'An immersive study experience.', status: 'Status unverified', collection: 'discography',
      channels: ['swe', 'product'] },
    { slug: 'avion', cat: 'FA-002', title: 'Avion', genre: ['AI', 'Agent orchestration', 'Systems'],
      tagline: 'The personal intelligence system.', status: 'Status unverified', collection: 'discography',
      channels: ['ai', 'auto', 'swe'] },
    { slug: 'careeros', cat: 'FA-003', title: 'CareerOS', genre: ['Product engineering', 'Career automation'],
      tagline: 'Turning career progression into a game.', status: 'Status unverified', collection: 'discography',
      channels: ['swe', 'product', 'auto'] },
    { slug: 'esg-research', cat: 'FA-004', title: 'ESG Equity Research', genre: ['Analytics', 'Consulting', 'Python'],
      tagline: 'Automating financial research workflows (Bloomberg ESG consulting project).', status: 'Status unverified',
      collection: 'discography', channels: ['data', 'ba', 'auto'] },
    { slug: 'municipal-data', cat: 'FA-005', title: 'Municipal Data Integration', genre: ['Backend', 'Docker', 'Databases'],
      tagline: 'Connecting municipal data systems (Landover Hills).', status: 'Status unverified', collection: 'discography',
      channels: ['swe', 'cloud', 'data'] },
    { slug: 'beyond-the-track', cat: 'FA-006', title: 'Beyond the Track', genre: ['Athletics', 'Discipline', 'Personal story'],
      tagline: 'A Division I track & field story.', status: 'B-side', collection: 'personal',
      channels: [] },
  ],

  tracks: ['The concept', 'The problem', 'The architecture', 'The challenges', 'The results', "What's next"],

  records: [
    { id: 'umd', kind: 'Education', title: 'University of Maryland', frame: 'vinyl', label: '#c8102e', channels: ['ba', 'data'] },
    { id: 'aws', kind: 'Certification', title: 'AWS Certified Developer – Associate', frame: 'vinyl', label: '#f2a74b', channels: ['cloud', 'swe'] },
    { id: 'secplus', kind: 'Certification', title: 'CompTIA Security+', frame: 'vinyl', label: '#c24ad9', channels: ['cloud'] },
    { id: 'd1', kind: 'Athletics', title: 'Division I Track & Field', frame: 'vinyl', label: '#8fc27a', channels: [] },
    { id: 'ta', kind: 'Experience', title: 'University Teaching Assistant', frame: 'plaque', channels: ['ba'] },
    { id: 'cases', kind: 'Award', title: 'Case competition results', frame: 'plaque', channels: ['ba', 'data'] },
    { id: 'lead', kind: 'Experience', title: 'Professional & leadership experience', frame: 'plaque', channels: ['product', 'ba'] },
  ],

  stations: [
    { id: 'lounge', n: '01', name: 'The Lounge', desc: 'Melodic instrumental hip-hop' },
    { id: 'after', n: '02', name: 'After Hours', desc: 'Late-night jazz-influenced instrumentals' },
    { id: 'archives', n: '03', name: 'The Archives', desc: 'Original music from my projects' },
    { id: 'focus', n: '04', name: 'Deep Focus', desc: 'Ambient & instrumental focus' },
  ],
};
