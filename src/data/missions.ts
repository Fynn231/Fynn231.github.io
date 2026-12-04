/* Session missions: an optional, quiet XP layer for exploring the portfolio. Nothing is locked behind it, progress
   lives only in this browser (localStorage), and it does nothing until the visitor presses "Start missions". */
export interface Mission { id: string; title: string; hint: string; xp: number; href: string | null }

export const missions: Mission[] = [
  { id: 'resume', title: 'Pull the session sheet', hint: 'Open my résumé', xp: 10, href: 'resume/' },
  { id: 'case', title: 'Spin an album', hint: 'Read any project case study', xp: 15, href: 'projects/' },
  { id: 'records', title: 'Check the wall of records', hint: 'Look through my experience', xp: 10, href: 'experience/' },
  { id: 'aws', title: 'Find where I picked up AWS', hint: 'Select the AWS star in the night window', xp: 20, href: 'skills/#sky' },
  { id: 'solo', title: 'Solo a channel', hint: 'Press S on the mixing desk', xp: 15, href: 'skills/' },
  { id: 'chord', title: 'Play a chord', hint: 'Hold three keys on the synth', xp: 20, href: 'about/#next' },
  { id: 'host', title: 'Say hi', hint: 'Talk to the anime me on the monitors', xp: 10, href: 'about/#music' },
  { id: 'radio', title: 'Tune in', hint: 'Play Studio FM', xp: 15, href: null },
  { id: 'side', title: 'Pick a side', hint: "Step into Avion's world from its album", xp: 15, href: 'projects/avion/' },
  { id: 'terminal', title: 'Ask the studio computer', hint: 'Run a command in the Avion terminal', xp: 20, href: 'projects/avion/#terminal' },
  { id: 'zoom', title: 'Zoom the timeline', hint: 'Press + on my Experience session timeline', xp: 15, href: 'experience/' },
  { id: 'playlist', title: 'Crate dig', hint: 'Open one of my playlists on the listening shelf', xp: 15, href: 'about/#shelf' },
  { id: 'phone', title: 'Pick up the phone', hint: 'Find out how to reach me', xp: 10, href: 'contact/' },
];

export const levels: [number, string][] = [[0, 'Visitor'], [30, 'Session guest'], [75, 'Engineer'], [120, 'Producer'], [190, 'Executive producer']];
