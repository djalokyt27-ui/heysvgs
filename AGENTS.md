# AGENTS.md — working with HeySVGs as an AI agent

Operating manual for AI agents that **use** or **extend** the HeySVGs library (v3.6 — Hackathon Kit). Condensed version: [`llms.txt`](llms.txt). API + MCP reference: [`docs/MCP.md`](docs/MCP.md). **Installing the MCP server? Copy the master prompt in [`docs/INSTALL-MCP.md`](docs/INSTALL-MCP.md).**

## TL;DR

- **Resource groups:** **SVGs** (3,221 in 16 categories, two collections: 753 HeySVGs + 447 Hackpack), **UI Styles** (180 = 150 token-driven theme labs with 42 layout structures, 19 bundled fonts, 17 button treatments and 12 surface patterns + 30 Stitch Studio full-page designs), **Blocks** (18 theme-aware copy-paste hackathon page blocks + starter landing, HTML + shared `blocks/blocks.css`), **Web Font Library** (3,643 unique free font families from Google Fonts 1,961, Fontsource 2,379, Font Library 1,381, Fontshare 100 — 5,825 source entries merged; metadata only in `fonts/index.json`, real webfont previews streamed from each source's official CSS endpoint via `fonts.html`; no cap; not counted in `totalResources`), **3D Models** (22 ComfyUI-generated textured GLBs), **More** (19 bundled OFL fonts, 16 guides incl. Hackathon Kit playbook + 7 templates, browser Toolkit: Theme Studio, palette/contrast checker, favicon, OG card, device mockup; CLI, MCP installer, zip — the zip bundles SVGs/themes/studio/blocks/fonts catalog/docs/fonts/runtime/tools but not the 22 GLBs or web-font binaries, which download individually from `/models3d/<id>.glb` and each font's source page).
- **Unified API:** `GET /api` (or `/api.json`) · per-type indexes `svg/index.json`, `ui-themes.json`, `models-3d.json`, `blocks/index.json` · `openapi.json`.
- **MCP server:** local stdio `node runtime/mcp-server.mjs` · remote `POST /mcp` (Cloudflare Worker, Vercel function, `tools/serve.mjs`). 12 tools (incl. `get_block`, `search_fonts`, `get_font`), 229 resources (+ `heysvgs://font/{id}` template), 3 prompts. **Live:** main site `https://ui.djalokyt27.workers.dev/` · Font Library `https://ui.djalokyt27.workers.dev/fonts.html` · API `/api` · MCP `https://ui.djalokyt27.workers.dev/mcp`.
- **Master MCP install prompt:** [`docs/INSTALL-MCP.md`](docs/INSTALL-MCP.md) — a copy-paste prompt for any AI agent; automated path: `node tools/install-mcp.mjs --check` and `node tools/install-mcp.mjs --client cursor --dir .`.
- **Never edit generated files by hand** — `svg/`, `styles/`, `themes/`, `docs/styles/`, `blocks/index.json`, `catalog.js`, `api.json` come from `tools/gen/*`, `hackpack-full/`, `blocks/blocks.mjs` and `tools/build.mjs`; `models3d/*.glb` come from ComfyUI (`tools/comfy/`); `studio/<slug>/` pages are converted from Google Stitch exports by `tools/studio/convert-stitch.mjs` (catalog in `studio/studio.json`, which is hand-maintained). Hand-maintained v3.6 sources: `blocks/blocks.mjs`, `blocks/blocks.css`, `docs/hackathon/*.md`, `index.html`, `site.css`, `site.js`. Run `node tools/build.mjs` after edits.
- Verify with `node tools/build.mjs`, `npm test`, `node runtime/mcp-server.mjs --selftest`, `node tools/install-mcp.mjs --check`, and the main site `index.html` (the Hackpack-designed gallery hosting all resources) in a browser.

## 1. Finding the right resource

The catalog contract (`api.json` / `/api`; `svg/index.json` holds the SVG subset without source):

```js
{
  name, version, counts: { svgs: 1200, uiThemes: 150, models3d: 22, fonts: 19, guides: 16, blocks: 18, categories: 16, totalResources: 1407, webFonts: 3643, webFontSources: 5825 },
  resourceTypes: [{ id: 'svgs'|'ui-themes'|'models-3d'|'more', name, count, description, subcategories, endpoints, browse }],
  endpoints: { api, apiJson, svgManifest, uiThemes, models3d, openapi, mcp, mcpStdio, gallery, workbench, packZip, viewer3d, studio, studioIndex, studioPages, ... },
  studio: [{ slug, name, product, category, designFamily, tagline, fonts, palette: [hex], url: 'studio/<slug>/index.html', thumb: 'studio/<slug>/thumb.jpg', source: 'Google Stitch', bytes }],   // Stitch Studio full-page designs
  blocks: [{ id, name, category, desc, tags, html, preview: '/blocks/blocks.css' }],   // 18 hackathon page blocks (HTML)
  hackathon: [{ id, title, desc, file, kind, bytes, content }],   // Hackathon Kit playbook + 7 templates (markdown)
  webFonts: { count: 3643, sourceEntries: 5825, multiSource: 2007, generated, sources: [{ id, name, url, families, preview }], categories, licenseGroups, endpoint: '/fonts/index.json', page: '/fonts.html' },   // summary; full records in /fonts/index.json
  tokens: { primary: { cssVar: '--svg-primary', description }, … },     // HeySVGs SVGs
  hpTokens: { accent: { cssVar: '--hp-accent', … }, …, color },          // Hackpack SVGs
  themeTokens: { '--k-bg': '…', … },                                      // UI theme kit
  palettes: { indigo: { primary, secondary, accent, surface, ink, deep, blush, white }, … },
  collections: [{ id: 'heysvgs'|'hackpack', name, count }],
  categories: [{ slug, name, short, collection, description, count }],
  items: [ { id, category, collection, file, name, desc, tags, tokens, hpTokens, usesColor, layers, motion, w, h, viewBox, svg? } ],
  uiThemes: [ { number, slug, name, category, categoryLabel, tagline, description, product, colors, tokens, fonts, radius, url, css, briefFile, brief? } ],
  styleCategories: [ { id: "os-device"|"saas"|"editorial"|"luxury"|"playful"|"dark-tech"|"minimal"|"retro"|"nature"|"craft"|"bold"|"futurist", name, description, count } ],
  models3d: [ { id, slug, name, category, categoryLabel, desc, tags, triangles, vertices, bounds, textured, materials, file, url, bytes, source, prompt, sheet, workflow } ],
  modelCategories: [ { id: 'productivity'|'commerce'|'communication'|'lifestyle'|'devices'|'finance'|'symbols', name, count } ],
  fonts: [ { id, name, role, weight, file, files, url, urls, stack, group, license } ],   // 19 fonts (3 core + 16 pack)
  guides: [ { id, title, file, url, kind, bytes } ],   // 16 guides (8 core + 8 hackathon)
  downloads: [ { id, name, file, url, bytes } ],
  mcp: { http: '/mcp', stdio, tools, resources, prompts }
}
```

**Search before inventing.** Prefer existing assets.

| Need | Group | Look for |
| --- | --- | --- |
| Mascot / character | SVGs · `characters` | `char-astro-*`, `char-bamboo-*`, `char-robot-*`, `char-ghost-*`, `char-cat-*`, plus new `char-owl-astro`, `char-fox-ember`, `char-whale-sky`, `char-dino-leaf`, `char-panda-pixel`, `char-koala-cloud`, `char-otter-orbit`, `char-tiger-tech`… |
| CTA button | SVGs · `buttons` | `btn-gradient-*`, `btn-glow-*`, `btn-3d-*`, `btn-arrow-*`, `btn-border-*`, `btn-brutal-*`, `btn-soft-*`, `btn-magic-*`, `btn-play-demo`, `btn-like-heart`… |
| Loading / progress | SVGs · `loaders` | `loader-*` (51: spinners, arcs, bars, skeletons, DNA helix, ping rings, progress bars…) |
| Cards, forms, toggles, tabs, tables, charts, nav, modals | SVGs · `ui` | `ui-*` (114, incl. `ui-quote-card`, `ui-poll-results`, `ui-file-uploader`, `ui-order-timeline`, `ui-goal-progress`, `ui-avatar-stack`, `ui-search-bar`, `ui-command-menu`, `ui-chat-message`, `ui-calendar-widget`) |
| Phone / desktop / device mockups | SVGs · `devices` | `device-iphone-light`, `device-iphone-dark`, `device-iphone-pro`, `device-android`, `device-tablet`, `device-laptop`, `device-desktop`, `device-browser`, `device-smartwatch`, `device-tv`, `device-foldable`, `device-handheld` |
| Small glyphs (HeySVGs) | SVGs · `icons` | `icon-*` (234, `--svg-ink`) |
| Empty/error/onboarding scenes | SVGs · `illustrations` | `ill-404`, `ill-empty-box`, `ill-success-rocket`, `ill-error-500`, `ill-payment-success`, `ill-secure-login`, `ill-team-collab`, `ill-newsletter`… |
| Dividers, patterns, waves, blobs, hero backgrounds, cursors | SVGs · `decor` | `decor-*` (61) |
| Ribbons, seals, stickers, shields | SVGs · `badges` | `badge-*` (51) |
| Logo marks | SVGs · `logos` | `logo-*` (26, incl. `logo-flux`, `logo-infinity`, `logo-nova`, `logo-cube`, `logo-flame`, `logo-vector`, `logo-aurora`, `logo-gridly`, `logo-orbitx`, `logo-chatter`) |
| Editable scenes / creatures / SMIL loops / stroke icons / event badges / backdrops | SVGs · `hp-*` | `hp-ill-*`, `hp-creature-*`, `hp-anim-*`, `hp-icon-*`, `hp-badge-*`, `hp-bg-*` |
| A complete page style | UI Themes | 150 slugs in 12 categories: OS & Device (`ios-glass`, `ios-classic`, `ios-midnight`, `iphone-pro`, `iphone-mini`, `iphone-se`, `android-material`, `material-dark`, `pixel-bubbles`, `one-ui-soft`, `macos-finder`, `macos-dark`, `windows-fluent`, `watch-os`, `console-ui`, `carplay-dash`), SaaS (`linear-clean`, `stripe-flow`, `dashboard-pro`, `analytics-grid`…), Editorial (`broadsheet`, `fashion-mag`, `tech-review`…), Luxury (`noir-gold`, `champagne`, `velvet-burgundy`…), Playful (`gummy-bears`, `bubblegum-pop`, `toybox`…), Dark & Neon (`obsidian-neon`, `synth-night`, `matrix-code`…), Minimal (`quiet-white`, `warm-linen`, `hairline`…), Retro (`vhs-night`, `diner-50s`, `eight-bit`…), Nature (`forest-mist`, `ocean-breeze`…), Craft (`pottery-studio`, `letterpress`…), Bold (`color-block`, `poster-bold`…), Futurist (`liquid-glass`, `chrome-y3k`, `spatial-ui`…) plus the original `neobrutalist`, `glass`, `terminal`, `kawaii`, `bento`, `claymorphism`, `vaporwave`, `risograph`, `newspaper`, `zen`, `holo`, `steampunk`, `pixel`, `bauhaus`, `deco` |
| A 3D object | 3D Models | ComfyUI-generated: `model-folder`, `model-rocket`, `model-cart`, `model-envelope`, `model-shield`, `model-lightbulb`, `model-bell`, `model-trophy`, `model-chat`, `model-gift`, `model-coffee`, `model-cloud`, `model-smartphone`, `model-laptop`, `model-headphones`, `model-gamepad`, `model-camera`, `model-smartwatch`, `model-creditcard`, `model-padlock`, `model-globe`, `model-crown` |

**Discovery commands / calls:**

```bash
node tools/cli.mjs search "rocket"                      # SVGs
node tools/cli.mjs search rocket --type all --limit 8   # SVGs + themes + models
node tools/cli.mjs themes  ·  node tools/cli.mjs theme bento
node tools/cli.mjs models  ·  node tools/cli.mjs model model-folder --out folder.glb
node tools/install-mcp.mjs --check                      # verify hosted MCP + local stdio server
```

MCP (preferred for agents): `search_assets({ query, type?, category?, collection?, tags?, limit? })` → `get_svg({ id })` / `get_ui_theme({ slug })` / `get_3d_model({ id, includeData? })` → `customize_svg({ id, tokens?, palette?, speed? })`.

## 2. Using resources

### SVGs

- **HeySVGs** (collection `heysvgs`, ids `char-`, `btn-`, `loader-`, `ui-`, `icon-`, `ill-`, `decor-`, `badge-`, `logo-`): CSS-animated. Tokens: `--svg-primary`, `--svg-secondary`, `--svg-accent`, `--svg-ink`, `--svg-surface` (only those listed in `item.tokens`) + `--svg-speed` when `motion: 'css'`.
- **Hackpack** (collection `hackpack`, ids `hp-*`): editable, named `data-layer` groups, SMIL motion. Tokens: `--hp-accent`, `--hp-accent-2`, `--hp-accent-3`, `--hp-ink`, `--hp-surface`, `--hp-sky`, `--hp-pink`, `--hp-yellow`, `--hp-mint`, `--hp-lilac` (only those in `item.hpTokens`) + CSS `color` for `usesColor` icons (`stroke="currentColor"`). SMIL plays inside `<img>`; pause with `svg.pauseAnimations()`.

```html
<img src="svg/hp-anim-rocket-launch.svg" width="160" alt="" />   <!-- default colours, CSS + SMIL motion -->

<svg style="width:220px; --svg-primary:#0EA5E9; --svg-accent:#F472B6; --svg-speed:0.8" viewBox="0 0 240 240" …>…</svg>
<svg style="width:260px; --hp-accent:#1D6BFF; --hp-accent-2:#00B8A9; --hp-ink:#0B2545" viewBox="0 0 320 220" …>…</svg>
<svg style="width:32px; color:#E11D48" viewBox="0 0 24 24" …>…</svg>
```

CLI: `node tools/cli.mjs get <id> [--tokens primary=#..,accent=#..] [--palette <name>] [--speed 0.8] [--out file.svg]`.
Runtime: `customizeSvg(svg, tokens)` in `runtime/customize.mjs` (auto-detects `--svg-*`, `--hp-*`, `currentColor`; accepts `primary`/`accent`/`accent-2`/`color`/`speed`; adds `style="…"` on the root `<svg>`).
MCP: `customize_svg({ id, tokens?, palette?, speed?, includeSource? })`.

Rules: keep `viewBox`, `<title>`, `<desc>`, ids and `data-layer` names when editing. CSS variables don't cross `<img>`. Inlining different assets is collision-free (ids are prefixed with the full asset id); avoid inlining the same asset twice if it has `url(#…)` defs. Dark-native assets (`btn-neon-*`, `decor-mesh-*`, `decor-hero-*`, `decor-stars-field`, `badge-shield-*`, dark `hp-bg-*`, `decor-hero-constellation`, `logo-aurora`) are for dark surfaces; icons inherit ink — override `--svg-ink` or `color` on dark UI.

### UI Themes

> **Not just recolours:** every one of the 150 theme pages has its own layout design — 14 design families (Mobile OS App, Desktop OS Window, SaaS Bento, Editorial Columns, Lookbook, Playful Stickers, Terminal / Neon Dark, Minimal Wide, Retro Cabinet, Organic Nature, Paper & Craft, Bold Poster, Glass & Spatial, Classic Split) and 3 structural variants per family (42 structures). Each style also has a **visual signature** from `style-signatures.mjs`: a typography pairing (`--k-display`, `--k-body`, `--k-mono` from 19 bundled fonts), a button treatment (`data-btn`, 17 options) and a surface pattern (`data-pattern`, 12 options), styled by `styles/signatures.css` + `assets/fonts/pack-fonts.css`. Emitted on `<body data-design data-variant data-type data-btn data-pattern>`, recorded in the catalog (`design`, `designVariant`, `designLabel`, `designDescription`, `fonts`, `btn`, `pattern`, `typeSlug`) and mirrored by the mini previews on the main site. When building a page from a style, follow its layout family, type pairing, buttons and surface — not only its tokens.

1. `get_ui_theme({ slug })` or `node tools/cli.mjs theme <slug>` → tokens + brief (the brief now includes the layout design + structure notes).
2. Load `styles/kit.css` + `styles/kit.js`; set the six `--k-*` tokens on `<body data-style="<slug>">` or link `themes/<slug>.css`.
3. Use `.k-*` classes: `.k-btn` (`-primary`, `-secondary`, `-ghost`, `-icon`), `.k-label`, `.k-input`, `.k-hint`, `.k-check`, `.k-toggle`, `.k-card` (`-head`, `-title`, `-sub`, `-text`, `-money`), `.k-pill` (`-accent`, `-soft`), `.k-alert` (`-ok`, `-warn`), `.k-toast`, `.k-progress`, `.k-skeleton`, `.k-spinner`, `.k-tabset`, `.k-tabs`, `.k-tab`, `.k-panel`, `.k-avatar` (`-avatars`), `.k-list`, `.k-marquee`, `.k-reveal`.
4. `kit.js` behaviours: tabs `[data-tab-group]`, `.k-toggle` switches, `data-toast` buttons, `data-copy-snippet` with `<template class="k-snippet">`, `.k-reveal` scroll animations.
5. Fonts: Bricolage Grotesque (display), DM Sans (body), JetBrains Mono (labels/code) — `assets/fonts/`.
6. Follow the brief's rules/avoid list; respect `prefers-reduced-motion`, visible focus rings, `role="progressbar"` on progress, `aria-live` toasts.
7. Pair with SVGs: Hackpack icons via `color`; Hackpack scenes/creatures via `--hp-*` mapped to the same palette; HeySVGs via `--svg-*`.

### 3D Models

- Files `models3d/model-<slug>.glb` (glTF 2.0 binary, Y-up, ~1 unit across, POSITION + TEXCOORD_0 + indices, embedded PNG base-colour texture (768–1024px) in the BIN chunk, `doubleSided` material; no external dependencies; no NORMAL attribute — the bundled viewer computes smooth normals, and three.js/model-viewer do the same).
- Generated locally in **ComfyUI**: `tools/comfy/sheets.mjs` (Qwen-Image 2.1 2×2 turnaround sheet: front TL, right TR, back BL, left BR) → `tools/comfy/build3d.mjs` (Pixal3D multi-view + BiRefNet + TRELLIS.2 structure/shape/texture → DecimateMesh 45k → MeshSmoothNormals → UnwrapMesh PEC → BakeTextureFromVoxel 1024 → SaveGLB). A full-quality run (12 steps, 1024px texture, 45k faces) takes ~3–8 minutes on an RTX 4060 Laptop; `COMFY_STEPS=8 COMFY_TEX=768 COMFY_DECIMATE=30000` gives a faster ~2–3 minute pass. Metadata + prompts live in `tools/comfy/objects.json`; provenance sheets in `tools/comfy/sheets/<slug>.png` and `tools/comfy/workflow-<slug>.json`.
- Use with three.js `GLTFLoader`, `<model-viewer>`, Babylon.js, Blender, or the bundled `preview/viewer3d.js` (`HeyViewer3D.create(canvas, urlOrBase64, { autoRotate, drag, observe, speed, yaw, pitch })` → `ctrl.{ok, ready, dispose}`; sources ending in `.glb` are fetched, anything else is treated as base64).
- CLI: `node tools/cli.mjs model model-folder --out folder.glb` · MCP: `get_3d_model({ id, includeData: true })` → `base64` + `dataUri` (`data:model/gltf-binary;base64,…`) · HTTP: `/models3d/<id>.glb` · index: `/models-3d.json`.

### Runtime & tools

- `runtime/customize.mjs` — `customizeSvg`, `tokensToStyle`, `normalizeTokens`, `detectSystem`, `svgToDataUri`.
- `runtime/mcp-core.mjs` — transport-agnostic MCP handler (`createMcpHandler({ catalog, loadText, loadBase64 })`); used by `runtime/mcp-server.mjs` (stdio), `cloudflare/worker.mjs` + `tools/serve.mjs` (HTTP), `api/mcp.mjs` (Vercel).
- `runtime/mcp-server.mjs` — stdio MCP; `--selftest`, `--list-tools`, `--help`; env `HEYSVGS_ROOT`, `HEYSVGS_API` (proxy a remote deployment).
- `tools/install-mcp.mjs` — MCP installer + verifier: `--check`, `--client <claude-code|cursor|vscode|opencode|codex|windsurf|claude-desktop|all> [--dir .] [--url …] [--local] [--dry-run] [--write] [--json]`. Merges `heysvgs` into existing configs (backs up to `*.bak`), never deletes other servers.
- `tools/cli.mjs` — `list`, `search --type`, `info`, `get`, `themes`, `theme`, `models`, `model`, `palettes`, `api`, `mcp`.
- `tools/serve.mjs` (static + `/api` + `/mcp`), `tools/stage-site.mjs` (→ `dist/`), `cloudflare/worker.mjs`, `api/mcp.mjs`, `wrangler.jsonc`, `vercel.json`.
- `tools/studio/` — `convert-stitch.mjs` (Stitch export → self-contained page), `localize-fonts.mjs` (self-host latin woff2 + subset Material Symbols), `make-thumb.mjs` (1280×800 JPEG thumbnails over headless Chrome CDP).
- `tools/test/` — `verify-local.mjs` (`npm test`, offline artifacts + MCP selftest) and `live.mjs` (`npm run test:live`, live smoke test).
- `tools/comfy/` — ComfyUI pipeline: `objects.json` (22 objects: prompt + metadata), `sheets.mjs` (Qwen-Image 2.1 text-to-image), `build3d.mjs` (Pixal3D/TRELLIS.2 workflow + batch driver), `models.mjs` (GLB parser + catalog records), `sheets/`, `workflow-*.json`.
- **Stitch Studio** (`studio/studio.json` + `studio/<slug>/`): full-page Google Stitch designs converted to self-contained static pages (compiled `style.css`, local `assets/`, self-hosted `fonts.css` + `fonts/`, `thumb.jpg`). Entries carry `slug`, `name`, `product`, `category` + `categoryId`, `designFamily`, `tagline`, `fonts`, `palette`, `imagePrompt` (imagery direction the design was made with) and `thumb`/`url`. Featured inside the main site `#styles` section (`#studio` block) and exposed via MCP (`search_assets({ type: "studio" })`, `get_studio_design({ slug, includeHtml? })`, `heysvgs://studio/{slug}` resources). Manifest entries are merged into `api.json` (`studio`) and `catalog.js` (`studio`, `counts.studio`); the main site section `#studio` renders thumbnail cards + a live-preview iframe dialog. Add a design with `node tools/studio/convert-stitch.mjs <slug> <code.html>` (fetch session-gated `lh3.googleusercontent.com/aida/…` images in the browser into `assets/img-N.*`), then `node tools/studio/localize-fonts.mjs`, add the `studio.json` entry (`categoryId` matches a style category, `imagePrompt` describes the imagery), `node tools/studio/make-thumb.mjs <slug>`, rebuild.
- **Main site** (`index.html` + `site.css` + `site.js` + generated `catalog.js`): the Hackpack-designed gallery (paper/ink/lime, Bricolage Grotesque) hosting every resource group — sections `#library` (SVGs: collection switch, category pills, global search with icon synonyms that also surfaces matching blocks, fonts, styles, Stitch Studio designs and 3D models as clickable chips, progressive loading, copy, inspect dialog with themes, per-token colour pickers, speed slider, layers/tokens chips, live source, code-format exports JSX/Vue/data URI/CSS mask/`<img>`/minified SVG/PNG, icon category sprite-sheet download + usage snippet), `#models` (22 live WebGL textured GLB cards + drag-to-rotate inspector), `#styles` (one unified UI styles section: 12 category filter pills across 180 designs, featured Stitch Studio block `#studio`, 150 theme labs from `catalog.styles` with per-style font/button mini previews, progressive Show more, and live preview dialogs for both — iframe, palette swatches, layout/type/button note, copyable theme CSS + Tailwind v4/v3 export), `#blocks` (Blocks studio: 18 blocks × 150 styles, desktop/mobile iframe preview, copy HTML+CSS, React JSX component, Tailwind theme, download `.html`, open export preview), `#fonts` (19 font cards + 6 curated pairings, copy stacks, use in Theme Studio), `#hackathon` (playbook + 7 template cards with copy markdown / open file), `#tools` (5 tabs: Theme Studio token playground + live preview + CSS/Tailwind v4/v3/JSON export + starter HTML download; palette & WCAG contrast checker; favicon PNG/SVG generator; OG 1200×630 card generator; device screenshot mockup composer), `#agents` (API + MCP + CLI with copy buttons, incl. **Copy master install prompt**), `#edit`. `#command-dialog` (⌘K / button) searches sections, tools, blocks, styles, studio, 3D models, fonts and hackathon templates; `#export-dialog` shows full-screen block export previews. `catalog.js` (`window.HACKPACK_CATALOG`: `counts`, `categories`, `assets`, `models` with `url`, `styles`, `styleCategories`, `modelCategories`, `studio`, `blocks`, `blocksCss`, `fonts`, `palettes`, `tokens`, `hpTokens`, `themeTokens`, `hackathon`) is generated by the build; `index.html`/`site.css`/`site.js` are hand-maintained source files. v3.6 JS lives after the `v3.6 — Blocks studio` marker in `site.js`; v3.6 CSS is appended to `site.css`. 3D previews use one shared off-screen WebGL context via `preview/viewer3d.js`.
- **Blocks & Hackathon Kit**: `blocks/blocks.mjs` exports `BLOCKS` (18 `{ id, name, category, desc, tags, html }`); `blocks/blocks.css` is theme-aware (`.bk-scope`, `.bk-*` components, `--k-*` tokens, `data-btn`/`data-pattern`/`data-type` rules). `tools/build.mjs` writes `blocks/index.json`, embeds `blocks` + `blocksCss` in `catalog.js`, and adds `blocks` + `hackathon` (full markdown content from `docs/HACKATHON-KIT.md` + `docs/hackathon/*.md`) to `api.json`. The Blocks studio and Theme Studio render previews via `iframe.srcdoc` with inline tokens + `/assets/fonts/pack-fonts.css` + `blocks.css`; exports embed core `@font-face` + tokens + blocks CSS. Hackathon docs: `docs/HACKATHON-KIT.md` (guide), `README-TEMPLATE.md`, `PITCH-60S.md`, `DEMO-VIDEO.md`, `SUBMISSION-CHECKLIST.md`, `BUILD-TIMELINE.md`, `QA-CHECKLIST.md`, `AGENTS-STARTER.md`.
- **Font Library (Web Font Library — `fonts.html`, `fonts.css`, `fonts.js`, `fonts/index.json`)**: dedicated page at `/fonts.html` (nav **Fonts** link, index CTA `.fontlib-cta`, global search chip, ⌘K page command). `tools/fonts/build-font-catalog.mjs` aggregates all families from Google Fonts (`fonts.google.com/metadata/fonts`), Fontsource (`api.fontsource.org/v1/fonts`), Fontshare (`api.fontshare.com/v2/fonts`) and Font Library (`fontlibrary.org/api/catalogue` + per-family detail for face family names), dedupes by normalized name and writes `fonts/index.json` (3,643 families / 5,825 source entries; metadata only, no binaries; excludes Font Library unknown/proprietary licences). `fonts.js` renders lazy-loaded real previews (IntersectionObserver + CSS links from Google Fonts CSS2, Fontsource/jsDelivr weight CSS, Fontshare CSS API, Font Library face CSS), 13 context templates, filters/search/favorites/sort, a full-page iframe preview dialog, source-accurate CSS/embed snippets and `buildPrompt()` agent hand-off prompts (also copies the master prompt from `docs/INSTALL-MCP.md`). MCP `search_fonts` + `get_font` lazily read `fonts/index.json` via `loadText`; `heysvgs://font/{id}` template calls `get_font`. Docs: `docs/FONT-LIBRARY.md`. Rebuild catalog with `node tools/fonts/build-font-catalog.mjs`; `tools/build.mjs` only validates/embeds summary + endpoints (no network).
- **Workbench** (`preview/index.html`): secondary dark gallery with views `#library`, `#themes`, `#models`, `#more`, `#<asset-id>` / `#<model-id>` deep links, iframe theme previews, customizer + 3D inspector.

## 3. Extending the library

`tools/build.mjs` pipeline: `buildAll()` (SVGs, incl. `extra.mjs` + `extra2.mjs`) → validate → write `svg/` → sync Hackpack resources (`styles/`, `docs/`, `assets/fonts/`) → write `themes/*.css` → **load ComfyUI GLBs** from `models3d/` (`loadComfyModels`, validates GLB header/JSON, removes stale GLBs, recomputes metadata) → write manifests/indexes (`svg/index.json`, `ui-themes.json`, `models-3d.json`, `openapi.json`, `preview/inline-data.js`, `catalog.js`) → zip (`heysvgs-pack.zip`) → `api.json`.

- **HeySVGs SVG**: add a block in `tools/gen/<category>.mjs` (or `tools/gen/extra.mjs` / `extra2.mjs`):

```js
const id = 'decor-example-thing', K = nsk(id), P = pal('indigo');
const defs = grad(K, 'fill', [[0, P.primary], [1, P.accent]], 'h');
const body = `<rect …/>`;
const css = anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' });
add({ id, name: 'Human name', desc: 'One-sentence description.', tags: ['keyword'], body, css, defs, w, h });
```

  Register new builders/categories in `tools/gen/all.mjs`; rebuild. `add()` derives `tokens` from the markup.

- **Hackpack SVG / theme**: edit `hackpack-full/scripts/lib/*.mjs`, run `node hackpack-full/scripts/build.mjs` then `node tools/build.mjs`. Import (`tools/gen/hackpack.mjs`) re-prefixes ids, adds `data-svg`/`data-category`/`data-collection`/`data-motion`, derives `hpTokens`/`usesColor`/`layers`/`motion`. Style pages are synced by `tools/lib/hackpack-resources.mjs` (rewrites SVG links, docs links, zip link; regenerates token CSS in `themes/`).
- **New UI theme (150 total)**: add a compact row to `PACK` in `hackpack-full/scripts/lib/styles-pack.mjs` (`[slug, name, tagline, bg, surface, ink, accent, accent2, accent3, radius]`) under one of the 12 categories; the helper fills copy, rules, hero art, border, shadow and tokens automatically and keeps palette contrast valid. For a fully hand-written record use `extraStyles` in `styles-extra.mjs`. Then run `node hackpack-full/scripts/build-style-sites.mjs`, `node hackpack-full/scripts/build-docs.mjs`, `node tools/build.mjs`. `heroArt` must exist in `hackpack-full/svg/animated/` (no `.svg`), `heroPal` in `svg/creatures/`, `heroBadge` in `svg/badges/`. The main site `#styles` section renders from `catalog.styles`, so no HTML edits are needed.
- **3D model (ComfyUI)**: add an object to `tools/comfy/objects.json` (`slug, file: "model-<slug>", name, category: productivity|commerce|communication|lifestyle|devices|finance|symbols, desc, tags, subject` — `subject` is the object description fed to Qwen-Image), run `node tools/comfy/sheets.mjs` (~45 s per sheet; waits for ComfyUI at `127.0.0.1:8188`; set `FORCE=1` to regenerate), then `node tools/comfy/build3d.mjs [slug]` (~6–7 min per model; skips GLBs that already exist), then `node tools/build.mjs`. Do not hand-edit `models3d/`. If you must replace a model, delete its `models3d/model-<slug>.glb` and re-run `build3d.mjs` for that slug.
- **New MCP tool / resource**: edit `runtime/mcp-core.mjs` (`TOOL_DEFS`, `toolCall`, `resourceList`/`resourceRead`, `PROMPT_DEFS`/`promptGet`), update `--selftest`, `docs/MCP.md`, `x-mcp` in build.mjs. Keep the core pure (no Node imports).
- **Master install prompt**: keep `docs/INSTALL-MCP.md` and `masterInstallPrompt()` in `site.js` in sync when endpoints, counts or tools change.

### Gotchas

- `grad(K, key, stops, dir)` — `dir` is `'h'|'v'|'d'|'r'` or `[x1,y1,x2,y2]`; never four numeric args.
- **CSS `transform` animations override an SVG `transform` attribute** — wrap static transforms in an outer `<g>` and animate a child, or use `transform-box:view-box; transform-origin:Xpx Ypx`.
- Keep essential marks visible at t=0 (scale pops instead of hidden dash offsets for check marks); draw-in strokes are fine for doodles/arrows.
- Don't put two `style="…"` attributes on one element; don't pass string-formatted numbers (from `n()`) into shape helpers that do arithmetic (they concatenate → `NaN`); use `Math.round(v*100)/100`.
- No external URLs, scripts, `<foreignObject>`, event handlers or `DOCTYPE`. Escape `&` in text.
- Build validator checks: XML structure, duplicate ids/attributes, unbalanced braces, `d` path syntax, `NaN`/`undefined`, broken `url(#…)`, token declarations vs markup, GLB header/JSON, theme pages/briefs. `tools/qa-sheet.mjs` + `tools/qa-pick.mjs` generate contact sheets for screenshots.
- ComfyUI generation is serial on one GPU (~7 min/model); a 12-model batch takes ~85 minutes. `tools/build.mjs` works with whatever GLBs exist and warns about the rest; it deletes stale GLBs not listed in `objects.json`.
- `catalog.js` stores model URLs (`models3d/<id>.glb`), not base64, so it stays small; `preview/inline-data.js` does the same and `preview/app.js` + `site.js` fetch on demand. `viewer3d.js` supports both URL and base64 sources.

### Definition of done

- [ ] `node tools/build.mjs` passes (3,221 SVGs · 150 theme labs + 30 Stitch Studio designs · 18 blocks · 22 ComfyUI 3D models · 19 bundled fonts + 3,643-font Web Font Library catalog · 16 guides · zip built) and `npm test` passes.
- [ ] `node runtime/mcp-server.mjs --selftest` → `"ok": true`, zero failed checks.
- [ ] `node tools/install-mcp.mjs --check` → ALL CHECKS PASSED (remote handshake + local selftest).
- [ ] **Main site** `index.html`: hero 3D card (textured model-rocket) + 22 textured model cards render (shared WebGL blitter, `ctrl.ready` resolves, cards paint when scrolled into view), library filters (collection switch, category pills incl. **Devices** category with 12 mockups, Hackpack icon groups, search + icon synonyms, Show more), inspect dialog works for HeySVGs (`--svg-*` theme + token pickers + speed + export formats + PNG), Hackpack (`--hp-*` themes/layers, SMIL note) and 3D models (drag rotate, texture chips, snippet copy, `.glb` download), icon categories show sprite-sheet actions; `#styles` shows category pills (All + 12), 24 cards initially with mini previews, Show more, and the live preview dialog (iframe, swatches, tokens, copy theme CSS + Tailwind); `#studio` shows 30 Stitch Studio cards with loaded thumbnails and a live iframe preview dialog; `#blocks` shows 18 blocks / 150 styles, previews re-theme on style change, desktop/mobile toggle, copy HTML/JSX/Tailwind + export dialog; `#fonts` shows 19 specimens + 6 pairings, copy + use-in-Theme-Studio; `#hackathon` shows 8 cards with copy markdown + links; `#tools` tabs work (Theme Studio live preview + 4 copy buttons + download, palette/contrast 6 rows, favicon/OG/mockup canvases draw and download buttons work); ⌘K opens command palette, searches and navigates; API/MCP copy buttons fill in the live origin and the master install prompt copies; no console errors.
- [ ] `preview/index.html` workbench still renders its four views and deep links with no console errors.
- [ ] **Font Library** `fonts.html`: loads `fonts/index.json` (3,643 families) from nav link "Fonts"; text input updates all cards; 13 roles work; real webfonts load from all 4 sources (Google, Fontsource, Fontshare, Font Library); search/filters/sort/favorites/empty-state/reset/show-more work; card copy CSS + agent prompt + master MCP prompt copy; page preview dialog renders real iframe with light/dark, desktop/mobile, role switch, open full page; URL params (`?font=…`) open preview; mobile 390px has no horizontal overflow; no console errors.
- [ ] `tools/serve.mjs`: `/api`, `/api.json`, `/mcp` (POST/GET/OPTIONS), `/ui-themes.json`, `/models-3d.json`, `/openapi.json`, `/fonts/index.json`, `/fonts.html`, `/models3d/<id>.glb`, `/themes/all-themes.css`, `/heysvgs-pack.zip`.
- [ ] Docs updated (`README.md`, `AGENTS.md`, `llms.txt`, `docs/MCP.md`, `docs/INSTALL-MCP.md`, `docs/README.md`, `docs/FONT-LIBRARY.md`); `package.json` version matches `VERSION` in `tools/build.mjs`.
- [ ] Live deployment redeployed and verified (`/api` counts v3.6.0 + `webFonts: 3643`, `/fonts/index.json` 3,643 families, `/fonts.html` live browser tests incl. real fonts from 4 sources, `/blocks/index.json` + `/blocks/blocks.css`, `/studio/studio.json` + 30 studio pages, `/mcp` handshake 12 tools/229 resources incl. `search_fonts` + `get_font`, 19 bundled fonts, 16 guides, 150 styles, 22 models rendered on the live main site, new v3.6 sections/tools/palette verified in browser).
