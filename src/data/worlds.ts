/* The World of Fynn: the studio is one place on a small planet held in Fynn's hands. Each location is a real link
   to a real page, or (until it exists or is approved) a plainly labelled sign that is not a control.
   Bonk.io facts come only from public sources Fynn supplied on 2026-12-02 (fandom wiki pages); see BONK_SOURCES.
   Left out at Fynn's request: the wiki's remarks about toxicity, and the "Final DAC List" doc (offensive usernames). */
import { REVIEW } from '../lib/content';

/** Fynn approved the public wording of the bonk.io world on 2026-12-02 (chat: "Approve and publish"). */
export const BONK_APPROVED = true;
export const BONK_PUBLIC = BONK_APPROVED || REVIEW;

export interface Place { id: string; name: string; blurb: string; href: string | null; x: number; y: number; soon?: string }

export const places: Place[] = [
  { id: 'observatory', name: 'Observatory', blurb: 'What I’ve picked up, mapped as constellations.', href: 'skills/#sky', x: 500, y: 168 },
  { id: 'music', name: 'Music world', blurb: 'A deeper dive into what I listen to.', href: 'world/music/', x: 390, y: 280 },
  { id: 'studio', name: 'The studio', blurb: 'Where the portfolio lives: projects, records, résumé.', href: '', x: 500, y: 318 },
  { id: 'bonk', name: 'The Arena', blurb: 'My bonk.io years as Fynn231.', href: BONK_PUBLIC ? 'world/bonk/' : null, x: 612, y: 280, soon: 'Opening soon' },
  { id: 'workshop', name: 'Workshop', blurb: 'Where I build things: StudyRoom, Avion, CareerOS.', href: 'projects/', x: 438, y: 430 },
  { id: 'arcade', name: 'Arcade', blurb: 'A mini-game made for this site.', href: null, x: 566, y: 430, soon: 'Opening soon' },
];

export const BONK_SOURCES = [
  { label: 'Fynn231, Bonk.io Wiki (fandom)', url: 'https://bonkio.fandom.com/wiki/Fynn231' },
  { label: 'Classic Skill Leaderboard, Bonk.io Wiki (fandom)', url: 'https://bonkio.fandom.com/wiki/Classic_Skill_Leaderboard' },
];

/** First-person timeline, each line traceable to BONK_SOURCES (wiki = Fynn231 page; board = leaderboard page). */
export const bonkTimeline = [
  { when: 'Late 2016 – early 2017', title: 'School rivalries', body: 'I started playing bonk.io with friends from school. At first I just wanted to be the best at my school, so I trained my friends to take on rival schools.', src: 'wiki' },
  { when: '2018', title: 'Duck and Cover', body: 'By 2018 I was the last of that group still playing, and I moved into DAC (Duck and Cover), one of the most popular maps in the game, with the biggest community at bonk’s peak.', src: 'wiki' },
  { when: '2018 – 2019', title: 'Learning to read players', body: 'xXGET REKTXx and str8kill4r trained me. str8kill4r taught me the habit that stuck: analyze every player you meet and find their weak spots.', src: 'wiki' },
  { when: '2019', title: 'Rank 1', body: 'That habit is how I held the rank 1 title in DAC for most of 2019, beating many of the best players along the way.', src: 'wiki' },
  { when: '2019', title: 'The clan', body: 'With Hamza354 and Wrestler Squid I started a DAC clan, complete with a clan skin and a website. The goal was to take the top three spots in DAC, and we did.', src: 'wiki' },
  { when: 'All-time', title: '#3 in Classic', body: 'I’m #3 on the Classic Skill Leaderboard, a community-made, all-time list of the fifty most skilled Classic players by their peak. It’s unofficial, and I was one of the players who helped expand it.', src: 'board' },
];

export const bonkStats = [
  { k: 'Rank 1', v: 'DAC, most of 2019' },
  { k: '#3', v: 'All-time Classic (community list)' },
  { k: 'Top 3', v: 'DAC spots taken by my clan' },
  { k: '2016–17', v: 'When I started' },
];
