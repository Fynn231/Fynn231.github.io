/* 2.5D studio scene built from CSS 3D faces.
   World coordinates: x along the right wall, y along the left wall, z up. Back corner = (0,0).
   Each face is a div placed with matrix3d(u, v, n, p): u = width direction, v = height direction. */
(() => {
  const W = 1000, D = 1000, H = 560;
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a); return a.map(v => v / l); };

  function face(parent, p, u, v, w, h, cls = '', html = '') {
    const el = document.createElement('div');
    el.className = 'face ' + cls;
    el.style.width = w + 'px'; el.style.height = h + 'px';
    const n = cross(u, v);
    el.style.transform = `matrix3d(${u[0]},${u[1]},${u[2]},0,${v[0]},${v[1]},${v[2]},0,${n[0]},${n[1]},${n[2]},0,${p[0]},${p[1]},${p[2]},1)`;
    if (html) el.innerHTML = html;
    parent.appendChild(el);
    return el;
  }

  /* Cuboid: only the three faces the isometric camera can see (top, +y, +x). */
  function box(parent, { x, y, z = 0, w, d, h }, mat = {}) {
    const m = (k) => (typeof mat === 'string' ? mat : mat[k] || mat.all || '');
    const html = (k) => (mat.html && mat.html[k]) || '';
    const out = [];
    if (mat.top !== false) out.push(face(parent, [x, y, z + h], [1, 0, 0], [0, 1, 0], w, d, 't ' + m('top'), html('top')));
    if (mat.fy !== false) out.push(face(parent, [x, y + d, z + h], [1, 0, 0], [0, 0, -1], w, h, 'fy ' + m('fy'), html('fy')));
    if (mat.fx !== false) out.push(face(parent, [x + w, y + d, z + h], [0, -1, 0], [0, 0, -1], d, h, 'fx ' + m('fx'), html('fx')));
    return out;
  }

  function group(world, id, label, opts = {}) {
    const g = document.createElement('div');
    g.className = 'obj' + (opts.hot ? ' hot' : '');
    g.dataset.id = id;
    if (opts.hot) {
      g.tabIndex = 0;
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', label);
      g.dataset.label = label;
    }
    world.appendChild(g);
    return g;
  }

  // ---------- face content helpers ----------
  const strips = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

  function consoleTop(channels) {
    return `<div class="console">${channels.map((c, i) => `
      <div class="strip" data-ch="${c.id}">
        ${strips(4, () => '<i class="knob"></i>')}
        <span class="led"></span>
        <div class="fader"><b style="top:${18 + ((i * 37) % 40)}%"></b></div>
        <em>${c.short}</em>
      </div>`).join('')}
      <div class="strip master"><span class="led on"></span><div class="fader"><b style="top:30%"></b></div><div class="fader"><b style="top:30%"></b></div><em>MST</em></div>
    </div>`;
  }
  const meterBridge = () => `<div class="bridge">${strips(8, (i) => `<div class="vu"><div class="needle" style="--i:${i}"></div><span>${i < 7 ? 'CH' + (i + 1) : 'L/R'}</span></div>`)}</div>`;
  const speakerFront = () => `<div class="spk"><i class="tweeter"></i><i class="woofer"><b></b></i><i class="port"></i></div>`;
  const vinylFrame = (r) => `<div class="frame vinyl-frame"><div class="mat"><div class="disc" style="--label:${r.label}"></div></div><div class="plate"></div></div>`;
  const plaque = () => `<div class="frame plaque"><div class="plaque-inner"><div class="mini-disc"></div><i></i><i></i><i></i></div></div>`;
  const radioFront = () => `<div class="radio-face"><div class="dial"><span class="dial-scale">88 92 96 100 104 108</span><b class="dial-needle"></b></div><div class="rk"><i></i><i></i></div><div class="vu-mini"><b></b></div></div>`;

  window.buildStudio = function (world, data) {
    world.style.width = W + 'px'; world.style.height = D + 'px';
    const T = 24; // wall thickness

    // ---- shell: floor slab + walls (not interactive)
    const shell = group(world, 'shell', '');
    box(shell, { x: -T, y: -T, z: -34, w: W + T, d: D + T, h: 34 }, { top: 'floor', fy: 'slab', fx: 'slab' });
    // decals on floor: rug, light pools, under-desk violet
    face(shell, [370, 270, 0.5], [1, 0, 0], [0, 1, 0], 380, 300, 'rug');
    face(shell, [150, 650, 0.8], [1, 0, 0], [0, 1, 0], 420, 340, 'pool pool-booth');
    face(shell, [420, 160, 0.9], [1, 0, 0], [0, 1, 0], 380, 300, 'pool pool-desk');
    face(shell, [280, 200, 1], [1, 0, 0], [0, 1, 0], 500, 150, 'pool violet');
    // left wall (x = 0): its visible face is +x
    box(shell, { x: -T, y: -T, z: 0, w: T, d: D + T, h: H }, { top: 'cap', fy: 'cut', fx: 'wall wall-left' });
    // right wall (y = 0): visible face +y
    box(shell, { x: -T, y: -T, z: 0, w: W + T, d: T, h: H }, { top: 'cap', fy: 'wall wall-right', fx: 'cut' });
    // LED strips along the top inside edges
    face(shell, [1, D, H - 10], [0, -1, 0], [0, 0, -1], D, 5, 'led-strip');
    face(shell, [0, 1, H - 10], [1, 0, 0], [0, 0, -1], W, 5, 'led-strip');
    // acoustic panels on right wall
    face(shell, [110, 2, H - 50], [1, 0, 0], [0, 0, -1], 780, 200, 'foam');
    // baseboards
    face(shell, [0, 2, 26], [1, 0, 0], [0, 0, -1], W, 26, 'baseboard');
    face(shell, [2, D, 26], [0, -1, 0], [0, 0, -1], D, 26, 'baseboard');
    // wall sconces (amber cans)
    [[300, 'r'], [700, 'r']].forEach(([x]) => { box(shell, { x: x - 14, y: 0, z: H - 120, w: 28, d: 22, h: 30 }, 'brass'); face(shell, [x - 130, 2, H - 70], [1, 0, 0], [0, 0, -1], 260, 380, 'wash'); });
    [[170], [560]].forEach(([y]) => face(shell, [2, y + 150, H - 40], [0, -1, 0], [0, 0, -1], 300, 380, 'wash'));

    // ---- Mixing desk (Skills)
    const desk = group(world, 'desk', 'Mixing desk — Skills', { hot: true });
    box(desk, { x: 300, y: 40, z: 0, w: 460, d: 190, h: 92 }, { all: 'walnut', top: false, html: { fy: '<div class="desk-front"><i></i><i></i><i></i></div>' } });
    box(desk, { x: 296, y: 36, z: 92, w: 468, d: 198, h: 16 }, { all: 'metal', html: { top: consoleTop(data.channels) } });
    box(desk, { x: 320, y: 40, z: 108, w: 420, d: 34, h: 58 }, { all: 'walnut-dark', html: { fy: meterBridge() } });
    box(desk, { x: 440, y: 34, z: 166, w: 180, d: 12, h: 104 }, { all: 'black', html: { fy: '<div class="screen"><canvas class="screen-wave" width="180" height="104"></canvas></div>' } });

    // ---- Monitors (decorative, audio-reactive)
    [[180], [790]].forEach(([x], k) => {
      const s = group(world, 'spk' + k, '');
      box(s, { x: x + 30, y: 90, z: 0, w: 30, d: 30, h: 210 }, 'black');
      box(s, { x, y: 60, z: 210, w: 90, d: 86, h: 160 }, { all: 'black', html: { fy: speakerFront() } });
    });

    // ---- Chair
    const chair = group(world, 'chair', '');
    box(chair, { x: 525, y: 345, z: 0, w: 12, d: 12, h: 64 }, 'chrome');
    box(chair, { x: 470, y: 336, z: 6, w: 122, d: 30, h: 8 }, 'black');
    box(chair, { x: 516, y: 290, z: 6, w: 30, d: 122, h: 8 }, 'black');
    box(chair, { x: 486, y: 308, z: 64, w: 90, d: 86, h: 14 }, 'leather');
    box(chair, { x: 486, y: 394, z: 78, w: 90, d: 14, h: 110 }, 'leather');

    // ---- Record cabinet + sleeves (Discography)
    const cab = group(world, 'discography', 'Record cabinet — Discography', { hot: true });
    box(cab, { x: 0, y: 60, z: 0, w: 150, d: 580, h: 150 }, { all: 'walnut', html: { fx: '<div class="cab-front"><i></i><i></i><i></i><i></i></div>' } });
    // turntable on cabinet top
    box(cab, { x: 22, y: 90, z: 150, w: 110, d: 130, h: 22 }, { all: 'walnut-dark', html: { top: '<div class="turntable"><div class="platter"><div class="vinyl"></div></div><i class="arm"></i></div>' } });
    // sleeves displayed face-out
    data.albums.forEach((a, k) => {
      const g = group(world, 'album:' + a.slug, `${a.title} — album`, { hot: true });
      g.classList.add('sleeve');
      g.dataset.channels = a.channels.join(' ');
      const y = 72 + k * 94;
      box(g, { x: 150, y, z: 26, w: 7, d: 84, h: 84 }, { all: 'sleeve-edge', html: { fx: `<div class="cover">${window.coverSVG(a.slug)}</div>` } });
    });

    // ---- Radio on cabinet top
    const radio = group(world, 'radio', 'Studio radio', { hot: true });
    box(radio, { x: 24, y: 300, z: 150, w: 104, d: 200, h: 86 }, { all: 'walnut-lit', html: { fx: radioFront() } });

    // ---- Wall of Records (Experience)
    const wall = group(world, 'records', 'Wall of Records — Experience', { hot: true });
    face(wall, [1.5, 650, 486], [0, -1, 0], [0, 0, -1], 610, 300, 'records-panel');
    const vinyls = data.records.filter(r => r.frame === 'vinyl');
    const plaques = data.records.filter(r => r.frame !== 'vinyl');
    vinyls.forEach((r, k) => { const g = group(world, 'record:' + r.id, r.title + ' — record', { hot: true }); g.classList.add('record'); g.dataset.channels = r.channels.join(' '); box(g, { x: 0, y: 70 + k * 140, z: 330, w: 8, d: 118, h: 118 }, { all: 'frame-edge', html: { fx: vinylFrame(r) } }); });
    plaques.forEach((r, k) => { const g = group(world, 'record:' + r.id, r.title + ' — plaque', { hot: true }); g.classList.add('record'); g.dataset.channels = r.channels.join(' '); box(g, { x: 0, y: 110 + k * 160, z: 205, w: 6, d: 96, h: 92 }, { all: 'frame-edge', html: { fx: plaque() } }); });
    face(wall, [3, 640, H - 34], [0, -1, 0], [0, 0, -1], 600, 22, 'wall-label', '<span>WALL OF RECORDS</span>');

    // ---- Vocal booth door (Personal archive)
    const booth = group(world, 'booth', 'Vocal booth — About me', { hot: true });
    box(booth, { x: 0, y: 700, z: 0, w: 14, d: 230, h: 400 }, { all: 'walnut-dark', html: { fx: '<div class="door"><div class="glass"><span class="booth-silhouette"></span></div><i class="handle"></i></div>' } });
    box(booth, { x: 0, y: 770, z: 420, w: 12, d: 90, h: 28 }, { all: 'black', html: { fx: '<div class="onair">IN SESSION</div>' } });

    // ---- Music stand with session sheet (Résumé)
    const stand = group(world, 'resume', 'Session sheet — Résumé', { hot: true });
    box(stand, { x: 846, y: 456, z: 0, w: 8, d: 8, h: 150 }, 'chrome');
    box(stand, { x: 820, y: 446, z: 0, w: 60, d: 28, h: 4 }, 'black');
    const tilt = norm([0, 0.5, -0.866]);
    face(stand, [790, 440, 238], [1, 0, 0], tilt, 120, 100, 'sheet', '<div class="paper"><b>SESSION SHEET</b><i></i><i></i><i></i><i></i><i></i></div>');

    // ---- Synth on a stand (decorative)
    const synth = group(world, 'synth', '');
    box(synth, { x: 820, y: 300, z: 0, w: 10, d: 10, h: 80 }, 'chrome');
    box(synth, { x: 920, y: 300, z: 0, w: 10, d: 10, h: 80 }, 'chrome');
    box(synth, { x: 790, y: 260, z: 80, w: 180, d: 70, h: 16 }, { all: 'synth', html: { top: '<div class="keys">' + strips(21, (i) => `<i${[1, 3, 6, 8, 10, 13, 15, 18, 20].includes(i) ? ' class="k"' : ''}></i>`) + '</div>' } });

    return { W, D, H };
  };
})();
