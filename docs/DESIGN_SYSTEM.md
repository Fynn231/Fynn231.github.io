# Design system — "Late Session"

Mood: an intimate studio at 1 a.m. Warm walnut and amber carry the space; purple/magenta is a *rim* light,
never the key light. Restraint over spectacle.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| `--ink-0` | `#0d0a0c` | page background, deepest shadow |
| `--ink-1` | `#16110f` | panels |
| `--ink-2` | `#211915` | raised panels |
| `--walnut-dark` | `#3a2416` | wall slat shadow side |
| `--walnut` | `#6b4226` | slats, desk body |
| `--walnut-lit` | `#9a6438` | lit faces |
| `--oak-floor` | `#7a5233` | floor planks |
| `--amber` | `#f2a74b` | key light, active state, meters (nominal) |
| `--amber-glow` | `#ffcf85` | highlights, focus ring core |
| `--magenta` | `#c24ad9` | rim/LED accent (≤ 10 % of any view) |
| `--violet` | `#6f4bd8` | ambient fill in shadows |
| `--meter-green` | `#8fc27a` | meter low band, "verified" |
| `--meter-red` | `#e5584a` | meter peak only |
| `--paper` | `#efe6d8` | primary text |
| `--paper-dim` | `#b8a994` | secondary text |
| `--paper-faint` | `#7c6f60` | tertiary / captions |

Contrast: body text `--paper` on `--ink-1` ≥ 12:1; `--paper-dim` ≥ 7:1. Never place text on magenta.

## Typography
- Display: **Fraunces** (variable, soft serif — record-sleeve warmth). Self-hosted via `@fontsource-variable/fraunces`.
- UI / body: **Inter** variable (or system UI fallback).
- Technical labels (channel names, track numbers, meters): **JetBrains Mono**, uppercase, `letter-spacing: .12em`, 11–12 px.
- Scale: 12 / 14 / 16 / 20 / 28 / 40 / 56.

## Scene rules
- Projection: isometric (`rotateX(60deg) rotateZ(45deg)`), back corner at top, cutaway walls left and right.
- Face shading: top = lit, left-visible face (+y) = mid, right-visible face (+x) = shadow. Gradients add
  ambient occlusion near floor contact.
- Light: 2–3 amber "cans" cast elliptical pools on floor/desk (radial gradients, `mix-blend-mode: screen`).
  One magenta LED strip on ceiling edge, a violet under-desk glow.
- Materials: vertical walnut slats (repeating-linear-gradient), dark acoustic foam panels (wedge pattern),
  oak plank floor, brushed-metal console with amber/green meter LEDs.
- Detail density: high on hero objects (desk, shelf, frames), low on walls. Leave negative space.

## Motion
| Pattern | Duration | Easing |
|---|---|---|
| Camera dolly to object | 900 ms | `cubic-bezier(.2,.7,.1,1)` |
| Hover lift / glow | 180 ms | ease-out |
| Panel slide | 420 ms | `cubic-bezier(.2,.8,.2,1)` |
| Parallax | ≤ 1.5° tilt, lerped | — |
| Meters | driven by analyser, idle = still | — |

`prefers-reduced-motion: reduce` → no parallax, no camera moves (instant cuts), no idle animation; meters
show static levels only when audio plays.

## Interaction & focus
- Every hotspot is a real focusable control with an accessible name ("Mixing desk — Skills").
- Focus ring: 2 px `--amber-glow` + 6 px soft amber halo, also drawn in-scene around the object outline.
- Hover = subtle lift (translateZ 6 px) + amber rim; never colour-only signalling.
- Esc closes the open panel and returns the camera.

## Components (planned)
`ProBar`, `StudioScene`, `Hotspot`, `AlbumCover`, `AlbumViewer` (tracklist), `LinerNotes`, `RecordFrame`,
`ChannelStrip`, `Radio`, `Meter`, `Panel`, `Tag`, `StatusPill` (Released / In production / Demo / Pending).

## Album artwork language
Each cover is distinct but shares a frame language: square, 4 px inner bevel, small embossed catalogue number
(`FA-001` …) bottom-left, consistent title lockup on the back/liner. See `docs/ART_BRIEF.md`.
