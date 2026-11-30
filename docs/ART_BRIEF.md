# Album artwork brief & asset handoff

**Status:** no raster image-generation tool is available in this environment. The prototype uses
*concept covers* drawn in code (SVG) — original, but placeholders for art direction only. Final covers must
come from an authorised source (Fynn, Avion with a commercially usable generator, or a commissioned artist)
via `handoffs/ARTWORK_DELIVERY.md`. Reference screenshots are inspiration only and must not be traced.

## Collection rules (cohesion)
- Square, 3000² master, 1200² WebP/AVIF for web. Painterly-cinematic realism *or* precise vector geometry —
  pick per album, but all share: deep blacks, one dominant hue, one warm or luminous focal point, generous
  negative space top-left (title never printed on the front; it lives on the sleeve/liner).
- Catalogue numbers FA-001…FA-006 embossed bottom-left in Fraunces SC, 2 % opacity white.

| Cat. | Album | Dominant | Focal light | Prompt core |
|---|---|---|---|---|
| FA-001 | **StudyRoom** | deep moonlit blue | amber desk lamp | Moonlit reading room at night, rain on a tall window over a canal, open book on a reflective dark-wood desk, glass of water, warm brass lamp, bookshelves at edges, cinematic, calm, painterly |
| FA-002 | **Avion** | black / white linework | white luminous core | Monochrome generative geometry: thousands of fine white mathematical curves converging on nested, slightly rotated squares, glowing square core, field-line symmetry, pure black, no text |
| FA-003 | **CareerOS** | emerald | gold tower windows | Winding stone staircase rising from dark dunes toward an ornate gothic tower, emerald haze, gold highlights, starfield, RPG quest atmosphere, sense of ascent |
| FA-004 | **ESG Equity Research** | black / deep green | luminous green edges | Restrained abstract financial geometry: intersecting angular planes, thin glowing green vectors resembling chart lines, data points, black field |
| FA-005 | **Municipal Data Integration** | graphite / steel | brass accents | Isometric industrial lattice: interconnected pipes, server modules and girders forming a city-like infrastructure, dark metal, brass highlights, a few cyan data pulses |
| FA-006 | **Beyond the Track** (personal) | red clay / sunset | sun at horizon | Athletics track lanes converging to a dramatic horizon at sunrise, warm orange-gold sky, low camera, no people, no logos |

Alt text is written per cover in the content entry (`cover.alt`).

## Integration — implemented (Phase 3)
Approved final art goes in `public/art/covers/<slug>.webp` (1200×1200). Set `cover.image: art/covers/<slug>.webp`
plus `credit` and `licence` in the project's front matter. The page, album grid and wall sleeve then use it;
without `image` the code-drawn concept cover stays. `check:public` fails if a referenced image is missing.
