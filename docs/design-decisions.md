# Design decisions

A record of the decisions behind the BrainHive redesign. It is not a catalogue of styles: it is the reason for each one, which alternative was discarded and how it was verified. The living system is in `src/styles/base.css` and `src/styles/palettes.css`; this is the minutes.

---

## 1. Brief

The starting point felt **generic, verbose and busy**:

- Three type families (Cormorant Garamond, Inter, JetBrains Mono), italics in headlines and mono small-caps labels at 7–13 px.
- 83 text rules below 14 px, 46 uppercase labels and 27 italics.
- Six coloured-paper palettes (bone, lilac, lavender, peach, cream) with carmine and gold accents. Too much background chroma for long sessions.
- Copy that explained what the structure could already say: “Plate I · Atlas”, “go deeper, not wider” (three times), “no server” (three times), “swipe spends · depth refills” on every card, help paragraphs in every section.
- The feed used cards with border, radius and shadow: the most recognisable SaaS product pattern.

The goal: **an editorial, quiet and legible interface**, explained by structure and icons, with a single typeface, no tiny text, no italics and a palette that survives hours of reading.

---

## 2. References and what was taken from each

Prior research into knowledge products and editorial systems:

- **Are.na** — a single typeface, hierarchy by brightness, thin rules, one accent button. [ping.design/inspo/arena](https://ping.design/inspo/arena/design.md) · [pageproofer.com/inspiration/warm-editorial/arena](https://pageproofer.com/inspiration/warm-editorial/arena/)
- **Heptabase** — light canvas, zero shadows, depth by tone and 1 px hairlines. [uiskillbook.com/design-md/heptabase](https://www.uiskillbook.com/design-md/heptabase)
- **Linear** — “structure should be felt, not seen”: soft borders, reduced icons, less saturated greys. [linear.app/now/behind-the-latest-design-refresh](https://linear.app/now/behind-the-latest-design-refresh)
- **Readwise Reader** — reading at 20 px base, measure of 62–72 characters, chrome below the content. [docs.readwise.io/reader](https://docs.readwise.io/reader/llms.txt)
- **NotebookLM** — three fixed panels and a single dominant control per screen. [jasonspielman.com/notebooklm](https://jasonspielman.com/notebooklm)
- **Lega “Regal”** — warm low-chroma paper, a rare accent, an explicit ban on neon and cyan. [lega.design/regal](https://www.lega.design/regal)
- **Narendra Nag** — `#FAF9F5` paper and a vermilion accent that is never the reading colour. [narendranag.com/colophon](https://narendranag.com/colophon/)

**Adopted:** hairlines instead of shadows, navigation that recedes, a single family, metadata with a 14 px floor, a reading measure of 62–68 characters, a scarce accent, a total absence of decorative small caps.

**Discarded:** Are.na's single 19 px scale (the app needs headline and UI hierarchy), Readwise's reader controls (out of scope), the brick accent from the research (it was tried and petrol was preferred, more neutral and less associated with “old paper”).

---

## 3. Decisions

### D1 · A single typeface: Schibsted Grotesk

Four candidates were compared, rendered with the same content (headline, paragraph, navigation, figures, buttons), in light and dark:

| Candidate | Verdict |
|---|---|
| **Schibsted Grotesk** | Chosen. A newspaper grotesque: slightly narrow, high x-height, good performance at 14 px UI and 19 px reading. The identity of a “printed page”, not of a startup. |
| Instrument Sans | Excellent UI, but it is becoming the new Inter of the design sector. |
| Geist | Correct and neutral; too close to the default look that was to be avoided. |
| Newsreader | Very good for reading, but UI and buttons in serif lose precision. |

- **One family, one file:** `public/fonts/schibsted-grotesk-var.woff2` (variable, 400–900, latin subset with accents, 46 KB). No CDN.
- Weights used: 400 reading, 500 interface, 600 headlines.
- Cormorant (headlines), Inter (UI) and JetBrains Mono (labels) were removed.

### D2 · A scale with no small text, no italics and no small caps

- **14 px** floor for any interface text. Reading at 17–19 px; headlines 24–54 px.
- No `font-style: italic` and no `text-transform: uppercase` anywhere in the app.
- The “eyebrow / tiny / mono” label system was removed: hierarchy is done with size, weight, space and rules.
- A single negative tracking scale (`-0.02em`) is kept for headlines; no expansive positive tracking.

### D3 · Palette: three atmospheres, one accent, desaturated inks

- **Paper** (default), **Slate** and **Night**. The previous six palettes are removed.
- Paper and Slate are low-chroma neutrals (not parchment, not peach, not lilac). Night is warm charcoal, not pure black.
- A single **petrol** accent (`#3d5c66`) for focus and action. In Night it inverts to sage (`#9dbbae`).
- The eight area inks stay deep and desaturated; colour appears in 8 px dots, 2 px rules and 5–20 % fills, never in saturated blocks.
- Saturated coloured paper was discarded because it competes with the ink: the eye adapts luminance to the background and text loses sharpness in long sessions.
- Contrast verified: primary ink ≥ 14:1, secondary ≥ 5.4:1, metadata ≥ 4.5:1, area inks ≥ 4.8:1 as text on paper. Night: metadata ≥ 4.7:1 on surfaces.
- `color-scheme` per palette and `meta[name=theme-color]` kept in sync so the browser bar follows Night.

### D4 · Structure replaces copy

- Navigation: **Atlas / Today / Progress**, with icons on mobile. No Roman numerals.
- Removed: brand tagline, repeated motto, “plates”, duplicated counters, help notes and technical footers.
- **Atlas:** title, three figures and the list of areas. The honeycomb legend is solved with two hexagons and two words.
- **Today:** the feed stops being a card inside a page. It is one page per idea, with a top rule, headline, support and footer. The chrome is gone (no border, radius, shadow or colour strip).
- **Progress:** an accounting ledger in two columns (label on the left, figure on the right) instead of six dashboard cards. The percentage lives next to the bar it describes, not floating in the header.
- **Node:** context bar, hero, and sections with direct titles (`Theory`, `Practice`, `Connections`, `Nuances`). No labels repeating the section's `aria-label`.
- Topbar counters carry a visible name: `7 streak`, `12 cards`. The streak is hidden when it is 0.

### D5 · The map has to be legible

- Area labels at **14 px** over the honeycomb, with a paper halo, visible on mobile too (they used to be hidden below 700 px).
- Node names on zoom, with a **14 px** floor on screen (previously 8 px).
- Cells with a node: a faint fill of their ink and a border in the same tone; empty cells: only an almost invisible rule. That distinguishes “mapped” from “territory” without noise.
- Honey (level 0–5) remains the only gamification.
- Legend with two hexagons drawn in SVG (the previous `clip-path` clipped the border).

### D6 · Accessibility and detail

- Focus trap and focus restoration in the search; background scroll locked while it is open.
- Visible focus of 2 px accent; the search input marks its container with an underline.
- `aria-label` on counters, icon buttons, filters and map; decorative icons with `aria-hidden`.
- Touch targets of 40–44 px on mobile (map, sheet close, chips, bottom navigation).
- Bottom navigation with an accent top rule, not just colour.
- A real hooks bug was fixed when navigating from a valid node to a non-existent one (render with fewer hooks than expected).

### D7 · Persistence and migration

- The palette is saved in `localStorage` with the rest of the state; if the saved value no longer exists (`marea`, `atlas`, etc.), it falls back to **Paper** without breaking the load.
- The palette is applied before the first paint from the inline script in `index.html`, with no flash.
- The SVG re-reads the tokens when the palette changes (`clearTokenCache()`); `color-scheme` and `theme-color` are updated in the same step.

---

## 4. Verification

- `npm run typecheck` and `npm run build` pass.
- Screens reviewed at 1440 × 900 and 390 × 844, in Paper, Slate and Night, with empty states and with data (progress, notes, connections, constellation).
- Verified: migration from an old palette, navigation to a non-existent node, keyboard search and a console with no errors.
- An independent visual audit of the screens; its findings (map labels, feed chrome, statistics grid, unnamed counters, contrast in Night) are applied in this version.

---

## 5. What is left out (on purpose)

- **Roving tabindex** in the honeycomb: today every cell with a node is a `tab stop`. It works, but a group with arrow keys would be better.
- **User-adjustable reading size** (Readwise has it; here it was fixed at 17–19 px so as not to open another settings panel).
- **A dedicated settings page**: Data and Appearance live in `Progress`, which is where they are used.
- **Per-node themes**: discarded; the area ink already identifies the context and a theme per node would break the calm of the system.

---

## 6. Where to change each thing

| I want to change… | File |
|---|---|
| Colours, papers, area inks | `src/styles/palettes.css` |
| Type scale, buttons, topbar, search, cover | `src/styles/base.css` |
| Honeycomb, rail, node sheet | `src/styles/map.css` + `src/features/map/` |
| Feed and end-of-day close | `src/styles/feed.css` + `src/features/feed/` |
| Progress, areas, constellation | `src/styles/you.css` + `src/features/you/` |
| Node, theory, practice, margin | `src/styles/node.css` + `src/features/node/` |
| Palette names and order | `src/content/palettes.ts` |
| Navigation and intro texts | `src/components/Shell.tsx` |
