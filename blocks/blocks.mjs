// Hackathon page blocks — theme-aware HTML fragments rendered with blocks/blocks.css and the
// selected UI style's tokens, typography, button treatment and surface pattern.
// Imported by tools/build.mjs (catalog.js + api.json) and runtime/mcp-core.mjs (get_block).

const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5L20 6.5"/></svg>';
const spark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>';
const bolt = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/></svg>';
const shield = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>';
const chart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M7 16V9M12 16V5M17 16v-4"/></svg>';
const layers = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5"/></svg>';
const globe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 4 5.8 4 9s-1.4 6.2-4 9c-2.6-2.8-4-5.8-4-9s1.4-6.2 4-9Z"/></svg>';
const chat = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/></svg>';
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"/></svg>';
const xico = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const menu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const logo = '<span class="bk-logo" aria-hidden="true"><svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="currentColor"/><path d="M18.5 5 8 18.2h6.4L13 27l10.5-13.2h-6.4L18.5 5Z" fill="var(--k-bg)"/></svg></span>';

const NAV = `<header class="bk-nav">
  <div class="bk-wrap bk-nav-in">
    <a class="bk-brand" href="#top">${logo}<span><b>Northstar</b><small>AI study planner</small></span></a>
    <nav class="bk-links" aria-label="Primary"><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
    <div class="bk-nav-actions"><a class="bk-btn bk-btn-ghost" href="#login">Sign in</a><a class="bk-btn bk-btn-primary" href="#signup">Get started ${arrow}</a></div>
    <button class="bk-menu" type="button" aria-label="Open menu">${menu}</button>
  </div>
</header>`;

const HERO = `<section class="bk-hero" aria-labelledby="bk-hero-title">
  <div class="bk-wrap bk-hero-grid">
    <div class="bk-hero-copy">
      <p class="bk-eyebrow"><span class="bk-dot" aria-hidden="true"></span>Backed by 2,400 student teams</p>
      <h1 id="bk-hero-title">Turn scattered notes into a <em>plan that actually sticks.</em></h1>
      <p class="bk-lede">Northstar builds a realistic study schedule from your syllabi, then adapts it every day around your energy, deadlines and calendar.</p>
      <form class="bk-signup" action="#" method="post" onsubmit="return false">
        <label class="bk-sr" for="bk-hero-email">Email address</label>
        <input class="bk-input" id="bk-hero-email" type="email" name="email" placeholder="you@university.edu" autocomplete="email" required>
        <button class="bk-btn bk-btn-primary" type="submit">Start free ${arrow}</button>
      </form>
      <p class="bk-fineprint">${check} Free for students · ${check} No credit card · ${check} Exports to Google Calendar</p>
      <dl class="bk-stats-row">
        <div><dt>Avg. grade lift</dt><dd>+18%</dd></div>
        <div><dt>Teams onboarded</dt><dd>2.4k</dd></div>
        <div><dt>Setup time</dt><dd>90s</dd></div>
      </dl>
    </div>
    <div class="bk-hero-art" aria-hidden="true">
      <div class="bk-art-card bk-art-main">
        <div class="bk-art-head"><span class="bk-pill">This week</span><span>82% on track</span></div>
        <div class="bk-art-bars"><i style="--h:46%"></i><i style="--h:72%"></i><i style="--h:58%"></i><i style="--h:91%"></i><i style="--h:64%"></i><i style="--h:86%"></i></div>
        <div class="bk-art-row"><span class="bk-ava">A</span><span><b>Organic chemistry</b><small>3 sessions · 2h 20m</small></span><em>Due Fri</em></div>
        <div class="bk-art-row"><span class="bk-ava">M</span><span><b>Statistics problem set</b><small>2 sessions · 1h 10m</small></span><em>Due Sun</em></div>
      </div>
      <div class="bk-art-card bk-art-float"><span class="bk-float-ico">${spark}</span><span><b>Focus block added</b><small>Today · 4:30–5:15pm</small></span></div>
      <div class="bk-art-card bk-art-mini"><span class="bk-float-ico">${bolt}</span><span><b>+18%</b><small>avg. grade lift</small></span></div>
    </div>
  </div>
</section>`;

const FEATURES = `<section class="bk-section" id="features" aria-labelledby="bk-features-title">
  <div class="bk-wrap">
    <div class="bk-head"><div><p class="bk-kicker">Why teams pick it</p><h2 id="bk-features-title">Everything you need to study <em>smarter.</em></h2></div><p>Four focused tools, one calm workspace. No setup marathon, no spreadsheet upkeep.</p></div>
    <div class="bk-grid bk-grid-4">
      <article class="bk-card"><span class="bk-ico">${spark}</span><h3>Smart plan generator</h3><p>Paste a syllabus or upload a PDF and get a balanced day-by-day schedule in seconds.</p></article>
      <article class="bk-card"><span class="bk-ico">${bolt}</span><h3>Adaptive reminders</h3><p>Nudges learn when you actually focus and move sessions instead of guilt-tripping you.</p></article>
      <article class="bk-card"><span class="bk-ico">${chart}</span><h3>Progress insights</h3><p>See mastery per topic and spot weak areas before the exam does.</p></article>
      <article class="bk-card"><span class="bk-ico">${shield}</span><h3>Private by design</h3><p>Your notes stay yours: encrypted at rest, exportable any time, never sold.</p></article>
    </div>
  </div>
</section>`;

const STATS = `<section class="bk-section bk-section-tight" aria-label="Product stats">
  <div class="bk-wrap">
    <div class="bk-stats-band">
      <div><b>2,400+</b><span>student teams</span></div>
      <div><b>18%</b><span>average grade lift</span></div>
      <div><b>90 sec</b><span>to first plan</span></div>
      <div><b>4.9/5</b><span>student rating</span></div>
    </div>
  </div>
</section>`;

const PRICING = `<section class="bk-section" id="pricing" aria-labelledby="bk-pricing-title">
  <div class="bk-wrap">
    <div class="bk-head"><div><p class="bk-kicker">Simple pricing</p><h2 id="bk-pricing-title">Start free. Upgrade when <em>exams hit.</em></h2></div><p>Cancel any time. Student pricing is verified with a school email.</p></div>
    <div class="bk-grid bk-grid-3 bk-pricing-grid">
      <article class="bk-card bk-price"><h3>Starter</h3><p class="bk-price-sub">For one class at a time.</p><p class="bk-money"><b>$0</b><span>/ forever</span></p><ul class="bk-ticks"><li>${check} 1 active course</li><li>${check} Weekly plan generator</li><li>${check} Calendar export</li></ul><a class="bk-btn bk-btn-ghost" href="#signup">Get started</a></article>
      <article class="bk-card bk-price is-featured"><span class="bk-ribbon">Most popular</span><h3>Semester</h3><p class="bk-price-sub">For a full course load.</p><p class="bk-money"><b>$8</b><span>/ month</span></p><ul class="bk-ticks"><li>${check} Unlimited courses</li><li>${check} Adaptive daily replanning</li><li>${check} Focus analytics + grade forecast</li><li>${check} PDF syllabus import</li></ul><a class="bk-btn bk-btn-primary" href="#signup">Start 14-day trial ${arrow}</a></article>
      <article class="bk-card bk-price"><h3>Campus</h3><p class="bk-price-sub">For study groups and societies.</p><p class="bk-money"><b>$24</b><span>/ month</span></p><ul class="bk-ticks"><li>${check} Everything in Semester</li><li>${check} Shared group plans</li><li>${check} Admin dashboard</li><li>${check} Priority support</li></ul><a class="bk-btn bk-btn-ghost" href="#contact">Talk to us</a></article>
    </div>
  </div>
</section>`;

const TESTIMONIAL = `<section class="bk-section" aria-labelledby="bk-quotes-title">
  <div class="bk-wrap">
    <div class="bk-head"><div><p class="bk-kicker">Loved by students</p><h2 id="bk-quotes-title">Less panic. More <em>progress.</em></h2></div></div>
    <div class="bk-grid bk-grid-3">
      <figure class="bk-card bk-quote"><div class="bk-stars" aria-label="5 out of 5">${star}${star}${star}${star}${star}</div><blockquote>“I stopped making to-do lists at midnight. Northstar just tells me what to do next and why.”</blockquote><figcaption><span class="bk-ava">M</span><span><b>Maya Chen</b><small>CS junior · Waterloo</small></span></figcaption></figure>
      <figure class="bk-card bk-quote"><div class="bk-stars" aria-label="5 out of 5">${star}${star}${star}${star}${star}</div><blockquote>“Our whole hackathon team used it during finals week. The shared group plan is genius.”</blockquote><figcaption><span class="bk-ava">D</span><span><b>Diego Ruiz</b><small>Design student · UNAM</small></span></figcaption></figure>
      <figure class="bk-card bk-quote"><div class="bk-stars" aria-label="5 out of 5">${star}${star}${star}${star}${star}</div><blockquote>“It finally respects that I can’t study at 7am. My plan works around my actual energy.”</blockquote><figcaption><span class="bk-ava">S</span><span><b>Sam Okafor</b><small>Pre-med · Imperial</small></span></figcaption></figure>
    </div>
  </div>
</section>`;

const FAQ = `<section class="bk-section" id="faq" aria-labelledby="bk-faq-title">
  <div class="bk-wrap bk-split">
    <div class="bk-split-copy"><p class="bk-kicker">Questions</p><h2 id="bk-faq-title">Everything else you were <em>about to ask.</em></h2><p>Still unsure? Email <a href="mailto:hello@northstar.app">hello@northstar.app</a> — a human replies within a day.</p></div>
    <div class="bk-faq">
      <details open><summary>Is the free plan really free?</summary><p>Yes. One active course, weekly plan generation and calendar export are free forever for students — no credit card required.</p></details>
      <details><summary>How does the plan adapt when I fall behind?</summary><p>Each check-in updates your topic confidence. Northstar reshuffles upcoming sessions and protects deadlines before they become emergencies.</p></details>
      <details><summary>Does it work with Canvas, Moodle or Google Classroom?</summary><p>You can paste a syllabus or upload a PDF. Calendar sync works with Google Calendar, Outlook and Apple Calendar via .ics export.</p></details>
      <details><summary>Can my study group share a plan?</summary><p>The Campus plan adds shared group plans, shared deadlines and an admin view for societies and bootcamps.</p></details>
    </div>
  </div>
</section>`;

const CTA = `<section class="bk-section" aria-labelledby="bk-cta-title">
  <div class="bk-wrap">
    <div class="bk-cta">
      <div><p class="bk-kicker">Ready when you are</p><h2 id="bk-cta-title">Make this semester the <em>calm one.</em></h2><p>Join 2,400+ student teams building better study habits in under two minutes.</p></div>
      <div class="bk-cta-actions"><a class="bk-btn bk-btn-primary" href="#signup">Start free ${arrow}</a><a class="bk-btn bk-btn-ghost" href="#pricing">Compare plans</a></div>
    </div>
  </div>
</section>`;

const FOOTER = `<footer class="bk-footer" id="contact">
  <div class="bk-wrap">
    <div class="bk-footer-grid">
      <div class="bk-footer-brand"><a class="bk-brand" href="#top">${logo}<span><b>Northstar</b><small>Study smarter, calmly.</small></span></a><p>An AI study planner for students and hackathon teams. Built with love, vectors and zero tracking.</p><form class="bk-news" action="#" method="post" onsubmit="return false"><label class="bk-sr" for="bk-news-email">Email for updates</label><input class="bk-input" id="bk-news-email" type="email" placeholder="Email for updates"><button class="bk-btn bk-btn-primary" type="submit">Join</button></form></div>
      <div class="bk-footer-col"><span>Product</span><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="#signup">Get started</a></div>
      <div class="bk-footer-col"><span>Company</span><a href="#top">About</a><a href="#contact">Contact</a><a href="#top">Privacy</a><a href="#top">Terms</a></div>
      <div class="bk-footer-col"><span>Connect</span><a href="#top">GitHub</a><a href="#top">X / Twitter</a><a href="#top">Discord</a><a href="#top">dev.to</a></div>
    </div>
    <div class="bk-footer-bottom"><span>© 2026 Northstar Labs. Demo content for a hackathon project.</span><span>Built with Hackpack × HeySVGs</span></div>
  </div>
</footer>`;

const CONTACT = `<section class="bk-section" aria-labelledby="bk-contact-title">
  <div class="bk-wrap bk-contact-grid">
    <div><p class="bk-kicker">Say hello</p><h2 id="bk-contact-title">Tell us what you’re <em>building.</em></h2><p class="bk-lede">Questions about the Campus plan, a demo or a partnership? We usually reply within one working day.</p><ul class="bk-contact-list"><li><span class="bk-ico">${chat}</span><span><b>Email</b><small>hello@northstar.app</small></span></li><li><span class="bk-ico">${globe}</span><span><b>Office</b><small>Remote-first · teams in 14 countries</small></span></li><li><span class="bk-ico">${heart}</span><span><b>Community</b><small>2,400+ students on Discord</small></span></li></ul></div>
    <form class="bk-card bk-form" action="#" method="post" onsubmit="return false">
      <div class="bk-form-row"><div><label for="bk-c-name">Name</label><input class="bk-input" id="bk-c-name" name="name" placeholder="Alex Rivera" required></div><div><label for="bk-c-email">Email</label><input class="bk-input" id="bk-c-email" name="email" type="email" placeholder="alex@school.edu" required></div></div>
      <div><label for="bk-c-topic">Topic</label><select class="bk-input" id="bk-c-topic" name="topic"><option>Campus plan</option><option>Demo request</option><option>Partnership</option><option>Something else</option></select></div>
      <div><label for="bk-c-msg">Message</label><textarea class="bk-input" id="bk-c-msg" name="message" rows="5" placeholder="Tell us a little about your team and timeline…"></textarea></div>
      <button class="bk-btn bk-btn-primary" type="submit">Send message ${arrow}</button>
    </form>
  </div>
</section>`;

const LOGIN = `<section class="bk-section bk-auth" aria-labelledby="bk-login-title">
  <div class="bk-wrap bk-auth-wrap">
    <div class="bk-auth-side"><a class="bk-brand" href="#top">${logo}<span><b>Northstar</b></span></a><h2>Welcome back. Your plan is <em>waiting.</em></h2><p>Pick up where you left off — your sessions, streaks and notes are synced across devices.</p><div class="bk-quote-mini"><p>“The only planner I’ve kept past week two.”</p><span><span class="bk-ava">M</span> Maya Chen · CS junior</span></div></div>
    <form class="bk-card bk-form bk-auth-card" action="#" method="post" onsubmit="return false">
      <h2 id="bk-login-title">Sign in</h2><p class="bk-form-sub">New here? <a href="#signup">Create a free account</a></p>
      <div class="bk-social"><button class="bk-btn bk-btn-ghost" type="button">Google</button><button class="bk-btn bk-btn-ghost" type="button">GitHub</button></div>
      <div class="bk-or"><span>or continue with email</span></div>
      <div><label for="bk-li-email">Email</label><input class="bk-input" id="bk-li-email" type="email" placeholder="you@university.edu" autocomplete="email" required></div>
      <div><label for="bk-li-pass">Password</label><input class="bk-input" id="bk-li-pass" type="password" placeholder="••••••••" autocomplete="current-password" required></div>
      <div class="bk-form-between"><label class="bk-check"><input type="checkbox" checked> Remember me</label><a href="#top">Forgot password?</a></div>
      <button class="bk-btn bk-btn-primary bk-btn-block" type="submit">Sign in ${arrow}</button>
    </form>
  </div>
</section>`;

const SIGNUP = `<section class="bk-section bk-auth" aria-labelledby="bk-signup-title">
  <div class="bk-wrap bk-auth-wrap">
    <form class="bk-card bk-form bk-auth-card" action="#" method="post" onsubmit="return false" id="signup">
      <h2 id="bk-signup-title">Create your free account</h2><p class="bk-form-sub">Already have one? <a href="#login">Sign in</a></p>
      <div class="bk-social"><button class="bk-btn bk-btn-ghost" type="button">Google</button><button class="bk-btn bk-btn-ghost" type="button">GitHub</button></div>
      <div class="bk-or"><span>or use your email</span></div>
      <div class="bk-form-row"><div><label for="bk-su-name">Full name</label><input class="bk-input" id="bk-su-name" placeholder="Alex Rivera" autocomplete="name" required></div><div><label for="bk-su-school">School</label><input class="bk-input" id="bk-su-school" placeholder="State University"></div></div>
      <div><label for="bk-su-email">Email</label><input class="bk-input" id="bk-su-email" type="email" placeholder="you@university.edu" autocomplete="email" required></div>
      <div><label for="bk-su-pass">Password</label><input class="bk-input" id="bk-su-pass" type="password" placeholder="At least 8 characters" autocomplete="new-password" required></div>
      <label class="bk-check"><input type="checkbox"> I agree to the Terms and Privacy Policy</label>
      <button class="bk-btn bk-btn-primary bk-btn-block" type="submit">Start free ${arrow}</button>
      <p class="bk-fineprint">${check} No credit card · ${check} Cancel any time</p>
    </form>
    <div class="bk-auth-side"><a class="bk-brand" href="#top">${logo}<span><b>Northstar</b></span></a><h2>Your first plan is <em>90 seconds away.</em></h2><ul class="bk-ticks"><li>${check} Unlimited free trial of Semester features</li><li>${check} Import syllabi as PDF or plain text</li><li>${check} Sync to Google, Outlook or Apple Calendar</li><li>${check} Invite your study group when ready</li></ul></div>
  </div>
</section>`;

const DASHBOARD = `<section class="bk-dash" aria-label="Dashboard preview">
  <aside class="bk-dash-side"><a class="bk-brand" href="#top">${logo}<span><b>Northstar</b></span></a><nav class="bk-dash-nav" aria-label="Dashboard"><a class="is-active" href="#top"><span class="bk-ico">${layers}</span>Overview</a><a href="#top"><span class="bk-ico">${chart}</span>Courses</a><a href="#top"><span class="bk-ico">${spark}</span>Study plan</a><a href="#top"><span class="bk-ico">${heart}</span>Focus log</a><a href="#top"><span class="bk-ico">${shield}</span>Settings</a></nav><div class="bk-dash-promo"><b>Semester trial</b><p>12 days left. Keep all features after for $8/mo.</p><a class="bk-btn bk-btn-primary" href="#pricing">Manage plan</a></div></aside>
  <div class="bk-dash-main">
    <header class="bk-dash-top"><div><p class="bk-kicker">Monday · Week 7</p><h2>Good morning, Alex.</h2></div><div class="bk-dash-top-actions"><label class="bk-sr" for="bk-dash-search">Search</label><input class="bk-input" id="bk-dash-search" placeholder="Search courses, notes…"><span class="bk-ava">A</span></div></header>
    <div class="bk-grid bk-grid-4 bk-dash-stats"><article class="bk-card"><span>Study streak</span><b>12 days</b><small>Best: 19 days</small></article><article class="bk-card"><span>Focus this week</span><b>9h 40m</b><small>+2h vs last week</small></article><article class="bk-card"><span>Tasks completed</span><b>31 / 38</b><small>82% on track</small></article><article class="bk-card"><span>Next exam</span><b>6 days</b><small>Organic chemistry</small></article></div>
    <div class="bk-dash-panels">
      <article class="bk-card bk-table-card"><div class="bk-card-head"><h3>Today’s sessions</h3><span class="bk-pill">3 blocks</span></div><table class="bk-table"><thead><tr><th>Course</th><th>Topic</th><th>Time</th><th>Status</th></tr></thead><tbody><tr><td>Organic chemistry</td><td>Reaction mechanisms</td><td>16:30–17:15</td><td><span class="bk-status is-next">Up next</span></td></tr><tr><td>Statistics</td><td>Hypothesis testing</td><td>18:00–18:40</td><td><span class="bk-status">Planned</span></td></tr><tr><td>Design systems</td><td>Layout critique</td><td>20:15–20:45</td><td><span class="bk-status is-done">Done</span></td></tr></tbody></table></article>
      <article class="bk-card bk-chart-card"><div class="bk-card-head"><h3>Weekly focus</h3><span class="bk-pill">8h 10m</span></div><div class="bk-art-bars bk-art-bars-lg"><i style="--h:42%"></i><i style="--h:68%"></i><i style="--h:54%"></i><i style="--h:88%"></i><i style="--h:61%"></i><i style="--h:74%"></i><i style="--h:95%"></i></div><div class="bk-chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></article>
    </div>
  </div>
</section>`;

const SETTINGS = `<section class="bk-section" aria-labelledby="bk-settings-title">
  <div class="bk-wrap">
    <div class="bk-settings-card">
      <aside class="bk-settings-nav" aria-label="Settings sections"><p class="bk-kicker">Settings</p><a class="is-active" href="#bk-settings-title">Profile</a><a href="#bk-settings-title">Study preferences</a><a href="#bk-settings-title">Notifications</a><a href="#bk-settings-title">Integrations</a><a href="#bk-settings-title">Billing</a></aside>
      <div class="bk-settings-main">
        <h2 id="bk-settings-title">Profile &amp; study preferences</h2><p class="bk-lede">Update how Northstar plans your week. Changes apply from tomorrow’s schedule.</p>
        <form class="bk-form" action="#" method="post" onsubmit="return false">
          <div class="bk-form-row"><div><label for="bk-set-name">Full name</label><input class="bk-input" id="bk-set-name" value="Alex Rivera"></div><div><label for="bk-set-email">Email</label><input class="bk-input" id="bk-set-email" type="email" value="alex@university.edu"></div></div>
          <div class="bk-form-row"><div><label for="bk-set-start">Study window starts</label><input class="bk-input" id="bk-set-start" type="time" value="16:00"></div><div><label for="bk-set-length">Preferred session length</label><select class="bk-input" id="bk-set-length"><option>25 minutes</option><option selected>45 minutes</option><option>60 minutes</option></select></div></div>
          <div class="bk-card bk-toggle-row"><span><b>Adaptive daily replanning</b><small>Reschedule sessions automatically when a check-in changes your confidence.</small></span><label class="bk-switch"><input type="checkbox" checked><span></span></label></div>
          <div class="bk-card bk-toggle-row"><span><b>Calendar sync</b><small>Push study blocks to Google Calendar every evening.</small></span><label class="bk-switch"><input type="checkbox" checked><span></span></label></div>
          <div class="bk-card bk-toggle-row"><span><b>Weekly progress email</b><small>A short Sunday summary with your focus hours and next-week plan.</small></span><label class="bk-switch"><input type="checkbox"><span></span></label></div>
          <div class="bk-settings-actions"><button class="bk-btn bk-btn-primary" type="submit">Save changes ${arrow}</button><button class="bk-btn bk-btn-ghost" type="button">Cancel</button></div>
        </form>
      </div>
    </div>
  </div>
</section>`;

const CHAT_AI = `<section class="bk-section" aria-labelledby="bk-chat-title">
  <div class="bk-wrap bk-chat-grid">
    <div><p class="bk-kicker">AI study coach</p><h2 id="bk-chat-title">Ask for a plan in <em>plain English.</em></h2><p class="bk-lede">Describe your week, a tricky topic or a deadline. The coach drafts sessions you can drop straight into your calendar.</p><div class="bk-chat-chips"><button class="bk-btn bk-btn-ghost" type="button">Plan my week</button><button class="bk-btn bk-btn-ghost" type="button">Quiz me on stats</button><button class="bk-btn bk-btn-ghost" type="button">Explain redox reactions</button></div></div>
    <div class="bk-chat-card">
      <header class="bk-chat-head"><span class="bk-ava">${spark}</span><span><b>Northstar Coach</b><small><i class="bk-online" aria-hidden="true"></i>Online · answers in seconds</small></span><span class="bk-pill">Beta</span></header>
      <div class="bk-chat-msgs" role="log" aria-label="Chat messages">
        <div class="bk-msg is-user"><p>I have a chemistry midterm in 6 days and only about 5 hours this week.</p></div>
        <div class="bk-msg is-bot"><p>Got it — let’s protect two 45-minute deep blocks for mechanisms and one for practice questions. I’ll spread them across Tuesday, Thursday and Saturday morning.</p><div class="bk-msg-plan"><span><b>Tue 16:30</b> Reaction mechanisms</span><span><b>Thu 17:00</b> Practice problems</span><span><b>Sat 10:00</b> Mock quiz + review</span></div></div>
      </div>
      <form class="bk-chat-input" action="#" method="post" onsubmit="return false"><label class="bk-sr" for="bk-chat-field">Message the coach</label><input class="bk-input" id="bk-chat-field" placeholder="Ask the coach anything…"><button class="bk-btn bk-btn-primary" type="submit" aria-label="Send message">${arrow}</button></form>
    </div>
  </div>
</section>`;

const NOT_FOUND = `<section class="bk-section bk-404" aria-labelledby="bk-404-title">
  <div class="bk-wrap bk-404-in">
    <p class="bk-code" aria-hidden="true">4<span>0</span>4</p>
    <p class="bk-kicker">Lost in the stacks</p>
    <h1 id="bk-404-title">This page went <em>off-syllabus.</em></h1>
    <p class="bk-lede">The link may be old or mistyped. Let’s get you back to something useful — your plan is still waiting on the home page.</p>
    <div class="bk-404-actions"><a class="bk-btn bk-btn-primary" href="#top">Back to home ${arrow}</a><a class="bk-btn bk-btn-ghost" href="#features">Browse features</a></div>
    <div class="bk-404-links"><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="#contact">Contact support</a></div>
  </div>
</section>`;

const EMPTY_STATE = `<section class="bk-section" aria-labelledby="bk-empty-title">
  <div class="bk-wrap">
    <div class="bk-empty">
      <div class="bk-empty-art" aria-hidden="true"><span class="bk-empty-ring"></span><span class="bk-empty-box">${layers}</span><span class="bk-empty-spark">${spark}</span></div>
      <p class="bk-kicker">No courses yet</p>
      <h2 id="bk-empty-title">Your study plan is waiting for a <em>first course.</em></h2>
      <p class="bk-lede">Add a syllabus or type your course name — Northstar will draft your first week of sessions in under a minute.</p>
      <div class="bk-404-actions"><a class="bk-btn bk-btn-primary" href="#signup">Add a course ${arrow}</a><a class="bk-btn bk-btn-ghost" href="#faq">How it works</a></div>
      <p class="bk-fineprint">${check} Import from PDF · ${check} Sync with your calendar</p>
    </div>
  </div>
</section>`;

export const BLOCKS = [
  { id: 'navbar', name: 'Navbar', category: 'Navigation', desc: 'Responsive header with brand mark, primary links, sign-in and CTA.', tags: ['nav', 'header', 'menu', 'links'], html: NAV },
  { id: 'hero', name: 'Hero with email signup', category: 'Hero', desc: 'Split hero with eyebrow, headline, inline form, proof points, stats and product art.', tags: ['hero', 'landing', 'signup', 'email', 'form', 'stats'], html: HERO },
  { id: 'features', name: 'Feature grid', category: 'Content', desc: 'Section heading plus four icon feature cards in a responsive grid.', tags: ['features', 'cards', 'grid', 'icons'], html: FEATURES },
  { id: 'stats', name: 'Stats band', category: 'Content', desc: 'Four eyebrow metrics in a bordered band for social proof.', tags: ['stats', 'metrics', 'numbers'], html: STATS },
  { id: 'pricing', name: 'Pricing table', category: 'Commerce', desc: 'Three-tier pricing cards with highlighted plan, ribbon, feature ticks and CTAs.', tags: ['pricing', 'plans', 'tier', 'ribbon'], html: PRICING },
  { id: 'testimonials', name: 'Testimonials', category: 'Content', desc: 'Three quote cards with star ratings and author avatars.', tags: ['testimonial', 'quotes', 'reviews', 'stars'], html: TESTIMONIAL },
  { id: 'faq', name: 'FAQ accordion', category: 'Content', desc: 'Split heading and native details/summary accordion — works without JS.', tags: ['faq', 'accordion', 'questions', 'details'], html: FAQ },
  { id: 'cta', name: 'CTA banner', category: 'Conversion', desc: 'Large call-to-action card with headline and two buttons.', tags: ['cta', 'banner', 'call to action'], html: CTA },
  { id: 'footer', name: 'Footer with newsletter', category: 'Navigation', desc: 'Footer with brand blurb, newsletter form, link columns and legal row.', tags: ['footer', 'newsletter', 'links'], html: FOOTER },
  { id: 'contact', name: 'Contact form', category: 'Forms', desc: 'Contact info list beside a full form with name/email/topic/message fields.', tags: ['contact', 'form', 'message', 'email'], html: CONTACT },
  { id: 'login', name: 'Sign in page', category: 'Auth', desc: 'Split auth layout with social buttons, email/password form and testimonial side.', tags: ['login', 'signin', 'auth', 'password'], html: LOGIN },
  { id: 'signup', name: 'Sign up page', category: 'Auth', desc: 'Account creation card with social buttons, name/school fields and benefits side.', tags: ['signup', 'register', 'auth', 'create account'], html: SIGNUP },
  { id: 'dashboard', name: 'Dashboard shell', category: 'App', desc: 'Sidebar navigation, top bar, four stat cards, sessions table and focus chart.', tags: ['dashboard', 'app', 'sidebar', 'table', 'chart', 'admin'], html: DASHBOARD },
  { id: 'settings', name: 'Settings page', category: 'App', desc: 'Settings sidebar, profile form, selects, toggle switches and save actions.', tags: ['settings', 'profile', 'toggles', 'form', 'preferences'], html: SETTINGS },
  { id: 'chat-ai', name: 'AI chat panel', category: 'App', desc: 'Assistant chat card with message log, suggested plan items and prompt composer.', tags: ['chat', 'ai', 'assistant', 'agent', 'messages'], html: CHAT_AI },
  { id: '404', name: '404 page', category: 'Utility', desc: 'Oversized 404 display with recovery links and actions.', tags: ['404', 'error', 'not found'], html: NOT_FOUND },
  { id: 'empty-state', name: 'Empty state', category: 'Utility', desc: 'Friendly empty state with illustration, explanation and primary actions.', tags: ['empty', 'zero state', 'onboarding'], html: EMPTY_STATE },
  { id: 'starter-landing', name: 'Starter landing page', category: 'Template', desc: 'Full hackathon landing page combining navbar, hero, features, stats, pricing, testimonials, FAQ, CTA and footer.', tags: ['template', 'starter', 'landing', 'full page', 'complete'], html: [NAV, HERO, FEATURES, STATS, PRICING, TESTIMONIAL, FAQ, CTA, FOOTER].join('\n') },
];
