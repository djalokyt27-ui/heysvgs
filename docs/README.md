# HeySVGs docs

Guides that ship with the bundle (v3.6 — Hackathon Kit). Start with the root [`README.md`](../README.md) for the overview, [`AGENTS.md`](../AGENTS.md) if you are an AI agent working in this repository, or [`MCP.md`](MCP.md) for the unified API + MCP reference.

| Document | What it covers |
| --- | --- |
| [`MCP.md`](MCP.md) | Unified API endpoints, catalog shape, MCP tools/resources/prompts, client configs (stdio + HTTP), CLI equivalents and deployment targets. |
| [`INSTALL-MCP.md`](INSTALL-MCP.md) | **Master install prompt** to paste into any AI agent (Claude Code, Codex, Cursor, OpenCode, …) so it registers, verifies and starts using the HeySVGs MCP server, plus a per-client cheat-sheet and `tools/install-mcp.mjs` usage. |
| [`AGENT-UI-GUIDE.md`](AGENT-UI-GUIDE.md) | How to reproduce or extend any of the 150 UI themes: stack, bundled fonts, the `--k-*` token contract, component classes, `kit.js` behaviours, accessibility and a 5-step replication recipe. |
| [`UI-STYLES.md`](UI-STYLES.md) | Index and comparison of all 150 UI themes (tagline, fonts, radius, accent colours) with links to each live demo and brief. |
| [`FONT-LIBRARY.md`](FONT-LIBRARY.md) | **Web Font Library**: 3,643 families from 4 official free catalogs, how real previews are streamed without re-hosting, catalog schema, page features, MCP `search_fonts` / `get_font`, refresh script and licensing notes. |
| [`HACKATHON-KIT.md`](HACKATHON-KIT.md) | **Hackathon playbook**: 10-step path from idea to submission in 24–48h, judging-rubric map, landing-page copy formulas, scope-cut rules and pre-flight checklist. |
| [`hackathon/README-TEMPLATE.md`](hackathon/README-TEMPLATE.md) · [`PITCH-60S.md`](hackathon/PITCH-60S.md) · [`DEMO-VIDEO.md`](hackathon/DEMO-VIDEO.md) | Fill-in templates: project README, 60-second stage pitch (+ 15s backup and 3-slide backup deck), 60–90s demo video storyboard & shot list. |
| [`hackathon/SUBMISSION-CHECKLIST.md`](hackathon/SUBMISSION-CHECKLIST.md) · [`BUILD-TIMELINE.md`](hackathon/BUILD-TIMELINE.md) · [`QA-CHECKLIST.md`](hackathon/QA-CHECKLIST.md) · [`AGENTS-STARTER.md`](hackathon/AGENTS-STARTER.md) | Templates: submission checklist (T-3h → T-15m), hour-by-hour 24h/48h build timeline, final-hour QA checklist, and an AGENTS.md starter for AI-assisted hackathon teams. |
| [`styles/<slug>.md`](styles/) | One agent brief per theme (150 files): what the style is, tokens, typography, borders/shadows, motion, voice, rules and things to avoid. |

## Related files outside `docs/`

- [`../llms.txt`](../llms.txt) — condensed machine-readable overview of the whole bundle.
- [`../api.json`](../api.json) — unified catalog (1,200 SVGs with source, 150 UI themes, 30 Stitch Studio designs, 18 hackathon blocks, 22 ComfyUI-generated 3D models, 19 bundled fonts, 16 guides incl. Hackathon Kit, `webFonts` summary for the 3,643-family Web Font Library, downloads, endpoints); also served at `/api`.
- [`../fonts.html`](../fonts.html) + [`../fonts/index.json`](../fonts/index.json) — Web Font Library page and metadata catalog (3,643 families from Google Fonts, Fontsource, Fontshare and Font Library; real previews streamed from official sources). See [`FONT-LIBRARY.md`](FONT-LIBRARY.md).
- [`../openapi.json`](../openapi.json) — OpenAPI 3.1 specification.
- [`../svg/index.json`](../svg/index.json) — SVG manifest (no SVG source).
- [`../ui-themes.json`](../ui-themes.json) · [`../models-3d.json`](../models-3d.json) — per-group indexes.
- [`../styles/kit.css`](../styles/kit.css), [`../styles/kit.js`](../styles/kit.js), [`../styles/site.css`](../styles/site.css) — shared UI theme kit.
- [`../themes/all-themes.css`](../themes/all-themes.css) — every theme's token block keyed by `[data-style="<slug>"]`.
- [`../studio/studio.json`](../studio/studio.json) — Stitch Studio catalog: 30 full-page designs crafted in Google Stitch and converted to self-contained static pages at `studio/<slug>/index.html` (compiled CSS, local images).
- [`../blocks/index.json`](../blocks/index.json) + [`../blocks/blocks.css`](../blocks/blocks.css) — 18 theme-aware page blocks with HTML markup + shared stylesheet (source: [`../blocks/blocks.mjs`](../blocks/blocks.mjs)).
- [`../assets/fonts/`](../assets/fonts/) — 19 bundled OFL families (3 core: Bricolage Grotesque, DM Sans, JetBrains Mono + 16 pack fonts) and `pack-fonts.css`. Full metadata/stacks are in `api.fonts` and `catalog.fonts`.

> The Hackpack collection (447 SVGs, theme pages, briefs and fonts; the 12 extra themes live in `hackpack-full/scripts/lib/styles-extra.mjs`) is imported from `hackpack-full/` by `node tools/build.mjs`; copies in `docs/`, `styles/` and `themes/` are regenerated, so edit the source in `hackpack-full/` or the generators in `tools/`, then rebuild.
