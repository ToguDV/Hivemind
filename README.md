# BrainHive

**Go deeper, not wider.**

BrainHive is an atlas of knowledge shaped like a brain. Instead of an endless feed, it proposes a **honeycomb of hexagons**: each cell is an area of knowledge, each lobe a theme, and the honey rising inside a cell is the work you have already done.

The idea is simple: learning is not consuming more, it is **going deeper into less**. Every node has theory, a written practice and connections to other nodes. Nothing is measured in minutes watched, only in what you can explain in your own words.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # typecheck + production build
npm run preview    # serves dist/
npm run typecheck
npm run dev:poll   # dev with polling, for editors that don't emit fs events
```

Hot reload sanity check: the dev server prints `hmr update /src/...` on every save, and the browser console logs `[BrainHive] HMR connected` on load. If the console line is missing, the page is not being served by the dev server (a preview build, a stale tab on another port, or a cached page) and edits will only appear after a manual reload. The server uses `strictPort`, so it fails loudly instead of silently opening another port.

There are no environment variables, no backend and no external services. The fonts are local too (`public/fonts`): everything the app needs travels inside the build.

---

## The views

| Route | View | What it does |
| --- | --- | --- |
| `#/` | **Atlas** | The brain-honeycomb. Pan, zoom, filter by area, node sheet and access to its subthemes. |
| `#/today` | **Today** | Vertical feed of cards. A daily ration of 12; refilled by reading, writing or connecting. |
| `#/progress` | **Progress** | Depth vs. consumption, areas, activity, constellation and export/import. |
| `#/node/:id` | **Node** | Layered lesson, open practices, synapses, nuances and margin notes. |

Shortcuts: `/` opens search, `Esc` closes it. On the map, drag to move, scroll or pinch to zoom, double click to enter.

---

## How it is built

- **Vite + React 18 + TypeScript**, with no third-party router: a small hash router of its own (`src/lib/router.ts`).
- **No server.** All state lives in `localStorage` under the key `brainhive.v1`. There are no accounts, no tracking and no network requests at runtime.
- **Hand-written SVG** for the honeycomb and the icons; CSS variables for the visual system.
- **A single local typeface**: Schibsted Grotesk variable (400–900), latin subset with accents. No CDN.

```
src/
  content/
    types.ts          node, unit, exercise and link model
    taxonomy.ts       8 themes, colours, subthemes and anchors
    nodes/            one file per theme (4 nodes each)
    mapLabels.ts      short names for the honeycomb
  features/
    map/              silhouette, hexagonal grid, honeycomb, sheet and rail
      layout.ts       clipped hex grid + theme assignment
    node/             lesson, practices, synapses, contributions and notes
    feed/             cards, daily ration and end-of-day close
    you/              progress, constellation and data
  lib/
    brain.ts          brain silhouette and geometry
    store.ts          state, persistence and actions
    derive.ts         mastery, statistics and feed construction
    router.ts         hash routes
    tokens.ts         reads the design tokens for the SVG
  styles/             base (tokens), map, node, feed, you
```

---

## The honeycomb

The silhouette is a closed polyline smoothed with Catmull-Rom (`src/lib/brain.ts`). A hexagonal grid is generated over it and cells whose centre falls outside the polygon are discarded. The grid is clipped against that silhouette, so the honeycomb never opens holes.

Each cell is assigned to the theme whose **anchor** is closest (weighted distance), and within each theme nodes are placed by subtheme sector. The grid has **792 cells** (≈10× the first version) and the current 32 nodes occupy only 32 of them: the rest stays as **uncharted territory**, visible but not openable. It is real room for the next nodes.

Navigation has three scales:

1. **Framing**: the whole brain is visible, along with the lobe names.
2. **Lobe**: choosing a theme in the rail (or a chip on mobile) sends the map to that region and the names of its nodes appear.
3. **Node**: zooming further or entering a sheet lets you read the lesson.

The mastery level (0–5) determines the height of the honey inside the hexagon. Honey is not decoration: it is the only “gamification”, and it is earned by writing, not by looking.

---

## Content: adding a node

Every node is a `BrainNode` object. To add one:

1. Pick a theme and subtheme in `src/content/taxonomy.ts` (the subthemes already exist).
2. Add the node to the file of its theme in `src/content/nodes/`.
3. Check that `links` point to existing ids (in dev a console warning is raised).
4. Add a short label in `src/content/mapLabels.ts` if the title is long.

```ts
{
  id: 'my-node',
  title: 'My node: a thesis',
  theme: 'science',
  subtheme: 'physics',
  minutes: 16,
  tier: 'lesson',
  thesis: 'One sentence that justifies why this node exists.',
  claim: 'An arguable statement for the feed.',
  question: 'An open question that cannot be answered with yes or no.',
  units: [
    {
      id: 'layer-1',
      title: 'The first layer',
      paragraphs: ['One long paragraph, one idea per paragraph.'],
      idea: 'The idea you want to remain.',
      source: { label: 'Author, Work (year)' },
    },
  ],
  exercises: [
    {
      id: 'practice-1',
      kind: 'writing',
      title: 'Your case',
      prompt: 'Write a case of your own and explain what would change.',
      minWords: 150,
      scaffold: ['What did you know before?', 'What evidence would change your mind?'],
      criteria: ['Name a mechanism', 'Use an example of your own'],
    },
  ],
  links: [{ node: 'another-node', why: 'They share the same mechanism.' }],
}
```

Content rules the app relies on:

- **One idea per paragraph.** Units read as layers, not as articles.
- **Practice is not a quiz.** Every exercise asks you to write, compare or connect; the minimum word count and the criteria are a contract, not a grade.
- **Connections explain the mechanism.** A synapse requires ≥12 words: “they are similar” does not count.
- **Sources are cited.** Every unit can carry its reference; the node gathers the bibliography in the margin.

The current 32 nodes add up to ~11,000 words of theory and ~4,000 of practice prompts. There are 8 nodes with a full path (`tier: 'lesson'`) and 24 with a single layer (`depth`), designed for the community to complete.

---

## Depth mechanics

| Level | Name | How it is reached |
| --- | --- | --- |
| 1 | Opened | Visit the node. |
| 2 | Theory | Read all the units. |
| 3 | First practice | Register the first exercise. |
| 4 | Practice complete | Register every exercise. |
| 5 | Synthesised | Have a synapse or a nuance. |

The **daily ration** is 12 cards. Reading a unit, registering a practice or weaving a synapse refills one card (maximum 6 per day). Once it runs out, the feed closes with an end-of-day card: no infinite scroll allowed. The ration resets at local midnight.

---

## Data and privacy

Everything is stored in your browser:

- `brainhive.v1` → progress, writings, notes, synapses, contributions, ration and constellation.
- Progress saved by earlier versions (Spanish ids) is migrated automatically on load (`src/lib/legacy.ts`).
- Nothing is sent to any server.
- `Progress → Data → Export` downloads a JSON file; `Import` restores it; `Delete everything` resets the app.
- If you clear the site data, you lose your progress. Export from time to time.

---

## Visual system

> The reasoning, the discarded alternatives and the verification are in [`docs/design-decisions.md`](docs/design-decisions.md).

**A quiet archive**: a neutral, low-saturation paper, graphite ink, a single petrol accent and hairlines instead of shadows. Hierarchy is built with size, weight and space; not with small caps, italics or decorative labels.

### Principles

1. **One typeface.** Schibsted Grotesk for headlines, interface and reading. No auxiliary families.
2. **Nothing tiny.** Interface text never goes below 14 px; reading sits at 17–19 px, with a measure of 62–68 characters.
3. **No italics and no small caps.** Headlines and subheads are distinguished by size and weight. No label is written in uppercase.
4. **Structure explains.** Icons, rules, alignments and tabular figures replace the sentences that used to explain the obvious.
5. **Colour on a budget.** The accent marks focus and action, never decoration. Area inks are deep and desaturated; colour goes in dots, hairlines and faint fills, not in saturated blocks.

### Tokens

The system's tokens live in the `:root` of `src/styles/base.css`; the raw values of each palette live in `src/styles/palettes.css`. Page sheets do not declare raw colours: they use the derived tokens.

**Colour** — stored as channels so alpha can be applied without inventing a colour: `rgb(var(--ink-rgb) / 0.13)`.

| Paper | | Ink | |
|---|---|---|---|
| `--bg` | `#f4f1ea` | `--text` | `#20211d` |
| `--surface` | `#faf8f3` | `--text-2` | `#45473f` |
| `--surface-2` | `#fffefb` | `--text-3` | `#5f6259` |
| `--sunken` | `#ede8de` | `--text-4` | `#6a6c63` |
| `--accent` | `#3d5c66` | `--danger` | `#8a3d34` |

- **Rules and washes**: `--line-soft` · `--line` · `--line-strong`; `--wash` · `--fill` · `--scrim`.
- **Surfaces**: `--bg` (paper), `--surface` (sheet), `--surface-2` (focus), `--sunken` (sunken field).
- **Contrast**: primary ink ≥ 14:1; secondary text ≥ 5.4:1; metadata ≥ 4.5:1; no area ink drops below 4.8:1 on paper.

**Typography** — a single family: `--font`.

- Scale: `--fs-xs` (14) · `--fs-sm` (15) · `--fs-base` (17) · `--fs-md` (18) · `--fs-lg` (20) · `--fs-xl` (24) · `--fs-2xl` (28) · `--fs-3xl` (34) · `--fs-4xl` (42) · `--fs-5xl` (54).
- Line height: `--lh-tight` (1.12) · `--lh-snug` (1.3) · `--lh-normal` (1.5) · `--lh-relaxed` (1.62).
- Weights: 400 (reading), 500 (interface), 600 (headlines). No italics.

**Rhythm** — 4 px grid: `--s1` (4) … `--s20` (80).
**Controls** — `--h-control` (44px) · `--h-control-sm` (36px) · `--h-icon` (40px).
**Measurements** — `--rail-w` (272px) · `--shell-max` (1160px) · `--page-max` (1440px) · `--measure` (66ch).
**Shape** — `--r-sm` (4px) · `--r-md` (6px) · `--r-lg` (10px) · `--r-full`; 1px border.
**Layers** — `--z-bar` (40) · `--z-nav` (60) · `--z-float` (70) · `--z-modal` (200) · `--z-top` (300).
**Motion** — `--dur` (0.18s) with `--ease`; respects `prefers-reduced-motion`.
**Breakpoints** — 620px (phone), 700px (reading), 900px (mobile: bottom navigation), 1000–1100px (tablet).

### Palettes

Three low-saturation atmospheres, selectable in `Progress → Appearance`. The choice is saved with the rest of the progress. The active palette is written to `<html data-palette>` before the first paint (inline script in `index.html`), with no flash.

| Palette | Atmosphere | Paper · ink · accent |
|---|---|---|
| **Paper** | warm neutral, daylight | `#f4f1ea` · `#20211d` · `#3d5c66` |
| **Slate** | cool grey, study light | `#eaeef1` · `#1c2126` · `#3c576a` |
| **Night** | warm charcoal, reading in the dark | `#171916` · `#e7e5dc` · `#9dbbae` |

Every palette redefines paper, ink and its mid-tones, the accent, the danger colour and the eight area inks. Everything else — rules, washes, surfaces, shadows — is derived from those channels in `base.css`. Area inks were validated to keep ≥ 4.8:1 as text on paper and remain distinguishable from each other without reaching saturation.

The SVG reads the tokens with `src/lib/tokens.ts` (`token()`, `withAlpha()`); when the palette changes the cache is cleared (`clearTokenCache()`).

### The themes

Each theme has its ink in `src/content/taxonomy.ts` and enters the CSS as a local variable: `--theme` (and `--link` for connections). The honeycomb mixes it with `tint()` to keep the palette sober.

The SVG (honeycomb, silhouette, icons) does not repeat colours: it reads them from the tokens with `src/lib/tokens.ts` (`token()`, `withAlpha()`), so the CSS remains the single source of truth.

---

## State and next steps

Done in this v1:

- A honeycomb of 792 cells (≈10×) with overview, travel to the lobe, pan/zoom, filters, subthemes and node sheet.
- 32 nodes, 79 units and 72 open practices across 8 themes.
- Lesson with progress, verifiable criteria, synapses and nuances.
- Rationed feed with claim, question, drill and connection cards.
- Statistics, constellation, export/import and local persistence.

Ideas for later:

- **Creator mode**: turn an empty cell into a node of your own (with local review and a content template).
- **Optional end-to-end encrypted sync** (still without a backend of its own).
- **More layers** in the 24 depth nodes and a second lesson per theme.
- **Spaced review** of the practices, not of the data.
- **Connection heat map** to see which synapses are missing.

---

## Sources

The concrete references live in each node (`units[].source`). The background bibliography is the usual one: ancient and modern philosophy, social history, science and mathematics, cognitive psychology and art theory. Citations are abbreviated for the atlas format; if something interests you, go to the original source.
