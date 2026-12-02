/** Fynn's listening, from his own music brief (2026-12-01, based on five of his playlists).
 *  Taste references only: no audio by these artists is hosted or played on this site, and no playlist links
 *  are published without Fynn's explicit approval. Genres are approximate, not listening statistics. */
export const music = {
  hello: "Hey, I'm Fynn. Well, the anime version. Here's what's been on my monitors lately.",
  /* Lines the illustrated Fynn cycles through when a visitor talks to him. Only true statements about the site. */
  hostLines: [
    "Turn on Studio FM and I'll put my headphones on.",
    'Every station plays original sketches in moods I like, never the artists\' own recordings.',
    "The night window on the Skills page maps what I've picked up, one constellation per area.",
    'Scroll down to the synth. With it focused, A through ; on your keyboard plays notes.',
    'Short on time? The Résumé link in the top bar has everything on one page.',
  ],
  intro: "Music is part of my everyday life. I'm almost always listening to something.",
  families: [
    { name: 'R&B & soul', tags: 'Alternative R&B · UK R&B · Neo-soul · Trap-soul', refs: ['Odeal', 'Sasha Keable', 'Khari Taurii', 'Daniel Caesar', 'Jhené Aiko'], color: '#c99ac0' },
    { name: 'Japanese & Korean electronic', tags: 'Artcore · Kawaii future bass · Rhythm-game music', refs: ['AZALI', 'tn-shi', "Snail's House", 'Sakuzyo', 'xi'], color: '#7fd3ff' },
    { name: 'Jazz & keys', tags: 'Jazz fusion · Electronic jazz · Jazz rap', refs: ['Hiromi', 'Anomalie', 'Nujabes', 'Masego'], color: '#f2a74b' },
    { name: 'Underground & hip-hop', tags: 'Underground rap · Melodic trap · Lyrical hip-hop', refs: ['Skyte', 'prettifun', 'midwxst', 'Isaiah Rashad'], color: '#b65cf0' },
    { name: 'Wildcards', tags: 'Technical guitar · Game soundtracks · Japanese pop', refs: ['Polyphia', 'Yoko Shimomura', 'Sheena Ringo'], color: '#8fc27a' },
  ],
  /** Listening shelf: playlists Fynn approved for public linking on 2026-12-01. Tracking (si) and share/invite
   *  (pt) parameters were stripped. Titles from Spotify's public oEmbed for each URL. */
  playlists: [
    { title: 'Favorites of 2026', url: 'https://open.spotify.com/playlist/6wK7QUu7SRD6OC6ZWK75Vo', color: '#c99ac0' },
    { title: 'Ease Into 2026', url: 'https://open.spotify.com/playlist/0LKPMEHKlpnSqm8Vr4dBJv', color: '#f2a74b' },
    { title: 'Taste of 2026', url: 'https://open.spotify.com/playlist/6CRnpwldVgIilPEOoewqn8', color: '#7fd3ff' },
    { title: 'Underground of 2026', url: 'https://open.spotify.com/playlist/6vBfYHZESmRM0yg2TNmaRO', color: '#b65cf0' },
    { title: 'Gaming', url: 'https://open.spotify.com/playlist/5V9mMyGB8Dni4orphllYnz', color: '#8fc27a' },
  ],
  thread: 'What ties it together is intricacy: piano passages, layered production, beat switches. Music that makes me wonder how someone built it.',
  note: 'Genres are approximate, drawn from my own playlists. They are not listening statistics.',
};
