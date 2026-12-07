/* Studio camera, parallax, tooltips, solo highlighting and audio-reactive details.
   The scene markup is static (rendered at build time); this only enhances it. Safe to call once:
   the scene element persists across client-side navigation (transition:persist). */
import { navigate } from 'astro:transitions/client';
import { radio } from '../radio/engine';

type Cam = { s: number; tx: number; ty: number };
type R = { x: number; y: number; w: number; h: number };

export function initStudio() {
  const stage = document.getElementById('stage');
  if (!stage || stage.dataset.ready) return;
  stage.dataset.ready = '1';
  const camera = stage.querySelector<HTMLElement>('.camera')!;
  const world = stage.querySelector<HTMLElement>('.world')!;
  const tip = stage.querySelector<HTMLElement>('.tip')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $$ = <T extends Element = HTMLElement>(sel: string, el: ParentNode = world) => [...el.querySelectorAll<T>(sel)];

  let base: { all: R; objs: Record<string, R> } | null = null;
  let fit: Cam = { s: 1, tx: 0, ty: 0 };
  let focused: string | null = null;

  const union = (els: Element[]): R => {
    const sr = stage.getBoundingClientRect(); let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    els.forEach((el) => { const r = el.getBoundingClientRect(); if (!r.width) return; x1 = Math.min(x1, r.left); y1 = Math.min(y1, r.top); x2 = Math.max(x2, r.right); y2 = Math.max(y2, r.bottom); });
    return { x: x1 - sr.left, y: y1 - sr.top, w: x2 - x1, h: y2 - y1 };
  };
  function measure() {
    camera.classList.add('instant'); camera.style.transform = 'none';
    world.style.setProperty('--tx', '0deg'); world.style.setProperty('--tz', '0deg');
    const objs: Record<string, R> = {};
    $$('.obj.hot').forEach((g) => (objs[g.dataset.id!] = union($$('.face', g))));
    base = { all: union($$('.face')), objs };
  }
  const panelWidth = () => { const p = document.querySelector<HTMLElement>('main.page'); return p && getComputedStyle(p).position === 'fixed' ? p.getBoundingClientRect().width : 0; };
  function layout() {
    if (!stage!.offsetWidth) return; // hidden (classic view)
    measure();
    const sr = stage!.getBoundingClientRect(), b = base!.all, narrow = sr.width < 760, pad = narrow ? 8 : 40;
    let s = Math.min((sr.width - pad * 2) / b.w, (sr.height - pad * 2) / b.h);
    if (narrow) s = Math.min(s * 1.22, (sr.height - pad) / b.h);
    fit = { s, tx: (sr.width - b.w * s) / 2 - b.x * s, ty: (sr.height - b.h * s) / 2 - b.y * s };
    void camera.offsetWidth;
    apply(focused ? target(focused) : homeCam(), true);
  }
  // On the home page, nudge the room right so the intro card doesn't cover it.
  // On the home page, fit the room into the space right of the intro card so the card covers nothing.
  function homeCam(): Cam {
    const intro = document.querySelector<HTMLElement>('main.intro');
    if (!intro || innerWidth <= 1100 || getComputedStyle(intro).position !== 'fixed') return fit;
    const sr = stage!.getBoundingClientRect(), b = base!.all, left = intro.getBoundingClientRect().right - sr.left + 16, pad = 24;
    const w = sr.width - left - pad, s = Math.min((w) / b.w, (sr.height - pad * 2) / b.h);
    return { s, tx: left + (w - b.w * s) / 2 - b.x * s, ty: (sr.height - b.h * s) / 2 - b.y * s };
  }
  function target(id: string): Cam {
    const r = id === 'room' ? base!.all : base!.objs[id]; if (!r) return fit;
    const sr = stage!.getBoundingClientRect();
    const availW = sr.width - panelWidth(), availH = sr.height;
    const k = id === 'room' ? 0.94 : 0.6;
    const s = Math.min(id === 'room' ? fit.s : fit.s * 2.4, (availW * k) / r.w, (availH * k) / r.h);
    return { s, tx: availW / 2 - (r.x + r.w / 2) * s, ty: availH / 2 - (r.y + r.h / 2) * s };
  }
  function apply(t: Cam, instant = false) {
    camera.classList.toggle('instant', instant || reduce.matches);
    camera.style.transform = `translate(${t.tx}px, ${t.ty}px) scale(${t.s})`;
  }
  function focus(id: string | null) {
    focused = id;
    $$('.obj.focused').forEach((g) => g.classList.remove('focused'));
    if (id && id !== 'room') world.querySelector(`.obj[data-id="${CSS.escape(id)}"]`)?.classList.add('focused');
    stage!.classList.toggle('zoomed', !!id && id !== 'room');
    if (id) stage!.dataset.focus = id; else delete stage!.dataset.focus;
    if (base) apply(id ? target(id) : homeCam());
  }

  // ---- page sync: each page declares its focus on <main data-studio-focus> ----
  function pageFocus(): string | null {
    const main = document.querySelector<HTMLElement>('main[data-studio-focus]');
    const f = (document.documentElement.dataset.reality && main?.dataset.realityFocus) || main?.dataset.studioFocus || null;
    const m = location.hash.match(/^#rec-([\w-]+)$/);
    if (f === 'records' && m && base?.objs['record:' + m[1]]) return 'record:' + m[1];
    // A section can point the camera at a different object, e.g. About #music → the monitors.
    const sec = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    const obj = sec?.closest<HTMLElement>('[data-studio-obj]')?.dataset.studioObj;
    if (obj && base?.objs[obj]) return obj;
    return f;
  }
  function syncPage() { clearSolo(); focus(pageFocus()); }
  // Same-page anchors go through the router's pushState (no hashchange), so also re-sync on clicks and history moves.
  const refocus = () => setTimeout(() => focus(pageFocus()), 0);
  addEventListener('hashchange', refocus);
  document.addEventListener('studio:refocus', refocus);
  addEventListener('popstate', refocus);
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (a && a.pathname === location.pathname && !a.closest('.world')) refocus();
  });
  document.addEventListener('astro:page-load', () => { if (!base) layout(); syncPage(); });
  document.addEventListener('studio:view', () => requestAnimationFrame(() => { layout(); syncPage(); }));
  new ResizeObserver(() => layout()).observe(stage);

  // Clicking an object starts the camera move immediately; navigation proceeds in parallel.
  world.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a.obj');
    if (!a) return;
    if (a.classList.contains('radio-link')) { e.preventDefault(); document.dispatchEvent(new CustomEvent('radio:open')); focus('radio'); return; }
    focus(a.dataset.id!);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (document.documentElement.classList.contains('classic')) return; // Escape closes a panel; classic pages aren't panels
    if (document.querySelector('.dock.open')) return; // the dock handles its own Escape
    if (document.querySelector('dialog[open]')) return; // a modal handles its own Escape
    if (document.querySelector('main.page')) navigate(document.querySelector<HTMLAnchorElement>('.page-close')!.href);
  });

  // ---- parallax (mouse only, never with reduced motion) ----
  let tgt = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, raf = 0;
  stage.addEventListener('pointermove', (e) => {
    if (reduce.matches || e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    tgt = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
    if (!raf) raf = requestAnimationFrame(tick);
  });
  function tick() {
    cur.x += (tgt.x - cur.x) * 0.08; cur.y += (tgt.y - cur.y) * 0.08;
    const k = focused ? 0.35 : 1;
    world.style.setProperty('--tz', (cur.x * 1.6 * k).toFixed(3) + 'deg');
    world.style.setProperty('--tx', (-cur.y * 1.2 * k).toFixed(3) + 'deg');
    raf = Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > 0.002 ? requestAnimationFrame(tick) : 0;
  }

  // ---- tooltips ----
  function showTip(g: HTMLElement | null) {
    if (!g?.dataset.label) { tip.hidden = true; return; }
    const r = union($$('.face', g)), sr = stage!.getBoundingClientRect();
    tip.textContent = g.dataset.label; tip.hidden = false;
    tip.style.left = Math.min(sr.width - 90, Math.max(90, r.x + r.w / 2)) + 'px';
    tip.style.top = Math.max(30, r.y - 10) + 'px';
  }
  world.addEventListener('pointerover', (e) => { const g = (e.target as Element).closest<HTMLElement>('.obj.hot'); if (g) { g.classList.add('hover'); showTip(g); } });
  world.addEventListener('pointerout', (e) => { const g = (e.target as Element).closest<HTMLElement>('.obj.hot'); if (g && !g.contains(e.relatedTarget as Node)) { g.classList.remove('hover'); tip.hidden = true; } });
  world.addEventListener('focusin', (e) => showTip((e.target as Element).closest<HTMLElement>('.obj.hot')));
  world.addEventListener('focusout', () => (tip.hidden = true));

  // ---- page links that point at scene objects (studio map) ----
  const objFor = (el: Element | null) => { const t = el?.closest<HTMLElement>('[data-studio-target]')?.dataset.studioTarget; return t ? world.querySelector<HTMLElement>(`.obj[data-id="${CSS.escape(t)}"]`) : null; };
  const pointAt = (e: Event, on: boolean) => { const g = objFor(e.target as Element); if (!g) return; g.classList.toggle('hover', on); on ? showTip(g) : (tip.hidden = true); };
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-studio-target="radio"]');
    if (a) { e.preventDefault(); document.dispatchEvent(new CustomEvent('radio:open')); focus('radio'); }
  });
  document.addEventListener('pointerover', (e) => pointAt(e, true));
  document.addEventListener('pointerout', (e) => pointAt(e, false));
  document.addEventListener('focusin', (e) => pointAt(e, true));
  document.addEventListener('focusout', (e) => pointAt(e, false));

  // ---- solo (Skills page) ----
  function clearSolo() { $$('.strip.soloed').forEach((s) => s.classList.remove('soloed')); $$('.solo-match, .solo-dim').forEach((el) => el.classList.remove('solo-match', 'solo-dim')); }
  document.addEventListener('studio:solo', (e) => {
    const ch = (e as CustomEvent<string | null>).detail;
    clearSolo();
    if (!ch) { focus('desk'); return; }
    $$(`.strip[data-ch="${ch}"]`).forEach((s) => s.classList.add('soloed'));
    $$('.sleeve, .record').forEach((el) => { const m = (el.dataset.channels || '').split(' ').includes(ch); el.classList.add(m ? 'solo-match' : 'solo-dim'); });
    focus('room');
  });

  // ---- audio-reactive details (idle unless the radio is actually playing) ----
  const bins = new Uint8Array(radio.bins);
  const needles = $$('.needle'), cones = $$('.woofer');
  const scr = world.querySelector<HTMLCanvasElement>('.screen-wave'), sctx = scr?.getContext('2d');
  let aRaf = 0;
  function frame() {
    const live = radio.levels(bins) && !reduce.matches;
    if (live) {
      let low = 0; for (let i = 1; i < 8; i++) low += bins[i]; low /= 8 * 255;
      cones.forEach((c) => c.style.setProperty('--pump', (1 + low * 0.08).toFixed(3)));
      needles.forEach((n, i) => n.style.setProperty('--lvl', (bins[3 + i * 9] / 255).toFixed(3)));
      if (sctx) { sctx.clearRect(0, 0, 180, 104); sctx.strokeStyle = 'rgba(242,167,75,.85)'; sctx.beginPath(); for (let i = 0; i < 60; i++) { const y = 52 - (bins[i] / 255) * 40 * (i % 2 ? 1 : -1); i ? sctx.lineTo(i * 3, y) : sctx.moveTo(0, y); } sctx.stroke(); }
      aRaf = requestAnimationFrame(frame);
    } else {
      aRaf = 0; cones.forEach((c) => c.style.setProperty('--pump', '1')); needles.forEach((n) => n.style.setProperty('--lvl', '0')); sctx?.clearRect(0, 0, 180, 104);
    }
  }
  radio.subscribe((st) => {
    document.documentElement.dataset.radio = st.state; document.documentElement.dataset.station = st.station;
    if (st.state === 'playing' && !aRaf) aRaf = requestAnimationFrame(frame); else if (st.state !== 'playing') frame();
  });
  document.addEventListener('astro:after-swap', () => { const s = radio.snapshot(); document.documentElement.dataset.radio = s.state; document.documentElement.dataset.station = s.station; });

  layout();
  requestAnimationFrame(() => stage.classList.add('live'));
}
