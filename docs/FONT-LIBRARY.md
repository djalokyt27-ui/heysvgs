# HeySVGs Web Font Library

The **Font Library** at [`/fonts.html`](../fonts.html) (linked as **Fonts** in the main navigation) lets anyone type or paste text, choose a real page role, and preview **all 3,643 unique free font families** from four official free/open catalogs — using the **actual webfont files** served by each catalog's own official CSS endpoint. No fonts are copied, faked or re-hosted in this repository or in `heysvgs-pack.zip`.

- **Page:** `/fonts.html` (root static page; also included in `heysvgs-pack.zip`)
- **Catalog JSON:** `/fonts/index.json` (metadata only, ~2.8 MB; ~500 KB gzipped)
- **Refresh script:** `node tools/fonts/build-font-catalog.mjs`
- **MCP tools:** `search_fonts`, `get_font` (+ resource template `heysvgs://font/{id}`)

## Sources (all families included — no artificial cap)

| Source | Families advertised | Merged into library | Official preview endpoint used at runtime |
| --- | ---: | ---: | --- |
| **Google Fonts** | 1,961 | 1,961 | `https://fonts.googleapis.com/css2?family=…&display=swap` |
| **Fontsource** | 2,381 | 2,379 | `https://cdn.jsdelivr.net/fontsource/css/<id>@latest/<weight>.css` |
| **Fontshare** (Indian Type Foundry) | 100 | 100 | `https://api.fontshare.com/v2/css?f[]=<slug>@<weights>&display=swap` |
| **Font Library** | 1,423 (1,388 free/open; 1,381 matched) | 1,381 | `https://fontlibrary.org/face/<slug>` |
| **Unique families** | — | **3,643** | 5,825 source entries; 2,007 families found on 2+ sites; 65 previewed via Fontshare, 418 via Fontsource-only, 1,199 via Font Library-only, 1,961 via Google Fonts. |

Why not 10,000–50,000? The four largest legitimate free/open webfont catalogs that expose real, hotlinkable webfonts add up to **3,643 unique families** (5,825 catalog entries before deduplication). Reaching tens of thousands would require scraping sites whose fonts are proprietary, pirated or not licensed for webfont previews — exactly the "scam / copy-paste" outcome to avoid. The library therefore includes **every family exposed by these four official catalogs** with **no cap**, and excludes Font Library entries marked *Unknown or Proprietary* (plus missing/empty licence records: 35 of 1,423).

## What the page can do

- **Live text previews for every family** — type or paste any text once; all visible cards update instantly. Fonts are lazy-loaded via `IntersectionObserver` as cards scroll into view (6 concurrent CSS loads, on-demand only).
- **13 real page roles** — Hero title, Section heading, Body copy, Button/CTA, Navigation & links, Card title, Pull quote, Logo wordmark, Code/terminal, Poster/event title, Editorial headline, Price/stat figure, Full landing page.
- **Controls** — weight (100–900, resolved to the closest weight the font actually has), size (14–140 px), tracking (−0.06 to +0.20 em), light/dark canvas, sample text up to 600 chars.
- **Filters** — full-text search (name, id, designer, category, licence, source, blurb), category pills, source pills + source cards, licence group, variable-only toggle, favorites (localStorage), sort (popular/relevance, A–Z, Z–A, newest, shuffle).
- **No cap** — 48 cards render per batch; scroll near the bottom or press "Show more fonts" to load the next 48, all the way through the filtered result set. Search/relevance ordering floats exact and prefix name matches first.
- **Full web page preview** — click any card to open an iframe containing a complete responsive sample page (nav, hero/article/pricing/poster/code/quote/etc., feature cards, type specimen, footer) using the real webfont. Switch role, light/dark, desktop/mobile; open the standalone page in a new tab; copy CSS or the agent prompt.
- **Agent hand-off prompt** — every card / preview modal generates a precise, editable prompt containing:
  - family, font id, all source URLs, designers, exact licence, weights/styles/variable status;
  - role/context instructions (what to apply the font to, what stays neutral);
  - exact preview text, size, resolved weight, tracking and theme;
  - copy-ready `<link>`/`@import` + `.font-<id>` CSS snippet for the chosen source;
  - production self-hosting recommendation, download link where available, Fontsource package name;
  - verification checklist (`document.fonts.check(...)`, responsive checks, accessibility, reporting).
- **Master MCP install prompt** — "Copy MCP prompt" in the header, preview dialog and prompt dialog copies the full master prompt from `docs/INSTALL-MCP.md` so an agent can install/verify the HeySVGs MCP server, including `search_fonts` and `get_font`.
- **Shareable URLs** — `fonts.html?font=playfair-display&context=article&text=Design%20is%20how%20it%20works&theme=dark` opens that preview; search/filter/text/context/theme are kept in the query string.
- **Accessibility / performance** — keyboard operable cards (`Enter`/`Space` opens preview), `/` focuses search, focus rings, reduced-motion support, lazy font loading, responsive down to 360 px.

## Catalog format (`fonts/index.json`)

```jsonc
{
  "name": "HeySVGs Web Font Library", "version": "1.0.0", "generated": "ISO date",
  "count": 3643, "sourceEntries": 5825, "multiSource": 2007,
  "sources": [{ "id": "google|fontsource|fontshare|fontlibrary", "name": "...", "url": "...", "families": 1961, "unique": 1961, "preview": "official CSS endpoint" }],
  "categories": [{ "id": "sans-serif|serif|display|handwriting|monospace|slab-serif|blackletter|icons|other", "count": 1263 }],
  "licenseGroups": [{ "id": "ofl|apache|mit|cc|gpl|free|other", "count": 3110 }],
  "fonts": [{
    "id": "inter", "name": "Inter", "category": "sans-serif",
    "license": "OFL-1.1", "licenseName": "SIL Open Font License 1.1", "licenseGroup": "ofl",
    "variable": true, "weights": [100, 200, 300, 400, 500, 600, 700, 800, 900], "styles": ["normal", "italic"],
    "subsets": ["cyrillic", "latin", "latin-ext", "vietnamese"],
    "designers": ["Rasmus Andersson"], "preview": "google", "popularity": 4,
    "added": "2016-10-19", "updated": "2026-12-17", "sourceIds": ["google", "fontsource", "fontlibrary"],
    "sources": [
      { "id": "google", "name": "Inter", "page": "https://fonts.google.com/specimen/Inter", "weights": [...], "range": "100..900", "variable": true },
      { "id": "fontsource", "name": "Inter", "slug": "inter", "page": "https://fontsource.org/fonts/inter", "weights": [...], "variable": true, "license": "OFL-1.1" },
      { "id": "fontlibrary", "name": "Inter", "slug": "inter-ui", "page": "https://fontlibrary.org/en/font/inter-ui/", "weights": [400, 700], "variants": [[400, "InterRegular"], [700, "InterBold"]], "license": "OFL-1.1", "download": "/assets/downloads/…" }
    ],
    "blurb": ""
  }]
}
```

- Families are deduplicated by normalized family name; sources are merged. Display name preference: Google Fonts → Fontsource → Fontshare → Font Library.
- Preview priority: Google Fonts → Fontsource → Fontshare → Font Library (best CORS/weight coverage first).
- `popularity` is the Google Fonts popularity rank (lower is more popular). Licences come from Fontsource's exact SPDX records when available, otherwise Fontshare's licence type or Font Library's licence field.
- Font Library source objects include `variants: [[weight, cssFamily]]` because Font Library's face CSS names each weight family separately (e.g. `OrkneyBold`, `OrkneyRegular`) and declares `font-weight: bold/normal`; the page picks the matching family/weight so the real variant renders.
- Fontsource static fonts may lack a requested weight; the page resolves to the closest available weight and loads that weight's CSS (`/400.css`, `/700.css`, …).

## Refresh

```bash
node tools/fonts/build-font-catalog.mjs            # fetch all four catalogs, fetch Font Library detail metadata, write fonts/index.json
node tools/build.mjs                               # validate catalog, rebuild api.json/openapi.json/catalog.js/zip
```

The build does **not** call the network: `fonts/index.json` is committed so builds and deploys stay deterministic. Re-run the catalog script when you want fresh families/metadata. Font Library detail fetching takes ~1–2 minutes (1,388 family requests at concurrency 10 with retries).

## API

- `GET /fonts/index.json` — full catalog.
- `GET /api` — adds `counts.webFonts`, `counts.webFontSources`, `resourceTypes` entry `web-fonts`, top-level `webFonts` summary (`count`, `sourceEntries`, `sources`, `endpoint`, `page`), and `endpoints.fontLibrary` / `endpoints.fontCatalog`.
- `GET /openapi.json` — documents `/fonts/index.json`, `/fonts.html`, schemas `WebFontCatalog` and `WebFont`, and the `search_fonts` / `get_font` MCP tools.

## MCP tools

### `search_fonts`

```
search_fonts({ query?, source?, category?, license?, variable?, sort?, limit?, offset? })
```

- `source`: `all` | `google` | `fontsource` | `fontshare` | `fontlibrary`
- `category`: `sans-serif` | `serif` | `display` | `handwriting` | `monospace` | `slab-serif` | `blackletter` | `icons` | `other`
- `license`: group (`ofl`, `apache`, `mit`, `cc`, `gpl`, `free`, `other`) or exact licence (`OFL-1.1`)
- `sort`: `relevance` (default with a query; combines match quality + popularity) | `popular` | `name` | `newest`
- `limit` 1–100 (default 24), `offset` ≥ 0.

Returns `{ totalFamilies, matched, offset, limit, returned, hasMore, results[] }` — compact metadata per family including `previewCssUrl`, `page`, `sources`, `license`, `weights`.

### `get_font`

```
get_font({ id | exact family name, context?, text?, weight?, size?, track?, theme?, includePrompt? })
```

Returns the full catalog entry plus:

- `resolved`: `{ family, weight, stack, source }` (closest available weight, real family for Font Library variants)
- `previewCssUrls[]`: official CSS URL(s) — Google Fonts CSS2 (all weights / variable range), Fontsource weight CSS, Fontshare CSS API (all weights) or Font Library face CSS
- `embed`: copy-ready `<link>`/`<style>` HTML snippet with `.font-<id>` class and fallback stack
- `sources[]` with absolute `downloadUrl` for Font Library Zips
- `testerUrl`: `https://ui.djalokyt27.workers.dev/fonts.html?font=<id>`
- `agentPrompt`: the same detailed hand-off prompt as the page, tailored to `context`, `text`, `size`, `weight`, `track`, and `theme`.

Resource template: `heysvgs://font/{id}` returns the `get_font` JSON (including the prompt). `resources/list` count stays 209 (catalog, 150 themes, 30 studio designs, 22 models, 16 guides) — font records are served through `search_fonts`/`get_font` and the template rather than enumerating 3,643 resources.

## Honesty & licensing notes

- Previews are streamed from official sources; if a CDN is unreachable the card is marked `.is-font-error` and links to the source page. Nothing is bundled except metadata and license/source URLs.
- Google Fonts families receive their exact licence from Fontsource's matching package record (all 1,961 Google families are covered by Fontsource's 2,381 packages); Fontshare's `sil_ofl` maps to `OFL-1.1` and `itf_ffl` to `Fontshare FFL`; Font Library licences are normalized (OFL, GPL, LGPL, MIT, Apache, CC, public domain, Bitstream Vera, GUST, Arphic, M+, Freeware, etc.) and unknown/proprietary entries are excluded.
- For production use, self-host the font files from the source page (or use `@fontsource/<id>` on npm) and keep the licence files with your project.
- Fonts are © their respective designers/foundries; HeySVGs claims no ownership over any font.
