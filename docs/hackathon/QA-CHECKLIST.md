# Pre-demo QA checklist

Run this in the final 60 minutes before submitting or presenting. Fix only issues on the demo path; note the rest as “known limitations”.

## 1. Live URL & first load (5 min)

- [ ] Open the live URL in a **fresh incognito window** — no login required, or the demo credentials are documented on the page/form.
- [ ] Page loads within ~3 seconds on a normal connection; no blank screen or stuck spinner.
- [ ] Browser tab has a **real title** and the **favicon** appears (use the Favicon generator if missing).
- [ ] No `localhost` URLs, dev-mode banners, “TODO” text or broken placeholder images are visible.
- [ ] HTTPS works without mixed-content warnings; custom domain (if any) redirects correctly.

## 2. Demo path (10 min)

- [ ] Walk through the **golden path** three times in a row: input → primary CTA → result.
- [ ] Every clickable element on the path does something visible: navigates, opens, copies, toasts, or toggles.
- [ ] No dead `#` links styled as primary buttons. Secondary links can be disabled or labelled “Coming soon”.
- [ ] Loading state appears if the operation takes > 400ms; button disables while submitting to prevent double-submit.
- [ ] **Error state** works: stop the API key / disconnect network / send bad input and verify a readable error message, not a blank screen.
- [ ] **Empty state** works: brand-new account or cleared local storage shows guidance, not an empty table.
- [ ] Refresh during/after the flow doesn’t break the page (or clearly resets to a safe state).
- [ ] Back button and logo/home link lead somewhere useful.
- [ ] Browser console has **zero errors** (warnings are acceptable if explained). Check the Network tab for failed requests (`4xx/5xx` red rows).

## 3. Mobile & responsive (5 min)

- [ ] Test at **390×844** (phone) and **768×1024** (tablet) in DevTools device mode.
- [ ] No horizontal scrollbar/overflow. Text isn’t clipped; buttons are at least 40px tall and comfortably tappable.
- [ ] Navigation is usable: links collapse cleanly, primary CTA stays reachable.
- [ ] Modals/dialogs fit the screen and close via an obvious button.
- [ ] Tables/dashboards scroll horizontally inside their card rather than breaking the page.

## 4. Accessibility quick pass (5 min)

- [ ] Keyboard only: `Tab` reaches all interactive controls in a sensible order, `Enter/Space` activates them, `Esc` closes dialogs.
- [ ] Visible focus ring on buttons, links, inputs (don’t remove outlines without a replacement).
- [ ] Every image/icon that conveys meaning has `alt` or `aria-label`; decorative art is `aria-hidden="true"`.
- [ ] Form inputs have real `<label>`s and helpful placeholders; errors are announced or visibly associated.
- [ ] Body text contrast ≥ 4.5:1, large headings ≥ 3:1 (check with the palette/contrast tool).
- [ ] `prefers-reduced-motion` respected for large animations/looping effects.
- [ ] Page has one clear `h1`, meaningful landmarks (`header`, `main`, `footer`) and a skip link on long pages.

## 5. Performance & reliability (5 min)

- [ ] Large images are compressed (ideally WebP/AVIF under ~300 KB each) and sized close to their display size.
- [ ] Fonts load without a flash of invisible text for too long (`font-display: swap`); don’t load unused font weights.
- [ ] JS bundle isn’t blocking first paint; no huge library imported for one small feature.
- [ ] API calls have timeouts/cancellation and fallback UI on failure.
- [ ] Test on venue Wi-Fi or a phone hotspot; if slow, the page still shows something useful.
- [ ] Keep a cached/demo-mode path or pre-recorded backup if a third-party API is rate-limited.

## 6. SEO, sharing & polish (5 min)

- [ ] `<title>` and `<meta name="description">` are specific to your project.
- [ ] Open Graph / Twitter meta tags set (`og:title`, `og:description`, `og:image` at 1200×630) — paste the URL in a chat app to preview.
- [ ] `robots.txt` and a friendly `404` page exist if you have time; `sitemap.xml` is a bonus.
- [ ] Spelling and capitalization checked on the landing page and key buttons.
- [ ] Remove test users, dummy debug text, broken social links and “Lorem ipsum”.
- [ ] License/credits for third-party assets are in the README.

## 7. Security & repo hygiene (5 min)

- [ ] No API keys, tokens or `.env` files committed; run `git log -p | grep -i "sk-\|api_key\|secret"` or `git grep -i "api_key\|secret"`.
- [ ] `.env.example` lists required variables with placeholder names.
- [ ] `.gitignore` excludes `node_modules/`, `.env`, build caches, OS files.
- [ ] Repo is public (or shared with judges) and the README is rendered correctly on the repo host.
- [ ] No `node_modules/` or large binaries committed (3D GLBs > 10 MB should be hosted/downloaded or linked).
- [ ] CORS is limited to your domains where appropriate; demo rate limits or key restrictions set if using paid APIs.

## 8. Final submission check (5 min)

- [ ] Live URL, repo URL and video URL all open in a **logged-out incognito window**.
- [ ] Submission form has project name, tagline, team, track/category and “Built with” tags.
- [ ] Demo credentials (if any) are in the submission notes and visible on the page.
- [ ] Screenshot the submission confirmation page/time.

## Severity guide (fix or document?)

| Severity | Example | Action |
| --- | --- | --- |
| **P0 — blocks demo/submission** | Live URL down, login broken, form won’t submit, secrets leaked | Fix immediately or switch to backup/fallback. |
| **P1 — visible on demo path** | Button does nothing, error state blank, mobile overflow on hero | Fix before recording/submitting. |
| **P2 — rough polish** | Missing favicon, inconsistent spacing, minor copy typo | Fix if you have > 30 min left. |
| **P3 — nice to have** | Extra pages, animation tweaks, dark mode | Skip; mention under “What’s next”. |
