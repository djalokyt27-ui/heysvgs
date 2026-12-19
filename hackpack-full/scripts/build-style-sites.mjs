#!/usr/bin/env node
// Build the style showcase websites: styles/<slug>.html
// Usage: node scripts/build-style-sites.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { styles, FONTS } from './lib/styles.mjs';
import { styleCategoryFor, styleCategoryName } from './lib/style-categories.mjs';
import { extendedStyleVars } from './lib/style-css.mjs';
import { designFor } from './lib/style-designs.mjs';
import { signatureFor, signatureVars, fontSlug } from './lib/style-signatures.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'styles');

// Fail fast if a style references an SVG that does not exist.
const SVG_ROOT = path.join(ROOT, 'svg');
for (const style of styles) {
  const checks = [
    ['heroArt', 'animated'],
    ['heroPal', 'creatures'],
    ['heroBadge', 'badges'],
  ];
  for (const [field, folder] of checks) {
    const file = path.join(SVG_ROOT, folder, `${style[field]}.svg`);
    if (!fs.existsSync(file)) {
      throw new Error(`Missing svg/${folder}/${style[field]}.svg referenced by style ${style.slug} (${field})`);
    }
  }
}

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
};

function emphasize(text) {
  // Wrap the last word in <em> for a colored accent.
  const words = text.split(' ');
  if (words.length < 2) return esc(text);
  const last = words.pop();
  return `${esc(words.join(' '))} <em>${esc(last)}</em>`;
}


const KIT_CSS_TEXT = (() => { try { return fs.readFileSync(path.join(OUT, 'kit.css'), 'utf8'); } catch (_) { return ''; } })();

function tokenCss(style) {
  const tokens = style.tokens || {};
  const kitCovered = KIT_CSS_TEXT.includes(`[data-style="${style.slug}"]`);
  const extra = kitCovered ? {} : extendedStyleVars(style);
  const sig = signatureFor(style, styles);
  const decls = Object.entries({ ...tokens, ...extra, ...signatureVars(sig) }).map(([k, v]) => `${k}: ${v};`).join(' ');
  return `<style>\n[data-style="${style.slug}"] { ${decls} }\n</style>`;
}

function componentList(style) {
  const pal = style.heroPal;
  const badge = style.heroBadge;

  const buttons = `
<div class="st-comp-demo is-row">
  <button class="k-btn k-btn-primary" type="button" data-toast="Primary action fired">Primary action ${ICONS.arrow}</button>
  <button class="k-btn k-btn-secondary" type="button" data-toast="Secondary action">Secondary</button>
  <button class="k-btn k-btn-ghost" type="button">Ghost</button>
  <button class="k-btn k-btn-icon" type="button" aria-label="Add item" data-toast="Item added">${ICONS.plus}</button>
</div>`;

  const form = `
<div>
  <label class="k-label" for="demo-email-${style.slug}">Work email</label>
  <div class="k-row">
    <input class="k-input" id="demo-email-${style.slug}" type="email" placeholder="you@team.dev" autocomplete="off">
    <button class="k-btn k-btn-primary" type="button" data-toast="You are on the list!">Get early access</button>
  </div>
  <p class="k-hint">No spam. One short letter when we ship.</p>
</div>`;

  const toggle = `
<div class="st-inline">
  <div>
    <strong>Weekly digest</strong>
    <span>A short recap every Friday.</span>
  </div>
  <button class="k-toggle" type="button" role="switch" aria-checked="true" aria-label="Weekly digest" data-toggle-label="#digest-state-${style.slug}" data-on="On" data-off="Off"><span class="k-knob"></span></button>
</div>
<p class="st-mini">Status: <strong id="digest-state-${style.slug}">On</strong></p>
<div class="k-checks">
  <label class="k-check"><input type="checkbox" checked> Product updates</label>
  <label class="k-check"><input type="checkbox"> Event invites</label>
  <label class="k-check"><input type="checkbox" checked> Beta features</label>
</div>`;

  const tabs = `
<div class="k-tabset">
  <div class="k-tabs" role="tablist" aria-label="Plan details" data-tab-group="plan">
    <button class="k-tab" type="button" role="tab" aria-selected="true" data-tab="overview">Overview</button>
    <button class="k-tab" type="button" role="tab" aria-selected="false" data-tab="features">Features</button>
    <button class="k-tab" type="button" role="tab" aria-selected="false" data-tab="limits">Limits</button>
  </div>
  <div class="k-panel" role="tabpanel" data-panel="overview"><strong>Everything you need to start.</strong> One workspace, three projects, and community support from day one.</div>
  <div class="k-panel" role="tabpanel" data-panel="features" hidden><strong>Built for speed.</strong> Realtime preview, custom domains, and unlimited teammates on every project.</div>
  <div class="k-panel" role="tabpanel" data-panel="limits" hidden><strong>Fair limits.</strong> 10 GB storage and 100k requests per month on the free plan. Upgrade any time.</div>
</div>`;

  const profileCard = `
<article class="k-card">
  <div class="k-card-head">
    <img class="k-avatar" src="../svg/creatures/${pal}.svg" alt="" width="52" height="52">
    <div>
      <h3 class="k-card-title">Team Sprint</h3>
      <p class="k-card-sub">12 builders · 4 open tasks</p>
    </div>
    <span class="k-pill k-pill-accent" style="margin-left:auto">Active</span>
  </div>
  <p class="k-card-text">Weekly build night. Pick a task, ship a rough cut, get feedback in 20 minutes.</p>
  <div class="st-comp-demo is-row" style="margin-top:12px">
    <div class="k-avatars">
      <img src="../svg/creatures/mochi-cat.svg" alt="" width="38" height="38">
      <img src="../svg/creatures/bubble-frog.svg" alt="" width="38" height="38">
      <img src="../svg/creatures/toast-buddy.svg" alt="" width="38" height="38">
      <img src="../svg/creatures/star-sprite.svg" alt="" width="38" height="38">
    </div>
    <span class="k-pill k-pill-soft">+8 going</span>
  </div>
</article>`;

  const pricing = `
<article class="k-card">
  <div class="k-card-head">
    <span class="k-pill k-pill-accent">Starter</span>
    <span class="k-pill" style="margin-left:auto">Free forever</span>
  </div>
  <div class="k-card-money">$0<small>/ month</small></div>
  <ul class="k-list">
    <li>3 projects with live preview</li>
    <li>Unlimited teammates</li>
    <li>Community support</li>
  </ul>
  <button class="k-btn k-btn-primary" type="button" style="width:100%" data-toast="Starter plan selected">Start building ${ICONS.arrow}</button>
</article>`;

  const alert = `
<div class="k-alert k-alert-ok" role="status">
  <div><strong>Deploy is live</strong><span>Build 128 finished in 14 seconds with no warnings.</span></div>
</div>
<div class="k-alert k-alert-warn" role="status">
  <div><strong>Heads up</strong><span>Your free trial ends in 3 days. No card needed to keep going.</span></div>
</div>
<div class="st-demo-actions">
  <button class="k-btn k-btn-secondary" type="button" data-toast="Saved! Toast works.">Show toast</button>
</div>`;

  const loading = `
<div>
  <div class="st-spread"><span>Profile setup</span><b>72%</b></div>
  <div class="k-progress" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="Profile setup"><span style="--v:72%"></span></div>
</div>
<div class="st-skel-stack" aria-hidden="true">
  <div class="k-skeleton"></div>
  <div class="k-skeleton is-short"></div>
</div>
<div class="st-demo-actions">
  <span class="k-spinner" role="status" aria-label="Loading"></span>
  <span class="st-mini">Loading a preview…</span>
</div>`;

  const list = [
    { id: 'buttons', title: 'Buttons', desc: 'Primary, secondary, ghost, and icon buttons. Hover and press states come from tokens.', snippet: buttons, demoClass: '' },
    { id: 'form', title: 'Input + call to action', desc: 'A labeled field joined with a primary button and helper text.', snippet: form, demoClass: 'is-plain' },
    { id: 'toggle', title: 'Toggle + checkboxes', desc: 'A real switch with aria-checked, plus native checkboxes that follow the accent color.', snippet: toggle, demoClass: '' },
    { id: 'tabs', title: 'Tabs + panels', desc: 'Three tabs with arrow-key support. Panels switch with the hidden attribute.', snippet: tabs, demoClass: '' },
    { id: 'profile', title: 'Profile card', desc: 'An avatar, status pill, short copy, and an overlapping avatar stack.', snippet: profileCard, demoClass: 'is-row' },
    { id: 'pricing', title: 'Pricing card', desc: 'A big number, feature list with tick bullets, and a full-width primary button.', snippet: pricing, demoClass: '' },
    { id: 'feedback', title: 'Alerts + toast', desc: 'Inline success and warning banners, plus a toast trigger.', snippet: alert, demoClass: '' },
    { id: 'loading', title: 'Progress, skeleton + spinner', desc: 'A fill-on-load progress bar, shimmering placeholder lines, and a spinning loader.', snippet: loading, demoClass: '' },
  ];

  return list.map((c, i) => {
    const demo = c.demoClass ? `<div class="st-comp-demo ${c.demoClass}">${c.snippet}</div>` : `<div class="st-comp-demo">${c.snippet}</div>`;
    return `
      <article class="st-comp k-reveal" id="comp-${c.id}" style="--st-i:${i}">
        <div class="st-comp-head">
          <div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.desc)}</p>
          </div>
          <button class="st-copy" type="button" data-copy-snippet aria-label="Copy ${esc(c.title)} HTML">Copy</button>
        </div>
        ${demo}
        <details class="k-code">
          <summary>View HTML</summary>
          <pre><code>${esc(c.snippet.trim())}</code></pre>
        </details>
        <template class="k-snippet">${c.snippet.trim()}</template>
      </article>`;
  }).join('\n');
}

function page(style, index) {
  const catId = styleCategoryFor(style);
  const catName = styleCategoryName(catId);
  const d = designFor(style, styles, index);
  const sig = signatureFor(style, styles);
  const f = d.family;
  const v = d.variant;
  const num = String(index + 1).padStart(2, '0');
  const total = String(styles.length).padStart(2, '0');
  const initial = esc(style.product.slice(0, 2).toUpperCase());
  const half = [style.name, style.tagline, `${styles.length} UI styles`, 'Copy · paste · ship', d.label, style.product].map((w) => `<span>${esc(w)}</span><i>✦</i>`).join('');
  const slug = style.slug;

  const brand = (label = '') => `<a class="st-brand" href="#top" aria-label="HeySVGs ${esc(style.name)} style home"><span class="st-brand-mark" aria-hidden="true">${initial}</span><span><b>${esc(style.product)}</b><small>${esc(style.name)} · ${label || `HeySVGs ${num}`}</small></span></a>`;
  const links = `<a href="#components">Components</a><a href="../docs/styles/${slug}.md">Agent brief</a><a href="../index.html#styles">All ${styles.length} styles</a>`;
  const cta = (cls = 'k-btn k-btn-primary') => `<a class="${cls}" href="#components">${esc(style.cta)}</a>`;
  const eyebrow = `<p class="st-eyebrow"><span class="st-cat-pill">${esc(catName)}</span> Style ${num} / ${total} · ${esc(style.name)}</p>`;
  const actions = `<div class="st-actions"><a class="k-btn k-btn-primary" href="#components">${esc(style.cta)} ${ICONS.arrow}</a><a class="k-btn k-btn-ghost" href="../docs/styles/${slug}.md">Read the agent brief</a></div>`;
  const stats = (cls = '') => `<dl class="st-stats ${cls}"><div><dt>Components</dt><dd>8 live</dd></div><div><dt>Layout</dt><dd>${esc(d.label)}</dd></div><div><dt>Dependencies</dt><dd>0</dd></div></dl>`;
  const h1 = `<h1 id="hero-title">${emphasize(style.headline)}</h1>`;
  const lede = `<p class="st-lede">${esc(style.lede)}</p>`;
  const art = (cls = '') => `<div class="st-art ${cls}" aria-hidden="true"><span class="st-art-ring"></span><span class="st-art-blob"></span><img class="st-art-main" src="../svg/animated/${style.heroArt}.svg" alt="" width="300" height="300"><img class="st-art-pal" src="../svg/creatures/${style.heroPal}.svg" alt="" width="118" height="118"><img class="st-art-badge" src="../svg/badges/${style.heroBadge}.svg" alt="" width="102" height="102"><span class="st-art-chip">Live tokens · CSS variables</span></div>`;

  /* ── navigation ──────────────────────────────────────────────────────── */
  let nav;
  if (f === 'os-app') nav = `<header class="st-nav st-nav-dock"><div class="st-wrap"><div class="st-dock">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta()}</div></div></header>`;
  else if (f === 'os-window') nav = `<header class="st-menubar"><div class="st-wrap st-menubar-in">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-ghost st-menu-cta')}</div></header>`;
  else if (f === 'editorial') nav = `<header class="st-masthead"><div class="st-wrap"><div class="st-mast-meta"><span>Vol. ${num} · ${esc(catName)}</span><span>HeySVGs Style Journal</span><span>${esc(style.product)} Edition</span></div><a class="st-mast-brand" href="#top">${esc(style.product)}</a><div class="st-mast-bar"><nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-mast-cta')}</div></div></header>`;
  else if (f === 'luxury') nav = `<header class="st-nav st-nav-lux"><div class="st-wrap st-lux-top"><span class="st-lux-side">Est. ${esc(style.product)}</span>${brand()}<span class="st-lux-side is-right">Style ${num} / ${total}</span></div><div class="st-wrap st-lux-links"><nav class="st-links" aria-label="Page sections">${links}</nav><a class="st-lux-demo" href="#components">${esc(style.cta)} →</a></div></header>`;
  else if (f === 'playful') nav = `<header class="st-nav st-nav-play"><div class="st-wrap st-nav-inner">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-play-cta')}</div></header>`;
  else if (f === 'dark') nav = `<header class="st-nav st-termbar"><div class="st-wrap st-termbar-in"><span class="st-term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="st-term-path">~/styles/${esc(slug)}</span><nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-term-cta')}</div></header>`;
  else if (f === 'minimal') nav = `<header class="st-nav st-nav-min"><div class="st-wrap st-min-bar">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav><a class="st-min-cta" href="#components">${esc(style.cta)} →</a></div></header>`;
  else if (f === 'retro') nav = `<header class="st-nav st-retro-bar"><div class="st-wrap st-retro-in"><span class="st-retro-tag">P1</span>${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-retro-cta')}</div></header>`;
  else if (f === 'nature') nav = `<header class="st-nav st-nav-nature"><div class="st-wrap st-nav-inner">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-nature-cta')}</div></header>`;
  else if (f === 'craft') nav = `<header class="st-nav st-craft-bar"><div class="st-wrap st-craft-in">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav><a class="st-craft-cta" href="#components">${esc(style.cta)}</a></div></header>`;
  else if (f === 'bold') nav = `<header class="st-nav st-bold-bar"><div class="st-wrap st-bold-in">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta('k-btn k-btn-primary st-bold-cta')}</div></header>`;
  else if (f === 'futurist') nav = `<header class="st-nav st-nav-glass"><div class="st-wrap"><div class="st-glass-dock">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta()}</div></div></header>`;
  else nav = `<header class="st-nav st-nav-default"><div class="st-wrap st-nav-inner">${brand()}<nav class="st-links" aria-label="Page sections">${links}</nav>${cta()}</div></header>`;

  /* ── hero: one distinct structure per design family ──────────────────── */
  let hero = '';
  if (f === 'os-app') {
    hero = `<section class="st-hero st-hero-osapp st-v${v}"><div class="st-wrap st-osapp-wrap">
      <div class="st-hero-copy">${eyebrow}${h1}${lede}${actions}</div>
      <div class="st-osapp-stage"><div class="st-osapp-card"><div class="st-osapp-status"><span>${esc(style.product)}</span><span>Style ${num}</span></div>${art()}<div class="st-osapp-dock" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div></div>
      <div class="st-osapp-tiles"><div><b>8</b><span>live components</span></div><div><b>${esc(style.radius)}</b><span>corner radius</span></div><div><b>${esc(style.product)}</b><span>demo product</span></div></div>
    </div></section>`;
  } else if (f === 'os-window') {
    hero = `<section class="st-hero st-hero-oswin st-v${v}"><div class="st-wrap">
      <div class="st-oswin-window">
        <div class="st-oswin-titlebar"><span class="st-oswin-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="st-oswin-title">${esc(style.product)} — ${esc(style.name)}</span><span class="st-oswin-meta">Style ${num} / ${total}</span></div>
        <div class="st-oswin-body"><div class="st-hero-copy">${eyebrow}${h1}${lede}${actions}</div>${art()}</div>
        <div class="st-oswin-statusbar"><span>${esc(catName)}</span><span>${esc(style.radius)}</span><span>8 live components</span></div>
      </div>
    </div></section>`;
  } else if (f === 'saas') {
    hero = `<section class="st-hero st-hero-saas st-v${v}"><div class="st-wrap">
      <div class="st-saas-top">${eyebrow}${h1}<div class="st-saas-sub">${lede}${actions}</div></div>
      <div class="st-saas-bento">
        <div class="st-saas-tile is-art">${art()}</div>
        <div class="st-saas-tile is-stat"><span>Live components</span><b>8</b><i>ready to copy</i></div>
        <div class="st-saas-tile is-stat"><span>Radius</span><b>${esc(style.radius)}</b><i>${esc(style.product)}</i></div>
        <div class="st-saas-tile is-chart"><span>Token coverage</span><div class="st-bars" aria-hidden="true">${[44, 68, 52, 82, 64, 94].map((h, i) => `<i style="--h:${h}%"></i>`).join('')}</div></div>
        <div class="st-saas-tile is-note"><span>${esc(style.tagline)}</span></div>
      </div>
    </div></section>`;
  } else if (f === 'editorial') {
    hero = `<section class="st-hero st-hero-ed st-v${v}"><div class="st-wrap">
      <div class="st-ed-rule"><span>${esc(catName)}</span><span>${esc(style.product)} · Style ${num}</span></div>
      <div class="st-ed-grid">
        <div class="st-ed-main">${eyebrow}${h1}<p class="st-ed-dek">${esc(style.lede)}</p><div class="st-ed-byline">From the HeySVGs desk · Layout: ${esc(d.label)}</div>${actions}</div>
        <aside class="st-ed-side">${art()}<div class="st-ed-caption">Fig. ${num} — ${esc(style.tagline)}</div>${stats('st-stats-ed')}</aside>
      </div>
      <div class="st-ed-rule is-bottom"></div>
    </div></section>`;
  } else if (f === 'luxury') {
    hero = `<section class="st-hero st-hero-lux st-v${v}"><div class="st-wrap">
      <div class="st-lux-head">${eyebrow}${h1}${lede}</div>
      <div class="st-lux-body">${art()}<div class="st-lux-aside">${actions}${stats()}</div></div>
    </div></section>`;
  } else if (f === 'playful') {
    hero = `<section class="st-hero st-hero-play st-v${v}"><div class="st-wrap st-hero-grid"><div class="st-play-copy">${eyebrow}${h1}${lede}${actions}${stats()}</div><div class="st-play-stage">${art()}<span class="st-play-sticker">${esc(style.product)}!</span><span class="st-play-sticker is-alt">${esc(style.radius)}</span></div></div></section>`;
  } else if (f === 'dark') {
    hero = `<section class="st-hero st-hero-dark st-v${v}"><div class="st-wrap"><div class="st-term-window">
      <div class="st-term-head"><span class="st-term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>guest@heysvgs: ~/styles/${esc(slug)}</span><span class="st-term-meta">STYLE ${num}</span></div>
      <div class="st-term-body"><div class="st-hero-copy"><p class="st-term-cmd">$ render --style ${esc(slug)} --category "${esc(catName)}"</p>${h1}${lede}${actions}</div>${art()}</div>
      <div class="st-term-foot"><span>${esc(style.radius)}</span><span>${esc(d.label)}</span><span>8 live components · 0 dependencies</span></div>
    </div></div></section>`;
  } else if (f === 'minimal') {
    hero = `<section class="st-hero st-hero-min st-v${v}"><div class="st-wrap">
      <div class="st-min-top">${eyebrow}<span class="st-min-index">${num} / ${total}</span></div>
      ${h1}
      <div class="st-min-grid"><div class="st-min-copy">${lede}${actions}</div><div class="st-min-aside">${art()}${stats('st-stats-min')}</div></div>
    </div></section>`;
  } else if (f === 'retro') {
    hero = `<section class="st-hero st-hero-retro st-v${v}"><div class="st-wrap"><div class="st-retro-cabinet">
      <div class="st-retro-marquee"><span>★ ${esc(style.product)} ★ ${esc(style.name)} ★ ${esc(style.radius)} ★ ${esc(style.product)} ★ ${esc(style.name)} ★</span></div>
      <div class="st-retro-screen"><div class="st-retro-copy">${eyebrow}${h1}${lede}${actions}</div>${art()}<span class="st-retro-coin">INSERT COIN</span></div>
      <div class="st-retro-panel"><span class="st-retro-pill">P1</span>${stats('st-stats-retro')}</div>
    </div></div></section>`;
  } else if (f === 'nature') {
    hero = `<section class="st-hero st-hero-nature st-v${v}"><div class="st-wrap st-hero-grid"><div class="st-hero-copy">${eyebrow}${h1}${lede}${actions}${stats()}</div><div class="st-nature-stage">${art()}<span class="st-nature-leaf is-a" aria-hidden="true"></span><span class="st-nature-leaf is-b" aria-hidden="true"></span></div></div><div class="st-wave-divider" aria-hidden="true"><svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 30 C 240 0 480 60 720 30 C 960 0 1200 60 1440 30 V60 H0 Z" fill="currentColor" opacity=".08"/></svg></div></section>`;
  } else if (f === 'craft') {
    hero = `<section class="st-hero st-hero-craft st-v${v}"><div class="st-wrap st-craft-board"><div class="st-craft-polaroid"><span class="st-craft-tape" aria-hidden="true"></span>${art()}<span class="st-craft-caption">${esc(style.tagline)}</span></div><div class="st-craft-paper">${eyebrow}${h1}${lede}${actions}${stats()}</div><span class="st-craft-stamp" aria-hidden="true">${esc(style.product)} · No. ${num}</span></div></section>`;
  } else if (f === 'bold') {
    hero = `<section class="st-hero st-hero-bold st-v${v}"><div class="st-wrap"><div class="st-bold-block">${eyebrow}<span>${esc(style.product)} — ${num}/${total}</span></div><div class="st-bold-grid">${h1}<div class="st-bold-side">${art()}</div><div class="st-bold-copy">${lede}${actions}${stats()}</div></div></div><div class="st-bold-strip" aria-hidden="true"><span>${esc(style.name)} ✦ ${esc(style.product)} ✦ ${esc(style.cta)} ✦ ${esc(style.name)} ✦ ${esc(style.product)} ✦ ${esc(style.cta)} ✦</span></div></section>`;
  } else if (f === 'futurist') {
    hero = `<section class="st-hero st-hero-fut st-v${v}"><div class="st-wrap st-fut-grid"><div class="st-fut-copy">${eyebrow}${h1}${lede}${actions}${stats()}</div><div class="st-fut-stage">${art()}<div class="st-fut-pane is-a"><b>${esc(style.radius)}</b><span>radius</span></div><div class="st-fut-pane is-b"><b>8</b><span>components</span></div><div class="st-fut-pane is-c"><b>${esc(style.product)}</b><span>product</span></div></div></div></section>`;
  } else {
    hero = `<section class="st-hero st-hero-classic st-v${v}"><div class="st-wrap st-hero-grid${v === 1 ? ' is-flip' : ''}"><div class="st-hero-copy">${eyebrow}${h1}${lede}${actions}${stats()}</div>${art()}</div></section>`;
  }

  const sectionCopy = {
    'os-app': ['Component shelf', 'Grouped, tappable blocks — every control sits on a soft surface with clear labels.'],
    'os-window': ['Desktop panels', 'Window-style component panels with title rows, status strips and zero clutter.'],
    saas: ['Product components', 'Bento tiles, data rows and controls engineered for dashboards and B2B tools.'],
    editorial: ['The component desk', 'Eight ready blocks set with rules, captions and print-style hierarchy.'],
    luxury: ['The atelier pieces', 'Refined controls with generous padding, hairline borders and restrained emphasis.'],
    playful: ['Toy box', 'Bouncy buttons, chunky toggles and friendly cards built for delightful products.'],
    dark: ['System modules', 'Console panes and dark controls with crisp monospace labels and neon focus states.'],
    minimal: ['Essential parts', 'Only what is needed: quiet controls, hairline lists and carefully set type.'],
    retro: ['Cabinet controls', 'Arcade-grade cards, chunky controls and game-ready states with nostalgic charm.'],
    nature: ['Natural elements', 'Soft cards, open spacing and organic shapes that feel calm and grounded.'],
    craft: ['Workshop pieces', 'Paper-mounted blocks, stitched outlines and hand-finished interface details.'],
    bold: ['Poster pieces', 'Thick rules, oversized controls and graphic blocks that refuse to be ignored.'],
    futurist: ['Glass modules', 'Floating glass panes, iridescent highlights and spacious next-gen controls.'],
    classic: ['Component lab', 'Every block below is live HTML styled only by kit.css tokens. Press Copy to grab the markup.'],
  };
  const [secKicker, secText] = sectionCopy[f] || sectionCopy.classic;

  const ctaBlock = `<section class="st-cta st-cta-${f}" aria-labelledby="cta-title"><div class="st-wrap"><div class="st-cta-card k-reveal"><div><p class="st-kicker">Take the style with you</p><h2 id="cta-title">Steal this whole look.</h2><p>Start from <code>docs/styles/${slug}.md</code>. It lists the fonts, tokens, motion rules, layout notes and component patterns an AI agent needs to rebuild this page for your product.</p></div><div class="st-demo-actions"><a class="k-btn k-btn-primary" href="../docs/styles/${slug}.md">Open the brief ${ICONS.arrow}</a><a class="k-btn k-btn-ghost" href="../heysvgs-pack.zip" download>Download pack ${ICONS.download}</a></div><img src="../svg/creatures/${style.heroPal}.svg" alt="" width="118" height="118" aria-hidden="true" style="position:relative;z-index:1"></div></div></section>`;

  const footer = `<footer class="st-footer st-footer-${f}"><div class="st-wrap"><div class="st-footer-grid"><div><a class="st-brand" href="../index.html#top"><span class="st-brand-mark" aria-hidden="true">HS</span><span><b>HeySVGs</b><small>${esc(style.name)} · style ${num} / ${total}</small></span></a><p>${esc(style.tagline)} Demo product: <strong>${esc(style.product)}</strong>. Layout: <strong>${esc(d.label)}</strong> · ${esc(d.description)}</p></div><div class="st-footer-col"><span>Style</span><a href="../docs/styles/${slug}.md">Agent brief (MD)</a><a href="../docs/UI-STYLES.md">Compare all ${styles.length} styles</a><a href="../docs/AGENT-UI-GUIDE.md">Master UI guide for agents</a></div><div class="st-footer-col"><span>Pack</span><a href="../index.html#library">Browse 1,200 SVGs</a><a href="../index.html#styles">All style websites</a><a href="../heysvgs-pack.zip" download>Download zip</a></div></div><div class="st-footer-bottom"><span>Fonts: ${esc(sig.fonts.display)} · ${esc(sig.fonts.body)} · ${esc(sig.fonts.mono)} · Buttons: ${esc(sig.btn)} · Surface: ${esc(sig.pattern)}</span><span>HeySVGs v3.5 · ${esc(slug)}.html · ${esc(d.label)} · zero dependencies</span></div></div></footer>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(style.name)} style — ${esc(style.product)} · HeySVGs</title>
  <meta name="description" content="${esc(style.description)}">
  <meta name="theme-color" content="${esc(style.pageBg)}">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/fonts/pack-fonts.css">
  <link rel="stylesheet" href="kit.css">
  <link rel="stylesheet" href="site.css">
  <link rel="stylesheet" href="designs.css">
  <link rel="stylesheet" href="signatures.css">
  ${tokenCss(style)}
</head>
<body class="st-body" data-style="${style.slug}" data-family="${style.family || style.slug}" data-category="${catId}" data-design="${f}" data-variant="${v}" data-type="${fontSlug(sig.fonts.display)}" data-btn="${sig.btn}" data-pattern="${sig.pattern}">
  <a class="k-skip" href="#components">Skip to components</a>
  ${nav}
  <main id="top">
    ${hero}
    <div class="st-marquee-wrap st-marquee-${f}" aria-hidden="true"><div class="st-wrap"><div class="k-marquee"><div class="k-marquee-track"><div class="k-marquee-half">${half}</div><div class="k-marquee-half">${half}</div></div></div></div></div>
    <section class="st-section st-section-${f}" id="components" aria-labelledby="components-title">
      <div class="st-wrap">
        <div class="st-sec-head">
          <div>
            <p class="st-kicker">${esc(secKicker)}</p>
            <h2 id="components-title">Components in ${esc(style.name)}.</h2>
            <p>${esc(secText)}</p>
          </div>
          <span class="k-pill st-sec-pill">${esc(d.label)}</span>
        </div>
        <div class="st-grid st-grid-${f}">
          ${componentList(style)}
        </div>
      </div>
    </section>
    ${ctaBlock}
  </main>
  ${footer}
  <script src="kit.js"></script>
</body>
</html>
`;
}


let written = 0;
for (let i = 0; i < styles.length; i += 1) {
  fs.writeFileSync(path.join(OUT, `${styles[i].slug}.html`), page(styles[i], i), 'utf8');
  written += 1;
}
console.log(`Built ${written} style websites in styles/`);
