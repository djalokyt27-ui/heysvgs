/* Hackpack × HeySVGs — main site script.
   Plain JavaScript, no dependencies. Catalog data comes from catalog.js
   (1,200 SVGs across two collections, 180 UI styles = 150 theme labs + 30 Stitch Studio pages, 22 ComfyUI-generated textured GLB 3D models). */
(function () {
  'use strict';

  const catalog = window.HACKPACK_CATALOG;
  if (!catalog || !Array.isArray(catalog.assets)) {
    console.error('Hackpack: catalog.js did not load.');
    return;
  }

  const assets = catalog.assets;
  const models = Array.isArray(catalog.models) ? catalog.models : [];
  const styles = Array.isArray(catalog.styles) ? catalog.styles : [];
  const styleCategories = Array.isArray(catalog.styleCategories) ? catalog.styleCategories : [];
  const styleBySlug = new Map(styles.map((s) => [s.slug, s]));
  const categories = Array.isArray(catalog.categories) ? catalog.categories : [];
  const counts = catalog.counts || {};
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  const modelById = new Map(models.map((model) => [model.id, model]));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SVG_ORDER = ['primary', 'secondary', 'accent', 'ink', 'surface'];
  const HP_ORDER = ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac'];
  const PAGE = 60;

  const UI = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5L20 6.5"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  };

  // Four palettes — shared by both collections: `vars` retint Hackpack --hp-* tokens,
  // `svg` retints HeySVGs --svg-* tokens. "Violet" = the original artwork palette.
  const THEMES = {
    violet: {
      label: 'Violet',
      vars: { accent: '#6C4DFF', accent2: '#FF7A45', accent3: '#D7FF3F', ink: '#1A1724', surface: '#FFFDF7', sky: '#8FD3FF', pink: '#FF9ECF', yellow: '#FFD84D', mint: '#9AF0C3', lilac: '#CFC5FF' },
      svg: { primary: '#6C4DFF', secondary: '#CFC5FF', accent: '#FF7A45', ink: '#1A1724', surface: '#FFF9F0' },
    },
    ocean: {
      label: 'Ocean',
      vars: { accent: '#1D6BFF', accent2: '#00B8A9', accent3: '#C9FF4A', ink: '#0F1B2D', surface: '#F8FCFF', sky: '#8FD3FF', pink: '#FFA6C9', yellow: '#FFD84D', mint: '#8EF0D0', lilac: '#BFD8FF' },
      svg: { primary: '#1D6BFF', secondary: '#A9D4FF', accent: '#FFB000', ink: '#0F1B2D', surface: '#F4FAFF' },
    },
    sunset: {
      label: 'Sunset',
      vars: { accent: '#F0502D', accent2: '#FFB000', accent3: '#FFE45E', ink: '#2A1620', surface: '#FFF8F2', sky: '#FFD0B5', pink: '#FF8FA3', yellow: '#FFD84D', mint: '#BDEBC8', lilac: '#FFC7C2' },
      svg: { primary: '#F0502D', secondary: '#FFC7A6', accent: '#FFB000', ink: '#2A1620', surface: '#FFF8F2' },
    },
    grape: {
      label: 'Grape',
      vars: { accent: '#9B3DFF', accent2: '#FF5FA2', accent3: '#F4FF5E', ink: '#1D1430', surface: '#FCF8FF', sky: '#B8C7FF', pink: '#FFA3D1', yellow: '#FFE066', mint: '#A6F0D6', lilac: '#D9C7FF' },
      svg: { primary: '#9B3DFF', secondary: '#D9C7FF', accent: '#FF5FA2', ink: '#1D1430', surface: '#FCF8FF' },
    },
  };
  const THEME_ORDER = ['violet', 'ocean', 'sunset', 'grape'];

  function agentPrompt(asset, opts = {}) {
    const svg = opts.svg || asset.svg || '';
    const isHp = asset.collection === 'hackpack';
    const hpTokens = asset.hpTokens || [];
    const svgTokens = asset.tokens || [];
    const tokenNames = isHp
      ? [...hpTokens.map((t) => `--hp-${t}`), ...(asset.usesColor ? ['color (currentColor stroke)'] : [])]
      : svgTokens.map((t) => `--svg-${t}`);
    const family = isHp
      ? (hpTokens.length ? 'Hackpack editable vector (--hp-* custom properties)' : asset.usesColor ? 'Hackpack icon (currentColor stroke)' : 'Hackpack standalone vector')
      : 'HeySVGs CSS-animated vector (--svg-* custom properties)';
    const themeLabel = opts.themeLabel || 'Original palette';
    const custom = opts.customTokens && Object.keys(opts.customTokens).length
      ? ` with overrides ${Object.entries(opts.customTokens).map(([k, v]) => `${k}=${v}`).join(', ')}`
      : '';
    const task = opts.task || (isHp
      ? (asset.usesColor && !hpTokens.length
        ? 'Use or restyle this icon for my interface. Keep it a crisp currentColor stroke icon on the same 24-unit grid; refine proportions only if it clearly improves legibility, and keep every path inside the existing viewBox.'
        : 'Adapt this editable vector for my project and make it production-ready. Keep its concept, named data-layer groups and token-driven colour system intact; tune shapes, spacing or optional copy only where it improves clarity and polish. It should still clearly belong to the Hackpack family.')
      : 'Use or adapt this animated vector for my project and make it production-ready. Keep its concept, animation feel and --svg-* token system intact; refine shapes, timing or composition only where it improves clarity and polish. It should still clearly belong to the HeySVGs family.');
    return [
      'You are editing a real Hackpack × HeySVGs asset. The complete SVG source is included at the bottom of this message — no placeholders, no external files and no other project files are needed to complete the task.',
      '',
      'ASSET',
      `- Name: ${asset.name}`,
      `- Id: ${asset.id}`,
      `- Family: ${family}`,
      `- Source file: /${asset.file}  ·  live file: https://ui.djalokyt27.workers.dev/${asset.file}`,
      `- ViewBox: ${asset.viewBox || `0 0 ${asset.w || 24} ${asset.h || 24}`}  ·  dimensions: ${asset.w || '?'} × ${asset.h || '?'}  ·  motion: ${asset.motion || 'none'}`,
      `- Preview colours: ${themeLabel}${custom}`,
      `- Tokens used by this asset: ${tokenNames.length ? tokenNames.join(', ') : 'none (standalone vector)'}`,
      `- API / MCP: catalog https://ui.djalokyt27.workers.dev/api · MCP get_svg({ id: "${asset.id}" }) or customize_svg({ id: "${asset.id}", tokens: {...}, palette: "..." }).`,
      '',
      'YOUR TASK',
      task,
      'If I add extra instructions in a follow-up message, follow those as well; otherwise complete the task above.',
      '',
      'STRICT RULES',
      '- Keep it a pure, valid SVG: no raster images, no external URLs or fonts, no <script>, no <foreignObject>, no event handlers, no DOCTYPE.',
      '- Keep the root viewBox and width/height unless my task explicitly allows changing them. Keep <title>, <desc>, semantic ids, data-layer names and namespaced @keyframes names.',
      isHp
        ? (asset.usesColor && !hpTokens.length
          ? '- This is a Hackpack currentColor icon: keep stroke="currentColor"; do not hard-code a single brand colour into the paths.'
          : `- This is a Hackpack editable vector: reuse ${hpTokens.length ? hpTokens.map((t) => `--hp-${t}`).join(', ') : 'the existing --hp-* tokens'} instead of hard-coding new colours; keep the named data-layer groups${asset.usesColor ? '; currentColor strokes stay currentColor' : ''}.`)
        : `- This is a HeySVGs vector: reuse ${svgTokens.length ? svgTokens.map((t) => `--svg-${t}`).join(', ') : 'its existing --svg-* tokens'} and --svg-speed for animation timing; never rename @keyframes or animation classes that are namespaced with "${asset.id}".`,
      '- Escape "&" as "&amp;" in text, avoid duplicate ids/attributes, and keep the file self-contained and accessible.',
      '- Do not replace the asset with a different illustration or invented stand-in; this exact vector is the starting point.',
      '',
      'DELIVERABLES',
      '1. The complete edited SVG in one fenced ```svg code block (ready to save over the file).',
      '2. A short changelog: what changed and why.',
      '3. Any optional token/palette suggestions (names only — do not break the token contract).',
      '',
      `COMPLETE SVG SOURCE TO EDIT (${asset.id}):`,
      svg,
    ].join('\n');
  }

  const MODEL_AGENT_PROMPT = `Use the HeySVGs 3D model "[id]" ([name]) in a web page.
Format: glTF 2.0 binary (.glb), Y-up, [bounds] units, [tris] triangles, materials: [materials].
File: [file]
Rules:
- Load it with three.js GLTFLoader (or <model-viewer>, Babylon.js, or any glTF 2.0 viewer). Add lights and a slow Y rotation; keep the PBR materials.
- Via MCP call get_3d_model({ id: "[id]", includeData: true }) to receive the GLB as base64 / data URI.
- Return the integration code and a short list of what you added.`;

  // ── DOM references ────────────────────────────────────────────────────────
  const grid = $('#asset-grid');
  const emptyState = $('#empty-state');
  const resultsCount = $('#results-count');
  const iconGroups = $('#icon-groups');
  const categoryFilters = $('#category-filters');
  const sourcePills = $('#source-pills');
  const searchInput = $('#search-input');
  const searchClear = $('#search-clear');
  const searchGlobal = $('#search-global');
  const searchWrap = $('.search-wrap');
  const pageToast = $('#toast');
  const modalToast = $('#modal-toast');
  const loadMoreWrap = $('#load-more-wrap');
  const loadMoreBtn = $('#load-more');
  const loadMoreInfo = $('#load-more-info');

  const modelGrid = $('#model-grid');
  const modelCount = $('#model-count');
  const modelCats = $('#model-cats');
  const styleGrid = $('#style-grid');
  const styleCats = $('#style-cats');
  const styleCount = $('#style-visible-count');
  const styleMore = $('#style-more');
  const styleDialog = $('#style-dialog');
  const sdFrame = $('#sd-frame');
  const sdTitle = $('#sd-title');
  const sdCat = $('#sd-cat');
  const sdTagline = $('#sd-tagline');
  const sdNote = $('#sd-note');
  const sdUrl = $('#sd-url');
  const sdSwatches = $('#sd-swatches');
  const sdTokens = $('#sd-tokens');
  const sdOpen = $('#sd-open');
  const sdOpenTop = $('#sd-open-top');
  const sdBrief = $('#sd-brief');
  const sdClose = $('#sd-close');
  const sdCopyCss = $('#sd-copy-css');
  const sdAgent = $('#sd-agent');

  const studioDesigns = Array.isArray(catalog.studio) ? catalog.studio : [];
  const studioBySlug = new Map(studioDesigns.map((s) => [s.slug, s]));
  const studioGrid = $('#studio-grid');
  const studioDialog = $('#studio-dialog');
  const stdFrame = $('#std-frame');
  const stdTitle = $('#std-title');
  const stdCat = $('#std-cat');
  const stdTagline = $('#std-tagline');
  const stdUrl = $('#std-url');
  const stdSwatches = $('#std-swatches');
  const stdFamily = $('#std-family');
  const stdFonts = $('#std-fonts');
  const stdOpen = $('#std-open');
  const stdOpenTop = $('#std-open-top');
  const stdClose = $('#std-close');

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
  const layersLabel = $('#layers-label');
  const layersBlock = $('#layers-block');
  const modalCopy = $('#modal-copy');
  const modalDownload = $('#modal-download');
  const modalRaw = $('#modal-raw');
  const themeRow = $('#theme-row');
  const themeList = $('#theme-list');
  const tokenRow = $('#token-row');
  const tokenInputs = $('#token-inputs');
  const speedRow = $('#speed-row');
  const speedRange = $('#speed-range');
  const speedVal = $('#speed-val');
  const stageList = $('#stage-list');
  const themeNote = $('#theme-note');
  const controlExtra = $('#control-extra');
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
  const fmt = (num) => Number(num).toLocaleString('en-US');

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
    button.classList.add('is-done');
    clearTimeout(button._flashTimer);
    // Buttons with a <span> label (modal actions, API buttons) keep their icon and only swap the text,
    // so element references held elsewhere stay valid. Card copy buttons swap in a check icon.
    const label = button.classList.contains('btn') ? button.querySelector('span') : null;
    if (label) {
      const original = label.textContent;
      label.textContent = 'Copied!';
      button._flashTimer = setTimeout(() => {
        label.textContent = original;
        button.classList.remove('is-done');
        delete button.dataset.flashing;
      }, 1700);
      return;
    }
    const original = button.innerHTML;
    button.innerHTML = UI.check;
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

  function triggerDownload(blob, filename, message) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    if (message) toast(message);
  }

  // ── State + filtering ─────────────────────────────────────────────────────
  const state = { source: 'all', category: 'all', group: 'all', query: '', limit: PAGE, styleCat: 'all', styleLimit: 24, modelCat: 'all' };
  const STYLE_PAGE = 24;
  const modelCategories = Array.isArray(catalog.modelCategories) ? catalog.modelCategories : [];
  const catById = new Map(categories.map((cat) => [cat.id, cat]));
  const COLLECTION_LABEL = { heysvgs: 'HeySVGs', hackpack: 'Hackpack' };

  const ICON_SYNONYMS = { arrow: ['nudge', 'chevron', 'direction', 'pointer'], arrows: ['nudge', 'chevron'], close: ['x', 'dismiss', 'cross', 'cancel'], delete: ['trash', 'bin', 'remove'], settings: ['gear', 'cog', 'preferences', 'sliders'], search: ['magnify', 'find', 'lookup'], home: ['house', 'dashboard'], user: ['profile', 'person', 'account', 'avatar'], heart: ['like', 'love', 'favorite'], star: ['favorite', 'rating', 'bookmark'], mail: ['email', 'message', 'envelope', 'inbox'], calendar: ['date', 'schedule', 'event'], clock: ['time', 'history', 'timer'], download: ['save', 'export'], upload: ['import', 'share'], cart: ['shop', 'basket', 'store', 'buy'], lock: ['secure', 'private', 'password'], unlock: ['open', 'public'], play: ['video', 'media', 'start'], pause: ['stop', 'media'], image: ['photo', 'picture', 'gallery'], chat: ['message', 'comment', 'bubble'], bell: ['notification', 'alert', 'reminder'], tag: ['label', 'price'], filter: ['sort', 'funnel'], menu: ['hamburger', 'nav', 'list'], plus: ['add', 'new', 'create'], minus: ['remove', 'subtract'], check: ['tick', 'done', 'success', 'ok'], info: ['help', 'about'], warning: ['alert', 'caution'], error: ['danger', 'fail'], link: ['url', 'chain', 'hyperlink'], edit: ['pencil', 'write', 'change'], copy: ['duplicate', 'clone'], eye: ['view', 'visible', 'preview'], eyeoff: ['hide', 'invisible'] };
  const searchIndex = new Map(assets.map((asset) => {
    const cleanTags = (asset.tags || []).flatMap((t) => String(t).replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^a-zA-Z0-9]+/)).filter(Boolean).map((t) => t.toLowerCase());
    const idWords = String(asset.id).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const syn = new Set();
    const synKeys = Object.keys(ICON_SYNONYMS);
    for (const w of [...idWords, ...cleanTags]) {
      (ICON_SYNONYMS[w] || []).forEach((x) => syn.add(x));
      for (const k of synKeys) if (k !== w && ICON_SYNONYMS[k].includes(w)) syn.add(k);
    }
    if (asset.category === 'icons' || asset.category === 'hp-icons') { syn.add('icon'); syn.add('svg'); }
    return [asset.id, [
      asset.id, String(asset.id).replace(/[-_]+/g, ' '), asset.name, asset.slug, asset.description, asset.type, asset.category, asset.categoryLabel,
      asset.subcategory, asset.collection, COLLECTION_LABEL[asset.collection] || '', asset.width, asset.height, ...cleanTags, ...syn,
    ].join(' ').toLowerCase()];
  }));

  function visibleAssets() {
    const tokens = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return assets.filter((asset) => {
      if (state.source !== 'all' && asset.collection !== state.source) return false;
      if (state.category !== 'all' && asset.category !== state.category) return false;
      if (state.category === 'hp-icons' && state.group !== 'all' && asset.subcategory !== state.group) return false;
      if (tokens.length) {
        const haystack = searchIndex.get(asset.id);
        if (!tokens.every((token) => haystack.includes(token))) return false;
      }
      return true;
    });
  }

  // ── Filter pills ──────────────────────────────────────────────────────────
  function pillHtml(id, label, count, active) {
    return `<button class="filter-pill${active ? ' is-active' : ''}" type="button" data-cat="${esc(id)}" aria-pressed="${active ? 'true' : 'false'}">${esc(label)} <span class="pill-count">${fmt(count)}</span></button>`;
  }

  function renderSourcePills() {
    $$('.source-pill', sourcePills).forEach((button) => {
      const active = button.dataset.source === state.source;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCategoryPills() {
    const visibleCats = categories.filter((cat) => state.source === 'all' || cat.collection === state.source);
    let html = '';
    if (state.source === 'all') {
      html += pillHtml('all', 'All assets', assets.length, state.category === 'all');
      for (const group of [{ id: 'heysvgs', label: 'HeySVGs' }, { id: 'hackpack', label: 'Hackpack' }]) {
        html += `<span class="pill-group-label" aria-hidden="true">${group.label}</span>`;
        for (const cat of visibleCats.filter((c) => c.collection === group.id)) html += pillHtml(cat.id, cat.label, cat.count, state.category === cat.id);
      }
    } else {
      const total = visibleCats.reduce((sum, cat) => sum + cat.count, 0);
      html += pillHtml('all', state.source === 'heysvgs' ? 'All HeySVGs' : 'All Hackpack', total, state.category === 'all');
      for (const cat of visibleCats) html += pillHtml(cat.id, cat.label, cat.count, state.category === cat.id);
    }
    categoryFilters.innerHTML = html;
  }

  function buildIconGroups() {
    const iconAssets = assets.filter((asset) => asset.category === 'hp-icons');
    const groups = [...new Set(iconAssets.map((asset) => asset.subcategory))];
    const allButton = `<button class="group-pill" type="button" data-group="all" aria-pressed="false">All icon groups<span class="group-count">${iconAssets.length}</span></button>`;
    iconGroups.innerHTML = allButton + groups.map((group) => {
      const count = iconAssets.filter((asset) => asset.subcategory === group).length;
      return `<button class="group-pill" type="button" data-group="${esc(group)}" aria-pressed="false">${esc(group)}<span class="group-count">${count}</span></button>`;
    }).join('');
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
    iconGroups.hidden = state.category !== 'hp-icons';
    searchWrap.classList.toggle('has-value', searchInput.value.length > 0);
    searchClear.hidden = searchInput.value.length === 0;
  }

  // ── Cards ─────────────────────────────────────────────────────────────────
  function cardTemplate(asset, index) {
    const preview = instantiateSvg(asset.svg);
    const label = asset.category === 'hp-icons' ? asset.subcategory : asset.type;
    const meta = `${asset.width} × ${asset.height} · ${formatBytes(asset.bytes)}`;
    return `
      <article class="asset-card" data-id="${asset.id}" data-category="${asset.category}" style="--i:${Math.min(index, 8)}">
        <div class="card-top">
          <span class="card-cat">${esc(label)}</span>
          <button class="card-copy-btn" type="button" data-copy="${asset.id}" aria-label="Copy ${esc(asset.name)} SVG" title="Copy SVG">${UI.copy}</button>
        </div>
        <button class="preview-box preview-${asset.preview}" type="button" data-open="${asset.id}" aria-label="Inspect ${esc(asset.name)} — ${esc(asset.type)}">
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

  function render() {
    const list = visibleAssets();
    const shown = list.slice(0, state.limit);
    grid.classList.toggle('is-icons', state.category === 'icons' || state.category === 'hp-icons');
    grid.innerHTML = shown.map(cardTemplate).join('');
    grid.hidden = list.length === 0;
    emptyState.hidden = list.length !== 0;

    const query = state.query.trim();
    const catLabel = state.category !== 'all' ? (catById.get(state.category) || {}).label : '';
    let summary = list.length === 1 ? '1 asset' : `${fmt(list.length)} assets`;
    if (state.category !== 'all') summary += ` in ${catLabel}`;
    else if (state.source !== 'all') summary += ` in ${COLLECTION_LABEL[state.source]}`;
    if (state.category === 'hp-icons' && state.group !== 'all') summary += ` · ${state.group}`;
    if (query) summary += ` for “${query}”`;
    resultsCount.textContent = `Showing ${fmt(shown.length)} of ${summary}`;

    const remaining = list.length - shown.length;
    loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      loadMoreBtn.innerHTML = `Show ${Math.min(PAGE, remaining)} more`;
      loadMoreInfo.textContent = `${fmt(shown.length)} of ${fmt(list.length)} on screen`;
    }

    syncControls();
    updateGlobalSearch();
    v36UpdateSpriteActions();
  }

  function updateGlobalSearch() {
    if (!searchGlobal) return;
    const tokens = queryTokens();
    const emptyH3 = $('#empty-state h3');
    if (!tokens.length) { searchGlobal.hidden = true; searchGlobal.innerHTML = ''; if (emptyH3) emptyH3.textContent = 'No assets match that search.'; return; }
    const hit = (hay) => tokens.every((t) => hay.includes(t));
    const st = styles.filter((s) => hit(styleHaystack(s)));
    const studio = studioDesigns.filter((s) => hit(studioHaystack(s)));
    const md = models.filter((m) => hit([m.name, m.id, m.categoryLabel, m.desc || '', ...(m.tags || [])].join(' ').toLowerCase()));
    const bl = V36_BLOCKS.filter((b) => hit([b.name, b.id, b.category, b.desc, ...(b.tags || [])].join(' ').toLowerCase()));
    const fn = V36_FONTS.filter((f) => hit([f.name, f.role, f.weight, f.group || ''].join(' ').toLowerCase()));
    const chips = [];
    const wfCount = (catalog.webFonts && catalog.webFonts.count) || 0;
    chips.push(`<a class="sg-chip is-webfont" href="fonts.html?q=${encodeURIComponent(state.query.trim())}"><i>Web fonts</i><span>Search ${fmt(wfCount)} fonts for “${esc(state.query.trim())}”</span><b>Open Font Library ↗</b></a>`);
    for (const s of studio.slice(0, 4)) chips.push(`<button class="sg-chip is-studio" type="button" data-open-studio="${esc(s.slug)}"><i>Stitch page</i><span>${esc(s.name)}</span><b>${esc(s.designFamily || 'Open preview')} ↗</b></button>`);
    for (const s of st.slice(0, 5)) chips.push(`<button class="sg-chip" type="button" data-open-style="${esc(s.slug)}"><i>Theme lab</i><span>${esc(s.name)}</span><b>${esc(s.designLabel || 'Preview')} ↗</b></button>`);
    for (const b of bl.slice(0, 4)) chips.push(`<button class="sg-chip is-block" type="button" data-open-block="${esc(b.id)}"><i>Block</i><span>${esc(b.name)}</span><b>Open in Blocks ↗</b></button>`);
    for (const f of fn.slice(0, 4)) chips.push(`<button class="sg-chip is-font" type="button" data-use-font="${esc(f.name)}"><i>Font</i><span>${esc(f.name)}</span><b>Use in Theme Studio ↗</b></button>`);
    for (const m of md.slice(0, 5)) chips.push(`<button class="sg-chip is-model" type="button" data-open-model="${esc(m.id)}"><i>3D model</i><span>${esc(m.name)}</span><b>Inspect ↗</b></button>`);
    if (!chips.length) { searchGlobal.hidden = true; searchGlobal.innerHTML = ''; if (emptyH3) emptyH3.textContent = 'No assets match that search.'; return; }
    const parts = [];
    if (st.length) parts.push(`${st.length} theme lab${st.length === 1 ? '' : 's'}`);
    if (studio.length) parts.push(`${studio.length} Stitch Studio page${studio.length === 1 ? '' : 's'}`);
    if (bl.length) parts.push(`${bl.length} block${bl.length === 1 ? '' : 's'}`);
    if (fn.length) parts.push(`${fn.length} font${fn.length === 1 ? '' : 's'}`);
    if (md.length) parts.push(`${md.length} 3D model${md.length === 1 ? '' : 's'}`);
    if (!parts.length) parts.push('web font library');
    searchGlobal.innerHTML = `<div class="sg-head"><span class="sg-kicker">Also matching</span><span class="sg-count">${esc(parts.join(' · '))} for “${esc(state.query.trim())}”</span></div><div class="sg-chips">${chips.join('')}</div>`;
    searchGlobal.hidden = false;
    if (emptyH3) emptyH3.textContent = visibleAssets().length === 0 ? `No SVG assets for “${state.query.trim()}” — but ${parts.join(' · ')} match above.` : 'No assets match that search.';
  }

  function buildCounts() {
    const c = Object.assign({}, counts);
    categories.forEach((cat) => { c[cat.id] = cat.count; });
    c.models = models.length;
    c.styles = (styles.length || counts.styles || 0) + studioDesigns.length;
    c.all = assets.length;
    c.heysvgs = counts.heysvgs;
    c.hackpack = counts.hackpack;
    $$('[data-count]').forEach((el) => {
      const key = el.dataset.count;
      if (c[key] != null) el.textContent = typeof c[key] === 'number' ? fmt(c[key]) : String(c[key]);
    });
    const countText = { all: c.all, heysvgs: c.heysvgs, hackpack: c.hackpack };
    $$('.source-pill').forEach((pill) => {
      const badge = $('.pill-count', pill);
      if (badge && countText[pill.dataset.source] != null) badge.textContent = fmt(countText[pill.dataset.source]);
    });
    $$('[data-text-count]').forEach((el) => {
      const key = el.dataset.textCount;
      if (c[key] != null && typeof c[key] === 'number') el.textContent = fmt(c[key]);
    });
  }

  function resetFilters() {
    state.source = 'all';
    state.category = 'all';
    state.group = 'all';
    state.query = '';
    state.limit = PAGE;
    searchInput.value = '';
    renderSourcePills();
    renderCategoryPills();
    render();
  }

  // ── Hero previews ─────────────────────────────────────────────────────────
  const heroViewers = [];
  function mountHero() {
    $$('[data-hero]').forEach((slot) => {
      const asset = byId.get(slot.dataset.hero);
      if (asset) slot.innerHTML = instantiateSvg(asset.svg);
    });
    $$('canvas[data-hero-model]').forEach((canvas) => {
      const model = modelById.get(canvas.dataset.heroModel);
      if (!model) return;
      if (!window.HeyViewer3D) { canvas.outerHTML = `<div class="model-fallback">${esc(model.file)}</div>`; return; }
      const ctrl = window.HeyViewer3D.create(canvas, model.url || model.file, { autoRotate: !reduceMotion, speed: 0.00045, yaw: -0.7, pitch: 0.3 });
      heroViewers.push(ctrl);
      if (ctrl.ready) ctrl.ready.then((ok) => { if (!ok && canvas.isConnected) canvas.outerHTML = `<div class="model-fallback">${esc(model.file)}</div>`; });
    });
  }

  // ── 3D models section ─────────────────────────────────────────────────────
  let modelViewers = [];

  function disposeModelViewers() {
    modelViewers.forEach((ctrl) => { try { ctrl.dispose(); } catch (error) { /* ignore */ } });
    modelViewers = [];
  }

  function modelCardTemplate(model, index) {
    const meta = `${fmt(model.triangles)} tris · ${formatBytes(model.bytes)} · ${model.categoryLabel}`;
    return `
      <article class="model-card" data-model="${model.id}" style="--i:${Math.min(index, 8)}">
        <div class="card-top">
          <span class="card-cat">${esc(model.categoryLabel)}</span>
          <button class="card-copy-btn" type="button" data-download-model="${model.id}" aria-label="Download ${esc(model.name)} .glb" title="Download .glb">${UI.download}</button>
        </div>
        <button class="model-preview" type="button" data-open-model="${model.id}" aria-label="Inspect ${esc(model.name)} — 3D model">
          <canvas data-model="${model.id}" aria-hidden="true"></canvas>
          <span class="model-badge">GLB</span>
        </button>
        <div class="card-meta">
          <div class="card-meta-text">
            <h3>${esc(model.name)}</h3>
            <p>${esc(meta)}</p>
          </div>
          <button class="card-open-btn" type="button" data-open-model="${model.id}" aria-label="Open ${esc(model.name)} details" title="Inspect in 3D">${UI.arrowUpRight}</button>
        </div>
      </article>`;
  }

  function renderModelCats() {
    if (!modelCats) return;
    const cats = [{ id: 'all', name: 'All models', count: models.length }, ...modelCategories];
    modelCats.innerHTML = cats.map((c) => `<button class="style-cat-pill${state.modelCat === c.id ? ' is-active' : ''}" type="button" data-model-cat="${esc(c.id)}" aria-pressed="${state.modelCat === c.id}">${esc(c.name)} <span>${c.count}</span></button>`).join('');
  }

  function renderModels() {
    if (!modelGrid) return;
    disposeModelViewers();
    const list = state.modelCat === 'all' ? models : models.filter((m) => m.category === state.modelCat);
    modelGrid.innerHTML = list.map(modelCardTemplate).join('');
    renderModelCats();
    if (modelCount) {
      const catName = state.modelCat === 'all' ? '' : ` · ${(modelCategories.find((c) => c.id === state.modelCat) || {}).name || state.modelCat}`;
      modelCount.textContent = `${list.length} model${list.length === 1 ? '' : 's'}${catName} · glTF 2.0 binary · baked colour textures · generated in ComfyUI`;
    }
    $$('canvas[data-model]', modelGrid).forEach((canvas) => {
      const model = modelById.get(canvas.dataset.model);
      if (!model) return;
      if (!window.HeyViewer3D) { canvas.outerHTML = '<div class="model-fallback">3D preview unavailable — download the .glb</div>'; return; }
      const ctrl = window.HeyViewer3D.create(canvas, model.url || model.file, { autoRotate: !reduceMotion, speed: 0.0005 });
      if (!ctrl.ok) { canvas.outerHTML = '<div class="model-fallback">WebGL unavailable — download the .glb</div>'; return; }
      modelViewers.push(ctrl);
      if (ctrl.ready) ctrl.ready.then((ok) => { if (!ok && canvas.isConnected) canvas.outerHTML = '<div class="model-fallback">Could not load the .glb — try the download button</div>'; });
    });
  }

  function downloadModel(model) {
    const url = model.url || model.file;
    fetch(url).then((res) => { if (!res.ok) throw new Error('download failed'); return res.blob(); }).then((blob) => {
      triggerDownload(blob, `${model.id}.glb`, `${model.name}.glb download started`);
    }).catch(() => {
      const link = document.createElement('a');
      link.href = url; link.download = `${model.id}.glb`;
      document.body.appendChild(link); link.click(); link.remove();
    });
  }

  // ── UI styles section (rendered from catalog.styles) ──────────────────────
  const FONT_CSS = {
    'Bricolage Grotesque': "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif",
    'DM Sans': "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
    'JetBrains Mono': "'JetBrains Mono', ui-monospace, monospace",
    'Manrope': "'Manrope', 'DM Sans', system-ui, sans-serif",
    'Space Grotesk': "'Space Grotesk', 'DM Sans', system-ui, sans-serif",
    'Libre Franklin': "'Libre Franklin', 'DM Sans', system-ui, sans-serif",
    'Playfair Display': "'Playfair Display', Georgia, serif",
    'Cormorant Garamond': "'Cormorant Garamond', Georgia, serif",
    'Fraunces': "'Fraunces', Georgia, serif",
    'DM Serif Display': "'DM Serif Display', Georgia, serif",
    'Libre Baskerville': "'Libre Baskerville', Georgia, serif",
    'Anton': "'Anton', Impact, 'Arial Narrow', sans-serif",
    'Archivo Black': "'Archivo Black', Impact, 'Arial Black', sans-serif",
    'Bebas Neue': "'Bebas Neue', Impact, 'Arial Narrow', sans-serif",
    'Orbitron': "'Orbitron', 'Space Grotesk', system-ui, sans-serif",
    'Baloo 2': "'Baloo 2', 'Fredoka', system-ui, sans-serif",
    'Fredoka': "'Fredoka', 'Baloo 2', system-ui, sans-serif",
    'Press Start 2P': "'Press Start 2P', 'Space Mono', ui-monospace, monospace",
    'Space Mono': "'Space Mono', ui-monospace, monospace",
  };

  function styleColorVars(s) {
    const c = s.colors || {};
    const bg = c.bg || s.pageBg || '#F7F4EE';
    const surface = c.surface || s.cardBg || '#FFFFFF';
    const ink = c.ink || '#17141F';
    const accent = c.accent || '#6C4DFF';
    const accent2 = c.accent2 || '#FF7A45';
    const muted = c.muted || '#64748B';
    const r = Math.max(4, Math.min(20, parseInt(s.radius, 10) || 12));
    const accHex = String(accent).replace('#', '');
    const rgb = [0, 2, 4].map((i) => parseInt(accHex.slice(i, i + 2), 16) || 0);
    const lum = rgb.map((v) => { const ch = v / 255; return ch <= 0.03928 ? ch / 12.92 : Math.pow((ch + 0.055) / 1.055, 2.4); });
    const accentLum = 0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2];
    const ctaText = accentLum > 0.5 ? '#0B0B0F' : '#FFFFFF';
    return { bg, surface, ink, accent, accent2, accent3: c.accent3 || accent2, muted, r, ctaText };
  }

  function styleShotInner(s, num, product, headline, cta, slug) {
    const fam = s.design || 'classic';
    const art = '<span class="ss-art"><i class="ss-orb"></i><i class="ss-panel"></i><i class="ss-dot"></i></span>';
    const tiles = '<span class="ss-tiles"><i></i><i></i><i></i></span>';
    const nav = `<span class="ss-nav"><b>${esc(product)}</b><span class="ss-links"><i></i><i></i><i></i></span><em>${esc(cta)}</em></span>`;
    const copy = `<strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)}</em>`;
    switch (fam) {
      case 'editorial':
        return `<span class="ss-ed"><span class="ss-ed-meta"><i></i><span>VOL. ${esc(num)}</span><i></i></span><span class="ss-ed-mast">${esc(product)}</span><span class="ss-ed-rule"></span><span class="ss-ed-cols"><span class="ss-ed-main"><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)} →</em></span><span class="ss-ed-side">${art}</span></span></span>`;
      case 'luxury':
        return `<span class="ss-lux"><span class="ss-lux-top"><span>EST. ${esc(product)}</span><b>${esc(product)}</b><span>No. ${esc(num)}</span></span><span class="ss-lux-rule"></span><strong>${esc(headline)}</strong><span class="ss-lux-frame">${art}</span><em class="ss-btn">${esc(cta)}</em></span>`;
      case 'dark':
        return `<span class="ss-term"><span class="ss-term-bar"><i></i><i></i><i></i><span>~/styles/${esc(slug)}</span></span><span class="ss-term-body"><em class="ss-term-cmd">$ render --style ${esc(slug)}</em><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i><span class="ss-term-art">${art}</span></span></span>`;
      case 'playful':
        return `<span class="ss-play">${nav}<span class="ss-play-body"><span class="ss-play-copy">${copy}</span><span class="ss-play-blob">${art}<em class="ss-play-stick">${esc(product)}!</em></span></span></span>`;
      case 'minimal':
        return `<span class="ss-min"><span class="ss-min-top"><b>${esc(product)}</b><span>${esc(num)} / 150</span></span><strong>${esc(headline)}</strong><span class="ss-min-row"><span class="ss-min-copy"><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)} →</em></span><span class="ss-min-art">${art}</span></span></span>`;
      case 'retro':
        return `<span class="ss-retro"><span class="ss-retro-bar"><span>P1</span><b>${esc(product)}</b><em>${esc(cta)}</em></span><span class="ss-retro-screen"><span class="ss-retro-copy"><strong>${esc(headline)}</strong><em class="ss-btn">${esc(cta)}</em></span>${art}<span class="ss-retro-coin">INSERT COIN</span></span><span class="ss-retro-panel"><i></i><i></i><i></i></span></span>`;
      case 'bold':
        return `<span class="ss-bold"><span class="ss-bold-top"><b>${esc(product)}</b><span>STYLE ${esc(num)}</span></span><span class="ss-bold-main"><strong>${esc(headline)}</strong><span class="ss-bold-side">${art}<em class="ss-btn">${esc(cta)}</em></span></span><span class="ss-bold-strip">${esc(product)} ✦ ${esc(cta)} ✦ ${esc(product)} ✦ ${esc(cta)}</span></span>`;
      case 'futurist':
        return `<span class="ss-fut"><span class="ss-fut-dock"><b>${esc(product)}</b><span class="ss-links"><i></i><i></i><i></i></span><em>${esc(cta)}</em></span><span class="ss-fut-stage"><span class="ss-fut-copy"><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i></span><span class="ss-fut-orb">${art}</span><span class="ss-fut-pane">${esc(cta)}</span></span></span>`;
      case 'os-app':
        return `<span class="ss-app"><span class="ss-app-phone"><span class="ss-app-status"><b>${esc(product)}</b><span>9:41</span></span><span class="ss-app-hero"><strong>${esc(headline)}</strong><em class="ss-btn">${esc(cta)}</em></span><span class="ss-app-tiles"><i></i><i></i><i></i><i></i></span><span class="ss-app-dock"><i></i><i></i><i></i></span></span><span class="ss-app-side"><span class="ss-app-art">${art}</span><span class="ss-app-pill">${esc(s.radius || '')}</span></span></span>`;
      case 'os-window':
        return `<span class="ss-win"><span class="ss-win-bar"><i></i><i></i><i></i><span>${esc(product)} — ${esc(s.name)}</span></span><span class="ss-win-body"><span class="ss-win-side"><i></i><i></i><i></i><i></i></span><span class="ss-win-main"><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)}</em></span><span class="ss-win-art">${art}</span></span></span>`;
      case 'saas':
        return `<span class="ss-saas">${nav}<strong>${esc(headline)}</strong><span class="ss-saas-grid"><span class="ss-saas-art">${art}</span><span class="ss-saas-stat"><b>8</b><i>live</i></span><span class="ss-saas-stat"><b>${esc(String(s.radius || '').replace('px', ''))}</b><i>px</i></span><span class="ss-saas-chart"><i></i><i></i><i></i><i></i><i></i></span></span></span>`;
      case 'nature':
        return `<span class="ss-nature"><span class="ss-nature-copy"><b>${esc(product)}</b><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)}</em></span><span class="ss-nature-arch">${art}<i class="ss-nature-leaf"></i></span></span>`;
      case 'craft':
        return `<span class="ss-craft"><span class="ss-craft-photo"><i class="ss-craft-tape"></i>${art}</span><span class="ss-craft-note"><b>${esc(product)}</b><strong>${esc(headline)}</strong><i class="ss-line"></i><i class="ss-line is-short"></i><em class="ss-btn">${esc(cta)}</em></span><span class="ss-craft-stamp">${esc(num)}</span></span>`;
      default:
        return `<span class="ss-page">${nav}<span class="ss-hero"><span class="ss-copy">${copy}</span>${art}</span>${tiles}</span>`;
    }
  }

  function styleCardTemplate(s, index) {
    const v = styleColorVars(s);
    const num = String(s.number || index + 1).padStart(2, '0');
    const slug = s.slug;
    const name = s.name || slug;
    const headline = s.headline || s.tagline || name;
    const cta = s.cta || 'Get started';
    const product = s.product || name.split(' ')[0];
    const cat = s.categoryLabel || s.category || 'Style';
    const fam = s.design || 'classic';
    const fDisp = s.fonts && s.fonts.display ? s.fonts.display : 'Bricolage Grotesque';
    const fBody = s.fonts && s.fonts.body ? s.fonts.body : 'DM Sans';
    const fMono = s.fonts && s.fonts.mono ? s.fonts.mono : 'JetBrains Mono';
    const fVar = (name, fb) => (FONT_CSS[name] || fb).replace(/"/g, "'");
    const vars = `--sb:${v.bg};--ss:${v.surface};--si:${v.ink};--sa:${v.accent};--sa2:${v.accent2};--sa3:${v.accent3};--sm:${v.muted};--sr:${v.r}px;--sct:${v.ctaText};--sfd:${fVar(fDisp, FONT_CSS['Bricolage Grotesque'])};--sfb:${fVar(fBody, FONT_CSS['DM Sans'])};--sfm:${fVar(fMono, FONT_CSS['JetBrains Mono'])}`;
    return `
      <article class="style-card" data-style-slug="${esc(slug)}" data-style-cat="${esc(s.category || '')}" data-style-design="${esc(fam)}">
        <button class="style-shot" type="button" data-open-style="${esc(slug)}" data-design="${esc(fam)}" data-variant="${Number(s.designVariant) || 0}" data-btn="${esc(s.btn || 'solid')}" data-type="${esc(s.typeSlug || '')}" aria-label="Preview ${esc(name)} live in a popup" style="${vars}">
          <span class="ss-bar"><i></i><i></i><i></i><span class="ss-url">${esc(slug)}.style</span></span>
          ${styleShotInner(s, num, product, headline, cta, slug)}
        </button>
        <div class="style-card-info">
          <div class="style-meta"><span class="style-num">${num}</span><span class="style-cat-chip">${esc(cat)}</span></div>
          <strong>${esc(name)}</strong>
          <span class="style-tagline">${esc(s.tagline || s.description || '')}</span>
          <span class="style-design-note" title="Layout · Type · Buttons · Surface">${esc(s.designLabel || 'Classic Split')} · ${esc(fDisp)} · ${esc(s.btn || 'solid')}</span>
          <div class="style-links">
            <button class="style-link-btn" type="button" data-open-style="${esc(slug)}">Live preview</button>
            <a class="style-link-btn is-ghost" href="${esc(s.url || `styles/${slug}.html`)}" target="_blank" rel="noopener">Open page ↗</a>
          </div>
        </div>
      </article>`;
  }

  function renderStyleCats() {
    if (!styleCats) return;
    const sc = (id) => studioDesigns.filter((d) => d.categoryId === id).length;
    const cats = [{ id: 'all', name: 'All styles', count: styles.length + studioDesigns.length }, ...styleCategories.map((c) => ({ ...c, count: c.count + sc(c.id) }))];
    styleCats.innerHTML = cats.map((c) => `<button class="style-cat-pill${state.styleCat === c.id ? ' is-active' : ''}" type="button" data-style-cat="${esc(c.id)}" aria-pressed="${state.styleCat === c.id}">${esc(c.name)} <span>${c.count}</span></button>`).join('');
  }

  function queryTokens() {
    return state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  }

  function styleHaystack(s) {
    const f = s.fonts || {};
    return [s.name, s.slug, s.product, s.tagline, s.description, s.categoryLabel, s.designLabel, s.btn, s.pattern, f.display, f.body, f.mono].join(' ').toLowerCase();
  }

  function renderStyles() {
    if (!styleGrid || !styles.length) return;
    const tokens = queryTokens();
    const filtered = styles.filter((s) => {
      if (state.styleCat !== 'all' && s.category !== state.styleCat) return false;
      if (!tokens.length) return true;
      const hay = styleHaystack(s);
      return tokens.every((t) => hay.includes(t));
    });
    const shown = filtered.slice(0, state.styleLimit);
    styleGrid.innerHTML = shown.map(styleCardTemplate).join('');
    const studioCountInView = typeof renderStudio === 'function' ? renderStudio(tokens) : 0;
    if (styleCount) {
      const catName = state.styleCat === 'all' ? '' : ` in ${(styleCategories.find((c) => c.id === state.styleCat) || {}).name || state.styleCat}`;
      const total = filtered.length + studioCountInView;
      const tail = studioCountInView ? ` (${fmt(filtered.length)} theme lab${filtered.length === 1 ? '' : 's'} + ${studioCountInView} Stitch Studio)` : '';
      styleCount.textContent = `${fmt(total)} style${total === 1 ? '' : 's'}${catName}${tail}${shown.length < filtered.length ? ` · showing ${shown.length}` : ''}`;
    }
    if (styleMore) {
      const remaining = filtered.length - shown.length;
      styleMore.hidden = remaining <= 0;
      styleMore.textContent = `Show ${Math.min(STYLE_PAGE, remaining)} more styles`;
    }
    const foot = $('#styles-foot-count');
    if (foot) foot.textContent = String(styles.length);
    const labs = $('#style-labs-count');
    if (labs) labs.textContent = String(filtered.length);
    renderStyleCats();
  }

  function openStylePreview(slug) {
    const s = styleBySlug.get(slug);
    if (!s || !styleDialog) return;
    const v = styleColorVars(s);
    const href = s.url || `styles/${slug}.html`;
    sdCat.textContent = s.categoryLabel || s.category || 'UI style';
    sdTitle.textContent = s.name;
    sdTagline.textContent = s.tagline || '';
    if (sdNote) sdNote.textContent = `${s.designLabel || 'Classic Split'} layout · ${(s.fonts && s.fonts.display) || 'Bricolage Grotesque'} display type · ${s.btn || 'solid'} buttons · ${s.pattern || 'none'} surface. Scroll the real page above, then open the full demo or copy the tokens.`;
    sdUrl.textContent = href;
    sdOpen.href = href; sdOpenTop.href = href; sdBrief.href = s.brief || `docs/styles/${slug}.md`;
    const swatches = [['Background', v.bg], ['Surface', v.surface], ['Ink', v.ink], ['Accent', v.accent], ['Accent 2', v.accent2], ['Accent 3', v.accent3]];
    sdSwatches.innerHTML = swatches.map(([label, color]) => `<span class="sd-swatch"><i style="background:${esc(color)}"></i><span>${esc(label)}<b>${esc(color)}</b></span></span>`).join('');
    sdTokens.textContent = `/* ${s.name} — ${s.slug}\n   Live demo: ${href} · Brief: ${s.brief || `docs/styles/${slug}.md`} */\n[data-style="${slug}"] {\n${Object.entries(s.tokens || {}).map(([k, val]) => `  ${k}: ${val};`).join('\n')}\n}`;
    styleDialog.dataset.slug = slug;
    sdFrame.src = href;
    if (!styleDialog.open) styleDialog.showModal();
    document.documentElement.classList.add('modal-open');
  }

  function closeStylePreview() {
    if (styleDialog && styleDialog.open) styleDialog.close();
  }

  // ── Stitch Studio (full-page designs crafted in Google Stitch) ───────────
  function studioCardTemplate(s, index) {
    const num = String(index + 1).padStart(2, '0');
    const slug = s.slug;
    const href = s.url || `studio/${slug}/index.html`;
    const thumb = s.thumb || `studio/${slug}/thumb.jpg`;
    const palette = Array.isArray(s.palette) ? s.palette : [];
    return `
      <article class="studio-card" data-studio-slug="${esc(slug)}">
        <a class="studio-shot" href="${esc(href)}" target="_blank" rel="noopener" aria-label="Open ${esc(s.name)} live page in a new tab">
          <img src="${esc(thumb)}" alt="${esc(s.name)} — ${esc(s.designFamily || 'UI')} design preview" loading="lazy" width="1280" height="800">
          <span class="studio-shot-chip">${esc(s.designFamily || 'Stitch design')}</span>
          <span class="studio-shot-open">Open live page ↗</span>
        </a>
        <div class="studio-card-info">
          <div class="studio-meta">
            <span class="studio-num">${num}</span>
            <span class="studio-cat">${esc(s.categoryLabel || s.category || 'UI design')}</span>
            <span class="studio-source">Stitch</span>
          </div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.tagline || '')}</p>
          <div class="studio-card-foot">
            <span class="studio-swatches" aria-hidden="true">${palette.map((c) => `<i style="background:${esc(c)}"></i>`).join('')}</span>
            <div class="studio-actions">
              <button class="style-link-btn" type="button" data-open-studio="${esc(slug)}">Live preview</button>
              <a class="style-link-btn is-ghost" href="${esc(href)}" target="_blank" rel="noopener">Open page ↗</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function studioHaystack(s) {
    return [s.name, s.slug, s.product, s.tagline, s.category, s.categoryLabel, s.designFamily, s.fonts].join(' ').toLowerCase();
  }

  function renderStudio(tokens = queryTokens()) {
    if (!studioGrid || !studioDesigns.length) return 0;
    const list = studioDesigns.filter((s) => {
      if (state.styleCat !== 'all' && s.categoryId !== state.styleCat) return false;
      if (!tokens.length) return true;
      const hay = studioHaystack(s);
      return tokens.every((t) => hay.includes(t));
    });
    const feature = $('#studio');
    if (feature) { if (list.length) feature.removeAttribute('hidden'); else feature.setAttribute('hidden', ''); }
    studioGrid.innerHTML = list.map((s) => studioCardTemplate(s, studioDesigns.indexOf(s))).join('');
    const count = $('#studio-count');
    if (count) count.textContent = String(list.length);
    return list.length;
  }

  function openStudioPreview(slug) {
    const s = studioBySlug.get(slug);
    if (!s || !studioDialog) return;
    const href = s.url || `studio/${slug}/index.html`;
    stdCat.textContent = s.category || 'Stitch Studio';
    stdTitle.textContent = s.name;
    stdTagline.textContent = s.tagline || '';
    stdUrl.textContent = href;
    stdOpen.href = href;
    stdOpenTop.href = href;
    stdFamily.textContent = `${s.designFamily || 'Stitch design'} — full-page layout, responsive, self-contained`;
    stdFonts.textContent = s.fonts || '—';
    const palette = Array.isArray(s.palette) ? s.palette : [];
    stdSwatches.innerHTML = palette.map((color) => `<span class="sd-swatch"><i style="background:${esc(color)}"></i><span>Colour<b>${esc(color)}</b></span></span>`).join('');
    studioDialog.dataset.slug = slug;
    stdFrame.src = href;
    if (!studioDialog.open) studioDialog.showModal();
    document.documentElement.classList.add('modal-open');
  }

  function closeStudioPreview() {
    if (studioDialog && studioDialog.open) studioDialog.close();
  }

  function modelSnippet(model) {
    return [
      `// ${model.name} — ${model.id}  (GLB · glTF 2.0 · ${fmt(model.triangles)} tris · ${formatBytes(model.bytes)})`,
      `// File: /${model.file}  ·  Y-up  ·  bounds ${model.bounds.join(' × ')}`,
      '',
      "import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';",
      'const loader = new GLTFLoader();',
      `loader.load('/${model.file}', (gltf) => {`,
      '  scene.add(gltf.scene);',
      '  gltf.scene.rotation.y = 0.6; // slow spin looks great',
      '});',
      '',
      '<!-- or with <model-viewer> -->',
      `<model-viewer src="/${model.file}" camera-controls auto-rotate></model-viewer>`,
      '',
      `// MCP : get_3d_model({ id: "${model.id}", includeData: true })`,
      `// CLI : node tools/cli.mjs model ${model.id} --out ${model.id}.glb`,
    ].join('\n');
  }

  function modelPrompt(model) {
    return MODEL_AGENT_PROMPT
      .replace(/\[id\]/g, model.id)
      .replace(/\[name\]/g, model.name)
      .replace(/\[bounds\]/g, model.bounds.join(' × '))
      .replace(/\[tris\]/g, fmt(model.triangles))
      .replace(/\[materials\]/g, model.materials.map((m) => `${m.name} ${m.color}`).join(', '))
      .replace(/\[file\]/g, model.file);
  }

  // ── Colour theme + token machinery ───────────────────────────────────────
  function hex6(hex) {
    let h = String(hex || '').replace('#', '').trim();
    if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}/.test(h)) return '#000000';
    return `#${h.slice(0, 6)}`.toLowerCase();
  }

  function fallbackHex(svg, varName) {
    if (varName === 'color') return '#1a1724';
    const match = svg.match(new RegExp(`var\\(\\s*${varName.replace(/[-]/g, '\\-')}\\s*,\\s*(#[0-9a-fA-F]{3,8})`));
    return match ? hex6(match[1]) : '#000000';
  }

  function tokenDefs(asset) {
    const defs = [];
    if (asset.system === 'svg') {
      SVG_ORDER.forEach((key) => {
        if (asset.tokens.includes(key)) defs.push({ key, cssVar: `--svg-${key}`, label: key, def: fallbackHex(asset.svg, `--svg-${key}`) });
      });
    } else if (asset.system === 'hp') {
      HP_ORDER.forEach((key) => {
        if (asset.hpTokens.includes(key)) defs.push({ key, cssVar: `--hp-${key}`, label: key, def: fallbackHex(asset.svg, `--hp-${key}`) });
      });
      if (asset.usesColor) defs.push({ key: 'color', cssVar: 'color', label: 'color', def: '#1a1724' });
    } else if (asset.system === 'color') {
      defs.push({ key: 'color', cssVar: 'color', label: 'color', def: '#1a1724' });
    }
    return defs;
  }

  function themeValueFor(asset, def, themeKey) {
    if (themeKey === 'violet') return null;
    const theme = THEMES[themeKey];
    if (def.cssVar === 'color') return theme.vars.accent;
    if (asset.system === 'svg') {
      // ink-only assets (icons) retint to the theme's accent so the change is visible
      if (asset.tokens.length === 1 && asset.tokens[0] === 'ink') return theme.vars.accent;
      return theme.svg[def.key] || null;
    }
    const varKey = def.key === 'accent-2' ? 'accent2' : def.key === 'accent-3' ? 'accent3' : def.key;
    return theme.vars[varKey] || null;
  }

  function buildThemeButtons() {
    themeList.innerHTML = THEME_ORDER.map((key) => {
      const theme = THEMES[key];
      return `<button class="theme-btn" type="button" data-theme="${key}" aria-pressed="false" title="${theme.label} palette"><span class="theme-swatch" aria-hidden="true"><i style="background:${theme.vars.accent}"></i><i style="background:${theme.vars.accent2}"></i><i style="background:${theme.vars.accent3}"></i></span>${theme.label}</button>`;
    }).join('');
  }

  // ── Modal state ───────────────────────────────────────────────────────────
  let current = null;        // asset or model
  let currentKind = 'asset'; // 'asset' | 'model'
  let currentTheme = 'violet';
  let currentStage = 'cream';
  let colorPicks = {};       // cssVar -> hex chosen by the user
  let currentSpeed = 1;
  let modalViewer = null;

  function disposeModalViewer() {
    if (modalViewer) { try { modalViewer.dispose(); } catch (error) { /* ignore */ } modalViewer = null; }
  }

  function stylePairs(asset) {
    const parts = [];
    tokenDefs(asset).forEach((def) => {
      const picked = colorPicks[def.cssVar];
      const themed = picked === undefined ? themeValueFor(asset, def, currentTheme) : null;
      const value = picked !== undefined ? picked : themed;
      if (value) parts.push(`${def.cssVar}:${value}`);
    });
    if (asset.motion === 'css' && currentSpeed !== 1) parts.push(`--svg-speed:${currentSpeed}`);
    return parts;
  }

  function styledSvg(asset) {
    const pairs = stylePairs(asset);
    if (!pairs.length) return asset.svg;
    return asset.svg.replace(/^<svg\b/, `<svg style="${pairs.join(';')}"`);
  }

  function buildTokenInputs() {
    if (currentKind !== 'asset' || !current) return;
    const defs = tokenDefs(current);
    tokenRow.hidden = defs.length === 0;
    tokenInputs.innerHTML = defs.map((def) => {
      const picked = colorPicks[def.cssVar];
      const value = picked !== undefined ? picked : (themeValueFor(current, def, currentTheme) || def.def);
      return `<label class="token-pick" title="${def.cssVar}"><input type="color" value="${value}" data-token="${def.cssVar}" aria-label="${esc(def.label)} colour"><span>${esc(def.label)}</span><em>${value.toUpperCase()}</em></label>`;
    }).join('');
  }

  function updateModalChrome() {
    $$('.stage-btn', stageList).forEach((button) => {
      const active = button.dataset.stage === currentStage;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    modalStage.dataset.stage = currentStage;

    if (currentKind === 'model') {
      codeStatus.textContent = 'GLB · glTF 2.0';
      codeStatus.classList.remove('is-themed');
      return;
    }
    const asset = current;
    if (!asset) return;

    $$('.theme-btn', themeList).forEach((button) => {
      const active = button.dataset.theme === currentTheme && Object.keys(colorPicks).length === 0;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const defs = tokenDefs(asset);
    const pairs = stylePairs(asset);
    const pickedCount = Object.keys(colorPicks).length;
    const theme = THEMES[currentTheme];

    if (pairs.length === 0) {
      themeNote.textContent = defs.length
        ? (asset.motion === 'smil'
          ? 'Showing the original palette. Pick a theme to retint the preview, copied SVG, and download. (SMIL loop: plays in <img> too.)'
          : 'Showing the original palette. Pick a theme to retint the preview, copied SVG, and download.')
        : 'This asset uses fixed colours — there are no colour tokens on it.';
      codeStatus.textContent = 'Original';
      codeStatus.classList.remove('is-themed');
    } else if (pickedCount > 0) {
      themeNote.textContent = 'Custom colours applied from your token picks. The preview, copied SVG, and download all use them — pick a theme to reset.';
      codeStatus.textContent = 'Customised';
      codeStatus.classList.add('is-themed');
    } else {
      themeNote.textContent = `${theme.label} theme applied. The preview, copied SVG, and download all use this palette. Choose Violet to reset.`;
      codeStatus.textContent = `${theme.label} theme`;
      codeStatus.classList.add('is-themed');
    }
  }

  function paintPreview() {
    if (!current || currentKind !== 'asset') return;
    const asset = current;
    modalArt.className = `modal-art is-${asset.preview}`;
    modalArt.innerHTML = instantiateSvg(styledSvg(asset));
    modalCode.textContent = styledSvg(asset);
    updateModalChrome();
  }

  function setActionLabels(copyText, downloadText) {
    const copyLabel = $('#modal-copy-label');
    const downloadLabel = $('#modal-download-label');
    if (copyLabel) copyLabel.textContent = copyText;
    if (downloadLabel) downloadLabel.textContent = downloadText;
  }

  function fillModal(asset) {
    const hp = asset.collection === 'hackpack';
    modalTitle.textContent = asset.name;
    modalDesc.textContent = asset.description;
    modalCat.textContent = `${asset.categoryLabel} · ${hp ? 'Hackpack' : 'HeySVGs'}`;
    modalDims.textContent = `${asset.width} × ${asset.height} px · ${formatBytes(asset.bytes)}`;
    modalDot.dataset.cat = asset.category;
    modalDot.style.background = '';

    modalTags.innerHTML = asset.tags.slice(0, 6).map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')
      + (asset.tags.length > 6 ? `<span class="tag">+${asset.tags.length - 6}</span>` : '');

    const defs = tokenDefs(asset);
    if (asset.layers.length) {
      const shownLayers = asset.layers.slice(0, 11);
      layersLabel.textContent = 'Editable layers';
      modalLayerCount.textContent = `${asset.layers.length} named`;
      modalLayers.innerHTML = shownLayers.map((layer) => `<span class="layer-chip">${esc(layer)}</span>`).join('')
        + (asset.layers.length > shownLayers.length ? `<span class="layer-chip is-more" title="${esc(asset.layers.slice(11).join(', '))}">+${asset.layers.length - shownLayers.length} more</span>` : '');
    } else if (defs.length) {
      layersLabel.textContent = 'Colour tokens';
      modalLayerCount.textContent = `${defs.length} ${defs.length === 1 ? 'token' : 'tokens'}`;
      modalLayers.innerHTML = defs.map((def) => `<span class="layer-chip is-token">${esc(def.cssVar)}</span>`).join('')
        + `<span class="layer-chip is-more">${asset.motion === 'css' ? '--svg-speed' : 'no animation tokens'}</span>`;
    } else {
      layersLabel.textContent = 'Colour tokens';
      modalLayerCount.textContent = 'fixed palette';
      modalLayers.innerHTML = '<span class="layer-chip is-more">no colour tokens — fixed colours</span>';
    }

    themeRow.hidden = defs.length === 0;
    speedRow.hidden = asset.motion !== 'css';
    controlExtra.hidden = asset.motion !== 'smil';
    if (asset.motion === 'smil') controlExtra.textContent = 'SMIL loop — also plays inside <img>. Speed control applies to CSS-animated HeySVGs assets.';
    speedRange.value = '1';
    speedVal.textContent = '1.00×';

    setActionLabels('Copy SVG', 'Download .svg');
    modalRaw.textContent = 'Open file ↗';
    modalRaw.href = asset.file;
    modalRaw.setAttribute('download', '');
    codeFile.textContent = asset.file;
    modalToast.classList.remove('is-visible');
  }

  function fillModelModal(model) {
    modalTitle.textContent = model.name;
    modalDesc.textContent = model.desc;
    modalCat.textContent = `3D model · ${model.categoryLabel}`;
    modalDims.textContent = `${model.bounds.map((v) => Number(v).toFixed(1)).join(' × ')} units · ${formatBytes(model.bytes)}`;
    modalDot.dataset.cat = 'models';
    modalDot.style.background = '';
    modalTags.innerHTML = ['glTF 2.0', 'Y-up', ...model.tags.filter((tag) => !['3d', 'glb', 'gltf', model.category].includes(tag)).slice(0, 5)].map((tag) => `<span class="tag">${esc(tag)}</span>`).join('');

    layersLabel.textContent = 'Model details';
    modalLayerCount.textContent = `GLB · ${fmt(model.triangles)} tris`;
    modalLayers.innerHTML = [
      `<span class="layer-chip">${fmt(model.triangles)} triangles</span>`,
      `<span class="layer-chip">${fmt(model.vertices)} vertices</span>`,
      `<span class="layer-chip">${model.bounds.join(' × ')} units</span>`,
      ...(model.textured ? [`<span class="layer-chip">Baked colour texture${(model.materials || []).some((m) => m.textureSize) ? ` · ${(model.materials.find((m) => m.textureSize) || {}).textureSize}px` : ''}</span>`] : []),
      ...model.materials.map((m) => `<span class="layer-chip is-material"><i style="background:${esc(m.texture ? '#c7b8ff' : m.color)}"></i>${esc(m.name)}</span>`),
      ...(model.textured ? [`<span class="layer-chip">ComfyUI · Qwen-Image 2.1 → Pixal3D / TRELLIS.2</span>`] : model.source ? [`<span class="layer-chip">${esc(model.source)}</span>`] : []),
    ].join('');

    themeRow.hidden = true;
    tokenRow.hidden = true;
    speedRow.hidden = true;
    controlExtra.hidden = true;
    themeNote.textContent = 'Drag the model to rotate it. Textured glTF 2.0 binary generated in ComfyUI (Qwen-Image 2.1 turnaround sheet → Pixal3D multi-view + TRELLIS.2 shape & texture) — works in three.js, <model-viewer>, Babylon.js and Blender.';
    setActionLabels('Copy three.js snippet', 'Download .glb');
    modalRaw.textContent = 'Open .glb ↗';
    modalRaw.href = model.file;
    modalRaw.setAttribute('download', '');
    codeFile.textContent = `${model.file} · ${fmt(model.triangles)} tris · ${formatBytes(model.bytes)}`;
    modalCode.textContent = modelSnippet(model);
    modalToast.classList.remove('is-visible');
  }

  function paintModelPreview(model) {
    modalArt.className = 'modal-art is-model';
    modalArt.innerHTML = '<canvas class="modal-model-canvas" aria-label="3D preview — drag to rotate"></canvas>';
    const canvas = $('.modal-model-canvas', modalArt);
    if (!window.HeyViewer3D) { modalArt.innerHTML = '<div class="model-fallback">3D viewer unavailable — use the download button for the .glb file.</div>'; return; }
    modalViewer = window.HeyViewer3D.create(canvas, model.url || model.file, { autoRotate: !reduceMotion, drag: true, observe: false, speed: 0.0005, yaw: -0.65, pitch: 0.28 });
    if (!modalViewer.ok) { modalViewer = null; modalArt.innerHTML = '<div class="model-fallback">WebGL is not available in this browser — use the download button for the .glb file.</div>'; return; }
    if (modalViewer.ready) modalViewer.ready.then((ok) => { if (!ok && modalArt.isConnected) modalArt.innerHTML = '<div class="model-fallback">Could not load the .glb file.</div>'; });
  }

  function openAsset(id) {
    const asset = byId.get(id);
    if (!asset) return;
    const wasOpen = dialog.open;
    disposeModalViewer();
    currentKind = 'asset';
    current = asset;
    currentTheme = 'violet';
    colorPicks = {};
    currentSpeed = 1;
    currentStage = currentStage || 'cream';
    fillModal(asset);
    buildTokenInputs();
    paintPreview();
    if (!wasOpen) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
    }
  }

  function openModel(id) {
    const model = modelById.get(id);
    if (!model) return;
    const wasOpen = dialog.open;
    disposeModalViewer();
    currentKind = 'model';
    current = model;
    currentTheme = 'violet';
    colorPicks = {};
    currentSpeed = 1;
    fillModelModal(model);
    paintModelPreview(model);
    if (!wasOpen) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
    }
    updateModalChrome();
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
  }

  function downloadSvg(asset) {
    triggerDownload(new Blob([styledSvg(asset)], { type: 'image/svg+xml;charset=utf-8' }), `${asset.slug}.svg`, `${asset.name}.svg download started`);
  }

  // ── API + MCP section helpers ─────────────────────────────────────────────
  function liveOrigin() {
    return /^https?:$/.test(location.protocol) ? location.origin : '';
  }

  function masterInstallPrompt(mcpUrl) {
    const base = mcpUrl.replace(/\/mcp\/?$/, '');
    return [
      'You are installing the HeySVGs design-resource MCP server for me so you can use it in this session and in future sessions.',
      '',
      'CONTEXT',
      `- HeySVGs is hosted at ${base} with ${fmt(assets.length)} editable SVGs, ${fmt(styles.length)} token-driven UI theme labs (each with its own layout, bundled typeface pairing, button treatment and surface pattern) plus ${studioDesigns.length} full-page Stitch Studio designs (160 UI styles total), ${fmt(models.length)} ComfyUI-generated textured 3D models (GLB: ${models.map((m) => m.id).join(', ')}), ${V36_BLOCKS.length} copy-paste theme-aware hackathon page blocks (starter landing included), ${V36_FONTS.length} bundled OFL fonts, a Web Font Library of ${fmt((catalog.webFonts && catalog.webFonts.count) || 3643)} unique free font families from Google Fonts, Fontsource, Fontshare and Font Library (preview page: ${base}/fonts.html — real webfonts streamed from official catalogs), the Hackathon Kit playbook + templates (README, 60s pitch, demo video, submission, timeline, QA, AGENTS starter), a unified JSON catalog and a Model Context Protocol (MCP) server. Built-in tools: Blocks studio, Theme Studio + Tailwind export, palette/contrast checker, favicon + OG card + device mockup generators, ⌘K command palette, SVG export formats and icon sprite sheets.`,
      `- MCP endpoint (Streamable HTTP, JSON-RPC 2.0, no auth): ${mcpUrl}`,
      `- Catalog: ${base}/api · OpenAPI: ${base}/openapi.json · Agent overview: ${base}/llms.txt · Docs: ${base}/docs/MCP.md · Master prompt: ${base}/docs/INSTALL-MCP.md`,
      '- Tools (12): list_resources, search_assets (types: all, svgs, ui-themes, studio, blocks, 3d-models, fonts, guides), get_svg, customize_svg, get_ui_theme, get_studio_design, get_block, get_3d_model, search_fonts (3,643-family Web Font Library: query, source, category, license, variable, sort, limit, offset), get_font (metadata, source links, preview CSS URLs, embed snippet + agent prompt), list_palettes, get_guide. Resources (199): heysvgs://catalog, heysvgs://svg/{id}, heysvgs://theme/{slug}, heysvgs://studio/{slug}, heysvgs://font/{id} (template), heysvgs://model/{id}, heysvgs://guide/{id}. Prompts (3): use-svg, build-ui-theme, use-3d-model.',
      '',
      'DO THESE STEPS IN ORDER AND SHOW EVIDENCE FOR EACH',
      `1. Read ${base}/llms.txt and ${base}/docs/MCP.md (or GET /api and read its mcp + endpoints fields). Summarise what the server offers and how auth works (none).`,
      `2. Check connectivity: GET ${base}/api (expect JSON with counts {svgs, uiThemes, models3d} and items) and GET ${mcpUrl} (expect transport info). If either fails, report the exact HTTP status and stop.`,
      '3. Register the MCP server in my client (detect the client; merge, never overwrite other servers; back up edited files):',
      `   - Claude Code: claude mcp add --transport http heysvgs ${mcpUrl}  (or .mcp.json: { "mcpServers": { "heysvgs": { "type": "http", "url": "${mcpUrl}" } } })`,
      `   - Cursor: .cursor/mcp.json with the same mcpServers.heysvgs = { type: "http", url: "${mcpUrl}" }`,
      `   - VS Code: .vscode/mcp.json with { "servers": { "heysvgs": { "type": "http", "url": "${mcpUrl}" } } }`,
      `   - OpenCode: opencode.json with { "$schema": "https://opencode.ai/config.json", "mcp": { "heysvgs": { "type": "remote", "url": "${mcpUrl}", "enabled": true } } }`,
      `   - Codex CLI: add [mcp_servers.heysvgs] + url = "${mcpUrl}" to ~/.codex/config.toml or .codex/config.toml`,
      `   - Windsurf: ~/.codeium/windsurf/mcp_config.json mcpServers.heysvgs = { type: "http", url: "${mcpUrl}" }`,
      `   - Claude Desktop (stdio only): { "mcpServers": { "heysvgs": { "command": "node", "args": ["<ABSOLUTE_PATH_TO_REPO>/runtime/mcp-server.mjs"], "env": { "HEYSVGS_API": "${base}/api" } } } } — if the repo is missing, download ${base}/heysvgs-pack.zip and unzip it, or use npx -y mcp-remote ${mcpUrl}.`,
      '   - If the repo is local, run: node tools/install-mcp.mjs --client cursor --dir .  (also: claude-code, vscode, opencode, codex, windsurf, claude-desktop, all; add --local for stdio, --dry-run to preview, --write for user-global configs).',
      '4. Verify end to end (do not skip):',
      `   a) POST ${mcpUrl} with Content-Type: application/json and Accept: application/json, text/event-stream:`,
      '      initialize {"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"<client>","version":"1.0.0"}} → expect serverInfo.name "heysvgs";',
      '      notifications/initialized (no id); tools/list → expect exactly 12 tools;',
      '      tools/call search_assets {"query":"rocket","type":"all","limit":3} → expect results;',
      '      tools/call get_3d_model {"id":"model-rocket","includeData":false} → expect metadata + .glb path;',
      '      tools/call get_ui_theme {"slug":"bento"} → expect tokens + brief;',
      '      tools/call get_studio_design {"slug":"noir-gold"} → expect page /studio/noir-gold/index.html + palette;',
      '      tools/call search_assets {"query":"arcade","type":"studio","limit":3} → expect studio-design results;',
      '      tools/call get_block {"id":"hero","style":"neobrutalist"} → expect HTML + blocks CSS + token CSS + data-style attributes;',
      '      tools/call get_guide {"id":"hackathon-kit"} → expect the Hackathon Kit playbook markdown;',
      '      tools/call search_fonts {"query":"playfair","limit":3} → expect web-font results with previewCssUrl;',
      '      tools/call get_font {"id":"playfair-display","context":"hero","text":"Ship it beautifully"} → expect source links, previewCssUrls, embed snippet and agentPrompt; and GET /fonts/index.json should list 3,643 families.',
      '   b) If the repo is local: node runtime/mcp-server.mjs --selftest → expect "ok": true; node tools/install-mcp.mjs --check → expect ALL CHECKS PASSED.',
      '   c) Restart/reload the MCP client if needed and confirm the heysvgs tools appear in your own tool list.',
      '5. Report a short table: client, config file path, initialize result, tools/list count, search_assets count, get_3d_model result, selftest status. If anything failed, include the raw error and the fix tried — never claim success without evidence.',
      '6. Then use the server: list_resources, search_assets({query:"rocket",type:"all",limit:8}), get_svg → customize_svg for brand colours, get_ui_theme (150 theme labs incl. neobrutalist, glass, terminal, bento, ios-glass, noir-gold, broadsheet, liquid-glass, eight-bit), get_studio_design({slug:"noir-gold",includeHtml:true}) for the 10 Stitch Studio full-page designs, get_block({id:"pricing",style:"glass"}) for theme-aware page blocks, get_guide({id:"hackathon-readme"}) for hackathon templates, search_fonts({query:"display serif",variable:true,limit:10}) + get_font({id:"playfair-display",context:"hero",text:"Your headline"}) for web fonts and an agent-ready typography prompt (live tester: /fonts.html), get_3d_model({id:"model-folder",includeData:true}) or link /models3d/model-folder.glb.',
      'RULES: prefer existing HeySVGs assets over inventing graphics; keep SVG viewBox, title, desc, ids and data-layer names; --svg-* tokens for HeySVGs, --hp-* / currentColor for Hackpack, --k-* + styles/kit.css + styles/kit.js + styles/signatures.css for UI theme labs; mention asset ids used. Fallback if hosted MCP is down: node runtime/mcp-server.mjs (local files) or HEYSVGS_API=<base>/api.',
    ].join('\n');
  }

  function setupAgentsSection() {
    const origin = liveOrigin();
    const mcpUrl = origin ? `${origin}/mcp` : 'https://your-site.example/mcp';
    $$('[data-mcp-url]').forEach((el) => { el.textContent = mcpUrl; });
    const copyMcp = $('#copy-mcp-config');
    if (copyMcp) {
      copyMcp.addEventListener('click', () => {
        const config = JSON.stringify({ mcpServers: { heysvgs: { type: 'http', url: mcpUrl } } }, null, 2);
        copyAndFlash(copyMcp, config, 'MCP client config copied');
      });
    }
    const copyMaster = $('#copy-master-prompt');
    if (copyMaster) {
      copyMaster.addEventListener('click', () => {
        copyAndFlash(copyMaster, masterInstallPrompt(mcpUrl), 'Master MCP install prompt copied — paste it into your AI agent');
      });
    }
  }

  // ── Events ───────────────────────────────────────────────────────────────
  function bindEvents() {
    if (modelCats) {
      modelCats.addEventListener('click', (event) => {
        const button = event.target.closest('[data-model-cat]');
        if (!button) return;
        state.modelCat = button.dataset.modelCat;
        renderModels();
      });
    }
    if (styleCats) {
      styleCats.addEventListener('click', (event) => {
        const button = event.target.closest('[data-style-cat]');
        if (!button) return;
        state.styleCat = button.dataset.styleCat;
        state.styleLimit = STYLE_PAGE;
        renderStyles();
      });
    }
    if (styleMore) {
      styleMore.addEventListener('click', () => {
        state.styleLimit += STYLE_PAGE;
        renderStyles();
      });
    }
    if (styleGrid) {
      styleGrid.addEventListener('click', (event) => {
        const button = event.target.closest('[data-open-style]');
        if (button) openStylePreview(button.dataset.openStyle);
      });
    }
    if (styleDialog) {
      if (sdClose) sdClose.addEventListener('click', closeStylePreview);
      styleDialog.addEventListener('click', (event) => { if (event.target === styleDialog) closeStylePreview(); });
      styleDialog.addEventListener('close', () => {
        document.documentElement.classList.remove('modal-open');
        sdFrame.src = 'about:blank';
        styleDialog.dataset.slug = '';
      });
      if (sdCopyCss) {
        sdCopyCss.addEventListener('click', () => {
          const s = styleBySlug.get(styleDialog.dataset.slug || '');
          if (!s) return;
          const css = `/* ${s.name} — ${s.slug} (HeySVGs UI theme) */\n[data-style="${s.slug}"] {\n${Object.entries(s.tokens || {}).map(([k, val]) => `  ${k}: ${val};`).join('\n')}\n}\n`;
          copyAndFlash(sdCopyCss, css, `${s.name} theme CSS copied`);
        });
      }
      if (sdAgent) {
        sdAgent.addEventListener('click', () => {
          const s = styleBySlug.get(styleDialog.dataset.slug || '');
          if (!s) return;
          const base = liveOrigin() ? `${liveOrigin()}/` : '';
          const brief = s.brief || `docs/styles/${s.slug}.md`;
          const fonts = s.fonts || {};
          const tokens = Object.entries(s.tokens || {}).map(([k, val]) => `  ${k}: ${val};`).join('\n');
          const stitchRef = studioDesigns.find((d) => d.categoryId === s.category);
          const lines = [
            `Build a complete website in the "${s.name}" UI style from HeySVGs.`,
            '',
            'Theme links:',
            `- Live style page: ${base}styles/${s.slug}.html`,
            `- Token CSS: ${base}themes/${s.slug}.css`,
            `- Agent brief: ${base}${brief}`,
            `- Shared component kit: ${base}styles/kit.css and ${base}styles/kit.js`,
            `- Bundled fonts: ${base}assets/fonts/pack-fonts.css`,
            stitchRef ? `- Reference full-page Stitch design in the same category: ${base}studio/${stitchRef.slug}/index.html` : null,
            '',
            `Style signature: ${s.designLabel || 'Classic Split'} layout · ${fonts.display || 'Bricolage Grotesque'} display type · ${s.btn || 'solid'} buttons · ${s.pattern || 'none'} surface.`,
            s.tagline ? `Tagline: ${s.tagline}` : null,
            '',
            'Theme tokens:',
            `[data-style="${s.slug}"] {`,
            tokens,
            '}',
            '',
            'What to build: a complete, multi-section website (hero, features, product or pricing, testimonials, FAQ, call-to-action, footer) in this exact UI style.',
            'Rules:',
            `- Set data-style="${s.slug}", data-btn="${s.btn || 'solid'}", data-pattern="${s.pattern || 'none'}" and a data-type on the page wrapper.`,
            '- Use the --k-* tokens and .k-* components from the kit (buttons, cards, inputs, tabs, toggles, alerts, pills, avatars, progress).',
            `- Typography: display ${fonts.display || 'default'}, body ${fonts.body || 'default'}, mono ${fonts.mono || 'default'} (loaded from pack-fonts.css).`,
            '- Keep every section in the same UI: same tokens, same button treatment, same surface pattern.',
            '- Deliver one production-ready index.html (inline or linked CSS), responsive, accessible (focus rings, aria-labels, reduced motion).',
            '',
            'Start by opening the agent brief, then build the full website.'
          ];
          const prompt = lines.filter((line) => line !== null).join('\n');
          copyAndFlash(sdAgent, prompt, `Agent prompt for ${s.name} copied`);
        });
      }
    }

    if (searchGlobal) {
      searchGlobal.addEventListener('click', (event) => {
        const sb = event.target.closest('[data-open-studio]');
        if (sb) { openStudioPreview(sb.dataset.openStudio); return; }
        const stl = event.target.closest('[data-open-style]');
        if (stl) { openStylePreview(stl.dataset.openStyle); return; }
        const md = event.target.closest('[data-open-model]');
        if (md) { openModel(md.dataset.openModel); return; }
      });
    }
    if (studioGrid) {
      studioGrid.addEventListener('click', (event) => {
        const button = event.target.closest('[data-open-studio]');
        if (button) openStudioPreview(button.dataset.openStudio);
      });
    }
    if (studioDialog) {
      if (stdClose) stdClose.addEventListener('click', closeStudioPreview);
      studioDialog.addEventListener('click', (event) => { if (event.target === studioDialog) closeStudioPreview(); });
      studioDialog.addEventListener('close', () => {
        document.documentElement.classList.remove('modal-open');
        stdFrame.src = 'about:blank';
        studioDialog.dataset.slug = '';
      });
    }

    sourcePills.addEventListener('click', (event) => {
      const button = event.target.closest('.source-pill');
      if (!button) return;
      state.source = button.dataset.source;
      state.category = 'all';
      state.group = 'all';
      state.limit = PAGE;
      renderSourcePills();
      renderCategoryPills();
      render();
    });

    categoryFilters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-pill');
      if (!button) return;
      state.category = button.dataset.cat;
      state.group = 'all';
      state.limit = PAGE;
      render();
    });

    iconGroups.addEventListener('click', (event) => {
      const button = event.target.closest('.group-pill');
      if (!button) return;
      state.group = button.dataset.group;
      state.limit = PAGE;
      render();
    });

    loadMoreBtn.addEventListener('click', () => {
      state.limit += PAGE;
      render();
    });

    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      state.limit = PAGE;
      render();
      renderStyles();
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && searchInput.value) {
        event.preventDefault();
        searchInput.value = '';
        state.query = '';
        state.limit = PAGE;
        render();
        renderStyles();
      }
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      state.query = '';
      state.limit = PAGE;
      render();
      renderStyles();
      searchInput.focus();
    });

    $('#empty-reset').addEventListener('click', () => {
      resetFilters();
      renderStyles();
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

    modelGrid.addEventListener('click', (event) => {
      const downloadButton = event.target.closest('[data-download-model]');
      if (downloadButton) {
        event.preventDefault();
        const model = modelById.get(downloadButton.dataset.downloadModel);
        if (model) downloadModel(model);
        return;
      }
      const openButton = event.target.closest('[data-open-model]');
      if (openButton) openModel(openButton.dataset.openModel);
    });

    modalClose.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('modal-open');
      disposeModalViewer();
      current = null;
      currentKind = 'asset';
      modalToast.classList.remove('is-visible');
    });

    themeList.addEventListener('click', (event) => {
      const button = event.target.closest('.theme-btn');
      if (!button || currentKind !== 'asset' || !current) return;
      currentTheme = button.dataset.theme;
      colorPicks = {};
      buildTokenInputs();
      paintPreview();
    });

    tokenInputs.addEventListener('input', (event) => {
      const input = event.target.closest('input[data-token]');
      if (!input || currentKind !== 'asset' || !current) return;
      const value = input.value.toLowerCase();
      colorPicks[input.dataset.token] = value;
      const chip = input.closest('.token-pick');
      const label = chip ? chip.querySelector('em') : null;
      if (label) label.textContent = value.toUpperCase();
      paintPreview();
    });

    speedRange.addEventListener('input', () => {
      currentSpeed = parseFloat(speedRange.value) || 1;
      speedVal.textContent = `${currentSpeed.toFixed(2)}×`;
      if (currentKind === 'asset' && current) paintPreview();
    });

    stageList.addEventListener('click', (event) => {
      const button = event.target.closest('.stage-btn');
      if (!button) return;
      currentStage = button.dataset.stage;
      updateModalChrome();
    });

    modalCopy.addEventListener('click', async () => {
      if (!current) return;
      if (currentKind === 'model') {
        await copyAndFlash(modalCopy, modelSnippet(current), 'three.js snippet copied');
      } else {
        await copyAndFlash(modalCopy, styledSvg(current), `${current.name} SVG copied`);
      }
    });

    modalDownload.addEventListener('click', () => {
      if (!current) return;
      if (currentKind === 'model') downloadModel(current);
      else downloadSvg(current);
    });

    function assetAgentPrompt(asset, usePreviewState) {
      if (!usePreviewState) return agentPrompt(asset, {});
      return agentPrompt(asset, {
        svg: styledSvg(asset),
        themeLabel: `${(THEMES[currentTheme] && THEMES[currentTheme].label) || 'Original'} palette${Object.keys(colorPicks).length ? ' + custom token overrides' : ''}`,
        customTokens: colorPicks,
      });
    }

    $('#copy-agent-prompt').addEventListener('click', async (event) => {
      const asset = assets.find((a) => a.id === 'hp-ill-launch-day') || assets.find((a) => a.category === 'illustrations') || assets[0];
      if (!asset) return;
      await copyAndFlash(event.currentTarget, assetAgentPrompt(asset, false), `SVG agent prompt copied for ${asset.name} (${asset.id}) — includes the complete SVG source`);
    });

    $('#modal-copy-prompt')?.addEventListener('click', async (event) => {
      if (!current) return;
      const prompt = currentKind === 'model' ? modelPrompt(current) : assetAgentPrompt(current, true);
      await copyAndFlash(event.currentTarget, prompt, currentKind === 'model' ? `Agent prompt copied for ${current.name}` : `Agent prompt copied for ${current.name} — includes the complete SVG source`);
    });

    // API + MCP section copy buttons
    document.addEventListener('click', async (event) => {
      const textButton = event.target.closest('[data-copy-text]');
      if (textButton) {
        await copyAndFlash(textButton, textButton.dataset.copyText, 'Copied to clipboard');
        return;
      }
      const urlButton = event.target.closest('[data-copy-url]');
      if (urlButton) {
        const origin = liveOrigin();
        const url = origin ? `${origin}${urlButton.dataset.copyUrl}` : urlButton.dataset.copyUrl;
        await copyAndFlash(urlButton, url, 'URL copied — paste it in your browser or agent config');
      }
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

  // ═══════════════════════════════════════════════════════════════════════
  // v3.6 — Blocks studio, Fonts, Hackathon Kit, Toolkit, ⌘K palette, exports
  // ═══════════════════════════════════════════════════════════════════════
  const SITE_ORIGIN = /^https?:$/.test(location.protocol) ? location.origin : 'https://ui.djalokyt27.workers.dev';
  const V36_BLOCKS = Array.isArray(catalog.blocks) ? catalog.blocks : [];
  const V36_BLOCKS_CSS = typeof catalog.blocksCss === 'string' ? catalog.blocksCss : '';
  const V36_FONTS = Array.isArray(catalog.fonts) ? catalog.fonts : [];
  const V36_PALETTES = catalog.palettes || {};
  const V36_HACKATHON = Array.isArray(catalog.hackathon) ? catalog.hackathon : [];
  const V36_BTN_LIST = [['solid', 'Solid'], ['pill', 'Pill'], ['soft', 'Soft'], ['brutal', 'Brutal'], ['sticker', 'Sticker'], ['orb', 'Orb'], ['lux', 'Lux'], ['editorial', 'Editorial'], ['underline', 'Underline'], ['hairline', 'Hairline'], ['neon', 'Neon'], ['bevel', 'Bevel'], ['glitch', 'Glitch'], ['glass', 'Glass'], ['organic', 'Organic'], ['stamp', 'Stamp'], ['block', 'Block']];
  const V36_PATTERN_LIST = [['none', 'None'], ['grid', 'Grid'], ['dots', 'Dots'], ['paper', 'Paper'], ['grain', 'Grain'], ['scan', 'Scanlines'], ['stripes', 'Stripes'], ['rules', 'Rules'], ['mesh', 'Mesh'], ['aurora', 'Aurora'], ['glow', 'Glow'], ['organic', 'Organic blobs'], ['confetti', 'Confetti']];
  const V36_PAIRINGS = [
    { id: 'editorial', kicker: 'Editorial & print', display: 'Playfair Display', body: 'Libre Franklin', mono: 'Space Mono', sample: 'The Sunday long read.', bodySample: 'Sharp columns, hairlines and generous type for magazines, journals and essays.' },
    { id: 'luxury', kicker: 'Luxury & fashion', display: 'Cormorant Garamond', body: 'Manrope', mono: 'JetBrains Mono', sample: 'The architecture of shadow', bodySample: 'Wide-tracked caps and a high-contrast serif for maison lookbooks and boutique brands.' },
    { id: 'saas', kicker: 'SaaS & dashboard', display: 'Space Grotesk', body: 'Manrope', mono: 'JetBrains Mono', sample: 'Ship the whole workflow.', bodySample: 'Crisp geometric display with a calm product body for dashboards and dev tools.' },
    { id: 'bold', kicker: 'Bold & poster', display: 'Anton', body: 'Space Grotesk', mono: 'Space Mono', sample: 'IMPOSSIBLE TO IGNORE', bodySample: 'Condensed poster caps with hard edges for events, studios and launches.' },
    { id: 'playful', kicker: 'Playful & candy', display: 'Baloo 2', body: 'Fredoka', mono: 'Space Mono', sample: 'Squish into a sweeter world', bodySample: 'Rounded, friendly and bouncy — great for consumer apps, kids and community products.' },
    { id: 'futurist', kicker: 'Futurist & spatial', display: 'Orbitron', body: 'Manrope', mono: 'Space Mono', sample: 'Your studio, in orbit.', bodySample: 'Geometric sci-fi display with a clean sans for glassy spatial interfaces.' },
  ];

  function v36Hex(hex) {
    let h = String(hex || '#000000').replace('#', '').trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}/.test(h)) return '#000000';
    return `#${h.slice(0, 6).toLowerCase()}`;
  }
  function v36Rgb(hex) { const h = v36Hex(hex).slice(1); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) || 0); }
  function v36Mix(a, b, w) { const A = v36Rgb(a), B = v36Rgb(b); return '#' + A.map((v, i) => Math.max(0, Math.min(255, Math.round(v * (1 - w) + B[i] * w))).toString(16).padStart(2, '0')).join(''); }
  function v36Lum(hex) { const [r, g, b] = v36Rgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
  function v36Contrast(a, b) { const l1 = v36Lum(a), l2 = v36Lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
  function v36FontByName(name) { return V36_FONTS.find((f) => f.name === name) || V36_FONTS.find((f) => f.id === name) || null; }
  function v36FontStack(name) { const f = v36FontByName(name); return f && f.stack ? f.stack : "'DM Sans', system-ui, sans-serif"; }
  function v36FontSlug(name) { return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  function v36CoreFontFacesCss() {
    return ["@font-face{font-family:'Bricolage Grotesque';src:url('" + SITE_ORIGIN + "/assets/fonts/bricolage-grotesque.woff2') format('woff2');font-weight:400 800;font-display:swap}",
      "@font-face{font-family:'DM Sans';src:url('" + SITE_ORIGIN + "/assets/fonts/dm-sans.woff2') format('woff2');font-weight:400 700;font-display:swap}",
      "@font-face{font-family:'JetBrains Mono';src:url('" + SITE_ORIGIN + "/assets/fonts/jetbrains-mono-500.woff2') format('woff2');font-weight:500;font-display:swap}",
      "@font-face{font-family:'JetBrains Mono';src:url('" + SITE_ORIGIN + "/assets/fonts/jetbrains-mono-600.woff2') format('woff2');font-weight:600;font-display:swap}"].join('\n');
  }

  function v36TokensFromDesign(d) {
    const bg = v36Hex(d.bg), surface = v36Hex(d.surface), ink = v36Hex(d.ink), accent = v36Hex(d.accent), accent2 = v36Hex(d.accent2), accent3 = v36Hex(d.accent3 || d.accent2);
    const r = Math.max(0, Math.min(36, Math.round(Number(d.radius) || 16)));
    const dark = v36Lum(bg) < 0.28;
    const muted = d.muted ? v36Hex(d.muted) : v36Mix(ink, bg, 0.36);
    const onAccent = v36Lum(accent) > 0.5 ? '#0B0B0F' : '#FFFFFF';
    return {
      '--k-bg': bg, '--k-surface': surface, '--k-ink': ink, '--k-muted': muted, '--k-accent': accent, '--k-accent-2': accent2, '--k-accent-3': accent3,
      '--k-radius': `${r}px`, '--k-radius-sm': `${Math.max(2, r - 6)}px`, '--k-radius-pill': '999px',
      '--k-on-accent': onAccent, '--k-card-bg': surface, '--k-card-fg': ink,
      '--k-field-bg': dark ? v36Mix(surface, '#ffffff', 0.07) : v36Mix(surface, bg, 0.35),
      '--k-line': dark ? 'rgba(255,255,255,0.16)' : v36Mix(bg, ink, 0.16),
      '--k-border-w': '1px', '--k-demo-bg': dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)',
      '--k-code-bg': dark ? '#060A14' : '#14111C',
      '--k-shadow': dark ? '0 18px 42px rgba(0,0,0,0.42)' : '0 14px 34px rgba(15,23,42,0.10)',
      '--k-shadow-sm': dark ? '0 6px 16px rgba(0,0,0,0.34)' : '0 5px 14px rgba(15,23,42,0.08)',
      '--k-ring': accent + '59',
      '--k-display': v36FontStack(d.display || 'Bricolage Grotesque'),
      '--k-body': v36FontStack(d.body || 'DM Sans'),
      '--k-mono': v36FontStack(d.mono || 'JetBrains Mono'),
    };
  }

  function v36TokensForStyle(style) {
    const c = style.colors || {};
    const f = style.fonts || {};
    const tokens = v36TokensFromDesign({
      bg: c.bg || style.pageBg || '#F6F2E8', surface: c.surface || style.cardBg || '#FFFDF7', ink: c.ink || '#17141F',
      accent: c.accent || '#6C4DFF', accent2: c.accent2 || '#FF7A45', accent3: c.accent3 || c.accent2 || '#D7FF3F',
      muted: c.muted || '', radius: parseInt(style.radius, 10) || 16, display: f.display, body: f.body, mono: f.mono,
    });
    if (style.fontStacks) { tokens['--k-display'] = style.fontStacks.display; tokens['--k-body'] = style.fontStacks.body; tokens['--k-mono'] = style.fontStacks.mono; }
    const st = style.tokens || {};
    Object.keys(tokens).forEach((k) => { if (st[k] && !['--k-display', '--k-body', '--k-mono'].includes(k)) tokens[k] = st[k]; });
    return tokens;
  }
  // Turn the 30 Stitch Studio full-page designs into block styles (tokens + signature) so blocks
  // and Theme Studio can theme across all 180 UI styles, not just the 150 token labs.
  function v36StudioFontStack(name, fallbackName) {
    const f = v36FontByName(name);
    if (f) return f.stack;
    return `'${String(name).replace(/'/g, '').trim()}', ${v36FontStack(fallbackName)}`;
  }
  function v36StudioAsStyle(s) {
    const pal = (s.palette || []).map(v36Hex).filter(Boolean);
    if (!pal.length) pal.push('#F6F2E8');
    const bg = pal[0];
    const dark = v36Lum(bg) < 0.28;
    const byLum = [...pal].sort((a, b) => v36Lum(b) - v36Lum(a));
    const inkDark = byLum[byLum.length - 1], inkLight = byLum[0];
    let ink = dark ? (v36Lum(inkLight) > 0.5 ? inkLight : '#F7F3EA') : (v36Lum(inkDark) < 0.3 ? inkDark : '#17141F');
    const surface = dark ? v36Mix(bg, '#FFFFFF', 0.08) : v36Mix(bg, '#FFFFFF', 0.62);
    const sat = (hex) => { const [r, g, b] = v36Rgb(hex).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return (mx - mn) * 1.5 + (mx > 0.25 ? 0.22 : 0); };
    const accents = pal.filter((c) => c !== bg && c !== ink).sort((a, b) => sat(b) - sat(a));
    let accent = accents[0] || '#6C4DFF';
    if (!dark && v36Contrast(accent, bg) < 1.7) { const alt = accents.find((c) => v36Contrast(c, bg) >= 1.7); if (alt) accent = alt; }
    const accent2 = accents.find((c) => c !== accent) || v36Mix(accent, dark ? '#FFFFFF' : '#17141F', 0.32);
    const cfg = {
      'broadsheet': ['editorial', 'rules', 3], 'obsidian-neon': ['neon', 'scan', 12], 'noir-gold': ['lux', 'none', 4],
      'gummy-bears': ['pill', 'confetti', 28], 'liquid-glass': ['glass', 'aurora', 26], 'pottery-studio': ['organic', 'organic', 18],
      'color-block': ['block', 'dots', 0], 'quiet-white': ['hairline', 'none', 2], 'eight-bit': ['bevel', 'grid', 4], 'forest-mist': ['soft', 'mesh', 22],
    }[s.slug] || ['solid', 'none', 14];
    const parts = String(s.fonts || '').split(/[·,]/).map((x) => x.trim()).filter(Boolean);
    const display = parts[0] || 'Bricolage Grotesque', body = parts[1] || 'DM Sans', mono = parts[2] || 'JetBrains Mono';
    return {
      key: 'studio:' + s.slug, slug: s.slug, name: s.name, kind: 'studio', category: s.category, categoryLabel: s.categoryLabel, designLabel: s.designFamily,
      btn: cfg[0], pattern: cfg[1], radius: `${cfg[2]}px`,
      colors: { bg, surface, ink, accent, accent2, accent3: pal[3] || accent2 },
      fonts: { display, body, mono },
      fontStacks: { display: v36StudioFontStack(display, 'Bricolage Grotesque'), body: v36StudioFontStack(body, 'DM Sans'), mono: v36StudioFontStack(mono, 'JetBrains Mono') },
      typeSlug: v36FontSlug(display), tokens: {},
    };
  }
  let v36BlockStylesCache = null;
  function v36BlockStylesAll() {
    if (!v36BlockStylesCache) v36BlockStylesCache = [...styles, ...studioDesigns.map(v36StudioAsStyle)];
    return v36BlockStylesCache;
  }
  function v36TokensCss(selector, tokens) { return `${selector} { ${Object.entries(tokens).map(([k, v]) => `${k}: ${v};`).join(' ')} }`; }
  function v36DeclsBlock(tokens, indent = '  ') { return Object.entries(tokens).map(([k, v]) => `${indent}${k}: ${v};`).join('\n'); }

  function v36TailwindTheme(tokens) {
    const fonts = { '--font-display': tokens['--k-display'], '--font-body': tokens['--k-body'], '--font-mono': tokens['--k-mono'] };
    return `/* Tailwind CSS v4 theme (generated by Hackpack × HeySVGs Theme Studio) */\n@theme {\n  --color-bg: ${tokens['--k-bg']};\n  --color-surface: ${tokens['--k-surface']};\n  --color-ink: ${tokens['--k-ink']};\n  --color-muted: ${tokens['--k-muted']};\n  --color-accent: ${tokens['--k-accent']};\n  --color-accent-2: ${tokens['--k-accent-2']};\n  --color-accent-3: ${tokens['--k-accent-3']};\n  --color-on-accent: ${tokens['--k-on-accent']};\n  --radius-k: ${tokens['--k-radius']};\n  --shadow-k: ${tokens['--k-shadow']};\n${Object.entries(fonts).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;
  }
  function v36TailwindV3(tokens) {
    const fam = (stack) => stack.split(',').map((x) => x.trim()).map((x) => x.replace(/^'|'$/g, ''));
    const cfg = {
      theme: { extend: {
        colors: { bg: tokens['--k-bg'], surface: tokens['--k-surface'], ink: tokens['--k-ink'], muted: tokens['--k-muted'], accent: tokens['--k-accent'], 'accent-2': tokens['--k-accent-2'], 'accent-3': tokens['--k-accent-3'], 'on-accent': tokens['--k-on-accent'] },
        borderRadius: { k: tokens['--k-radius'], 'k-sm': tokens['--k-radius-sm'] },
        boxShadow: { k: tokens['--k-shadow'], 'k-sm': tokens['--k-shadow-sm'] },
        fontFamily: { display: fam(tokens['--k-display']), body: fam(tokens['--k-body']), mono: fam(tokens['--k-mono']) },
      } },
    };
    return `/* Tailwind CSS v3 config (generated by Hackpack × HeySVGs Theme Studio) */\nmodule.exports = ${JSON.stringify(cfg, null, 2)};\n`;
  }

  function v36StyleStackCss(fonts) {
    const names = [...new Set([fonts.display, fonts.body, fonts.mono].filter(Boolean))];
    return names.map((name) => {
      const f = v36FontByName(name);
      if (!f) return '';
      if (f.group === 'core') {
        if (name === 'Bricolage Grotesque') return "@font-face{font-family:'Bricolage Grotesque';src:url('" + SITE_ORIGIN + "/assets/fonts/bricolage-grotesque.woff2') format('woff2');font-weight:400 800;font-display:swap}";
        if (name === 'DM Sans') return "@font-face{font-family:'DM Sans';src:url('" + SITE_ORIGIN + "/assets/fonts/dm-sans.woff2') format('woff2');font-weight:400 700;font-display:swap}";
        if (name === 'JetBrains Mono') return "@font-face{font-family:'JetBrains Mono';src:url('" + SITE_ORIGIN + "/assets/fonts/jetbrains-mono-500.woff2') format('woff2');font-weight:500;font-display:swap}\n@font-face{font-family:'JetBrains Mono';src:url('" + SITE_ORIGIN + "/assets/fonts/jetbrains-mono-600.woff2') format('woff2');font-weight:600;font-display:swap}";
      }
      return '';
    }).filter(Boolean).join('\n');
  }

  // ── jsx conversion helpers ───────────────────────────────────────────────
  const V36_VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const V36_ATTR_MAP = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus', novalidate: 'noValidate', colspan: 'colSpan', rowspan: 'rowSpan', contenteditable: 'contentEditable', spellcheck: 'spellCheck', inputmode: 'inputMode', crossorigin: 'crossOrigin', enctype: 'encType', srcset: 'srcSet', xlink: 'xlinkHref', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'xml:lang': 'xmlLang' };
  function v36JsxStyle(styleStr) {
    const pairs = String(styleStr || '').split(';').map((x) => x.trim()).filter(Boolean).map((x) => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; });
    const entries = pairs.map(([k, v]) => {
      const key = k.startsWith('--') ? `'${k.replace(/'/g, "\\'")}'` : k.replace(/^-/, '').replace(/-([a-z])/g, (m, c) => c.toUpperCase()).replace(/^([A-Z])/, (m, c) => c.toLowerCase());
      const jsxKey = k.startsWith('--') ? key : (k.startsWith('-webkit-') || k.startsWith('-moz-') || k.startsWith('-ms-') || k.startsWith('-o-') ? key.charAt(0).toUpperCase() + key.slice(1) : key);
      return `${jsxKey}: '${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
    });
    return `style={{ ${entries.join(', ')} }}`;
  }
  function v36CamelAttr(name) {
    if (name.startsWith('data-') || name.startsWith('aria-')) return name;
    if (V36_ATTR_MAP[name.toLowerCase()]) return V36_ATTR_MAP[name.toLowerCase()];
    if (name.includes('-')) return name.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
    return name;
  }
  function v36HtmlToJsx(html) {
    const styles = [];
    let source = String(html || '').replace(/<!--[\s\S]*?-->/g, '');
    source = source.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (m, attrs, css) => {
      const i = styles.length; styles.push(css);
      return `<style${attrs}>__V36_STYLE_${i}__</style>`;
    });
    const jsx = source.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)((?:\s+[^<>]*?)?)(\/?)>/g, (match, closing, tag, rawAttrs, rawSelf) => {
      const lower = tag.toLowerCase();
      if (closing) return `</${lower}>`;
      let attrs = rawAttrs || '';
      let self = rawSelf === '/';
      let out = `<${lower}`;
      const attrRe = /([:@a-zA-Z_][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
      let am;
      while ((am = attrRe.exec(attrs))) {
        const name = am[1];
        const lname = name.toLowerCase();
        const val = am[2] != null ? am[2] : am[3] != null ? am[3] : am[4];
        if (lname === 'xmlns' || lname === 'xmlns:xlink') continue;
        if (lname === 'style' && val != null) { out += ` ${v36JsxStyle(val)}`; continue; }
        if (lname === 'onsubmit' && val && /return\s+false/.test(val)) { out += ` onSubmit={(e) => e.preventDefault()}`; continue; }
        if (val == null) {
          if (lname === 'checked') { out += ' defaultChecked'; continue; }
          if (lname === 'selected') { out += ' selected'; continue; }
          const jsxName = v36CamelAttr(name);
          if (['disabled', 'required', 'readonly', 'autofocus', 'multiple', 'novalidate', 'open', 'controls', 'loop', 'muted', 'autoplay', 'playsinline', 'hidden'].includes(lname)) { out += ` ${jsxName === 'readonly' ? 'readOnly' : v36CamelAttr(lname)}`; continue; }
          out += ` ${jsxName}`; continue;
        }
        const jsxName = v36CamelAttr(name);
        const safe = String(val).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        out += ` ${jsxName}="${safe}"`;
      }
      attrs = attrs.trim();
      if (V36_VOID.has(lower) || self) return out + ' />';
      return out + '>';
    });
    return jsx.replace(/__V36_STYLE_(\d+)__/g, (m, i) => {
      const css = String(styles[Number(i)] || '').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
      return `{\`${css}\`}`;
    });
  }
  function v36SvgToJsxComponent(svg, name) {
    let jsx = v36HtmlToJsx(svg);
    jsx = jsx.replace(/^<svg/, '<svg {...props}');
    return `export default function ${name}(props) {\n  return (\n    ${jsx}\n  );\n}\n`;
  }

  // ── blocks studio ────────────────────────────────────────────────────────
  const v36BlocksState = { blockId: V36_BLOCKS.some((b) => b.id === 'starter-landing') ? 'starter-landing' : (V36_BLOCKS[0] || {}).id || '', styleSlug: 'linear-clean', device: 'desktop' };
  let v36BlockLast = null;

  function v36BlockStyle() { return v36BlockStylesAll().find((s) => (s.key || s.slug) === v36BlocksState.styleSlug) || styles[0]; }
  function v36BlockData() { return V36_BLOCKS.find((b) => b.id === v36BlocksState.blockId) || V36_BLOCKS[0]; }
  function v36StyleFontCss(fonts) {
    const core = v36StyleStackCss(fonts);
    return `${core ? `<style>${core}</style>` : ''}<link rel="stylesheet" href="${SITE_ORIGIN}/assets/fonts/pack-fonts.css">`;
  }
  function v36BlockExport(block, style) {
    const tokens = v36TokensForStyle(style);
    const attrs = `data-style="${esc(style.slug)}" data-btn="${esc(style.btn || 'solid')}" data-pattern="${esc(style.pattern || 'none')}" data-type="${esc(style.typeSlug || '')}"`;
    const tokensCss = v36TokensCss(`[data-style="${style.slug}"]`, tokens);
    const css = `${v36CoreFontFacesCss()}\n${tokensCss}\n${V36_BLOCKS_CSS}`;
    const full = block.id === 'starter-landing';
    const snippet = `<!-- Hackpack × HeySVGs block: ${block.name} · style: ${style.name} (${style.slug}) -->\n<link rel="stylesheet" href="${SITE_ORIGIN}/assets/fonts/pack-fonts.css">\n<style>\n${css}\n</style>\n<div class="bk-scope" ${attrs} style="min-height:${full ? '100vh' : 'auto'}">\n${block.html}\n</div>`;
    const doc = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(block.name)} · ${esc(style.name)} — Hackpack × HeySVGs</title>\n<link rel="stylesheet" href="${SITE_ORIGIN}/assets/fonts/pack-fonts.css">\n<style>\nbody{margin:0}\n${css}\n</style>\n</head>\n<body style="margin:0">\n<div class="bk-scope" ${attrs} style="min-height:${full ? '100vh' : 'auto'}">\n${block.html}\n</div>\n</body>\n</html>`;
    const jsx = `import React from 'react';\n\nconst css = ${JSON.stringify(css)};\n\nexport default function ${block.id.split(/[^a-zA-Z0-9]+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')}Block() {\n  return (\n    <>\n      <style>{css}</style>\n      <div className="bk-scope" ${attrs} style={{ minHeight: '${full ? '100vh' : 'auto'}' }}>\n${v36HtmlToJsx(block.html).split('\n').map((l) => '        ' + l).join('\n')}\n      </div>\n    </>\n  );\n}\n`;
    return { tokens, attrs, css, snippet, doc, jsx };
  }
  function v36BlockPreviewDoc(block, style) {
    const tokens = v36TokensForStyle(style);
    const full = block.id === 'starter-landing';
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${SITE_ORIGIN}/assets/fonts/pack-fonts.css"><style>${v36CoreFontFacesCss()}\n${v36TokensCss(`[data-style="${style.slug}"]`, tokens)}\n${V36_BLOCKS_CSS}</style></head><body class="bk-scope" data-style="${esc(style.slug)}" data-btn="${esc(style.btn || 'solid')}" data-pattern="${esc(style.pattern || 'none')}" data-type="${esc(style.typeSlug || '')}" style="margin:0;min-height:${full ? '100vh' : '0'}">${block.html}</body></html>`;
  }
  function v36BlocksToast(msg) { const el = $('#blocks-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2600); }

  function v36RenderBlockList() {
    const list = $('#blocks-list'); if (!list) return;
    const ordered = [...V36_BLOCKS].sort((a, b) => (a.id === 'starter-landing' ? -1 : 0) - (b.id === 'starter-landing' ? -1 : 0));
    list.innerHTML = ordered.map((b) => `<button class="blocks-item${b.id === v36BlocksState.blockId ? ' is-active' : ''}" type="button" role="option" aria-selected="${b.id === v36BlocksState.blockId}" data-block-id="${esc(b.id)}"><i></i><span>${esc(b.name)}</span><em class="blocks-item-cat">${esc(b.category)}</em></button>`).join('');
  }
  function v36UpdateBlockPreview() {
    const frame = $('#blocks-frame'); if (!frame) return;
    const block = v36BlockData(); const style = v36BlockStyle(); if (!block || !style) return;
    v36BlockLast = { block, style };
    frame.srcdoc = v36BlockPreviewDoc(block, style);
    const cat = $('#blocks-cat'), name = $('#blocks-name'), desc = $('#blocks-desc'), note = $('#blocks-note'), stage = $('#blocks-stage');
    if (cat) cat.textContent = block.category;
    if (name) name.textContent = block.name;
    if (desc) desc.textContent = block.desc;
    if (note) note.textContent = `Live preview · ${style.name} · ${style.designLabel || 'UI style'} · ${style.btn || 'solid'} buttons · ${style.pattern || 'none'} surface`;
    if (stage) stage.classList.toggle('is-mobile', v36BlocksState.device === 'mobile');
    v36RenderBlockList();
  }
  function v36SelectBlock(id) {
    if (!V36_BLOCKS.some((b) => b.id === id)) return;
    v36BlocksState.blockId = id; v36UpdateBlockPreview();
  }
  function v36SelectBlockStyle(key) {
    if (!v36BlockStylesAll().some((s) => (s.key || s.slug) === key)) return;
    v36BlocksState.styleSlug = key; const sel = $('#blocks-style-select'); if (sel) sel.value = key;
    v36UpdateBlockPreview();
  }
  function initBlocks() {
    const styleSel = $('#blocks-style-select'); if (!styleSel) return;
    const labGroups = styleCategories.map((c) => `<optgroup label="${esc(c.name)}">${styles.filter((s) => s.category === c.id).map((s) => `<option value="${esc(s.key || s.slug)}">${esc(s.name)} · ${esc(s.designLabel || '')}</option>`).join('')}</optgroup>`).join('');
    const studioGroup = studioDesigns.length ? `<optgroup label="Stitch Studio full pages (${studioDesigns.length})">${studioDesigns.map((s) => `<option value="studio:${esc(s.slug)}">${esc(s.name)} · ${esc(s.designFamily || 'Stitch Studio')}</option>`).join('')}</optgroup>` : '';
    styleSel.innerHTML = labGroups + studioGroup;
    if (!v36BlockStylesAll().some((s) => (s.key || s.slug) === v36BlocksState.styleSlug)) v36BlocksState.styleSlug = styles[0] ? styles[0].slug : '';
    styleSel.value = v36BlocksState.styleSlug;
    styleSel.addEventListener('change', () => { v36BlocksState.styleSlug = styleSel.value; v36UpdateBlockPreview(); });
    const list = $('#blocks-list'); if (list) list.addEventListener('click', (e) => { const b = e.target.closest('[data-block-id]'); if (b) v36SelectBlock(b.dataset.blockId); });
    const device = $('#blocks-device'); if (device) device.addEventListener('click', (e) => { const b = e.target.closest('[data-device]'); if (!b) return; v36BlocksState.device = b.dataset.device; $$('.seg-btn', device).forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); }); v36UpdateBlockPreview(); });
    $('#blocks-copy-html')?.addEventListener('click', async (e) => { if (!v36BlockLast) return; await copyAndFlash(e.currentTarget, v36BlockExport(v36BlockLast.block, v36BlockLast.style).snippet, 'Block HTML + CSS copied'); v36BlocksToast('HTML + CSS copied — paste into any page'); });
    $('#blocks-copy-jsx')?.addEventListener('click', async (e) => { if (!v36BlockLast) return; await copyAndFlash(e.currentTarget, v36BlockExport(v36BlockLast.block, v36BlockLast.style).jsx, 'JSX component copied'); v36BlocksToast('JSX component copied'); });
    $('#blocks-copy-tailwind')?.addEventListener('click', async (e) => { if (!v36BlockLast) return; const t = v36TokensForStyle(v36BlockLast.style); await copyAndFlash(e.currentTarget, v36TailwindTheme(t) + '\n\n' + v36TailwindV3(t), 'Tailwind theme copied'); v36BlocksToast('Tailwind v4 @theme + v3 config copied'); });
    $('#blocks-download')?.addEventListener('click', () => { if (!v36BlockLast) return; const x = v36BlockExport(v36BlockLast.block, v36BlockLast.style); triggerDownload(new Blob([x.doc], { type: 'text/html;charset=utf-8' }), `${v36BlockLast.block.id}-${v36BlockLast.style.slug}.html`, `${v36BlockLast.block.name} downloaded`); });
    $('#blocks-open')?.addEventListener('click', () => { if (!v36BlockLast) return; const x = v36BlockExport(v36BlockLast.block, v36BlockLast.style); const dlg = $('#export-dialog'); const fr = $('#export-frame'); if (!dlg || !fr) return; $('#export-cat').textContent = `${v36BlockLast.block.category} · ${v36BlockLast.style.name}`; $('#export-title').textContent = v36BlockLast.block.name; $('#export-sub').textContent = `${v36BlockLast.style.name} · responsive export preview (same code as Copy HTML + CSS)`.replace(' · · ', ' · '); fr.srcdoc = x.doc; if (!dlg.open) dlg.showModal(); document.documentElement.classList.add('modal-open'); });
    const expClose = $('#export-close'); const expDlg = $('#export-dialog'); if (expDlg) { expClose?.addEventListener('click', () => expDlg.close()); expDlg.addEventListener('click', (e) => { if (e.target === expDlg) expDlg.close(); }); expDlg.addEventListener('close', () => { document.documentElement.classList.remove('modal-open'); const fr = $('#export-frame'); if (fr) fr.srcdoc = ''; }); }
    const count = $('#blocks-count'); if (count) count.textContent = String(V36_BLOCKS.length);
    v36RenderBlockList(); v36UpdateBlockPreview();
  }

  // ── fonts browser ────────────────────────────────────────────────────────
  function initFonts() {
    const grid = $('#fonts-grid'); const pairingsEl = $('#pairings-grid'); if (!grid) return;
    const c = $('#fonts-count'); const c2 = $('#fonts-count-2'); if (c) c.textContent = String(V36_FONTS.length); if (c2) c2.textContent = String(V36_FONTS.length);
    if (pairingsEl) pairingsEl.innerHTML = V36_PAIRINGS.map((p) => `<article class="pairing-card" data-pairing="${p.id}">
      <span class="pairing-kicker">${esc(p.kicker)}</span>
      <p class="pairing-specimen" style="font-family:${esc(v36FontStack(p.display))}">${esc(p.sample)}</p>
      <p class="pairing-body" style="font-family:${esc(v36FontStack(p.body))}">${esc(p.bodySample)}</p>
      <span class="pairing-fonts">${esc(p.display)} · ${esc(p.body)} · ${esc(p.mono)}</span>
      <div class="pairing-actions"><button class="chip-btn" type="button" data-use-pairing="${p.id}">Use in Theme Studio</button><button class="chip-btn" type="button" data-copy-pairing="${p.id}">Copy stacks</button></div>
    </article>`).join('');
    grid.innerHTML = V36_FONTS.map((f) => `<article class="font-card" data-font="${esc(f.name)}">
      <div class="font-specimen" style="font-family:${esc(f.stack)}"><span>Aa</span><small>${esc(f.weight || '')}</small></div>
      <h3>${esc(f.name)}</h3>
      <p>${esc(f.role || '')}</p>
      <div class="font-tags"><span>${esc(f.group === 'pack' ? 'Pack font' : 'Kit default')}</span><span>${esc((f.weight || '').replace(/\(variable\)/i, '').trim() || 'OFL')}</span><span>OFL 1.1</span></div>
      <div class="font-actions"><button class="chip-btn" type="button" data-copy-font="${esc(f.name)}">Copy font-family</button><button class="chip-btn" type="button" data-use-font="${esc(f.name)}">Use in Theme Studio</button></div>
    </article>`).join('');
    const pairings = $('#pairings-grid');
    if (pairings) pairings.addEventListener('click', async (e) => {
      const use = e.target.closest('[data-use-pairing]'); const copy = e.target.closest('[data-copy-pairing]');
      if (use) { const p = V36_PAIRINGS.find((x) => x.id === use.dataset.usePairing); if (p) { v36ApplyFontPairing(p); } }
      if (copy) { const p = V36_PAIRINGS.find((x) => x.id === copy.dataset.copyPairing); if (p) await copyAndFlash(copy, `--k-display: ${v36FontStack(p.display)};\n--k-body: ${v36FontStack(p.body)};\n--k-mono: ${v36FontStack(p.mono)};`, 'Font stacks copied'); }
    });
    if (grid) grid.addEventListener('click', async (e) => {
      const copy = e.target.closest('[data-copy-font]');
      if (copy) { const f = v36FontByName(copy.dataset.copyFont); if (f) await copyAndFlash(copy, `font-family: ${f.stack};`, `${f.name} stack copied`); }
      // "Use in Theme Studio" buttons are handled once by the delegated [data-use-font] listener in initV36.
    });
  }

  // ── hackathon kit ────────────────────────────────────────────────────────
  function initHackathon() {
    const grid = $('#hack-grid'); if (!grid) return;
    grid.innerHTML = V36_HACKATHON.map((d, i) => {
      const isPlaybook = i === 0;
      return `<article class="hack-card${isPlaybook ? ' is-playbook' : ''}">
        <div class="hack-top"><span class="hack-num">${String(i + 1).padStart(2, '0')}</span><span class="hack-kind">${esc(isPlaybook ? 'Playbook' : (d.kind || 'Template').replace(/-/g, ' '))}</span></div>
        <h3>${esc(d.title.replace(/ — .*$/, ''))}</h3>
        <p>${esc(d.desc || '')}</p>
        <div class="hack-actions">
          <button class="chip-btn" type="button" data-copy-hack="${esc(d.id)}">Copy markdown</button>
          <a class="btn btn-small ${isPlaybook ? 'btn-on-dark' : 'btn-outline'}" href="${esc(d.file)}" target="_blank" rel="noopener">Open ↗</a>
        </div>
      </article>`;
    }).join('');
    grid.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy-hack]'); if (!btn) return;
      const doc = V36_HACKATHON.find((d) => d.id === btn.dataset.copyHack); if (!doc) return;
      await copyAndFlash(btn, doc.content || '', `${doc.title.split(' — ')[0]} copied`);
    });
  }


  // ── toolkit: tabs + Theme Studio ─────────────────────────────────────────
  const V36_TS_PRESETS = ['linear-clean', 'neobrutalist', 'obsidian-neon', 'noir-gold', 'gummy-bears', 'liquid-glass', 'quiet-white', 'color-block', 'forest-mist', 'broadsheet', 'eight-bit', 'terminal', 'glass', 'botanical', 'chrome-y3k', 'papercraft'];
  const v36Ts = { bg: '#f6f2e8', surface: '#fffdf7', ink: '#17141f', accent: '#6c4dff', accent2: '#ff7a45', radius: 16, display: 'Bricolage Grotesque', body: 'DM Sans', mono: 'JetBrains Mono', btn: 'brutal', pattern: 'grid', mode: 'light', preset: 'custom', presetName: 'Custom' };
  let v36TsTimer = null;

  function v36TsToast(msg) { const el = $('#ts-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2600); }
  function v36TsTokens() { return v36TokensFromDesign({ bg: v36Ts.bg, surface: v36Ts.surface, ink: v36Ts.ink, accent: v36Ts.accent, accent2: v36Ts.accent2, radius: v36Ts.radius, display: v36Ts.display, body: v36Ts.body, mono: v36Ts.mono }); }
  function v36TsDoc() {
    const tokens = v36TsTokens();
    const hero = V36_BLOCKS.find((b) => b.id === 'hero'); const features = V36_BLOCKS.find((b) => b.id === 'features');
    const html = (hero ? hero.html : '') + (features ? features.html : '');
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${SITE_ORIGIN}/assets/fonts/pack-fonts.css"><style>${v36CoreFontFacesCss()}\n${v36TokensCss(`[data-style="studio"]`, tokens)}\n${V36_BLOCKS_CSS}</style></head><body class="bk-scope" data-style="studio" data-btn="${esc(v36Ts.btn)}" data-pattern="${esc(v36Ts.pattern)}" data-type="${esc(v36FontSlug(v36Ts.display))}" style="margin:0;min-height:0">${html}</body></html>`;
  }
  function v36TsSyncControls() {
    const set = (id, val) => { const el = $(id); if (el) el.value = val; };
    set('#ts-bg', v36Ts.bg); set('#ts-surface', v36Ts.surface); set('#ts-ink', v36Ts.ink); set('#ts-accent', v36Ts.accent); set('#ts-accent2', v36Ts.accent2);
    set('#ts-radius', v36Ts.radius); const ro = $('#ts-radius-out'); if (ro) ro.textContent = `${v36Ts.radius}px`;
    set('#ts-font-display', v36Ts.display); set('#ts-font-body', v36Ts.body); set('#ts-font-mono', v36Ts.mono); set('#ts-btn', v36Ts.btn); set('#ts-pattern', v36Ts.pattern);
    const presetSel = $('#ts-preset'); if (presetSel) presetSel.value = v36Ts.preset;
    $$('#ts-mode .seg-btn').forEach((b) => { const on = b.dataset.mode === v36Ts.mode; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
  }
  function v36TsStamp() {
    clearTimeout(v36TsTimer);
    v36TsTimer = setTimeout(() => {
      const fr = $('#ts-frame'); if (fr) fr.srcdoc = v36TsDoc();
      const summary = $('#ts-summary'); if (summary) summary.textContent = `${v36Ts.presetName} · ${v36Ts.mode} · ${v36Ts.btn} buttons · ${v36Ts.pattern}`;
    }, 90);
  }
  function v36TsLoadPreset(slug) {
    const s = v36BlockStylesAll().find((x) => (x.key || x.slug) === slug);
    if (!s) return;
    const c = s.colors || {}; const f = s.fonts || {};
    v36Ts.bg = v36Hex(c.bg || s.pageBg || '#f6f2e8'); v36Ts.surface = v36Hex(c.surface || s.cardBg || '#fffdf7'); v36Ts.ink = v36Hex(c.ink || '#17141f');
    v36Ts.accent = v36Hex(c.accent || '#6c4dff'); v36Ts.accent2 = v36Hex(c.accent2 || '#ff7a45'); v36Ts.radius = Math.max(0, Math.min(32, parseInt(s.radius, 10) || 16));
    v36Ts.display = f.display || 'Bricolage Grotesque'; v36Ts.body = f.body || 'DM Sans'; v36Ts.mono = f.mono || 'JetBrains Mono';
    v36Ts.btn = s.btn || 'solid'; v36Ts.pattern = (V36_PATTERN_LIST.some((p) => p[0] === s.pattern) ? s.pattern : 'none');
    v36Ts.mode = v36Lum(v36Ts.bg) < 0.28 ? 'dark' : 'light'; v36Ts.preset = s.key || s.slug; v36Ts.presetName = s.name;
    v36TsSyncControls(); v36TsStamp();
  }
  function v36ActivateTool(name) {
    $$('.tool-tab').forEach((tab) => { const on = tab.dataset.tool === name; tab.classList.toggle('is-active', on); tab.setAttribute('aria-selected', String(on)); tab.tabIndex = on ? 0 : -1; const panel = document.getElementById(tab.getAttribute('aria-controls')); if (panel) { panel.hidden = !on; panel.classList.toggle('is-active', on); } });
  }
  function v36ApplyFontPairing(p) {
    if (!p) return;
    v36Ts.display = p.display; v36Ts.body = p.body; v36Ts.mono = p.mono; v36Ts.preset = 'custom'; v36Ts.presetName = `Custom · ${p.kicker}`;
    v36TsSyncControls(); v36TsStamp(); v36ActivateTool('theme'); $('#tools')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); v36TsToast(`${p.display} / ${p.body} / ${p.mono} loaded into Theme Studio`);
  }
  function v36UseFontInStudio(name) {
    const f = v36FontByName(name); if (!f) return;
    const role = `${f.name} ${f.role || ''}`.toLowerCase();
    const slot = /mono/.test(role) && /mono|code|label/.test(role) && !/display/.test(f.role || '') ? 'mono' : (/display|serif|poster|headline/i.test(f.role || '') ? 'display' : 'body');
    v36Ts[slot] = f.name; v36Ts.preset = 'custom'; v36Ts.presetName = `Custom · ${f.name}`;
    v36TsSyncControls(); v36TsStamp(); v36ActivateTool('theme'); $('#tools')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); v36TsToast(`${f.name} set as ${slot} font in Theme Studio`);
  }
  function initTools() {
    const tabs = $('.tool-tabs'); if (!tabs) return;
    tabs.addEventListener('click', (e) => { const b = e.target.closest('.tool-tab'); if (b) v36ActivateTool(b.dataset.tool); });
    tabs.addEventListener('keydown', (e) => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const list = $$('.tool-tab', tabs); const i = list.findIndex((x) => x.classList.contains('is-active')); const n = list[(i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length]; if (n) { e.preventDefault(); v36ActivateTool(n.dataset.tool); n.focus(); } });

    // Theme Studio setup
    const presetSel = $('#ts-preset');
    if (presetSel) {
      const labGroups = styleCategories.map((c) => `<optgroup label="${esc(c.name)}">${styles.filter((s) => s.category === c.id).map((s) => `<option value="${esc(s.key || s.slug)}">${esc(s.name)} · ${esc(s.designLabel || '')}</option>`).join('')}</optgroup>`).join('');
      const studioGroup = studioDesigns.length ? `<optgroup label="Stitch Studio full pages (${studioDesigns.length})">${studioDesigns.map((s) => `<option value="studio:${esc(s.slug)}">${esc(s.name)} · ${esc(s.designFamily || 'Stitch Studio')}</option>`).join('')}</optgroup>` : '';
      presetSel.innerHTML = `<option value="custom">Custom</option>` + labGroups + studioGroup;
    }
    const fontOpts = V36_FONTS.map((f) => `<option value="${esc(f.name)}">${esc(f.name)}</option>`).join('');
    ['#ts-font-display', '#ts-font-body', '#ts-font-mono'].forEach((id) => { const el = $(id); if (el) el.innerHTML = fontOpts; });
    const btnSel = $('#ts-btn'); if (btnSel) btnSel.innerHTML = V36_BTN_LIST.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
    const patSel = $('#ts-pattern'); if (patSel) patSel.innerHTML = V36_PATTERN_LIST.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
    presetSel?.addEventListener('change', () => { if (presetSel.value === 'custom') { v36Ts.preset = 'custom'; v36Ts.presetName = 'Custom'; v36TsSyncControls(); v36TsStamp(); } else v36TsLoadPreset(presetSel.value); });
    [['#ts-bg', 'bg'], ['#ts-surface', 'surface'], ['#ts-ink', 'ink'], ['#ts-accent', 'accent'], ['#ts-accent2', 'accent2']].forEach(([id, key]) => $(id)?.addEventListener('input', (e) => { v36Ts[key] = v36Hex(e.target.value); v36Ts.preset = 'custom'; v36Ts.presetName = 'Custom'; const ps = $('#ts-preset'); if (ps) ps.value = 'custom'; v36TsStamp(); }));
    $('#ts-radius')?.addEventListener('input', (e) => { v36Ts.radius = parseInt(e.target.value, 10) || 0; const ro = $('#ts-radius-out'); if (ro) ro.textContent = `${v36Ts.radius}px`; v36Ts.preset = 'custom'; const ps = $('#ts-preset'); if (ps) ps.value = 'custom'; v36TsStamp(); });
    [['#ts-font-display', 'display'], ['#ts-font-body', 'body'], ['#ts-font-mono', 'mono'], ['#ts-btn', 'btn'], ['#ts-pattern', 'pattern']].forEach(([id, key]) => $(id)?.addEventListener('change', (e) => { v36Ts[key] = e.target.value; v36Ts.preset = 'custom'; v36Ts.presetName = 'Custom'; const ps = $('#ts-preset'); if (ps) ps.value = 'custom'; v36TsStamp(); }));
    $('#ts-mode')?.addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (!b) return; const mode = b.dataset.mode; v36Ts.mode = mode; if (mode === 'dark') { v36Ts.bg = '#0b0b12'; v36Ts.surface = '#15141d'; v36Ts.ink = '#f7f3ea'; } else { v36Ts.bg = '#f6f2e8'; v36Ts.surface = '#fffdf7'; v36Ts.ink = '#17141f'; } v36TsSyncControls(); v36TsStamp(); });
    const tsCopy = async (btn, text, msg) => { await copyAndFlash(btn, text, msg); v36TsToast(msg); };
    $('#ts-copy-css')?.addEventListener('click', (e) => { const tokens = v36TsTokens(); tsCopy(e.currentTarget, `/* Hackpack × HeySVGs — Theme Studio custom theme */\n:root {\n${v36DeclsBlock(tokens)}\n}\n\n/* Usage: add data-btn="${v36Ts.btn}" data-pattern="${v36Ts.pattern}" data-type="${v36FontSlug(v36Ts.display)}" to <body> (or wrapper) and include blocks.css / kit.css + signatures.css + pack-fonts.css. */`, 'CSS variables copied'); });
    $('#ts-copy-tailwind')?.addEventListener('click', (e) => tsCopy(e.currentTarget, v36TailwindTheme(v36TsTokens()), 'Tailwind v4 @theme copied'));
    $('#ts-copy-tailwind3')?.addEventListener('click', (e) => tsCopy(e.currentTarget, v36TailwindV3(v36TsTokens()), 'Tailwind v3 config copied'));
    $('#ts-copy-json')?.addEventListener('click', (e) => tsCopy(e.currentTarget, JSON.stringify({ ...v36Ts, tokens: v36TsTokens() }, null, 2), 'Theme JSON copied'));
    $('#ts-download')?.addEventListener('click', () => { const block = V36_BLOCKS.find((b) => b.id === 'starter-landing') || V36_BLOCKS[0]; if (!block) return; const synthetic = { slug: 'studio', name: `Custom theme (${v36Ts.mode})`, colors: { bg: v36Ts.bg, surface: v36Ts.surface, ink: v36Ts.ink, accent: v36Ts.accent, accent2: v36Ts.accent2, accent3: v36Ts.accent2 }, radius: `${v36Ts.radius}px`, fonts: { display: v36Ts.display, body: v36Ts.body, mono: v36Ts.mono }, btn: v36Ts.btn, pattern: v36Ts.pattern, typeSlug: v36FontSlug(v36Ts.display), tokens: {} }; const doc = v36BlockExport(block, synthetic).doc; triggerDownload(new Blob([doc], { type: 'text/html;charset=utf-8' }), `starter-landing-custom-${v36Ts.mode}.html`, 'Starter landing page downloaded'); v36TsToast('Starter .html downloaded'); });
    v36TsLoadPreset('linear-clean');
    // make sure initial preset select shows linear-clean
    if (presetSel) presetSel.value = 'linear-clean';

    initPaletteTool();
    initFaviconTool();
    initOgTool();
    initMockupTool();
  }

  // ── palette & contrast ───────────────────────────────────────────────────
  let v36PaletteData = null;
  function initPaletteTool() {
    const sel = $('#palette-select'); if (!sel) return;
    const builtin = Object.keys(V36_PALETTES);
    sel.innerHTML = `<optgroup label="Built-in palettes (${builtin.length})">${builtin.map((k) => `<option value="builtin:${esc(k)}">${esc(k[0].toUpperCase() + k.slice(1))}</option>`).join('')}</optgroup><optgroup label="UI style palettes (${styles.length})">${styles.map((s) => `<option value="style:${esc(s.slug)}">${esc(s.name)} · ${esc(s.designLabel || '')}</option>`).join('')}</optgroup>`;
    sel.value = 'builtin:indigo';
    const render = () => {
      const val = sel.value;
      let data;
      if (val.startsWith('builtin:')) {
        const name = val.slice(8); const p = V36_PALETTES[name] || {};
        const bg = p.surface || p.white || '#EEF2FF', surface = p.white || '#FFFFFF', ink = p.ink || '#1E1B4B', accent = p.primary || '#6366F1', accent2 = p.accent || '#FBBF24', accent3 = p.secondary || '#A5B4FC';
        const muted = v36Mix(ink, bg, 0.36);
        data = { name: name[0].toUpperCase() + name.slice(1), kind: 'Built-in palette', bg, surface, ink, accent, accent2, accent3, muted, palette: p };
      } else {
        const slug = val.slice(6); const s = styles.find((x) => x.slug === slug); if (!s) return;
        const c = s.colors || {}; const t = v36TokensForStyle(s);
        const bg = v36Hex(c.bg || s.pageBg || '#F6F2E8'), surface = v36Hex(c.surface || s.cardBg || '#FFFDF7'), ink = v36Hex(c.ink || '#17141F'), accent = v36Hex(c.accent || '#6C4DFF'), accent2 = v36Hex(c.accent2 || '#FF7A45'), accent3 = v36Hex(c.accent3 || c.accent2 || '#D7FF3F');
        const muted = v36Hex(c.muted || t['--k-muted'] || v36Mix(ink, bg, 0.36));
        data = { name: s.name, kind: `${s.designLabel || 'UI style'} · ${s.categoryLabel || ''}`, bg, surface, ink, accent, accent2, accent3, muted, palette: null };
      }
      v36PaletteData = data;
      const swatches = data.palette ? [['Primary', data.accent], ['Secondary', data.accent3], ['Accent', data.accent2], ['Surface', data.bg], ['Ink', data.ink], ['Deep', data.palette.deep || data.ink], ['Blush', data.palette.blush || data.accent2], ['White', data.surface]] : [['Background', data.bg], ['Surface', data.surface], ['Ink', data.ink], ['Accent', data.accent], ['Accent 2', data.accent2], ['Accent 3', data.accent3]];
      const prev = $('#palette-preview'); if (prev) prev.innerHTML = swatches.map(([n, hex]) => `<div class="p-swatch"><i style="background:${esc(hex)}"></i><b>${esc(n)}</b><span>${esc(hex.toUpperCase())}</span></div>`).join('');
      const onAccent = v36Lum(data.accent) > 0.5 ? '#0B0B0F' : '#FFFFFF';
      const pairs = [
        ['Ink on Background', 'Body text', data.ink, data.bg, 4.5],
        ['Ink on Surface', 'Card text', data.ink, data.surface, 4.5],
        ['Muted on Background', 'Secondary copy', data.muted, data.bg, 4.5],
        ['Accent on Background', 'Large accent text & links', data.accent, data.bg, 3.0],
        ['Button label on Accent', 'Primary button', onAccent, data.accent, 4.5],
        ['Accent 2 on Background', 'Secondary accent / icons', data.accent2, data.bg, 3.0],
      ];
      const cc = $('#contrast-card');
      if (cc) cc.innerHTML = pairs.map(([label, use, fg, bg, target]) => { const ratio = v36Contrast(fg, bg); const pass = ratio >= target; const largeOk = !pass && ratio >= 3; const cls = pass ? 'is-pass' : largeOk ? 'is-large' : 'is-fail'; const badge = pass ? `AA ${target >= 4.5 ? '✓' : 'large ✓'}` : largeOk ? 'Large only (3:1)' : 'Low contrast'; return `<div class="contrast-row"><span class="contrast-sample" style="background:${esc(bg)};color:${esc(fg)}">Aa</span><div class="contrast-meta"><b>${esc(label)}</b><span>${esc(use)} · ${esc(fg)} on ${esc(bg)}</span></div><span class="contrast-badge ${cls}">${ratio.toFixed(2)}:1 · ${badge}</span></div>`; }).join('');
    };
    sel.addEventListener('change', render); render();
    const ptoast = (msg) => { const el = $('#palette-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2400); };
    $('#palette-copy-css')?.addEventListener('click', async (e) => { if (!v36PaletteData) return; const d = v36PaletteData; const tokens = v36TokensFromDesign({ bg: d.bg, surface: d.surface, ink: d.ink, accent: d.accent, accent2: d.accent2, accent3: d.accent3, muted: d.muted, radius: 16, display: 'Bricolage Grotesque', body: 'DM Sans', mono: 'JetBrains Mono' }); await copyAndFlash(e.currentTarget, `/* ${d.name} — ${d.kind} */\n:root {\n${v36DeclsBlock(tokens)}\n}`, 'Palette CSS copied'); ptoast('CSS variables copied'); });
    $('#palette-copy-json')?.addEventListener('click', async (e) => { if (!v36PaletteData) return; const d = v36PaletteData; await copyAndFlash(e.currentTarget, JSON.stringify({ name: d.name, kind: d.kind, bg: d.bg, surface: d.surface, ink: d.ink, muted: d.muted, accent: d.accent, accent2: d.accent2, accent3: d.accent3, base: d.palette || null }, null, 2), 'Palette JSON copied'); ptoast('Palette JSON copied'); });
  }

  // ── favicon generator ────────────────────────────────────────────────────
  function initFaviconTool() {
    const canvas = $('#fav-canvas'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const draw = () => {
      const text = ($('#fav-text')?.value || 'H').slice(0, 2); const shape = $('#fav-shape')?.value || 'rounded';
      const bg = v36Hex($('#fav-bg')?.value || '#17141F'); const fg = v36Hex($('#fav-fg')?.value || '#D7FF3F');
      const S = 512; ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = bg; ctx.beginPath();
      if (shape === 'circle') ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
      else if (shape === 'square') ctx.rect(0, 0, S, S);
      else { const r = 112; ctx.moveTo(r, 0); ctx.arcTo(S, 0, S, S, r); ctx.arcTo(S, S, 0, S, r); ctx.arcTo(0, S, 0, 0, r); ctx.arcTo(0, 0, S, 0, r); ctx.closePath(); }
      ctx.fill();
      ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const emoji = /\p{Extended_Pictographic}/u.test(text);
      const size = text.length > 1 ? (emoji ? 250 : 230) : 300;
      ctx.font = `${emoji ? '' : '800 '}${size}px ${emoji ? '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif' : "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif"}`;
      ctx.fillText(text, S / 2, S / 2 + (emoji ? 8 : 18));
    };
    ['#fav-text', '#fav-shape', '#fav-bg', '#fav-fg'].forEach((id) => { const el = $(id); el?.addEventListener('input', draw); el?.addEventListener('change', draw); });
    document.fonts?.ready.then(draw);
    draw();
    const ftoast = (msg) => { const el = $('#fav-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2400); };
    $$('[data-fav-dl]').forEach((btn) => btn.addEventListener('click', () => { const size = parseInt(btn.dataset.favDl, 10) || 512; const tmp = document.createElement('canvas'); tmp.width = size; tmp.height = size; const c = tmp.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(canvas, 0, 0, size, size); tmp.toBlob((blob) => { if (blob) triggerDownload(blob, `favicon-${size}.png`, `favicon-${size}.png downloaded`); }, 'image/png'); ftoast(`PNG ${size}px downloaded`); }));
    $('#fav-download-svg')?.addEventListener('click', () => {
      const text = ($('#fav-text')?.value || 'H').slice(0, 2); const shape = $('#fav-shape')?.value || 'rounded'; const bg = v36Hex($('#fav-bg')?.value || '#17141F'); const fg = v36Hex($('#fav-fg')?.value || '#D7FF3F');
      const shapeSvg = shape === 'circle' ? `<circle cx="256" cy="256" r="256" fill="${bg}"/>` : shape === 'square' ? `<rect width="512" height="512" fill="${bg}"/>` : `<rect width="512" height="512" rx="112" fill="${bg}"/>`;
      const emoji = /\p{Extended_Pictographic}/u.test(text); const size = text.length > 1 ? (emoji ? 250 : 230) : 300;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${shapeSvg}<text x="256" y="${emoji ? 264 : 274}" text-anchor="middle" dominant-baseline="middle" font-family="${emoji ? 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif' : 'Arial, Helvetica, sans-serif'}" font-weight="800" font-size="${size}" fill="${fg}">${esc(text)}</text></svg>`;
      triggerDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'favicon.svg', 'favicon.svg downloaded'); ftoast('SVG favicon downloaded');
    });
    $('#fav-copy-link')?.addEventListener('click', async (e) => { await copyAndFlash(e.currentTarget, '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/favicon-180.png">', 'Favicon link tags copied'); ftoast('Link tags copied'); });
  }

  // ── OG / social card generator ───────────────────────────────────────────
  function initOgTool() {
    const canvas = $('#og-canvas'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const wrap = (text, maxW) => { const words = String(text || '').split(/\s+/).filter(Boolean); const lines = []; let line = ''; for (const w of words) { const test = line ? `${line} ${w}` : w; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; } if (line) lines.push(line); return lines; };
    const draw = () => {
      const W = 1200, H = 630; const bg = v36Hex($('#og-bg')?.value || '#F6F2E8'); const ink = v36Hex($('#og-ink')?.value || '#17141F'); const accent = v36Hex($('#og-accent')?.value || '#D7FF3F');
      const title = $('#og-title')?.value || ''; const sub = $('#og-sub')?.value || ''; const badge = ($('#og-badge')?.value || '').toUpperCase();
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      // dot grid
      ctx.fillStyle = injectAlpha(ink, 0.12); for (let y = 26; y < H; y += 34) for (let x = 26; x < W; x += 34) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill(); }
      // decorative accent card on the right
      ctx.save(); ctx.translate(1010, 360); ctx.rotate(0.12);
      ctx.fillStyle = accent; roundRectPath(ctx, -150, -150, 300, 300, 44); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = ink; ctx.stroke();
      ctx.fillStyle = ink; roundRectPath(ctx, -104, -76, 208, 140, 26); ctx.fill();
      ctx.fillStyle = accent; for (let i = 0; i < 4; i++) { roundRectPath(ctx, -78 + i * 44, -46, 26, 62 - (i % 2) * 18, 8); ctx.fill(); }
      ctx.restore();
      // badge pill
      ctx.font = '600 22px "JetBrains Mono", monospace'; ctx.textBaseline = 'middle';
      const bw = badge ? ctx.measureText(badge).width + 52 : 0;
      if (badge) { ctx.fillStyle = '#FFFDF7'; ctx.strokeStyle = ink; ctx.lineWidth = 4; roundRectPath(ctx, 64, 56, bw, 52, 26); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6C4DFF'; ctx.beginPath(); ctx.arc(90, 82, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = ink; ctx.fillText(badge, 108, 84); }
      // brand top right
      ctx.font = '800 32px "Bricolage Grotesque", sans-serif'; ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.fillText('hackpack', 64, H - 56); ctx.font = '600 20px "JetBrains Mono", monospace'; ctx.fillStyle = injectAlpha(ink, 0.6); ctx.fillText('/svg  ·  ui.djalokyt27.workers.dev', 228, H - 54);
      // title
      ctx.textAlign = 'left'; ctx.fillStyle = ink; let fs = 86; ctx.font = `800 ${fs}px "Bricolage Grotesque", sans-serif`;
      let lines = wrap(title, 690); if (lines.length > 3) { fs = 68; ctx.font = `800 ${fs}px "Bricolage Grotesque", sans-serif`; lines = wrap(title, 690).slice(0, 3); } else if (lines.length > 2) { fs = 74; ctx.font = `800 ${fs}px "Bricolage Grotesque", sans-serif`; lines = wrap(title, 690); }
      let y = 190; for (const line of lines) { ctx.fillText(line, 64, y); y += fs * 0.98; }
      // accent highlight bar under title
      ctx.fillStyle = accent; roundRectPath(ctx, 64, y - 18, Math.min(360, ctx.measureText(lines[lines.length - 1] || '').width + 20), 16, 8); ctx.fill();
      // subtitle
      ctx.fillStyle = injectAlpha(ink, 0.72); ctx.font = '500 28px "DM Sans", sans-serif'; const subLines = wrap(sub, 680).slice(0, 2); let sy = y + 34; for (const l of subLines) { ctx.fillText(l, 64, sy); sy += 38; }
    };
    function roundRectPath(c, x, y, w, h, r) { const rr = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + rr, y); c.arcTo(x + w, y, x + w, y + h, rr); c.arcTo(x + w, y + h, x, y + h, rr); c.arcTo(x, y + h, x, y, rr); c.arcTo(x, y, x + w, y, rr); c.closePath(); }
    function injectAlpha(hex, a) { const [r, g, b] = v36Rgb(hex); return `rgba(${r},${g},${b},${a})`; }
    let ogTimer = null;
    const schedule = () => { clearTimeout(ogTimer); ogTimer = setTimeout(draw, 80); };
    ['#og-title', '#og-sub', '#og-badge', '#og-bg', '#og-ink', '#og-accent'].forEach((id) => $(id)?.addEventListener('input', schedule));
    document.fonts?.ready.then(draw); Promise.all([document.fonts?.load('800 86px "Bricolage Grotesque"'), document.fonts?.load('500 28px "DM Sans"'), document.fonts?.load('600 22px "JetBrains Mono"')]).then(draw).catch(() => {});
    draw();
    const otoast = (msg) => { const el = $('#og-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2400); };
    $('#og-download')?.addEventListener('click', () => { canvas.toBlob((blob) => { if (blob) triggerDownload(blob, 'og-card.png', 'og-card.png (1200×630) downloaded'); }, 'image/png'); otoast('OG card PNG downloaded'); });
    $('#og-copy-meta')?.addEventListener('click', async (e) => { const title = ($('#og-title')?.value || '').replace(/"/g, '&quot;'); const sub = ($('#og-sub')?.value || '').replace(/"/g, '&quot;'); await copyAndFlash(e.currentTarget, `<meta property="og:title" content="${title}">\n<meta property="og:description" content="${sub}">\n<meta property="og:image" content="https://your-site.example/og-card.png">\n<meta property="og:type" content="website">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${title}">\n<meta name="twitter:description" content="${sub}">\n<meta name="twitter:image" content="https://your-site.example/og-card.png">`, 'OG meta tags copied'); otoast('Meta tags copied — replace your-site.example'); });
  }

  // ── device mockup composer ───────────────────────────────────────────────
  function initMockupTool() {
    const canvas = $('#mup-canvas'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const state = { img: null, device: 'browser', bg: '#f6f2e8', url: 'northstar.app', name: '' };
    function roundRect(c, x, y, w, h, r) { const rr = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + rr, y); c.arcTo(x + w, y, x + w, y + h, rr); c.arcTo(x + w, y + h, x, y + h, rr); c.arcTo(x, y + h, x, y, rr); c.arcTo(x, y, x + w, y, rr); c.closePath(); }
    function drawCover(img, x, y, w, h, r) { ctx.save(); roundRect(ctx, x, y, w, h, r); ctx.clip(); const s = Math.max(w / img.width, h / img.height); const iw = img.width * s, ih = img.height * s; ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); ctx.restore(); }
    function draw() {
      const W = 1200, H = 800; ctx.clearRect(0, 0, W, H); ctx.fillStyle = v36Hex(state.bg); ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(15,23,42,0.22)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
      if (state.device === 'browser') {
        ctx.fillStyle = '#ffffff'; roundRect(ctx, 90, 82, 1020, 636, 20); ctx.fill(); ctx.restore(); ctx.save();
        ctx.fillStyle = '#f1ede4'; roundRect(ctx, 90, 82, 1020, 56, 20); ctx.fill(); ctx.fillRect(90, 118, 1020, 20);
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(126, 110, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(152, 110, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(178, 110, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; roundRect(ctx, 330, 94, 480, 32, 16); ctx.fill(); ctx.fillStyle = '#6b6477'; ctx.font = '500 15px "DM Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(state.url || 'your-site.example', 570, 111);
        if (state.img) drawCover(state.img, 90, 138, 1020, 580, 0); else placeholder(90, 138, 1020, 580);
        ctx.strokeStyle = '#17141f'; ctx.lineWidth = 4; roundRect(ctx, 90, 82, 1020, 636, 20); ctx.stroke(); ctx.restore();
      } else if (state.device === 'phone') {
        ctx.fillStyle = '#17141f'; roundRect(ctx, 405, 36, 390, 728, 62); ctx.fill(); ctx.restore(); ctx.save();
        ctx.save(); roundRect(ctx, 421, 52, 358, 696, 46); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(421, 52, 358, 696); if (state.img) drawCover(state.img, 421, 52, 358, 696, 0); else placeholder(421, 52, 358, 696); ctx.restore();
        ctx.fillStyle = '#17141f'; roundRect(ctx, 532, 64, 136, 26, 13); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 3; roundRect(ctx, 421, 52, 358, 696, 46); ctx.stroke(); ctx.restore();
      } else if (state.device === 'tablet') {
        ctx.fillStyle = '#17141f'; roundRect(ctx, 270, 36, 660, 728, 46); ctx.fill(); ctx.restore(); ctx.save();
        ctx.save(); roundRect(ctx, 288, 54, 624, 692, 30); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(288, 54, 624, 692); if (state.img) drawCover(state.img, 288, 54, 624, 692, 0); else placeholder(288, 54, 624, 692); ctx.restore();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 3; roundRect(ctx, 288, 54, 624, 692, 30); ctx.stroke(); ctx.restore();
      } else {
        ctx.fillStyle = '#17141f'; roundRect(ctx, 190, 56, 820, 540, 22); ctx.fill(); ctx.restore(); ctx.save();
        ctx.save(); roundRect(ctx, 210, 76, 780, 500, 10); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(210, 76, 780, 500); if (state.img) drawCover(state.img, 210, 76, 780, 500, 0); else placeholder(210, 76, 780, 500); ctx.restore();
        ctx.fillStyle = '#d7d3c8'; roundRect(ctx, 118, 596, 964, 34, 6); ctx.fill(); ctx.fillStyle = '#b8b3a6'; roundRect(ctx, 520, 596, 160, 12, 6); ctx.fill(); ctx.restore();
      }
      if (!state.img) { ctx.fillStyle = 'rgba(23,20,31,0.55)'; ctx.font = '600 22px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; }
    }
    function placeholder(x, y, w, h) { ctx.fillStyle = '#f3eee3'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#e4ded0'; for (let i = 0; i < 3; i++) { roundRect(ctx, x + w * 0.12, y + h * (0.24 + i * 0.14), w * (0.7 - i * 0.12), 16, 8); ctx.fill(); } ctx.fillStyle = '#cbc3b3'; roundRect(ctx, x + w * 0.12, y + h * 0.7, w * 0.22, 42, 21); ctx.fill(); ctx.fillStyle = '#6b6477'; ctx.font = '600 20px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText('UPLOAD A SCREENSHOT', x + w / 2, y + h * 0.55); }
    function redraw() { draw(); if (!state.img) { ctx.fillStyle = 'rgba(23,20,31,0.55)'; ctx.font = '600 20px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText('Upload a screenshot to place it in the device', 600, 748); } }
    $('#mup-file')?.addEventListener('change', (e) => { const file = e.target.files && e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { const img = new Image(); img.onload = () => { state.img = img; redraw(); }; img.src = reader.result; }; reader.readAsDataURL(file); });
    $('#mup-device')?.addEventListener('change', (e) => { state.device = e.target.value; redraw(); });
    $('#mup-bg')?.addEventListener('input', (e) => { state.bg = e.target.value; redraw(); });
    $('#mup-url')?.addEventListener('input', (e) => { state.url = e.target.value; redraw(); });
    document.fonts?.ready.then(redraw); redraw();
    const mtoast = (msg) => { const el = $('#mup-toast'); if (!el) return; el.textContent = msg; el.classList.add('is-visible'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-visible'), 2400); };
    $('#mup-download')?.addEventListener('click', () => { canvas.toBlob((blob) => { if (blob) triggerDownload(blob, `mockup-${state.device}.png`, `mockup-${state.device}.png downloaded`); }, 'image/png'); mtoast('Mockup PNG downloaded'); });
  }

  // ── command palette (⌘K) ─────────────────────────────────────────────────
  let v36CmdList = []; let v36CmdActive = 0;
  function v36ScrollTo(sel) { const el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }
  function v36CloseCmd() { const d = $('#command-dialog'); if (d && d.open) d.close(); }
  function v36CmdOpen() {
    const d = $('#command-dialog'); const inp = $('#command-input'); if (!d) return;
    inp.value = ''; v36RenderCmd(''); if (!d.open) d.showModal(); document.documentElement.classList.add('modal-open'); setTimeout(() => inp.focus(), 30);
  }
  function v36BuildCommands() {
    const list = [];
    [['library', 'The pack — SVG library', '1,200 assets'], ['models', '3D models', '22 textured GLB'], ['styles', 'UI styles', '180 designs'], ['blocks', 'Blocks & starter templates', '18 sections'], ['fonts', 'Fonts & type pairings', '19 families'], ['hackathon', 'Hackathon Kit', 'playbook + templates'], ['tools', 'Toolkit — Theme Studio & generators', '5 tools'], ['agents', 'API + MCP', '12 tools · 229 resources'], ['edit', 'Editing guide', 'Figma · CSS · AI']].forEach(([id, label, sub]) => list.push({ group: 'Sections', label, sub, ico: '§', keys: `${label} ${sub} ${id}`, run: () => { v36CloseCmd(); v36ScrollTo(`#${id}`); } }));
    [['theme', 'Theme Studio — tune tokens & export CSS / Tailwind'], ['palette', 'Palette & contrast checker'], ['favicon', 'Favicon generator'], ['og', 'OG / social card generator'], ['mockup', 'Device screenshot mockup']].forEach(([id, label]) => list.push({ group: 'Tools', label, sub: 'Toolkit', ico: 'T', keys: label, run: () => { v36CloseCmd(); v36ActivateTool(id); v36ScrollTo('#tools'); } }));
    list.push({ group: 'Pages', label: `Font Library — preview ${fmt((catalog.webFonts && catalog.webFonts.count) || 3643)} free fonts`, sub: 'fonts.html', ico: 'Aa', keys: 'font library web fonts type tester preview typography fonts.html', run: () => { v36CloseCmd(); window.location.href = 'fonts.html'; } });
    V36_BLOCKS.forEach((b) => list.push({ group: 'Blocks', label: b.name, sub: b.category, ico: 'B', keys: `${b.name} ${b.category} ${b.desc} ${(b.tags || []).join(' ')}`, run: () => { v36CloseCmd(); v36SelectBlock(b.id); v36ScrollTo('#blocks'); } }));
    styles.forEach((s) => list.push({ group: 'UI styles', label: `${s.name} · ${s.designLabel || ''}`, sub: s.categoryLabel || s.category || '', ico: 'S', keys: styleHaystack(s), run: () => { v36CloseCmd(); openStylePreview(s.slug); } }));
    studioDesigns.forEach((s) => list.push({ group: 'Stitch Studio', label: `${s.name} — ${s.designFamily || 'full-page design'}`, sub: 'Open live preview', ico: '✦', keys: `${s.name} ${s.tagline} ${s.designFamily} ${s.category} Stitch Studio`, run: () => { v36CloseCmd(); openStudioPreview(s.slug); } }));
    models.forEach((m) => list.push({ group: '3D models', label: m.name, sub: m.categoryLabel || m.category || 'GLB', ico: '3D', keys: `${m.name} ${m.id} ${m.category} ${m.categoryLabel || ''} model`, run: () => { v36CloseCmd(); openModel(m.id); } }));
    V36_FONTS.forEach((f) => list.push({ group: 'Fonts', label: f.name, sub: f.role || '', ico: 'Aa', keys: `${f.name} ${f.role} ${f.weight} font`, run: () => { v36CloseCmd(); v36UseFontInStudio(f.name); } }));
    V36_HACKATHON.forEach((d) => list.push({ group: 'Hackathon Kit', label: d.title, sub: 'Copy template / open guide', ico: 'H', keys: `${d.title} ${d.desc} ${d.kind || ''}`, run: () => { v36CloseCmd(); window.open(d.file, '_blank', 'noopener'); } }));
    return list;
  }
  function v36RenderCmd(query) {
    const box = $('#command-results'); if (!box) return;
    const q = String(query || '').trim().toLowerCase(); const terms = q.split(/\s+/).filter(Boolean);
    let pool = v36BuildCommands();
    if (terms.length) {
      const scored = pool.map((it) => { const hay = `${it.label} ${it.sub} ${it.keys}`.toLowerCase(); let s = 0; for (const t of terms) { if (!hay.includes(t)) return null; if (it.label.toLowerCase().startsWith(t)) s += 4; else if (it.label.toLowerCase().includes(t)) s += 3; if (it.sub.toLowerCase().includes(t)) s += 1; s += 1; } return { it, s }; }).filter(Boolean);
      scored.sort((a, b) => b.s - a.s); pool = scored.map((x) => x.it);
    } else {
      const counts = {}; const seen = new Set();
      pool = pool.filter((it) => { const lim = it.group === 'Sections' ? 9 : it.group === 'Tools' ? 5 : it.group === 'Blocks' ? 6 : it.group === 'UI styles' ? 6 : it.group === 'Stitch Studio' ? 4 : it.group === '3D models' ? 4 : it.group === 'Fonts' ? 5 : 4; counts[it.group] = (counts[it.group] || 0) + 1; return counts[it.group] <= lim; });
      void seen;
    }
    const list = pool.slice(0, 45); v36CmdList = list; v36CmdActive = 0;
    if (!list.length) { box.innerHTML = `<div class="cmd-empty">No matches for “${esc(query)}”. Try “noir”, “hero”, “arcade”, “playfair”, “theme”.</div>`; return; }
    let html = ''; let last = '';
    list.forEach((it, i) => { if (it.group !== last) { html += `<div class="cmd-group-title">${esc(it.group)}</div>`; last = it.group; } html += `<button class="cmd-item${i === 0 ? ' is-active' : ''}" type="button" role="option" data-cmd-index="${i}"><span class="cmd-ico">${esc(it.ico)}</span><span>${esc(it.label)}</span><span class="cmd-sub">${esc(it.sub || '')}</span></button>`; });
    box.innerHTML = html;
  }
  function v36InitPalette() {
    const dlg = $('#command-dialog'); const inp = $('#command-input'); const box = $('#command-results'); if (!dlg || !inp || !box) return;
    $('#open-palette')?.addEventListener('click', v36CmdOpen);
    inp.addEventListener('input', () => v36RenderCmd(inp.value));
    inp.addEventListener('keydown', (e) => {
      if (!v36CmdList.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); v36CmdActive = (v36CmdActive + (e.key === 'ArrowDown' ? 1 : v36CmdList.length - 1)) % v36CmdList.length; $$('.cmd-item', box).forEach((el, i) => el.classList.toggle('is-active', i === v36CmdActive)); const act = box.querySelector('.cmd-item.is-active'); if (act) act.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { e.preventDefault(); const it = v36CmdList[v36CmdActive]; if (it) it.run(); }
    });
    box.addEventListener('mousemove', (e) => { const it = e.target.closest('[data-cmd-index]'); if (!it) return; v36CmdActive = parseInt(it.dataset.cmdIndex, 10) || 0; $$('.cmd-item', box).forEach((el, i) => el.classList.toggle('is-active', i === v36CmdActive)); });
    box.addEventListener('click', (e) => { const it = e.target.closest('[data-cmd-index]'); if (!it) return; const cmd = v36CmdList[parseInt(it.dataset.cmdIndex, 10)]; if (cmd) cmd.run(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) v36CloseCmd(); });
    dlg.addEventListener('close', () => { document.documentElement.classList.remove('modal-open'); });
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); const open = $('#command-dialog'); if (open && open.open) v36CloseCmd(); else v36CmdOpen(); }
    });
  }

  // ── SVG export formats + PNG + sprite sheet ──────────────────────────────
  function v36Pascal(id) { return String(id).replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(''); }
  function v36SvgDataUri(svg) { return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg).replace(/'/g, '%27').replace(/"/g, '%22')}`; }
  function v36ExportFormats(asset) {
    const svg = styledSvg(asset);
    const dataUri = v36SvgDataUri(svg);
    const jsx = v36SvgToJsxComponent(svg, v36Pascal(asset.id));
    return {
      jsx,
      vue: `<template>\n  ${svg}\n</template>\n`,
      datauri: dataUri,
      mask: `/* ${asset.name} — CSS mask icon */\n.icon-${asset.id} {\n  display: inline-block;\n  width: 1em;\n  height: 1em;\n  background-color: currentColor;\n  -webkit-mask: url("${dataUri}") center / contain no-repeat;\n  mask: url("${dataUri}") center / contain no-repeat;\n}`,
      img: `<img src="${asset.file}" alt="${asset.name}" width="${asset.width}" height="${asset.height}" loading="lazy">`,
      optimized: svg.replace(/<!--[\s\S]*?-->/g, '').replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim(),
    };
  }
  function v36DownloadPng(asset) {
    const svg = styledSvg(asset); const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }); const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const w = asset.width || img.naturalWidth || 512, h = asset.height || img.naturalHeight || 512;
      const scale = Math.min(2, 1600 / Math.max(w, h)); const cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
      const canvas = document.createElement('canvas'); canvas.width = cw; canvas.height = ch; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, cw, ch);
      canvas.toBlob((out) => { if (out) triggerDownload(out, `${asset.slug || asset.id}.png`, `${asset.name}.png downloaded (${cw}×${ch})`); URL.revokeObjectURL(url); }, 'image/png');
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast('Could not rasterise this SVG'); };
    img.src = url;
  }
  function v36SpriteData() {
    const list = visibleAssets().slice(0, 800);
    const symbols = list.map((a) => { const m = String(a.svg || '').match(/<svg[^>]*>([\s\S]*)<\/svg>/i); let inner = m ? m[1] : ''; inner = inner.replace(/<title[\s\S]*?<\/title>/gi, '').replace(/<desc[\s\S]*?<\/desc>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, ''); return `<symbol id="${a.id}" viewBox="${a.viewBox}">${inner}</symbol>`; }).join('\n');
    return { list, svg: `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${spriteAppHeader()}\n${symbols}\n</svg>` };
  }
  function spriteAppHeader() { return `<!-- Hackpack × HeySVGs icon sprite — generated on ui.djalokyt27.workers.dev. Usage: <svg width="24" height="24" aria-hidden="true"><use href="#icon-heart"></use></svg> -->`; }
  function v36UpdateSpriteActions() {
    const wrap = $('#sprite-actions'); if (!wrap) return;
    const isIcons = state.category === 'icons' || state.category === 'hp-icons';
    wrap.hidden = !isIcons || visibleAssets().length === 0;
  }
  function initAssetExports() {
    const exportRow = $('.export-row');
    exportRow?.addEventListener('click', async (e) => {
      if (currentKind !== 'asset' || !current) return;
      const fmtBtn = e.target.closest('[data-copy-format]'); const pngBtn = e.target.closest('[data-export-png]');
      if (pngBtn) { v36DownloadPng(current); return; }
      if (!fmtBtn) return;
      const fmt = fmtBtn.dataset.copyFormat; const out = v36ExportFormats(current)[fmt];
      if (out == null) return;
      const labels = { jsx: 'JSX component', vue: 'Vue SFC', datauri: 'data URI', mask: 'CSS mask', img: '<img> tag', optimized: 'minified SVG' };
      await copyAndFlash(fmtBtn, out, `${current.name} ${labels[fmt] || fmt} copied`);
    });
    $('#download-sprite')?.addEventListener('click', () => { const s = v36SpriteData(); if (!s.list.length) return; triggerDownload(new Blob([s.svg], { type: 'image/svg+xml;charset=utf-8' }), 'heysvgs-icon-sprite.svg', `Sprite with ${s.list.length} icons downloaded`); });
    $('#copy-sprite-usage')?.addEventListener('click', async (e) => { const s = v36SpriteData(); if (!s.list.length) return; const sample = s.list.slice(0, 4).map((a) => `<svg width="24" height="24" aria-hidden="true"><use href="#${a.id}"></use></svg>`).join('\n'); await copyAndFlash(e.currentTarget, `<!-- Include heysvgs-icon-sprite.svg once near the top of <body> (inline or via <object>/sprite loader), then: -->\n${sample}\n\n<!-- ${s.list.length} symbols in the sprite; icons inherit currentColor -->`, 'Sprite usage snippet copied'); });
  }

  // ── init new sections ────────────────────────────────────────────────────
  function initV36() {
    initBlocks();
    initFonts();
    $$('[data-fontlib-count]').forEach((el) => { el.textContent = fmt((catalog.webFonts && catalog.webFonts.count) || 3643); });
    initHackathon();
    initTools();
    v36InitPalette();
    initAssetExports();
    $('#sd-copy-tailwind')?.addEventListener('click', async (e) => { const s = styleBySlug.get(styleDialog.dataset.slug || ''); if (!s) return; const tokens = v36TokensForStyle(s); await copyAndFlash(e.currentTarget, v36TailwindTheme(tokens) + '\n\n' + v36TailwindV3(tokens), `${s.name} Tailwind theme copied`); });
    // delegated actions for global search chips
    document.addEventListener('click', (e) => {
      const blk = e.target.closest('[data-open-block]'); if (blk) { v36SelectBlock(blk.dataset.openBlock); v36ScrollTo('#blocks'); return; }
      const fnt = e.target.closest('[data-use-font]'); if (fnt && !fnt.closest('#fonts-grid')) { v36UseFontInStudio(fnt.dataset.useFont); return; }
    });
    // watch global search chip hooks (no-op placeholder for future)
    void searchGlobal;
  }

  // ── Boot ─────────────────────────────────────────────────────────────────
  buildCounts();
  buildIconGroups();
  buildThemeButtons();
  renderCategoryPills();
  renderSourcePills();
  renderStyles();
  renderStudio();
  mountHero();
  renderModels();
  setupAgentsSection();
  render();
  bindEvents();
  if (typeof initV36 === 'function') initV36();
})();
