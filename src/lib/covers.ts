// @ts-nocheck — generative SVG art; pure string building, no external input.
/* Concept album covers, drawn procedurally as SVG (original, code-generated).
   Fynn chose to keep these as the covers (2026-12-02); each carries the series' vignette and "FA" catalog imprint. */
let uid = 0;
  const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  // Shared finish for the series: a soft vignette and a small "FA" catalog imprint, like a label's record line.
  const CAT = { studyroom: 'FA-001', avion: 'FA-002', careeros: 'FA-003', esg: 'FA-004', municipal: 'FA-005', track: 'FA-006' };
  const svg = (inner, defs = '', cat = '') => {
    const v = ++uid;
    return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}<radialGradient id="vig${v}" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>${inner}<rect width="300" height="300" fill="url(#vig${v})"/>${cat ? `<g opacity=".72"><circle cx="22" cy="280" r="9" fill="none" stroke="#f3e6cf" stroke-width="1"/><text x="22" y="283.2" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="7.5" font-weight="700" fill="#f3e6cf">FA</text><text x="36" y="283.2" font-family="ui-monospace, Menlo, monospace" font-size="8" letter-spacing="1.2" fill="#f3e6cf">${cat}</text></g>` : ''}</svg>`;
  };

  function studyroom() {
    const i = ++uid, r = rng(11);
    let rain = '', books = '';
    for (let k = 0; k < 70; k++) { const x = 70 + r() * 160, y = 20 + r() * 150; rain += `<line x1="${x}" y1="${y}" x2="${x - 2}" y2="${y + 7 + r() * 8}" stroke="#9fc3ff" stroke-opacity="${0.15 + r() * 0.3}" stroke-width=".6"/>`; }
    const cols = ['#7b2d26', '#2c4a6e', '#8a6a2f', '#3b5d3a', '#5a3d6b', '#a0522d', '#2f3e57'];
    [[0, 52], [248, 300]].forEach(([a, b]) => { for (let y = 20; y < 190; y += 34) { let x = a + 2; while (x < b - 6) { const w = 4 + r() * 6, h = 20 + r() * 10; books += `<rect x="${x}" y="${y + 30 - h}" width="${w}" height="${h}" fill="${cols[(r() * cols.length) | 0]}" opacity=".75"/>`; x += w + 1; } books += `<rect x="${a}" y="${y + 30}" width="${b - a}" height="3" fill="#3a2416"/>`; } });
    return svg(`
      <rect width="300" height="300" fill="url(#bg${i})"/>
      ${books}
      <rect x="62" y="14" width="176" height="170" fill="#3a2416"/>
      <rect x="68" y="20" width="164" height="158" fill="url(#sky${i})"/>
      <circle cx="160" cy="62" r="34" fill="url(#moon${i})"/>
      <circle cx="160" cy="62" r="13" fill="#f4f1e6"/>
      <path d="M68 140 Q150 128 232 142 L232 178 L68 178Z" fill="#0b1830"/>
      <path d="M68 150 Q150 146 232 152" stroke="#9fc3ff" stroke-opacity=".25" fill="none"/>
      ${rain}
      <rect x="148" y="20" width="4" height="158" fill="#3a2416"/><rect x="68" y="96" width="164" height="4" fill="#3a2416"/>
      <path d="M0 196 L300 186 L300 300 L0 300Z" fill="url(#desk${i})"/>
      <ellipse cx="235" cy="214" rx="70" ry="22" fill="url(#pool${i})"/>
      <path d="M95 236 L150 226 L150 262 L88 270Z" fill="#efe3c8"/><path d="M150 226 L208 232 L216 266 L150 262Z" fill="#f7eedb"/>
      <path d="M150 226 L150 262" stroke="#b49a6e"/>
      ${[0, 1, 2, 3, 4].map(k => `<path d="M${100 + k} ${242 + k * 5} L${144} ${234 + k * 5}" stroke="#9c8a6a" stroke-width=".6"/><path d="M156 ${236 + k * 5} L${204 + k} ${241 + k * 5}" stroke="#9c8a6a" stroke-width=".6"/>`).join('')}
      <rect x="62" y="226" width="12" height="22" rx="2" fill="#bcd6ff" opacity=".35"/>
      <path d="M232 214 L232 168" stroke="#b07a3a" stroke-width="3"/><ellipse cx="232" cy="215" rx="14" ry="4" fill="#5c3b1e"/>
      <path d="M212 168 L252 168 L244 142 L220 142Z" fill="url(#shade${i})"/>
      <circle cx="232" cy="170" r="60" fill="url(#glow${i})"/>
      <g><rect x="40" y="238" width="18" height="20" rx="3" fill="#c9b79a"/><path d="M58 242 q8 2 0 10" fill="none" stroke="#c9b79a" stroke-width="2.4"/>
        ${[0, 1, 2].map(k => `<path d="M${44 + k * 5} 234 q-4 -8 0 -14 q4 -6 0 -12" fill="none" stroke="#e8eefc" stroke-opacity="${0.22 - k * 0.05}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g>
      <g><rect x="258" y="250" width="22" height="20" rx="2" fill="#7a4a2a"/>${[[-14, -26], [-4, -32], [6, -28], [14, -20], [-10, -16]].map(([dx, dy]) => `<path d="M269 250 q${dx / 2} ${dy / 2} ${dx} ${dy}" stroke="#4f8a48" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('')}</g>
      <path d="M176 280 q20 -26 44 0" fill="none" stroke="#2a2438" stroke-width="5" stroke-linecap="round"/><rect x="170" y="276" width="12" height="16" rx="5" fill="#2a2438"/><rect x="214" y="276" width="12" height="16" rx="5" fill="#2a2438"/>`,
      `<linearGradient id="bg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1630"/><stop offset="1" stop-color="#050913"/></linearGradient>
       <linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3566"/><stop offset="1" stop-color="#0c1d3c"/></linearGradient>
       <radialGradient id="moon${i}"><stop offset=".35" stop-color="#e8eefc" stop-opacity=".6"/><stop offset="1" stop-color="#e8eefc" stop-opacity="0"/></radialGradient>
       <linearGradient id="desk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1428"/><stop offset="1" stop-color="#07050c"/></linearGradient>
       <radialGradient id="pool${i}"><stop offset="0" stop-color="#ffb35c" stop-opacity=".55"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
       <linearGradient id="shade${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#e58a2b"/></linearGradient>
       <radialGradient id="glow${i}"><stop offset="0" stop-color="#ffc06b" stop-opacity=".35"/><stop offset="1" stop-color="#ffc06b" stop-opacity="0"/></radialGradient>`, CAT.studyroom);
  }

  function avion() {
    const i = ++uid; let lines = '';
    const C = 150;
    for (let k = 0; k < 96; k++) {
      const a = (k / 96) * Math.PI * 2, R = 230;
      const x = C + Math.cos(a) * R, y = C + Math.sin(a) * R;
      const tw = Math.sin(a * 4) * 60;
      const cx = C + Math.cos(a + 0.6) * (90 + tw), cy = C + Math.sin(a + 0.6) * (90 + tw);
      const ex = C + Math.cos(a * 4) * 36, ey = C + Math.sin(a * 4) * 36;
      lines += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#fff" stroke-opacity="${(0.12 + (k % 4 === 0 ? 0.3 : 0)).toFixed(2)}" stroke-width=".5" fill="none"/>`;
    }
    let squares = '';
    for (let k = 0; k < 14; k++) { const s = 150 - k * 9.5, rot = k * 4.5; squares += `<rect x="${C - s / 2}" y="${C - s / 2}" width="${s}" height="${s}" fill="none" stroke="#fff" stroke-opacity="${0.25 + k * 0.04}" stroke-width="${k % 5 === 0 ? 1.2 : 0.5}" transform="rotate(${rot} ${C} ${C})"/>`; }
    return svg(`<rect width="300" height="300" fill="#000"/>${lines}${squares}
      <circle cx="${C}" cy="${C}" r="40" fill="url(#core${i})"/>
      <rect x="${C - 9}" y="${C - 9}" width="18" height="18" fill="#fff"/>
      ${[58, 96, 128].map((R, k) => `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#9fd4ff" stroke-opacity="${0.18 - k * 0.04}" stroke-dasharray="${2 + k} ${5 + k * 2}"/>`).join('')}
      ${[[58, 20], [58, 200], [96, 110], [96, 300], [128, 60], [128, 240]].map(([R, a]) => { const t = a * Math.PI / 180, x = C + Math.cos(t) * R, y = C + Math.sin(t) * R; return `<line x1="${C}" y1="${C}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#9fd4ff" stroke-opacity=".18"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#000" stroke="#9fd4ff" stroke-width="1.2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.2" fill="#dff1ff"/>`; }).join('')}`,
      `<radialGradient id="core${i}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`, CAT.avion);
  }

  function careeros() {
    const i = ++uid, r = rng(5); let stars = '', steps = '';
    for (let k = 0; k < 80; k++) stars += `<circle cx="${r() * 300}" cy="${r() * 150}" r="${r() * 0.9 + 0.2}" fill="#d9f7c4" opacity="${r() * 0.7}"/>`;
    // winding staircase from bottom-centre up to the tower base
    const pts = [];
    for (let t = 0; t <= 1.0001; t += 0.025) { const y = 290 - t * 160; const x = 150 + Math.sin(t * 7) * 46 * (1 - t); pts.push([x, y, 28 * (1 - t) + 6]); }
    for (let k = 0; k < pts.length - 1; k++) { const [x, y, w] = pts[k]; steps += `<rect x="${(x - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(3.6 * (1 - k / pts.length) + 1).toFixed(1)}" fill="${k % 2 ? '#a9c93a' : '#7f9e28'}"/>`; }
    return svg(`<rect width="300" height="300" fill="url(#sky${i})"/>${stars}
      <ellipse cx="150" cy="180" rx="220" ry="40" fill="#9be15d" opacity=".18"/>
      <path d="M0 200 Q80 180 150 196 T300 190 L300 300 L0 300Z" fill="#0f2410"/>
      <path d="M0 230 Q120 210 200 236 T300 226 L300 300 L0 300Z" fill="#081606"/>
      ${steps}
      <g fill="#b9d64a">
        <rect x="134" y="80" width="32" height="52"/><polygon points="130,82 150,30 170,82"/>
        <rect x="118" y="96" width="14" height="36"/><polygon points="115,98 125,62 135,98"/>
        <rect x="168" y="96" width="14" height="36"/><polygon points="165,98 175,62 185,98"/>
        <polygon points="146,40 150,14 154,40"/>
      </g>
      <g fill="#ffd36b"><rect x="146" y="96" width="8" height="12" rx="4"/><rect x="122" y="108" width="5" height="8" rx="2"/><rect x="173" y="108" width="5" height="8" rx="2"/><rect x="147" y="64" width="6" height="8" rx="3"/></g>
      <circle cx="150" cy="96" r="70" fill="url(#halo${i})"/>
      <path d="M150 14 L150 2" stroke="#b9d64a" stroke-width="1.4"/><path d="M150 2 L164 6 L150 10Z" fill="#ffd36b"/>
      ${pts.filter((_, k) => k % 6 === 3).map(([x, y, w]) => `<circle cx="${(x + w / 2 + 3).toFixed(1)}" cy="${(y - 4).toFixed(1)}" r="${(1.2 + w / 18).toFixed(1)}" fill="#ffd36b"/><circle cx="${(x + w / 2 + 3).toFixed(1)}" cy="${(y - 4).toFixed(1)}" r="${(5 + w / 4).toFixed(1)}" fill="#ffd36b" opacity=".12"/>`).join('')}
      ${[[60, 54], [74, 46], [226, 40], [240, 50]].map(([x, y]) => `<path d="M${x} ${y} q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#d9f7c4" stroke-opacity=".5" stroke-width="1.1"/>`).join('')}`,
      `<linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030803"/><stop offset=".6" stop-color="#0e2a0c"/><stop offset="1" stop-color="#051005"/></linearGradient>
       <radialGradient id="halo${i}"><stop offset="0" stop-color="#ffd36b" stop-opacity=".22"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>`, CAT.careeros);
  }

  function esg() {
    const i = ++uid, r = rng(23); let polys = '', dots = '';
    const shapes = [[60, 230, 150, 120, 120, 250], [150, 120, 250, 60, 210, 170], [120, 250, 210, 170, 250, 260], [150, 120, 120, 40, 250, 60]];
    shapes.forEach((p, k) => polys += `<polygon points="${p.join(',')}" fill="url(#pf${i})" fill-opacity="${0.25 + k * 0.12}" stroke="#4dff9a" stroke-opacity=".6" stroke-width=".8"/>`);
    for (let k = 0; k < 26; k++) dots += `<circle cx="${30 + r() * 240}" cy="${30 + r() * 240}" r="${r() * 1.6 + 0.4}" fill="#6dffaf" opacity="${0.3 + r() * 0.6}"/>`;
    return svg(`<rect width="300" height="300" fill="url(#bg${i})"/>${polys}
      <polyline points="20,250 70,220 105,232 140,170 175,184 215,110 250,124 285,52" fill="none" stroke="#7dffb9" stroke-width="2.2" filter="url(#gl${i})"/>
      <line x1="10" y1="290" x2="290" y2="10" stroke="#4dff9a" stroke-opacity=".3" stroke-width=".6"/>
      <line x1="40" y1="300" x2="300" y2="80" stroke="#4dff9a" stroke-opacity=".18" stroke-width=".6"/>${dots}
      ${Array.from({ length: 14 }, (_, k) => { const x = 24 + k * 19, h = 8 + r() * 22, y = 268 - h - k * 2.2, up = r() > 0.35; return `<line x1="${x}" y1="${(y - 5).toFixed(1)}" x2="${x}" y2="${(y + h + 5).toFixed(1)}" stroke="#7dffb9" stroke-opacity=".45"/><rect x="${x - 3.5}" y="${y.toFixed(1)}" width="7" height="${h.toFixed(1)}" fill="${up ? '#2bd47a' : 'none'}" fill-opacity=".55" stroke="#7dffb9" stroke-opacity=".7" stroke-width=".8"/>`; }).join('')}
      ${[[232, 96, 1], [262, 112, 0.75], [204, 118, 0.6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#a8ffd0" stroke-opacity=".55" fill="none" stroke-width="1.4"><line x1="0" y1="0" x2="0" y2="46"/>${[0, 120, 240].map(a => `<line x1="0" y1="0" x2="${(Math.cos((a - 90) * Math.PI / 180) * 18).toFixed(1)}" y2="${(Math.sin((a - 90) * Math.PI / 180) * 18).toFixed(1)}"/>`).join('')}</g>`).join('')}`,
      `<radialGradient id="bg${i}" cx=".6" cy=".4"><stop offset="0" stop-color="#0f2a1c"/><stop offset="1" stop-color="#020604"/></radialGradient>
       <linearGradient id="pf${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2bd47a"/><stop offset="1" stop-color="#03140a"/></linearGradient>
       <filter id="gl${i}"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`, CAT.esg);
  }

  function municipal() {
    const i = ++uid, r = rng(41); let g = '';
    const iso = (x, y, z) => [150 + (x - y) * 0.866 * 22, 150 + (x + y) * 0.5 * 22 - z * 22];
    for (let a = -6; a <= 6; a++) { const [x1, y1] = iso(a, -6, 0), [x2, y2] = iso(a, 6, 0); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4b5560" stroke-width=".6"/>`; const [x3, y3] = iso(-6, a, 0), [x4, y4] = iso(6, a, 0); g += `<line x1="${x3}" y1="${y3}" x2="${x4}" y2="${y4}" stroke="#4b5560" stroke-width=".6"/>`; }
    const cube = (x, y, z, h, c) => { const p = (a, b, cz) => iso(a, b, cz).map(v => v.toFixed(1)).join(','); return `<polygon points="${p(x, y, z + h)} ${p(x + 1, y, z + h)} ${p(x + 1, y + 1, z + h)} ${p(x, y + 1, z + h)}" fill="${c[0]}"/><polygon points="${p(x, y + 1, z)} ${p(x + 1, y + 1, z)} ${p(x + 1, y + 1, z + h)} ${p(x, y + 1, z + h)}" fill="${c[1]}"/><polygon points="${p(x + 1, y, z)} ${p(x + 1, y + 1, z)} ${p(x + 1, y + 1, z + h)} ${p(x + 1, y, z + h)}" fill="${c[2]}"/>`; };
    const cubes = [];
    for (let k = 0; k < 22; k++) cubes.push([((r() * 10) | 0) - 5, ((r() * 10) | 0) - 5, 0, 0.6 + r() * 3.2]);
    cubes.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
    cubes.forEach(([x, y, z, h], k) => g += cube(x, y, z, h, k % 5 === 0 ? ['#c9a35a', '#7c6230', '#5b4722'] : ['#5d6670', '#353c44', '#22282e']));
    for (let k = 0; k < 7; k++) { const [x1, y1] = iso(-6, ((r() * 12) | 0) - 6, 2 + r() * 2), [x2, y2] = iso(6, ((r() * 12) | 0) - 6, 2 + r() * 2); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c9a35a" stroke-opacity=".55" stroke-width="1"/>`; }
    for (let k = 0; k < 12; k++) g += `<circle cx="${40 + r() * 220}" cy="${40 + r() * 220}" r="1.6" fill="#7fe3ff" opacity=".8"/>`;
    const hall = (() => { const [x, y] = iso(0.5, 0.5, 0); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><polygon points="-26,0 26,0 26,-30 -26,-30" fill="#d9c9a3"/><polygon points="-30,-30 30,-30 0,-44" fill="#efe2bf"/>${[-18, -9, 0, 9, 18].map(cx => `<rect x="${cx - 2}" y="-29" width="4" height="28" fill="#bfae86"/>`).join('')}<rect x="-8" y="-62" width="16" height="18" fill="#d9c9a3"/><path d="M-10 -62 Q0 -80 10 -62Z" fill="#c9a35a"/><line x1="0" y1="-79" x2="0" y2="-88" stroke="#c9a35a" stroke-width="1.4"/></g>`; })();
    let trees = ''; for (let k = 0; k < 9; k++) { const [x, y] = iso(((r() * 12) | 0) - 6, ((r() * 12) | 0) - 6, 0); trees += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y - 8).toFixed(1)}" stroke="#4a3a24" stroke-width="1.6"/><circle cx="${x.toFixed(1)}" cy="${(y - 12).toFixed(1)}" r="6" fill="#3f6b45"/>`; }
    return svg(`<rect width="300" height="300" fill="url(#bg${i})"/>${g}${trees}${hall}`,
      `<radialGradient id="bg${i}"><stop offset="0" stop-color="#1c232a"/><stop offset="1" stop-color="#07090b"/></radialGradient>`, CAT.municipal);
  }

  function track() {
    const i = ++uid; let lanes = '';
    const vx = 150, vy = 168;
    for (let k = -4; k <= 4; k++) lanes += `<line x1="${vx + k * 3}" y1="${vy}" x2="${vx + k * 80}" y2="300" stroke="#fff" stroke-width="${1.6 - Math.abs(k) * 0.08}" opacity=".85"/>`;
    return svg(`<rect width="300" height="300" fill="url(#sky${i})"/>
      <path d="M0 110 Q70 92 130 120 T300 100" stroke="#3d5f9e" stroke-width="14" fill="none" opacity=".5"/>
      <path d="M20 140 Q120 120 200 142 T300 132" stroke="#ff9b4a" stroke-width="6" fill="none" opacity=".5"/>
      <circle cx="${vx}" cy="${vy - 4}" r="70" fill="url(#sun${i})"/><circle cx="${vx}" cy="${vy - 2}" r="11" fill="#fff4cf"/>
      <rect y="${vy}" width="300" height="${300 - vy}" fill="#1d4a1a"/>
      <polygon points="${vx - 14},${vy} ${vx + 14},${vy} 300,300 0,300" fill="url(#tr${i})"/>${lanes}
      ${[[200, 0.5], [236, 0.75], [276, 1]].map(([y, s]) => { const t = (y - vy) / (300 - vy); return [-3, -1, 1, 3].map(k => { const x0 = vx + (k - 0.5) * (3 + 77 * t), x1 = vx + (k + 0.5) * (3 + 77 * t), w = (x1 - x0) * 0.8, cx = (x0 + x1) / 2, h = 22 * s; return `<g stroke="#f4f1e6" stroke-width="${(1.4 * s).toFixed(1)}"><line x1="${(cx - w / 2).toFixed(1)}" y1="${y}" x2="${(cx - w / 2).toFixed(1)}" y2="${(y - h).toFixed(1)}"/><line x1="${(cx + w / 2).toFixed(1)}" y1="${y}" x2="${(cx + w / 2).toFixed(1)}" y2="${(y - h).toFixed(1)}"/></g><rect x="${(cx - w / 2).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${(5 * s).toFixed(1)}" fill="#f4f1e6"/><rect x="${(cx - w / 4).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(w / 2).toFixed(1)}" height="${(5 * s).toFixed(1)}" fill="#1f1f1f"/>`; }).join(''); }).join('')}`,
      `<linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16326e"/><stop offset=".45" stop-color="#5a6aa0"/><stop offset=".75" stop-color="#f08a3a"/><stop offset="1" stop-color="#ffcf6b"/></linearGradient>
       <radialGradient id="sun${i}"><stop offset="0" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb347" stop-opacity=".5"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
       <linearGradient id="tr${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8693f"/><stop offset="1" stop-color="#8f2f22"/></linearGradient>`, CAT.track);
  }

  const map = { studyroom, avion, careeros, 'esg-research': esg, 'municipal-data': municipal, 'beyond-the-track': track };
export function coverSVG(slug: string): string { return map[slug] ? map[slug]() : ''; }
