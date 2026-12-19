# Hour-by-hour build timeline (24h & 48h)

The goal is not to finish everything — it’s to have **one polished, working demo path** plus a clear pitch, with sleep and a 2-hour submission buffer. Adapt the blocks to your hackathon length.

## 24-hour hackathon

| Time | Phase | Goal | Output |
| --- | --- | --- | --- |
| 0:00–0:45 | Team + idea | Pick a specific user + painful task. Brainstorm 3 ideas, score on feasibility/demo wow/sponsor fit. | One-sentence problem + product name |
| 0:45–1:30 | Scope the demo | Define the **golden path**: input → processing → result. Write the 3 user steps on a shared doc. | 3-step demo flow + stack choice |
| 1:30–3:30 | Skeleton + landing page | Repo setup, pick a UI style + Starter landing block, deploy a hello-world live URL early. | Live landing page with favicon + title |
| 3:30–8:30 | Build core feature | Implement the backend/API + frontend happy path. Fake non-essential extras. Commit working increments. | End-to-end flow works locally |
| 8:30–9:30 | Deploy v1 | Put the real app on hosting, connect env vars, test in incognito. Share URL with team. | Public live demo v1 |
| 9:30–10:00 | Eat / short break | Step away from the screen. | — |
| 10:00–13:00 | Polish + second feature | Improve result UI, loading/empty/error states, add one small secondary feature or export/share. | Demo looks finished; one extra highlight |
| 13:00–14:30 | Sleep (or 90-min nap) | Rest matters for demo-day bugs. | — |
| 14:30–16:30 | Content + assets | Final copy, screenshots, favicon/OG image, device mockup, README from template, team slide. | README, 3–5 screenshots, OG image |
| 16:30–18:00 | Record demo video | Script from the 60s pitch, record narration, record the flow, edit + captions, upload. | 60–90s video link |
| 18:00–19:30 | Practice pitch + hard freeze | Run the demo 3× on the live URL. Cut any unstable feature. Fix only demo-path bugs. | Stable demo + timed pitch |
| 19:30–21:00 | Buffer + accessibility | Mobile check, favicon, 404, console errors, alt text, contrast, slow network check. | QA checklist ticked |
| 21:00–22:00 | Submit + buffer | Fill submission form early, verify all links logged out, then refine text if time remains. | Submitted project (2h early) |
| 22:00–24:00 | Optional polish / rest | Small copy/UI tweaks only if the live URL stays healthy; otherwise rest. | — |

## 48-hour hackathon

| Window | Focus | Milestones |
| --- | --- | --- |
| **Day 1 · first 4h** | Idea, scope, skeleton, live deploy | Golden path defined, repo + landing page live |
| **Day 1 · hours 4–12** | Build core end-to-end | Backend/API + main UI wired, first working result visible |
| **Day 1 · hours 12–18** | Second feature + data | One extra user value (e.g. chat, export, history, auth), seed data or demo mode |
| **Day 1 · hours 18–24** | Deploy v2, sleep | Live v2 with everything on the golden path; rest |
| **Day 2 · hours 24–30** | UX polish + test matrix | Empty/loading/error states, keyboard/focus, mobile layout, 404, favicon |
| **Day 2 · hours 30–36** | Story assets + README | Final copy, OG card, screenshots, demo video recorded, README complete |
| **Day 2 · hours 36–42** | Mock judging + freeze | Present to a friend in 60s, fix confusing points, feature freeze |
| **Day 2 · hours 42–46** | Submit + buffer | Submission form complete, all links tested logged out |
| **Day 2 · last 2h** | Rest / light polish | No risky refactors; only copy/visual tweaks verified on live |

## Scope-cut rules (when you are behind)

Cut in this order:

1. **Nice-to-have settings/toggles** — hide them, don’t ship broken controls.
2. **Authentication** — use a single shared demo account or local-only state; add a “demo mode” banner.
3. **Payments/emails** — replace with a confirmation screen or toast.
4. **Second/third integrations** — keep the one that aligns with a sponsor prize and works reliably.
5. **Custom illustrations/3D** — use a free asset from the library instead of building from scratch.
6. **Real-time/multiplayer** — replace with polling or a refresh button.

**Never cut:** the core result view, error/empty states on the demo path, the README, the video, or submitting early.

## Team roles for 3–4 people

| Role | Owns | Checks |
| --- | --- | --- |
| **Builder / backend** | Core algorithm, API, data, deploy | Happy path works on live URL; secrets safe |
| **Builder / frontend** | UI style, blocks, interactive states | Every button does something; mobile layout works |
| **Designer / content** | Copy, assets, OG card, screenshots, favicon | Hierarchy clear; README reads well |
| **Pitcher / PM** | Scope, pitch script, video, submission form, QA | Timed 60s pitch; submission submitted at T-2h |

For solo or 2-person teams: block 45 minutes for the pitch/video/README on a timer — do not leave them for the last 20 minutes.

## Definition of done (checklist)

- [ ] Live URL works in incognito, on desktop and mobile.
- [ ] One clear core flow works end-to-end with visible result.
- [ ] Landing page uses one consistent UI style with favicon + title + OG image.
- [ ] README filled from the template, no secrets, public repo.
- [ ] 60–90s demo video uploaded and plays logged out.
- [ ] Submission form complete with team, track and “Built with” tags.
- [ ] Submitted at least 1–2 hours before the deadline.
