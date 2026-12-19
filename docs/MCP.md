# HeySVGs — Unified API & MCP guide

HeySVGs exposes every resource through **one unified JSON API** and a **Model Context Protocol (MCP) server** so AI agents can discover, search, customise and use assets without reading the repository.

- **MCP over stdio (local, works everywhere):** `node runtime/mcp-server.mjs`
- **MCP over HTTP (remote):** `POST /mcp` — available in `node tools/serve.mjs` and the Cloudflare Worker deployment (`cloudflare/worker.mjs`); Vercel deploys it as a serverless function (`api/mcp.mjs`, rewritten from `/mcp`).
- **Unified HTTP API:** `GET /api` (or `/api.json`), CORS enabled.
- **Static indexes:** `/svg/index.json`, `/ui-themes.json`, `/models-3d.json`, `/openapi.json`.

---

## 1. Resource groups

| Group | Count | What | Where |
| --- | ---: | --- | --- |
| **SVGs** (`svgs`) | 1,200 | Animated & editable SVG files in 16 categories — HeySVGs (753, CSS-animated, `--svg-*` tokens) + Hackpack (447, named `data-layer` groups, SMIL, `--hp-*` / `currentColor`). | `svg/<category>/<id>.svg` |
| **UI Themes** (`ui-themes`) | 150 theme labs (+ 30 Stitch Studio pages = 180 UI styles) | Complete token-driven UI theme labs on one shared kit: 14 layout families × 3 structural variants (42 structures), 19 bundled fonts via `--k-display`/`--k-body`/`--k-mono`, 17 button treatments (`data-btn`), 12 surface patterns (`data-pattern`), `--k-*` token set, live 8-component lab page, token CSS file, agent brief. The 30 full-page Stitch Studio designs live in the top-level `studio` array. | `styles/<slug>.html` · `themes/<slug>.css` · `docs/styles/<slug>.md` · `studio/<slug>/index.html` · `/studio/studio.json` · `/ui-themes.json` |
| **Stitch Studio** (`studio`) | 10 | Full-page designs crafted in Google Stitch and converted to self-contained responsive pages (compiled CSS, local images, self-hosted fonts): `broadsheet`, `obsidian-neon`, `noir-gold`, `gummy-bears`, `liquid-glass`, `pottery-studio`, `color-block`, `quiet-white`, `eight-bit`, `forest-mist`. | `studio/<slug>/index.html` · `studio/studio.json` |
| **Blocks** (`blocks`) | 18 | Theme-aware copy-paste hackathon page blocks (`navbar`, `hero`, `features`, `stats`, `pricing`, `testimonials`, `faq`, `cta`, `footer`, `contact`, `login`, `signup`, `dashboard`, `settings`, `chat-ai`, `404`, `empty-state`, `starter-landing`). HTML + shared CSS (`blocks/blocks.css`) that re-themes through `--k-*` tokens, `data-btn`, `data-pattern` and `data-type` for all 150 UI styles. | `blocks/index.json` · `blocks/blocks.css` |
| **Font Library** (`web-fonts`) | 3,643 unique families (5,825 source entries) | Every family from four free/open catalogs — **Google Fonts** (1,961), **Fontsource** (2,379), **Font Library** (1,381; unknown/proprietary excluded), **Fontshare** (100) — deduplicated by family name. Metadata only (`fonts/index.json`); previews stream the real webfont from each source's official CSS endpoint (Google Fonts CSS2, Fontsource/jsDelivr weight CSS, Fontshare CSS API, Font Library face CSS). No cap. | `fonts.html` · `fonts/index.json` · MCP `search_fonts` + `get_font` · `docs/FONT-LIBRARY.md` |
| **3D Models** (`models-3d`) | 22 | ComfyUI-generated, textured glTF 2.0 binary (`.glb`) objects: `model-folder`, `model-rocket`, `model-cart`, `model-envelope`, `model-shield`, `model-lightbulb`, `model-bell`, `model-trophy`, `model-chat`, `model-gift`, `model-coffee`, `model-cloud`, `model-smartphone`, `model-laptop`, `model-headphones`, `model-gamepad`, `model-camera`, `model-smartwatch`, `model-creditcard`, `model-padlock`, `model-globe`, `model-crown` — Y-up, UVs + embedded 768–1024px baked base-colour texture, double-sided. Pipeline: Qwen-Image 2.1 turnaround sheet → Pixal3D multi-view + TRELLIS.2 shape/texture (`tools/comfy/`). | `models3d/<id>.glb` |
| **More** (`more`) | 19 fonts + 16 guides | Bundled OFL fonts (Bricolage Grotesque, DM Sans, JetBrains Mono + 16 pack fonts with curated type pairings), 16 guides (8 core including `docs/INSTALL-MCP.md` + the 8-doc Hackathon Kit: `HACKATHON-KIT.md`, README, pitch, demo video, submission, timeline, QA and AGENTS starter), CLI, MCP installer/verifier (`tools/install-mcp.mjs`), MCP servers, zip download, viewer. | `assets/fonts/`, `docs/`, `docs/hackathon/`, `tools/cli.mjs`, `runtime/`, `heysvgs-pack.zip` |

The main site (`index.html`, served at `/` — the Hackpack-designed gallery) hosts these groups in sections: `#library` (1,200 SVGs, both collections, global search that surfaces matching styles/Stitch Studio designs/blocks/fonts/3D models as clickable chips plus an always-present Web Font Library search chip, inspect dialog with themes, per-token colour pickers, speed slider, SVG code exports JSX/Vue/data URI/CSS mask/minified and PNG download, icon sprite sheet download), `#models` (22 live WebGL textured GLB cards + 3D inspector), `#styles` (one unified UI styles section: category pills across 180 designs, featured Stitch Studio block `#studio` with 30 full-page Google Stitch designs, 150 token-driven theme labs with per-style typography/button mini previews, live preview popup dialogs for both with iframe + swatches + copyable theme CSS / Tailwind), `#blocks` (Blocks studio: pick any of 18 blocks and any of 170 styles, live desktop/mobile preview, copy HTML+CSS or JSX, Tailwind, download starter HTML), `#fonts` (19 bundled font specimens + 6 curated pairings + CTA to the Font Library), `#hackathon` (playbook + 7 templates with one-click markdown copy), `#tools` (Theme Studio token playground, palette & WCAG contrast checker, favicon generator, OG/social card generator, device screenshot mockup composer), `#agents` (API + MCP + CLI with copy buttons, incl. the master install prompt) and `#edit` (editing guide). A `⌘K` command palette jumps to any section, tool, block, style, studio design, font, model, template or the Font Library page.

**Font Library page (`/fonts.html`, linked as “Fonts”):** type/paste any text, choose one of 13 roles (hero, heading, body, button, nav, card, quote, logo, code, poster, article, pricing, landing), adjust weight/size/tracking and light/dark canvas; preview all 3,643 families with real lazy-loaded webfonts; search/filter by source, category, licence group, variable; sort, favorites, batch “Show more” with no cap; open a full **web page preview** dialog (iframe, light/dark, desktop/mobile, role switch, open standalone page); copy a source-accurate CSS/embed snippet or an **agent hand-off prompt** (`buildPrompt`) that specifies family, role, text, weight, tracking, stack, loading code, licence, self-hosting advice and QA checklist; copy the master MCP install prompt. Shareable URL params: `?font=`, `?context=`, `?text=`, `?theme=`, `?q=`, `?source=`, `?category=`, `?size=`, `?weight=`, `?track=`.

---

## 2. Unified HTTP API

### Endpoints

| Endpoint | Description |
| --- | --- |
| `GET /api` · `GET /api.json` | **Unified catalog** (metadata + full SVG source). CORS `*`. |
| `GET /svg/index.json` | SVG manifest (metadata only, no SVG source). |
| `GET /svg/tokens.json` | Token docs + 14 palettes. |
| `GET /ui-themes.json` | 150 UI themes: tokens, fonts, radius, live page, CSS file, brief path + kit description. |
| `GET /models-3d.json` | 22 3D models: dimensions, triangles, vertices, texture/material info, prompt, source, tags, GLB path + pipeline description. |
| `GET /openapi.json` | OpenAPI 3.1 specification for all of the above plus `/mcp`. |
| `POST /mcp` · `GET /mcp` | MCP JSON-RPC 2.0 endpoint / endpoint info. |
| `GET /svg/<category>/<id>.svg` | Raw SVG file. |
| `GET /styles/<slug>.html` | Live UI theme demo page. |
| `GET /studio/<slug>/index.html` · `GET /studio/studio.json` | Stitch Studio: 30 full-page designs crafted in Google Stitch (self-contained HTML + compiled CSS + local assets) and their manifest. |
| `GET /blocks/index.json` · `GET /blocks/blocks.css` | 18 hackathon page blocks with HTML markup + the shared theme-aware stylesheet. |
| `GET /fonts/index.json` · `GET /fonts.html` | Web Font Library: 3,643-family metadata catalog (sources, licences, weights, preview metadata; no font binaries) + interactive live preview / full page mockup / CSS + agent prompt page. |
| `GET /docs/HACKATHON-KIT.md` · `/docs/hackathon/<file>` · `/docs/FONT-LIBRARY.md` | Hackathon playbook, 7 templates and Font Library documentation. |
| `GET /themes/<slug>.css` · `/themes/all-themes.css` | UI theme token CSS. |
| `GET /models3d/<id>.glb` | Raw GLB model (`model/gltf-binary`). |
| `GET /heysvgs-pack.zip` | Downloadable toolkit pack (all SVGs, theme pages + CSS, docs, fonts, runtime/MCP, CLI + ComfyUI tools; 3D GLBs stay separate — `GET /models3d/<id>.glb`). |

### Catalog shape (`/api.json`)

```jsonc
{
  "name": "HeySVGs", "version": "3.6.0",
  "counts": { "svgs": 1200, "uiThemes": 150, "models3d": 22, "fonts": 19, "guides": 16, "blocks": 18, "categories": 16, "totalResources": 1407, "webFonts": 3643, "webFontSources": 5825 },
  "resourceTypes": [ { "id": "svgs", "name": "SVGs", "count": 1200, "subcategories": [...], "endpoints": {...}, "browse": "/#library" }, ... ],
  "endpoints": { "api": "/api", "mcp": "/mcp", "mcpStdio": "node runtime/mcp-server.mjs", ... },
  "tokens": { "primary": { "cssVar": "--svg-primary", ... }, ... },       // HeySVGs --svg-*
  "hpTokens": { "accent": { "cssVar": "--hp-accent", ... }, ... },        // Hackpack --hp-* + color
  "themeTokens": { "--k-bg": "...", ... },                                // UI theme kit
  "palettes": { "indigo": { "primary": "#6366F1", ... }, ... },           // 14 palettes
  "categories": [ { "slug": "characters", "name": "Characters", "collection": "heysvgs", "count": 86 }, { "slug": "devices", "name": "Device Mockups", "collection": "heysvgs", "count": 12 }, ... ],
  "items": [ { "id": "char-astro-coral", "category": "characters", "collection": "heysvgs", "tokens": [...], "hpTokens": [], "layers": [], "motion": "css", "w": 240, "h": 240, "file": "characters/char-astro-coral.svg", "svg": "<svg …>…</svg>" }, ... ],
  "uiThemes": [ { "number": 1, "slug": "neobrutalist", "name": "Neo-brutalist", "category": "bold", "categoryLabel": "Bold & Graphic", "tagline": "...", "description": "...", "colors": {...}, "tokens": { "--k-bg": "#F5F1E2", ... }, "fonts": {...}, "radius": "6px", "url": "styles/neobrutalist.html", "css": "themes/neobrutalist.css", "briefFile": "docs/styles/neobrutalist.md" }, ... ],
  "styleCategories": [ { "id": "os-device", "name": "OS & Device", "count": 16, "description": "..." }, ... ],
  "models3d": [ { "id": "model-folder", "slug": "folder", "name": "Folder", "category": "productivity", "categoryLabel": "Productivity", "desc": "...", "tags": [...], "triangles": 40715, "vertices": 46478, "bounds": [0.99, 0.82, 0.35], "textured": true, "materials": [ { "name": "Baked base-colour texture", "color": "#ffffff", "texture": true, "textureSize": 1024 } ], "file": "models3d/model-folder.glb", "url": "/models3d/model-folder.glb", "bytes": 2662224, "source": "ComfyUI · Qwen-Image 2.1 (turnaround sheet) → Pixal3D multi-view + TRELLIS.2 shape & texture", "prompt": "...", "sheet": "tools/comfy/sheets/folder.png", "workflow": "tools/comfy/workflow-folder.json" }, ... ],
  "blocks": [ { "id": "hero", "name": "Hero", "category": "Hero", "desc": "…", "tags": [...], "html": "<section class=\"bk-…\">…</section>", "preview": "/blocks/blocks.css" }, ... ],
  "hackathon": [ { "id": "hackathon-kit", "title": "Hackathon Kit — …", "file": "docs/HACKATHON-KIT.md", "kind": "guide", "content": "# …" }, ... ],
  "webFonts": { "count": 3643, "sourceEntries": 5825, "multiSource": 2007, "generated": "…", "sources": [ { "id": "google", "name": "Google Fonts", "url": "https://fonts.google.com/", "families": 1961, "unique": 1961, "preview": "…" }, ... ], "categories": [...], "licenseGroups": [...], "endpoint": "/fonts/index.json", "page": "/fonts.html" },
  "fonts": [ { "id": "bricolage-grotesque", "name": "Bricolage Grotesque", "role": "Display …", "weight": "400–800 (variable)", "files": [...], "url": "/assets/fonts/bricolage-grotesque.woff2", "stack": "'Bricolage Grotesque', …", "group": "core", "license": "SIL Open Font License 1.1" }, ... ],
  "guides": [ { "id": "agents", "title": "AGENTS.md — …", "file": "AGENTS.md", "kind": "agent-guide" }, { "id": "install-mcp", "title": "docs/INSTALL-MCP.md — master prompt to install the HeySVGs MCP server", "file": "docs/INSTALL-MCP.md", "kind": "agent-guide" }, { "id": "hackathon-kit", "title": "Hackathon Kit — …", "file": "docs/HACKATHON-KIT.md", "kind": "hackathon-guide" }, ... ],
  "downloads": [ { "id": "pack-zip", "name": "HeySVGs complete pack (.zip)", "file": "heysvgs-pack.zip", "bytes": 1900000 }, ... ],
  "mcp": { "http": "/mcp", "stdio": "node runtime/mcp-server.mjs", "tools": [...], "prompts": [...] },
  "zip": { "file": "heysvgs-pack.zip", "bytes": 0, "files": 1100 }
}
```

Top-level `studio` lists the 30 Stitch Studio full-page designs (`slug`, `name`, `product`, `category`, `designFamily`, `tagline`, `fonts`, `palette`, `url`, `thumb`, `source`, `bytes`); `endpoints.studio` = `/studio/`. Top-level `blocks` lists the 18 page blocks, `hackathon` the 8 Hackathon Kit markdown docs (`content` included), and `webFonts` the summary of the Web Font Library; `endpoints.blocks`, `endpoints.blocksIndex`, `endpoints.hackathon`, `endpoints.fontLibrary`, `endpoints.fontCatalog` point to them. Full font records live in `fonts/index.json` (schema in [`FONT-LIBRARY.md`](FONT-LIBRARY.md)).

Backward-compatible aliases: `styles` = `uiThemes` (with `file` and `brief` fields), top-level `total` = number of SVGs.

---

## 3. MCP server

### Connect a client

**Local (stdio)** — add to your MCP client config (`mcp.json`, `claude_desktop_config.json`, `.mcp.json`, OpenCode/Codex/Cursor MCP settings):

```json
{
  "mcpServers": {
    "heysvgs": {
      "command": "node",
      "args": ["D:/games/heysvgs/runtime/mcp-server.mjs"],
      "env": { "HEYSVGS_ROOT": "D:/games/heysvgs" }
    }
  }
}
```

A ready-made template is in [`mcp.example.json`](../mcp.example.json). The server needs no install and no network. It reads `api.json` by default; set `HEYSVGS_ROOT` to point at the repo folder, or set `HEYSVGS_API=https://your-deployment.example/api` to proxy a remote deployment instead of local files.

**Remote (HTTP)** — any deployment exposing `POST /mcp` (Cloudflare Worker, `tools/serve.mjs`, or Vercel via `api/mcp.mjs`):

```json
{ "mcpServers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }
```

**Master install prompt:** paste the prompt in [`INSTALL-MCP.md`](INSTALL-MCP.md) into any AI agent to have it register, verify and start using the server, or run `node tools/install-mcp.mjs --check` / `node tools/install-mcp.mjs --client cursor --dir .` (clients: `claude-code`, `cursor`, `vscode`, `opencode`, `codex`, `windsurf`, `claude-desktop`, `all`; flags `--local`, `--dry-run`, `--write`, `--json`).

The endpoint speaks JSON-RPC 2.0 over HTTP POST (MCP Streamable HTTP compatible: JSON responses, `202` for notifications, `GET /mcp` returns endpoint info, CORS enabled, supports batches). Protocol versions `2025-06-18`, `2025-03-26` and `2024-11-05` are negotiated in `initialize`.

**Debug helpers:**

```bash
node runtime/mcp-server.mjs --selftest     # in-process protocol self-test (tools, resources, prompts, errors)
node runtime/mcp-server.mjs --list-tools   # print tool schemas as JSON
node runtime/mcp-server.mjs --help
```

### Tools (12)

| Tool | Arguments | Returns |
| --- | --- | --- |
| `list_resources` | — | Overview: resource groups, counts, categories, collections, tokens, palettes, themes, studio, blocks, models, fonts, guides, endpoints, tips. **Call this first.** |
| `search_assets` | `query?`, `type?` (`all` · `svgs` · `ui-themes` · `studio` · `blocks` · `3d-models` · `fonts` · `guides`), `category?`, `collection?` (`heysvgs` · `hackpack`), `tags?[]`, `limit?` (1–50, default 12) | Ranked matches with compact metadata. |
| `get_svg` | `id` | Full metadata + `usage` hint + complete `svg` source. |
| `customize_svg` | `id`, `tokens?` (object), `palette?`, `speed?`, `includeSource?` | `appliedTokens`, `style`, customized `svg`, `notes` (dropped tokens etc.). Token names are auto-mapped: `primary` → `--svg-primary` or `--hp-accent`, `accent-2` → `--hp-accent-2`, `color` → CSS `color`, etc. `palette` accepts the 14 built-in palette names. |
| `get_ui_theme` | `slug` | Tokens (incl. typography vars), signature fonts, button treatment, pattern, layout design + variant, radius, live page, CSS file, kit info, and the full agent brief markdown. |
| `get_studio_design` | `slug` (e.g. `broadsheet`, `noir-gold`, `liquid-glass`, `eight-bit`), `includeHtml?` (default `false`) | Stitch Studio full-page design metadata: product, category, design family, tagline, fonts, palette, live page + thumbnail URLs; with `includeHtml:true` also the standalone HTML source. |
| `get_block` | `id` (e.g. `hero`, `pricing`, `dashboard`, `starter-landing`), `style?` (any UI style slug), `includeCss?` (default `true`) | Block name/category/desc/tags + HTML markup, shared blocks CSS, usage hint; with `style` also that style's font/button/pattern metadata, `tokensCss` token block and ready-made `data-style`/`data-btn`/`data-pattern`/`data-type` attributes. |
| `get_3d_model` | `id` (e.g. `model-folder`, `model-rocket`, `model-smartphone`, `model-laptop`), `includeData?` (default `false`) | Metadata (dimensions, triangles, vertices, texture/material info, source, prompt, tags, URL); with `includeData:true` also `base64` and `dataUri` (`data:model/gltf-binary;base64,...`). |
| `search_fonts` | `query?`, `source?` (`all` · `google` · `fontsource` · `fontshare` · `fontlibrary`), `category?`, `license?` (group or exact), `variable?`, `sort?` (`relevance` · `popular` · `name` · `newest`), `limit?` (1–100, default 24), `offset?` | Search the 3,643-family Web Font Library. Returns `{ totalFamilies, matched, offset, limit, returned, hasMore, results[] }` with compact metadata, source ids, `page` and `previewCssUrl`. |
| `get_font` | `id` (font id or exact family name), `context?` (hero, heading, body, button, nav, card, quote, logo, code, poster, article, pricing, landing), `text?`, `weight?`, `size?`, `track?`, `theme?`, `includePrompt?` | Full font record + `resolved` family/weight/stack + `previewCssUrls[]` (official Google Fonts / Fontsource / Fontshare / Font Library CSS) + copy-ready `embed` snippet + source links/downloads + `testerUrl` (`/fonts.html?font=<id>`) + `agentPrompt` hand-off text. |
| `list_palettes` | — | 14 palettes + all three token-system docs. |
| `get_guide` | `id` (`readme`, `agents`, `llms-txt`, `mcp`, `install-mcp`, `agent-ui-guide`, `ui-styles`, `docs-readme`, `hackathon-kit`, `hackathon-readme`, `hackathon-pitch`, `hackathon-demo`, `hackathon-submission`, `hackathon-timeline`, `hackathon-qa`, `hackathon-agents`, or `theme-<slug>`) | Markdown content. |

### Resources

- `heysvgs://catalog` — overview JSON.
- `heysvgs://svg/{id}` — SVG source (`image/svg+xml`).
- `heysvgs://theme/{slug}` — agent brief markdown + tokens JSON.
- `heysvgs://studio/{slug}` — Stitch Studio full-page design HTML (`text/html`) + metadata JSON.
- `heysvgs://font/{id}` — Web Font Library family JSON from `get_font` (metadata, source links, preview CSS URLs, embed snippet and agent prompt). This is a resource **template**; fonts are enumerated through `search_fonts` / `get_font` and `fonts/index.json`.
- `heysvgs://model/{id}` — GLB as base64 blob (`model/gltf-binary`).
- `heysvgs://guide/{id}` — guide markdown (including `theme-<slug>`).

`resources/list` enumerates the catalog overview, all 150 theme labs, 30 Stitch Studio designs, 22 models and 16 guides (229 resources); `resources/templates/list` exposes the parameterised templates above (including `heysvgs://font/{id}`).

### Prompts

`use-svg` (`need`), `build-ui-theme` (`slug`), `use-3d-model` (`id`) — ready-made user messages that walk an agent through the right tool calls and usage rules.

### Example session (JSON-RPC over HTTP)

```bash
curl -s -X POST http://localhost:4173/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'

curl -s -X POST http://localhost:4173/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_assets","arguments":{"query":"rocket","type":"3d-models"}}}'

curl -s -X POST http://localhost:4173/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"customize_svg","arguments":{"id":"hp-ill-launch-day","palette":"ocean"}}}'
```

Every `tools/call` result contains `content: [{ type: "text", text: "<pretty JSON>" }]` and, for object results, `structuredContent` with the same data for programmatic clients.

---

## 4. CLI equivalents

```bash
node tools/cli.mjs list
node tools/cli.mjs search rocket --collection hackpack --limit 5
node tools/cli.mjs get char-astro-coral --tokens primary=#0EA5E9,accent=#F472B6 --speed 0.8 --out hero.svg
node tools/cli.mjs get hp-ill-launch-day --palette ocean --out launch.svg
node tools/cli.mjs themes                 # 150 UI themes (alias: styles)
node tools/cli.mjs theme neobrutalist     # print theme brief + tokens + CSS
node tools/cli.mjs models                 # 22 ComfyUI 3D models
node tools/cli.mjs model model-folder --out folder.glb
node tools/install-mcp.mjs --check        # verify MCP endpoint + local stdio server
node tools/cli.mjs palettes
node tools/cli.mjs mcp                    # start the stdio MCP server
node tools/cli.mjs api                    # print endpoint summary
```

---

## 5. Deployment

**Live deployment (Cloudflare Workers):** <https://ui.djalokyt27.workers.dev>
- Gallery: <https://ui.djalokyt27.workers.dev/>
- Unified API: <https://ui.djalokyt27.workers.dev/api>
- MCP over HTTP: `https://ui.djalokyt27.workers.dev/mcp` → client config `{ "mcpServers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }`
- Master install prompt: <https://ui.djalokyt27.workers.dev/docs/INSTALL-MCP.md>

| Target | Files | Deploy |
| --- | --- | --- |
| **Cloudflare Workers (full: static + `/api` + `/mcp`)** | `wrangler.jsonc`, `cloudflare/worker.mjs`, `dist/` | `node tools/build.mjs && node tools/stage-site.mjs && npx wrangler deploy` (add `--temporary` to deploy to a no-login preview account, or `npx wrangler login` once for your own account). `run_worker_first` routes `/`, `/api`, `/api.json`, `/mcp` through the worker. |
| **Vercel (static + `/api` + `/mcp` serverless function)** | `vercel.json`, `api/mcp.mjs` | `npx vercel deploy --prod` (build command runs `node tools/build.mjs && node tools/stage-site.mjs`; `api/mcp.mjs` is rewritten from `/mcp`). |
| **Any static host** | contents of `dist/` | Upload `dist/`; `/api.json` etc. are static; `/mcp` HTTP endpoint is only available where the Worker / serverless function / `tools/serve.mjs` runs (stdio MCP still works locally). |

`tools/stage-site.mjs` copies the deployable site (`index.html`, `preview/`, `svg/`, `styles/`, `themes/`, `models3d/`, `docs/`, `assets/`, `runtime/`, `api.json`, indexes, `heysvgs-pack.zip`, …) into `dist/`.
