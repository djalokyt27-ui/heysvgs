# Install the HeySVGs MCP server — master prompt for AI agents

Copy the prompt below and paste it into your AI coding agent (Claude Code, Codex, Cursor, OpenCode, Windsurf, Cline, Claude Desktop with a terminal tool, …). It tells the agent how to connect to the hosted HeySVGs MCP server, register it in its own client config, verify every tool works, and start using the library.

- Hosted MCP endpoint: `https://ui.djalokyt27.workers.dev/mcp` (Streamable HTTP, JSON-RPC 2.0, CORS enabled; permanent Cloudflare Workers deployment named `ui` — redeploy in place with `node tools/build.mjs && node tools/stage-site.mjs && npx wrangler@4 deploy`)
- Hosted catalog: `https://ui.djalokyt27.workers.dev/api`
- Machine-readable overview for agents: `https://ui.djalokyt27.workers.dev/llms.txt`
- One-command installer + verifier (in this repo): `node tools/install-mcp.mjs --check`

---

## The master prompt (copy everything in the block)

```text
You are installing the HeySVGs design-resource MCP server for me so that you can use it in this session and in future sessions.

CONTEXT
- HeySVGs is a design library hosted at https://ui.djalokyt27.workers.dev with 1,200 editable SVGs, 180 UI styles (150 token-driven UI theme labs, each with its own layout, bundled typeface pairing, button treatment and surface pattern + 30 full-page Stitch Studio designs crafted in Google Stitch), 22 ComfyUI-generated textured 3D models (GLB: model-folder, model-rocket, model-cart, model-envelope, model-shield, model-lightbulb, model-bell, model-trophy, model-chat, model-gift, model-coffee, model-cloud, model-smartphone, model-laptop, model-headphones, model-gamepad, model-camera, model-smartwatch, model-creditcard, model-padlock, model-globe, model-crown), 18 copy-paste theme-aware hackathon page blocks (starter landing included), 19 bundled OFL fonts, a Web Font Library of 3,643 unique free font families from Google Fonts, Fontsource, Fontshare and Font Library (live preview page: https://ui.djalokyt27.workers.dev/fonts.html — real webfonts streamed from official catalogs, metadata only), the Hackathon Kit playbook + templates (README, 60s pitch, demo video, submission, timeline, QA, AGENTS starter), a unified JSON catalog and a Model Context Protocol (MCP) server.
- MCP endpoint (Streamable HTTP, JSON-RPC 2.0): https://ui.djalokyt27.workers.dev/mcp
- Catalog endpoint: https://ui.djalokyt27.workers.dev/api  (OpenAPI: /openapi.json, agent overview: /llms.txt, docs: /docs/MCP.md, font catalog: /fonts/index.json)
- If I gave you a different base URL, replace https://ui.djalokyt27.workers.dev with it everywhere below.
- The server exposes 12 tools: list_resources, search_assets (types: all, svgs, ui-themes, studio, blocks, 3d-models, fonts, guides), get_svg, customize_svg, get_ui_theme, get_studio_design, get_block, get_3d_model, search_fonts (the 3,643-family Web Font Library: query, source, category, license, variable, sort, limit, offset), get_font (metadata, source links, preview CSS URLs, embed snippet + agent prompt), list_palettes, get_guide. It also exposes 229 resources (heysvgs://svg/{id}, heysvgs://theme/{slug}, heysvgs://studio/{slug}, heysvgs://font/{id} template, heysvgs://model/{id}, heysvgs://guide/{id}, heysvgs://catalog) and 3 prompts (use-svg, build-ui-theme, use-3d-model).

DO THESE STEPS IN ORDER AND SHOW ME THE EVIDENCE FOR EACH ONE

1. Read the docs first.
   - Fetch https://ui.djalokyt27.workers.dev/llms.txt and https://ui.djalokyt27.workers.dev/docs/MCP.md (or GET /api and read its "mcp" field + "endpoints" if you cannot fetch Markdown).
   - Summarise in 3 bullet points what the server offers and how authentication works (it needs none).

2. Check connectivity before changing any config.
   - GET https://ui.djalokyt27.workers.dev/api and confirm it returns JSON with "counts" (svgs, uiThemes, models3d) and "items".
   - GET https://ui.djalokyt27.workers.dev/mcp and confirm it returns JSON transport info.
   - If either fails, report the exact HTTP status/error and stop.

3. Register the MCP server in MY client. Detect which client you are running in and use the matching method (ask me only if you cannot tell):
   - Claude Code: run `claude mcp add --transport http heysvgs https://ui.djalokyt27.workers.dev/mcp` (or create `.mcp.json` in the project root with the JSON below).
   - Cursor: create or merge `.cursor/mcp.json` in the project root:
     { "mcpServers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }
   - VS Code (Copilot Chat / agent mode): create or merge `.vscode/mcp.json`:
     { "servers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }
   - OpenCode: create or merge `opencode.json` in the project root:
     { "$schema": "https://opencode.ai/config.json", "mcp": { "heysvgs": { "type": "remote", "url": "https://ui.djalokyt27.workers.dev/mcp", "enabled": true } } }
   - Codex CLI: add to `~/.codex/config.toml` (or `.codex/config.toml` in a trusted project):
     [mcp_servers.heysvgs]
     url = "https://ui.djalokyt27.workers.dev/mcp"
   - Windsurf: merge into `~/.codeium/windsurf/mcp_config.json`:
     { "mcpServers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }
   - Claude Desktop (config file only supports stdio): use the local stdio bridge instead — add to `claude_desktop_config.json`:
     { "mcpServers": { "heysvgs": { "command": "node", "args": ["<ABSOLUTE_PATH_TO_REPO>/runtime/mcp-server.mjs"], "env": { "HEYSVGS_API": "https://ui.djalokyt27.workers.dev/api" } } } }
     If you do not have the repo locally, download https://ui.djalokyt27.workers.dev/heysvgs-pack.zip and unzip it first (the pack includes `runtime/mcp-server.mjs`, all 150 theme labs and the 30 Stitch Studio designs; the 3D GLBs are separate at `/models3d/<id>.glb`). (Alternative: `npx -y mcp-remote https://ui.djalokyt27.workers.dev/mcp`.)
   - If this repo is checked out locally, the fastest path for project-scoped clients is: `node tools/install-mcp.mjs --client cursor --dir .` (or claude-code, vscode, opencode, codex, windsurf, claude-desktop, all). Add `--local` to use the stdio server instead of HTTP, `--dry-run` to preview, `--write` for user-global configs.
   - Merge with existing config — never delete other servers. Back up any file you edit.

4. Verify the MCP server works end to end (do not skip this).
   a) Remote HTTP JSON-RPC. Send POST requests to https://ui.djalokyt27.workers.dev/mcp with headers `Content-Type: application/json` and `Accept: application/json, text/event-stream`:
      - `{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"<your-client>","version":"1.0.0"}}}` → expect a result with protocolVersion, capabilities.tools and serverInfo.name "heysvgs".
      - `{"jsonrpc":"2.0","method":"notifications/initialized"}` (notification, no id).
      - `{"jsonrpc":"2.0","id":2,"method":"tools/list"}` → expect exactly 12 tools (list_resources, search_assets, get_svg, customize_svg, get_ui_theme, get_studio_design, get_block, get_3d_model, search_fonts, get_font, list_palettes, get_guide).
      - `{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"search_assets","arguments":{"query":"rocket","type":"all","limit":3}}}` → expect results from svgs / 3d-models.
      - `{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_3d_model","arguments":{"id":"model-rocket","includeData":false}}}` → expect metadata for the ComfyUI rocket model with a .glb file path.
      - `{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"get_ui_theme","arguments":{"slug":"bento"}}}` → expect tokens (incl. typography vars), signature fonts, button treatment, pattern and a brief.
      - `{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"get_studio_design","arguments":{"slug":"noir-gold"}}}` → expect page `/studio/noir-gold/index.html`, palette and designFamily "Lookbook / Luxury".
      - `{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"search_assets","arguments":{"query":"arcade","type":"studio","limit":3}}}` → expect studio-design results (e.g. Eight Bit Arcade).
      - `{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"get_block","arguments":{"id":"hero","style":"neobrutalist"}}}` → expect HTML, blocks CSS, token CSS and data-style/data-btn/data-pattern/data-type attributes.
      - `{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"get_guide","arguments":{"id":"hackathon-kit"}}}` → expect the Hackathon Kit playbook markdown.
      - `{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"search_fonts","arguments":{"query":"playfair","limit":3}}}` → expect web-font results with ids and previewCssUrl (catalog has 3,643 families).
      - `{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"get_font","arguments":{"id":"playfair-display","context":"hero","text":"Ship it beautifully"}}}` → expect resolved stack, previewCssUrls, embed snippet and agentPrompt; also GET https://ui.djalokyt27.workers.dev/fonts/index.json (count 3,643) and open https://ui.djalokyt27.workers.dev/fonts.html.
   b) If you have the repo locally (or unzipped the pack), also run:
      - `node runtime/mcp-server.mjs --selftest` → expect JSON with `"ok": true` and zero failed checks.
      - `node tools/install-mcp.mjs --check` → expect "ALL CHECKS PASSED" (remote handshake + local stdio selftest).
   c) After registering, restart/reload the MCP client if needed and confirm your own tool list now shows the heysvgs tools. If your client cannot reload mid-session, say so and confirm the config file on disk is valid JSON/TOML.

5. Report to me in a short table: client detected, config file written (path), initialize result, tools/list count, search_assets result count, get_3d_model result, selftest status. If anything failed, include the raw error and the fix you tried; do not pretend it worked.

6. Once verified, use the server. Example first calls:
   - `list_resources({})` to see counts and endpoints.
   - `search_assets({ query: "rocket", type: "all", limit: 8 })` to find assets.
   - `get_svg({ id: "<id>" })` then `customize_svg({ id: "<id>", tokens: { primary: "#0EA5E9", accent: "#F472B6" } })` for brand colours.
   - `get_ui_theme({ slug: "bento" })` (150 theme labs: neobrutalist, glass, terminal, bento, ios-glass, noir-gold, broadsheet, liquid-glass, eight-bit, …) and follow its brief, layout design, button treatment, pattern and typography tokens.
   - `get_studio_design({ slug: "noir-gold", includeHtml: true })` for one of the 30 full-page Stitch Studio designs, or `search_assets({ query: "arcade", type: "studio" })`.
   - `get_block({ id: "pricing", style: "glass" })` for theme-aware copy-paste hackathon page blocks, or `search_assets({ type: "blocks" })` to list all 18.
   - `get_guide({ id: "hackathon-readme" })` (or hackathon-kit, hackathon-pitch, hackathon-demo, hackathon-submission, hackathon-timeline, hackathon-qa, hackathon-agents) for ready-to-fill hackathon templates.
   - `search_fonts({ query: "display serif", variable: true, limit: 10 })` then `get_font({ id: "playfair-display", context: "hero", text: "Your headline" })` for the 3,643-family Web Font Library — it returns source links, official preview CSS URLs, an embed snippet and a precise typography hand-off prompt for your coding agent. Try fonts live in a real page at https://ui.djalokyt27.workers.dev/fonts.html.
   - `get_3d_model({ id: "model-folder", includeData: true })` for GLB bytes, or link /models3d/model-folder.glb directly (try `model-smartphone.glb` or `model-laptop.glb` for the newest device models).
   RULES WHEN USING THE SERVER: prefer existing HeySVGs assets over inventing new graphics; keep SVG viewBox, title, desc, ids and data-layer names intact; use --svg-* tokens for HeySVGs, --hp-* tokens / currentColor for Hackpack assets, and --k-* tokens with styles/kit.css + styles/kit.js + styles/signatures.css for UI theme labs; mention which asset ids you used.

If the hosted endpoint is down, fall back to the local stdio server: `node runtime/mcp-server.mjs` (uses the local files in this repo) or set `HEYSVGS_API=<base-url>/api` to proxy another deployment. Do not claim the MCP server is installed until steps 2–4 have passed.
```

---

## What the prompt does (for humans)

| Step | What happens | Expected result |
| --- | --- | --- |
| 1 | Agent reads `llms.txt` and `docs/MCP.md` | Knows the 12 tools, 3 prompts, 229 resources, 3,643-font library and auth (none) |
| 2 | `GET /api`, `GET /mcp` | JSON catalog with `counts` and transport info |
| 3 | Writes/merges the client config | One `heysvgs` entry added, other servers untouched |
| 4 | JSON-RPC `initialize` → `tools/list` → `tools/call`, plus `--selftest` / `--check` | 12 tools, search results, model metadata, Stitch Studio design, page block, hackathon guide, font search + `get_font` prompt, `"ok": true` |
| 5 | Report table | Evidence, not assumptions |
| 6 | Real calls | SVGs, themes and GLB models flow into the project |

### Client cheat-sheet

| Client | Where the entry goes | Shape |
| --- | --- | --- |
| Claude Code | `claude mcp add --transport http heysvgs <url>` or `.mcp.json` | `mcpServers.heysvgs = { type: "http", url }` |
| Cursor | `.cursor/mcp.json` | `mcpServers.heysvgs = { type: "http", url }` |
| VS Code | `.vscode/mcp.json` | `servers.heysvgs = { type: "http", url }` |
| OpenCode | `opencode.json` | `mcp.heysvgs = { type: "remote", url, enabled: true }` |
| Codex CLI | `~/.codex/config.toml` or `.codex/config.toml` | `[mcp_servers.heysvgs]` + `url = "..."` |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` | `mcpServers.heysvgs = { type: "http", url }` |
| Claude Desktop | `claude_desktop_config.json` | stdio bridge: `command: node`, `args: [<repo>/runtime/mcp-server.mjs]`, `env.HEYSVGS_API` |

### Automated installer / verifier

```bash
# Verify the hosted MCP server + local stdio server (no config changes)
node tools/install-mcp.mjs --check

# Preview configs for every supported client (writes nothing)
node tools/install-mcp.mjs --client all --dry-run

# Write project configs into ./my-app
node tools/install-mcp.mjs --client cursor,vscode,opencode,claude-code --dir ./my-app

# Use the local stdio server instead of the hosted HTTP endpoint
node tools/install-mcp.mjs --client cursor --dir ./my-app --local

# Touch user-global configs (Claude Desktop / Windsurf) — explicit opt-in
node tools/install-mcp.mjs --client claude-desktop --write
```
