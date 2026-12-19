# Hackpack — agent guide

HeySVGs imports the editable Hackpack SVG pack plus 150 UI style showcase sites and component labs. This file is the entry point for any AI agent working in this repo.

## What is here

- `svg/` — 447 SVG assets in 6 categories: illustrations (32), creatures (64), animated (174), badges (8), backgrounds (8), icons (161).
- `catalog.js` — generated catalog (includes SVG source) used by the gallery.
- `svg/manifest.json` — metadata only (no SVG source).
- `index.html`, `site.js`, `site.css` — the gallery site.
- `styles/` — 150 style showcase sites (`styles/<slug>.html`) plus shared `kit.css`, `site.css`, `kit.js`.
- `docs/` — agent guides: `AGENT-UI-GUIDE.md`, `UI-STYLES.md`, `styles/<slug>.md`.
- `scripts/` — build, verify, stage, and doc generators.
- `assets/fonts/` — bundled Bricolage Grotesque, DM Sans, JetBrains Mono.

## Build and verify

```bash
npm run build     # regenerate SVGs, catalog, manifest, zip, (run style/docs generators separately)
npm run verify    # validate files, ids, references, catalog totals, site links, zip
node scripts/build-style-sites.mjs   # regenerate styles/*.html
node scripts/build-docs.mjs          # regenerate docs/ and AGENTS.md
node scripts/stage-site.mjs          # stage dist/ for deploy
npm start         # local server on http://localhost:3000
```

## Adding or changing an asset

1. Edit the matching source list in `scripts/lib/` (`icons.mjs`, `icons-extra.mjs`, `illustrations.mjs`, `creatures.mjs`, `animated.mjs`, `badges.mjs`, `backgrounds.mjs`).
2. Run `npm run build`.
3. Run `npm run verify`.

## SVG conventions

- Every SVG has `<title>`, `<desc>`, unique prefixed ids, `data-layer` names, `data-asset`, `data-hackpack`.
- Illustrations/badges/backgrounds/creatures use CSS variables with fallbacks: `--hp-accent`, `--hp-accent-2`, `--hp-accent-3`, `--hp-ink`, `--hp-surface`, `--hp-sky`, `--hp-pink`, `--hp-yellow`, `--hp-mint`, `--hp-lilac`.
- Icons use `stroke="currentColor"`.
- Animated SVGs use SMIL (play in `<img>` and inline, no JS).
- No raster images, no external refs.

## UI styles

150 styles, each a standalone site and agent brief. See `docs/UI-STYLES.md` and `docs/AGENT-UI-GUIDE.md`. Per-style briefs: `docs/styles/<slug>.md`.

## Agent editing prompt

Keep SVGs pure vector; preserve viewBox, title, desc, ids, data-layer; reuse `--hp-*` variables; icons use currentColor; return a complete valid SVG plus a short change list.

## Deploy

Static site. Stage with `node scripts/stage-site.mjs`, then deploy `dist/` via the Sites tooling. Preview URL: https://hackpack-8hime4-preview.freebuff.site
