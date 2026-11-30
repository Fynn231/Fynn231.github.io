(() => {
  const DATA = window.STUDIO_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = $('#stage'), camera = $('.camera'), world = $('.world'), tip = $('.tip');
  const panel = $('#panel'), body = $('.panel-body');
  const PENDING = '<span class="pill pending">Pending verification</span>';
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  window.buildStudio(world, DATA);

  // ---------------- camera ----------------
  // Base rects are measured once with an identity camera; afterwards screen = t + S * base.
  let base = null, fit = { s: 1, tx: 0, ty: 0 }, cam = { s: 1, tx: 0, ty: 0 }, focused = null;
  function unionRect(els) {
    const sr = stage.getBoundingClientRect(); let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    els.forEach(el => { const r = el.getBoundingClientRect(); if (!r.width) return; x1 = Math.min(x1, r.left); y1 = Math.min(y1, r.top); x2 = Math.max(x2, r.right); y2 = Math.max(y2, r.bottom); });
    return { x: x1 - sr.left, y: y1 - sr.top, w: x2 - x1, h: y2 - y1 };
  }
  function measure() {
    camera.style.transition = 'none'; camera.style.transform = 'none'; world.style.setProperty('--tx', '0deg'); world.style.setProperty('--tz', '0deg');
    base = { all: unionRect($$('.face', world)), objs: {} };
    $$('.obj.hot', world).forEach(g => base.objs[g.dataset.id] = unionRect($$('.face', g)));
    void camera.offsetWidth; camera.style.transition = '';
  }
  function layout() {
    measure();
    const sr = stage.getBoundingClientRect(), b = base.all, pad = sr.width < 760 ? 8 : 40;
    let s = Math.min((sr.width - pad * 2) / b.w, (sr.height - pad * 2) / b.h);
    if (sr.width < 760) s = Math.min(s * 1.22, (sr.height - pad * 2) / b.h); // phones: crop wall tips, gain detail
    fit = { s, tx: (sr.width - b.w * s) / 2 - b.x * s, ty: (sr.height - b.h * s) / 2 - b.y * s };
    apply(focused ? focusTransform(focused) : fit, true);
  }
  function apply(t, instant) {
    cam = t;
    camera.classList.toggle('instant', !!instant || reduce.matches);
    camera.style.transform = `translate(${t.tx}px, ${t.ty}px) scale(${t.s})`;
  }
  function focusTransform(id) {
    const r = id === 'room' ? base.all : base.objs[id]; if (!r) return fit;
    const sr = stage.getBoundingClientRect();
    const narrow = sr.width < 760;
    const availW = narrow ? sr.width : sr.width - Math.min(480, sr.width * 0.42);
    const availH = narrow ? sr.height * 0.5 : sr.height;
    const k = id === 'room' ? 0.94 : 0.62;
    const s = Math.min(id === 'room' ? fit.s : fit.s * 2.4, (availW * k) / r.w, (availH * k) / r.h);
    const cx = availW / 2, cy = availH / 2;
    return { s, tx: cx - (r.x + r.w / 2) * s, ty: cy - (r.y + r.h / 2) * s };
  }
  function focusObj(id) {
    focused = id;
    $$('.obj.focused', world).forEach(g => g.classList.remove('focused'));
    const g = world.querySelector(`.obj[data-id="${CSS.escape(id)}"]`); if (g) g.classList.add('focused');
    stage.classList.add('zoomed');
    apply(focusTransform(id));
  }
  function unfocus() { focused = null; stage.classList.remove('zoomed'); $$('.obj.focused', world).forEach(g => g.classList.remove('focused')); apply(fit); }

  // ---------------- parallax ----------------
  let target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, raf = 0;
  stage.addEventListener('pointermove', (e) => {
    if (reduce.matches || e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    target = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
    if (!raf) raf = requestAnimationFrame(loopParallax);
  });
  function loopParallax() {
    cur.x += (target.x - cur.x) * 0.08; cur.y += (target.y - cur.y) * 0.08;
    const k = focused ? 0.35 : 1;
    world.style.setProperty('--tz', (cur.x * 1.6 * k).toFixed(3) + 'deg');
    world.style.setProperty('--tx', (-cur.y * 1.2 * k).toFixed(3) + 'deg');
    raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002 ? requestAnimationFrame(loopParallax) : 0;
  }

  // ---------------- tooltip ----------------
  function showTip(g) {
    if (!g || !g.dataset.label) { tip.hidden = true; return; }
    const r = unionRect($$('.face', g)), sr = stage.getBoundingClientRect();
    tip.textContent = g.dataset.label; tip.hidden = false;
    tip.style.left = Math.min(sr.width - 20, Math.max(20, r.x + r.w / 2)) + 'px';
    tip.style.top = Math.max(12, r.y - 10) + 'px';
  }
  world.addEventListener('pointerover', (e) => { const g = e.target.closest('.obj.hot'); if (g) { showTip(g); g.classList.add('hover'); } });
  world.addEventListener('pointerout', (e) => { const g = e.target.closest('.obj.hot'); if (g && !g.contains(e.relatedTarget)) { g.classList.remove('hover'); tip.hidden = true; } });
  world.addEventListener('focusin', (e) => { const g = e.target.closest('.obj.hot'); if (g) showTip(g); });
  world.addEventListener('focusout', () => { tip.hidden = true; });

  // ---------------- routing ----------------
  // Hash routes stand in for Astro routes: #/projects, #/projects/<slug>, #/experience, #/skills, #/about, #/resume, #/contact
  const ROUTES = { projects: 'discography', experience: 'records', skills: 'desk', about: 'booth', resume: 'resume', contact: 'resume', radio: 'radio' };
  function objToRoute(id) {
    if (id.startsWith('album:')) return '#/projects/' + id.slice(6);
    if (id.startsWith('record:')) return '#/experience/' + id.slice(7);
    return '#/' + (Object.keys(ROUTES).find(k => ROUTES[k] === id) || '');
  }
  world.addEventListener('click', (e) => { const g = e.target.closest('.obj.hot'); if (g) activate(g.dataset.id); });
  world.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.obj.hot')) { e.preventDefault(); activate(e.target.dataset.id); } });
  function activate(id) {
    if (id === 'radio') { openDock(true); focusObj('radio'); return; }
    location.hash = objToRoute(id);
  }
  $$('[data-go]').forEach(a => a.addEventListener('click', (e) => { e.preventDefault(); if (document.body.classList.contains('list-mode') && a.dataset.go !== 'radio') { const t = $('#list-' + a.dataset.go); if (t) t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); return; } location.hash = '#/' + a.dataset.go; }));

  let lastTrigger = null;
  function route() {
    const [, sec, sub] = (location.hash.match(/^#\/([^/]*)\/?(.*)$/) || []);
    $$('[data-go]').forEach(a => a.toggleAttribute('aria-current', a.dataset.go === sec));
    if (!sec || !ROUTES[sec]) { closePanel(false); return; }
    let objId = ROUTES[sec], html = '';
    if (sec === 'projects' && sub) { const a = DATA.albums.find(x => x.slug === sub); html = a ? albumView(a) : discography(); if (a) objId = 'album:' + a.slug; }
    else if (sec === 'projects') html = discography();
    else if (sec === 'experience') { html = records(sub); if (sub) objId = 'record:' + sub; }
    else if (sec === 'skills') html = desk();
    else if (sec === 'about') html = about();
    else if (sec === 'resume') html = resume();
    else if (sec === 'contact') html = contact();
    openPanel(html);
    if (!document.body.classList.contains('list-mode')) focusObj(objId);
  }
  window.addEventListener('hashchange', route);

  function openPanel(html) {
    if (!panel.classList.contains('open')) lastTrigger = document.activeElement;
    body.innerHTML = html; body.scrollTop = 0;
    panel.classList.add('open'); panel.removeAttribute('inert'); panel.setAttribute('aria-hidden', 'false');
    wirePanel();
    requestAnimationFrame(() => $('h2', body)?.focus({ preventScroll: true }));
  }
  function closePanel(updateHash = true) {
    if (!panel.classList.contains('open')) { unfocus(); return; }
    panel.classList.remove('open'); panel.setAttribute('inert', ''); panel.setAttribute('aria-hidden', 'true');
    clearSolo(); unfocus();
    if (updateHash && location.hash) history.pushState(null, '', location.pathname + location.search);
    $$('[data-go]').forEach(a => a.removeAttribute('aria-current'));
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  }
  $('.panel-close').addEventListener('click', () => closePanel());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (dock.classList.contains('open') && dock.contains(document.activeElement)) { openDock(false); return; } closePanel(); } });

  // ---------------- panel views ----------------
  const tags = (arr) => arr.map(t => `<span class="tag">${esc(t)}</span>`).join('');
  function discography() {
    const tile = (a) => `<a class="album-tile" href="#/projects/${a.slug}"><span class="cover">${window.coverSVG(a.slug)}</span><span class="t">${esc(a.title)}</span><span class="g">${esc(a.genre.join(' · '))}</span></a>`;
    return `<p class="kicker">Discography</p><h2 tabindex="-1">The records I've made</h2>
      <p class="lede">Each project is an album. Open one to read its case study as a tracklist.</p>
      <div class="album-grid">${DATA.albums.filter(a => a.collection === 'discography').map(tile).join('')}</div>
      <h3 class="sub">B-sides · personal collection</h3>
      <div class="album-grid">${DATA.albums.filter(a => a.collection === 'personal').map(tile).join('')}</div>
      <p class="note">Covers are code-drawn concept art (placeholders). Final artwork follows the art brief.</p>`;
  }
  function albumView(a) {
    return `<a class="back" href="#/projects">← Discography</a>
      <div class="album-hero"><div class="sleeve-lg"><span class="cover">${window.coverSVG(a.slug)}</span></div><div class="lp" aria-hidden="true"></div></div>
      <p class="kicker">${esc(a.cat)} · ${a.collection === 'personal' ? 'B-side' : 'LP'}</p>
      <h2 tabindex="-1">${esc(a.title)}</h2>
      <p class="lede">${esc(a.tagline)}</p>
      <div class="tags">${tags(a.genre)} ${PENDING}</div>
      <ol class="tracklist">${DATA.tracks.map((t, i) => `<li><button aria-expanded="false"><span class="n">0${i + 1}</span><span class="tt">${esc(t)}</span><span class="dur">—:—</span></button>
        <div class="track-body" hidden><p>Awaiting the verified evidence package for ${esc(a.title)}. This track will be written only from approved sources.</p></div></li>`).join('')}</ol>
      <section class="liner"><h3>Liner notes</h3><dl>
        <dt>Role</dt><dd>Pending</dd><dt>Period</dt><dd>Pending</dd><dt>Stack</dt><dd>Pending</dd>
        <dt>Credits</dt><dd>Pending collaborator consent</dd><dt>Links</dt><dd>Repository / demo pending approval</dd></dl></section>`;
  }
  function records(sel) {
    return `<p class="kicker">Wall of Records</p><h2 tabindex="-1">Experience & milestones</h2>
      <p class="lede">Framed records are a visual metaphor for real milestones — not music-industry awards.</p>
      <ul class="record-list">${DATA.records.map(r => `<li class="${r.id === sel ? 'sel' : ''}" id="rec-${r.id}"><a href="#/experience/${r.id}"><span class="rd ${r.frame}" style="--label:${r.label || '#f2a74b'}"></span><span><b>${esc(r.title)}</b><small>${esc(r.kind)}</small></span></a>${PENDING}</li>`).join('')}</ul>
      <p class="note">Candidate list from the brief. Dates, details and credential links appear only after verification.</p>`;
  }
  function desk() {
    return `<p class="kicker">Mixing desk</p><h2 tabindex="-1">Capabilities</h2>
      <p class="lede">Solo a channel to hear where it shows up — matching albums and records light up in the studio.</p>
      <div class="mini-console" role="group" aria-label="Capability channels">${DATA.channels.map(c => `<div class="mc-strip"><span class="mc-led"></span><button class="solo" data-ch="${c.id}" aria-pressed="false" aria-label="Solo ${esc(c.label)}">S</button><span class="mc-fader"><b></b></span><span class="mc-name">${esc(c.short)}</span></div>`).join('')}</div>
      <div class="solo-out" aria-live="polite"><p class="note">No channel soloed.</p></div>
      <p class="note">No proficiency percentages, by design. Channel → project links are provisional until evidence is in.</p>`;
  }
  function about() {
    return `<p class="kicker">Vocal booth · personal archive</p><h2 tabindex="-1">About Fynn</h2>
      <p class="lede">Music is part of every day. This booth holds the story behind the work.</p>
      <div class="notebook">${['The story so far', 'Education', 'Athletics', 'Music & production', 'Why I build'].map(t => `<section><h3>${t}</h3><p class="ph">Written with Fynn from approved material.</p></section>`).join('')}</div>`;
  }
  function resume() {
    return `<p class="kicker">Session sheet</p><h2 tabindex="-1">Résumé</h2>
      <p class="lede">The one-page version, for when you need the facts fast.</p>
      <div class="cta-row"><button class="btn" disabled>Download PDF</button><span class="pill pending">PDF pending approval</span></div>
      <div class="sheet-preview"><div class="sp-line w60"></div><div class="sp-line w40"></div><div class="sp-gap"></div>${'<div class="sp-line"></div>'.repeat(9)}</div>
      ${contactBlock()}`;
  }
  function contact() { return `<p class="kicker">Contact</p><h2 tabindex="-1">Get in touch</h2>${contactBlock()}`; }
  function contactBlock() { return `<ul class="contact"><li><span>Email</span><em>Pending — add public address</em></li>${DATA.profile.links.map(l => `<li><span>${l.label}</span><em>Pending — add profile URL</em></li>`).join('')}</ul>`; }

  function wirePanel() {
    $$('.tracklist button', body).forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!open)); b.nextElementSibling.hidden = open; }));
    $$('.solo', body).forEach(b => b.addEventListener('click', () => solo(b.dataset.ch)));
    const sel = $('.record-list .sel', body); if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  // ---------------- solo (mixing desk ↔ scene) ----------------
  let soloed = null;
  function solo(ch) {
    soloed = soloed === ch ? null : ch;
    $$('.solo', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ch === soloed)));
    $$('.strip', world).forEach(s => s.classList.toggle('soloed', s.dataset.ch === soloed));
    const match = (el) => (el.dataset.channels || '').split(' ').includes(soloed);
    $$('.sleeve, .record', world).forEach(el => { el.classList.toggle('solo-match', !!soloed && match(el)); el.classList.toggle('solo-dim', !!soloed && !match(el)); });
    focusObj(soloed ? 'room' : 'desk');
    const out = $('.solo-out', body); if (!out) return;
    if (!soloed) { out.innerHTML = '<p class="note">No channel soloed.</p>'; return; }
    const c = DATA.channels.find(x => x.id === soloed);
    const albums = DATA.albums.filter(a => a.channels.includes(soloed)), recs = DATA.records.filter(r => r.channels.includes(soloed));
    out.innerHTML = `<h3>${esc(c.label)}</h3><ul class="solo-list">${albums.map(a => `<li><a href="#/projects/${a.slug}"><span class="cover xs">${window.coverSVG(a.slug)}</span>${esc(a.title)}</a></li>`).join('')}${recs.map(r => `<li><a href="#/experience/${r.id}"><span class="rd xs ${r.frame}" style="--label:${r.label || '#f2a74b'}"></span>${esc(r.title)}</a></li>`).join('')}</ul>`;
  }
  function clearSolo() { if (soloed) { soloed = null; $$('.strip.soloed', world).forEach(s => s.classList.remove('soloed')); $$('.solo-match, .solo-dim', world).forEach(el => el.classList.remove('solo-match', 'solo-dim')); } }

  // ---------------- list (conventional) view — same data ----------------
  function buildList() {
    $('.listview').innerHTML = `<div class="lv">
      <section id="list-about"><h1>${esc(DATA.profile.name)}</h1><p class="lede">${esc(DATA.profile.headline)}</p>${PENDING}</section>
      <section id="list-projects"><h2>Projects</h2><div class="lv-albums">${DATA.albums.map(a => `<a class="lv-album" href="#/projects/${a.slug}"><span class="cover">${window.coverSVG(a.slug)}</span><span><b>${esc(a.title)}</b><small>${esc(a.genre.join(' · '))}</small><span>${esc(a.tagline)}</span></span></a>`).join('')}</div></section>
      <section id="list-experience"><h2>Experience & credentials</h2><ul>${DATA.records.map(r => `<li><b>${esc(r.title)}</b> <small>${esc(r.kind)}</small> ${PENDING}</li>`).join('')}</ul></section>
      <section id="list-skills"><h2>Skills</h2><ul class="lv-skills">${DATA.channels.map(c => `<li>${esc(c.label)}</li>`).join('')}</ul></section>
      <section id="list-resume"><h2>Résumé</h2><p>PDF pending approval.</p></section>
      <section id="list-contact"><h2>Contact</h2>${contactBlock()}</section></div>`;
  }
  $('.view-toggle').addEventListener('click', (e) => {
    const on = !document.body.classList.contains('list-mode');
    document.body.classList.toggle('list-mode', on);
    e.currentTarget.setAttribute('aria-pressed', String(on));
    e.currentTarget.querySelector('span').textContent = on ? 'Studio view' : 'List view';
    if (on) { buildList(); closePanel(); } else requestAnimationFrame(layout);
  });

  // ---------------- radio dock ----------------
  const R = window.StudioRadio, dock = $('.dock');
  function openDock(open) { dock.classList.toggle('open', open); $('.dock-expand').setAttribute('aria-expanded', String(open)); if (open) $('.dock-play', dock).focus({ preventScroll: true }); }
  $('.dock-expand').addEventListener('click', () => openDock(!dock.classList.contains('open')));
  $$('.dock-play').forEach(b => b.addEventListener('click', () => R.toggle()));
  $('.dock-next').addEventListener('click', () => R.next());
  $('.dock-prev').addEventListener('click', () => R.prev());
  $('.dock-mute').addEventListener('click', () => R.toggleMute());
  const vol = $('.dock-vol'); vol.addEventListener('input', () => R.setVolume(vol.value / 100));
  $('.stations').innerHTML = DATA.stations.map(s => `<label><input type="radio" name="station" value="${s.id}"${s.id === 'lounge' ? ' checked' : ''}><span class="dot"></span><span>${s.n} — ${esc(s.name)}</span></label>`).join('');
  $$('.stations input').forEach(i => i.addEventListener('change', () => R.setStation(i.value)));

  const STATE_LABEL = { idle: 'Standby', loading: 'Tuning…', playing: 'On air · dev signal', paused: 'Paused', unavailable: 'No signal', error: 'Error' };
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  R.subscribe((st) => {
    const station = DATA.stations.find(s => s.id === st.station);
    document.body.dataset.radio = st.state; document.body.dataset.station = st.station;
    $$('.dock-state').forEach(e => { e.textContent = STATE_LABEL[st.state]; e.dataset.state = st.state; });
    $$('.dock-ch').forEach(e => e.textContent = 'CH. ' + station.n);
    $$('.dock-title').forEach(e => e.textContent = st.track ? st.track.title : station.name);
    $$('.dock-artist').forEach(e => e.textContent = st.track ? st.track.artist : (st.error || ''));
    $('.dock-msg').textContent = st.error || '';
    $$('.dock-play').forEach(b => { b.setAttribute('aria-label', st.state === 'playing' ? 'Pause' : 'Play'); b.classList.toggle('is-playing', st.state === 'playing'); b.disabled = st.empty; });
    $('.dock-next').disabled = $('.dock-prev').disabled = st.empty;
    $('.dock-mute').setAttribute('aria-pressed', String(st.muted)); $('.dock-mute').setAttribute('aria-label', st.muted ? 'Unmute' : 'Mute');
    vol.value = Math.round(st.volume * 100); $('.dock-volv').textContent = st.muted ? 'MUTE' : Math.round(st.volume * 100) + '%';
    $('.dock-prog b').style.width = (st.progress * 100).toFixed(1) + '%';
    $('.dock-time').textContent = st.durationSec ? `${fmt(st.progress * st.durationSec)} / ${fmt(st.durationSec)}` : '—:— / —:—';
    $('.dock-prog').setAttribute('aria-valuenow', Math.round(st.progress * 100));
    if ('mediaSession' in navigator && st.track) navigator.mediaSession.metadata = new MediaMetadata({ title: st.track.title, artist: st.track.artist, album: 'Studio FM — ' + station.name });
  });
  if ('mediaSession' in navigator) { navigator.mediaSession.setActionHandler('play', () => R.play()); navigator.mediaSession.setActionHandler('pause', () => R.pause()); navigator.mediaSession.setActionHandler('nexttrack', () => R.next()); navigator.mediaSession.setActionHandler('previoustrack', () => R.prev()); }

  // Visualiser + audio-reactive scene. Idles completely when nothing is playing.
  const viz = $('.viz'), vctx = viz.getContext('2d'), bins = new Uint8Array(R.bins);
  const meters = $$('.needle', world), cones = $$('.woofer', world), screen = $('.screen-wave', world), sctx = screen && screen.getContext('2d');
  let vizRaf = 0;
  function frame() {
    const live = R.levels(bins);
    const w = viz.width, h = viz.height; vctx.clearRect(0, 0, w, h);
    const n = 40, bw = w / n;
    for (let i = 0; i < n; i++) {
      const v = live ? bins[Math.floor(i * 1.6)] / 255 : 0.04;
      const bh = Math.max(2, v * (h - 4));
      vctx.fillStyle = i > n * 0.78 ? `rgba(242,167,75,${0.45 + v * 0.55})` : `rgba(143,194,122,${0.35 + v * 0.65})`;
      vctx.fillRect(i * bw + 1, h - bh, bw - 3, bh);
    }
    if (live && !reduce.matches) {
      let low = 0; for (let i = 1; i < 8; i++) low += bins[i]; low /= 8 * 255;
      cones.forEach(c => c.style.setProperty('--pump', (1 + low * 0.08).toFixed(3)));
      meters.forEach((m, i) => m.style.setProperty('--lvl', (bins[3 + i * 9] / 255).toFixed(3)));
      if (sctx) { sctx.clearRect(0, 0, 180, 104); sctx.strokeStyle = 'rgba(242,167,75,.85)'; sctx.beginPath(); for (let i = 0; i < 60; i++) { const y = 52 - (bins[i] / 255) * 40 * (i % 2 ? 1 : -1); i ? sctx.lineTo(i * 3, y) : sctx.moveTo(0, y); } sctx.stroke(); }
    }
    vizRaf = live ? requestAnimationFrame(frame) : 0;
    if (!live) { cones.forEach(c => c.style.setProperty('--pump', 1)); meters.forEach(m => m.style.setProperty('--lvl', 0)); }
  }
  R.subscribe((st) => { if (st.state === 'playing' && !vizRaf) vizRaf = requestAnimationFrame(frame); if (st.state !== 'playing') frame(); });
  // progress text refresh while playing
  setInterval(() => { const st = R.snapshot(); if (st.state === 'playing') { $('.dock-prog b').style.width = (st.progress * 100).toFixed(1) + '%'; $('.dock-time').textContent = `${fmt(st.progress * st.durationSec)} / ${fmt(st.durationSec)}`; $('.dock-prog').setAttribute('aria-valuenow', Math.round(st.progress * 100)); } }, 500);

  // ---------------- boot ----------------
  const ro = new ResizeObserver(() => { if (!document.body.classList.contains('list-mode')) layout(); });
  ro.observe(stage);
  document.fonts?.ready.then(() => layout());
  layout();
  route();
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
