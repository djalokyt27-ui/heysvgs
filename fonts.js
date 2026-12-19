/* HeySVGs Font Library — live previews for 3,600+ real free fonts (metadata only; fonts stream from official CDNs). */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Number(n || 0).toLocaleString('en-US');
  const SITE = /^https?:$/.test(location.protocol) ? location.origin : 'https://ui.djalokyt27.workers.dev';
  const PAGE = 48;
  const PREF_KEY = 'heysvgs.fontFavs.v1';

  const SOURCE_LABEL = { google: 'Google Fonts', fontsource: 'Fontsource', fontshare: 'Fontshare', fontlibrary: 'Font Library' };
  const SOURCE_SHORT = { google: 'Google', fontsource: 'Fontsource', fontshare: 'Fontshare', fontlibrary: 'Font Library' };
  const CAT_LABEL = { 'sans-serif': 'Sans-serif', serif: 'Serif', display: 'Display', handwriting: 'Handwriting', monospace: 'Monospace', 'slab-serif': 'Slab serif', blackletter: 'Blackletter', icons: 'Icons & symbols', other: 'Other' };
  const LIC_GROUP_LABEL = { ofl: 'OFL — SIL Open Font License', apache: 'Apache 2.0', mit: 'MIT', cc: 'CC / Public Domain', gpl: 'GPL / LGPL', free: 'Freeware / Fontshare', other: 'Other open licences' };
  const FALLBACK = {
    'sans-serif': "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
    'serif': "Georgia, 'Times New Roman', serif",
    'slab-serif': "Rockwell, 'Roboto Slab', Georgia, serif",
    'display': "'Bricolage Grotesque', Impact, system-ui, sans-serif",
    'handwriting': "'Segoe Script', 'Comic Sans MS', cursive",
    'monospace': "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",
    'blackletter': "'Old English Text MT', 'UnifrakturMaguntia', Georgia, serif",
    'icons': "system-ui, sans-serif",
    'other': "system-ui, -apple-system, 'Segoe UI', sans-serif",
  };
  const CONTEXTS = {
    hero: { label: 'Hero title', desc: 'Landing-page hero headline (H1)', size: 64, weight: 800, track: -2, apply: 'the landing-page hero H1 (and, if it looks right, the primary hero CTA label); keep body copy, labels and navigation in a neutral sans.' },
    heading: { label: 'Section heading', desc: 'H2 / H3 title above a content block', size: 40, weight: 700, track: -1, apply: 'section H2/H3 headings; keep paragraphs, labels and controls in the neutral sans.' },
    body: { label: 'Body copy', desc: 'Paragraphs and long-form reading text', size: 18, weight: 400, track: 0, apply: 'paragraphs and list body copy; keep headings, buttons and nav in a contrasting display or sans.' },
    button: { label: 'Button / CTA', desc: 'Primary action buttons and CTA labels', size: 18, weight: 700, track: 0, apply: 'all button labels and CTA links; keep headings and body copy in the neutral sans.' },
    nav: { label: 'Navigation & links', desc: 'Top navigation, menu items & wordmark', size: 16, weight: 600, track: 0, apply: 'the header/footer navigation links and wordmark; keep page content in the body font.' },
    card: { label: 'Card title + copy', desc: 'Feature / product card headings', size: 28, weight: 700, track: -1, apply: 'card titles; keep card descriptions, buttons and navigation in the neutral sans.' },
    quote: { label: 'Pull quote / testimonial', desc: 'Large quotations and customer quotes', size: 32, weight: 500, track: 0, apply: 'blockquotes and testimonial quotes; keep citations, headings and UI in the neutral sans.' },
    logo: { label: 'Logo wordmark', desc: 'Brand wordmark / logotype text', size: 54, weight: 800, track: 2, apply: 'the logo wordmark / brand name only; keep navigation and page content in the neutral sans.' },
    code: { label: 'Code / terminal', desc: 'Code blocks, CLI snippets, developer UI', size: 16, weight: 400, track: 0, apply: 'code blocks, inline code and terminal output; keep prose, headings and buttons in the sans.' },
    poster: { label: 'Poster / event title', desc: 'Big poster, flyer or event display type', size: 68, weight: 800, track: 1, apply: 'the poster/event title; keep date, venue and small details in the neutral sans.' },
    article: { label: 'Editorial headline', desc: 'Magazine / article headline + deck', size: 48, weight: 800, track: -1, apply: 'the article headline and standfirst; keep byline, body and captions in a neutral sans or a complementary text face.' },
    pricing: { label: 'Price / stat figure', desc: 'Pricing numbers, stats and plan headers', size: 56, weight: 800, track: -1, apply: 'price figures, big stats and plan names; keep labels and description copy in the neutral sans.' },
    landing: { label: 'Full landing page', desc: 'Apply across nav, hero, buttons & cards', size: 56, weight: 800, track: -1, apply: 'the navigation wordmark, hero H1, section headings, CTA button labels and card titles — a full landing-page type system; body paragraphs can stay in a readable sans unless it also works for body.' },
  };

  const state = {
    text: 'Make something people remember.', context: 'hero', size: 64, weight: 800, track: -2, theme: 'light',
    query: '', category: 'all', source: 'all', license: 'all', variableOnly: false, sort: 'popular', favOnly: false,
    limit: PAGE, rendered: 0,
  };
  const modalState = { context: 'hero', theme: 'light', device: 'desktop', size: 64, weight: 800, track: -2 };
  let CATALOG = null;
  let ALL = [];
  let BY_ID = new Map();
  let VIEW = [];
  let FAVS = new Set();
  let randomMap = null;
  let activeFont = null;
  let promptFont = null;
  let promptOpts = null;
  let searchTimer = null;
  let textTimer = null;
  let urlTimer = null;
  const fontCss = new Map();
  const cssQueue = [];
  const LOAD_CONCURRENCY = 6;
  let activeLoads = 0;
  let loadedFamilies = 0;

  try { FAVS = new Set(JSON.parse(localStorage.getItem(PREF_KEY) || '[]')); } catch (_) { FAVS = new Set(); }
  try {
    const p = new URLSearchParams(location.search);
    if (p.get('q')) state.query = p.get('q');
    if (p.get('category') && CAT_LABEL[p.get('category')]) state.category = p.get('category');
    if (p.get('source') && SOURCE_LABEL[p.get('source')]) state.source = p.get('source');
    if (p.get('license')) state.license = p.get('license');
    if (p.get('theme') === 'dark') state.theme = 'dark';
    if (p.get('context') && CONTEXTS[p.get('context')]) state.context = p.get('context');
    if (p.get('text')) state.text = p.get('text').slice(0, 600);
    if (p.get('sort')) state.sort = p.get('sort');
    const c = CONTEXTS[state.context];
    state.size = c.size; state.weight = c.weight; state.track = c.track;
    if (p.get('size')) state.size = Math.max(14, Math.min(140, Number(p.get('size')) || c.size));
    if (p.get('weight')) state.weight = Number(p.get('weight')) || c.weight;
    if (p.get('track')) state.track = Number(p.get('track')) ?? c.track;
  } catch (_) { /* ignore malformed URLs */ }

  // ── Small helpers ──────────────────────────────────────────────────────
  function toast(msg) {
    const el = $('#fl-toast'); if (!el) return;
    el.textContent = msg; el.classList.add('is-visible');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }
  async function copyText(text, msg) {
    let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (_) { ok = false; }
    if (!ok) {
      try { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, ta.value.length); ok = document.execCommand('copy'); ta.remove(); } catch (_) { ok = false; }
    }
    if (ok) { if (msg) toast(msg); return true; }
    toast('Copy was blocked by the browser — select the text manually and copy it.');
    return false;
  }
  function cssFamily(family) { return `"${String(family).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`; }
  function fallbackStack(entry) { return FALLBACK[entry.category] || FALLBACK.other; }
  function fullStack(family, entry) { return `${cssFamily(family)}, ${fallbackStack(entry)}`; }
  function sourceOf(entry, id) { return (entry.sources || []).find((s) => s.id === id); }
  function previewSource(entry) { return sourceOf(entry, entry.preview) || entry.sources[0]; }
  function primaryFamily(entry) {
    const src = previewSource(entry);
    if (src.id === 'fontlibrary') return (src.variants && src.variants[0] && src.variants[0][1]) || src.name;
    return src.name || entry.name;
  }
  function absoluteDownload(url) { return /^https?:\/\//.test(url) ? url : 'https://fontlibrary.org' + url; }
  function nearestWeight(weights, wanted) {
    const ws = (weights || []).filter(Number.isFinite);
    if (!ws.length) return 400;
    const w = Number(wanted) || 400;
    if (ws.includes(w)) return w;
    let best = ws[0];
    for (const x of ws) if (Math.abs(x - w) < Math.abs(best - w)) best = x;
    return best;
  }
  function resolveFont(entry, wantedWeight) {
    const src = previewSource(entry);
    const w = Number(wantedWeight) || 400;
    if (src.id === 'fontlibrary') {
      const variants = (src.variants && src.variants.length ? src.variants : [[400, src.name]]).slice().sort((a, b) => a[0] - b[0]);
      const target = w >= 600 ? 700 : 400;
      let best = variants[0];
      for (const v of variants) if (Math.abs(v[0] - target) < Math.abs(best[0] - target)) best = v;
      return { family: best[1], weight: best[0], stack: fullStack(best[1], entry), source: src };
    }
    const weight = nearestWeight(src.weights || entry.weights, w);
    const family = src.name || entry.name;
    return { family, weight, stack: fullStack(family, entry), source: src };
  }

  // ── Official webfont CSS endpoints ─────────────────────────────────────
  function cssUrlsFor(entry, weight) {
    const src = previewSource(entry);
    if (src.id === 'google') {
      const family = encodeURIComponent(src.name).replace(/%20/g, '+');
      let q = '';
      if (src.range) q = `:wght@${src.range}`;
      else { const ws = (src.weights || []).filter(Number.isFinite); if (ws.length) q = `:wght@${ws.join(';')}`; }
      return [`https://fonts.googleapis.com/css2?family=${family}${q}&display=swap`];
    }
    if (src.id === 'fontsource') {
      const w = resolveFont(entry, weight).weight;
      return [`https://cdn.jsdelivr.net/fontsource/css/${src.slug}@latest/${w}.css`];
    }
    if (src.id === 'fontshare') {
      const ws = (src.weights && src.weights.length ? src.weights : [400]).join(',');
      return [`https://api.fontshare.com/v2/css?f[]=${encodeURIComponent(src.slug)}@${ws}&display=swap`];
    }
    if (src.id === 'fontlibrary') return [`https://fontlibrary.org/face/${encodeURIComponent(src.slug)}`];
    return [];
  }
  function fontCssKey(entry, weight) {
    return entry.preview === 'fontsource' ? `${entry.id}|${resolveFont(entry, weight).weight}` : entry.id;
  }
  function pumpQueue() {
    while (activeLoads < LOAD_CONCURRENCY && cssQueue.length) {
      const job = cssQueue.shift(); activeLoads++;
      job().finally(() => { activeLoads--; pumpQueue(); });
    }
  }
  function loadStylesheet(url) {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = url; link.dataset.flFontCss = '1';
      let settled = false;
      const timer = setTimeout(() => { if (!settled) { settled = true; link.remove(); reject(new Error('timeout')); } }, 15000);
      link.onload = () => { if (!settled) { settled = true; clearTimeout(timer); resolve(); } };
      link.onerror = () => { if (!settled) { settled = true; clearTimeout(timer); link.remove(); reject(new Error('load error')); } };
      document.head.appendChild(link);
    });
  }
  function refreshCardsForFont(key) {
    const st = fontCss.get(key); if (!st) return;
    $$('.fl-card').forEach((card) => {
      if (card.dataset.fontKey !== key) return;
      card.classList.toggle('is-font-loading', st.status === 'loading');
      card.classList.toggle('is-font-ready', st.status === 'loaded');
      card.classList.toggle('is-font-error', st.status === 'error');
    });
  }
  function updateLoadedNote() {
    const el = $('#fl-loaded-note'); if (!el) return;
    const total = $$('.fl-card').length; if (!total) { el.textContent = ''; return; }
    el.textContent = `Live CSS loaded: ${fmt(loadedFamilies)} ${loadedFamilies === 1 ? 'font' : 'fonts'} on demand`;
  }
  function ensureFont(entry, weight, card) {
    const key = fontCssKey(entry, weight);
    if (card) card.dataset.fontKey = key;
    let st = fontCss.get(key);
    if (!st) {
      st = { status: 'loading', urls: cssUrlsFor(entry, weight) };
      fontCss.set(key, st);
      if (!st.urls.length) { st.status = 'error'; }
      else {
        cssQueue.push(async () => {
          try {
            for (const url of st.urls) await loadStylesheet(url);
            st.status = 'loaded'; loadedFamilies++; refreshCardsForFont(key); updateLoadedNote();
          } catch (err) {
            st.status = 'error'; refreshCardsForFont(key);
          }
        });
        pumpQueue();
      }
    }
    if (card) {
      card.classList.toggle('is-font-loading', st.status === 'loading');
      card.classList.toggle('is-font-ready', st.status === 'loaded');
      card.classList.toggle('is-font-error', st.status === 'error');
    }
    return key;
  }

  // ── Filtering / sorting ────────────────────────────────────────────────
  function filteredFonts() {
    const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = ALL.filter((f) => {
      if (state.source !== 'all' && !f.sourceIds.includes(state.source)) return false;
      if (state.category !== 'all' && f.category !== state.category) return false;
      if (state.license !== 'all' && f.licenseGroup !== state.license) return false;
      if (state.variableOnly && !f.variable) return false;
      if (state.favOnly && !FAVS.has(f.id)) return false;
      if (terms.length) {
        const hay = `${f.name} ${f.id} ${f.category} ${CAT_LABEL[f.category] || ''} ${f.license} ${f.licenseName || ''} ${(f.designers || []).join(' ')} ${f.sourceIds.map((s) => SOURCE_LABEL[s]).join(' ')} ${f.blurb || ''}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    const sort = state.sort;
    if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
    else if (sort === 'za') list.sort((a, b) => b.name.localeCompare(a.name, 'en', { sensitivity: 'base' }));
    else if (sort === 'newest') list.sort((a, b) => String(b.added || '').localeCompare(String(a.added || '')) || a.name.localeCompare(b.name));
    else if (sort === 'random') {
      if (!randomMap) { randomMap = new Map(); for (const f of ALL) randomMap.set(f.id, Math.random()); }
      list.sort((a, b) => (randomMap.get(a.id) || 0) - (randomMap.get(b.id) || 0));
    } else if (terms.length) {
      // "Most popular" doubles as best-match when searching: exact/name hits first, then popularity.
      const scores = new Map();
      for (const f of list) {
        let sc = 0; const nm = f.name.toLowerCase(); const id = f.id.toLowerCase();
        for (const t of terms) {
          if (nm === t || id === t) sc += 100;
          else if (nm.startsWith(t) || id.startsWith(t)) sc += 45;
          else if (nm.includes(t) || id.includes(t)) sc += 30;
          else if ((f.designers || []).some((d) => String(d).toLowerCase().includes(t))) sc += 12;
          else sc += 5;
        }
        scores.set(f.id, sc);
      }
      list.sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0) || (a.popularity ?? 1e9) - (b.popularity ?? 1e9) || a.name.localeCompare(b.name));
    } else list.sort((a, b) => (a.popularity ?? 1e9) - (b.popularity ?? 1e9) || a.name.localeCompare(b.name));
    return list;
  }

  // ── Card preview templates ─────────────────────────────────────────────
  function previewText(text) { const s = String(text || '').trim() || 'Type something to preview…'; return esc(s).replace(/\n/g, '<br>'); }
  function previewHtml(entry, text, context) {
    const t = previewText(text);
    const f = (cls, tag = 'p') => `<${tag} class="pv-font ${cls || ''}">${t}</${tag}>`;
    switch (context) {
      case 'hero': return `<div class="fl-pv fl-pv-hero"><div class="pv-bar"><span class="pv-brand">Northstar</span><span>Product&nbsp;&nbsp;·&nbsp;&nbsp;Pricing&nbsp;&nbsp;·&nbsp;&nbsp;Docs</span></div><span class="pv-kicker">● New · Spring release</span>${f('pv-hero-title', 'h3')}<p class="pv-sub">A real landing-page hero rendered in this typeface.</p><div class="pv-row"><span class="pv-btn">Get started</span><span class="pv-link">See how it works →</span></div></div>`;
      case 'heading': return `<div class="fl-pv fl-pv-heading"><span class="pv-kicker">Section 02 · Overview</span>${f('pv-heading-title', 'h3')}<p class="pv-sub">Section heading preview · supporting copy stays in the UI sans.</p></div>`;
      case 'body': return `<div class="fl-pv fl-pv-body"><span class="pv-kicker">Body copy · ${state.size}px</span>${f('pv-paragraph')}<p class="pv-sub">This is how paragraphs read at your chosen size in body copy.</p></div>`;
      case 'button': return `<div class="fl-pv fl-pv-button"><span class="pv-btn pv-font">${t}</span><span class="pv-btn pv-btn-ghost">Cancel</span><p class="pv-sub" style="flex-basis:100%;margin-top:4px">Button label preview · the text above is your copy</p></div>`;
      case 'nav': return `<div class="fl-pv fl-pv-nav"><span class="pv-font">${t}</span><span class="pv-navlinks">Product&nbsp;&nbsp;&nbsp;Solutions&nbsp;&nbsp;&nbsp;Pricing</span><span class="pv-btn pv-btn-small">Start</span></div><p class="pv-sub">Navigation wordmark / link text preview.</p>`;
      case 'card': return `<div class="fl-pv fl-pv-card"><span class="pv-kicker">Feature card</span>${f('pv-card-title', 'h3')}<p class="pv-sub">Short supporting description in the surrounding UI font, so you can judge the title in context.</p><div class="pv-row"><span class="pv-btn pv-btn-small">Learn more →</span></div></div>`;
      case 'quote': return `<div class="fl-pv fl-pv-quote"><span class="pv-quote-mark">“</span>${f('pv-quote')}<p class="pv-sub">— Alex Rivera, Founder at Northstar</p></div>`;
      case 'logo': return `<div class="fl-pv fl-pv-logo">${f('pv-wordmark', 'span')}<span class="pv-sub">Wordmark / brand lockup preview</span></div>`;
      case 'code': return `<div class="fl-pv fl-pv-code"><div class="pv-codebar"><i></i><i></i><i></i></div><pre class="pv-code">$ ${t}</pre></div>`;
      case 'poster': return `<div class="fl-pv fl-pv-poster"><span class="pv-kicker">Live · Friday 08.24 · 7pm</span>${f('pv-poster-text', 'h3')}<p class="pv-sub">Main Hall · Tickets from $18</p></div>`;
      case 'article': return `<div class="fl-pv fl-pv-article"><span class="pv-kicker">Essay · 6 min read</span>${f('pv-article-title', 'h3')}<p class="pv-sub">By Staff Writer · An editorial headline in your chosen typeface.</p></div>`;
      case 'pricing': return `<div class="fl-pv fl-pv-price"><span class="pv-kicker">Pro plan · billed yearly</span>${f('pv-price', 'h3')}<p class="pv-sub">per month · unlimited projects · priority support</p><span class="pv-btn pv-btn-small">Start free trial</span></div>`;
      case 'landing': return `<div class="fl-pv fl-pv-landing"><div class="pv-nav"><span class="pv-font">${t}</span><span class="pv-btn pv-btn-small">Join</span></div>${f('pv-landing-title', 'h3')}<p class="pv-sub">One typeface across the wordmark, hero, buttons and cards.</p><div class="pv-row"><span class="pv-btn">Get started</span><span class="pv-link">See how it works →</span></div></div>`;
      default: return `<div class="fl-pv fl-pv-heading">${f('pv-heading-title', 'h3')}</div>`;
    }
  }
  function badgesHtml(entry) {
    return entry.sourceIds.map((id) => `<span class="fl-badge b-${esc(id)}">${esc(SOURCE_SHORT[id] || id)}</span>`).join('');
  }
  function weightsSummary(entry) {
    const w = entry.weights || [];
    const range = w.length > 1 ? `${w[0]}–${w[w.length - 1]}` : String(w[0] || 400);
    return `${range}${entry.variable ? ' variable' : ''}${entry.designers && entry.designers[0] ? ' · ' + entry.designers[0] : ''}`;
  }
  function primaryPage(entry) { return previewSource(entry).page; }
  function cardHtml(entry) {
    const fav = FAVS.has(entry.id);
    return `<article class="fl-card" data-id="${esc(entry.id)}" aria-label="${esc(entry.name)} font preview">
      <header class="fl-card-head">
        <div class="fl-card-title"><h3 title="${esc(entry.name)}">${esc(entry.name)}</h3><span class="fl-card-sub">${esc(CAT_LABEL[entry.category] || entry.category)} · ${esc(entry.license)}${entry.variable ? ' · Variable' : ''}</span></div>
        <div class="fl-card-head-actions"><span class="fl-badges">${badgesHtml(entry)}</span><button class="fl-fav${fav ? ' is-on' : ''}" data-act="fav" type="button" aria-label="Save ${esc(entry.name)} to favorites" aria-pressed="${fav}">${fav ? '★' : '☆'}</button></div>
      </header>
      <div class="fl-preview" data-act="preview" role="button" tabindex="0" aria-label="Open full web page preview for ${esc(entry.name)}">${previewHtml(entry, state.text, state.context)}</div>
      <footer class="fl-card-foot">
        <span class="fl-meta">${esc(weightsSummary(entry))}</span>
        <div class="fl-card-actions">
          <button type="button" class="fl-mini" data-act="preview">Page preview</button>
          <button type="button" class="fl-mini" data-act="prompt">Agent prompt</button>
          <button type="button" class="fl-mini" data-act="css">Copy CSS</button>
          <a class="fl-mini fl-mini-link" href="${esc(primaryPage(entry))}" target="_blank" rel="noopener">Source ↗</a>
        </div>
      </footer>
    </article>`;
  }
  function styleCardFont(card, entry) {
    const resolved = resolveFont(entry, state.weight);
    card.style.setProperty('--fl-font', resolved.stack);
    card.style.setProperty('--fl-weight', String(resolved.weight));
    return resolved;
  }
  function loadCard(card) {
    const entry = BY_ID.get(card.dataset.id); if (!entry) return;
    const resolved = styleCardFont(card, entry);
    card.dataset.inited = '1';
    ensureFont(entry, resolved.weight, card);
  }
  let cardObserver = null;
  function observeCards(cards) {
    if (!('IntersectionObserver' in window)) { cards.forEach(loadCard); return; }
    if (!cardObserver) cardObserver = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) { cardObserver.unobserve(en.target); loadCard(en.target); }
    }, { rootMargin: '420px 0px 520px 0px' });
    cards.forEach((c) => cardObserver.observe(c));
  }

  // ── Grid rendering ─────────────────────────────────────────────────────
  function applyGridStyle() {
    const grid = $('#fl-grid'); if (!grid) return;
    grid.style.setProperty('--fl-size', `${state.size}px`);
    grid.style.setProperty('--fl-track', `${state.track / 100}em`);
    grid.dataset.theme = state.theme;
    const so = $('#fl-size-out'); if (so) so.textContent = `${state.size}px`;
    const to = $('#fl-tracking-out'); if (to) to.textContent = `${(state.track / 100).toFixed(2)}em`;
    const wo = $('#fl-weight-out'); if (wo) wo.textContent = String(state.weight);
  }
  function refreshPreviews() {
    $$('.fl-card').forEach((card) => {
      const entry = BY_ID.get(card.dataset.id); if (!entry) return;
      const pv = $('.fl-preview', card); if (pv) pv.innerHTML = previewHtml(entry, state.text, state.context);
    });
  }
  function updateCardFonts() {
    $$('.fl-card').forEach((card) => {
      const entry = BY_ID.get(card.dataset.id); if (!entry) return;
      const resolved = styleCardFont(card, entry);
      // Only download CSS for cards that have already entered the lazy-load viewport zone.
      if (card.dataset.inited === '1') ensureFont(entry, resolved.weight, card);
    });
  }
  function appendCards() {
    const grid = $('#fl-grid'); if (!grid) return;
    const end = Math.min(VIEW.length, state.limit);
    if (state.rendered >= end) return;
    const frag = document.createDocumentFragment();
    const tmp = document.createElement('div');
    const added = [];
    for (let i = state.rendered; i < end; i++) {
      const entry = VIEW[i]; if (!entry) continue;
      tmp.innerHTML = cardHtml(entry);
      const card = tmp.firstElementChild;
      styleCardFont(card, entry);
      frag.appendChild(card); added.push(card);
    }
    grid.appendChild(frag);
    state.rendered = end;
    observeCards(added);
    updateMoreButton(); updateSummary();
  }
  function updateMoreButton() {
    const btn = $('#fl-more'); if (!btn) return;
    const rest = VIEW.length - state.rendered;
    if (rest <= 0) { btn.hidden = true; return; }
    btn.hidden = false; btn.textContent = `Show ${fmt(Math.min(PAGE, rest))} more fonts — ${fmt(rest)} remaining`;
  }
  function updateSummary() {
    const el = $('#fl-summary'); if (!el) return;
    const sortLabel = { popular: 'most popular', az: 'name A → Z', za: 'name Z → A', newest: 'newest first', random: 'shuffled' }[state.sort] || state.sort;
    const filtered = state.query.trim() || state.category !== 'all' || state.source !== 'all' || state.license !== 'all' || state.variableOnly || state.favOnly;
    if (!VIEW.length) {
      el.innerHTML = `No fonts match these filters. <strong>${fmt(ALL.length)}</strong> families are in the library — try clearing the search or resetting filters.`;
    } else {
      el.innerHTML = `Showing <strong>${fmt(state.rendered)}</strong> of <strong>${fmt(VIEW.length)}</strong> font${VIEW.length === 1 ? '' : 's'}${filtered ? ` (filtered from ${fmt(ALL.length)})` : ' in the library'} · sorted by ${esc(sortLabel)} · every family in the catalog, no cap.`;
    }
  }
  function applyFilters(reset = true) {
    VIEW = filteredFonts();
    randomMap = null;
    if (reset) {
      state.limit = PAGE; state.rendered = 0;
      const grid = $('#fl-grid'); if (grid) grid.innerHTML = '';
      const empty = $('#fl-empty');
      if (empty) {
        empty.hidden = VIEW.length > 0;
        if (!VIEW.length) empty.innerHTML = `<h3>No fonts match.</h3><p>Try a shorter search, another source, or clear the filters — all ${fmt(ALL.length)} families are still here.</p><button type="button" class="fl-btn fl-btn-ink" id="fl-empty-reset">Reset filters</button>`;
      }
    }
    appendCards();
    syncFilterUI();
    updateSummary();
    scheduleUrl();
  }
  function loadMore() {
    if (state.rendered >= VIEW.length) return;
    state.limit = Math.min(VIEW.length, state.rendered + PAGE);
    appendCards();
  }

  // ── Embed snippets / prompts ───────────────────────────────────────────
  function embedSnippet(entry, weight) {
    const src = previewSource(entry);
    const resolved = resolveFont(entry, weight || 400);
    const fallback = fallbackStack(entry);
    const cls = `font-${entry.id}`;
    let head = ''; let extra = '';
    if (src.id === 'google') {
      const url = cssUrlsFor(entry, resolved.weight)[0];
      head = `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${url}">`;
    } else if (src.id === 'fontsource') {
      const url = cssUrlsFor(entry, resolved.weight)[0];
      head = `<link rel="stylesheet" href="${url}">`;
      extra = `\n<!-- Or with a bundler: npm install @fontsource/${src.slug} && import '@fontsource/${src.slug}/${resolved.weight}.css'; -->`;
    } else if (src.id === 'fontshare') {
      const url = cssUrlsFor(entry, resolved.weight)[0];
      head = `<link rel="stylesheet" href="${url}">`;
      extra = `\n<!-- Download the family + licence from ${src.page} -->`;
    } else if (src.id === 'fontlibrary') {
      const url = cssUrlsFor(entry, resolved.weight)[0];
      head = `<link rel="stylesheet" href="${url}">`;
      extra = src.download ? `\n<!-- Download the ZIP: ${absoluteDownload(src.download)} -->` : '';
    }
    return `<!-- ${entry.name} · ${SOURCE_LABEL[src.id]} · ${entry.license} -->\n${head}\n<style>\n  .${cls} { font-family: ${cssFamily(resolved.family)}, ${fallback}; font-weight: ${resolved.weight}; }\n</style>${extra}`;
  }
  function buildPrompt(entry, opts = {}) {
    const context = opts.context || state.context;
    const ctx = CONTEXTS[context] || CONTEXTS.hero;
    const text = (opts.text ?? state.text ?? '').trim() || 'Make something people remember.';
    const size = opts.size || ctx.size; const wantedWeight = Number(opts.weight) || ctx.weight; const track = Number.isFinite(opts.track) ? opts.track : ctx.track; const theme = opts.theme || state.theme;
    const resolved = resolveFont(entry, wantedWeight);
    const src = previewSource(entry);
    const sourceLines = entry.sources.map((s) => `${SOURCE_LABEL[s.id]} — ${s.page}`).join('; ');
    const designers = entry.designers && entry.designers.length ? entry.designers.join(', ') : 'see source page';
    const weightsTxt = entry.weights.length > 1 ? `${entry.weights[0]}–${entry.weights[entry.weights.length - 1]} (${entry.weights.join(', ')})` : String(entry.weights[0] || 400);
    const nearby = Math.abs(resolved.weight - wantedWeight) > 0 ? ` — closest available weight to the requested ${wantedWeight}` : '';
    const embed = embedSnippet(entry, resolved.weight);
    const downloadLine = src.id === 'fontlibrary' && src.download ? ` (download: ${absoluteDownload(src.download)})` : '';
    const lines = [
      'You are implementing a typography decision on a website. Use this exact font — do not substitute a lookalike, a system default or a different weight.',
      '',
      'FONT DECISION',
      `- Family: ${entry.name} (HeySVGs font id: "${entry.id}")`,
      `- Source${entry.sources.length > 1 ? 's' : ''}: ${sourceLines}`,
      `- Licence: ${entry.licenseName || entry.license} (${entry.license}) — respect attribution and redistribution terms; link to the source page.`,
      `- Classification: ${CAT_LABEL[entry.category] || entry.category} · available weights: ${weightsTxt} · ${entry.variable ? 'variable font' : 'static weights'} · styles: ${(entry.styles || ['normal']).join(', ')}.`,
      `- Designer(s): ${designers}`,
      entry.blurb ? `- About: ${entry.blurb}` : null,
      `- Font Library preview: ${SITE}/fonts.html?font=${encodeURIComponent(entry.id)}`,
      `- Agent API: if the HeySVGs MCP server is connected, call get_font({ id: "${entry.id}", context: "${context}" }) for the full record and CSS; otherwise fetch ${SITE}/fonts/index.json and locate id "${entry.id}".`,
      '',
      'WHAT I WANT',
      `- Role / context: ${ctx.label} — ${ctx.desc}.`,
      `- Apply "${entry.name}" to ${ctx.apply}`,
      `- Starting copy (use this exact text as the preview headline/paragraph): "${text}"`,
      `- Starting typography: ${size}px · weight ${resolved.weight}${nearby} · letter-spacing ${(track / 100).toFixed(2)}em · ${theme === 'dark' ? 'dark' : 'light'} theme.`,
      `- Font stack: ${fullStack(resolved.family, entry)}`,
      '',
      'HOW TO LOAD IT',
      '```html',
      embed,
      '```',
      `- Production recommendation: self-host the font files from the source page (${src.page})${downloadLine} using @font-face + font-display: swap, and preload only the primary weight. Do not alter the font name, rasterize the text, or re-host modified files under the same name.`,
      src.id === 'fontsource' ? `- Fontsource package: @fontsource/${src.slug} (weights available: ${(src.weights || []).join(', ')}).` : null,
      '',
      'IMPLEMENTATION CHECKLIST',
      `- Build the real section/page in the "${ctx.label}" context — not a swatch grid. Apply the font only to the elements specified above and keep the rest of the UI in a neutral sans (e.g. DM Sans / system-ui).`,
      `- Confirm the webfont actually loads: document.fonts.check('${resolved.weight} 24px "${resolved.family.replace(/"/g, '')}"') should be true; avoid a permanent fallback flash.`,
      '- Make it responsive with clamp()/fluid sizing between 360px, 768px and 1440px; check wrapping, clipping, line length, contrast, focus states and prefers-reduced-motion.',
      '- Keep the requested weight, size and tracking as the starting point. If accessibility or layout forces a change, state exactly what you changed and why.',
      '- When finished, reply with: exact font family + import used, files changed, fallback stack, verification steps, and any follow-up typography suggestions.',
    ];
    return lines.filter((l) => l !== null && l !== undefined).join('\n').replace(/\n\n+/g, '\n\n');
  }

  // ── Full web page preview ──────────────────────────────────────────────
  function pageDoc(entry, o = {}) {
    const ctxName = o.context || state.context;
    const ctx = CONTEXTS[ctxName] || CONTEXTS.hero;
    const text = String(o.text ?? state.text ?? '').trim() || 'Make something people remember.';
    const theme = o.theme || state.theme;
    const dark = theme === 'dark';
    const size = Number(o.size) || ctx.size;
    const wantedWeight = Number(o.weight) || ctx.weight;
    const track = Number.isFinite(o.track) ? o.track : ctx.track;
    const resolved = resolveFont(entry, wantedWeight);
    const links = cssUrlsFor(entry, resolved.weight).map((u) => `<link rel="stylesheet" href="${esc(u)}">`).join('\n');
    const safeText = esc(text).replace(/\n/g, '<br>');
    const plainText = esc(text.replace(/\s+/g, ' '));
    const stack = resolved.stack;
    const fw = resolved.weight;
    const tr = `${track / 100}em`;
    const src = previewSource(entry);
    const btnFont = ctxName === 'button' || ctxName === 'landing';
    const navFont = ctxName === 'nav' || ctxName === 'landing' || ctxName === 'logo';
    const ff = (cls, tag = 'span') => `<${tag} class="ff ${cls || ''}">${safeText}</${tag}>`;
    const btnFf = (cls, label) => `<span class="${cls}${btnFont ? ' ff' : ''}"${btnFont ? ' style="font-size:inherit"' : ''}>${label}</span>`;

    const featureCards = (useFont) => `<div class="feature-grid">
      <article class="card"><div class="ico">✦</div><h3 class="${useFont ? 'ff ff-h3' : ''}">${useFont ? plainText.slice(0, 36) : 'Ship in an afternoon'}</h3><p>Everything you need to go from blank repo to polished launch page, without assembling five libraries.</p></article>
      <article class="card"><div class="ico">◎</div><h3 class="${useFont ? 'ff ff-h3' : ''}">${useFont ? 'Built to convert' : 'Looks right everywhere'}</h3><p>Considered spacing, accessible contrast and typography that keeps its rhythm from 360px to 1440px.</p></article>
      <article class="card"><div class="ico">↗</div><h3 class="${useFont ? 'ff ff-h3' : ''}">${useFont ? 'Ready for demo day' : 'Made for demo day'}</h3><p>Copy-paste components, a clear story and a landing page that feels finished before the timer runs out.</p></article>
    </div>`;

    let nav = `<header class="site-nav"><div class="wrap nav-in"><a class="logo${navFont ? ' ff' : ''}" href="#">${ctxName === 'logo' ? plainText : 'Northstar'}</a><div class="nav-links">${['Product', 'Solutions', 'Pricing', 'Docs'].map((x) => `<span class="${ctxName === 'nav' ? 'ff ff-nav' : ''}">${x}</span>`).join('')}</div><span class="nav-cta${btnFont || ctxName === 'nav' ? ' ff' : ''}">${ctxName === 'button' ? safeText : 'Get started'}</span></div></header>`;
    let main = '';

    if (ctxName === 'hero' || ctxName === 'landing') {
      const all = ctxName === 'landing';
      main = `<main>
        <section class="page hero"><div class="wrap hero-grid">
          <div>
            <span class="eyebrow">● New · Spring release 2.0</span>
            <h1 class="ff hero-title">${safeText}</h1>
            <p class="lead">Northstar turns scattered notes into a plan that actually sticks — clear priorities, calm workflows and a dashboard your whole team will open every morning.</p>
            <div class="row">${btnFf('btn', all ? safeText : 'Get started')}<span class="ghost-link">See how it works →</span></div>
            <div class="micro">Free for students · No credit card · Exports to your favourite tools</div>
          </div>
          <div class="hero-card" aria-hidden="true">
            <div class="hc-top"><span class="dot"></span> Today’s focus</div>
            <div class="hc-big">${all ? plainText.slice(0, 28) : 'A calmer way to ship'}</div>
            <div class="hc-bar"><i style="width:78%"></i></div>
            <div class="hc-list"><span>✓ Research brief</span><span>✓ Landing page copy</span><span>○ Demo script</span></div>
            <div class="hc-pill">On track · 4 days left</div>
          </div>
        </div></section>
        <section class="page section"><div class="wrap"><span class="eyebrow">Why teams switch</span><h2 class="${all ? 'ff ff-h2' : 'h2'}">${all ? plainText.slice(0, 44) : 'Everything you need to move faster.'}</h2><p class="lead narrow">A complete toolkit for landing pages, pitch narratives and product demos.</p>${featureCards(all)}</div></section>
        <section class="page section band"><div class="wrap cta-band"><div><span class="eyebrow">Start tonight</span><h2 class="${all ? 'ff ff-h2' : 'h2'}">${all ? plainText.slice(0, 40) : 'Ready when you are.'}</h2><p class="lead narrow">Bring the idea. We’ll bring the type, the tokens and the momentum.</p></div><div class="row">${btnFf('btn big', all ? safeText : 'Get started free')}</div></div></section>
      </main>`;
    } else if (ctxName === 'heading') {
      main = `<main>
        <section class="page"><div class="wrap">
          <span class="eyebrow">Section 02 · Overview</span>
          <h2 class="ff hero-title" style="font-size:clamp(30px,${size}px,96px)">${safeText}</h2>
          <p class="lead narrow">The section heading sets the tone for every block below it. Supporting copy stays in the neutral UI sans.</p>
          <div class="feature-grid">
            <article class="card"><div class="ico">✦</div><h3 class="ff ff-h3">Fast by default</h3><p>Zero dependencies, instant loads and static files you can deploy anywhere.</p></article>
            <article class="card"><div class="ico">◎</div><h3 class="ff ff-h3">Consistent rhythm</h3><p>Every heading uses the same family, weight and tracking tuned for clarity.</p></article>
            <article class="card"><div class="ico">↗</div><h3 class="ff ff-h3">Ready to hand off</h3><p>Names, tokens and rules are written down so agents and teammates stay aligned.</p></article>
          </div>
        </div></section>
        <section class="page section alt"><div class="wrap txt-center"><span class="eyebrow">Another block</span><h2 class="ff ff-h2">${plainText.slice(0, 60)}</h2><p class="lead narrow">The same family works across H2 and H3 scales without losing character.</p></div></section>
      </main>`;
    } else if (ctxName === 'body') {
      main = `<main><section class="page"><div class="wrap-narrow article-body">
        <span class="eyebrow">Essay · 6 min read</span>
        <h1 class="display-h">The quiet craft of shipping</h1>
        <p class="byline">By Staff Writer · Typography specimen</p>
        <p class="ff body-p">${safeText}</p>
        <p class="ff body-p">Great typography rarely announces itself. It shows up as a comfortable line length, a generous line height and a rhythm that carries a reader from the headline to the final call to action without friction.</p>
        <blockquote class="pull">“Good type is invisible until it’s missing.”</blockquote>
        <p class="ff body-p">At small sizes, test the spacing between letters, the shape of your punctuation and how quickly long words wrap. At larger sizes, look at how the family holds its personality across a full paragraph.</p>
        <div class="card note-card"><h3>Pair it well</h3><p>Keep headings in Bricolage Grotesque or another display face and let this family handle reading copy. Both roles need contrast in width, weight or voice.</p></div>
      </div></section></main>`;
    } else if (ctxName === 'button') {
      main = `<main><section class="page hero"><div class="wrap-narrow txt-center">
        <span class="eyebrow">Ready when you are</span>
        <h1 class="display-h">Turn ideas into a launch.</h1>
        <p class="lead">Buttons carry the action. Here is how your label reads as the primary button on a real page.</p>
        <div class="row center"><span class="btn big ff" style="font-size:clamp(16px,${size}px,32px)">${safeText}</span><span class="btn ghost ff" style="font-size:clamp(15px,${Math.max(14, size - 2)}px,28px)">Talk to sales</span></div>
        <div class="card demo-card">
          <div class="demo-row"><span class="demo-label">Invite teammates</span><span class="btn small ff" style="font-size:${Math.min(22, Math.max(12, size - 4))}px">${plainText.slice(0, 28)}</span></div>
          <div class="demo-row"><span class="demo-label">Publish landing page</span><span class="btn small ghost ff" style="font-size:${Math.min(22, Math.max(12, size - 4))}px">Publish now</span></div>
          <div class="demo-row"><span class="demo-label">Start free trial</span><span class="btn small ff" style="font-size:${Math.min(22, Math.max(12, size - 4))}px">Start free trial</span></div>
        </div>
        <p class="micro">Primary, secondary and small buttons in the same family at three sizes.</p>
      </div></section></main>`;
    } else if (ctxName === 'nav') {
      main = `<main><section class="page"><div class="wrap">
        <span class="eyebrow">Navigation &amp; links</span>
        <h1 class="display-h">Wayfinding starts with the wordmark.</h1>
        <p class="lead narrow">The header above uses the selected family for the brand name and navigation labels. Below, the same treatment at larger scale with a real menu card.</p>
        <div class="nav-showcase card">
          <div class="demo-nav"><span class="ff" style="font-size:clamp(20px,${size}px,40px)">${safeText}</span><div class="demo-links"><span class="ff">Product</span><span class="ff">Solutions</span><span class="ff">Pricing</span><span class="ff">Docs</span></div><span class="btn small ff">Start free</span></div>
          <div class="menu-card"><span class="eyebrow">Menu preview</span><div class="menu-links"><span class="ff">Overview</span><span class="ff">Features</span><span class="ff">Integrations</span><span class="ff">Customers</span><span class="ff">Changelog</span></div></div>
        </div>
      </div></section></main>`;
    } else if (ctxName === 'card') {
      main = `<main><section class="page"><div class="wrap">
        <span class="eyebrow">Product features</span>
        <h1 class="display-h">Built for the way you work.</h1>
        <p class="lead narrow">Card titles use the selected family; descriptions and buttons stay in the neutral sans.</p>
        <div class="feature-grid">
          <article class="card"><div class="ico">✦</div><h3 class="ff ff-h3" style="font-size:clamp(22px,${size}px,46px)">${safeText}</h3><p>Turn a rough idea into a structured plan with goals, owners and dates everyone can see.</p><div class="row"><span class="btn small">Open project</span></div></article>
          <article class="card"><div class="ico">◎</div><h3 class="ff ff-h3" style="font-size:clamp(22px,${size}px,46px)">${plainText.slice(0, 42)}</h3><p>Clear cards and calm surfaces keep the important details easy to scan on any screen.</p><div class="row"><span class="btn small">Learn more</span></div></article>
          <article class="card"><div class="ico">↗</div><h3 class="ff ff-h3" style="font-size:clamp(22px,${size}px,46px)">${plainText.slice(0, 30)}</h3><p>Everything stays modular, accessible and ready to ship when the demo starts.</p><div class="row"><span class="btn small">Try it free</span></div></article>
        </div>
      </div></section></main>`;
    } else if (ctxName === 'quote') {
      main = `<main><section class="page quote-page"><div class="wrap-narrow">
        <span class="eyebrow">Customer story</span>
        <div class="quote-mark">“</div>
        <blockquote class="ff quote-big">${safeText}</blockquote>
        <p class="quote-cite">Alex Rivera · Founder, Northstar</p>
        <div class="quote-grid">
          <div class="card"><p class="ff quote-small">“${plainText.slice(0, 80)}”</p><span class="micro">Priya N. · Product lead</span></div>
          <div class="card"><p class="ff quote-small">“${plainText.slice(0, 70)}”</p><span class="micro">Sam K. · Design engineer</span></div>
        </div>
      </div></section></main>`;
    } else if (ctxName === 'logo') {
      main = `<main><section class="page logo-page"><div class="wrap">
        <span class="eyebrow">Brand wordmark</span>
        <div class="logo-board">
          <div class="logo-lockup"><span class="logo-mark">✦</span><span class="ff logo-big">${safeText}</span></div>
          <div class="logo-row"><div class="logo-tile light"><span class="ff logo-sm">${plainText.slice(0, 16)}</span></div><div class="logo-tile dark"><span class="ff logo-sm">${plainText.slice(0, 16)}</span></div><div class="logo-tile lime"><span class="ff logo-sm">${plainText.slice(0, 16)}</span></div></div>
        </div>
        <p class="lead narrow txt-center">Wordmark shown large, then as a compact lockup across light, dark and accent surfaces. Navigation around it stays neutral so the mark leads.</p>
      </div></section></main>`;
    } else if (ctxName === 'code') {
      main = `<main><section class="page"><div class="wrap">
        <span class="eyebrow">Developer quickstart</span>
        <h1 class="display-h">Ship it from the terminal.</h1>
        <p class="lead narrow">Code, inline snippets and terminal output use the selected family; headings and surrounding copy stay in the sans.</p>
        <div class="code-window"><div class="code-bar"><i></i><i></i><i></i><span>~/northstar — zsh</span></div><pre class="ff code-block">$ ${safeText}
$ npm install @fontsource/${esc(previewSource(entry).slug || entry.id)}
$ npm run build
<span class="code-ok">✓ built in 1.42s</span>
<span class="code-dim">→ Local: http://localhost:4173/fonts.html</span></pre></div>
        <div class="card note-card"><p>Inline code example: <code class="ff">const font = "${esc(resolved.family)}";</code></p></div>
      </div></section></main>`;
    } else if (ctxName === 'poster') {
      main = `<main><section class="page poster-page"><div class="wrap">
        <div class="poster">
          <div class="poster-top"><span>Northstar presents</span><span>08 · 24 · 2026</span></div>
          <div class="ff poster-title">${safeText}</div>
          <div class="poster-bottom"><div><span class="poster-k">Live in</span><b>Berlin · Main Hall</b></div><div><span class="poster-k">Doors</span><b>19:00 · Late entry 21:00</b></div><div><span class="poster-k">Tickets</span><b>From $18</b></div></div>
        </div>
        <p class="lead narrow">Poster and event flyer context: the display family carries the title while practical details stay readable in the neutral sans.</p>
      </div></section></main>`;
    } else if (ctxName === 'article') {
      main = `<main><section class="page"><div class="wrap-narrow article-body">
        <span class="eyebrow">Design · 8 min read</span>
        <h1 class="ff ff-hero" style="font-size:clamp(34px,${size}px,96px)">${safeText}</h1>
        <p class="lead">A standfirst in the surrounding UI sans gives the headline room to breathe and tells the reader why this story matters.</p>
        <div class="byline-row"><span class="avatar">A</span><span>By Amara Okafor · June 2026 · 8 min read</span></div>
        <div class="rule"></div>
        <div class="two-col"><p class="drop">The best editorial pages treat typography as structure. A distinctive headline face draws the eye in; a calm text face keeps the reader moving through the piece.</p><p>Pull the headline into three or four lines, keep the measure around 65 characters and let whitespace do as much work as the type itself. On small screens, drop the headline one step and keep the deck close.</p></div>
      </div></section></main>`;
    } else if (ctxName === 'pricing') {
      main = `<main><section class="page"><div class="wrap">
        <div class="txt-center"><span class="eyebrow">Pricing</span><h1 class="display-h">Simple plans that scale with you.</h1><p class="lead">Price figures and plan names use the selected family; feature lists and buttons stay in the sans.</p></div>
        <div class="price-grid">
          <article class="card price-card"><h3>Starter</h3><p class="micro">For side projects</p><div class="price-fig"><span class="ff">$0</span><small>/month</small></div><ul><li>1 workspace</li><li>3 projects</li><li>Community support</li></ul><span class="btn ghost">Start free</span></article>
          <article class="card price-card featured"><span class="pill">Most popular</span><h3 class="ff ff-h3">Pro</h3><p class="micro">For growing teams</p><div class="price-fig"><span class="ff" style="font-size:clamp(38px,${size}px,96px)">${safeText}</span><small>/month</small></div><ul><li>Unlimited projects</li><li>Shared libraries</li><li>Priority support</li></ul><span class="btn lime">Start free trial</span></article>
          <article class="card price-card"><h3 class="ff ff-h3">Scale</h3><p class="micro">For organisations</p><div class="price-fig"><span class="ff">$99</span><small>/month</small></div><ul><li>SSO &amp; audit logs</li><li>Custom roles</li><li>Dedicated manager</li></ul><span class="btn ghost">Talk to sales</span></article>
        </div>
      </div></section></main>`;
    } else {
      main = `<main><section class="page"><div class="wrap"><h1 class="ff hero-title">${safeText}</h1></div></section></main>`;
    }

    const specWeights = [...new Set([400, 500, 700, ...(entry.weights || [])])].filter((w) => (entry.weights || [400]).includes(w)).slice(0, 6);
    const specHtml = specWeights.map((w) => {
      const r = resolveFont(entry, w);
      return `<div class="spec-row"><span class="spec-w">${r.weight}</span><span class="spec-sample ff" style="font-family:${esc(r.stack)};font-weight:${r.weight}">Aa Bb Cc 0123456789</span></div>`;
    }).join('');

    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(entry.name)} — ${esc(ctx.label)} preview</title>
<link rel="stylesheet" href="${SITE}/assets/fonts/pack-fonts.css">
${links}
<style>
*{box-sizing:border-box} html{scroll-behavior:auto} body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--ui);line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:hidden}
:root{--bg:${dark ? '#111018' : '#FBF8F1'};--ink:${dark ? '#F7F3EA' : '#17141F'};--muted:${dark ? 'rgba(247,243,234,.64)' : '#5A5363'};--card:${dark ? '#1D1927' : '#FFFDF7'};--soft:${dark ? '#262132' : '#F3EEE3'};--line:${dark ? 'rgba(255,255,255,.14)' : 'rgba(23,20,31,.14)'};--lime:#D7FF3F;--purple:${dark ? '#A994FF' : '#6C4DFF'};--font:${stack};--fs:${size}px;--fw:${fw};--track:${tr};--ui:'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--display:'Bricolage Grotesque','DM Sans',system-ui,sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace}
a{color:inherit;text-decoration:none} .wrap{width:min(1120px,calc(100% - 48px));margin-inline:auto} .wrap-narrow{width:min(820px,calc(100% - 48px));margin-inline:auto}
.ff{font-family:var(--font);font-weight:var(--fw);letter-spacing:var(--track);font-style:normal}
.site-nav{border-bottom:1.5px solid var(--line);background:var(--bg);position:sticky;top:0;z-index:5}.nav-in{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:64px}.logo{font:800 1.2rem/1 var(--display);letter-spacing:-.03em}.nav-links{display:flex;gap:22px;font:600 .82rem/1 var(--ui);color:var(--muted)}.nav-cta{padding:9px 15px;border-radius:999px;background:var(--ink);color:var(--bg);font:700 .8rem/1 var(--ui);white-space:nowrap}
.page{padding:58px 0}.hero{padding:70px 0 60px}.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:44px;align-items:center}.eyebrow{display:inline-flex;align-items:center;gap:6px;margin-bottom:14px;font:600 10px/1.3 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--purple)}
.hero-title{font-size:clamp(32px,var(--fs),108px)!important;line-height:.98!important;margin:0 0 18px;overflow-wrap:anywhere}.ff-h2{font-size:clamp(28px,calc(var(--fs) * .72),72px);line-height:1.02;margin:0 0 12px;overflow-wrap:anywhere}.ff-h3{font-size:clamp(20px,calc(var(--fs) * .5),42px);line-height:1.1;margin:0 0 8px;overflow-wrap:anywhere}.ff-hero{line-height:.98;margin:0 0 16px;overflow-wrap:anywhere}
.display-h{font:800 clamp(2rem,4.5vw,3.6rem)/.98 var(--display);letter-spacing:-.045em;margin:0 0 16px}.h2{font:800 clamp(1.6rem,3.4vw,2.8rem)/1 var(--display);letter-spacing:-.04em;margin:0 0 12px}
.lead{font-size:1.04rem;line-height:1.62;color:var(--muted);margin:0 0 20px;max-width:640px}.narrow{max-width:560px}.txt-center{text-align:center}.txt-center .lead{margin-inline:auto}.row{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:22px}.row.center{justify-content:center}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:.82em 1.35em;border-radius:999px;background:var(--ink);color:var(--bg);border:1.5px solid var(--ink);font:700 clamp(14px,var(--fs),28px)/1.1 var(--ui);white-space:nowrap;text-align:center}.btn.big{padding:.85em 1.5em;font-size:clamp(16px,var(--fs),32px)}.btn.small{padding:.62em 1em;font-size:clamp(11px,calc(var(--fs) * .78),20px)}.btn.ghost{background:transparent;color:var(--ink)}.btn.lime{background:var(--lime);color:#17141F;border-color:#17141F}.ghost-link{font:700 .9rem/1 var(--ui);color:var(--muted)}.micro{font:500 .74rem/1.5 var(--mono);color:var(--muted);margin-top:14px}
.hero-card{padding:24px;border:2px solid var(--ink);border-radius:24px;background:var(--card);box-shadow:8px 8px 0 var(--ink)}.hc-top{display:flex;align-items:center;gap:8px;font:600 .72rem/1 var(--mono);text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}.dot{width:9px;height:9px;border-radius:50%;background:var(--lime);border:1.5px solid var(--ink)}.hc-big{font:800 1.9rem/1.05 var(--display);letter-spacing:-.03em;margin:18px 0}.hc-bar{height:10px;border-radius:999px;background:var(--soft);border:1.5px solid var(--line);overflow:hidden;margin-bottom:18px}.hc-bar i{display:block;height:100%;background:var(--purple)}.hc-list{display:flex;flex-direction:column;gap:8px;font:600 .86rem/1.4 var(--ui)}.hc-list span{display:block;padding:9px 11px;border:1.5px solid var(--line);border-radius:10px;background:var(--soft)}.hc-pill{display:inline-flex;margin-top:16px;padding:7px 10px;border-radius:999px;background:var(--lime);color:#17141F;font:700 .7rem/1 var(--mono)}
.section{padding:64px 0;border-top:1.5px solid var(--line)}.band{background:var(--soft)}.cta-band{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap}.feature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:28px}.card{padding:22px;border:1.5px solid var(--line);border-radius:18px;background:var(--card)}.card .ico{width:38px;height:38px;display:grid;place-items:center;border:1.5px solid var(--ink);border-radius:11px;background:var(--lime);color:#17141F;font-size:1.1rem;margin-bottom:16px}.card h3{font:800 1.1rem/1.2 var(--display);letter-spacing:-.02em;margin:0 0 8px}.card p{margin:0;font-size:.9rem;line-height:1.6;color:var(--muted)}.card h3.ff{font-family:var(--font);font-weight:var(--fw)}
.article-body{padding-bottom:10px}.body-p{font-family:var(--font);font-weight:var(--fw);letter-spacing:var(--track);font-size:var(--fs)!important;line-height:1.65;margin:0 0 20px}.byline{font:500 .8rem/1.4 var(--mono);color:var(--muted);margin:0 0 26px}.pull{border-left:4px solid var(--purple);margin:28px 0;padding:4px 0 4px 20px;font:700 1.45rem/1.35 var(--display);letter-spacing:-.02em}.note-card{margin-top:28px}.byline-row{display:flex;align-items:center;gap:10px;font:500 .8rem/1.4 var(--mono);color:var(--muted);margin:18px 0}.avatar{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:var(--ink);color:var(--bg);font:700 .8rem/1 var(--ui)}.rule{height:1.5px;background:var(--line);margin:20px 0}.two-col{display:grid;grid-template-columns:1fr 1fr;gap:24px;font-size:.96rem;line-height:1.7;color:var(--muted)}.two-col .drop::first-letter{font:800 3.3rem/.9 var(--display);float:left;padding:4px 8px 0 0;color:var(--ink)}
.demo-card{margin:28px auto 0;max-width:560px;text-align:left}.demo-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 0;border-bottom:1px solid var(--line)}.demo-row:last-child{border-bottom:0}.demo-label{font:600 .86rem/1.3 var(--ui)}
.nav-showcase{padding:26px;margin-top:28px}.demo-nav{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding:14px 16px;border:1.5px solid var(--line);border-radius:14px;background:var(--soft)}.demo-links{display:flex;gap:18px;flex-wrap:wrap;font-size:var(--fs)}.menu-card{margin-top:20px;padding:20px;border:1.5px dashed var(--line);border-radius:14px}.menu-links{display:grid;grid-template-columns:repeat(2,1fr);gap:10px 24px;font-size:clamp(20px,var(--fs),44px)}.menu-links span{padding:8px 0;border-bottom:1px solid var(--line)}
.quote-page{padding:80px 0}.quote-mark{font:800 5rem/.7 Georgia,serif;color:var(--purple);margin-bottom:12px}.quote-big{margin:0 0 18px;font-size:clamp(26px,var(--fs),72px)!important;line-height:1.16!important;overflow-wrap:anywhere}.quote-cite{font:600 .86rem/1.4 var(--mono);color:var(--muted);margin:0 0 34px}.quote-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.quote-small{font-size:clamp(18px,calc(var(--fs) * .7),32px)!important;line-height:1.25;margin:0 0 12px}
.logo-page{text-align:center}.logo-board{padding:52px 24px;border:2px solid var(--ink);border-radius:24px;background:var(--card);box-shadow:8px 8px 0 var(--ink);margin-bottom:28px}.logo-lockup{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:36px}.logo-mark{display:grid;place-items:center;width:clamp(44px,7vw,76px);height:clamp(44px,7vw,76px);border-radius:22px;background:var(--ink);color:var(--lime);font-size:clamp(22px,3.5vw,38px)}.logo-big{font-size:clamp(38px,calc(var(--fs) * 1.5),120px)!important;line-height:1!important;text-transform:uppercase;overflow-wrap:anywhere}.logo-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.logo-tile{padding:22px 10px;border-radius:16px;border:1.5px solid var(--line);display:grid;place-items:center;min-height:110px}.logo-tile.light{background:#FBF8F1;color:#17141F}.logo-tile.dark{background:#17141F;color:#F7F3EA}.logo-tile.lime{background:var(--lime);color:#17141F}.logo-sm{font-size:clamp(18px,calc(var(--fs) * .55),38px)!important;line-height:1.05;text-transform:uppercase;overflow-wrap:anywhere}
.code-window{border-radius:16px;overflow:hidden;border:2px solid var(--ink);background:#14111C;color:#F7F3EA;margin:26px 0;box-shadow:6px 6px 0 var(--ink)}.code-bar{display:flex;align-items:center;gap:6px;padding:11px 14px;background:#221D2E;font:500 .7rem/1 var(--mono);color:rgba(247,243,234,.55)}.code-bar i{width:9px;height:9px;border-radius:50%;background:#FF7A45}.code-bar i:nth-child(2){background:#FFD93D}.code-bar i:nth-child(3){background:#7BE495}.code-bar span{margin-left:10px}.code-block{margin:0;padding:20px;font-family:var(--font);font-weight:var(--fw);letter-spacing:var(--track);font-size:clamp(13px,var(--fs),26px)!important;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}.code-ok{color:#8BE28B}.code-dim{color:#9C95AA}.note-card code{font-family:var(--font);background:var(--soft);padding:2px 6px;border-radius:5px}
.poster-page{padding:32px 0 64px}.poster{padding:clamp(24px,4vw,54px);border-radius:26px;background:#17141F;color:#F7F3EA;box-shadow:8px 8px 0 var(--purple);margin-bottom:26px;position:relative;overflow:hidden}.poster::after{content:'';position:absolute;right:-70px;top:-70px;width:240px;height:240px;border-radius:50%;background:var(--lime);opacity:.92;pointer-events:none}.poster-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;position:relative;z-index:1;font:600 .72rem/1.2 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--lime);margin-bottom:clamp(40px,10vw,110px)}.poster-title{position:relative;z-index:1;font-size:clamp(40px,calc(var(--fs) * 1.2),136px)!important;line-height:.9!important;text-transform:uppercase;max-width:880px;overflow-wrap:anywhere}.poster-bottom{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:clamp(34px,7vw,80px);padding-top:18px;border-top:1px solid rgba(255,255,255,.22);position:relative;z-index:1}.poster-k{display:block;font:600 .64rem/1.2 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(247,243,234,.55);margin-bottom:5px}.poster-bottom b{font:700 .88rem/1.3 var(--ui)}
.price-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px;align-items:stretch}.price-card{display:flex;flex-direction:column;gap:8px}.price-card.featured{border:2px solid var(--ink);box-shadow:5px 5px 0 var(--ink);position:relative}.pill{align-self:flex-start;padding:5px 9px;border-radius:999px;background:var(--lime);color:#17141F;font:700 .64rem/1 var(--mono);text-transform:uppercase;letter-spacing:.05em;border:1.5px solid var(--ink)}.price-fig{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:10px 0 6px;min-height:66px}.price-fig .ff{font-size:clamp(34px,var(--fs),84px);line-height:1;overflow-wrap:anywhere}.price-card:not(.featured) .price-fig .ff{font-size:clamp(34px,calc(var(--fs) * .86),72px)}.price-fig small{font:600 .78rem/1 var(--mono);color:var(--muted)}.price-card ul{list-style:none;margin:8px 0 18px;padding:0;display:flex;flex-direction:column;gap:7px;font:500 .86rem/1.4 var(--ui);color:var(--muted)}.price-card li::before{content:'✓';color:var(--purple);font-weight:700;margin-right:7px}.price-card .btn{margin-top:auto;align-self:stretch;justify-content:center}
.specimen{border-top:1.5px solid var(--line);background:var(--soft);padding:28px 0}.specimen-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}.specimen-head h2{margin:0;font:800 1.15rem/1.2 var(--display);letter-spacing:-.02em}.specimen-head span{font:500 .68rem/1.4 var(--mono);color:var(--muted)}.spec-row{display:flex;align-items:baseline;gap:16px;padding:9px 0;border-top:1px solid var(--line)}.spec-w{flex:none;width:46px;font:600 .7rem/1 var(--mono);color:var(--muted)}.spec-sample{font-size:clamp(20px,2.5vw,32px);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.site-foot{border-top:1.5px solid var(--line);padding:22px 0 30px;font:500 .72rem/1.5 var(--mono);color:var(--muted)}.site-foot .wrap{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
@media (max-width:820px){.hero-grid{grid-template-columns:1fr;gap:30px}.feature-grid,.price-grid{grid-template-columns:1fr}.two-col{grid-template-columns:1fr}.quote-grid{grid-template-columns:1fr}.poster-bottom{grid-template-columns:1fr}.nav-links{display:none}.logo-row{grid-template-columns:1fr}.spec-sample{white-space:normal}.wrap,.wrap-narrow{width:calc(100% - 32px)}.page{padding:40px 0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head>
<body class="ctx-${esc(ctxName)}">
${nav}
${main}
<section class="specimen"><div class="wrap"><div class="specimen-head"><h2>${esc(entry.name)} · ${esc(CAT_LABEL[entry.category] || entry.category)}</h2><span>${esc(entry.licenseName || entry.license)} · ${esc(SOURCE_LABEL[entry.preview])} · ${fmt(entry.weights.length)} weight${entry.weights.length === 1 ? '' : 's'}</span></div>${specHtml}</div></section>
<footer class="site-foot"><div class="wrap"><span>Preview of ${esc(entry.name)} · actual webfont loaded from ${esc(SOURCE_LABEL[entry.preview])} (${esc(src.page)})</span><span>Stack: ${esc(entry.name)} · ${esc(entry.license)} · rendered by Hackpack × HeySVGs Font Library</span></div></footer>
</body></html>`;
  }

  // ── Modal controls ─────────────────────────────────────────────────────
  function modalResolved() { return activeFont ? resolveFont(activeFont, modalState.weight) : null; }
  function syncModalControls() {
    const ctxSel = $('#fl-pd-context'); if (ctxSel) ctxSel.value = modalState.context;
    $$('#fl-pd-theme [data-pd-theme]').forEach((b) => { const on = b.dataset.pdTheme === modalState.theme; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('#fl-pd-device [data-pd-device]').forEach((b) => { const on = b.dataset.pdDevice === modalState.device; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    const wrap = $('#fl-page-frame-wrap'); if (wrap) wrap.classList.toggle('is-mobile', modalState.device === 'mobile');
  }
  function renderModal() {
    if (!activeFont) return;
    const frame = $('#fl-page-frame'); if (!frame) return;
    const resolved = modalResolved();
    frame.srcdoc = pageDoc(activeFont, { text: state.text, context: modalState.context, theme: modalState.theme, size: modalState.size, weight: modalState.weight, track: modalState.track });
    const src = previewSource(activeFont);
    const note = $('#fl-pd-note');
    if (note) note.textContent = `${CONTEXTS[modalState.context].label} · ${modalState.size}px · weight ${resolved.weight} · ${(modalState.track / 100).toFixed(2)}em · real webfont from ${SOURCE_LABEL[src.id]}`;
    const srcLink = $('#fl-pd-source'); if (srcLink) srcLink.href = src.page;
    syncModalControls();
  }
  function fillPreviewHeader() {
    if (!activeFont) return;
    const f = activeFont;
    const r = resolveFont(f, modalState.weight);
    $('#fl-pd-badges').innerHTML = `Web page preview · ${badgesHtml(f)}`;
    $('#fl-pd-title').textContent = f.name;
    const designers = f.designers && f.designers.length ? ` · by ${f.designers.join(', ')}` : '';
    $('#fl-pd-meta').textContent = `${CAT_LABEL[f.category] || f.category} · ${f.licenseName || f.license} · ${f.weights.length > 1 ? `${f.weights[0]}–${f.weights[f.weights.length - 1]}` : f.weights[0]} weights${f.variable ? ' · variable' : ''}${designers}`;
    const src = previewSource(f);
    const srcLink = $('#fl-pd-source'); if (srcLink) srcLink.href = src.page;
    void r;
  }
  function openPreview(font) {
    if (!font) return;
    activeFont = font;
    modalState.context = state.context; modalState.theme = state.theme; modalState.device = window.innerWidth < 700 ? 'mobile' : 'desktop';
    modalState.size = state.size; modalState.weight = state.weight; modalState.track = state.track;
    fillPreviewHeader(); renderModal();
    const dlg = $('#fl-preview-dialog');
    if (dlg && !dlg.open) { try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); } }
    document.body.classList.add('modal-open');
  }
  function openPrompt(font, opts) {
    if (!font) return;
    promptFont = font; promptOpts = opts || { context: state.context, text: state.text, size: state.size, weight: state.weight, track: state.track, theme: state.theme };
    const prompt = buildPrompt(font, promptOpts);
    $('#fl-qd-title').textContent = `${font.name} — ${CONTEXTS[promptOpts.context]?.label || 'Typography'} hand-off`;
    $('#fl-qd-sub').textContent = `${SOURCE_LABEL[font.preview]} · ${font.licenseName || font.license} · paste this into Cursor, Claude Code, Codex, OpenCode, Windsurf or any AI agent. It specifies the exact family, role, weight, CSS and QA steps.`;
    $('#fl-prompt-text').value = prompt;
    const src = previewSource(font); const link = $('#fl-prompt-source'); if (link) link.href = src.page;
    const dlg = $('#fl-prompt-dialog');
    if (dlg && !dlg.open) { try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); } }
    document.body.classList.add('modal-open');
  }
  function syncBodyLock() {
    const anyOpen = ['#fl-preview-dialog', '#fl-prompt-dialog'].some((s) => { const d = $(s); return d && d.open; });
    document.body.classList.toggle('modal-open', anyOpen);
  }
  async function copyMasterPrompt() {
    try {
      const md = await fetch('docs/INSTALL-MCP.md').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
      const m = md.match(/```text\s*\r?\n([\s\S]*?)\r?\n```/);
      const prompt = m ? m[1] : md;
      await copyText(prompt, 'Master MCP install prompt copied — paste it into your agent to install the HeySVGs MCP server (incl. search_fonts + get_font).');
    } catch (e) { toast('Could not load docs/INSTALL-MCP.md — open it directly from the footer.'); }
  }

  // ── UI sync / event wiring ─────────────────────────────────────────────
  function fillContextSelects() {
    const opts = Object.entries(CONTEXTS).map(([id, c]) => `<option value="${id}">${esc(c.label)} — ${esc(c.desc)}</option>`).join('');
    ['#fl-context', '#fl-pd-context'].forEach((sel) => { const el = $(sel); if (el) el.innerHTML = opts; });
  }
  function renderSourceCards() {
    const box = $('#fl-source-cards'); if (!box) return;
    box.innerHTML = (CATALOG.sources || []).map((s) => `<button type="button" class="fl-source-card" data-source="${esc(s.id)}" aria-pressed="false"><span class="sc-top"><b>${esc(s.name)}</b><span class="sc-count">${fmt(s.unique ?? s.families)} fonts</span></span><span>${esc(s.note || '')}</span></button>`).join('');
  }
  function renderFilterPills() {
    const cats = $('#fl-cats');
    if (cats) {
      const counts = {}; for (const f of ALL) counts[f.category] = (counts[f.category] || 0) + 1;
      const order = ['sans-serif', 'serif', 'display', 'handwriting', 'monospace', 'slab-serif', 'blackletter', 'icons', 'other'];
      cats.innerHTML = `<button type="button" class="fl-pill" data-cat="all">All <em>${fmt(ALL.length)}</em></button>` + order.filter((c) => counts[c]).map((c) => `<button type="button" class="fl-pill" data-cat="${c}">${esc(CAT_LABEL[c] || c)} <em>${fmt(counts[c])}</em></button>`).join('');
    }
    const src = $('#fl-source-pills');
    if (src) src.innerHTML = `<button type="button" class="fl-pill" data-source="all">All sources <em>${fmt(ALL.length)}</em></button>` + (CATALOG.sources || []).map((s) => `<button type="button" class="fl-pill" data-source="${esc(s.id)}">${esc(s.name)} <em>${fmt(s.unique ?? s.families)}</em></button>`).join('');
    const lic = $('#fl-license');
    if (lic) lic.innerHTML = `<option value="all">All licences</option>` + (CATALOG.licenseGroups || []).map((g) => `<option value="${esc(g.id)}">${esc(LIC_GROUP_LABEL[g.id] || g.id)} (${fmt(g.count)})</option>`).join('');
  }
  function syncFilterUI() {
    $$('#fl-cats [data-cat]').forEach((b) => { const on = b.dataset.cat === state.category; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('#fl-source-pills [data-source], #fl-source-cards [data-source]').forEach((b) => { const on = b.dataset.source === state.source; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    const lic = $('#fl-license'); if (lic) lic.value = state.license;
    const srt = $('#fl-sort'); if (srt) srt.value = state.sort;
    const v = $('#fl-variable'); if (v) v.checked = state.variableOnly;
    const fav = $('#fl-fav-filter'); if (fav) { fav.setAttribute('aria-pressed', String(state.favOnly)); }
    const fc = $('#fl-fav-count'); if (fc) fc.textContent = String(FAVS.size);
    const sc = $('#fl-search-clear'); if (sc) sc.hidden = !state.query;
    const sr = $('#fl-search'); if (sr && sr.value !== state.query) sr.value = state.query;
    const ctx = $('#fl-context'); if (ctx) ctx.value = state.context;
    $$('#fl-theme [data-theme]').forEach((b) => { const on = b.dataset.theme === state.theme; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    const w = $('#fl-weight'); if (w) w.value = String(state.weight);
    const sz = $('#fl-size'); if (sz) sz.value = String(state.size);
    const tr = $('#fl-tracking'); if (tr) tr.value = String(state.track);
    const txt = $('#fl-text'); if (txt && txt.value !== state.text) txt.value = state.text;
  }
  function syncControls() {
    applyGridStyle(); syncFilterUI();
  }
  function updateUrl() {
    if (!CATALOG) return;
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => {
      try {
        const p = new URLSearchParams();
        if (state.query.trim()) p.set('q', state.query.trim());
        if (state.category !== 'all') p.set('category', state.category);
        if (state.source !== 'all') p.set('source', state.source);
        if (state.license !== 'all') p.set('license', state.license);
        if (state.sort !== 'popular') p.set('sort', state.sort);
        if (state.context !== 'hero') p.set('context', state.context);
        if (state.text !== 'Make something people remember.') p.set('text', state.text);
        if (state.theme !== 'light') p.set('theme', state.theme);
        const q = p.toString();
        history.replaceState(null, '', location.pathname + (q ? '?' + q : ''));
      } catch (_) { /* ignore */ }
    }, 350);
  }
  function scheduleUrl() { updateUrl(); }
  function resetFilters() {
    state.query = ''; state.category = 'all'; state.source = 'all'; state.license = 'all'; state.variableOnly = false; state.sort = 'popular'; state.favOnly = false;
    applyFilters(true);
  }
  function toggleFav(id) {
    if (FAVS.has(id)) FAVS.delete(id); else FAVS.add(id);
    try { localStorage.setItem(PREF_KEY, JSON.stringify([...FAVS])); } catch (_) { /* ignore */ }
    const fav = FAVS.has(id);
    $$(`.fl-card[data-id="${CSS.escape(id)}"]`).forEach((card) => {
      const b = $('.fl-fav', card); if (b) { b.classList.toggle('is-on', fav); b.textContent = fav ? '★' : '☆'; b.setAttribute('aria-pressed', String(fav)); }
    });
    const fc = $('#fl-fav-count'); if (fc) fc.textContent = String(FAVS.size);
    if (state.favOnly) applyFilters(true);
  }
  function bindEvents() {
    $('#fl-copy-mcp')?.addEventListener('click', copyMasterPrompt);
    $('#fl-link-missing')?.addEventListener('click', () => {});
    const text = $('#fl-text');
    text?.addEventListener('input', () => {
      state.text = text.value;
      clearTimeout(textTimer); textTimer = setTimeout(() => { refreshPreviews(); scheduleUrl(); }, 60);
    });
    $('#fl-context')?.addEventListener('change', (e) => {
      const id = e.target.value; state.context = CONTEXTS[id] ? id : 'hero';
      const c = CONTEXTS[state.context]; state.size = c.size; state.weight = c.weight; state.track = c.track;
      syncControls(); refreshPreviews(); updateCardFonts(); scheduleUrl();
    });
    $('#fl-weight')?.addEventListener('change', (e) => { state.weight = Number(e.target.value) || 400; applyGridStyle(); updateCardFonts(); scheduleUrl(); });
    $('#fl-size')?.addEventListener('input', (e) => { state.size = Number(e.target.value) || 40; applyGridStyle(); });
    $('#fl-size')?.addEventListener('change', scheduleUrl);
    $('#fl-tracking')?.addEventListener('input', (e) => { state.track = Number(e.target.value) || 0; applyGridStyle(); });
    $('#fl-tracking')?.addEventListener('change', scheduleUrl);
    $('#fl-theme')?.addEventListener('click', (e) => { const b = e.target.closest('[data-theme]'); if (!b) return; state.theme = b.dataset.theme === 'dark' ? 'dark' : 'light'; applyGridStyle(); syncFilterUI(); scheduleUrl(); });
    $('#fl-search')?.addEventListener('input', (e) => {
      state.query = e.target.value;
      const sc = $('#fl-search-clear'); if (sc) sc.hidden = !state.query;
      clearTimeout(searchTimer); searchTimer = setTimeout(() => applyFilters(true), 110);
    });
    $('#fl-search-clear')?.addEventListener('click', () => { state.query = ''; const s = $('#fl-search'); if (s) { s.value = ''; s.focus(); } applyFilters(true); });
    $('#fl-cats')?.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; state.category = b.dataset.cat || 'all'; applyFilters(true); });
    const sourceClick = (e) => { const b = e.target.closest('[data-source]'); if (!b) return; state.source = b.dataset.source || 'all'; applyFilters(true); };
    $('#fl-source-pills')?.addEventListener('click', sourceClick);
    $('#fl-source-cards')?.addEventListener('click', sourceClick);
    $('#fl-license')?.addEventListener('change', (e) => { state.license = e.target.value || 'all'; applyFilters(true); });
    $('#fl-sort')?.addEventListener('change', (e) => { state.sort = e.target.value || 'popular'; if (state.sort === 'random') randomMap = null; applyFilters(true); });
    $('#fl-variable')?.addEventListener('change', (e) => { state.variableOnly = !!e.target.checked; applyFilters(true); });
    $('#fl-fav-filter')?.addEventListener('click', () => { state.favOnly = !state.favOnly; applyFilters(true); });
    $('#fl-reset')?.addEventListener('click', resetFilters);
    $('#fl-random')?.addEventListener('click', () => { const list = filteredFonts(); if (!list.length) { toast('No fonts match — reset filters first.'); return; } openPreview(list[Math.floor(Math.random() * list.length)]); });
    $('#fl-more')?.addEventListener('click', loadMore);
    const emptyReset = () => { if ($('#fl-empty')) $('#fl-empty').addEventListener('click', (e) => { if (e.target.closest('#fl-empty-reset')) resetFilters(); }); };
    emptyReset();
    // infinite scroll sentinel
    const sentinel = $('#fl-sentinel');
    if (sentinel && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { if (entries.some((en) => en.isIntersecting)) { if (document.body.classList.contains('modal-open')) return; loadMore(); } }, { rootMargin: '700px 0px' }).observe(sentinel);
    }
    // grid actions
    const grid = $('#fl-grid');
    grid?.addEventListener('click', (e) => {
      const card = e.target.closest('.fl-card'); if (!card) return;
      const entry = BY_ID.get(card.dataset.id); if (!entry) return;
      const favBtn = e.target.closest('[data-act="fav"]');
      if (favBtn) { toggleFav(entry.id); return; }
      const actEl = e.target.closest('[data-act]'); const act = actEl ? actEl.dataset.act : null;
      if (act === 'css') { copyText(embedSnippet(entry, state.weight), `${entry.name} CSS snippet copied`); return; }
      if (act === 'prompt') { openPrompt(entry); return; }
      if (act === 'preview' || e.target.closest('.fl-preview')) { openPreview(entry); }
    });
    grid?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const pv = e.target.closest('.fl-preview'); if (!pv) return;
      const card = pv.closest('.fl-card'); const entry = card && BY_ID.get(card.dataset.id);
      if (entry) { e.preventDefault(); openPreview(entry); }
    });
    // preview dialog
    const pd = $('#fl-preview-dialog');
    $('#fl-pd-close')?.addEventListener('click', () => pd?.close());
    pd?.addEventListener('click', (e) => { if (e.target === pd) pd.close(); });
    pd?.addEventListener('close', syncBodyLock);
    $('#fl-pd-context')?.addEventListener('change', (e) => {
      const id = e.target.value; modalState.context = CONTEXTS[id] ? id : 'hero';
      const c = CONTEXTS[modalState.context]; modalState.size = c.size; modalState.weight = c.weight; modalState.track = c.track;
      renderModal();
    });
    $('#fl-pd-theme')?.addEventListener('click', (e) => { const b = e.target.closest('[data-pd-theme]'); if (!b) return; modalState.theme = b.dataset.pdTheme === 'dark' ? 'dark' : 'light'; renderModal(); });
    $('#fl-pd-device')?.addEventListener('click', (e) => { const b = e.target.closest('[data-pd-device]'); if (!b) return; modalState.device = b.dataset.pdDevice === 'mobile' ? 'mobile' : 'desktop'; syncModalControls(); });
    $('#fl-pd-css')?.addEventListener('click', () => { if (activeFont) copyText(embedSnippet(activeFont, modalState.weight), `${activeFont.name} CSS snippet copied`); });
    $('#fl-pd-prompt')?.addEventListener('click', () => { if (activeFont) openPrompt(activeFont, { context: modalState.context, text: state.text, size: modalState.size, weight: modalState.weight, track: modalState.track, theme: modalState.theme }); });
    $('#fl-pd-open')?.addEventListener('click', () => {
      if (!activeFont) return;
      const html = pageDoc(activeFont, { text: state.text, context: modalState.context, theme: modalState.theme, size: modalState.size, weight: modalState.weight, track: modalState.track });
      const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
    $('#fl-pd-copy-mcp')?.addEventListener('click', copyMasterPrompt);
    // prompt dialog
    const qd = $('#fl-prompt-dialog');
    $('#fl-qd-close')?.addEventListener('click', () => qd?.close());
    qd?.addEventListener('click', (e) => { if (e.target === qd) qd.close(); });
    qd?.addEventListener('close', syncBodyLock);
    $('#fl-prompt-copy')?.addEventListener('click', () => { const txt = $('#fl-prompt-text'); if (txt) copyText(txt.value, 'Agent prompt copied — paste it into your AI agent'); });
    $('#fl-prompt-mcp')?.addEventListener('click', copyMasterPrompt);
    $('#fl-prompt-open-preview')?.addEventListener('click', () => {
      qd?.close();
      if (promptFont) {
        if (!activeFont || activeFont.id !== promptFont.id) openPreview(promptFont);
        else if (pd && !pd.open) { try { pd.showModal(); } catch (_) {} document.body.classList.add('modal-open'); }
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !document.body.classList.contains('modal-open')) { e.preventDefault(); $('#fl-search')?.focus(); }
      }
    });
  }

  async function boot() {
    const loading = $('#fl-loading'), err = $('#fl-error');
    if (loading) loading.hidden = false;
    if (err) err.hidden = true;
    try {
      const res = await fetch('fonts/index.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data.fonts || !data.fonts.length) throw new Error('Empty font catalog');
      CATALOG = data; ALL = data.fonts; BY_ID = new Map(ALL.map((f) => [f.id, f]));
      $$('[data-stat="fonts"]').forEach((el) => { el.textContent = fmt(CATALOG.count); });
      $$('[data-stat="entries"]').forEach((el) => { el.textContent = fmt(CATALOG.sourceEntries || ALL.length); });
      $$('[data-stat="multi"]').forEach((el) => { el.textContent = fmt(CATALOG.multiSource || 0); });
      $$('[data-stat="sources"]').forEach((el) => { el.textContent = String((CATALOG.sources || []).length); });
      renderSourceCards(); renderFilterPills();
      document.title = `Font Library — ${fmt(CATALOG.count)} free fonts to preview, style & prompt | Hackpack × HeySVGs`;
      fillContextSelects(); syncControls();
      if (loading) loading.hidden = true;
      applyFilters(true);
      const wantFont = new URLSearchParams(location.search).get('font');
      if (wantFont && BY_ID.has(wantFont)) setTimeout(() => openPreview(BY_ID.get(wantFont)), 160);
    } catch (e) {
      if (loading) loading.hidden = true;
      if (err) {
        err.hidden = false;
        err.innerHTML = `<b>The font catalog could not be loaded.</b><p style="margin:0 0 10px;color:#5A5363">${esc(e.message || e)}. If you opened this file directly from disk, run <code>node tools/serve.mjs</code> or use the live site.</p><button type="button" class="fl-btn fl-btn-ink" id="fl-retry">Try again</button> <a class="fl-btn fl-btn-ghost" href="${SITE}/fonts.html">Open live Font Library ↗</a>`;
        $('#fl-retry')?.addEventListener('click', boot);
      }
    }
  }

  fillContextSelects();
  bindEvents();
  syncControls();
  boot();
})();
