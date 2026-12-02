/* Studio scene → static HTML (rendered at build time; works without JavaScript).
   World: x along the right wall, y along the left wall, z up; back corner = (0,0).
   Each face is a div placed with matrix3d(u, v, n, p): u = width direction, v = height direction, n = u × v.
   Interactive objects are real <a href> links, so keyboard, screen readers and no-JS all work. */
import { coverSVG } from './covers';

export const ROOM = { W: 1300, D: 1300, H: 560 } as const;
/* Spread: the room grew from 1000 to 1300 per side. Objects keep their size; each one is moved by `shifted` so its
   anchor point lands at (x·K, y·K). Wall-mounted pieces anchor at 0 on the wall axis, so they stay on the wall. */
const K = 1.3;
let off: [number, number] = [0, 0];
const at = (x: number, y: number) => { off = [x * (K - 1), y * (K - 1)]; };
function shifted(x: number, y: number, fn: () => string): string { const prev = off; off = [x * (K - 1), y * (K - 1)]; const r = fn(); off = prev; return r; }
type V3 = [number, number, number];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const n3 = (v: number) => +v.toFixed(4);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

function face(p: V3, u: V3, v: V3, w: number, h: number, cls = '', html = ''): string {
  const n = cross(u, v);
  const m = [...u, 0, ...v, 0, ...n, 0, p[0] + off[0], p[1] + off[1], p[2], 1].map(n3).join(',');
  return `<div class="face ${cls}" style="width:${w}px;height:${h}px;transform:matrix3d(${m})">${html}</div>`;
}
const TOP: [V3, V3] = [[1, 0, 0], [0, 1, 0]];
const FY: [V3, V3] = [[1, 0, 0], [0, 0, -1]];     // faces +y (screen-left side)
const FX: [V3, V3] = [[0, -1, 0], [0, 0, -1]];    // faces +x (screen-right side)

interface Box { x: number; y: number; z?: number; w: number; d: number; h: number }
interface Mat { all?: string; top?: string | false; fy?: string | false; fx?: string | false; html?: { top?: string; fy?: string; fx?: string } }
/** Cuboid: only the three faces an isometric camera can see. */
function box({ x, y, z = 0, w, d, h }: Box, mat: Mat | string = {}): string {
  const M: Mat = typeof mat === 'string' ? { all: mat } : mat;
  const cls = (k: 'top' | 'fy' | 'fx') => (M[k] === false ? null : (M[k] as string) || M.all || '');
  let out = '';
  if (cls('top') !== null) out += face([x, y, z + h], ...TOP, w, d, 't ' + cls('top'), M.html?.top);
  if (cls('fy') !== null) out += face([x, y + d, z + h], ...FY, w, h, 'fy ' + cls('fy'), M.html?.fy);
  if (cls('fx') !== null) out += face([x + w, y + d, z + h], ...FX, d, h, 'fx ' + cls('fx'), M.html?.fx);
  return out;
}
const leftWall = (y: number, z: number, w: number, h: number, cls: string, html = '') => face([1.5, y + w, z + h], ...FX, w, h, cls, html);
const rightWall = (x: number, z: number, w: number, h: number, cls: string, html = '') => face([x, 1.5, z + h], ...FY, w, h, cls, html);
const floor = (x: number, y: number, w: number, d: number, cls: string, z = 0.6) => face([x, y, z], ...TOP, w, d, cls);

function obj(id: string, inner: string, link?: { href: string; label: string; channels?: string[]; cls?: string }): string {
  if (!link) return `<div class="obj" data-id="${id}" aria-hidden="true">${inner}</div>`;
  const ch = link.channels?.length ? ` data-channels="${link.channels.join(' ')}"` : '';
  return `<a class="obj hot ${link.cls || ''}" href="${link.href}" data-id="${id}" data-label="${esc(link.label)}" aria-label="${esc(link.label)}"${ch}>${inner}</a>`;
}

const rep = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('');

export interface SceneData {
  channels: { id: string; short: string }[];
  albums: { slug: string; title: string; channels: string[]; collection: string; image?: string }[];
  records: { id: string; title: string; frame: 'vinyl' | 'plaque'; label: string; channels: string[] }[];
  href: (p: string) => string;
}

export function studioHTML(d: SceneData): string {
  const { W, D, H } = ROOM, T = 24;
  const parts: string[] = [];
  at(0, 0);

  // ---------- shell ----------
  let s = '';
  s += box({ x: -T, y: -T, z: -34, w: W + T, d: D + T, h: 34 }, { top: 'floor', fy: 'slab', fx: 'slab' });
  s += shifted(560, 420, () => floor(370, 270, 380, 300, 'rug', 0.5));
  s += shifted(360, 820, () => floor(150, 650, 420, 340, 'pool pool-booth', 0.8));
  s += shifted(610, 280, () => floor(380, 120, 460, 320, 'pool pool-desk', 0.9));
  s += shifted(530, 275, () => floor(280, 200, 500, 150, 'pool violet', 1));
  s += box({ x: -T, y: -T, w: T, d: D + T, h: H }, { top: 'cap', fy: 'cut', fx: 'wall wall-left' });
  s += box({ x: -T, y: -T, w: W + T, d: T, h: H }, { top: 'cap', fy: 'wall wall-right', fx: 'cut' });
  s += face([1, D, H - 10], ...FX, D, 5, 'led-strip');
  s += face([0, 1, H - 10], ...FY, W, 5, 'led-strip');
  s += shifted(590, 0, () => rightWall(470, 182, 240, 176, 'foam'));
  s += rightWall(0, 0, W, 26, 'baseboard');
  s += leftWall(0, 0, D, 26, 'baseboard');
  [170, 560].forEach((y) => (s += shifted(0, y, () => leftWall(y - 150, H - 420, 300, 380, 'wash'))));
  parts.push(obj('shell', s));

  // ---------- Album wall (Discography) on the right wall ----------
  let wall = rightWall(130, 362, 1040, 186, 'album-wall');
  wall += box({ x: 143, y: 0, z: 380, w: 1014, d: 16, h: 6 }, 'walnut-lit');
  wall += rightWall(143, 344, 1014, 16, 'wall-label', '<span>DISCOGRAPHY</span>');
  parts.push(obj('discography', wall, { href: d.href('projects/'), label: 'Album wall — Projects' }));
  d.albums.forEach((a, k) => {
    const x = 128 + k * 124 + (a.collection === 'personal' ? 10 : 0);
    at(x + 50, 0);
    let g = box({ x, y: 2, z: 388, w: 100, d: 7, h: 100 }, { all: 'sleeve-edge', html: { fy: `<div class="cover">${a.image ? `<img src="${d.href(a.image)}" alt="" width="100" height="100" decoding="async">` : coverSVG(a.slug)}</div>` } });
    g += box({ x: x + 30, y: 0, z: 512, w: 40, d: 12, h: 6 }, 'brass picture-light');
    g += rightWall(x - 22, 372, 144, 140, 'wash picture-wash');
    parts.push(obj('album:' + a.slug, g, { href: d.href(`projects/${a.slug}/`), label: `${a.title} — album`, channels: a.channels, cls: 'sleeve' }));
  });

  // ---------- Mixing desk (Skills) ----------
  const consoleTop = `<div class="console">${d.channels.map((c, i) => `<div class="strip" data-ch="${c.id}">${rep(4, () => '<i class="knob"></i>')}<span class="led"></span><div class="fader"><b style="top:${18 + ((i * 37) % 40)}%"></b></div><em>${c.short}</em></div>`).join('')}<div class="strip master"><span class="led on"></span><div class="fader"><b style="top:30%"></b></div><div class="fader"><b style="top:30%"></b></div><em>MST</em></div></div>`;
  const bridge = `<div class="bridge">${rep(8, (i) => `<div class="vu"><div class="needle"></div><span>${i < 7 ? 'CH' + (i + 1) : 'L/R'}</span></div>`)}</div>`;
  at(0, 0);
  at(530, 135);
  let desk = box({ x: 300, y: 40, w: 460, d: 190, h: 92 }, { all: 'walnut', top: false, html: { fy: '<div class="desk-front"><i></i><i></i><i></i></div>' } });
  desk += box({ x: 296, y: 36, z: 92, w: 468, d: 198, h: 16 }, { all: 'metal', html: { top: consoleTop } });
  desk += box({ x: 320, y: 40, z: 108, w: 420, d: 34, h: 58 }, { all: 'walnut-dark', html: { fy: bridge } });
  desk += box({ x: 440, y: 34, z: 166, w: 180, d: 12, h: 104 }, { all: 'black', html: { fy: '<div class="screen"><canvas class="screen-wave" width="180" height="104"></canvas></div>' } });
  parts.push(obj('desk', desk, { href: d.href('skills/'), label: 'Mixing desk — Skills' }));

  // ---------- Monitors (About → what I listen to) ----------
  parts.push(obj('speakers', [180, 790].map((x) => shifted(x + 45, 103, () =>
    box({ x: x + 30, y: 90, w: 30, d: 30, h: 210 }, 'black') +
    box({ x, y: 60, z: 210, w: 90, d: 86, h: 160 }, { all: 'black', html: { fy: '<div class="spk"><i class="tweeter"></i><i class="woofer"></i><i class="port"></i></div>' } }))).join(''),
    { href: d.href('about/#music'), label: 'Studio monitors — What I listen to' }));

  // ---------- Chair ----------
  at(530, 350);
  parts.push(obj('chair',
    box({ x: 525, y: 345, w: 12, d: 12, h: 64 }, 'chrome') + box({ x: 470, y: 336, z: 6, w: 122, d: 30, h: 8 }, 'black') +
    box({ x: 516, y: 290, z: 6, w: 30, d: 122, h: 8 }, 'black') + box({ x: 486, y: 308, z: 64, w: 90, d: 86, h: 14 }, 'leather') +
    box({ x: 486, y: 394, z: 78, w: 90, d: 14, h: 110 }, 'leather')));

  // ---------- Listening station: cabinet + turntable, radio ----------
  at(0, 350); // cabinet, turntable, crate, computer and radio move together
  parts.push(obj('cabinet',
    box({ x: 0, y: 60, w: 150, d: 580, h: 150 }, { all: 'walnut', html: { fx: '<div class="cab-front">' + rep(4, () => '<i><b></b></i>') + '</div>' } }) +
    box({ x: 22, y: 90, z: 150, w: 110, d: 130, h: 22 }, { all: 'walnut-dark', html: { top: '<div class="turntable"><div class="platter"><div class="tt-vinyl"></div></div><i class="arm"></i></div>' } }) +
    ''));
  // ---------- Listening shelf: the crate of records on the cabinet (About → listening shelf) ----------
  parts.push(obj('shelf',
    box({ x: 24, y: 540, z: 150, w: 70, d: 70, h: 8 }, 'black') + box({ x: 30, y: 546, z: 158, w: 58, d: 58, h: 30 }, { all: 'vinyl-stack' }) +
    box({ x: 34, y: 520, z: 158, w: 52, d: 6, h: 56 }, { all: 'sleeve-edge', html: { fy: '<div class="crate-sleeve"></div>' } }),
    { href: d.href('about/#shelf'), label: 'Listening shelf — Records I return to' }));

  // ---------- Studio computer: replica Avion terminal (static, read-only) ----------
  parts.push(obj('terminal',
    box({ x: 88, y: 226, z: 150, w: 58, d: 68, h: 4 }, 'metal') +
    box({ x: 92, y: 230, z: 154, w: 5, d: 60, h: 52 }, { all: 'black', html: { fx: '<div class="term-face"><i></i><i></i><i></i><i></i><b>_</b></div>' } }),
    { href: d.href('projects/avion/#terminal'), label: 'Studio computer — Avion terminal' }));
  const radioFace = '<div class="radio-face"><div class="dial"><span class="dial-scale">88 92 96 100 104 108</span><b class="dial-needle"></b></div><div class="rk"><i></i><i></i></div><div class="vu-mini"><b></b></div></div>';
  parts.push(obj('radio', box({ x: 24, y: 300, z: 150, w: 104, d: 200, h: 86 }, { all: 'walnut-lit', html: { fx: radioFace } }), { href: '#studio-radio', label: 'Studio radio', cls: 'radio-link' }));

  // ---------- Night window (Skills → what I've learned, as constellations) ----------
  const sky = `<div class="night"><svg viewBox="0 0 150 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[[20,30],[52,18],[80,40],[118,26],[134,62],[96,78],[60,70],[30,96],[70,112],[112,120],[40,150],[90,160],[126,150]].map(([x, y], i) => `<circle class="tw" style="animation-delay:${(i * .41) % 3}s" cx="${x}" cy="${y}" r="${i % 3 ? 1.2 : 1.9}"/>`).join('')}<path d="M20 30 L52 18 L80 40 L118 26 M80 40 L96 78 L134 62 M30 96 L70 112 L112 120" /></svg><b class="moon"></b><i class="mullion-v"></i><i class="mullion-h"></i></div>`;
  at(372, 0);
  parts.push(obj('window',
    rightWall(290, 192, 164, 164, 'window-frame', sky) + box({ x: 284, y: 0, z: 184, w: 176, d: 14, h: 8 }, 'walnut-lit') +
    rightWall(250, 150, 244, 230, 'wash moonwash'),
    { href: d.href('skills/#sky'), label: 'Night window — What I have learned' }));

  // ---------- Idea board: a corkboard on an easel by the booth (About → idea board) ----------
  const pins = '<div class="cork"><i class="card c1"></i><i class="card c2"></i><i class="card c3"></i><i class="card c4"></i><i class="string"></i></div>';
  at(363, 880);
  parts.push(obj('board',
    box({ x: 286, y: 884, w: 6, d: 6, h: 190 }, 'walnut-dark') + box({ x: 434, y: 884, w: 6, d: 6, h: 190 }, 'walnut-dark') +
    box({ x: 270, y: 876, z: 60, w: 186, d: 8, h: 136 }, { all: 'walnut', html: { fy: pins } }),
    { href: d.href('about/#ideas'), label: 'Idea board — Concepts and next builds' }));

  // ---------- Wall of Records (Experience) ----------
  at(0, 0);
  let recWall = leftWall(52, 186, 793, 300, 'records-panel');
  recWall += leftWall(52, 504, 793, 22, 'wall-label', '<span>WALL OF RECORDS</span>');
  parts.push(obj('records', recWall, { href: d.href('experience/'), label: 'Wall of Records — Experience' }));
  const vinyls = d.records.filter((r) => r.frame === 'vinyl'), plaques = d.records.filter((r) => r.frame === 'plaque');
  vinyls.forEach((r, k) => parts.push(obj('record:' + r.id,
    box({ x: 0, y: 91 + k * 182, z: 330, w: 8, d: 118, h: 118 }, { all: 'frame-edge', html: { fx: `<div class="frame"><div class="mat"><div class="disc" style="--label:${r.label}"></div></div><div class="plate"></div></div>` } }),
    { href: d.href(`experience/#rec-${r.id}`), label: `${r.title} — record`, channels: r.channels, cls: 'record' })));
  const pStep = Math.min(160, 464 / Math.max(1, plaques.length - 1));
  plaques.forEach((r, k) => parts.push(obj('record:' + r.id,
    box({ x: 0, y: 104 + k * pStep * K, z: 205, w: 6, d: 96, h: 92 }, { all: 'frame-edge', html: { fx: '<div class="frame plaque"><div class="plaque-inner"><div class="mini-disc"></div><i></i><i></i><i></i></div></div>' } }),
    { href: d.href(`experience/#rec-${r.id}`), label: `${r.title} — plaque`, channels: r.channels, cls: 'record' })));

  // ---------- Vocal booth (About) ----------
  at(0, 815);
  parts.push(obj('booth',
    box({ x: 0, y: 700, w: 14, d: 230, h: 400 }, { all: 'walnut-dark', html: { fx: '<div class="door"><div class="glass"><span class="booth-silhouette"></span></div><i class="handle"></i></div>' } }) +
    box({ x: 0, y: 770, z: 420, w: 12, d: 90, h: 28 }, { all: 'black', html: { fx: '<div class="onair">IN SESSION</div>' } }),
    { href: d.href('about/'), label: 'Vocal booth — About' }));

  // ---------- Music stand: session sheet (Résumé) ----------
  at(850, 460);
  const tilt = norm([0, 0.5, -0.866]);
  parts.push(obj('resume',
    box({ x: 846, y: 456, w: 8, d: 8, h: 150 }, 'chrome') + box({ x: 820, y: 446, w: 60, d: 28, h: 4 }, 'black') +
    face([790, 440, 238], [1, 0, 0], tilt, 120, 100, 'sheet', '<div class="paper"><b>SESSION SHEET</b><i></i><i></i><i></i><i></i><i></i></div>'),
    { href: d.href('resume/'), label: 'Session sheet — Résumé' }));

  // ---------- Synth (About → what I'm building next) ----------
  at(880, 295);
  const keys = rep(21, (i) => `<i${[1, 3, 6, 8, 10, 13, 15, 18, 20].includes(i) ? ' class="k"' : ''}></i>`);
  parts.push(obj('synth',
    box({ x: 820, y: 300, w: 10, d: 10, h: 80 }, 'chrome') + box({ x: 920, y: 300, w: 10, d: 10, h: 80 }, 'chrome') +
    box({ x: 790, y: 260, z: 80, w: 180, d: 70, h: 16 }, { all: 'synth', html: { top: `<div class="keys">${keys}</div>` } }),
    { href: d.href('about/#next'), label: 'Synth — Next session' }));

  // ---------- Studio phone on the right wall, beside the session sheet (Contact) ----------
  at(0, 0);
  parts.push(obj('phone',
    rightWall(1180, 206, 74, 118, 'wallphone', '<div class="ph-body"><i class="ph-handset"></i><b class="ph-dial"></b><span class="ph-label">CALL</span></div>') +
    rightWall(1212, 150, 10, 60, 'ph-cord'),
    { href: d.href('contact/'), label: 'Studio phone — Contact' }));

  at(0, 0);
  return parts.join('');
}
