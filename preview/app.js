/* HeySVGs v3 gallery — vanilla JS, no build step, works from file://
   Views: SVGs (1,200 - 16 categories - 2 collections) - UI Themes (150) - 3D Models (22 ComfyUI textured GLB) - Docs & Tools.
   Includes the customizer/inspector drawer for SVGs and an interactive WebGL inspector for 3D models. */
(function () {
  'use strict';

  var DATA = window.__SVG_BUNDLE;
  var $ = function (s) { return document.querySelector(s); };
  if (!DATA || !Array.isArray(DATA.items)) {
    document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif;color:#fff">Preview data missing. Run <code>node tools/build.mjs</code> first.</p>';
    return;
  }

  /* ─────────────────────────────── constants ─────────────────────────────── */
  var PAGE = 48;
  var SVG_ORDER = ['primary', 'secondary', 'accent', 'ink', 'surface'];
  var HP_ORDER = ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac'];
  var TOKEN_LABELS = {
    primary: 'Primary', secondary: 'Secondary', accent: 'Accent', ink: 'Ink', surface: 'Surface',
    'accent-2': 'Accent 2', 'accent-3': 'Accent 3', sky: 'Sky', pink: 'Pink', yellow: 'Yellow', mint: 'Mint', lilac: 'Lilac', color: 'Icon colour',
  };
  var QUICK_TAGS = ['rocket', 'cat', 'loading', 'chart', 'empty', 'robot', 'ghost', 'wave', 'card', 'gradient', 'dark', 'neon', 'star', 'dashboard'];
  var VIEW_HASH = { library: '', themes: '#themes', models: '#models', more: '#more' };
  var HASH_VIEW = { themes: 'themes', styles: 'themes', models: 'models', '3d': 'models', 'models-3d': 'models', more: 'more', guides: 'more', docs: 'more' };
  var VIEWS = ['library', 'themes', 'models', 'more'];
  var PLACEHOLDERS = {
    library: function () { return 'Search ' + DATA.items.length.toLocaleString('en-US') + ' SVGs — “rocket”, “chart”, “cat”…'; },
    themes: function () { return 'Search ' + STYLES.length + ' UI themes — “dark”, “brutalist”, “pastel”…'; },
    models: function () { return 'Search ' + MODELS.length + ' 3D models — “star”, “gem”, “rocket”…'; },
    more: function () { return ''; },
  };

  var THEMES = [
    { id: 'violet', name: 'Violet', swatch: ['#6C4DFF', '#FF7A45', '#D7FF3F'],
      svg: { primary: '#6366F1', secondary: '#A5B4FC', accent: '#FBBF24', ink: '#1E1B4B', surface: '#EEF2FF' },
      hp: { accent: '#6C4DFF', 'accent-2': '#FF7A45', 'accent-3': '#D7FF3F', ink: '#1A1724', surface: '#FFFDF7', sky: '#8FD3FF', pink: '#FF9ECF', yellow: '#FFD84D', mint: '#9AF0C3', lilac: '#CFC5FF' } },
    { id: 'ocean', name: 'Ocean', swatch: ['#1D6BFF', '#00B8A9', '#F4D35E'],
      svg: { primary: '#0EA5E9', secondary: '#7DD3FC', accent: '#FBBF24', ink: '#0C4A6E', surface: '#F0F9FF' },
      hp: { accent: '#1D6BFF', 'accent-2': '#00B8A9', 'accent-3': '#F4D35E', ink: '#0B2545', surface: '#F4F9FF', sky: '#7DD3FC', pink: '#FF9ECF', yellow: '#F4D35E', mint: '#9AF0C3', lilac: '#B9C6FF' } },
    { id: 'sunset', name: 'Sunset', swatch: ['#F2542D', '#FFB627', '#7A3E9D'],
      svg: { primary: '#F97316', secondary: '#FDBA74', accent: '#EC4899', ink: '#431407', surface: '#FFF7ED' },
      hp: { accent: '#F2542D', 'accent-2': '#FFB627', 'accent-3': '#7A3E9D', ink: '#2B1B17', surface: '#FFF6EA', sky: '#FFC48C', pink: '#FF8FA3', yellow: '#FFD166', mint: '#9AF0C3', lilac: '#D8B4FE' } },
    { id: 'grape', name: 'Grape', swatch: ['#7B2CBF', '#FF6D00', '#C8F031'],
      svg: { primary: '#8B5CF6', secondary: '#DDD6FE', accent: '#22D3EE', ink: '#2E1065', surface: '#F5F3FF' },
      hp: { accent: '#7B2CBF', 'accent-2': '#FF6D00', 'accent-3': '#C8F031', ink: '#1B0B2E', surface: '#FAF5FF', sky: '#C4B5FD', pink: '#FF9ECF', yellow: '#FFE066', mint: '#B9FBC0', lilac: '#E0AAFF' } },
    { id: 'forest', name: 'Forest', swatch: ['#16A34A', '#F59E0B', '#A7F3D0'],
      svg: { primary: '#16A34A', secondary: '#86EFAC', accent: '#F59E0B', ink: '#052E16', surface: '#F0FDF4' },
      hp: { accent: '#16A34A', 'accent-2': '#F59E0B', 'accent-3': '#A7F3D0', ink: '#0B2B1B', surface: '#F7FEE7', sky: '#8FD3FF', pink: '#FFB4A2', yellow: '#FDE68A', mint: '#9AF0C3', lilac: '#C7F9CC' } },
    { id: 'rose', name: 'Rose', swatch: ['#E11D48', '#FB923C', '#FBCFE8'],
      svg: { primary: '#E11D48', secondary: '#FDA4AF', accent: '#FB923C', ink: '#4C0519', surface: '#FFF1F2' },
      hp: { accent: '#E11D48', 'accent-2': '#FB923C', 'accent-3': '#FBCFE8', ink: '#3B0A1E', surface: '#FFF1F2', sky: '#BAE6FD', pink: '#FF8FAB', yellow: '#FDE68A', mint: '#A7F3D0', lilac: '#DDD6FE' } },
    { id: 'midnight', name: 'Midnight', swatch: ['#4F46E5', '#22D3EE', '#A5B4FC'],
      svg: { primary: '#4F46E5', secondary: '#A5B4FC', accent: '#22D3EE', ink: '#1E1B4B', surface: '#EEF2FF' },
      hp: { accent: '#4F46E5', 'accent-2': '#22D3EE', 'accent-3': '#A5B4FC', ink: '#0F0C29', surface: '#F8FAFC', sky: '#7DD3FC', pink: '#F0ABFC', yellow: '#FDE68A', mint: '#6EE7B7', lilac: '#C4B5FD' } },
    { id: 'mono', name: 'Mono', swatch: ['#111827', '#6B7280', '#E5E7EB'],
      svg: { primary: '#334155', secondary: '#CBD5E1', accent: '#0EA5E9', ink: '#0F172A', surface: '#F8FAFC' },
      hp: { accent: '#111827', 'accent-2': '#6B7280', 'accent-3': '#D1D5DB', ink: '#030712', surface: '#FFFFFF', sky: '#CBD5E1', pink: '#E5E7EB', yellow: '#F3F4F6', mint: '#D1FAE5', lilac: '#E5E7EB' } },
  ];

  var ICONS = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>',
    cube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
  };

  /* ─────────────────────────────── state ─────────────────────────────── */
  var state = {
    view: 'library', category: 'all', collection: 'all', query: '', sort: 'curated', shown: PAGE,
    paused: false, dark: false, modelCat: 'all',
    item: null, model: null, system: 'svg', tokenDefs: [], defaults: {}, overrides: {}, themeId: null,
    speed: 1, useSpeed: false, bg: 'light', code: 'svg',
    cardViewers: [], modelViewer: null,
  };

  var byId = {};
  DATA.items.forEach(function (it) { byId[it.id] = it; });
  var catBySlug = {};
  DATA.categories.forEach(function (c) { catBySlug[c.slug] = c; });
  var colBySlug = {};
  (DATA.collections || []).forEach(function (c) { colBySlug[c.id] = c; });
  var STYLES = DATA.styles || [];
  var MODELS = DATA.models3d || [];
  var MODEL_CATS = DATA.modelCategories || [];
  var modelById = {};
  MODELS.forEach(function (m) { modelById[m.id] = m; });
  var modelCatName = {};
  MODEL_CATS.forEach(function (c) { modelCatName[c.id] = c.name; });

  /* ─────────────────────────────── dom refs ─────────────────────────────── */
  var gridEl = $('#grid'), tabsEl = $('#tabs'), emptyEl = $('#emptyState');
  var loadMoreBtn = $('#loadMoreBtn'), loadMoreInfo = $('#loadMoreInfo');
  var resultCount = $('#resultCount'), catTitle = $('#catTitle'), catDesc = $('#catDesc'), activeFilter = $('#activeFilter');
  var searchInput = $('#searchInput'), searchBox = $('#searchBox'), toastEl = $('#toast');
  var chipsRow = $('#chipsRow'), emptyChips = $('#emptyChips'), sortSel = $('#sortSel'), collectionSeg = $('#collectionSeg');
  var styleGrid = $('#styleGrid'), styleCount = $('#styleCount'), styleFilterNote = $('#styleFilterNote'), styleEmpty = $('#styleEmpty');
  var modelGrid = $('#modelGrid'), modelChips = $('#modelChips'), modelCount = $('#modelCount'), modelFilterNote = $('#modelFilterNote'), modelEmpty = $('#modelEmpty');

  /* ─────────────────────────────── utils ─────────────────────────────── */
  function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }
  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function debounce(fn, ms) { var t = 0; return function () { var args = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, args); }, ms); }; }
  function hex6(hex) {
    var h = String(hex || '').replace('#', '').trim();
    if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}/.test(h)) return '#000000';
    return ('#' + h.slice(0, 6)).toLowerCase();
  }
  var toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }
  function copyText(text, okMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
      toast(ok ? okMsg : 'Copy failed — select the code manually');
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    } else fallback();
  }
  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* ═══════════════════════════════ SVGs VIEW ═══════════════════════════════ */
  function renderStats() {
    var stats = [
      [DATA.items.length.toLocaleString('en-US'), 'animated SVGs'],
      [STYLES.length, 'UI themes'],
      [MODELS.length, '3D models'],
      ['API + MCP', 'for agents'],
    ];
    $('#stats').innerHTML = stats.map(function (s) { return '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('');
    $('#navCount').textContent = DATA.items.length;
  }

  function renderTabs() {
    var html = '<button class="tab' + (state.category === 'all' ? ' active' : '') + '" data-cat="all" type="button">All <span class="n">' + DATA.items.length + '</span></button>';
    var lastCol = null;
    DATA.categories.forEach(function (c) {
      if (lastCol === 'heysvgs' && c.collection === 'hackpack') html += '<span class="tab-sep" aria-hidden="true"></span>';
      lastCol = c.collection;
      html += '<button class="tab col-' + (c.collection === 'hackpack' ? 'hp' : 'sv') + (state.category === c.slug ? ' active' : '') + '" data-cat="' + c.slug + '" type="button" title="' + escapeAttr(c.name) + '">' + escapeHtml(c.short || c.name) + ' <span class="n">' + c.count + '</span></button>';
    });
    tabsEl.innerHTML = html;
  }

  function updateCollectionSeg() {
    Array.prototype.forEach.call(collectionSeg.querySelectorAll('button'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-collection') === state.collection);
    });
  }

  function renderChips() {
    var q = state.query.trim().toLowerCase();
    chipsRow.innerHTML = '<span class="chips-label">Try:</span>' + QUICK_TAGS.map(function (t) {
      return '<button class="chip' + (q === t ? ' active' : '') + '" type="button" data-chip="' + t + '">' + t + '</button>';
    }).join('');
    emptyChips.innerHTML = ['rocket', 'wave', 'chart', 'pets', 'dark'].map(function (t) {
      return '<button class="chip" type="button" data-chip="' + t + '">' + t + '</button>';
    }).join('');
  }

  function getFiltered() {
    var q = state.query.trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    var list = DATA.items.filter(function (it) {
      if (state.category !== 'all' && it.category !== state.category) return false;
      if (state.collection !== 'all' && it.collection !== state.collection) return false;
      if (!terms.length) return true;
      var hay = (it.id + ' ' + it.name + ' ' + it.desc + ' ' + (it.tags || []).join(' ') + ' ' + it.category + ' ' + it.collection).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    if (state.sort === 'az') list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (state.sort === 'za') list = list.slice().sort(function (a, b) { return b.name.localeCompare(a.name); });
    return list;
  }

  function cardHtml(it, idx) {
    var delay = Math.min(idx, 18) * 14;
    var isHp = it.collection === 'hackpack';
    return (
      '<article class="card" style="animation-delay:' + delay + 'ms">' +
        '<button class="card-open" type="button" data-open="' + it.id + '" aria-label="Customise ' + escapeAttr(it.name) + '">' +
          '<div class="thumb cat-' + it.category + '">' + it.svg + '</div>' +
          '<div class="card-meta">' +
            '<div class="card-text"><div class="card-name">' + escapeHtml(it.name) + '</div><div class="card-id">' + it.id + '</div></div>' +
            '<span class="card-col ' + (isHp ? 'hp' : 'sv') + '" title="' + (isHp ? 'Hackpack collection' : 'HeySVGs collection') + '"></span>' +
          '</div>' +
        '</button>' +
        '<div class="card-actions">' +
          '<button class="mini-btn" type="button" data-copy="' + it.id + '" title="Copy default SVG" aria-label="Copy default SVG for ' + escapeAttr(it.name) + '">' + ICONS.copy + '</button>' +
          '<button class="mini-btn" type="button" data-open="' + it.id + '" title="Customise" aria-label="Customise ' + escapeAttr(it.name) + '">' + ICONS.sliders + '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderGrid(reset) {
    var list = getFiltered();
    if (reset) { state.shown = PAGE; }
    var start = reset ? 0 : Math.max(0, state.shown - PAGE);
    var slice = list.slice(0, state.shown);
    var html = slice.slice(reset ? 0 : start).map(function (it, i) { return cardHtml(it, i); }).join('');
    if (reset) gridEl.innerHTML = html; else gridEl.insertAdjacentHTML('beforeend', html);

    emptyEl.hidden = list.length !== 0;
    gridEl.hidden = list.length === 0;
    resultCount.textContent = list.length.toLocaleString('en-US') + (list.length === 1 ? ' item' : ' items');

    var c = state.category === 'all' ? null : catBySlug[state.category];
    var col = state.collection === 'all' ? null : colBySlug[state.collection];
    catTitle.textContent = c ? c.name : col ? col.name + ' collection' : 'All SVGs';
    catDesc.textContent = c ? c.description : col ? col.description : 'Every asset in the bundle — click any card to restyle it live, then copy or download the SVG.';

    var bits = [];
    if (state.query.trim()) bits.push('matching <b>“' + escapeHtml(state.query.trim()) + '”</b>');
    if (c) bits.push('in <b>' + escapeHtml(c.short || c.name) + '</b>');
    if (col) bits.push('from <b>' + escapeHtml(col.name) + '</b>');
    activeFilter.innerHTML = bits.length ? bits.join(' ') + ' <button class="link-inline" type="button" data-clear-filters>Clear</button>' : '';

    var remaining = list.length - slice.length;
    loadMoreBtn.hidden = remaining <= 0;
    loadMoreBtn.textContent = 'Load ' + Math.min(PAGE, remaining) + ' more';
    loadMoreInfo.textContent = list.length ? 'Showing ' + slice.length.toLocaleString('en-US') + ' of ' + list.length.toLocaleString('en-US') + ' SVGs' : '';
    if (state.paused) applyPaused();
  }

  function clearFilters() {
    state.query = ''; state.collection = 'all'; state.category = 'all';
    searchInput.value = '';
    updateCollectionSeg(); renderTabs(); renderChips(); renderGrid(true);
  }

  function scrollToLibraryTop() {
    var el = document.getElementById('library');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  gridEl.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      e.preventDefault(); e.stopPropagation();
      var it = byId[copyBtn.getAttribute('data-copy')];
      if (it) {
        copyText(it.svg, 'Copied ' + it.id + '.svg to clipboard');
        if (!copyBtn.classList.contains('copied')) {
          copyBtn.classList.add('copied'); copyBtn.innerHTML = ICONS.check;
          setTimeout(function () { copyBtn.classList.remove('copied'); copyBtn.innerHTML = ICONS.copy; }, 1400);
        }
      }
      return;
    }
    var openBtn = e.target.closest('[data-open]');
    if (openBtn) {
      var item = byId[openBtn.getAttribute('data-open')];
      if (item) openDrawer(item);
    }
  });

  tabsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.tab');
    if (!btn) return;
    state.category = btn.getAttribute('data-cat');
    state.collection = 'all'; updateCollectionSeg();
    renderTabs(); renderGrid(true); renderChips();
    scrollToLibraryTop();
  });

  collectionSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-collection]');
    if (!b) return;
    state.collection = b.getAttribute('data-collection');
    if (state.collection !== 'all' && state.category !== 'all' && catBySlug[state.category] && catBySlug[state.category].collection !== state.collection) {
      state.category = 'all'; renderTabs();
    }
    updateCollectionSeg(); renderGrid(true);
  });

  sortSel.addEventListener('change', function () { state.sort = sortSel.value; renderGrid(true); });

  function setQuery(q) {
    state.query = q; searchInput.value = q;
    if (state.view === 'themes') renderStyles();
    else if (state.view === 'models') renderModels();
    else { renderChips(); renderGrid(true); }
  }

  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-chip]');
    if (chip) {
      var tag = chip.getAttribute('data-chip');
      var next = state.query.trim().toLowerCase() === tag ? '' : tag;
      if (state.view !== 'library') { ensureLibraryView(function () { setQuery(next); }); } else setQuery(next);
      return;
    }
    if (e.target.closest('[data-clear-filters]')) { clearFilters(); return; }
    if (e.target.closest('[data-clear-query]')) { setQuery(''); return; }
    if (e.target.closest('[data-clear-model-filters]')) { state.modelCat = 'all'; setQuery(''); return; }
    var viewLink = e.target.closest('[data-view-link]');
    if (viewLink) {
      e.preventDefault();
      var v = viewLink.getAttribute('data-view-link');
      closeDrawer(true);
      setView(v);
      if (v === 'library') window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  function ensureLibraryView(cb) {
    closeDrawer(true);
    setView('library');
    if (cb) cb();
  }

  /* search */
  var onSearchInput = debounce(function () {
    state.query = searchInput.value;
    if (state.view === 'themes') { renderStyles(); return; }
    if (state.view === 'models') { renderModels(); return; }
    if (state.view === 'library') { renderChips(); renderGrid(true); }
  }, 90);
  searchInput.addEventListener('input', onSearchInput);
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      searchInput.value = ''; state.query = '';
      if (state.view === 'themes') renderStyles();
      else if (state.view === 'models') renderModels();
      else { renderGrid(true); renderChips(); }
      searchInput.blur();
    }
  });

  loadMoreBtn.addEventListener('click', function () { state.shown += PAGE; renderGrid(false); });
  $('#clearSearchBtn').addEventListener('click', clearFilters);

  /* ═══════════════════════════════ VIEWS ═══════════════════════════════ */
  var views = { library: $('#view-library'), themes: $('#view-themes'), models: $('#view-models'), more: $('#view-more') };
  var viewTabs = document.querySelectorAll('.view-tab');

  function setView(view, opts) {
    opts = opts || {};
    if (!views[view]) view = 'library';
    if (state.view === 'models' && view !== 'models') disposeCardViewers();
    state.view = view;
    document.body.dataset.view = view;
    VIEWS.forEach(function (k) { views[k].hidden = k !== view; });
    Array.prototype.forEach.call(viewTabs, function (t) {
      var on = t.getAttribute('data-view') === view;
      t.classList.toggle('active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    searchInput.placeholder = PLACEHOLDERS[view]();
    if (view === 'themes') renderStyles();
    if (view === 'models') { renderModelChips(); renderModels(); }
    if (!opts.keepHash) {
      var h = VIEW_HASH[view];
      try { history.replaceState(null, '', h ? h : location.pathname + location.search); } catch (_) { /* file:// quirks */ }
    }
    if (!opts.noScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  }
  Array.prototype.forEach.call(viewTabs, function (t) {
    t.addEventListener('click', function () {
      var v = t.getAttribute('data-view');
      closeDrawer(true);
      setView(v);
    });
  });

  /* ─────────────────────────────── UI themes view ─────────────────────────────── */
  function getFilteredStyles() {
    var q = state.query.trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    return STYLES.filter(function (s) {
      if (!terms.length) return true;
      var hay = (s.slug + ' ' + s.name + ' ' + s.tagline + ' ' + s.description + ' ' + s.product + ' ' + Object.values(s.tokens || {}).join(' ')).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function styleCardHtml(s) {
    var tk = s.tokens || {};
    var swatches = [tk['--k-bg'], tk['--k-accent'], tk['--k-accent-2'] || tk['--k-accent'], tk['--k-ink']];
    var name = escapeHtml(s.name);
    return (
      '<article class="style-card">' +
        '<a class="style-frame" href="../styles/' + s.slug + '.html" target="_blank" rel="noopener" aria-label="Open ' + escapeAttr(s.name) + ' live demo">' +
          '<span class="style-frame-placeholder">' + name + '</span>' +
          '<iframe data-src="../styles/' + s.slug + '.html" title="' + escapeAttr(s.name) + ' theme preview" tabindex="-1" loading="lazy"></iframe>' +
          '<span class="style-open">Open live demo ↗</span>' +
        '</a>' +
        '<div class="style-body">' +
          '<div class="style-top">' +
            '<span class="style-num">THEME ' + (s.number < 10 ? '0' + s.number : s.number) + ' / ' + STYLES.length + '</span>' +
            '<span class="style-swatches" aria-hidden="true">' + swatches.map(function (c) { return '<span class="style-swatch" style="background:' + escapeAttr(c || '#888') + '"></span>'; }).join('') + '</span>' +
          '</div>' +
          '<h3>' + name + '</h3>' +
          '<p class="style-tag">' + escapeHtml(s.tagline) + '</p>' +
          '<div class="style-meta">' +
            '<span>radius ' + escapeHtml(s.radius || '16px') + '</span>' +
            '<span>' + escapeHtml((s.fonts && s.fonts.display) || 'DM Sans') + '</span>' +
            (s.product ? '<span>' + escapeHtml(s.product.toLowerCase()) + '</span>' : '') +
          '</div>' +
          '<div class="style-links">' +
            '<a href="../styles/' + s.slug + '.html" target="_blank" rel="noopener">Live demo ↗</a>' +
            '<a class="secondary" href="../themes/' + s.slug + '.css" target="_blank" rel="noopener">Token CSS</a>' +
            '<a class="secondary" href="../docs/styles/' + s.slug + '.md">Brief</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  var frameObserver = null;
  function loadFrame(frame) {
    var iframe = frame.querySelector('iframe');
    if (!iframe || iframe.getAttribute('data-loaded')) return;
    iframe.setAttribute('data-loaded', '1');
    iframe.src = iframe.getAttribute('data-src');
    iframe.addEventListener('load', function () { frame.classList.add('loaded'); });
  }
  function fitFrames() {
    var frames = document.querySelectorAll('.style-frame');
    for (var i = 0; i < frames.length; i++) {
      var w = frames[i].clientWidth;
      if (w) frames[i].style.setProperty('--frame-scale', (w / 1440).toFixed(4));
    }
  }
  function setupStyleFrames() {
    var frames = Array.prototype.slice.call(document.querySelectorAll('.style-frame'));
    if (frameObserver) { frameObserver.disconnect(); frameObserver = null; }
    fitFrames();
    if (!('IntersectionObserver' in window)) { frames.forEach(loadFrame); return; }
    frameObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { loadFrame(en.target); frameObserver.unobserve(en.target); }
      });
    }, { rootMargin: '500px 0px' });
    frames.forEach(function (f) { frameObserver.observe(f); });
  }

  function renderStyles() {
    var list = getFilteredStyles();
    styleGrid.innerHTML = list.map(styleCardHtml).join('');
    styleEmpty.hidden = list.length !== 0;
    styleGrid.hidden = list.length === 0;
    styleCount.textContent = list.length + (list.length === 1 ? ' theme' : ' themes');
    styleFilterNote.innerHTML = state.query.trim() ? 'matching <b>“' + escapeHtml(state.query.trim()) + '”</b> <button class="link-inline" type="button" data-clear-query>Clear</button>' : '';
    if (state.view === 'themes') setupStyleFrames();
  }
  $('#clearStyleSearch').addEventListener('click', function () { setQuery(''); });
  window.addEventListener('resize', debounce(function () {
    if (state.view === 'themes') fitFrames();
  }, 120));

  /* ─────────────────────────────── 3D models view ─────────────────────────────── */
  function renderModelChips() {
    var q = state.query.trim().toLowerCase();
    var chips = [{ id: 'all', name: 'All', count: MODELS.length }].concat(MODEL_CATS);
    modelChips.innerHTML = '<span class="chips-label">Category:</span>' + chips.map(function (c) {
      return '<button class="chip' + (state.modelCat === c.id ? ' active' : '') + '" type="button" data-model-cat="' + c.id + '">' + escapeHtml(c.name) + ' <span class="chip-n">' + c.count + '</span></button>';
    }).join('') + (q ? '<span class="chips-label" style="margin-left:8px">Search: <b style="color:#c7d2fe">“' + escapeHtml(q) + '”</b></span>' : '');
  }

  function getFilteredModels() {
    var q = state.query.trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    return MODELS.filter(function (m) {
      if (state.modelCat !== 'all' && m.category !== state.modelCat) return false;
      if (!terms.length) return true;
      var hay = (m.id + ' ' + m.name + ' ' + m.desc + ' ' + m.category + ' ' + (m.tags || []).join(' ') + ' ' + (m.materials || []).map(function (x) { return x.name + ' ' + x.color; }).join(' ')).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function modelCardHtml(m, idx) {
    var delay = Math.min(idx, 18) * 14;
    return (
      '<article class="card" style="animation-delay:' + delay + 'ms">' +
        '<button class="card-open" type="button" data-model-open="' + m.id + '" aria-label="Inspect ' + escapeAttr(m.name) + ' 3D model">' +
          '<div class="thumb cat-models3d model-thumb"><canvas class="model-canvas" data-model="' + m.id + '" aria-hidden="true"></canvas></div>' +
          '<div class="card-meta">' +
            '<div class="card-text"><div class="card-name">' + escapeHtml(m.name) + '</div><div class="card-id">' + m.id + ' · ' + m.triangles + ' tris</div></div>' +
            '<span class="card-col hp" title="3D model"></span>' +
          '</div>' +
        '</button>' +
        '<div class="card-actions">' +
          '<button class="mini-btn" type="button" data-model-download="' + m.id + '" title="Download .glb" aria-label="Download ' + escapeAttr(m.name) + ' as GLB">' + ICONS.download + '</button>' +
          '<button class="mini-btn" type="button" data-model-open="' + m.id + '" title="Inspect in 3D" aria-label="Inspect ' + escapeAttr(m.name) + '">' + ICONS.cube + '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function disposeCardViewers() {
    state.cardViewers.forEach(function (v) { try { v.dispose(); } catch (_) { /* ignore */ } });
    state.cardViewers = [];
  }

  function mountModelCanvases() {
    var canvases = modelGrid.querySelectorAll('canvas.model-canvas');
    Array.prototype.forEach.call(canvases, function (canvas) {
      var m = modelById[canvas.getAttribute('data-model')];
      if (!m) return;
      if (!window.HeyViewer3D) { canvas.outerHTML = '<div class="model-empty-canvas">3D viewer unavailable — download the .glb</div>'; return; }
      var ctrl = window.HeyViewer3D.create(canvas, m.url || m.file, { autoRotate: true, speed: 0.0005 });
      if (!ctrl.ok) { canvas.outerHTML = '<div class="model-empty-canvas">WebGL not available in this browser</div>'; return; }
      ctrl.auto = !state.paused;
      state.cardViewers.push(ctrl);
    });
  }

  function renderModels() {
    disposeCardViewers();
    renderModelChips();
    var list = getFilteredModels();
    modelGrid.innerHTML = list.map(modelCardHtml).join('');
    modelEmpty.hidden = list.length !== 0;
    modelGrid.hidden = list.length === 0;
    modelCount.textContent = list.length + (list.length === 1 ? ' model' : ' models');
    var bits = [];
    if (state.query.trim()) bits.push('matching <b>“' + escapeHtml(state.query.trim()) + '”</b>');
    if (state.modelCat !== 'all') bits.push('in <b>' + escapeHtml(modelCatName[state.modelCat] || state.modelCat) + '</b>');
    modelFilterNote.innerHTML = bits.length ? bits.join(' ') + ' <button class="link-inline" type="button" data-clear-model-filters>Clear</button>' : '';
    if (state.view === 'models') mountModelCanvases();
  }

  modelChips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-model-cat]');
    if (!b) return;
    state.modelCat = b.getAttribute('data-model-cat');
    renderModels();
  });
  $('#clearModelSearch').addEventListener('click', function () { state.modelCat = 'all'; setQuery(''); });

  modelGrid.addEventListener('click', function (e) {
    var dl = e.target.closest('[data-model-download]');
    if (dl) {
      e.preventDefault(); e.stopPropagation();
      var m = modelById[dl.getAttribute('data-model-download')];
      if (m) downloadModel(m);
      return;
    }
    var open = e.target.closest('[data-model-open]');
    if (open) {
      var mod = modelById[open.getAttribute('data-model-open')];
      if (mod) openModel(mod);
    }
  });

  function downloadModel(m) {
    var url = m.url || m.file;
    fetch(url).then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.blob(); }).then(function (blob) {
      triggerDownload(blob, m.id + '.glb');
      toast('Downloading ' + m.id + '.glb');
    }).catch(function () {
      var a = document.createElement('a'); a.href = url; a.download = m.id + '.glb'; document.body.appendChild(a); a.click(); a.remove();
      toast('Downloading ' + m.id + '.glb');
    });
  }
  function modelSnippet(m) {
    return '// ' + m.name + ' — ' + m.id + '  (GLB · glTF 2.0 · ' + m.triangles + ' tris · ' + m.bytes + ' bytes)\n' +
      '// File: /models3d/' + m.id + '.glb  ·  Y-up  ·  bounds ' + m.bounds.join(' × ') + '\n\n' +
      "import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';\n" +
      'const loader = new GLTFLoader();\n' +
      "loader.load('/models3d/" + m.id + ".glb', (gltf) => {\n" +
      '  scene.add(gltf.scene);\n' +
      '  gltf.scene.rotation.y = 0.6; // slow spin looks great\n' +
      '});\n\n' +
      '<!-- or with <model-viewer> -->\n' +
      '<model-viewer src="/models3d/' + m.id + '.glb" camera-controls auto-rotate></model-viewer>\n\n' +
      '// MCP : get_3d_model({ id: "' + m.id + '", includeData: true })\n' +
      '// CLI : node tools/cli.mjs model ' + m.id + ' --out ' + m.id + '.glb';
  }
  function modelPrompt(m) {
    return [
      'Use the HeySVGs 3D model "' + m.id + '" (' + m.name + ') in a web page.',
      'Description: ' + m.desc,
      'Format: glTF 2.0 binary (.glb), Y-up, bounds ' + m.bounds.join(' × ') + ', ' + m.triangles + ' triangles, ' + m.vertices + ' vertices, materials: ' + m.materials.map(function (x) { return x.texture ? x.name + (x.textureSize ? ' (' + x.textureSize + 'px)' : '') : x.name + ' ' + x.color; }).join(', ') + '.',
      'File: models3d/' + m.id + '.glb',
      'Rules:',
      '- Load it with three.js GLTFLoader (or <model-viewer>, Babylon.js, or any glTF 2.0 viewer). Add lights (hemisphere + directional) and a slow Y rotation; keep the materials.',
      '- Via MCP call get_3d_model({ id: "' + m.id + '", includeData: true }) to receive the GLB as base64/data URI.',
      '- Return the integration code and a short list of what you added.',
    ].join('\n');
  }

  /* ═══════════════════════════════ DRAWER / INSPECTOR ═══════════════════════════════ */
  var drawer = $('#drawer'), backdrop = $('#drawerBackdrop'), dwPreview = $('#dwPreview'), dwStage = $('#dwStage');
  var dwName = $('#dwName'), dwId = $('#dwId'), dwCat = $('#dwCat'), dwCollection = $('#dwCollection'), dwDesc = $('#dwDesc');
  var dwTags = $('#dwTags'), dwDims = $('#dwDims'), dwMotion = $('#dwMotion'), dwDragHint = $('#dwDragHint');
  var tokenList = $('#tokenList'), tokenHeading = $('#tokenHeading'), tokenHint = $('#tokenHint'), tokensPanel = $('#tokensPanel');
  var themePanel = $('#themePanel'), themeRow = $('#themeRow');
  var speedPanel = $('#speedPanel'), smilPanel = $('#smilPanel'), speedRange = $('#speedRange'), speedLabel = $('#speedLabel');
  var layersPanel = $('#layersPanel'), layersCount = $('#layersCount'), layerList = $('#layerList');
  var modelPanel = $('#modelPanel'), modelStats = $('#modelStats'), modelMaterials = $('#modelMaterials');
  var dwCode = $('#dwCode'), copySvgLabel = $('#copySvgLabel'), copySvgBtn = $('#copySvgBtn'), usageHint = $('#usageHint');
  var codeHeading = $('#codeHeading'), codeSeg = $('#codeSeg'), downloadLabel = $('#downloadLabel');
  var dwPrev = $('#dwPrev'), dwNext = $('#dwNext');
  var bgSeg = $('#bgSeg');

  function systemOf(item) {
    if (item.collection !== 'hackpack') return 'svg';
    if ((item.hpTokens || []).length) return 'hp';
    if (item.usesColor) return 'color';
    return 'plain';
  }

  function tokenDefault(svg, system, key, varName) {
    if (key === 'color' || varName === 'color') return '#1a1724';
    var re = new RegExp('var\\(\\s*' + escapeRe(varName) + '\\s*,\\s*(#[0-9a-fA-F]{3,8})');
    var m = svg.match(re);
    return m ? hex6(m[1]) : '#000000';
  }

  function makeTokenDef(item, system, key, varName) {
    var shortName = varName === 'color' ? 'currentColor' : varName.replace(/^--(svg|hp)-/, '');
    return { key: key, varName: varName, short: shortName, sys: system, label: TOKEN_LABELS[key] || key, def: tokenDefault(item.svg, system, key, varName) };
  }

  function itemTokenDefs(item, system) {
    var defs = [];
    if (system === 'svg') {
      SVG_ORDER.forEach(function (k) { if ((item.tokens || []).indexOf(k) !== -1) defs.push(makeTokenDef(item, system, k, '--svg-' + k)); });
    } else if (system === 'hp') {
      HP_ORDER.forEach(function (k) { if ((item.hpTokens || []).indexOf(k) !== -1) defs.push(makeTokenDef(item, system, k, '--hp-' + k)); });
      if (item.usesColor) defs.push(makeTokenDef(item, system, 'color', 'color'));
    } else if (system === 'color') {
      defs.push(makeTokenDef(item, system, 'color', 'color'));
    }
    return defs;
  }

  function renderTokenList() {
    if (!state.tokenDefs.length) {
      tokenList.innerHTML = '<p class="token-empty">This asset uses fixed colours only — there are no colour tokens to customise.</p>';
      return;
    }
    tokenList.innerHTML = state.tokenDefs.map(function (d) {
      var val = state.overrides[d.key] || d.def;
      var changed = state.overrides[d.key] !== undefined;
      return (
        '<label class="token' + (changed ? ' changed' : '') + '" data-tok="' + d.key + '">' +
          '<input type="color" value="' + val + '" aria-label="' + escapeAttr(d.label) + ' colour" />' +
          '<span class="token-info">' +
            '<span class="token-name">' + escapeHtml(d.label) + '<span>' + escapeHtml(d.short) + '</span></span>' +
            '<span class="token-var">' + escapeHtml(d.varName) + ' · ' + val.toUpperCase() + '</span>' +
          '</span>' +
        '</label>'
      );
    }).join('');
  }

  function renderThemeRow() {
    themeRow.innerHTML = THEMES.map(function (t) {
      var g = 'linear-gradient(135deg,' + t.swatch[0] + ' 0 34%,' + t.swatch[1] + ' 34% 67%,' + t.swatch[2] + ' 67% 100%)';
      return '<button type="button" class="theme-swatch" data-theme="' + t.id + '" title="Apply ' + t.name + ' theme"><span class="theme-dot" style="background:' + g + '"></span>' + t.name + '</button>';
    }).join('');
    updateThemeRow();
  }
  function updateThemeRow() {
    Array.prototype.forEach.call(themeRow.querySelectorAll('.theme-swatch'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-theme') === state.themeId);
    });
  }

  function applyTheme(theme) {
    var allowed = {};
    state.tokenDefs.forEach(function (d) { allowed[d.key] = true; });
    var out = {};
    if (state.system === 'svg') {
      SVG_ORDER.forEach(function (k) { if (allowed[k] && theme.svg[k]) out[k] = theme.svg[k].toLowerCase(); });
    } else if (state.system === 'hp') {
      HP_ORDER.forEach(function (k) { if (allowed[k] && theme.hp[k]) out[k] = theme.hp[k].toLowerCase(); });
      if (!allowed.accent) {
        var fallbacks = ['accent-2', 'accent-3', 'yellow', 'pink', 'sky', 'mint', 'lilac'];
        for (var i = 0; i < fallbacks.length; i++) {
          if (allowed[fallbacks[i]]) { out[fallbacks[i]] = theme.hp.accent.toLowerCase(); break; }
        }
      }
    }
    if (allowed.color) out.color = (state.system === 'svg' ? theme.svg.primary : theme.hp.accent).toLowerCase();
    state.overrides = out;
    state.themeId = theme.id;
    renderTokenList(); updateThemeRow(); applyOverrides();
  }

  /* stage background */
  function setBg(bg) {
    state.bg = bg;
    dwStage.className = 'stage stage-' + bg;
    Array.prototype.forEach.call(bgSeg.querySelectorAll('button'), function (b) { b.classList.toggle('active', b.getAttribute('data-bg') === bg); });
  }

  /* overrides → preview + code (SVG mode) */
  function styleParts() {
    var parts = [];
    state.tokenDefs.forEach(function (d) { if (state.overrides[d.key] !== undefined) parts.push(d.varName + ':' + state.overrides[d.key]); });
    if (state.useSpeed && state.speed !== 1) parts.push('--svg-speed:' + state.speed);
    return parts;
  }

  function customizedSvg() {
    var it = state.item;
    if (!it) return '';
    var parts = styleParts();
    if (!parts.length) return it.svg;
    return it.svg.replace(/^<svg\b/, '<svg style="' + parts.join(';') + '"');
  }

  function cssBlock() {
    var it = state.item;
    if (!it) return '';
    var lines = ['/* ' + it.name + ' — ' + it.id + ' */', '[data-svg="' + it.id + '"] {'];
    state.tokenDefs.forEach(function (d) { lines.push('  ' + d.varName + ': ' + (state.overrides[d.key] || d.def) + ';'); });
    if (state.useSpeed) lines.push('  --svg-speed: ' + state.speed + ';');
    lines.push('}');
    return lines.join('\n');
  }

  function updateCode() {
    if (state.model) { dwCode.textContent = modelSnippet(state.model); return; }
    if (!state.item) return;
    if (state.code === 'css') {
      dwCode.textContent = cssBlock();
      copySvgLabel.textContent = 'Copy CSS';
    } else {
      dwCode.textContent = customizedSvg();
      copySvgLabel.textContent = 'Copy SVG';
    }
  }

  function applyOverrides() {
    if (state.model) return;
    var svg = dwPreview.querySelector('svg');
    if (!svg) return;
    ['--svg-primary', '--svg-secondary', '--svg-accent', '--svg-ink', '--svg-surface', '--svg-speed', 'color',
      '--hp-accent', '--hp-accent-2', '--hp-accent-3', '--hp-ink', '--hp-surface', '--hp-sky', '--hp-pink', '--hp-yellow', '--hp-mint', '--hp-lilac'
    ].forEach(function (p) { svg.style.removeProperty(p); });
    state.tokenDefs.forEach(function (d) {
      if (state.overrides[d.key] === undefined) return;
      if (d.varName === 'color') svg.style.setProperty('color', state.overrides[d.key]);
      else svg.style.setProperty(d.varName, state.overrides[d.key]);
    });
    if (state.useSpeed && state.speed !== 1) svg.style.setProperty('--svg-speed', String(state.speed));
    updateCode();
  }

  function agentPrompt() {
    var it = state.item;
    if (!it) return '';
    var lines = [];
    lines.push('You are editing the SVG asset "' + it.id + '" (' + it.name + ') from HeySVGs.');
    lines.push('Description: ' + it.desc);
    lines.push('Rules:');
    lines.push('- Keep it pure vector: no <image>, no raster data, no external URLs, no scripts.');
    lines.push('- Preserve the viewBox ("0 0 ' + it.w + ' ' + it.h + '"), <title>, <desc>, all ids and any data-layer names.');
    if (state.system === 'svg') {
      lines.push('- Reuse the CSS variables ' + state.tokenDefs.map(function (d) { return d.varName; }).join(', ') + ' (with fallbacks) instead of hard-coding colours; keep @keyframes names namespaced with "' + it.id + '-".');
    } else if (state.system === 'hp') {
      lines.push('- Reuse the CSS variables ' + state.tokenDefs.map(function (d) { return d.varName; }).join(', ') + ' with fallbacks instead of hard-coding brand colours; keep SMIL <animate> elements intact unless asked to change motion.');
    } else if (state.system === 'color') {
      lines.push('- Keep stroke="currentColor" so the icon stays recolourable with CSS color.');
    }
    lines.push('- Return the complete, valid SVG file plus a short list of what you changed.');
    var parts = styleParts();
    if (parts.length) lines.push('', 'Apply these customisations on the root <svg> (style="' + parts.join(';') + '").');
    return lines.join('\n');
  }

  function motionInfo(item) {
    if (item.motion === 'smil') return { label: 'SMIL', cls: 'smil' };
    if (item.motion === 'css') return { label: 'CSS', cls: 'css' };
    return { label: 'STATIC', cls: 'none' };
  }

  function disposeModelViewer() {
    if (state.modelViewer) { try { state.modelViewer.dispose(); } catch (_) { /* ignore */ } state.modelViewer = null; }
  }

  function showDrawerUI(hash, opts) {
    backdrop.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add('open'); drawer.classList.add('open'); });
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (!opts.silent) { try { history.replaceState(null, '', hash); } catch (_) { /* file:// quirks */ } }
    if (state.paused) applyPaused();
    clearTimeout(drawer._focusT); drawer._focusT = setTimeout(function () { if (state.item || state.model) $('#drawerClose').focus({ preventScroll: true }); }, 70);
  }

  function openDrawer(item, opts) {
    opts = opts || {};
    disposeModelViewer();
    state.model = null;
    dwPrev.hidden = false; dwNext.hidden = false;
    dwDragHint.hidden = true;
    modelPanel.hidden = true;
    codeHeading.textContent = 'Code'; codeSeg.hidden = false; downloadLabel.textContent = 'Download';

    var system = systemOf(item);
    state.item = item;
    state.system = system;
    state.tokenDefs = itemTokenDefs(item, system);
    state.overrides = {};
    state.themeId = null;
    state.speed = 1;
    state.useSpeed = item.motion === 'css' && item.collection !== 'hackpack';

    var cat = catBySlug[item.category];
    var col = colBySlug[item.collection];
    dwCat.textContent = cat ? cat.name : item.category;
    dwCollection.textContent = col ? col.name + ' collection' : 'HeySVGs';
    dwName.textContent = item.name;
    dwId.textContent = item.id;
    dwDesc.textContent = item.desc;
    dwDims.textContent = item.w + ' × ' + item.h;
    var mi = motionInfo(item);
    dwMotion.textContent = mi.label; dwMotion.className = 'motion-chip ' + mi.cls;

    var tags = [];
    if (cat) tags.push({ t: cat.short || cat.name, c: 'cat' });
    if (col) tags.push({ t: col.name, c: 'col' });
    (item.tags || []).forEach(function (t) { if (t !== 'hackpack' && t !== item.category && !(cat && t === cat.name.toLowerCase())) tags.push({ t: t, c: '' }); });
    dwTags.innerHTML = tags.slice(0, 12).map(function (x) { return '<span class="tag ' + x.c + '">' + escapeHtml(x.t) + '</span>'; }).join('');

    dwPreview.innerHTML = item.svg;
    speedRange.value = '1'; speedLabel.textContent = '1.00×'; speedRange.disabled = false;
    if (state.useSpeed) { speedPanel.hidden = false; smilPanel.hidden = true; }
    else if (item.motion === 'smil') { speedPanel.hidden = true; smilPanel.hidden = false; }
    else { speedPanel.hidden = true; smilPanel.hidden = true; }

    themePanel.hidden = state.tokenDefs.length === 0;
    tokensPanel.hidden = false;
    if (system === 'svg') tokenHint.innerHTML = 'Set these <code>--svg-*</code> variables inline on the SVG (or any ancestor) to re-theme it. Untouched tokens keep the original design defaults.';
    else if (system === 'hp') tokenHint.innerHTML = 'Hackpack assets read <code>--hp-*</code> variables with design fallbacks. Untouched tokens keep the original artwork colours.';
    else if (system === 'color') tokenHint.innerHTML = 'This icon draws with <code>stroke="currentColor"</code> — setting CSS <code>color</code> recolours the whole icon.';
    else tokenHint.innerHTML = 'This asset uses fixed colours only — there are no colour tokens to customise.';
    renderTokenList();
    renderThemeRow();

    var layers = item.layers || [];
    layersPanel.hidden = layers.length === 0;
    if (layers.length) {
      layersCount.textContent = layers.length + ' layers';
      layerList.innerHTML = layers.slice(0, 22).map(function (l) { return '<span class="layer-chip">' + escapeHtml(l) + '</span>'; }).join('') +
        (layers.length > 22 ? '<span class="layer-chip more">+' + (layers.length - 22) + ' more</span>' : '');
    }

    if (system === 'svg') usageHint.innerHTML = 'Works inline in HTML, or via <code>&lt;img src="svg/…"&gt;</code> for default colours. Inline when you want token overrides — CSS variables do not cross the <code>&lt;img&gt;</code> boundary.';
    else if (system === 'hp') usageHint.innerHTML = 'Inline the SVG and set <code>--hp-*</code> variables on the root or an ancestor. Never edit files in <code>svg/</code> by hand — regenerate with <code>node tools/build.mjs</code>.';
    else if (system === 'color') usageHint.innerHTML = 'Inline and set CSS <code>color</code> on the SVG (or an ancestor) — the stroke follows <code>currentColor</code>.';
    else usageHint.innerHTML = 'Standalone SVG — works inline or via <code>&lt;img src="svg/…"&gt;</code>.';

    setBg(state.bg);
    applyOverrides();
    showDrawerUI('#' + item.id, opts);
  }

  function openModel(m, opts) {
    opts = opts || {};
    disposeModelViewer();
    state.item = null;
    state.model = m;
    state.code = 'svg';
    dwPrev.hidden = true; dwNext.hidden = true;
    dwCat.textContent = '3D Model · ' + (modelCatName[m.category] || m.category);
    dwCollection.textContent = '3D Models';
    dwName.textContent = m.name;
    dwId.textContent = m.id;
    dwDesc.textContent = m.desc;
    dwDims.textContent = m.bounds.map(function (v) { return (+v).toFixed(1); }).join(' × ');
    dwMotion.textContent = 'GLB'; dwMotion.className = 'motion-chip css';
    dwTags.innerHTML = '<span class="tag cat">' + escapeHtml(modelCatName[m.category] || m.category) + '</span><span class="tag col">3D Models</span><span class="tag">glTF 2.0</span><span class="tag">.glb</span>' +
      (m.tags || []).filter(function (t) { return ['3d', 'glb', 'gltf', m.category].indexOf(t) === -1; }).slice(0, 8).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('');

    dwPreview.innerHTML = '<canvas id="dwModelCanvas" class="model-stage-canvas" aria-label="3D preview of ' + escapeAttr(m.name) + ' — drag to rotate"></canvas>';
    dwDragHint.hidden = false;
    var canvas = document.getElementById('dwModelCanvas');
    if (window.HeyViewer3D) {
      state.modelViewer = window.HeyViewer3D.create(canvas, m.url || m.file, { autoRotate: true, drag: true, observe: false, speed: 0.0005 });
      if (!state.modelViewer.ok) {
        dwPreview.innerHTML = '<div class="model-empty-canvas">WebGL is not available in this browser — use the download button for the .glb file.</div>';
        dwDragHint.hidden = true;
      } else { state.modelViewer.auto = !state.paused; }
    } else {
      dwPreview.innerHTML = '<div class="model-empty-canvas">3D viewer unavailable — use the download button.</div>';
      dwDragHint.hidden = true;
    }

    themePanel.hidden = true; tokensPanel.hidden = true; speedPanel.hidden = true; smilPanel.hidden = true; layersPanel.hidden = true;
    modelPanel.hidden = false;
    var statDefs = [
      [m.triangles.toLocaleString('en-US'), 'Triangles'],
      [m.vertices.toLocaleString('en-US'), 'Vertices'],
      [(m.bytes / 1024).toFixed(1) + ' KB', 'File size'],
      [m.bounds.map(function (v) { return (+v).toFixed(1); }).join('×'), 'Bounds w×h×d'],
    ];
    modelStats.innerHTML = statDefs.map(function (s) { return '<div class="mstat"><b>' + escapeHtml(s[0]) + '</b><span>' + s[1] + '</span></div>'; }).join('');
    modelMaterials.innerHTML = (m.materials || []).map(function (x) {
      return '<span class="material-chip"><span class="material-dot" style="background:' + escapeAttr(x.texture ? '#c7b8ff' : x.color) + '"></span>' + escapeHtml(x.name) + (x.texture ? (x.textureSize ? ' · ' + x.textureSize + 'px' : '') : ' · ' + escapeHtml(x.color)) + '</span>';
    }).join('');

    codeHeading.textContent = 'Usage snippet'; codeSeg.hidden = true;
    downloadLabel.textContent = 'Download .glb';
    copySvgLabel.textContent = 'Copy three.js snippet';
    usageHint.innerHTML = 'GLB file at <code>models3d/' + m.id + '.glb</code>. MCP: <code>get_3d_model({ id: "' + m.id + '", includeData: true })</code> · CLI: <code>node tools/cli.mjs model ' + m.id + ' --out ' + m.id + '.glb</code>.';
    updateCode();
    setBg(state.bg);
    showDrawerUI('#' + m.id, opts);
  }

  function closeDrawer(silent) {
    if (!state.item && !state.model) return;
    state.item = null;
    state.model = null;
    disposeModelViewer();
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    setTimeout(function () { if (!state.item && !state.model) backdrop.hidden = true; }, 320);
    if (!silent) {
      try { history.replaceState(null, '', VIEW_HASH[state.view] || (location.pathname + location.search)); } catch (_) { /* ignore */ }
    }
  }

  function stepItem(dir) {
    if (!state.item) return;
    var list = getFiltered();
    if (!list.length) return;
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === state.item.id) { idx = i; break; }
    var next = idx === -1 ? (dir > 0 ? 0 : list.length - 1) : (idx + dir + list.length) % list.length;
    if (next >= state.shown) { state.shown = next + 1; renderGrid(false); }
    openDrawer(list[next]);
  }

  /* drawer events */
  tokenList.addEventListener('input', function (e) {
    var input = e.target.closest('input[type="color"]');
    if (!input) return;
    var wrap = input.closest('.token');
    var key = wrap.getAttribute('data-tok');
    var val = input.value.toLowerCase();
    var def = null;
    state.tokenDefs.forEach(function (d) { if (d.key === key) def = d.def; });
    if (val === def) delete state.overrides[key]; else state.overrides[key] = val;
    wrap.classList.toggle('changed', state.overrides[key] !== undefined);
    var defObj = state.tokenDefs.filter(function (d) { return d.key === key; })[0];
    wrap.querySelector('.token-var').textContent = defObj.varName + ' · ' + val.toUpperCase();
    state.themeId = null; updateThemeRow();
    applyOverrides();
  });

  themeRow.addEventListener('click', function (e) {
    var b = e.target.closest('[data-theme]');
    if (!b) return;
    var theme = THEMES.filter(function (t) { return t.id === b.getAttribute('data-theme'); })[0];
    if (theme) applyTheme(theme);
  });

  bgSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-bg]');
    if (b) setBg(b.getAttribute('data-bg'));
  });
  codeSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-code]');
    if (!b) return;
    state.code = b.getAttribute('data-code');
    Array.prototype.forEach.call(codeSeg.querySelectorAll('button'), function (x) { x.classList.toggle('active', x === b); });
    updateCode();
  });

  speedRange.addEventListener('input', function () {
    state.speed = parseFloat(speedRange.value);
    speedLabel.textContent = state.speed.toFixed(2) + '×';
    applyOverrides();
  });

  $('#resetTokens').addEventListener('click', function () {
    if (state.model) return;
    state.overrides = {}; state.themeId = null; state.speed = 1;
    speedRange.value = '1'; speedLabel.textContent = '1.00×';
    renderTokenList(); updateThemeRow(); applyOverrides();
    toast('Reset to defaults');
  });

  copySvgBtn.addEventListener('click', function () {
    if (state.model) { copyText(modelSnippet(state.model), 'three.js snippet copied to clipboard'); return; }
    if (!state.item) return;
    if (state.code === 'css') copyText(cssBlock(), 'CSS token block copied to clipboard');
    else copyText(customizedSvg(), 'Customized SVG copied to clipboard');
  });

  $('#downloadBtn').addEventListener('click', function () {
    if (state.model) { downloadModel(state.model); return; }
    if (!state.item) return;
    var src = customizedSvg();
    triggerDownload(new Blob([src + '\n'], { type: 'image/svg+xml' }), state.item.id + '.svg');
    toast('Downloading ' + state.item.id + '.svg');
  });

  $('#copyPromptBtn').addEventListener('click', function () {
    if (state.model) { copyText(modelPrompt(state.model), 'Agent prompt copied to clipboard'); return; }
    if (!state.item) return;
    copyText(agentPrompt(), 'Agent prompt copied to clipboard');
  });

  $('#drawerClose').addEventListener('click', function () { closeDrawer(); });
  backdrop.addEventListener('click', function () { closeDrawer(); });
  dwPrev.addEventListener('click', function () { stepItem(-1); });
  dwNext.addEventListener('click', function () { stepItem(1); });

  /* ═══════════════════════════════ GLOBAL TOGGLES ═══════════════════════════════ */
  function applyPaused() {
    document.body.classList.toggle('paused', state.paused);
    var svgs = document.querySelectorAll('svg');
    for (var i = 0; i < svgs.length; i++) {
      var s = svgs[i];
      if (typeof s.pauseAnimations !== 'function') continue;
      if (state.paused) s.pauseAnimations(); else s.unpauseAnimations();
    }
    var viewers = state.cardViewers.concat(state.modelViewer ? [state.modelViewer] : []);
    viewers.forEach(function (v) { if (v && v.ok) v.auto = !state.paused; });
  }
  var pauseBtn = $('#pauseBtn');
  pauseBtn.addEventListener('click', function () {
    state.paused = !state.paused;
    pauseBtn.setAttribute('aria-pressed', String(state.paused));
    pauseBtn.querySelector('span').textContent = state.paused ? 'Play' : 'Pause';
    applyPaused();
  });

  var surfaceBtn = $('#surfaceBtn');
  surfaceBtn.addEventListener('click', function () {
    state.dark = !state.dark;
    document.body.classList.toggle('surface-dark', state.dark);
    surfaceBtn.querySelector('span').textContent = state.dark ? 'Dark' : 'Light';
  });

  /* ═══════════════════════════════ KEYBOARD ═══════════════════════════════ */
  document.addEventListener('keydown', function (e) {
    var t = e.target || {};
    var tag = (t.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === 'Escape') {
      if (state.item || state.model) { closeDrawer(); e.preventDefault(); }
      return;
    }
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && state.view !== 'more') {
      e.preventDefault(); searchInput.focus(); searchInput.select(); return;
    }
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && state.view !== 'more') {
      e.preventDefault(); searchInput.focus(); searchInput.select(); return;
    }
    if (!state.item || state.model || typing) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepItem(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepItem(1); }
  });

  /* ═══════════════════════════════ ROUTER / INIT ═══════════════════════════════ */
  function openFromHash(id, silent) {
    var item = byId[id];
    if (!item) return false;
    if (state.view !== 'library') setView('library', { keepHash: true, noScroll: true });
    var list = getFiltered();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) { idx = i; break; }
    if (idx === -1) {
      state.category = 'all'; state.collection = 'all'; state.query = ''; searchInput.value = '';
      updateCollectionSeg(); renderTabs(); renderChips(); renderGrid(true);
      idx = getFiltered().findIndex(function (x) { return x.id === id; });
    }
    if (idx >= state.shown) { state.shown = Math.ceil((idx + 1) / PAGE) * PAGE; renderGrid(true); }
    openDrawer(item, { silent: !!silent });
    return true;
  }

  function routeFromHash() {
    var h = '';
    try { h = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (_) { h = location.hash.replace(/^#/, ''); }
    if (h === 'library') { if (state.view !== 'library') { closeDrawer(true); setView('library', { keepHash: true }); } return; }
    if (HASH_VIEW[h]) { closeDrawer(true); setView(HASH_VIEW[h], { keepHash: true }); return; }
    if (h && byId[h]) { openFromHash(h, true); return; }
    if (h && modelById[h]) {
      closeDrawer(true);
      if (state.view !== 'models') setView('models', { keepHash: true, noScroll: true });
      openModel(modelById[h], { silent: true });
      return;
    }
    if (state.view !== 'library') { closeDrawer(true); setView('library', { keepHash: true }); }
  }
  window.addEventListener('hashchange', routeFromHash);

  function init() {
    renderStats();
    renderTabs();
    updateCollectionSeg();
    renderChips();
    renderGrid(true);
    renderModelChips();
    setView('library', { keepHash: true, noScroll: true });
    routeFromHash();
    var h = location.hash.replace(/^#/, '');
    if (h === 'library') { var lib = document.getElementById('library'); if (lib) lib.scrollIntoView(); }
  }
  init();

  /* expose a tiny debug/test hook */
  window.__HEYSVGS_GALLERY__ = {
    state: state, openDrawer: function (id) { return openFromHash(id, false); }, openModel: function (id) { var m = modelById[id]; if (m) { closeDrawer(true); if (state.view !== 'models') setView('models', { keepHash: true, noScroll: true }); openModel(m); } },
    closeDrawer: closeDrawer, setView: setView, stepItem: stepItem, byId: byId, modelById: modelById,
  };
})();
