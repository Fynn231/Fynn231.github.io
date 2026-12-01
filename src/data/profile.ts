/** Public profile. null = not supplied/approved yet; the UI shows it as pending instead of inventing a value. */
export const profile = {
  name: 'Fynn Anderson',
  headline: 'Software, data and business systems — with a soundtrack.',
  email: null as string | null,
  github: 'https://github.com/Fynn231' as string | null,
  linkedin: null as string | null,
  resumePdf: null as string | null, // e.g. 'files/fynn-anderson-resume.pdf' once approved and metadata-stripped
  /** Fynn's approved public profile copy (experience inventory, 2026-11-30). Only claims covered by the 2026-11-30 approval. */
  bio: 'Fynn Anderson is a University of Maryland Information Science graduate with a minor in Astronomy and AWS Certified Developer – Associate and CompTIA Security+ certifications. As a teaching assistant, he supported 40+ students across two infrastructure and cloud courses, troubleshooting AWS, Docker, Linux and networking issues. His independent projects include StudyRoom, a focus workspace with optional shared rooms, Avion, a personal AI operating layer built on Hermes Agent, and CareerOS, a career workflow workspace. He led product or operating design and used AI assistance for implementation and review. His teams placed first in the SECU × UMD Smith and Vestas Power-to-X case competitions.',
  credit: 'Built by Fynn with AI-assisted engineering and review.',
};
