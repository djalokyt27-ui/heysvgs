# HeySVGs v3.6 — Hackathon Kit

**A unified, agent-ready design library + hackathon toolkit: 3,221 SVGs · 180 UI styles (150 token-driven theme labs + 30 full-page Stitch Studio designs) · 18 theme-aware page blocks · 22 ComfyUI-generated 3D models · 19 bundled OFL fonts + a 3,643-family Web Font Library (Google Fonts, Fontsource, Fontshare, Font Library) · Hackathon playbook & templates · browser tools — exposed through one JSON API and an MCP server, with zero dependencies.**

> **Live deployment:** <https://ui.djalokyt27.workers.dev> — main site (the Hackpack-designed gallery, upgraded with everything below) at `/`, API at `/api`, MCP at `/mcp` (permanent Cloudflare Workers deployment, worker name `ui`; redeploy in place with `npx wrangler@4 deploy`, see [Deployment](#deployment)).

- **SVGs (3,221)** — 16 categories in two collections: **HeySVGs** (753 CSS-animated, themed with `--svg-*` tokens — including a new `devices` category with 12 animated iPhone, Android, tablet, laptop, desktop, browser, smartwatch, TV, foldable and handheld mockups plus 104 new icons, buttons, loaders, badges, decor, UI, illustrations, mascots and logos) and **Hackpack** (447 editable vectors with named `data-layer` groups, live text, SMIL motion, `--hp-*` tokens and `currentColor` icons).
- **UI Styles (180 = 150 theme labs + 30 full-page Stitch Studio designs)** — complete, dependency-free theme labs built on one shared kit (`styles/kit.css` + `kit.js`): the 36 original Hackpack styles, 12 HeySVGs extension themes (Bento Box, Claymorphism, Vaporwave, Soft Tactile, Risograph, Newspaper, Zen Garden, Holo Chrome, Steampunk, Pixel Arcade, Bauhaus, Art Deco) and a 102-style categorized pack. All 150 styles are grouped into 12 categories — **OS & Device** (iOS Glass, iOS Classic, iOS Midnight, iPhone Pro, iPhone Mini, iPhone SE, Android Material, Material Dark, Pixel Bubbles, One UI Soft, macOS Finder, macOS Dark, Windows Fluent, Watch OS, Console UI, CarPlay Dash), SaaS & Dashboard, Editorial & Print, Luxury & Fashion, Playful & Cute, Dark & Neon, Minimal & Calm, Retro & Nostalgia, Nature & Organic, Craft & Tactile, Bold & Graphic, Futurist & 3D. Every style has its own **layout design**, not just a colour palette: 14 design families (**Mobile OS App, Desktop OS Window, SaaS Bento, Editorial Columns, Lookbook, Playful Stickers, Terminal / Neon Dark, Minimal Wide, Retro Cabinet, Organic Nature, Paper & Craft, Bold Poster, Glass & Spatial, Classic Split**) and 31 structural variants, driven by `data-design` + `data-variant` and the shared `styles/designs.css`. Each lab also carries a **visual signature** layered on its layout: a typography pairing from **19 bundled fonts** (`--k-display`, `--k-body`, `--k-mono`), a **button treatment** (`data-btn`, 17 options) and a **surface pattern** (`data-pattern`, 12 options), styled by `styles/signatures.css` and `assets/fonts/pack-fonts.css`. Navigation, hero composition, art framing, buttons, type, surface and the arrangement of the 8 live components all change per design. The 30 **Stitch Studio** designs are complete landing pages designed in Google Stitch — local fonts, compiled CSS, real interactions — wired into the same UI styles section with category filters and live preview. Each style also has a `--k-*` token set, live component lab page, token CSS file (`themes/<slug>.css`), an in-site **live preview popup with copyable tokens**, and an agent brief (`docs/styles/<slug>.md`).
- **Stitch Studio (30 full-page designs)** — bespoke landing pages designed in **Google Stitch** and converted into self-contained static sites under `studio/<slug>/index.html` (compiled Tailwind CSS, local images and self-hosted fonts, zero runtime CDN), featured inside the `#styles` section: **Broadsheet** (editorial), **Obsidian Neon** (dark observability), **Noir Gold** (luxury lookbook), **Gummy Bears** (playful candy), **Liquid Glass** (spatial glass), **Kiln & Clay** (ceramics craft), **Color Block** (bold poster), **Atelier Blanc** (minimal architecture), **Eight Bit Arcade** (retro cabinet) and **Forest Mist** (nature retreat). Each has a 1280×800 preview, a live iframe popup on the main site (`#studio`), an entry in `studio/studio.json` and a top-level `studio` array in `api.json`.
- **3D Models (22)** — web-ready, textured glTF 2.0 binary (`.glb`) models generated locally in **ComfyUI** (Qwen-Image 2.1 turnaround sheet → Pixal3D multi-view + TRELLIS.2 shape & texture; see [`tools/comfy/`](tools/comfy/)): `model-folder`, `model-rocket`, `model-cart`, `model-envelope`, `model-shield`, `model-lightbulb`, `model-bell`, `model-trophy`, `model-chat`, `model-gift`, `model-coffee`, `model-cloud`, `model-smartphone`, `model-laptop`, `model-headphones`, `model-gamepad`, `model-camera`, `model-smartwatch`, `model-creditcard`, `model-padlock`, `model-globe`, `model-crown`. Each is one self-contained GLB with UVs and a baked base-colour texture (768–1024px), rendered live in the built-in WebGL viewer (`preview/viewer3d.js`). The newest ten (smartphone, laptop, headphones, gamepad, camera, smartwatch, credit card, padlock, globe, crown) were generated at higher quality (10 steps, 1024px texture, 36k faces).
- **Blocks & starter templates (18, new in v3.6)** — theme-aware, copy-paste page sections in [`blocks/blocks.mjs`](blocks/blocks.mjs): `navbar`, `hero`, `features`, `stats`, `pricing`, `testimonials`, `faq`, `cta`, `footer`, `contact`, `login`, `signup`, `dashboard`, `settings`, `chat-ai`, `404`, `empty-state` and a complete responsive `starter-landing` page. Every block re-themes through the `--k-*` tokens plus `data-btn`, `data-pattern` and `data-type` from any of the 150 UI styles via the shared [`blocks/blocks.css`](blocks/blocks.css). The in-site **Blocks studio** (`#blocks`) previews all 18 blocks in all 150 styles (desktop + mobile frames) and exports HTML+CSS, a React JSX component, Tailwind v4 `@theme` + v3 config, or a ready-to-open `.html` file.
- **Web Font Library (3,643 families, new)** — a dedicated page at [`fonts.html`](fonts.html) (linked as **Fonts** in the navigation): type or paste any text, choose one of 13 real page roles (hero title, section heading, body copy, button/CTA, navigation, card, pull quote, logo wordmark, code, poster, editorial headline, price/stat, full landing page) and preview **every unique font family** from four official free catalogs — **Google Fonts** (1,961), **Fontsource** (2,379), **Font Library** (1,381), **Fontshare** (100) — 5,825 source entries merged into **3,643 unique families**, with **no artificial cap**. Previews load the **real webfont** on demand from each catalog's own official CSS endpoint (Google Fonts CSS2, Fontsource/jsDelivr, Fontshare CSS API, Font Library face CSS); no font binaries are stored or re-hosted. Filter/search/favorite/sort, open a **full web page preview** (light/dark, desktop/mobile, 13 contexts), copy a source-accurate CSS/embed snippet and generate an **agent hand-off prompt** with exact family, role, weight, licence, loading code and QA checklist. Catalog: [`/fonts/index.json`](fonts/index.json); docs: [`docs/FONT-LIBRARY.md`](docs/FONT-LIBRARY.md); refresh: `node tools/fonts/build-font-catalog.mjs`.
- **Fonts & type pairings (19 bundled OFL families, new in v3.6)** — Bricolage Grotesque, DM Sans, JetBrains Mono plus 16 self-hosted pack fonts (Manrope, Space Grotesk, Libre Franklin, Playfair Display, Cormorant Garamond, Fraunces, DM Serif Display, Libre Baskerville, Anton, Archivo Black, Bebas Neue, Orbitron, Baloo 2, Fredoka, Press Start 2P, Space Mono) in [`assets/fonts/`](assets/fonts/) with `pack-fonts.css`, full stacks in `api.fonts`, 19 live specimen cards + 6 curated type pairings in `#fonts` (copy `font-family` / stacks, load into Theme Studio).
- **Hackathon Kit (new in v3.6)** — [`docs/HACKATHON-KIT.md`](docs/HACKATHON-KIT.md) playbook (10-step path, judging-rubric map, landing-page copy formulas, pre-flight rules) and 7 ready-to-fill templates under [`docs/hackathon/`](docs/hackathon/): README, 60-second pitch, demo video storyboard, submission checklist, 24h/48h build timeline, pre-demo QA checklist and an AGENTS.md starter for AI-assisted teams. One-click markdown copy in `#hackathon`; also exposed as MCP guides (`hackathon-kit` … `hackathon-agents`).
- **Toolkit in the browser (new in v3.6)** — `#tools` holds five zero-dependency generators: **Theme Studio** (preset from any style, colour/radius/font/button/pattern/light-dark playground, live hero+features preview, copy CSS variables / Tailwind v4 `@theme` / Tailwind v3 config / JSON, download starter HTML), **Palette & contrast checker** (14 built-in palettes + all 150 style palettes, WCAG AA ratio table, copy CSS/JSON), **Favicon generator** (canvas PNG 64/180/512 + SVG + link tags), **OG card generator** (canvas 1200×630 PNG + meta tags), **Device mockup composer** (drop a screenshot into browser/phone/tablet/laptop frames → PNG). A `⌘K` command palette jumps to anything; the inspect dialog also exports JSX, Vue SFC, data URI, CSS mask, `<img>`, minified SVG and PNG, and icon categories gain a downloadable SVG sprite sheet.
- **More** — 19 OFL fonts + **16 guides** including the **master MCP install prompt** ([`docs/INSTALL-MCP.md`](docs/INSTALL-MCP.md)) and the Hackathon Kit, an automated installer/verifier (`tools/install-mcp.mjs`), CLI, the pack zip, OpenAPI spec and preview image.
- **Unified API** — `GET /api` (or `/api.json`) returns the whole catalog: resource groups, counts, SVG items with source, UI themes, 3D models, fonts, guides, palettes and endpoints. CORS enabled. Lighter per-type indexes: `/svg/index.json`, `/ui-themes.json`, `/models-3d.json`, `/openapi.json`.
- **MCP server** — Model Context Protocol for any AI agent: local **stdio** (`node runtime/mcp-server.mjs`) or remote **HTTP** (`POST /mcp`, included in `tools/serve.mjs`, the Cloudflare Worker and the Vercel function). **12 tools** (incl. `get_studio_design`, `get_block`, `search_fonts`, `get_font`, `get_3d_model`), **229 resources**, 3 prompts. See [`docs/MCP.md`](docs/MCP.md).
- **Deploy-ready** — Cloudflare Workers (`wrangler.jsonc` + `cloudflare/worker.mjs`) and Vercel (`vercel.json` + `api/mcp.mjs`).

Every SVG has globally unique namespaced ids, accessible `<title>`/`<desc>`, no external requests and no scripts. Every build is validated programmatically (XML structure, ids, path syntax, no `NaN`/`undefined`, no broken `url(#…)` refs, no external URLs, tokens matched against markup, GLB header + JSON chunk checks, style links resolved) and the gallery is tested end-to-end in headless Chrome.

---

## Quick start

### 1. Browse the main site (the Hackpack-designed gallery)

Open [`index.html`](index.html) (works from `file://`), or serve the repo:

```bash
node tools/serve.mjs          # http://localhost:4173/   (main site)   ·  /preview/ (dark v3 workbench)
```

The **main site** keeps the original Hackpack UI — paper, ink, lime, Bricolage Grotesque, the hero collage, ticker, asset cards and inspect dialog — and now hosts every resource group:

| Section | Hash | What you get |
| --- | --- | --- |
| **The pack** (library) | `#library` | 3,221 SVG assets across both collections. Collection switch (All / HeySVGs 753 / Hackpack 447), category pills for all 16 categories (Hackpack icon groups still filter by group), live search with synonym-aware icon matching (also surfaces matching blocks, fonts, styles, Stitch Studio pages and 3D models as clickable chips), progressive "Show more" loading (60 at a time), copy-from-card, and the inspect dialog: 4 colour themes, **per-token colour pickers** (`--svg-*`, `--hp-*`, `currentColor`), **animation speed slider** for CSS assets, stage switch (cream / dark / grid), editable layer / colour-token chips, live SVG source, **code-format exports** (JSX component, Vue SFC, data URI, CSS mask, `<img>` tag, minified SVG, PNG download), copy / download / open file, and an agent prompt. Icon categories show a **sprite sheet** strip: download an SVG `<symbol>` sprite of the visible icons and copy the usage snippet. |
| **3D models** | `#models` | 22 ComfyUI-generated textured GLB models as live WebGL cards (rendered through one shared off-screen context with UVs + baked textures, so every preview animates at once). Click to inspect in 3D: drag to rotate, stats + texture/model chips, three.js snippet copy, download `.glb`. Models load on demand from `/models3d/<id>.glb`. |
| **UI styles** | `#styles` | **180 designs in one section**: a featured **Stitch Studio** block (`#studio`) with 30 full-page Google Stitch designs, then **150 token-driven theme labs** — all filtered together by the same **category filter pills** (OS & Device, SaaS, Editorial, Luxury, Playful, Dark & Neon, Minimal, Retro, Nature, Craft, Bold, Futurist). Cards show **mini site previews using each style’s own typeface and button treatment**, progressive "Show more styles" loading, and a **Live preview dialog**: iframe of the real page, palette swatches, layout/type/button signature note, copy-ready `[data-style]` token CSS, **Tailwind v4 `@theme` / v3 config copy**, live-demo + agent-brief links → labs `styles/<slug>.html`, token CSS `themes/<slug>.css`, briefs `docs/styles/<slug>.md`, Stitch pages `studio/<slug>/index.html`. |
| **Stitch Studio** (inside UI styles) | `#studio` | Featured block inside `#styles`: 30 full-page designs crafted in Google Stitch and rebuilt as self-contained static pages — thumbnail cards, direct link to open each live page, and a **Live preview dialog** with the real page in an iframe, palette swatches, layout-design label, fonts and an open-full-page link → `studio/<slug>/index.html`, catalog `studio/studio.json`. |
| **Blocks & starter templates** | `#blocks` | 18 theme-aware page blocks (17 sections + full `starter-landing`) in a studio: block list, style picker with all 150 UI styles grouped by category, live preview iframe with desktop/mobile frames, copy **HTML + CSS**, copy **React JSX component**, copy **Tailwind** theme, **download `.html`**, open export preview. Block HTML is responsive and adapts to each style's tokens, fonts, buttons and pattern. Catalog: `/blocks/index.json` + `/blocks/blocks.css`. |
| **Fonts & pairings** | `#fonts` | 19 live type specimens (16 pack fonts + 3 core fonts) with weights, roles and tags; 6 curated pairings (Editorial, Luxury, SaaS, Bold, Playful, Futurist) with display/body/mono voices. Copy `font-family` or full `--k-*` stacks, or load any font/pairing straight into Theme Studio. Includes a prominent CTA to the full **Font Library**. |
| **Font Library** | `fonts.html` | Dedicated full-page font tester linked from the **Fonts** nav item, footer, search chips and ⌘K palette: **3,643 real free font families** from Google Fonts, Fontsource, Fontshare and Font Library. Type custom text, pick one of 13 page roles, adjust weight/size/tracking, light/dark; search, filter by category/source/licence/variable, sort, favorite; lazy-loaded real webfont previews; full **web page preview dialog** (light/dark, desktop/mobile, role switch, open standalone page); copy CSS/embed snippet; generate an **agent hand-off prompt**; copy the MCP install prompt. |
| **Hackathon Kit** | `#hackathon` | Playbook + 7 templates (README, pitch, demo video, submission, timeline, QA, AGENTS starter) as cards with one-click **Copy markdown** and open-file links. Docs start at [`docs/HACKATHON-KIT.md`](docs/HACKATHON-KIT.md). |
| **Toolkit** | `#tools` | Five in-browser tools: **Theme Studio** (style preset, light/dark, background/surface/ink/accent colours, radius slider, 3 display/body/mono fonts from the 19, 17 button treatments, 12 patterns, live hero+features preview, copy CSS / Tailwind v4 / Tailwind v3 / JSON, download starter `.html`); **Palette & contrast** (14 built-in + 150 style palettes, WCAG AA checks, copy CSS / JSON); **Favicon** (shape, initials/emoji, colours, PNG 512 preview + 64/180/512 downloads, SVG download, `<link>` tags); **OG card** (title, subtitle, badge, colours, 1200×630 PNG + meta tags); **Device mockup** (upload a screenshot, pick browser/phone/tablet/laptop, set backdrop colour and URL, download PNG). |
| **API + MCP** | `#agents` | Unified API endpoints, one-click copy of the MCP client config (fills in your live `/mcp` URL), **Copy master install prompt** (a ready-to-paste prompt that makes any AI agent install, verify and use the MCP server), MCP tool list, CLI examples, and links to `api.json`, `openapi.json`, `docs/MCP.md`, `docs/INSTALL-MCP.md`, `AGENTS.md`. |
| **Edit guide** | `#edit` | Original editing guide (Figma/Illustrator, CSS variables, AI agents) plus the pack download. **Copy SVG agent prompt** now embeds the complete actual SVG source, asset id, family, viewBox, token contract, rules and deliverables (no placeholder text) — the button uses the Launch day example, and every asset’s inspect dialog has its own **Agent prompt** button that embeds that asset’s current themed/token-customised SVG source. |

The earlier dark gallery remains at [`preview/index.html`](preview/index.html) as a secondary workbench (routed views `#library`, `#themes`, `#models`, `#more`, `#<asset-id>` deep links, iframe theme previews).

### 2. Use the resources

```html
<!-- SVG: default colours -->
<img src="svg/hp-anim-rocket-launch.svg" alt="Animated rocket" width="160" />

<!-- SVG: inline + tokens (HeySVGs asset) -->
<svg viewBox="0 0 240 240" style="--svg-primary:#0EA5E9; --svg-accent:#F472B6; --svg-speed:0.8">…</svg>

<!-- SVG: inline + tokens (Hackpack asset) -->
<svg viewBox="0 0 320 220" style="--hp-accent:#1D6BFF; --hp-accent-2:#00B8A9; --hp-ink:#0B2545">…</svg>

<!-- Hackpack icons use currentColor -->
<svg style="width:32px; color:#E11D48" viewBox="0 0 24 24">…</svg>
```

```html
<!-- UI theme: shared kit + six tokens -->
<link rel="stylesheet" href="styles/kit.css" />
<script src="styles/kit.js" defer></script>
<body data-style="neobrutalist"> <!-- or import themes/neobrutalist.css -->
  <button class="k-btn k-btn-primary">Ship it</button>
</body>
```

```js
// 3D model with three.js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
new GLTFLoader().load('/models3d/model-folder.glb', (gltf) => scene.add(gltf.scene));
// or: <model-viewer src="/models3d/model-folder.glb" camera-controls auto-rotate></model-viewer>
```

### 3. CLI

```bash
node tools/cli.mjs list
node tools/cli.mjs search panda
node tools/cli.mjs search rocket --type all --limit 8
node tools/cli.mjs search "empty state" --category illustrations --json
node tools/cli.mjs info hp-ill-launch-day
node tools/cli.mjs get char-astro-coral --tokens primary=#0EA5E9,accent=#F472B6 --speed 0.8 --out hero-mascot.svg
node tools/cli.mjs get hp-ill-launch-day --palette ocean --out launch.svg
node tools/cli.mjs get hp-icon-alien --tokens color=#E11D48 --out alien.svg
node tools/cli.mjs themes              # 150 UI themes      (alias: styles)
node tools/cli.mjs theme neobrutalist  # token CSS + agent brief
node tools/cli.mjs models              # 22 ComfyUI 3D models
node tools/cli.mjs model model-folder --out folder.glb
node tools/cli.mjs palettes
node tools/cli.mjs api                 # endpoint summary (--json dumps api.json)
node tools/cli.mjs mcp --selftest      # MCP protocol self-test (or start the stdio server)
```

`get` prints the SVG (or GLB) to stdout unless `--out` is given; `--json` returns structured metadata. Token names are mapped automatically to the asset's token system; only tokens the asset uses are emitted. `--palette <name>` applies one of 14 built-in palettes.

### 4. MCP server (for AI agents)

```bash
node runtime/mcp-server.mjs            # stdio MCP server (JSON-RPC 2.0, newline-delimited)
node runtime/mcp-server.mjs --selftest # 28 in-process protocol checks
```

Add it to any MCP client (`mcp.example.json`):

```json
{
  "mcpServers": {
    "heysvgs": { "command": "node", "args": ["D:/games/heysvgs/runtime/mcp-server.mjs"], "env": { "HEYSVGS_ROOT": "D:/games/heysvgs" } }
  }
}
```

Or connect remotely over HTTP to any deployment that runs the Worker, the Vercel function or `tools/serve.mjs`:

```json
{ "mcpServers": { "heysvgs-remote": { "type": "http", "url": "https://YOUR-DEPLOYMENT/mcp" } } }
```

**Tools (12):** `list_resources`, `search_assets`, `get_svg`, `customize_svg`, `get_ui_theme`, `get_studio_design`, `get_block`, `get_3d_model`, `search_fonts`, `get_font`, `list_palettes`, `get_guide`.
**Resources (209):** `heysvgs://catalog`, `heysvgs://svg/{id}`, `heysvgs://theme/{slug}`, `heysvgs://studio/{slug}`, `heysvgs://font/{id}` (template), `heysvgs://model/{id}`, `heysvgs://guide/{id}`.
**Prompts (3):** `use-svg`, `build-ui-theme`, `use-3d-model`.

**Web fonts via MCP:** `search_fonts({ query, source?, category?, license?, variable?, sort?, limit?, offset? })` searches all 3,643 families; `get_font({ id, context?, text?, weight?, size?, track?, theme? })` returns source links, official preview CSS URLs, an embed snippet and an agent hand-off prompt. See [`docs/FONT-LIBRARY.md`](docs/FONT-LIBRARY.md).

**Master install prompt:** paste the prompt in [`docs/INSTALL-MCP.md`](docs/INSTALL-MCP.md) into any AI agent to install, verify and start using the MCP server — or run `node tools/install-mcp.mjs --check` / `--client cursor --dir .`.

Full reference, examples and protocol details: [`docs/MCP.md`](docs/MCP.md).

### 5. Runtime helper (Node 18+ / browsers)

```js
import { customizeSvg, tokensToStyle, svgToDataUri, detectSystem } from './runtime/customize.mjs';

const themed = customizeSvg(svg, { primary: '#10B981', accent: '#FDE047', speed: 0.8 });   // --svg-* asset
const hp    = customizeSvg(hpSvg, { accent: '#6C4DFF', 'accent-2': '#FF7A45' });            // --hp-* asset (auto-detected)
const icon  = customizeSvg(iconSvg, { color: '#E11D48' });                                  // currentColor icon
```

---

## Resource groups

### SVGs (3,221)

| Category | Prefix | Count | Highlights |
| --- | --- | ---: | --- |
| Characters | `char-` | 86 | 26 mascot archetypes × 3 colour variants plus new owl, fox, whale and dino mascots. |
| Buttons | `btn-` | 100 | Gradient, 3D, glossy, glass, neon, icon, arrow, loading, social, brutalist, store badges, magic and stateful buttons. |
| Loaders & Progress | `loader-` | 51 | Spinners, orbit dots, bouncing balls, skeleton shimmers, bars, rings, progress meters, hourglass, battery, prism and compass. |
| UI Components | `ui-` | 114 | Cards, forms, toggles, tabs, modals, tables, charts, toasts, alerts, sidebars, command palette, music player, pricing, checkout, chat thread, calendar, command menu, search bar. |
| Icons | `icon-` | 234 | 24×24 line icons with subtle CSS idle motion (`--svg-ink`), including devices, finance, AI and developer glyphs. |
| Illustrations | `ill-` | 18 | 400×300 scenes: errors, empty states, payment success, secure login, team collab, newsletter, AI assistant, global launch, data insights, mobile app. |
| Decor & Backgrounds | `decor-` | 61 | Seamless waves, morphing blobs, mesh gradients, patterns, dividers, frames, sparkles, confetti, doodles, aurora ribbons, hero backgrounds, cursors. |
| Badges & Stickers | `badge-` | 51 | Ribbons, starbursts, seals, shields, stickers, pill tags (NEW, HOT, BETA, PRO, FREE, LIVE), verified and award medals. |
| Logo Marks | `logo-` | 26 | Orbit, hex cluster, spark, layers, wave, prism, pulse, bloom, bolt, leaf, atom, apex, grid, chrome, lambda, chatter and stack. |
| Device Mockups (`devices`) | `device-` | 12 | Animated iPhone light / dark / Pro, Android, tablet, laptop, desktop, browser, smartwatch, TV, foldable and handheld console frames. |
| Hackpack Scenes (`hp-illustrations`) | `hp-ill-` | 32 | 320×220 editable scenes with named layers and up to 10 colour tokens. |
| Hackpack Creatures (`hp-creatures`) | `hp-creature-` | 64 | 240×240 cute characters with blinking faces. |
| Hackpack Motion (`hp-animated`) | `hp-anim-` | 174 | 200×200 SMIL vectors that loop inside `<img>` with zero JS. |
| Hackpack Icons (`hp-icons`) | `hp-icon-` | 161 | 24×24 stroke icons (1.8px rounded) using `currentColor`. |
| Hackpack Badges (`hp-badges`) | `hp-badge-` | 8 | Event sticker badges with live editable text. |
| Hackpack Backdrops (`hp-backgrounds`) | `hp-bg-` | 8 | 1200×800 backdrops: grid paper, halftone, aurora mesh, circuit board, spotlight, confetti, blueprint, sunset waves. |

Metadata: [`svg/index.json`](svg/index.json) (`id`, `name`, `desc`, `tags`, `tokens`, `hpTokens`, `usesColor`, `layers`, `motion`, `collection`, `w`, `h`, `file`, `viewBox`).

### UI Themes (150)

150 styles in **12 categories**: **OS & Device** (16: `ios-glass`, `ios-classic`, `ios-midnight`, `iphone-pro`, `iphone-mini`, `iphone-se`, `android-material`, `material-dark`, `pixel-bubbles`, `one-ui-soft`, `macos-finder`, `macos-dark`, `windows-fluent`, `watch-os`, `console-ui`, `carplay-dash`), **SaaS & Dashboard** (14: `linear-clean`, `stripe-flow`, `dashboard-pro`, `data-dense`, `analytics-grid`, `fintech-trust`, `slate`…), **Editorial & Print** (12: `broadsheet`, `fashion-mag`, `art-catalog`, `zine-punk`, `tech-review`, `editorial`, `newspaper`, `risograph`…), **Luxury & Fashion** (11: `noir-gold`, `champagne`, `velvet-burgundy`, `emerald-estate`, `pearl-minimal`, `rose-gold`, `deco`…), **Playful & Cute** (12: `gummy-bears`, `bubblegum-pop`, `toybox`, `sunny-playground`, `jellybean`, `comic-burst`, `plush-pastel`, `kawaii`, `candy`…), **Dark & Neon** (16: `obsidian-neon`, `matrix-code`, `synth-night`, `quantum-dark`, `hacker-green`, `crypto-dashboard`, `arcade-neon`, `deep-space`, `terminal`, `cyberpunk`…), **Minimal & Calm** (13: `quiet-white`, `warm-linen`, `nordic-fog`, `pure-mono`, `hairline`, `calm-sage`, `zen`, `swiss`, `frost`…), **Retro & Nostalgia** (12: `vhs-night`, `diner-50s`, `cassette`, `pop-art`, `eight-bit`, `retro-postcard`, `neon-80s`, `pixel`, `y2k`, `retro70s`…), **Nature & Organic** (14: `forest-mist`, `ocean-breeze`, `desert-dune`, `moss-stone`, `rainforest`, `sunset-beach`, `alpine-ice`, `honey-garden`, `forest`, `ocean-depths`…), **Craft & Tactile** (10: `pottery-studio`, `letterpress`, `leather-bound`, `quilt-patch`, `woodblock`, `tactile`, `steampunk`, `papercraft`…), **Bold & Graphic** (11: `color-block`, `poster-bold`, `high-voltage`, `sticker-bomb`, `grid-manifesto`, `loud-lime`, `typo-giant`, `neobrutalist`, `memphis`, `bauhaus`…), **Futurist & 3D** (9: `liquid-glass`, `chrome-y3k`, `neural-grid`, `spatial-ui`, `hyperlight`, `claymorphism`, `holo`, `glass`…). The original 48 (36 Hackpack + 12 HeySVGs extension) were also polished: placeholder briefs were replaced with real rules/voice/motion and `clay` got a readable lavender palette.

Per theme: [`styles/<slug>.html`](styles/) (live 8-component lab) · [`themes/<slug>.css`](themes/) (token block) · [`docs/styles/<slug>.md`](docs/styles/) (agent brief). Shared: `styles/kit.css`, `styles/kit.js`, `styles/site.css`, [`themes/all-themes.css`](themes/all-themes.css), [`ui-themes.json`](ui-themes.json). Index: [`docs/UI-STYLES.md`](docs/UI-STYLES.md) · replication guide: [`docs/AGENT-UI-GUIDE.md`](docs/AGENT-UI-GUIDE.md).

```css
:root {
  --k-bg: #F5F1E2;       --k-surface: #FFFFFF;
  --k-ink: #111111;      --k-accent: #C8FF2E;
  --k-accent-2: #FF6B3D; --k-radius: 6px;
}
```

### Stitch Studio (30 full-page designs)

These pages started as designs generated in **Google Stitch** (one project per art direction, each with its own design system, palette and type pairing) and were exported as HTML + Tailwind config, then converted with `tools/studio/convert-stitch.mjs` into self-contained static sites: Tailwind compiled to `style.css` (no Play CDN), imagery downloaded and recompressed to `assets/`, typefaces self-hosted as latin woff2 subsets plus a per-page subset of Material Symbols (`studio/<slug>/fonts.css`), and no runtime JavaScript dependencies.

| Slug | Design | Category | Layout family |
| --- | --- | --- | --- |
| `broadsheet` | Broadsheet | Editorial & Print | Editorial Columns |
| `obsidian-neon` | Obsidian Neon | Dark & Neon | Terminal / Neon Dark |
| `noir-gold` | Noir Gold | Luxury & Fashion | Lookbook / Luxury |
| `gummy-bears` | Gummy Bears | Playful & Cute | Playful Stickers |
| `liquid-glass` | Liquid Glass | Futurist & 3D | Glass & Spatial |
| `pottery-studio` | Kiln & Clay | Craft & Tactile | Paper & Craft |
| `color-block` | Color Block | Bold & Graphic | Bold Poster |
| `quiet-white` | Atelier Blanc | Minimal & Calm | Minimal Wide |
| `eight-bit` | Eight Bit Arcade | Retro & Nostalgia | Retro Cabinet |
| `forest-mist` | Forest Mist | Nature & Organic | Organic Nature |

Files: `studio/<slug>/index.html`, `style.css`, `assets/`, `thumb.jpg`, plus the catalog `studio/studio.json`. Main site section: `#studio` (live iframe popup + direct links). API: top-level `studio` array in `/api` (`studio/<slug>/index.html`).

```bash
node tools/studio/convert-stitch.mjs <slug> <path/to/stitch-export/code.html>   # convert a Stitch export
node tools/studio/localize-fonts.mjs                                            # self-host Google Fonts + subset icons
node tools/studio/make-thumb.mjs [slug ...]                                     # capture 1280×800 thumbnails
node tools/build.mjs                                                            # rebuild + validate
npm test                                                                        # offline verification suite
```

### 3D Models (22) — generated in ComfyUI

| Category | Models |
| --- | --- |
| Productivity (5) | `model-folder`, `model-rocket`, `model-shield`, `model-lightbulb`, `model-cloud` |
| Commerce (3) | `model-cart`, `model-trophy`, `model-gift` |
| Communication (3) | `model-envelope`, `model-bell`, `model-chat` |
| Lifestyle (1) | `model-coffee` |
| Devices (6) | `model-smartphone`, `model-laptop`, `model-headphones`, `model-gamepad`, `model-camera`, `model-smartwatch` |
| Finance (2) | `model-creditcard`, `model-padlock` |
| Symbols (2) | `model-globe`, `model-crown` |

Every model is produced by the local ComfyUI pipeline in [`tools/comfy/`](tools/comfy/): `sheets.mjs` uses **Qwen-Image 2.1** to draw a 2×2 turnaround sheet (front / right / back / left), then `build3d.mjs` runs **Pixal3D multi-view conditioning + TRELLIS.2** (structure, shape, texture, decimate → smooth normals → PEC unwrap → bake base-colour texture → SaveGLB). `objects.json` holds the prompt + metadata for each object; `sheets/<slug>.png` and `workflow-<slug>.json` keep provenance. Files: `models3d/<id>.glb` (glTF 2.0 binary, Y-up, ~1 unit across, POSITION + TEXCOORD_0 + indices, embedded PNG base-colour texture (768–1024px), no external dependencies; normals are computed by the viewer when absent); metadata: [`models-3d.json`](models-3d.json). Viewer: `preview/viewer3d.js` (dependency-free WebGL 1, shared off-screen context, supports UVs + embedded PNG/JPEG textures).

### More

- **Fonts** (`assets/fonts/`): 19 OFL 1.1 families in `assets/fonts/pack-fonts.css` — 3 core kit fonts (Bricolage Grotesque variable, DM Sans variable, JetBrains Mono 500/600) + 16 pack fonts (Manrope, Space Grotesk, Libre Franklin, Playfair Display, Cormorant Garamond, Fraunces, DM Serif Display, Libre Baskerville, Anton, Archivo Black, Bebas Neue, Orbitron, Baloo 2, Fredoka, Press Start 2P, Space Mono).
- **Guides (16)**: [`README.md`](README.md), [`AGENTS.md`](AGENTS.md), [`llms.txt`](llms.txt), [`docs/MCP.md`](docs/MCP.md), [`docs/INSTALL-MCP.md`](docs/INSTALL-MCP.md) (master MCP install prompt), [`docs/AGENT-UI-GUIDE.md`](docs/AGENT-UI-GUIDE.md), [`docs/UI-STYLES.md`](docs/UI-STYLES.md), [`docs/README.md`](docs/README.md) + 150 theme briefs, plus the **Hackathon Kit**: [`docs/HACKATHON-KIT.md`](docs/HACKATHON-KIT.md), [`docs/hackathon/README-TEMPLATE.md`](docs/hackathon/README-TEMPLATE.md), [`PITCH-60S.md`](docs/hackathon/PITCH-60S.md), [`DEMO-VIDEO.md`](docs/hackathon/DEMO-VIDEO.md), [`SUBMISSION-CHECKLIST.md`](docs/hackathon/SUBMISSION-CHECKLIST.md), [`BUILD-TIMELINE.md`](docs/hackathon/BUILD-TIMELINE.md), [`QA-CHECKLIST.md`](docs/hackathon/QA-CHECKLIST.md), [`AGENTS-STARTER.md`](docs/hackathon/AGENTS-STARTER.md).
- **Blocks**: 18 blocks in `blocks/blocks.mjs` → generated `blocks/index.json` + `blocks/blocks.css` (also embedded in `api.json` / `catalog.js`). Edit the source and rebuild; never hand-edit `svg/`, `themes/`, `styles/`, `blocks/index.json`, `catalog.js`.
- **Tools**: `tools/cli.mjs`, `tools/install-mcp.mjs`, `tools/comfy/*` (3D generation pipeline), `tools/studio/*` (Stitch conversion, font localisation, thumbnails), `tools/test/*` (`npm test` + `npm run test:live`), `runtime/mcp-server.mjs`, `tools/serve.mjs`, `tools/stage-site.mjs`, `runtime/customize.mjs`, `preview/viewer3d.js`.
- **Downloads**: [`heysvgs-pack.zip`](heysvgs-pack.zip) (toolkit pack: all SVGs, theme pages + CSS, Stitch Studio pages, hackathon blocks, docs, fonts, runtime/MCP, CLI + ComfyUI tools; the 22 GLBs stay separate so the zip stays small and deployable — grab them from `models3d/<id>.glb`), also published as a release asset at <https://github.com/djalokyt27-ui/heysvgs/releases> (the live Worker redirects `/heysvgs-pack.zip` there), [`api.json`](api.json), [`openapi.json`](openapi.json), [`ui-themes.json`](ui-themes.json), [`models-3d.json`](models-3d.json), [`blocks/index.json`](blocks/index.json), [`mcp.example.json`](mcp.example.json).

---

## Unified API

| Endpoint | Description |
| --- | --- |
| `GET /api` · `GET /api.json` | **Unified catalog** (metadata + SVG source + themes + models + fonts + guides + downloads + endpoints). CORS `*`. |
| `GET /svg/index.json` | SVG manifest (metadata only). |
| `GET /ui-themes.json` | UI themes index + kit description. |
| `GET /models-3d.json` | 3D models index. |
| `GET /openapi.json` | OpenAPI 3.1 spec for all endpoints (including `/mcp`). |
| `POST /mcp` · `GET /mcp` | MCP endpoint (JSON-RPC 2.0 over HTTP) / endpoint info. |
| `GET /svg/<category>/<id>.svg` · `/styles/<slug>.html` · `/themes/<slug>.css` · `/models3d/<id>.glb` | Raw files. |
| `GET /studio/<slug>/index.html` · `/studio/studio.json` | Stitch Studio pages + manifest. |
| `GET /fonts/index.json` · `GET /fonts.html` | Web Font Library: 3,643-family metadata catalog + interactive live-preview / page-mockup / prompt page. |
| `GET /blocks/index.json` · `/blocks/blocks.css` | 18 hackathon blocks (HTML) + shared theme-aware CSS. |
| `GET /docs/HACKATHON-KIT.md` · `/docs/hackathon/<file>` | Hackathon playbook + 7 templates. |
| `GET /heysvgs-pack.zip` | Complete pack download. |

The catalog top level has `counts` (`svgs`, `uiThemes`, `models3d`, `fonts`, `guides`, `blocks`, `categories`, `totalResources`, plus `webFonts` and `webFontSources` for the external-catalog font library), `resourceTypes` (svgs, ui-themes, web-fonts, models-3d, more), `endpoints`, `tokens`, `hpTokens`, `themeTokens`, `palettes`, `categories`, `items` (SVGs with `svg` source), `uiThemes` (alias `styles`), `studio`, `blocks`, `hackathon`, `webFonts` (count, sources, endpoint, page), `models3d`, `fonts` (19 bundled, with `files`, `urls`, `stack`, `group`), `guides`, `downloads`, `mcp`, `zip`. Serverless/static hosts: the catalog is also a plain file (`api.json`), so it works on any static host; `tools/serve.mjs`, the Cloudflare Worker and the Vercel function add CORS + `/mcp`.

---

## Design tokens

### SVGs — HeySVGs `--svg-*`

| Token | CSS variable | Purpose |
| --- | --- | --- |
| `primary` | `--svg-primary` | Main brand / body colour. |
| `secondary` | `--svg-secondary` | Supporting tint for panels and highlights. |
| `accent` | `--svg-accent` | High-contrast pop colour for badges, stars, glows, CTAs. |
| `ink` | `--svg-ink` | Outlines, icon strokes, text and dark details. |
| `surface` | `--svg-surface` | Soft background / backdrop tint. |
| `speed` | `--svg-speed` | Animation duration multiplier: `1` normal, `0.5` twice as fast, `2` half speed. |

### SVGs — Hackpack `--hp-*` + `currentColor`

| Token | CSS variable | Purpose |
| --- | --- | --- |
| `accent`, `accent-2`, `accent-3` | `--hp-accent*` | Primary, warm secondary and tertiary pop accents. |
| `ink`, `surface` | `--hp-ink`, `--hp-surface` | Outlines/faces and light fills. |
| `sky`, `pink`, `yellow`, `mint`, `lilac` | `--hp-*` | Decorative palette fills. |
| `color` | CSS `color` | Hackpack icons draw with `stroke="currentColor"` — set `color`. |

### UI themes — `--k-*`

`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`.

Each asset's `tokens` / `hpTokens` array in `svg/index.json` lists exactly what it references. Target one asset: `[data-svg="btn-arrow-violet"] { --svg-primary: #10B981; --svg-speed: .8; }`. CSS variables do not cross the `<img>` boundary — inline the SVG when customising; SMIL animations still play in `<img>`.

**Palettes** (`svg/tokens.json` → `palettes`): `indigo`, `coral`, `mint`, `sun`, `sky`, `grape`, `lime`, `slate`, `rose`, `ocean`, `candy`, `forest`, `midnight`, `fire`.

---

## Repository layout

```
svg/                    3,221 generated SVG files + index.json manifest + tokens.json
models3d/               22 ComfyUI-generated textured GLB models (glTF 2.0 binary)
styles/                 150 UI theme showcase pages + kit.css, kit.js, site.css, designs.css
themes/                 150 theme token CSS files + all-themes.css
studio/                 Stitch Studio — studio.json + <slug>/index.html + style.css + assets/ + thumb.jpg (10 Google Stitch designs)
blocks/                 hackathon page blocks — source blocks.mjs + blocks.css → index.json (18 blocks + starter landing)
fonts/                  Web Font Library catalog — index.json metadata for 3,643 families from 4 official sources (no font binaries)
docs/                   MCP.md, INSTALL-MCP.md, FONT-LIBRARY.md, HACKATHON-KIT.md, hackathon/*.md (7 templates), AGENT-UI-GUIDE.md, UI-STYLES.md, README.md, styles/<slug>.md (150 briefs)
assets/fonts/           19 bundled OFL fonts (3 core + 16 pack) + pack-fonts.css
fonts.html · fonts.css · fonts.js   FONT LIBRARY — live previews for 3,643 real free fonts, 13 page roles, full page preview dialog, CSS snippets + agent hand-off prompt
index.html · site.css · site.js   MAIN SITE — Hackpack-designed gallery (hero, library, 3D models, UI styles, Stitch Studio, blocks studio, fonts, hackathon kit, toolkit, API+MCP, edit guide, inspect dialog, ⌘K palette)
catalog.js              generated site catalog (3,221 SVGs + 22 3D models + 150 styles + 30 Stitch Studio designs + 18 blocks + blocks CSS + 19 bundled fonts + webFonts summary + 8 hackathon docs, model URLs not base64) consumed by site.js
preview/                secondary dark workbench: index.html, styles.css, app.js, viewer3d.js (shared 3D viewer), generated inline-data.js
runtime/                customize.mjs (token helper), mcp-core.mjs (transport-agnostic MCP), mcp-server.mjs (stdio)
tools/                  build.mjs, cli.mjs, install-mcp.mjs, serve.mjs, stage-site.mjs, qa-sheet.mjs, qa-pick.mjs
  comfy/                ComfyUI 3D pipeline: objects.json (22 objects), sheets.mjs, build3d.mjs, models.mjs, sheets/, workflow-*.json
  lib/                  core, shapes, ui-helpers, validator, zip writer, hackpack sync
  gen/                  HeySVGs generators (incl. extra.mjs, extra2.mjs, extra3.mjs, devices.mjs), Hackpack import
  fonts/                build-font-catalog.mjs — refresh fonts/index.json from Google Fonts, Fontsource, Fontshare, Font Library
hackpack-full/          upstream Hackpack source pack (generators, style sources, docs)
cloudflare/worker.mjs   Cloudflare Worker: static assets + CORS /api + /mcp
api/mcp.mjs             Vercel serverless function: /mcp via rewrite
api.json                unified catalog (with SVG source)
ui-themes.json · models-3d.json · openapi.json · mcp.example.json
heysvgs-pack.zip        downloadable toolkit pack (SVGs, themes, docs, fonts, runtime, tools, preview; 3D GLBs stay separate in models3d/)
wrangler.jsonc · vercel.json
favicon.svg · README.md · AGENTS.md · llms.txt · LICENSE · package.json
```

## Build, QA & authoring

```bash
node tools/build.mjs        # regenerates SVGs, theme CSS, indexes, catalog.js, workbench data, zip; indexes the ComfyUI GLBs in models3d/
node tools/serve.mjs        # main site + /preview/ + /api + /mcp on :4173
node tools/stage-site.mjs   # copy the deployable site into dist/
node runtime/mcp-server.mjs --selftest
```

Build fails loudly on duplicate ids, malformed markup, unbalanced CSS braces, external URLs, dangling `url(#…)`, undeclared/unused tokens, bad path data, `NaN`/`undefined` geometry, missing theme pages/briefs and invalid GLB headers; it also validates that all 18 blocks exist and all 19 fonts/assets resolve.

- **HeySVGs assets**: `tools/gen/*.mjs` (register builders in `tools/gen/all.mjs`).
- **UI style pack & layouts**: 102 new categorized styles live in `hackpack-full/scripts/lib/styles-pack.mjs` (categories in `style-categories.mjs`); the quality pass over the original 48 lives in `styles-polish.mjs`; layout families + variant assignment live in `style-designs.mjs` with CSS in `hackpack-full/styles/designs.css` (synced to `styles/designs.css`). Rebuild with `node hackpack-full/scripts/build-style-sites.mjs`, `node hackpack-full/scripts/build-docs.mjs`, `node tools/build.mjs`.
- **Hackpack assets/themes**: `hackpack-full/` → `node hackpack-full/scripts/build.mjs` → `node tools/build.mjs` (imports as `hp-*` categories, re-prefixes ids, syncs fonts/docs/style pages via `tools/lib/hackpack-resources.mjs`). New UI themes are added in `hackpack-full/scripts/lib/styles-pack.mjs` / `styles-extra.mjs`, then `build-style-sites.mjs`, `build-docs.mjs`, `tools/build.mjs`.
- **3D models**: edit `tools/comfy/objects.json`, run `node tools/comfy/sheets.mjs` (Qwen-Image 2.1 turnaround sheets) then `node tools/comfy/build3d.mjs` (Pixal3D/TRELLIS.2 → `models3d/model-<slug>.glb`) with ComfyUI running at `http://127.0.0.1:8188`; `node tools/build.mjs` picks up the GLBs automatically.
- **Visual QA**: `node tools/qa-sheet.mjs <category|all> [cols] [cellPx] out.html [from] [to]`; headless Chrome screenshots; gallery CDP checks.
- **Hackathon blocks**: edit `blocks/blocks.mjs` (18 blocks: id, name, category, desc, tags, html) or `blocks/blocks.css` (theme-aware via `--k-*` + `data-btn` / `data-pattern` / `data-type`), then `node tools/build.mjs` regenerates `blocks/index.json`, `api.json`, `catalog.js` and the zip. The Blocks studio, Theme Studio preview and exports all read from those files.
- **Hackathon docs**: edit `docs/HACKATHON-KIT.md` or `docs/hackathon/*.md`; the build embeds them into `api.json` (`hackathon`) and `catalog.js` (`#hackathon` cards). Keep [README.md](README.md), [AGENTS.md](AGENTS.md), [llms.txt](llms.txt), [docs/MCP.md](docs/MCP.md) and `masterInstallPrompt()` in `site.js` in sync with counts/tools.
- **Fonts & pairings**: font files and `@font-face` rules live in `assets/fonts/` (`pack-fonts.css`); metadata stacks/steps live in `hackpack-full/scripts/lib/style-signatures.mjs` (`PACK_FONTS`, `PACK_FONT_META`) and are picked up by `tools/build.mjs` into `api.fonts` and `catalog.fonts`. Curated pairings are `V36_PAIRINGS` in `site.js`.
- **Web Font Library**: refresh metadata with `node tools/fonts/build-font-catalog.mjs` (fetches Google Fonts, Fontsource, Fontshare and Font Library; writes `fonts/index.json`; no font binaries stored), then `node tools/build.mjs`. The page (`fonts.html` + `fonts.css` + `fonts.js`) loads that catalog and streams real webfonts from each source's official CSS endpoint. MCP tools `search_fonts` / `get_font` read the same file lazily. See [`docs/FONT-LIBRARY.md`](docs/FONT-LIBRARY.md).

## Deployment

| Target | Config | Command |
| --- | --- | --- |
| **Cloudflare Workers** (static + `/api` + `/mcp`) | `wrangler.jsonc`, `cloudflare/worker.mjs` | **Deployed:** <https://ui.djalokyt27.workers.dev>. To redeploy: `npm run deploy:cloudflare` (`build` + `stage` + `wrangler deploy`; add `--temporary` for a no-login preview or `npx wrangler login` once for your own account). |
| **Vercel** (static + `/api` + `/mcp` serverless) | `vercel.json`, `api/mcp.mjs` | `npx vercel login` once, then `npx vercel deploy --prod` (build command = `node tools/build.mjs && node tools/stage-site.mjs`). |
| **Any static host** | contents of `dist/` | Upload `dist/`; everything except the `/api` alias and HTTP `/mcp` is plain static (stdio MCP works locally). |

After deploying, set the MCP client config to `{ "type": "http", "url": "https://<your-domain>/mcp" }` and verify with `curl https://<your-domain>/mcp` and `curl https://<your-domain>/api`.

## Notes for production use

- **Inline vs `<img>`:** all SVGs work as `<img>`; inline when you need token overrides, hover/state control or `prefers-reduced-motion` handling. Pause CSS with `svg * { animation-play-state: paused !important; }`, SMIL with `svg.pauseAnimations()`.
- **Namespaced ids:** every SVG id, class and `@keyframes` name is prefixed with the asset id (`char-astro-coral-…`, `hp-ill-launch-day-…`), so inlining different assets is collision-free. Avoid inlining the same asset twice (duplicate `url(#…)` ids).
- **Accessibility:** SVGs have `role="img"` + `aria-labelledby` → `<title>`/`<desc>`; the gallery is keyboard operable, has a skip link and respects `prefers-reduced-motion`.
- **3D models:** GLB files are self-contained (the base-colour texture is embedded in the binary chunk). The built-in viewer computes smooth normals when a GLB omits them, so any glTF 2.0 loader works; scale/rotate freely.

## Credits & license

- HeySVGs artwork, 3D models, gallery and tooling: MIT — see [LICENSE](LICENSE).
- Hackpack collection (SVGs, the 36 original themes, guides), the extended UI style pack (114 additional themes) and bundled fonts (Bricolage Grotesque, DM Sans, JetBrains Mono — SIL Open Font License 1.1) are included from the upstream `hackpack-full/` pack.
- 3D models were generated locally with ComfyUI (Qwen-Image 2.1, Pixal3D, TRELLIS.2, BiRefNet, DINOv3).
