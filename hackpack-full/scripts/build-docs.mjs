#!/usr/bin/env node
// Build agent-facing markdown docs: AGENTS.md, docs/AGENT-UI-GUIDE.md,
// docs/UI-STYLES.md, and docs/styles/<slug>.md for each style.
// Usage: node scripts/build-docs.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { styles, FONTS, FONT_STACKS, FONT_SOURCES } from './lib/styles.mjs';
import { signatureFor, fontSlug, PACK_FONTS, FONT_STACKS as SIG_STACKS } from './lib/style-signatures.mjs';
import { STYLE_CATEGORIES, styleCategoryFor, styleCategoryName } from './lib/style-categories.mjs';
import { designFor } from './lib/style-designs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');
const STYLES_DOCS = path.join(DOCS, 'styles');

fs.mkdirSync(STYLES_DOCS, { recursive: true });

const esc = (value) => String(value);

function write(file, content) {
  fs.writeFileSync(path.join(ROOT, file), content.trim() + '\n', 'utf8');
}

function fontTable() {
  return FONT_SOURCES.map((f) =>
    `| ${f.name} | ${f.role} | ${f.weights} | ${f.license} | \`${f.local}\` | [specimen](${f.url}) |`
  ).join('\n');
}

function styleBrief(s) {
  const colorRows = Object.entries(s.colors)
    .map(([k, v]) => `| ${k} | \`${v}\` |`)
    .join('\n');
  const rules = s.rules.map((r) => `- ${r}`).join('\n');
  const avoid = s.avoid.map((a) => `- ${a}`).join('\n');
  const tokens = Object.entries(s.tokens).map(([k, v]) => `| \`${k}\` | \`${v}\` |`).join('\n');
  const catId = styleCategoryFor(s), catName = styleCategoryName(catId);
  const d = designFor(s, styles, styles.indexOf(s));
  const sig = signatureFor(s, styles);
  const stackOf = (name) => SIG_STACKS[name] || FONT_STACKS.display;

  return `# ${s.name} — UI style brief for AI agents

> Slug: \`${s.slug}\` · Category: **${catName}** (\`${catId}\`) · Layout design: **${d.label}** (\`data-design="${d.family}" data-variant="${d.variant}"\`) · Visual signature: **${sig.fonts.display} / ${sig.fonts.body} / ${sig.fonts.mono}**, **${sig.btn}** buttons, **${sig.pattern}** surface · Demo product: **${s.product}** · HeySVGs v3.5

## What this style is

${s.description}

Tagline: *${s.tagline}*

Category: **${catName}** — ${(STYLE_CATEGORIES.find((c) => c.id === catId) || {}).description || ''}

Layout design: **${d.label}** — ${d.description} Reuse the structure (navigation, hero composition, component arrangement) from \`styles/${s.slug}.html\` and the shared \`styles/designs.css\` rules for \`data-design="${d.family}"\` so the result is not just a recolour. The style's signature (${sig.fonts.display} display type, ${sig.btn} button treatment, ${sig.pattern} surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: ${s.voice}

## When to use it

Use this style for ${s.product.toLowerCase()}-style products: ${s.description.toLowerCase()} It fits ${s.name.toLowerCase()} brand directions that want ${s.tagline.toLowerCase()}.

## Typography

- Display: **${sig.fonts.display}** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **${sig.fonts.body}** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **${sig.fonts.mono}** (weights 500–600).

Shared font files (bundled, offline): \`assets/fonts/bricolage-grotesque.woff2\`, \`assets/fonts/dm-sans.woff2\`, \`assets/fonts/jetbrains-mono-500.woff2\`, \`assets/fonts/jetbrains-mono-600.woff2\`. Google Fonts links: ${FONT_SOURCES.map((f) => f.url).join(', ')}. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: \`${FONT_STACKS.display}\`
- Body: \`${FONT_STACKS.body}\`
- Mono: \`${FONT_STACKS.mono}\`

## Color palette

| Role | Value |
| --- | --- |
${colorRows}

## Shape, border, shadow

- Radius: \`${s.radius}\`
- Border: \`${s.border}\`
- Shadow: \`${s.shadow}\`

## Motion

${s.motion}

## Design rules (follow these)

${rules}

## Avoid

${avoid}

## CSS tokens

Apply these as CSS custom properties on \`body\` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
${tokens}

The kit uses \`--k-*\` tokens mapped from these values in \`styles/kit.css\`. Override the kit tokens (\`--k-bg\`, \`--k-surface\`, \`--k-ink\`, \`--k-accent\`, \`--k-accent-2\`, \`--k-radius\`) to retheme.

## Component patterns

The live component lab for this style lives at \`styles/${s.slug}.html\`. It ships 8 components, all styled only by \`kit.css\` tokens:

1. Buttons — primary, secondary, ghost, icon.
2. Input + call to action — labeled field joined with a primary button and helper text.
3. Toggle + checkboxes — a real switch with \`aria-checked\`, plus native checkboxes.
4. Tabs + panels — three tabs with arrow-key support, panels toggled with \`hidden\`.
5. Profile card — avatar, status pill, short copy, overlapping avatar stack.
6. Pricing card — big number, feature list with tick bullets, full-width primary button.
7. Alerts + toast — inline success and warning banners, plus a toast trigger.
8. Progress, skeleton + spinner — fill-on-load progress bar, shimmering placeholder lines, spinning loader.

Copy markup from the \`<template class="k-snippet">\` inside each component card, or use the Copy button.

## Key classes

- Layout: \`.st-wrap\`, \`.st-nav\`, \`.st-hero\`, \`.st-section\`, \`.st-cta\`, \`.st-footer\`
- Components: \`.k-btn\`, \`.k-btn-primary\`, \`.k-btn-secondary\`, \`.k-btn-ghost\`, \`.k-btn-icon\`, \`.k-input\`, \`.k-label\`, \`.k-toggle\`, \`.k-card\`, \`.k-pill\`, \`.k-alert\`, \`.k-progress\`, \`.k-skeleton\`, \`.k-spinner\`, \`.k-tabs\`, \`.k-tab\`, \`.k-panel\`, \`.k-toast\`, \`.k-marquee\`, \`.k-reveal\`
- Utilities: \`.st-row\`, \`.st-spread\`, \`.st-mini\`, \`.st-inline\`

## Replicate this style in your own project

1. Copy \`styles/kit.css\`, \`styles/site.css\`, and \`styles/kit.js\` into your project (or just \`kit.css\` + \`kit.js\`).
2. Set the kit tokens on \`:root\` or \`body\` to the values in the token table above.
3. Load this style's fonts (${sig.fonts.display}, ${sig.fonts.body}, ${sig.fonts.mono}) from \`assets/fonts/\` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect \`prefers-reduced-motion\`: the kit disables transitions when it is set.
6. Keep the page background as \`${s.pageBg}\` and card background as \`${s.cardBg}\`.

## Accessibility notes

- Focus rings use \`--k-accent\`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use \`role="status"\` and \`aria-live="polite"\`.
- Progress bars expose \`role="progressbar"\` with \`aria-valuenow/min/max\`.

## Reference

- Live site: \`styles/${s.slug}.html\`
- Shared kit: \`styles/kit.css\`, \`styles/kit.js\`
- Master guide: \`docs/AGENT-UI-GUIDE.md\`
- All styles compared: \`docs/UI-STYLES.md\`
`;
}

// Write per-style briefs.
for (const s of styles) {
  fs.writeFileSync(path.join(STYLES_DOCS, `${s.slug}.md`), styleBrief(s).trim() + '\n', 'utf8');
}

// docs/UI-STYLES.md
const styleTable = styles.map((s, i) => { const d = designFor(s, styles, i); const sig = signatureFor(s, styles); return `| ${String(i + 1).padStart(2, '0')} | [${s.name}](styles/${s.slug}.md) | \`${s.slug}\` | ${styleCategoryName(styleCategoryFor(s))} | ${d.label} (v${d.variant + 1}) | ${sig.fonts.display} · ${sig.btn} · ${sig.pattern} | ${s.tagline} |`; }).join('\n');
const categoryRows = STYLE_CATEGORIES.map((c) => `| ${c.name} | \`${c.id}\` | ${styles.filter((s) => styleCategoryFor(s) === c.id).length} | ${c.description} | ${styles.filter((s) => styleCategoryFor(s) === c.id).slice(0, 6).map((s) => s.name).join(', ')}${styles.filter((s) => styleCategoryFor(s) === c.id).length > 6 ? ', …' : ''} |`).join('\n');

const uiStyles = `# HeySVGs UI styles — comparison and index

HeySVGs ships ${styles.length} token-driven UI theme labs across ${STYLE_CATEGORIES.length} categories (OS & Device, SaaS, Editorial, Luxury, Playful, Dark & Neon, Minimal, Retro, Nature, Craft, Bold, Futurist). Each lab is a standalone website in \`styles/<slug>.html\` with a live component lab and preview, plus an agent brief in \`docs/styles/<slug>.md\`.

## Stitch Studio — 10 full-page designs

Alongside the token labs, studio/<slug>/index.html holds 10 complete landing pages designed in Google Stitch and converted to self-contained static sites (compiled Tailwind CSS, local fonts and images, no runtime CDN): 01 Broadsheet (broadsheet · Editorial & Print), 02 Obsidian Neon (obsidian-neon · Dark & Neon), 03 Noir Gold (noir-gold · Luxury & Fashion), 04 Gummy Bears (gummy-bears · Playful & Cute), 05 Liquid Glass (liquid-glass · Futurist & 3D), 06 Kiln & Clay (pottery-studio · Craft & Tactile), 07 Color Block (color-block · Bold & Graphic), 08 Atelier Blanc (quiet-white · Minimal & Calm), 09 Eight Bit Arcade (eight-bit · Retro & Nostalgia), 10 Forest Mist (forest-mist · Nature & Organic). Catalog: studio/studio.json and the top-level studio array in /api. Live pages: /studio/<slug>/index.html. On the main site they appear inside the UI styles section (#styles, featured block #studio) with the same category filters and live-preview popup.

## How the styles are built

- Shared tokens and components live in \`styles/kit.css\`.
- Shared showcase layout lives in \`styles/site.css\`, layout families (14 × 3 variants) in \`styles/designs.css\`, and per-style typography, button treatments and surface patterns in \`styles/signatures.css\`.
- Shared behavior (tabs, toggles, toasts, copy, reveals) lives in \`styles/kit.js\`.
- Each style page sets its tokens on \`body[data-style]\` plus \`data-design\`/\`data-variant\` (layout), \`data-type\` (typeface personality), \`data-btn\` (button treatment) and \`data-pattern\` (surface).
- All 19 font families are bundled in \`assets/fonts/\` (kit.css + pack-fonts.css) so everything works offline.

Additional self-hosted OFL families in assets/fonts/pack-fonts.css (mapped per style to --k-display, --k-body or --k-mono): Manrope, Space Grotesk, Libre Franklin, Playfair Display, Cormorant Garamond, Fraunces, DM Serif Display, Libre Baskerville, Anton, Archivo Black, Bebas Neue, Orbitron, Baloo 2, Fredoka, Press Start 2P, Space Mono.

## Font families used across all styles

| Font | Role | Weights | License | Local file |
| --- | --- | --- | --- | --- |
${fontTable()}

Font stacks:
- Display: \`${FONT_STACKS.display}\`
- Body: \`${FONT_STACKS.body}\`
- Mono: \`${FONT_STACKS.mono}\`

## Layout designs (not just colours)

Every style has a distinct **layout design** (\`data-design\` + \`data-variant\` on the body, 14 families × 3 structural variants), rendered with the shared \`styles/designs.css\`. Families: Classic Split, Mobile OS App (os-app), Desktop OS Window (os-window), SaaS Bento (saas), Editorial Columns (editorial), Lookbook (luxury), Playful Stickers (playful), Terminal / Neon Dark (dark), Minimal Wide (minimal), Retro Cabinet (retro), Organic Nature (nature), Paper & Craft (craft), Bold Poster (bold), Glass & Spatial (futurist).

On top of the layout, each style has its own **visual signature**: a typography pairing (19 bundled fonts via \`--k-display\`, \`--k-body\`, \`--k-mono\`), a **button treatment** (\`data-btn\`: solid, pill, soft, brutal, sticker, orb, lux, editorial, underline, hairline, neon, bevel, glitch, glass, organic, stamp, block) and a **page-surface pattern** (\`data-pattern\`: grid, dots, paper, grain, scan, stripes, rules, mesh, aurora, glow, organic, confetti), rendered by \`styles/signatures.css\` and \`assets/fonts/pack-fonts.css\`.

## Categories

| Category | ID | Styles | What it covers | Examples |
| --- | --- | ---: | --- | --- |
${categoryRows}

## The ${styles.length} styles

| # | Style | Slug | Category | Layout design | Signature (type · buttons · surface) | Tagline |
| --- | --- | --- | --- | --- | --- | --- |
${styleTable}

## Quick picker

- iPhone / iOS feel: **iOS Glass**, **iOS Midnight**, **iPhone Pro**, **iPhone Mini**.
- Android / Material: **Android Material**, **Material Dark**, **Pixel Bubbles**, **One UI Soft**.
- Desktop OS: **macOS Finder**, **macOS Dark**, **Windows Fluent**, **Console UI**.
- Loud and punchy: **Neo-brutalist**, **Color Block**, **Poster Bold**, **High Voltage**.
- Soft and cute: **Kawaii pastel**, **Gummy Bears**, **Plush Pastel**, **Bubblegum Pop**.
- Dark and dense: **Obsidian Neon**, **Terminal**, **Quantum Dark**, **Crypto Dashboard**.
- Quiet and editorial: **Editorial**, **Broadsheet**, **Fashion Mag**, **Quiet White**.
- Nature and calm: **Forest Mist**, **Ocean Breeze**, **Zen Garden**, **Calm Sage**.
- Futurist: **Liquid Glass**, **Chrome Y3K**, **Holo Chrome**, **Spatial UI**.

## Component lab

Every style page ships the same 8 components, restyled by tokens:

1. Buttons
2. Input + call to action
3. Toggle + checkboxes
4. Tabs + panels
5. Profile card
6. Pricing card
7. Alerts + toast
8. Progress, skeleton + spinner

## Files

- Style sites: \`styles/<slug>.html\` (${styles.length} files)
- Shared kit: \`styles/kit.css\`, \`styles/kit.js\`, \`styles/site.css\`
- Per-style briefs: \`docs/styles/<slug>.md\`
- Master agent guide: \`docs/AGENT-UI-GUIDE.md\`
`;
write('docs/UI-STYLES.md', uiStyles);

// docs/AGENT-UI-GUIDE.md
const agentGuide = `# Agent UI guide — build interfaces in HeySVGs UI styles

This guide tells an AI agent how to reproduce or extend any of the ${styles.length} HeySVGs UI theme labs (${STYLE_CATEGORIES.length} categories, 14 layout families x 3 variants, 19 bundled fonts, 17 button treatments, 12 surface patterns) — plus the 10 Stitch Studio full-page designs in studio/ — in a new project. It is the master reference; per-style details are in \`docs/styles/<slug>.md\` and the full index is in \`docs/UI-STYLES.md\`.

## Stack

- HTML + CSS + a tiny vanilla JS file. No build step, no framework, no dependencies.
- Fonts: 19 bundled OFL families in \`assets/fonts/\` — Bricolage Grotesque, DM Sans and JetBrains Mono (kit defaults) plus the pack declared in \`assets/fonts/pack-fonts.css\`. Each style sets \`--k-display\`, \`--k-body\` and \`--k-mono\`.
- Icons: Hackpack's 24×24 stroke icons (\`stroke="currentColor"\`), recolor with CSS \`color\`.
- Illustrations/creatures/badges/backgrounds: Hackpack SVGs, retint with \`--hp-*\` CSS variables.

## Fonts (names to use exactly)

| Name | Use |
| --- | --- |
| Bricolage Grotesque | Display headlines, big numbers, card titles. Weights 700–800, tight tracking. |
| DM Sans | Body copy, buttons, forms. Weights 400–700. |
| JetBrains Mono | Labels, tags, code, terminal styles. Weights 500 and 600. |

Google Fonts URLs:
${FONT_SOURCES.map((f) => `- ${f.name}: ${f.url}`).join('\n')}

Local files:
${FONT_SOURCES.map((f) => `- ${f.name}: \`${f.local}\``).join('\n')}

## Token contract

Every style exposes the same six kit tokens. Set them on \`:root\` or \`body\` and the whole kit follows.

\`\`\`css
:root {
  --k-bg: #F5F1E2;
  --k-surface: #FFFFFF;
  --k-ink: #111111;
  --k-accent: #C8FF2E;
  --k-accent-2: #FF6B3D;
  --k-radius: 6px;
}
\`\`\`

Extended Hackpack color variables (used by SVGs): \`--hp-accent\`, \`--hp-accent-2\`, \`--hp-accent-3\`, \`--hp-ink\`, \`--hp-surface\`, \`--hp-sky\`, \`--hp-pink\`, \`--hp-yellow\`, \`--hp-mint\`, \`--hp-lilac\`. Map \`--hp-*\` to the same values as \`--k-*\` for consistency.

## Component classes (from kit.css)

- Buttons: \`.k-btn\`, \`.k-btn-primary\`, \`.k-btn-secondary\`, \`.k-btn-ghost\`, \`.k-btn-icon\`
- Forms: \`.k-label\`, \`.k-input\`, \`.k-hint\`, \`.k-check\`, \`.k-toggle\`
- Cards: \`.k-card\`, \`.k-card-head\`, \`.k-card-title\`, \`.k-card-sub\`, \`.k-card-text\`, \`.k-card-money\`
- Pills/badges: \`.k-pill\`, \`.k-pill-accent\`, \`.k-pill-soft\`
- Feedback: \`.k-alert\`, \`.k-alert-ok\`, \`.k-alert-warn\`, \`.k-toast\`
- Progress/loading: \`.k-progress\`, \`.k-skeleton\`, \`.k-spinner\`
- Tabs: \`.k-tabset\`, \\.k-tabs\`, \`.k-tab\`, \`.k-panel\`
- Avatars: \`.k-avatar\`, \\.k-avatars\`
- Lists: \\.k-list\`
- Marquee: \\.k-marquee\`, \\.k-marquee-track\`, \\.k-marquee-half\`
- Motion helpers: \\.k-reveal\`

## JavaScript behavior (kit.js)

kit.js wires up, with no configuration:

- Tabs: \`[data-tab-group]\` with \`.k-tab[data-tab]\` and \`.k-panel[data-panel]\`. Arrow keys move between tabs.
- Toggles: \`.k-toggle\` with \`role="switch"\` and \`aria-checked\`. Optional \`data-toggle-label\` + \`data-on\`/\`data-off\` to update a status text.
- Toasts: any element with \`data-toast="message"\` shows a toast.
- Copy: \`[data-copy-snippet]\` copies the HTML inside the sibling \`<template class="k-snippet">\`.
- Reveals: \`.k-reveal\` fades/slides in on scroll via IntersectionObserver.

## Motion and accessibility

- Respect \`prefers-reduced-motion: reduce\` — disable transitions and animations.
- Focus rings use \`--k-accent\`; keep them visible.
- Toasts use \`role="status"\` + \`aria-live="polite"\`.
- Progress bars expose \`role="progressbar"\` with \`aria-valuenow/min/max\`.
- Tabs are keyboard operable.

## Replicate a style in 5 steps

1. Pick a style from \`docs/UI-STYLES.md\` and read its brief in \`docs/styles/<slug>.md\`.
2. Copy \`styles/kit.css\` + \`styles/kit.js\` (and \`styles/site.css\` if you want the showcase layout).
3. Set the six \`--k-*\` tokens to the style's defaults.
4. Load Bricolage Grotesque, DM Sans, JetBrains Mono.
5. Use the component classes; they read only from tokens.

## SVG usage

- Icons: inline the SVG, set CSS \`color\` (they use \`stroke="currentColor"\`).
- Illustrations/creatures/badges/backgrounds: inline the SVG, set \`--hp-*\` variables on a parent.
- Animated SVGs use SMIL and play in \`<img>\` and inline with no JS. Pause with \`svg.pauseAnimations()\` for reduced motion.

## Reference

- Style index: \`docs/UI-STYLES.md\`
- Per-style briefs: \`docs/styles/<slug>.md\`
- Live demos: \`styles/<slug>.html\`
- Shared kit: \`styles/kit.css\`, \`styles/kit.js\`, \`styles/site.css\`
`;
write('docs/AGENT-UI-GUIDE.md', agentGuide);

// Root AGENTS.md
const agentsMd = `# Hackpack — agent guide

HeySVGs imports the editable Hackpack SVG pack plus ${styles.length} UI style showcase sites and component labs. This file is the entry point for any AI agent working in this repo.

## What is here

- \`svg/\` — 447 SVG assets in 6 categories: illustrations (32), creatures (64), animated (174), badges (8), backgrounds (8), icons (161).
- \`catalog.js\` — generated catalog (includes SVG source) used by the gallery.
- \`svg/manifest.json\` — metadata only (no SVG source).
- \`index.html\`, \`site.js\`, \`site.css\` — the gallery site.
- \`styles/\` — ${styles.length} style showcase sites (\`styles/<slug>.html\`) plus shared \`kit.css\`, \`site.css\`, \`kit.js\`.
- \`docs/\` — agent guides: \`AGENT-UI-GUIDE.md\`, \`UI-STYLES.md\`, \`styles/<slug>.md\`.
- \`scripts/\` — build, verify, stage, and doc generators.
- \`assets/fonts/\` — bundled Bricolage Grotesque, DM Sans, JetBrains Mono.

## Build and verify

\`\`\`bash
npm run build     # regenerate SVGs, catalog, manifest, zip, (run style/docs generators separately)
npm run verify    # validate files, ids, references, catalog totals, site links, zip
node scripts/build-style-sites.mjs   # regenerate styles/*.html
node scripts/build-docs.mjs          # regenerate docs/ and AGENTS.md
node scripts/stage-site.mjs          # stage dist/ for deploy
npm start         # local server on http://localhost:3000
\`\`\`

## Adding or changing an asset

1. Edit the matching source list in \`scripts/lib/\` (\`icons.mjs\`, \`icons-extra.mjs\`, \`illustrations.mjs\`, \`creatures.mjs\`, \`animated.mjs\`, \`badges.mjs\`, \`backgrounds.mjs\`).
2. Run \`npm run build\`.
3. Run \`npm run verify\`.

## SVG conventions

- Every SVG has \`<title>\`, \`<desc>\`, unique prefixed ids, \`data-layer\` names, \`data-asset\`, \`data-hackpack\`.
- Illustrations/badges/backgrounds/creatures use CSS variables with fallbacks: \`--hp-accent\`, \`--hp-accent-2\`, \`--hp-accent-3\`, \`--hp-ink\`, \`--hp-surface\`, \`--hp-sky\`, \`--hp-pink\`, \`--hp-yellow\`, \`--hp-mint\`, \`--hp-lilac\`.
- Icons use \`stroke="currentColor"\`.
- Animated SVGs use SMIL (play in \`<img>\` and inline, no JS).
- No raster images, no external refs.

## UI styles

${styles.length} styles, each a standalone site and agent brief. See \`docs/UI-STYLES.md\` and \`docs/AGENT-UI-GUIDE.md\`. Per-style briefs: \`docs/styles/<slug>.md\`.

## Agent editing prompt

Keep SVGs pure vector; preserve viewBox, title, desc, ids, data-layer; reuse \`--hp-*\` variables; icons use currentColor; return a complete valid SVG plus a short change list.

## Deploy

Static site. Stage with \`node scripts/stage-site.mjs\`, then deploy \`dist/\` via the Sites tooling. Preview URL: https://hackpack-8hime4-preview.freebuff.site
`;
write('AGENTS.md', agentsMd);

console.log('Built AGENTS.md and docs/ (AGENT-UI-GUIDE.md, UI-STYLES.md, styles/*.md)');
console.log(`  ${styles.length} style briefs in docs/styles/`);
