# Hackathon Kit — how to ship a great project with Hackpack × HeySVGs

A practical playbook for building a hackathon project in 24–48 hours: pick a style, assemble a landing page from blocks, copy icons, write a README that judges understand, record a 60-second demo, and submit on time.

## The 10-step path

1. **Pick a direction (5 min).** Open the [UI styles](../index.html#styles) section and choose one of the 180 designs — 30 full-page Stitch Studio pages or 150 token-driven theme labs. Note its slug (e.g. `noir-gold`, `linear-clean`, `broadsheet`).
2. **Assemble a landing page (15 min).** Open [Blocks](../index.html#blocks), select your style, preview the **Starter landing page** block, then swap in your own copy. Export as HTML, JSX or a downloadable file.
3. **Find your icons & artwork (10 min).** Search the [library](../index.html#library) for mascots, icons, badges, loaders, device mockups and 3D models. Use **Copy JSX**, **data URI**, **CSS mask** or **Download PNG** from any asset dialog. For many icons at once use the **Icon sprite** download.
4. **Set up the app shell.** Use the **Dashboard** or **Settings** blocks if you are building a tool; use **Auth** blocks for sign-in/sign-up; use **Chat AI** for assistant-style projects.
5. **Wire your product.** Keep the demo on a single golden path: one input → one clear result → one export/share action. Fake the rest behind a disabled button or tooltip.
6. **Polish theme + type.** Use the [Theme Studio](../index.html#tools) to tune colours, radius, font pairing, button treatment and surface pattern. Copy CSS, JSON or Tailwind tokens.
7. **Add the details judges notice.** Favicon (use the Favicon tool), an OG image (use the OG Card tool), a device screenshot (use the Device Mockup tool), a branded 404, and a mobile check at 390px.
8. **Write the README (20 min).** Start from [README-TEMPLATE.md](hackathon/README-TEMPLATE.md). Lead with the problem, the result and how to run it; include screenshots and team credits.
9. **Record the demo (20 min).** Follow [DEMO-VIDEO.md](hackathon/DEMO-VIDEO.md) — 60 seconds, screen-first, show the working thing before the slides.
10. **Submit early.** Use [SUBMISSION-CHECKLIST.md](hackathon/SUBMISSION-CHECKLIST.md) at T-2 hours, not T-2 minutes.

## Guides and templates

| File | What it gives you |
| --- | --- |
| [README-TEMPLATE.md](hackathon/README-TEMPLATE.md) | Copy-ready project README: problem, solution, stack, setup, screenshots, team, license. |
| [PITCH-60S.md](hackathon/PITCH-60S.md) | 60-second elevator pitch script + a 3-sentence backup and slide outline. |
| [DEMO-VIDEO.md](hackathon/DEMO-VIDEO.md) | 60–90 second demo storyline, shot list, narration and export checklist. |
| [SUBMISSION-CHECKLIST.md](hackathon/SUBMISSION-CHECKLIST.md) | Devpost-style submission checklist, links, media specs, team and eligibility. |
| [BUILD-TIMELINE.md](hackathon/BUILD-TIMELINE.md) | Hour-by-hour 24h / 48h plan including scope cuts and hard stops. |
| [QA-CHECKLIST.md](hackathon/QA-CHECKLIST.md) | Pre-demo QA: mobile, links, console, accessibility, performance, offline fallbacks. |
| [AGENTS-STARTER.md](hackathon/AGENTS-STARTER.md) | Drop-in `AGENTS.md` + tool rules for teams using Cursor, Claude Code, Codex, OpenCode or Windsurf. |
| [../llms.txt](../llms.txt) + [MCP.md](MCP.md) | Connect any AI agent to the full asset catalog through the MCP server. |

## Judging rubric map (what judges score → what to show)

| Criterion | What judges look for | How to prove it |
| --- | --- | --- |
| **Problem / insight** | A specific user and painful moment | Open the pitch with one concrete person and their workaround today. |
| **Working demo** | The core flow actually works live | Show the real app (not slides) in the first 15 seconds; pre-load data so the first result is instant. |
| **Technical depth** | Real engineering, not just API glue | One slide or README section on architecture, data flow and the hardest bug you fixed. |
| **Design & UX** | Clear hierarchy, consistent UI, looks finished | Use one UI style end-to-end + a custom favicon/OG card; show a mobile screenshot. |
| **Impact / feasibility** | Who uses it next week, how it scales | State one metric you would track and one realistic next customer/user segment. |
| **Use of tools/sponsor APIs** | Genuine integration with sponsor tech | Name the sponsor API, what it does in the flow, and any fallback you built. |
| **Completeness** | README, demo video, submission form ready on time | Submit at T-2h with README, video, live link and repo public. |

## Landing-page copy formulas

- **Hero headline:** outcome + audience, under 9 words. *“Turn scattered notes into a plan that sticks.”*
- **Hero subhead:** how it works in one sentence, 15–24 words. Name the input and the result.
- **Primary CTA:** verb + object, 2–3 words: *Start free*, *Generate plan*, *Run audit*.
- **Feature cards:** title (2–4 words) + one concrete benefit sentence, no adjectives without proof.
- **Stats band:** use real or clearly-labelled pilot numbers; if you have none, show product facts (*Setup 90s*, *Exports to CSV*).
- **FAQ:** answer the top 4 objections: price, data/privacy, how it works, what happens when I’m stuck.
- **Footer:** one-line description + contact email + repo link + “Built at <hackathon>”.

## Pre-flight rules

- One style, everywhere. Don’t mix 3 accent colours from 3 different themes.
- One primary CTA per screen. Secondary actions are ghost buttons or plain links.
- Every button must do something visible (navigate, toggle, toast, copy) — never a dead click in the demo path.
- Keep secrets in `.env` (never commit API keys). Provide a `.env.example` and a demo mode if keys are missing.
- Always have a fallback: cached demo data, a sample CSV, or a "Try sample" button.

## Available in this bundle

- **180 UI styles** with live previews, tokens, 42 layout structures, 19 bundled fonts, 17 button treatments and 12 surface patterns.
- **18 theme-aware page blocks** + starter landing page — copy HTML, JSX or download `.html`.
- **1,200 editable SVGs** with copy as SVG / JSX / data URI / CSS mask / PNG + icon sprite export.
- **22 textured 3D models** (GLB) with a drag-to-rotate viewer and snippet copy.
- **Tools:** Theme Studio, palette & contrast checker, favicon generator, OG card generator, device-frame screenshot mockup.
- **Agent access:** unified JSON API, 10 MCP tools incl. `get_block` and `get_studio_design`, 191+ resources, offline zip.
