# Submission checklist — finish at T-2 hours, not T-2 minutes

Copy this into your team notes and tick every box before you submit. Most hackathon losses are missing links, private repos or a dead demo — not a weak product.

## T-3 hours — freeze scope

- [ ] Agree on the **one core flow** that works end-to-end. Anything else becomes “coming soon” or a disabled button.
- [ ] Stop adding features. Only fix bugs in the demo path from here.
- [ ] Decide who records the video, who writes the README, who posts the submission.

## T-2 hours — build the submission package

### Links & access

- [ ] **Live demo URL** loads in a fresh incognito window and works on first try (no login required, or provide demo credentials).
- [ ] **Repository** is public (or shared with judges as required) and includes a README, `.env.example` (no real keys), and license.
- [ ] **Demo video** is uploaded (YouTube unlisted / Loom / Drive with public access), 60–90s, 1080p, and plays on mobile.
- [ ] **Team members** are added on the hackathon platform with correct emails and roles.
- [ ] **Track / category / sponsor prizes** selected accurately — you can’t win a prize you didn’t enter.
- [ ] **Devpost / submission form fields** filled: project name, tagline, “Built with” tags, repo URL, demo URL, video URL.

### Media specs

- [ ] **Thumbnail / cover image**: 16:9 (`1200×630` or `1920×1080`), readable project name. Tip: use the **OG Card generator** in the site Tools.
- [ ] **3–5 screenshots**: hero result, core flow, second feature, mobile view, optional architecture sketch.
- [ ] Screenshots are current (match the submitted version), compressed (< 1 MB each) and have descriptive alt text.
- [ ] Video has captions or on-screen text for the key claim and the live URL.

### Write-up

- [ ] **Tagline** is under 10 words and says what it does + for whom.
- [ ] **Inspiration / problem** is specific: one persona, one painful moment, one number if available.
- [ ] **What it does** describes the working flow in 3–5 bullets, not a feature wishlist.
- [ ] **How we built it** names the real stack and sponsor APIs, with one sentence on the hardest technical part.
- [ ] **Challenges** includes one concrete bug/constraint and how you solved it.
- [ ] **Accomplishments** lists 2–3 things that actually work and were non-trivial.
- [ ] **What we learned** is 2–4 honest sentences.
- [ ] **What's next** names a specific next milestone and user segment.
- [ ] **Built with** tags include languages, frameworks, sponsor products, design resources (e.g. **Hackpack × HeySVGs**).

## T-45 minutes — live QA

- [ ] Open the live URL on **desktop and a phone** (or 390px device mode). Check layout doesn’t break.
- [ ] Click every link/button in the demo path. No 404s, no dead `#` links on primary actions, no console errors.
- [ ] Check **favicon**, **page title** and **OG/social preview** (paste the URL into a chat app to see the card).
- [ ] Verify **no secrets** appear in the repo, client bundle, screenshots or video (`git grep -i "api_key\|secret\|sk-"`).
- [ ] Confirm the **demo works with a fresh account / empty localStorage**, and keep a sample-data fallback.
- [ ] Test on venue/phone-hotspot Wi-Fi if possible; have the pre-recorded video open in a tab as backup.
- [ ] Make sure the repo has no `node_modules` or huge build artifacts committed (add `.gitignore`).

## T-15 minutes — submit

- [ ] Submit the project on the platform and screenshot the confirmation page/time.
- [ ] Double-check the video URL opens in a logged-out window (not “request access”).
- [ ] Verify demo credentials in the submission notes are correct (if login is required).
- [ ] Post the live link + repo in your team chat and pin it.
- [ ] Open the **devpost-style submission** once more from the “View project” link to confirm everything renders.

## Data & privacy sanity

- [ ] No real user data, private API keys or personal emails are exposed in the demo or repo.
- [ ] If you use AI-generated images/content, follow the hackathon’s disclosure rules.
- [ ] Respect licenses of open-source libraries and assets (keep a credits section in the README).

## Emergency kit (keep open in tabs)

- Live demo URL and a cached/demo-mode tab
- Uploaded demo video
- Repo page + README preview
- Submission form draft
- Team contact numbers in a group chat
- Charger, hotspot, and a second browser profile (for clean demo login)
