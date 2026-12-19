# AGENTS.md — starter for hackathon teams using AI coding agents

Copy this file to the root of your project and fill in the bracketed parts. It gives Cursor, Claude Code, Codex, OpenCode, Windsurf, Cline and other agent tools the context they need to make consistent changes without breaking your demo.

```markdown
# AGENTS.md — {{PROJECT_NAME}}

## Project
{{PROJECT_NAME}} is a {{ONE_LINE_DESCRIPTION}} built at {{HACKATHON_NAME}} ({{TRACK}}).
Core flow: {{INPUT}} → {{PROCESSING}} → {{RESULT}}.
Golden path (never break this): {{STEP_1}} → {{STEP_2}} → {{STEP_3}}.

## Stack
- Frontend: {{FRONTEND}} ({{DEV_COMMAND}} → {{LOCAL_URL}})
- Backend/API: {{BACKEND}} ({{BACKEND_COMMAND}})
- Data/AI: {{DATABASE_OR_MODEL}}, external APIs: {{SPONSOR_API_OR_NONE}}
- Styling: one UI style from Hackpack × HeySVGs: {{STYLE_NAME}} ({{STYLE_SLUG}})
- Deploy: {{HOSTING}} (`{{DEPLOY_COMMAND}}`)

## Design system
- Use the chosen UI style's tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`, `--k-display`, `--k-body`, `--k-mono`) — don't invent new accent colours.
- Buttons: use `.k-btn` with `.k-btn-primary` / `.k-btn-ghost`; one primary CTA per view.
- Reuse blocks from `blocks/blocks.css` (`.bk-*` classes) before designing new sections from scratch.
- Icons/illustrations: use existing SVGs from the asset library; icons inherit `currentColor`.
- Fonts: only the style's display/body/mono pairing. No new font imports unless explicitly requested.

## Code conventions
- Language/style: {{e.g. TypeScript strict, 2-space indent, functional components}}.
- Keep files small; prefer existing utilities over new dependencies.
- Never edit generated/vendor files: {{LIST_PATHS}}.
- Every new feature must include loading, empty and error states.
- Secrets live in `.env` only; never hardcode keys or print them in logs.

## Commands
- Install: `{{INSTALL_COMMAND}}`
- Dev: `{{DEV_COMMAND}}`
- Test: `{{TEST_COMMAND}}`
- Lint/typecheck: `{{LINT_COMMAND}}`
- Build: `{{BUILD_COMMAND}}`

## Rules for the agent
1. Read this file and the README before editing. Ask only if a requirement is ambiguous.
2. Make the smallest change that completes the request; don't refactor unrelated code.
3. After changes, run the relevant lint/typecheck/test command and report the exact result.
4. Preserve the golden path; if a change could affect it, explain the risk first.
5. Don't add dependencies for tiny utilities; prefer platform APIs.
6. Don't commit, push, deploy or change hosting settings unless explicitly asked.
7. If a command fails, summarize the error and propose a concrete fix — don't claim success without evidence.
8. When finished, list changed files and a one-line summary of each.

## Timeboxing
We are in a {{24h/48h}} hackathon. Prefer a working, polished demo path over new features. If asked for a large feature, propose the smallest shippable slice first.

## Resources
- Asset catalog + UI styles: https://ui.djalokyt27.workers.dev/ (or local `index.html`)
- Agent guide: docs/MCP.md · MCP endpoint: https://ui.djalokyt27.workers.dev/mcp
- Blocks: `blocks/blocks.css` (copy from the Blocks section of the site)
```

## Tool-specific setup notes

### Cursor
- Save the file above as `AGENTS.md` (or `.cursor/rules/project.mdc` with `alwaysApply: true`).
- Optional: add the MCP server in `.cursor/mcp.json`:
  ```json
  { "mcpServers": { "heysvgs": { "type": "http", "url": "https://ui.djalokyt27.workers.dev/mcp" } } }
  ```
- Run `node tools/install-mcp.mjs --client cursor --dir .` from a locally unzipped pack to write it automatically.

### Claude Code
- `AGENTS.md` is read as project context; also add `CLAUDE.md` containing `@AGENTS.md` if you want a single source of truth.
- Add the MCP server: `claude mcp add --transport http heysvgs https://ui.djalokyt27.workers.dev/mcp`

### Codex CLI
- Put this file at the project root as `AGENTS.md`.
- Add MCP config to `~/.codex/config.toml`:
  ```toml
  [mcp_servers.heysvgs]
  url = "https://ui.djalokyt27.workers.dev/mcp"
  ```

### OpenCode
- `AGENTS.md` at the project root is loaded automatically.
- Add remote MCP in `opencode.json`:
  ```json
  { "$schema": "https://opencode.ai/config.json", "mcp": { "heysvgs": { "type": "remote", "url": "https://ui.djalokyt27.workers.dev/mcp", "enabled": true } } }
  ```

### Windsurf
- Keep `AGENTS.md` in the repo root and reference it from `.windsurfrules`: `Follow AGENTS.md in the repository root.`
- MCP config: `~/.codeium/windsurf/mcp_config.json` with the same `mcpServers.heysvgs` object.

## Ready-to-paste agent prompts

**Generate a landing page in our chosen style**
> Use the HeySVGs Blocks section and our chosen style `{{STYLE_SLUG}}`. Build a single `index.html` with navbar, hero, features, stats, pricing, FAQ, CTA and footer. Use the `{{BLOCK_STYLE_OR_TOKENS}}` tokens from the style, keep the copy specific to {{PROJECT_NAME}}, and make sure all sections are responsive at 390px.

**Review our demo for hackathon judges**
> Read AGENTS.md and the README. Act as a hackathon judge. Review the live golden path ({{STEP_1}} → {{STEP_2}} → {{STEP_3}}): list the top 5 issues that would cost us points on working demo, design, clarity and completeness. Prioritize fixes by impact, and fix the top 2 P0/P1 issues in code.

**Write the demo script**
> Using our README and the current app flow, write a 60-second demo video script following docs/hackathon/DEMO-VIDEO.md. Include timestamps, what is on screen, and exact narration. Keep it under 165 words.

## Guardrails for hackathons

- Never let an agent commit `.env`, API keys or personal data. Review `git diff` before committing.
- Don’t let an agent “fix” a failing demo by deleting the feature without telling you — require a summary of what changed.
- After any agent session, run the app yourself and click through the golden path; AI-written code can pass build checks while still missing a loading state or a broken button handler.
- If an agent adds a new library, check bundle size and whether the native platform API would do the job.
