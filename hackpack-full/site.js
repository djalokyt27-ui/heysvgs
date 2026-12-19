/* Hackpack — gallery, preview dialog, copy + download helpers.
   Plain JavaScript. No dependencies. Catalog data comes from catalog.js. */

(function () {
  'use strict';

  const catalog = window.HACKPACK_CATALOG;
  if (!catalog || !Array.isArray(catalog.assets)) {
    console.error('Hackpack: catalog.js did not load.');
    return;
  }

  const assets = catalog.assets;
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CATEGORY_PLURALS = {
    illustrations: 'Illustrations',
    creatures: 'Creatures',
    animated: 'Animated',
    badges: 'Badges',
    icons: 'Icons',
    backgrounds: 'Backgrounds',
  };

  const UI = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5L20 6.5"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  };

  const THEMES = {
    violet: {
      label: 'Violet',
      vars: {
        accent: '#6C4DFF', accent2: '#FF7A45', accent3: '#D7FF3F', ink: '#1A1724', surface: '#FFFDF7',
        sky: '#8FD3FF', pink: '#FF9ECF', yellow: '#FFD84D', mint: '#9AF0C3', lilac: '#CFC5FF',
      },
    },
    ocean: {
      label: 'Ocean',
      vars: {
        accent: '#1D6BFF', accent2: '#00B8A9', accent3: '#C9FF4A', ink: '#0F1B2D', surface: '#F8FCFF',
        sky: '#8FD3FF', pink: '#FFA6C9', yellow: '#FFD84D', mint: '#8EF0D0', lilac: '#BFD8FF',
      },
    },
    sunset: {
      label: 'Sunset',
      vars: {
        accent: '#F0502D', accent2: '#FFB000', accent3: '#FFE45E', ink: '#2A1620', surface: '#FFF8F2',
        sky: '#FFD0B5', pink: '#FF8FA3', yellow: '#FFD84D', mint: '#BDEBC8', lilac: '#FFC7C2',
      },
    },
    grape: {
      label: 'Grape',
      vars: {
        accent: '#9B3DFF', accent2: '#FF5FA2', accent3: '#F4FF5E', ink: '#1D1430', surface: '#FCF8FF',
        sky: '#B8C7FF', pink: '#FFA3D1', yellow: '#FFE066', mint: '#A6F0D6', lilac: '#D9C7FF',
      },
    },
  };
  const THEME_ORDER = ['violet', 'ocean', 'sunset', 'grape'];

  const AGENT_PROMPT = `You are helping me adapt a Hackpack SVG for a hackathon interface.

Rules:
- Keep it pure vector. Do not add raster images, heavy filters, or external dependencies.
- Keep the existing viewBox, <title>, <desc>, semantic ids, and data-layer attributes unless I ask to change them.
- Reuse the CSS custom properties --hp-accent, --hp-accent-2, --hp-accent-3, --hp-ink, --hp-surface, --hp-sky, --hp-pink, --hp-yellow, --hp-mint, --hp-lilac. Icons use currentColor for stroke.
- Return a complete, valid SVG file and a short list of what you changed.

Task: [describe your edit here, for example: adapt the launch-day illustration for our AI agent hackathon and add a small "AI" tag].

Here is the SVG:
[paste the SVG here]`;

  // ── DOM references ────────────────────────────────────────────────────────
  const grid = $('#asset-grid');
  const emptyState = $('#empty-state');
  const resultsCount = $('#results-count');
  const iconGroups = $('#icon-groups');
  const categoryFilters = $('#category-filters');
  const searchInput = $('#search-input');
  const searchClear = $('#search-clear');
  const searchWrap = $('.search-wrap');
  const pageToast = $('#toast');
  const modalToast = $('#modal-toast');

  const dialog = $('#asset-dialog');
  const modalClose = $('#modal-close');
  const modalStage = $('#modal-stage');
  const modalArt = $('#modal-art');
  const modalTitle = $('#modal-title');
  const modalDesc = $('#modal-desc');
  const modalCat = $('#modal-cat');
  const modalDims = $('#modal-dims');
  const modalDot = $('#modal-dot');
  const modalTags = $('#modal-tags');
  const modalLayers = $('#modal-layers');
  const modalLayerCount = $('#modal-layer-count');
  const modalCopy = $('#modal-copy');
  const modalDownload = $('#modal-download');
  const modalRaw = $('#modal-raw');
  const themeList = $('#theme-list');
  const stageList = $('#stage-list');
  const themeNote = $('#theme-note');
  const codeFile = $('#code-file');
  const codeStatus = $('#code-status');
  const modalCode = $('#modal-code');

  // ── Small helpers ─────────────────────────────────────────────────────────
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    return `${kb >= 10 ? Math.round(kb) : kb.toFixed(1)} KB`;
  }

  let mountCounter = 0;

  // Rename every id and id reference inside an SVG so previews can share a page.
  function renameSvgIds(svg, ns) {
    let out = svg.replace(/aria-labelledby="([^"]+)"/g, (match, list) => {
      const tokens = list.trim().split(/\s+/).map((part) => `${ns}-${part}`).join(' ');
      return `aria-labelledby="${tokens}"`;
    });
    const ids = [...new Set([...out.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))].sort((a, b) => b.length - a.length);
    for (const id of ids) {
      const token = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out
        .replace(new RegExp(`\\bid="${token}"`, 'g'), `id="${ns}-${id}"`)
        .replace(new RegExp(`url\\(#${token}\\)`, 'g'), `url(#${ns}-${id})`)
        .replace(new RegExp(`\\bhref="#${token}"`, 'g'), `href="#${ns}-${id}"`);
    }
    return out;
  }

  function instantiateSvg(svg, options = {}) {
    const ns = `i${++mountCounter}`;
    let out = renameSvgIds(svg, ns);
    const attrs = ['aria-hidden="true"', 'focusable="false"'];
    if (options.slice) attrs.push('preserveAspectRatio="xMidYMid slice"');
    return out.replace(/<svg\b/, `<svg ${attrs.join(' ')}`);
  }

  // ── Toasts + clipboard ────────────────────────────────────────────────────
  const toastTimers = new WeakMap();

  function toast(message) {
    const el = dialog.open ? modalToast : pageToast;
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimers.get(el));
    toastTimers.set(el, setTimeout(() => el.classList.remove('is-visible'), 2400));
  }

  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall through to the legacy path below.
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(area);
      area.focus();
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function flashCopy(button) {
    if (button.dataset.flashing === '1') return;
    button.dataset.flashing = '1';
    const original = button.innerHTML;
    if (button.classList.contains('btn')) {
      button.innerHTML = `${UI.check}<span>Copied!</span>`;
    } else {
      button.innerHTML = UI.check;
    }
    button.classList.add('is-done');
    clearTimeout(button._flashTimer);
    button._flashTimer = setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove('is-done');
      delete button.dataset.flashing;
    }, 1700);
  }

  async function copyAndFlash(button, text, message) {
    const ok = await writeClipboard(text);
    if (!ok) {
      toast('Copy is blocked in this browser. Open the file and copy the code instead.');
      return;
    }
    flashCopy(button);
    toast(message);
  }

  // ── State + filtering ─────────────────────────────────────────────────────
  const state = { category: 'all', group: 'all', query: '' };

  const searchIndex = new Map(assets.map((asset) => [
    asset.id,
    [
      asset.name, asset.slug, asset.description, asset.type, asset.category, asset.categoryLabel,
      asset.subcategory, asset.width, asset.height, ...asset.tags,
    ].join(' ').toLowerCase(),
  ]));

  function visibleAssets() {
    const tokens = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return assets.filter((asset) => {
      if (state.category !== 'all' && asset.category !== state.category) return false;
      if (state.category === 'icons' && state.group !== 'all' && asset.subcategory !== state.group) return false;
      if (tokens.length) {
        const haystack = searchIndex.get(asset.id);
        if (!tokens.every((token) => haystack.includes(token))) return false;
      }
      return true;
    });
  }

  // ── Cards ─────────────────────────────────────────────────────────────────
  function cardTemplate(asset, index) {
    const preview = instantiateSvg(asset.svg);
    const label = asset.category === 'icons' ? asset.subcategory : asset.type;
    const meta = `${asset.width} × ${asset.height} · ${formatBytes(asset.bytes)}`;
    return `
      <article class="asset-card" data-id="${asset.id}" data-category="${asset.category}" style="--i:${Math.min(index, 8)}">
        <div class="card-top">
          <span class="card-cat">${esc(label)}</span>
          <button class="card-copy-btn" type="button" data-copy="${asset.id}" aria-label="Copy ${esc(asset.name)} SVG" title="Copy SVG">${UI.copy}</button>
        </div>
        <button class="preview-box preview-${asset.category}" type="button" data-open="${asset.id}" aria-label="Inspect ${esc(asset.name)} — ${esc(asset.type)}">
          ${preview}
        </button>
        <div class="card-meta">
          <div class="card-meta-text">
            <h3>${esc(asset.name)}</h3>
            <p>${esc(meta)}</p>
          </div>
          <button class="card-open-btn" type="button" data-open="${asset.id}" aria-label="Open ${esc(asset.name)} details" title="Inspect">${UI.arrowUpRight}</button>
        </div>
      </article>`;
  }

  function syncControls() {
    $$('.filter-pill', categoryFilters).forEach((button) => {
      const active = button.dataset.cat === state.category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('.group-pill', iconGroups).forEach((button) => {
      const active = button.dataset.group === state.group;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    iconGroups.hidden = state.category !== 'icons';
    searchWrap.classList.toggle('has-value', searchInput.value.length > 0);
    searchClear.hidden = searchInput.value.length === 0;
  }

  function render() {
    const list = visibleAssets();
    grid.classList.toggle('is-icons', state.category === 'icons');
    grid.innerHTML = list.map(cardTemplate).join('');
    grid.hidden = list.length === 0;
    emptyState.hidden = list.length !== 0;

    const query = state.query.trim();
    let summary = `${list.length} ${list.length === 1 ? 'asset' : 'assets'}`;
    if (state.category !== 'all') summary += ` in ${CATEGORY_PLURALS[state.category]}`;
    if (state.category === 'icons' && state.group !== 'all') summary += ` · ${state.group}`;
    if (query) summary += ` for “${query}”`;
    resultsCount.textContent = `Showing ${summary}`;

    syncControls();
  }

  function syncStaticCounts() {
    const total = assets.length;
    const styleCount = document.querySelectorAll('.style-card').length;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = meta.content.replace(/\d+(?= hand-built)/, total);

    document.querySelectorAll('.eyebrow').forEach((el) => {
      el.innerHTML = el.innerHTML.replace(/\d+(?= editable SVGs)/, total);
    });
    document.querySelectorAll('.ticker-group').forEach((group) => {
      group.querySelectorAll('span').forEach((span) => {
        if (/editable SVGs/.test(span.textContent)) span.textContent = `${total} editable SVGs`;
        if (/UI styles/.test(span.textContent)) span.textContent = `${styleCount} UI styles`;
      });
    });
    document.querySelectorAll('.footer-mono').forEach((el) => {
      el.innerHTML = el.innerHTML.replace(/\d+(?= SVGs)/, total);
    });
    document.querySelectorAll('a[href="hackpack-svg-pack.zip"]').forEach((a) => {
      a.innerHTML = a.innerHTML.replace(/Download all \d+/, `Download all ${total}`);
    });

    const stylesTitle = document.getElementById('styles-title');
    if (stylesTitle) stylesTitle.textContent = `${styleCount} complete UI styles. Copy the tokens.`;

    document.querySelectorAll('.styles-foot').forEach((el) => {
      el.innerHTML = el.innerHTML.replace(/Compare all \d+ styles/, `Compare all ${styleCount} styles`);
    });
  }

  function buildCounts() {
    const counts = { all: assets.length };
    for (const key of Object.keys(CATEGORY_PLURALS)) counts[key] = assets.filter((asset) => asset.category === key).length;

    $$('.filter-pill', categoryFilters).forEach((button) => {
      const count = button.querySelector('.pill-count');
      if (count && counts[button.dataset.cat] != null) count.textContent = String(counts[button.dataset.cat]);
    });
    $$('[data-count]').forEach((el) => {
      const key = el.dataset.count;
      if (counts[key] != null) el.textContent = String(counts[key]);
    });

    const iconAssets = assets.filter((asset) => asset.category === 'icons');
    const groups = [...new Set(iconAssets.map((asset) => asset.subcategory))];
    const allButton = `<button class="group-pill" type="button" data-group="all" aria-pressed="false">All icon groups<span class="group-count">${iconAssets.length}</span></button>`;
    iconGroups.innerHTML = allButton + groups.map((group) => {
      const count = iconAssets.filter((asset) => asset.subcategory === group).length;
      return `<button class="group-pill" type="button" data-group="${esc(group)}" aria-pressed="false">${esc(group)}<span class="group-count">${count}</span></button>`;
    }).join('');
  }

  function resetFilters() {
    state.category = 'all';
    state.group = 'all';
    state.query = '';
    searchInput.value = '';
    render();
  }

  // ── Hero previews ─────────────────────────────────────────────────────────
  function mountHero() {
    $$('[data-hero]').forEach((slot) => {
      const asset = byId.get(slot.dataset.hero);
      if (asset) slot.innerHTML = instantiateSvg(asset.svg);
    });
  }

  // ── Theme machinery ──────────────────────────────────────────────────────
  const cssVarName = (key) => `--hp-${key.replace(/(\d+)$/, '-$1')}`;

  function themedSvg(asset, themeKey) {
    if (themeKey === 'violet') return asset.svg;
    const theme = THEMES[themeKey];
    const vars = Object.entries(theme.vars).map(([key, value]) => `${cssVarName(key)}: ${value};`).join(' ');
    const color = asset.category === 'icons' ? ` color: ${theme.vars.accent};` : '';
    const rule = `svg{${vars}${color}}`;
    return asset.svg.replace(/<svg\b[^>]*>/, (openTag) => `${openTag}\n  <style>${rule}</style>`);
  }

  function buildThemeButtons() {
    themeList.innerHTML = THEME_ORDER.map((key) => {
      const theme = THEMES[key];
      return `<button class="theme-btn" type="button" data-theme="${key}" aria-pressed="false" title="${theme.label} palette"><span class="theme-swatch" aria-hidden="true"><i style="background:${theme.vars.accent}"></i><i style="background:${theme.vars.accent2}"></i><i style="background:${theme.vars.accent3}"></i></span>${theme.label}</button>`;
    }).join('');
  }

  // ── Modal ────────────────────────────────────────────────────────────────
  let currentAsset = null;
  let currentTheme = 'violet';
  let currentStage = 'cream';

  function updateModalChrome() {
    const theme = THEMES[currentTheme];

    $$('.theme-btn', themeList).forEach((button) => {
      const active = button.dataset.theme === currentTheme;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('.stage-btn', stageList).forEach((button) => {
      const active = button.dataset.stage === currentStage;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    modalStage.dataset.stage = currentStage;

    if (currentTheme === 'violet') {
      themeNote.textContent = 'Showing the original palette. Pick a theme to retint the preview, copied SVG, and download.';
      codeStatus.textContent = 'Original';
      codeStatus.classList.remove('is-themed');
    } else {
      themeNote.textContent = `${theme.label} theme applied. The preview, copied SVG, and download all use this palette. Choose Violet to reset.`;
      codeStatus.textContent = `${theme.label} theme`;
      codeStatus.classList.add('is-themed');
    }
  }

  function paintPreview() {
    if (!currentAsset) return;
    const theme = THEMES[currentTheme];
    Object.entries(theme.vars).forEach(([key, value]) => modalArt.style.setProperty(cssVarName(key), value));
    modalArt.style.color = theme.vars.accent;
    modalArt.className = `modal-art is-${currentAsset.category}`;
    modalArt.innerHTML = instantiateSvg(currentAsset.svg);
    modalCode.textContent = themedSvg(currentAsset, currentTheme);
    updateModalChrome();
  }

  function fillModal() {
    const asset = currentAsset;
    modalTitle.textContent = asset.name;
    modalDesc.textContent = asset.description;
    modalCat.textContent = asset.category === 'icons' ? `Icon · ${asset.subcategory}` : asset.type;
    modalDims.textContent = `${asset.width} × ${asset.height} px · ${formatBytes(asset.bytes)}`;
    modalDot.dataset.cat = asset.category;
    modalDot.style.background = '';

    modalTags.innerHTML = asset.tags.slice(0, 6).map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')
      + (asset.tags.length > 6 ? `<span class="tag">+${asset.tags.length - 6}</span>` : '');

    const shownLayers = asset.layers.slice(0, 11);
    modalLayers.innerHTML = shownLayers.map((layer) => `<span class="layer-chip">${esc(layer)}</span>`).join('')
      + (asset.layers.length > shownLayers.length ? `<span class="layer-chip is-more" title="${esc(asset.layers.slice(11).join(', '))}">+${asset.layers.length - shownLayers.length} more</span>` : '');
    modalLayerCount.textContent = `${asset.layers.length} named`;
    modalRaw.href = asset.file;
    modalRaw.setAttribute('download', '');
    codeFile.textContent = asset.file;
    modalToast.classList.remove('is-visible');
  }

  function openAsset(id) {
    const asset = byId.get(id);
    if (!asset) return;
    const wasOpen = dialog.open;
    currentAsset = asset;
    currentTheme = 'violet';
    currentStage = 'cream';
    fillModal();
    paintPreview();
    if (!wasOpen) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
    }
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
  }

  // ── Downloads ────────────────────────────────────────────────────────────
  function downloadSvg(asset, themeKey) {
    const svg = themedSvg(asset, themeKey);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${asset.slug}.svg`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast(`${asset.name}.svg download started`);
  }

  // ── Events ───────────────────────────────────────────────────────────────
  function bindEvents() {
    categoryFilters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-pill');
      if (!button) return;
      state.category = button.dataset.cat;
      state.group = 'all';
      render();
    });

    iconGroups.addEventListener('click', (event) => {
      const button = event.target.closest('.group-pill');
      if (!button) return;
      state.group = button.dataset.group;
      render();
    });

    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      render();
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && searchInput.value) {
        event.preventDefault();
        searchInput.value = '';
        state.query = '';
        render();
      }
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      state.query = '';
      render();
      searchInput.focus();
    });

    $('#empty-reset').addEventListener('click', () => {
      resetFilters();
      searchInput.focus({ preventScroll: true });
    });

    grid.addEventListener('click', async (event) => {
      const copyButton = event.target.closest('[data-copy]');
      if (copyButton) {
        event.preventDefault();
        const asset = byId.get(copyButton.dataset.copy);
        if (!asset) return;
        await copyAndFlash(copyButton, asset.svg, `${asset.name} SVG copied`);
        return;
      }
      const openButton = event.target.closest('[data-open]');
      if (openButton) openAsset(openButton.dataset.open);
    });

    modalClose.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('modal-open');
      currentAsset = null;
      modalToast.classList.remove('is-visible');
    });

    themeList.addEventListener('click', (event) => {
      const button = event.target.closest('.theme-btn');
      if (!button || !currentAsset) return;
      currentTheme = button.dataset.theme;
      paintPreview();
    });

    stageList.addEventListener('click', (event) => {
      const button = event.target.closest('.stage-btn');
      if (!button) return;
      currentStage = button.dataset.stage;
      updateModalChrome();
    });

    modalCopy.addEventListener('click', async () => {
      if (!currentAsset) return;
      await copyAndFlash(modalCopy, themedSvg(currentAsset, currentTheme), `${currentAsset.name} SVG copied`);
    });

    modalDownload.addEventListener('click', () => {
      if (!currentAsset) return;
      downloadSvg(currentAsset, currentTheme);
    });

    $('#copy-agent-prompt').addEventListener('click', async (event) => {
      await copyAndFlash(event.currentTarget, AGENT_PROMPT, 'Agent prompt copied — paste it with any SVG');
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[download]');
      if (link) toast('Download started — check your downloads folder');
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || dialog.open) return;
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      if (!reduceMotion) searchInput.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }

  // ── Boot ─────────────────────────────────────────────────────────────────
  syncStaticCounts();
  buildCounts();
  buildThemeButtons();
  mountHero();
  render();
  bindEvents();
})();
