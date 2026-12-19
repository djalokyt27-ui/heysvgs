# Hackpack

**Editable SVG pack for hackathon interfaces: 447 files, 6 categories, 0 dependencies.**

Hackpack is a hand-built set of icons, illustrations, cute creatures, animated vectors, badges, and backgrounds for hackathon landing pages, pitch decks, dashboards, and demos. Every asset is a plain `.svg` file with named layers, live text where it matters, and colors that can be retinted without touching a single path.

The pack comes with a static gallery site. Preview every asset, inspect its editable layers, try a color theme, copy the SVG, and download individual files or the whole zip.

## What is inside

| Category | Count | Format | Notes |
| --- | ---: | --- | --- |
| Illustrations | 32 | `320 × 220` | Rocket, code window, team, ideas, demo, trophy, debugging, git graph, UI wireframe, mentor chat, coffee, night owl |
| Creatures | 64 | `240 × 240` | Cute characters: cats, frogs, owls, robots, ghosts, and more |
| Animated | 174 | `200 × 200` | SMIL motion loops that play in `<img>` and inline with no JavaScript |
| Badges | 8 | `160 × 160` | Hacker, Shipper, First commit, Demo day, Winner, Mentor, Team player, Night owl. Text stays editable |
| Icons | 161 | `24 × 24` | Interface, files and data, social and comms, hackathon, and more. 1.8px rounded strokes, `currentColor` |
| Backgrounds | 8 | `1200 × 800` | Grid paper, halftone, aurora mesh, circuit board, spotlight, confetti, blueprint, sunset waves |
| **Total** | **447** | | |

```
svg/
  icons/            161 icon files
  illustrations/    32 scene files
  creatures/        64 cute characters
  animated/         174 animated SVGs
  badges/           8 sticker badges
  backgrounds/     8 backdrops
  manifest.json     metadata for every asset (no SVG source, easy for tools)
  README.md         a short readme that travels with the pack
styles/             36 style showcase sites + shared kit
  docs/             agent guides
hackpack-svg-pack.zip   the whole svg/ folder + README.md + docs + styles
catalog.js              generated catalog used by the site (includes SVG source)
index.html              gallery site
site.css / site.js      site styles and behavior
server.js               zero-dependency static server
scripts/build.mjs       rebuilds SVGs, catalog, manifest, zip
scripts/build-style-sites.mjs  rebuilds styles/*.html
scripts/build-docs.mjs         rebuilds docs/ and AGENTS.md
scripts/verify.mjs      validates files, ids, references, catalog, zip
scripts/lib/*.mjs       editable source definitions for every asset
```

## Run the site locally

Needs Node.js 18 or later. There are no packages to install.

```bash
npm start
# → http://localhost:3000
```

Use another port with `PORT=4000 npm start`.

Build and verify:

```bash
npm run build     # regenerate SVG files, catalog.js, manifest, zip
npm run verify    # check ids, references, catalog totals, site links, and zip
```

The site is fully static. You can also serve the folder with any static file server. If you double-click `index.html`, most things work too, but use a local server for the most reliable clipboard behavior.

## Site features

- **Live gallery** of all 447 SVGs, rendered inline (no image requests for assets).
- **Search** across names, tags, descriptions, sizes, and categories. Press `/` to jump to search.
- **Filters** for all six categories, plus a second row of icon groups (Interface, Files & data, Social & comms, Hackathon, and more).
- **Inspect dialog** for every asset: description, tags, editable layer names, file path, dimensions, and source code.
- **Four color themes** — Violet (original), Ocean, Sunset, Grape. The preview, copied SVG, and downloaded SVG all use the selected theme.
- **Three preview stages** — Cream, Dark, Grid.
- **Copy SVG** from any card, or from the inspect dialog (with the active theme applied).
- **Download individual `.svg`** files, or the full `hackpack-svg-pack.zip`.
- **Copy an agent prompt** from the edit guide.
- **36 UI styles** with live component labs and agent briefs, linked from the gallery.
- Keyboard-friendly, reduced-motion friendly, and usable down to small phone widths.

## Editing the SVGs

### 1. In Figma, Illustrator, Inkscape, or Affinity

Open any file directly. Groups are named, shapes are separate, text is not outlined, and nothing is embedded as a bitmap. The outer frame of illustrations and backgrounds is a separate layer (`frame-outline`), so you can remove it when you need a bleeding background.

### 2. With CSS variables

Illustrations, badges, and backgrounds use CSS custom properties with fallbacks. Inline the SVG, then set variables on any ancestor:

```css
.feature-card {
  --hp-accent: #6C4DFF;
  --hp-accent-2: #FF7A45;
  --hp-accent-3: #D7FF3F;
  --hp-ink: #1A1724;
  --hp-surface: #FFFDF7;
  --hp-sky: #8FD3FF;
  --hp-pink: #FF9ECF;
  --hp-yellow: #FFD84D;
  --hp-mint: #9AF0C3;
  --hp-lilac: #CFC5FF;
}
```

Icons use `stroke="currentColor"`, so `color` is all they need:

```css
.icon { width: 24px; height: 24px; color: #6C4DFF; }
```

When a file is opened on its own, the fallback colors in `var(--hp-..., #fallback)` keep it looking correct.

### 3. With an AI agent

Every SVG carries:

- a `<title>` and a `<desc>` with a plain-language description;
- unique, prefixed ids (for example `launch-day-rocket`, `home-roof`);
- `data-layer` names on groups (`rocket`, `fins`, `smoke`, `frame-outline`, …);
- `data-asset` and `data-hackpack` on the root;
- no `<image>`, no embedded raster data, no external dependencies.

The site's **Copy an agent prompt** button copies a short brief that tells an agent to keep these properties intact. Paste the brief with any SVG source from the inspect dialog.

## How theming works in the site

Themes set the same `--hp-*` variables on the preview stage. For non-default themes, the copied and downloaded SVG gets one small `<style>` rule after the opening `<svg>` tag:

```html
<style>svg{--hp-accent: #1D6BFF; --hp-accent-2: #00B8A9; …}</style>
```

That keeps the file self-contained while preserving the chosen palette. The original palette returns with the default Violet theme, and the copied file is then byte-for-byte the file in `svg/`.

## Adding or changing an asset

1. Edit the matching source list in `scripts/lib/` (`icons.mjs`, `illustrations.mjs`, `badges.mjs`, `backgrounds.mjs`).
2. Run `npm run build`.
3. Run `npm run verify`.

`build.mjs` checks for duplicate raw ids, prefixes every id with the asset slug, writes the SVG files, regenerates `catalog.js` and `svg/manifest.json`, and rebuilds `hackpack-svg-pack.zip`.

## Pack zip

`hackpack-svg-pack.zip` contains the `svg/` folder (all 447 SVGs, `manifest.json`, and `svg/README.md`) plus this `README.md`, `AGENTS.md`, `docs/`, and `styles/`. The site header, hero, edit guide, and footer link to it.

## Credits

- Typefaces: **Bricolage Grotesque**, **DM Sans**, and **JetBrains Mono**, all under the SIL Open Font License. Font files are bundled in `assets/fonts/` so the site works offline.
- Artwork and site: made for Hackpack. Free to use in personal and commercial projects. No attribution required.


## API endpoint

The whole pack is available as one JSON endpoint for agents and tools:

```
https://hackpack-8hime4-preview.freebuff.site/api
```

It returns the catalog (name, version, totals, and every asset with SVG source, metadata, and file paths). CORS is enabled, so it can be fetched from any origin.

Local file: `api.json` (generated by `npm run build`).
