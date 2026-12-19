// HeySVGs MCP core — transport-agnostic Model Context Protocol (JSON-RPC 2.0)
// handler shared by the stdio server (runtime/mcp-server.mjs) and the HTTP
// endpoint (/mcp in tools/serve.mjs and cloudflare/worker.mjs).
// Pure ES module: no Node or browser globals required.
//
//   const mcp = createMcpHandler({ catalog, loadText, loadBase64 });
//   const response = await mcp.handleRpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' });

export const SERVER_INFO = { name: 'heysvgs', title: 'HeySVGs', version: '3.6.0' };
export const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

export const INSTRUCTIONS = [
  'HeySVGs is a unified design-resource library: SVGs (1,200 animated/editable files in 16 categories, two collections, including 12 iPhone/Android/tablet/laptop/browser/watch/TV device mockups), UI themes (150 complete themed component labs in 12 categories such as OS & Device, SaaS, Editorial, Luxury, Playful, Dark & Neon, Minimal, Retro, Nature, Craft, Bold, Futurist, each with token CSS, live preview and agent brief), 10 Stitch Studio full-page designs, 18 theme-aware hackathon page blocks + starter landing, 22 ComfyUI-generated textured GLB 3D models, 19 OFL fonts with curated type pairings, and 16 guides including the Hackathon Kit (playbook + README, pitch, demo, submission, timeline, QA and AGENTS templates).',
  'Typical flow: list_resources → search_assets → get_svg / get_ui_theme / get_studio_design / get_block / get_3d_model → customize_svg when you need brand colours. For typography, use search_fonts + get_font over the 3,600+ family Web Font Library (Google Fonts, Fontsource, Fontshare, Font Library).',
  'SVGs: inline them to theme with CSS variables (--svg-* for HeySVGs, --hp-* and currentColor for Hackpack); <img src> works for default colours and plays CSS + SMIL motion.',
  'UI themes: use the six --k-* tokens with styles/kit.css + styles/kit.js.',
  '3D models: textured GLB (glTF 2.0 binary, Y-up, baked base-colour texture, generated in ComfyUI). Call get_3d_model with includeData:true to receive a base64 data URI.',
  'Every resource is also available as plain HTTP files (see endpoints in list_resources) and the full catalog is at /api.json.',
].join('\n');

/* ───────────────────────────── catalog helpers ───────────────────────────── */
const SVG_ORDER = ['primary', 'secondary', 'accent', 'ink', 'surface'];
const HP_ORDER = ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac'];

function normKey(raw) {
  const k = String(raw).trim().toLowerCase();
  const map = {
    '--svg-primary': 'primary', brand: 'primary', main: 'primary', '--svg-secondary': 'secondary', tint: 'secondary',
    '--svg-accent': 'accent', '--svg-ink': 'ink', outline: 'ink', '--svg-surface': 'surface', '--svg-speed': 'speed', duration: 'speed',
    '--hp-accent': 'accent', '--hp-accent-2': 'accent-2', accent2: 'accent-2', 'accent-2': 'accent-2',
    '--hp-accent-3': 'accent-3', accent3: 'accent-3', 'accent-3': 'accent-3', tertiary: 'tertiary',
    '--hp-ink': 'ink', '--hp-surface': 'surface', '--hp-sky': 'sky', '--hp-pink': 'pink', '--hp-yellow': 'yellow', '--hp-mint': 'mint', '--hp-lilac': 'lilac',
    color: 'color', currentcolor: 'color',
  };
  return map[k] || k;
}
function cleanVal(v) { return String(v).trim().replace(/^--[a-z0-9-]+:\s*/i, '').replace(/["'<>;{}]/g, '').trim(); }
function normalizeTokens(tokens) {
  const out = {};
  for (const [k, v] of Object.entries(tokens || {})) {
    if (v === undefined || v === null || v === '') continue;
    const key = normKey(k);
    if (!['primary', 'secondary', 'accent', 'accent-2', 'accent-3', 'tertiary', 'ink', 'surface', 'speed', 'color', 'sky', 'pink', 'yellow', 'mint', 'lilac'].includes(key)) continue;
    const val = cleanVal(v);
    if (val) out[key] = val;
  }
  return out;
}
function itemSystem(it) {
  if (it.collection !== 'hackpack') return 'svg';
  if ((it.hpTokens || []).length) return 'hp';
  if (it.usesColor) return 'color';
  return 'plain';
}
function hpFromPalette(pal, allowed) {
  const pick = (...keys) => keys.find((k) => allowed.has(k));
  const cand = { accent: pal.primary, 'accent-2': pal.accent, 'accent-3': pal.secondary, ink: pal.ink, surface: pal.surface, sky: pal.secondary, pink: pal.blush || pal.accent, yellow: pal.accent, mint: pal.secondary, lilac: pal.secondary };
  if (!allowed.has('accent')) { const t = pick('accent-2', 'accent-3', 'yellow', 'pink', 'sky', 'mint', 'lilac'); if (t) cand[t] = pal.primary; }
  const out = {};
  for (const k of HP_ORDER) if (allowed.has(k) && cand[k] !== undefined) out[k] = cand[k];
  return out;
}
function hpFromTokens(norm, allowed) {
  const pick = (...keys) => keys.find((k) => allowed.has(k));
  const out = {};
  const put = (k, v) => { if (k && v !== undefined) out[k] = v; };
  if (norm.primary !== undefined) put(pick('accent', 'accent-2', 'accent-3'), norm.primary);
  if (norm.secondary !== undefined) put(pick('accent-2', 'accent-3', 'accent'), norm.secondary);
  if (norm.tertiary !== undefined) put(pick('accent-3', 'accent-2'), norm.tertiary);
  for (const k of HP_ORDER) {
    if (norm[k] === undefined) continue;
    if (allowed.has(k)) out[k] = norm[k];
    else if (k === 'accent' && norm.primary === undefined) put(pick('accent-2', 'accent-3'), norm[k]);
  }
  return out;
}
function styleFromTokens(used, system) {
  const parts = [];
  if (system === 'svg') {
    for (const k of [...SVG_ORDER, 'speed']) if (used[k] !== undefined) parts.push(`--svg-${k}:${used[k]}`);
  } else if (system === 'hp') {
    for (const k of HP_ORDER) if (used[k] !== undefined) parts.push(`--hp-${k}:${used[k]}`);
    if (used.color !== undefined) parts.push(`color:${used.color}`);
  } else if (system === 'color' && used.color !== undefined) {
    parts.push(`color:${used.color}`);
  }
  return parts.join(';');
}
function customize(item, { tokens, palette, speed }) {
  const system = itemSystem(item);
  const norm = normalizeTokens(tokens || {});
  if (speed !== undefined && speed !== null && speed !== '') { const sp = normalizeTokens({ speed }).speed; if (sp !== undefined) norm.speed = sp; }
  const pal = palette ? item._palettes?.[String(palette).toLowerCase()] : null;
  const out = {};
  const usageNotes = [];
  if (system === 'svg') {
    const allowed = new Set([...(item.tokens || []), ...(item.motion === 'css' ? ['speed'] : [])]);
    const cand = pal ? { primary: pal.primary, secondary: pal.secondary, accent: pal.accent, ink: pal.ink, surface: pal.surface } : {};
    const merged = { ...cand, ...norm };
    for (const k of [...SVG_ORDER, 'speed']) if (allowed.has(k) && merged[k] !== undefined) out[k] = merged[k];
  } else if (system === 'hp') {
    const allowed = new Set(item.hpTokens || []);
    Object.assign(out, pal ? hpFromPalette(pal, allowed) : {}, hpFromTokens(norm, allowed));
    const c = norm.color ?? norm.primary ?? (pal ? pal.primary : undefined);
    if (item.usesColor && c !== undefined) out.color = c;
  } else if (system === 'color') {
    const c = norm.color ?? norm.accent ?? norm.primary ?? (pal ? pal.primary : undefined);
    if (c !== undefined) out.color = c;
  }
  const dropped = Object.keys(norm).filter((k) => !(k in out) && k !== 'speed');
  if (dropped.length) usageNotes.push(`Tokens not used by this asset were ignored: ${dropped.join(', ')}`);
  if (norm.speed !== undefined && system !== 'svg') usageNotes.push('--speed only applies to CSS-animated HeySVGs assets (Hackpack motion uses SMIL).');
  const style = styleFromTokens(out, system);
  let svg = item.svg;
  if (style) svg = svg.replace(/^<svg\b/, `<svg style="${style}"`);
  return { system, appliedTokens: out, style, svg, notes: usageNotes };
}

function stripSvg(it) {
  return { id: it.id, name: it.name, category: it.category, collection: it.collection, desc: it.desc, tags: it.tags, tokens: it.tokens || [], hpTokens: it.hpTokens || [], usesColor: !!it.usesColor, motion: it.motion, w: it.w, h: it.h, file: it.file, url: '/' + it.file, viewBox: it.viewBox };
}
function svgUsageHint(it) {
  const system = itemSystem(it);
  if (system === 'svg') return 'Inline the SVG and set CSS custom properties on the root or an ancestor: ' + [...(it.tokens || []).map((t) => `--svg-${t}`), ...(it.motion === 'css' ? ['--svg-speed'] : [])].join(', ') + '. <img src> works for default colours only.';
  if (system === 'hp') return 'Inline the SVG and set CSS custom properties: ' + [...(it.hpTokens || []).map((t) => `--hp-${t}`), ...(it.usesColor ? ['color'] : [])].join(', ') + '. SMIL motion plays inside <img> too.';
  if (system === 'color') return 'Inline the SVG and set CSS color (stroke is currentColor).';
  return 'Standalone SVG: works inline or as <img src>.';
}

function makeSearchHaystack(x, type) {
  if (type === 'svgs') return `${x.id} ${x.name} ${x.desc || ''} ${(x.tags || []).join(' ')} ${x.category} ${x.collection}`.toLowerCase();
  if (type === 'ui-themes') return `${x.slug} ${x.name} ${x.tagline} ${x.description || ''} ${x.product || ''} ${Object.values(x.fonts || {}).join(' ')} ${Object.values(x.tokens || {}).join(' ')}`.toLowerCase();
  if (type === '3d-models') return `${x.id} ${x.name} ${x.category} ${x.desc || ''} ${(x.tags || []).join(' ')} ${(x.materials || []).map((m) => m.name + ' ' + m.color).join(' ')}`.toLowerCase();
  if (type === 'studio') return `${x.slug} ${x.name} ${x.product || ''} ${x.category || ''} ${x.categoryLabel || ''} ${x.designFamily || ''} ${x.tagline || ''} ${x.fonts || ''} ${(x.palette || []).join(' ')}`.toLowerCase();
  if (type === 'fonts') return `${x.id} ${x.name} ${x.role} ${x.stack || ''}`.toLowerCase();
  if (type === 'blocks') return `${x.id} ${x.name} ${x.category || ''} ${x.desc || ''} ${(x.tags || []).join(' ')}`.toLowerCase();
  return `${x.id} ${x.title} ${x.file} ${x.kind || ''}`.toLowerCase();
}

/* ───────────────────────────── tools ───────────────────────────── */
const TOOL_DEFS = [
  {
    name: 'list_resources',
    description: 'Overview of the whole HeySVGs library: resource groups (SVGs, UI themes, Stitch Studio full-page designs, hackathon blocks, 3D models, fonts, guides), counts, token systems, palettes, endpoints and MCP capabilities. Call this first.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: 'List resources', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'search_assets',
    description: 'Search across SVGs, UI themes, Stitch Studio full-page designs, hackathon blocks, 3D models, fonts and guides. Free-text query matches ids, names, descriptions, tags, fonts and design families. Filter by type, category, collection or tags. Returns compact metadata; call get_svg / get_ui_theme / get_studio_design / get_block / get_3d_model for full content.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free-text search, e.g. "rocket", "dark card", "star", "neon button". Empty returns popular items in the selected type.' },
        type: { type: 'string', enum: ['all', 'svgs', 'ui-themes', 'studio', 'blocks', '3d-models', 'fonts', 'guides'], default: 'all', description: 'Resource type to search. Defaults to all.' },
        category: { type: 'string', description: 'SVG category slug (e.g. characters, buttons, icons, decor, hp-illustrations, hp-creatures), block category (e.g. Hero, Pricing, Auth) or 3D category (productivity, commerce, communication, lifestyle, devices, finance, symbols).' },
        collection: { type: 'string', enum: ['heysvgs', 'hackpack'], description: 'SVG collection filter.' },
        tags: { type: 'array', items: { type: 'string' }, description: 'Every tag must be present (case-insensitive).' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 12, description: 'Maximum number of results.' },
      },
      additionalProperties: false,
    },
    annotations: { title: 'Search assets', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_svg',
    description: 'Get one SVG asset by id: full metadata, token list, usage hint and the complete SVG source. Ids look like char-astro-coral, btn-arrow-violet, icon-heart, decor-wave-layers, hp-ill-launch-day, hp-anim-rocket-launch, hp-icon-alien.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Exact SVG asset id.' } }, required: ['id'], additionalProperties: false },
    annotations: { title: 'Get SVG asset', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'customize_svg',
    description: 'Return an SVG with brand tokens applied on its root <svg> (style="--svg-primary:#..;..." or "--hp-accent:#.." or "color:#.."). Token names are mapped automatically to the asset\'s system (HeySVGs --svg-*, Hackpack --hp-* / currentColor). Use a palette name for a quick re-theme, or pass explicit tokens. Works for all assets; only tokens the asset uses are emitted.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'SVG asset id.' },
        tokens: { type: 'object', description: 'Token overrides, e.g. {"primary":"#10B981","accent":"#FDE047"} or {"accent":"#6C4DFF","accent-2":"#FF7A45"} or {"color":"#E11D48"}. Also accepts "speed" (CSS-animated assets).', additionalProperties: { type: 'string' } },
        palette: { type: 'string', description: 'Optional built-in palette name: indigo, coral, mint, sun, sky, grape, lime, slate, rose, ocean, candy, forest, midnight, fire.' },
        speed: { type: 'number', minimum: 0.1, maximum: 10, description: 'Animation speed multiplier for CSS-animated assets (0.5 = twice as fast, 2 = half speed).' },
        includeSource: { type: 'boolean', default: true, description: 'Include the customized SVG source in the response (set false for metadata only).' },
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: { title: 'Customize SVG', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_ui_theme',
    description: 'Get one of the 150 UI theme labs: tokens (--k-* including typography vars), signature fonts (display/body/mono), button treatment, background pattern, layout design + variant, live demo page path, token CSS path, shared kit info and the full agent brief markdown.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Theme slug, e.g. neobrutalist, glass, terminal, kawaii, aurora, cyberpunk, swiss.' } }, required: ['slug'], additionalProperties: false },
    annotations: { title: 'Get UI theme', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_studio_design',
    description: 'Get one of the 10 Stitch Studio full-page UI designs crafted in Google Stitch and converted to self-contained responsive pages (broadsheet, obsidian-neon, noir-gold, gummy-bears, liquid-glass, pottery-studio, color-block, quiet-white, eight-bit, forest-mist): metadata, category, design family, tagline, fonts, palette, live page URL and thumbnail URL. Set includeHtml:true to receive the full standalone HTML source and CSS.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Studio design slug, e.g. broadsheet, noir-gold, liquid-glass, eight-bit, forest-mist.' }, includeHtml: { type: 'boolean', default: false, description: 'Include the complete standalone HTML page source.' } }, required: ['slug'], additionalProperties: false },
    annotations: { title: 'Get Stitch Studio design', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_block',
    description: 'Get one of the 18 copy-paste hackathon page blocks (navbar, hero, features, stats, pricing, testimonials, faq, cta, footer, contact, login, signup, dashboard, settings, chat-ai, 404, empty-state and the full starter-landing page): HTML markup, shared theme-aware blocks CSS and, when style is given, the UI style token CSS and data-style/data-btn/data-pattern/data-type attributes. Wrap in <div class="bk-scope" data-style="…" data-btn="…" data-pattern="…" data-type="…"> and include blocks/blocks.css + fonts.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Block id, e.g. hero, pricing, dashboard, starter-landing.' }, style: { type: 'string', description: 'Optional UI style slug (e.g. neo-brutalist, glass, noir-gold) to get matching token CSS and attributes.' }, includeCss: { type: 'boolean', default: true, description: 'Include the shared blocks/blocks.css source.' } }, required: ['id'], additionalProperties: false },
    annotations: { title: 'Get hackathon page block', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'search_fonts',
    description: 'Search the HeySVGs Web Font Library: 3,600+ unique free font families aggregated from four official catalogs (Google Fonts, Fontsource, Fontshare, Font Library; every family, no artificial cap). Free-text matches names, designers, categories, licences and sources. Filter by source, category, licence group or variable. Results are compact — call get_font for preview CSS URLs, embed code, source links, licence and an agent hand-off prompt. Live visual tester: https://ui.djalokyt27.workers.dev/fonts.html',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free-text search e.g. "inter", "serif", "display", "Playfair", "OFL", "blackletter".' },
        source: { type: 'string', enum: ['all', 'google', 'fontsource', 'fontshare', 'fontlibrary'], default: 'all', description: 'Filter families present in a specific catalog.' },
        category: { type: 'string', description: 'Font category: sans-serif, serif, display, handwriting, monospace, slab-serif, blackletter, icons, other.' },
        license: { type: 'string', description: 'Licence group (ofl, apache, mit, cc, gpl, free, other) or an exact licence such as "OFL-1.1".' },
        variable: { type: 'boolean', description: 'If true, return only variable fonts.' },
        sort: { type: 'string', enum: ['relevance', 'popular', 'name', 'newest'], default: 'relevance', description: 'Result order. Relevance combines the query score with Google Fonts popularity.' },
        limit: { type: 'integer', minimum: 1, maximum: 100, default: 24, description: 'Maximum results to return.' },
        offset: { type: 'integer', minimum: 0, default: 0, description: 'Pagination offset.' },
      },
      additionalProperties: false,
    },
    annotations: { title: 'Search web fonts', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_font',
    description: 'Get one Web Font Library family by id (or exact family name): full metadata (category, designers, weights, styles, subsets, variable, exact licence, all catalog sources with links + Font Library download), resolved family/weight/stack, direct preview CSS URLs (Google Fonts CSS2, Fontsource/jsDelivr, Fontshare CSS API or Font Library face CSS — real webfonts, metadata only), copy-ready HTML embed snippet, live tester URL (/fonts.html?font=<id>) and an agent hand-off prompt that tells a coding agent exactly which font to apply, where, how to load/self-host it and how to verify it. Options: context (hero, heading, body, button, nav, card, quote, logo, code, poster, article, pricing, landing), text, size, weight, track, theme, includePrompt.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Font id from search_fonts (e.g. inter, playfair-display, satoshi, 0xproto, orkney) or exact family name.' },
        context: { type: 'string', enum: ['hero', 'heading', 'body', 'button', 'nav', 'card', 'quote', 'logo', 'code', 'poster', 'article', 'pricing', 'landing'], default: 'hero', description: 'Role the font will play — shapes the agent prompt and preview URL.' },
        text: { type: 'string', description: 'Preview / starting copy to include in the hand-off prompt.' },
        weight: { type: 'integer', default: 400, description: 'Requested weight (resolved to the closest available weight).' },
        size: { type: 'integer', description: 'Desired font size in px (defaults to the context recommendation).' },
        track: { type: 'number', description: 'Letter-spacing in hundredths of an em (e.g. -2 = -0.02em).' },
        theme: { type: 'string', enum: ['light', 'dark'], default: 'light' },
        includePrompt: { type: 'boolean', default: true, description: 'Include the agent hand-off prompt (default true).' },
      },
      required: ['id'], additionalProperties: false,
    },
    annotations: { title: 'Get web font', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_3d_model',
    description: 'Get one of the 22 ComfyUI-generated, textured GLB 3D models (folder, rocket, cart, envelope, shield, lightbulb, bell, trophy, chat, gift, coffee, cloud, smartphone, laptop, headphones, gamepad, camera, smartwatch, creditcard, padlock, globe, crown): metadata (dimensions, triangles, vertices, materials, texture size, source, tags) and its file URL. Set includeData:true to also receive the model as a base64 data URI (data:model/gltf-binary;base64,...) that can be saved as a .glb file.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Model id, e.g. model-folder, model-rocket, model-smartphone, model-laptop, model-creditcard, model-crown.' }, includeData: { type: 'boolean', default: false, description: 'Include base64 GLB data (dataUri + base64).' } }, required: ['id'], additionalProperties: false },
    annotations: { title: 'Get 3D model', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'list_palettes',
    description: 'List the 14 built-in colour palettes (primary, secondary, accent, ink, surface, deep, blush, white) and the three token systems (HeySVGs --svg-*, Hackpack --hp-* / currentColor, UI theme --k-*).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: 'List palettes & tokens', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'get_guide',
    description: 'Read a documentation guide as markdown: readme, agents, llms-txt, mcp, agent-ui-guide, ui-styles, docs-readme, the Hackathon Kit & templates (hackathon-kit, hackathon-readme, hackathon-pitch, hackathon-demo, hackathon-submission, hackathon-timeline, hackathon-qa, hackathon-agents) — or a theme brief with "theme-<slug>" (e.g. theme-glass).',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Guide id (see list_resources) or theme-<slug>.' } }, required: ['id'], additionalProperties: false },
    annotations: { title: 'Get guide', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

const PROMPT_DEFS = [
  {
    name: 'use-svg',
    description: 'Guide an agent through picking and embedding a HeySVGs asset in a product.',
    arguments: [{ name: 'need', description: 'What the asset is for, e.g. "empty state for a billing page" or "rocket mascot for a launch hero".', required: true }],
  },
  {
    name: 'build-ui-theme',
    description: 'Guide an agent through building a page in one of the 150 UI theme labs.',
    arguments: [{ name: 'slug', description: 'Theme slug such as neobrutalist, glass, terminal, kawaii.', required: true }],
  },
  {
    name: 'use-3d-model',
    description: 'Guide an agent through using one of the 3D GLB models in a web page.',
    arguments: [{ name: 'id', description: 'Model id such as model-folder or model-rocket.', required: true }],
  },
];

const WEB_FONT_FALLBACK = {
  'sans-serif': "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif", 'serif': "Georgia, 'Times New Roman', serif",
  'slab-serif': "Rockwell, 'Roboto Slab', Georgia, serif", 'display': "'Bricolage Grotesque', Impact, system-ui, sans-serif",
  'handwriting': "'Segoe Script', 'Comic Sans MS', cursive", 'monospace': "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",
  'blackletter': "'Old English Text MT', Georgia, serif", 'icons': 'system-ui, sans-serif', 'other': "system-ui, -apple-system, 'Segoe UI', sans-serif",
};
const WEB_FONT_CONTEXTS = {
  hero: { label: 'Hero title', desc: 'Landing-page hero headline (H1)', size: 64, weight: 800, track: -2, apply: 'the landing-page hero H1 (and optionally the primary CTA label); keep body, labels and nav in a neutral sans.' },
  heading: { label: 'Section heading', desc: 'H2 / H3 title above a content block', size: 40, weight: 700, track: -1, apply: 'section H2/H3 headings; keep paragraphs and controls in the neutral sans.' },
  body: { label: 'Body copy', desc: 'Paragraphs and long-form reading text', size: 18, weight: 400, track: 0, apply: 'paragraphs and list body copy; keep headings, buttons and nav in a contrasting display/sans.' },
  button: { label: 'Button / CTA', desc: 'Primary action buttons and CTA labels', size: 18, weight: 700, track: 0, apply: 'all button labels and CTA links; keep headings and body in the neutral sans.' },
  nav: { label: 'Navigation & links', desc: 'Top navigation, menu items & wordmark', size: 16, weight: 600, track: 0, apply: 'the header/footer navigation links and wordmark; keep page content in the body font.' },
  card: { label: 'Card title + copy', desc: 'Feature / product card headings', size: 28, weight: 700, track: -1, apply: 'card titles; keep descriptions, buttons and navigation in the neutral sans.' },
  quote: { label: 'Pull quote / testimonial', desc: 'Large quotations and customer quotes', size: 32, weight: 500, track: 0, apply: 'blockquotes and testimonial quotes; keep citations, headings and UI in the neutral sans.' },
  logo: { label: 'Logo wordmark', desc: 'Brand wordmark / logotype text', size: 54, weight: 800, track: 2, apply: 'the logo wordmark / brand name only; keep navigation and page content in the neutral sans.' },
  code: { label: 'Code / terminal', desc: 'Code blocks, CLI snippets, developer UI', size: 16, weight: 400, track: 0, apply: 'code blocks, inline code and terminal output; keep prose, headings and buttons in the sans.' },
  poster: { label: 'Poster / event title', desc: 'Big poster, flyer or event display type', size: 68, weight: 800, track: 1, apply: 'the poster/event title; keep date, venue and small details in the neutral sans.' },
  article: { label: 'Editorial headline', desc: 'Magazine / article headline + deck', size: 48, weight: 800, track: -1, apply: 'the article headline and standfirst; keep byline, body and captions in a neutral sans or complementary text face.' },
  pricing: { label: 'Price / stat figure', desc: 'Pricing numbers, stats and plan headers', size: 56, weight: 800, track: -1, apply: 'price figures, big stats and plan names; keep labels and body copy in the neutral sans.' },
  landing: { label: 'Full landing page', desc: 'Apply across nav, hero, buttons & cards', size: 56, weight: 800, track: -1, apply: 'the nav wordmark, hero H1, section headings, CTA labels and card titles — a full landing-page type system; body copy may stay in a readable sans.' },
};
const WEB_FONT_SOURCE_LABEL = { google: 'Google Fonts', fontsource: 'Fontsource', fontshare: 'Fontshare', fontlibrary: 'Font Library' };
function webFontSource(entry, id) { return (entry.sources || []).find((s) => s.id === id); }
function webFontPreviewSource(entry) { return webFontSource(entry, entry.preview) || entry.sources[0]; }
function webFontStack(family, entry) { return `"${String(family).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}", ${WEB_FONT_FALLBACK[entry.category] || WEB_FONT_FALLBACK.other}`; }
function webFontAbs(url) { return /^https?:\/\//.test(url) ? url : 'https://fontlibrary.org' + url; }
function webFontResolve(entry, wanted) {
  const src = webFontPreviewSource(entry); const w = Number(wanted) || 400;
  if (src.id === 'fontlibrary') {
    const vars = (src.variants && src.variants.length ? src.variants : [[400, src.name]]).slice().sort((a, b) => a[0] - b[0]);
    const target = w >= 600 ? 700 : 400; let best = vars[0];
    for (const v of vars) if (Math.abs(v[0] - target) < Math.abs(best[0] - target)) best = v;
    return { family: best[1], weight: best[0], stack: webFontStack(best[1], entry), source: src };
  }
  const ws = (src.weights || entry.weights || [400]).filter(Number.isFinite); let best = ws[0] || 400;
  for (const x of ws) if (Math.abs(x - w) < Math.abs(best - w)) best = x;
  return { family: src.name, weight: best, stack: webFontStack(src.name, entry), source: src };
}
function webFontCssUrls(entry, weight) {
  const src = webFontPreviewSource(entry); const resolved = webFontResolve(entry, weight);
  if (src.id === 'google') {
    const fam = encodeURIComponent(src.name).replace(/%20/g, '+');
    const q = src.range ? `:wght@${src.range}` : ((src.weights || []).length ? `:wght@${src.weights.join(';')}` : '');
    return [`https://fonts.googleapis.com/css2?family=${fam}${q}&display=swap`];
  }
  if (src.id === 'fontsource') return [`https://cdn.jsdelivr.net/fontsource/css/${src.slug}@latest/${resolved.weight}.css`];
  if (src.id === 'fontshare') return [`https://api.fontshare.com/v2/css?f[]=${encodeURIComponent(src.slug)}@${(src.weights && src.weights.length ? src.weights : [400]).join(',')}&display=swap`];
  if (src.id === 'fontlibrary') return [`https://fontlibrary.org/face/${encodeURIComponent(src.slug)}`];
  return [];
}
function webFontEmbed(entry, weight) {
  const src = webFontPreviewSource(entry); const resolved = webFontResolve(entry, weight); const fallback = WEB_FONT_FALLBACK[entry.category] || WEB_FONT_FALLBACK.other;
  const cls = `font-${entry.id}`; const url = webFontCssUrls(entry, resolved.weight)[0] || '';
  let head = '';
  if (src.id === 'google') head = `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${url}">`;
  else head = `<link rel="stylesheet" href="${url}">`;
  const extra = src.id === 'fontsource' ? `\n<!-- Or with a bundler: npm install @fontsource/${src.slug} && import '@fontsource/${src.slug}/${resolved.weight}.css'; -->` : '';
  return `<!-- ${entry.name} · ${WEB_FONT_SOURCE_LABEL[src.id]} · ${entry.license} -->\n${head}\n<style>\n  .${cls} { font-family: ${webFontStack(resolved.family, entry)}; font-weight: ${resolved.weight}; }\n</style>${extra}`;
}
function webFontPrompt(entry, opts = {}) {
  const context = WEB_FONT_CONTEXTS[opts.context] ? opts.context : 'hero';
  const ctx = WEB_FONT_CONTEXTS[context]; const text = String(opts.text || 'Make something people remember.').trim();
  const size = Number(opts.size) || ctx.size; const wanted = Number(opts.weight) || ctx.weight; const track = Number.isFinite(Number(opts.track)) && opts.track !== undefined && opts.track !== null && opts.track !== '' ? Number(opts.track) : ctx.track;
  const theme = opts.theme === 'dark' ? 'dark' : 'light';
  const r = webFontResolve(entry, wanted); const src = webFontPreviewSource(entry);
  const nearby = r.weight !== wanted ? ` — closest available weight to requested ${wanted}` : '';
  const sources = entry.sources.map((s) => `${WEB_FONT_SOURCE_LABEL[s.id]} — ${s.page}`).join('; ');
  const weightsTxt = entry.weights.length > 1 ? `${entry.weights[0]}–${entry.weights[entry.weights.length - 1]} (${entry.weights.join(', ')})` : String(entry.weights[0]);
  const dl = src.id === 'fontlibrary' && src.download ? ` (download: ${webFontAbs(src.download)})` : '';
  return [
    'You are implementing a typography decision on a website. Use this exact font — do not substitute a lookalike, a system default or a different weight.',
    '', 'FONT DECISION',
    `- Family: ${entry.name} (HeySVGs font id: "${entry.id}")`,
    `- Source${entry.sources.length > 1 ? 's' : ''}: ${sources}`,
    `- Licence: ${entry.licenseName || entry.license} (${entry.license}) — respect attribution and redistribution terms; link to the source page.`,
    `- Classification: ${entry.category} · weights: ${weightsTxt} · ${entry.variable ? 'variable font' : 'static weights'} · styles: ${(entry.styles || ['normal']).join(', ')}.`,
    `- Designer(s): ${entry.designers && entry.designers.length ? entry.designers.join(', ') : 'see source page'}`,
    entry.blurb ? `- About: ${entry.blurb}` : null,
    `- Font Library preview: https://ui.djalokyt27.workers.dev/fonts.html?font=${encodeURIComponent(entry.id)}`,
    `- Agent API: if the HeySVGs MCP server is connected, call get_font({ id: "${entry.id}", context: "${context}" }); otherwise GET https://ui.djalokyt27.workers.dev/fonts/index.json and locate id "${entry.id}".`,
    '', 'WHAT I WANT',
    `- Role / context: ${ctx.label} — ${ctx.desc}.`,
    `- Apply "${entry.name}" to ${ctx.apply}`,
    `- Starting copy (use this exact text as the preview headline/paragraph): "${text}"`,
    `- Starting typography: ${size}px · weight ${r.weight}${nearby} · letter-spacing ${(track / 100).toFixed(2)}em · ${theme} theme.`,
    `- Font stack: ${webFontStack(r.family, entry)}`,
    '', 'HOW TO LOAD IT', '```html', webFontEmbed(entry, r.weight), '```',
    `- Production recommendation: self-host the font files from the source page (${src.page})${dl} using @font-face + font-display: swap, and preload only the primary weight. Do not alter the family name, rasterize text into images or re-host modified files under the same name.`,
    src.id === 'fontsource' ? `- Fontsource package: @fontsource/${src.slug} (weights: ${(src.weights || []).join(', ')}).` : null,
    '', 'IMPLEMENTATION CHECKLIST',
    `- Build the real section/page in the "${ctx.label}" context — not a swatch grid. Apply the font only to the elements above; keep the rest of the UI in a neutral sans.`,
    `- Confirm the webfont loads: document.fonts.check('${r.weight} 24px "${r.family}"') should be true; avoid a permanent fallback flash.`,
    '- Make it responsive with clamp()/fluid sizing from 360px to 1440px; check wrapping, line length, contrast, focus states and prefers-reduced-motion.',
    '- Keep the requested weight, size and tracking as the starting point; if accessibility or layout forces a change, state what and why.',
    '- Reply with: exact family + import used, files changed, fallback stack, verification steps and any follow-up typography notes.',
  ].filter((l) => l !== null && l !== undefined).join('\n').replace(/\n\n+/g, '\n\n');
}

/* ───────────────────────────── handler factory ───────────────────────────── */
export function createMcpHandler({ catalog, loadText, loadBase64 }) {
  const svgs = catalog.items || [];
  const themes = catalog.uiThemes || catalog.styles || [];
  const studio = catalog.studio || [];
  const blocks = catalog.blocks || [];
  const models = catalog.models3d || [];
  const fonts = catalog.fonts || [];
  const guides = catalog.guides || [];
  const palettes = catalog.palettes || {};
  const svgById = new Map(svgs.map((x) => [x.id, x]));
  const themeBySlug = new Map(themes.map((x) => [x.slug, x]));
  const studioBySlug = new Map(studio.map((x) => [x.slug, x]));
  const blockById = new Map(blocks.map((x) => [x.id, x]));
  const modelById = new Map(models.map((x) => [x.id, x]));
  const guideById = new Map(guides.map((x) => [x.id, x]));
  for (const it of svgs) Object.defineProperty(it, '_palettes', { value: palettes, enumerable: false, configurable: true });
  for (const m of models) Object.defineProperty(m, '_palettes', { value: palettes, enumerable: false, configurable: true });
  let webFontsPromise = null;
  const loadWebFonts = () => {
    if (!webFontsPromise) {
      webFontsPromise = (async () => {
        const raw = await loadText('fonts/index.json');
        const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (!Array.isArray(data.fonts) || !data.fonts.length) throw new Error('fonts/index.json has no fonts');
        return data;
      })().catch((e) => { webFontsPromise = null; throw e; });
    }
    return webFontsPromise;
  };

  const ok = (result) => ({ content: [{ type: 'text', text: typeof result === 'string' ? result : JSON.stringify(result, null, 2) }], ...(result && typeof result === 'object' && !Array.isArray(result) ? { structuredContent: result } : {}) });
  const fail = (message) => ({ content: [{ type: 'text', text: 'Error: ' + message }], isError: true });

  function overview() {
    const types = catalog.resourceTypes || [];
    return {
      name: catalog.name, version: catalog.version, description: catalog.description,
      counts: { ...(catalog.counts || {}), studioDesigns: studio.length },
      resourceTypes: types.map((r) => ({ id: r.id, name: r.name, count: r.count, description: r.description, browse: r.browse, endpoints: r.endpoints })),
      svgCategories: (catalog.categories || []).map((c) => ({ slug: c.slug, name: c.name, collection: c.collection, count: c.count })),
      collections: (catalog.collections || []).map((c) => ({ id: c.id, name: c.name, count: c.count })),
      tokens: catalog.tokens || {}, hpTokens: catalog.hpTokens || {}, themeTokens: catalog.themeTokens || {},
      palettes: Object.keys(palettes),
      styleCategories: (catalog.styleCategories || []).map((c) => ({ id: c.id, name: c.name, count: c.count })),
      uiThemes: themes.map((t) => ({ slug: t.slug, name: t.name, category: t.category, categoryLabel: t.categoryLabel, tagline: t.tagline, design: t.design, designLabel: t.designLabel, fonts: t.fonts, btn: t.btn, pattern: t.pattern })),
      studio: studio.map((t) => ({ slug: t.slug, name: t.name, product: t.product, category: t.category, categoryLabel: t.categoryLabel, designFamily: t.designFamily, tagline: t.tagline, fonts: t.fonts, page: '/' + t.url, thumb: '/' + t.thumb })),
      blocks: blocks.map((t) => ({ id: t.id, name: t.name, category: t.category, desc: t.desc })),
      models3d: models.map((m) => ({ id: m.id, name: m.name, category: m.category, triangles: m.triangles })),
      fonts: fonts.map((f) => ({ id: f.id, name: f.name, role: f.role })),
      webFonts: catalog.webFonts ? { count: catalog.webFonts.count, sourceEntries: catalog.webFonts.sourceEntries, sources: catalog.webFonts.sources, endpoint: '/fonts/index.json', page: '/fonts.html', mcpTools: ['search_fonts', 'get_font'] } : { count: (catalog.counts || {}).webFonts || 0, endpoint: '/fonts/index.json', page: '/fonts.html' },
      guides: guides.map((g) => ({ id: g.id, title: g.title, file: g.file })),
      endpoints: catalog.endpoints || {}, mcp: catalog.mcp || { tools: TOOL_DEFS.map((t) => t.name), prompts: PROMPT_DEFS.map((p) => p.name) },
      tips: [
        'Call search_assets with a query or category to discover ids, then get_svg / get_ui_theme / get_studio_design / get_block / get_3d_model.',
        'search_assets({ type: "studio" }) lists the 10 Stitch Studio full-page designs; get_studio_design({ slug }) returns the live page URL and optional HTML source.',
        'search_assets({ type: "blocks" }) lists the 18 copy-paste hackathon page blocks; get_block({ id, style }) returns HTML + CSS themed to any of the 150 UI styles.',
        `${(catalog.webFonts && catalog.webFonts.count) || (catalog.counts || {}).webFonts || '3,600+'} web-font families are searchable with search_fonts({ query, source?, category?, license?, variable? }); get_font({ id, context, text }) returns source links, real webfont CSS URLs, an embed snippet and an agent hand-off prompt. Live tester: /fonts.html`,
        'Use customize_svg to apply brand colours or a palette before embedding an SVG.',
        'Theme briefs are available through get_ui_theme (field: brief) or get_guide with "theme-<slug>".',
      ],
    };
  }

  function search(args = {}) {
    const type = args.type || 'all';
    const limit = Math.max(1, Math.min(50, Number.isFinite(args.limit) ? Math.floor(args.limit) : 12));
    const q = String(args.query || '').trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const tags = Array.isArray(args.tags) ? args.tags.map((t) => String(t).toLowerCase()) : [];
    const cat = args.category ? String(args.category).toLowerCase() : '';
    const col = args.collection ? String(args.collection).toLowerCase() : '';
    const rank = (x, hay, compact) => {
      let score = 0;
      if (!terms.length) return 0;
      for (const t of terms) {
        if (String(x.id || x.slug || '').toLowerCase().includes(t)) score += 5;
        if (String(x.name || x.title || '').toLowerCase().includes(t)) score += 4;
        if ((x.tags || []).some((tg) => String(tg).toLowerCase() === t)) score += 3;
        if (hay.includes(t)) score += 1; else return -1;
      }
      void compact;
      return score;
    };
    const collect = (list, t) => {
      let xs = list;
      if (t === 'svgs') {
        if (cat) xs = xs.filter((x) => x.category === cat);
        if (col) xs = xs.filter((x) => x.collection === col);
      }
      if (t === '3d-models' && cat) xs = xs.filter((x) => x.category === cat);
      if (t === 'blocks' && cat) xs = xs.filter((x) => String(x.category || '').toLowerCase() === cat || String(x.id || '').toLowerCase() === cat);
      if (tags.length) xs = xs.filter((x) => { const own = (x.tags || []).map((v) => String(v).toLowerCase()); return tags.every((tg) => own.includes(tg)); });
      if (terms.length) {
        const scored = [];
        for (const x of xs) { const hay = makeSearchHaystack(x, t); const s = rank(x, hay, true); if (s >= 0) scored.push([s, x]); }
        scored.sort((a, b) => b[0] - a[0]);
        xs = scored.map((s) => s[1]);
      }
      return xs;
    };
    const compact = {
      svgs: (x) => ({ type: 'svg', ...stripSvg(x) }),
      'ui-themes': (x) => ({ type: 'ui-theme', slug: x.slug, name: x.name, category: x.category, categoryLabel: x.categoryLabel, tagline: x.tagline, description: x.description, tokens: x.tokens, fonts: x.fonts, btn: x.btn, pattern: x.pattern, design: x.design, designLabel: x.designLabel, radius: x.radius, page: x.url, css: x.css, brief: x.brief }),
      studio: (x) => ({ type: 'studio-design', slug: x.slug, name: x.name, product: x.product, category: x.category, categoryLabel: x.categoryLabel, designFamily: x.designFamily, tagline: x.tagline, fonts: x.fonts, palette: x.palette, page: '/' + x.url, thumb: '/' + x.thumb }),
      blocks: (x) => ({ type: 'block', id: x.id, name: x.name, category: x.category, desc: x.desc, tags: x.tags || [], bytes: x.html.length, css: '/blocks/blocks.css', preview: '/blocks/index.json' }),
      '3d-models': (x) => ({ type: '3d-model', id: x.id, name: x.name, category: x.category, desc: x.desc, tags: x.tags, triangles: x.triangles, vertices: x.vertices, bounds: x.bounds, materials: x.materials, file: x.file, url: '/' + x.file, bytes: x.bytes }),
      fonts: (x) => ({ type: 'font', id: x.id, name: x.name, role: x.role, weight: x.weight, file: x.file, url: x.url, stack: x.stack }),
      guides: (x) => ({ type: 'guide', id: x.id, title: x.title, file: x.file, kind: x.kind, bytes: x.bytes }),
    };
    const pools = {
      svgs: collect(svgs, 'svgs'), 'ui-themes': collect(themes, 'ui-themes'), studio: collect(studio, 'studio'), blocks: collect(blocks, 'blocks'), '3d-models': collect(models, '3d-models'),
      fonts: collect(fonts, 'fonts'), guides: collect(guides, 'guides'),
    };
    const order = type === 'all' ? ['svgs', 'ui-themes', 'studio', 'blocks', '3d-models', 'fonts', 'guides'] : [type];
    if (type !== 'all' && !pools[type]) throw new Error(`Unknown type "${type}". Use one of: all, svgs, ui-themes, studio, blocks, 3d-models, fonts, guides.`);
    const totals = {}; for (const k of order) totals[k] = pools[k].length;
    const results = [];
    const cursors = {}; for (const k of order) cursors[k] = 0;
    if (type === 'all') {
      // fair round-robin across groups, but give SVG the larger share when queries are broad
      while (results.length < limit) {
        let progressed = false;
        for (const k of order) {
          if (results.length >= limit) break;
          if (cursors[k] < pools[k].length) { results.push(compact[k](pools[k][cursors[k]++])); progressed = true; }
        }
        if (!progressed) break;
      }
    } else {
      for (const x of pools[type].slice(0, limit)) results.push(compact[type](x));
    }
    return { query: q, type, totalMatches: totals, returned: results.length, results };
  }

  async function toolCall(name, args = {}) {
    switch (name) {
      case 'list_resources': return overview();
      case 'search_assets': return search(args);
      case 'get_svg': {
        if (!args.id) throw new Error('"id" is required.');
        const it = svgById.get(String(args.id));
        if (!it) throw new Error(`Unknown SVG id "${args.id}". Use search_assets to find ids.`);
        return { ...stripSvg(it), usage: svgUsageHint(it), svg: it.svg };
      }
      case 'customize_svg': {
        if (!args.id) throw new Error('"id" is required.');
        const it = svgById.get(String(args.id));
        if (!it) throw new Error(`Unknown SVG id "${args.id}". Use search_assets to find ids.`);
        if (args.palette && !palettes[String(args.palette).toLowerCase()]) throw new Error(`Unknown palette "${args.palette}". Available: ${Object.keys(palettes).join(', ')}`);
        const res = customize(it, args);
        const out = { id: it.id, name: it.name, system: res.system, appliedTokens: res.appliedTokens, style: res.style, notes: res.notes, usage: svgUsageHint(it), url: '/' + it.file };
        if (args.includeSource !== false) out.svg = res.svg;
        return out;
      }
      case 'get_ui_theme': {
        if (!args.slug) throw new Error('"slug" is required.');
        const t = themeBySlug.get(String(args.slug).toLowerCase());
        if (!t) throw new Error(`Unknown UI theme "${args.slug}". Available: ${themes.map((x) => x.slug).join(', ')}`);
        let brief = '';
        try { brief = await loadText(t.briefFile || t.brief); } catch (_) { brief = ''; }
        return {
          slug: t.slug, number: t.number, name: t.name, category: t.category, categoryLabel: t.categoryLabel, tagline: t.tagline, description: t.description, product: t.product, headline: t.headline, cta: t.cta,
          tokens: t.tokens, fonts: t.fonts, radius: t.radius, colors: t.colors || undefined, pageBg: t.pageBg, cardBg: t.cardBg, border: t.border, shadow: t.shadow,
          design: t.design, designLabel: t.designLabel, designVariant: t.designVariant, designDescription: t.designDescription, btn: t.btn, pattern: t.pattern, typeSlug: t.typeSlug,
          page: t.urlPath || '/' + t.file, css: '/' + t.css, briefFile: t.briefFile || t.brief,
          kit: catalog.endpoints?.stylesKit || ['/styles/kit.css', '/styles/kit.js', '/styles/site.css'],
          usage: 'Load styles/kit.css + styles/kit.js, set <body data-style="' + t.slug + '"> (or import ' + '/' + t.css + ') and use the .k-* component classes.',
          brief,
        };
      }
      case 'get_studio_design': {
        if (!args.slug) throw new Error('"slug" is required.');
        const x = studioBySlug.get(String(args.slug).toLowerCase());
        if (!x) throw new Error(`Unknown Stitch Studio design "${args.slug}". Available: ${studio.map((s) => s.slug).join(', ')}`);
        const out = {
          slug: x.slug, number: x.number, name: x.name, product: x.product, category: x.category, categoryLabel: x.categoryLabel, designFamily: x.designFamily, tagline: x.tagline, fonts: x.fonts, palette: x.palette,
          page: '/' + x.url, html: '/' + x.url, thumb: '/' + x.thumb, source: x.source || 'Google Stitch', bytes: x.bytes,
          usage: 'Open the page URL for the live responsive site (self-contained HTML + compiled style.css + local fonts/images). Set includeHtml:true for the standalone HTML source; asset URLs are relative to /studio/' + x.slug + '/.',
        };
        if (args.includeHtml) { try { out.htmlSource = await loadText(x.url); } catch (_) { out.htmlSource = ''; } }
        return out;
      }
      case 'get_block': {
        if (!args.id) throw new Error('"id" is required.');
        const id = String(args.id).toLowerCase();
        const b = blockById.get(id) || blocks.find((x) => String(x.id).toLowerCase() === id);
        if (!b) throw new Error(`Unknown block "${args.id}". Available: ${blocks.map((x) => x.id).join(', ')}`);
        let style = null; let tokensCss = ''; let attrs = 'data-btn="solid" data-pattern="none"';
        if (args.style) {
          style = themeBySlug.get(String(args.style).toLowerCase());
          if (!style) throw new Error(`Unknown UI style "${args.style}". Available: ${themes.map((x) => x.slug).join(', ')}`);
          const tk = style.tokens || {};
          tokensCss = `[data-style="${style.slug}"] { ${Object.entries(tk).filter(([k]) => k.startsWith('--k-')).map(([k, v]) => `${k}: ${v};`).join(' ')} }`;
          attrs = `data-style="${style.slug}" data-btn="${style.btn || 'solid'}" data-pattern="${style.pattern || 'none'}" data-type="${style.typeSlug || ''}"`;
        }
        const out = {
          id: b.id, name: b.name, category: b.category, desc: b.desc, tags: b.tags || [], html: b.html,
          style: style ? { slug: style.slug, name: style.name, category: style.category, categoryLabel: style.categoryLabel, fonts: style.fonts, btn: style.btn, pattern: style.pattern, typeSlug: style.typeSlug, page: '/' + style.url, tokens: style.tokens } : null,
          attributes: attrs, tokensCss: tokensCss || undefined,
          usage: `Wrap the HTML in <div class="bk-scope" ${attrs}>…</div>, include /blocks/blocks.css and /assets/fonts/pack-fonts.css (plus the token CSS when style is set). The block is responsive and theme-aware via --k-* tokens, data-btn, data-pattern and data-type.`,
          cssUrl: '/blocks/blocks.css', preview: '/blocks/index.json',
        };
        if (args.includeCss !== false) { try { out.css = await loadText('blocks/blocks.css'); } catch (_) { out.css = ''; } }
        return out;
      }
      case 'search_fonts': {
        const fc = await loadWebFonts();
        const all = fc.fonts || [];
        const q = String(args.query || '').trim().toLowerCase();
        const terms = q ? q.split(/\s+/).filter(Boolean) : [];
        const source = args.source && args.source !== 'all' ? String(args.source).toLowerCase() : '';
        const cat = args.category ? String(args.category).toLowerCase() : '';
        const lic = args.license ? String(args.license).toLowerCase() : '';
        const limit = Math.max(1, Math.min(100, Number.isFinite(args.limit) ? Math.floor(args.limit) : 24));
        const offset = Math.max(0, Number.isFinite(args.offset) ? Math.floor(args.offset) : 0);
        let xs = all.filter((f) => {
          if (source && !(f.sourceIds || []).includes(source)) return false;
          if (cat && f.category !== cat) return false;
          if (lic && f.licenseGroup !== lic && String(f.license).toLowerCase() !== lic) return false;
          if (args.variable === true && !f.variable) return false;
          if (terms.length) {
            const hay = `${f.name} ${f.id} ${f.category} ${f.license} ${f.licenseName || ''} ${(f.designers || []).join(' ')} ${(f.sourceIds || []).join(' ')} ${f.blurb || ''}`.toLowerCase();
            if (!terms.every((t) => hay.includes(t))) return false;
          }
          return true;
        });
        const sort = args.sort || (terms.length ? 'relevance' : 'popular');
        const score = (f) => {
          let s = 0; const nm = f.name.toLowerCase(); const id = f.id.toLowerCase();
          for (const t of terms) {
            if (nm === t || id === t) s += 100;
            else if (nm.startsWith(t) || id.startsWith(t)) s += 45;
            else if (nm.includes(t) || id.includes(t)) s += 28;
            else s += 8;
            if ((f.designers || []).some((d) => String(d).toLowerCase().includes(t))) s += 10;
            if (f.category === t || String(f.license).toLowerCase() === t || (f.sourceIds || []).includes(t)) s += 6;
          }
          return s;
        };
        if (sort === 'name') xs.sort((a, b) => a.name.localeCompare(b.name));
        else if (sort === 'newest') xs.sort((a, b) => String(b.added || '').localeCompare(String(a.added || '')) || a.name.localeCompare(b.name));
        else if (sort === 'relevance' && terms.length) xs.sort((a, b) => score(b) - score(a) || (a.popularity ?? 1e9) - (b.popularity ?? 1e9) || a.name.localeCompare(b.name));
        else xs.sort((a, b) => (a.popularity ?? 1e9) - (b.popularity ?? 1e9) || a.name.localeCompare(b.name));
        const matched = xs.length;
        const slice = xs.slice(offset, offset + limit);
        const results = slice.map((f) => {
          const src = webFontPreviewSource(f);
          return {
            type: 'web-font', id: f.id, name: f.name, category: f.category, license: f.license, licenseName: f.licenseName, licenseGroup: f.licenseGroup,
            variable: f.variable, weights: f.weights, styles: f.styles, preview: f.preview, sources: f.sourceIds, popularity: f.popularity,
            designers: f.designers, page: src.page, previewCssUrl: webFontCssUrls(f, 400)[0] || '',
          };
        });
        if (args.limit === undefined && args.offset === undefined) {
          // still paginated by default (24)
        }
        return {
          query: q, type: 'web-fonts', totalFamilies: all.length, matched, offset, limit, returned: results.length, hasMore: offset + results.length < matched,
          hints: 'Use get_font({ id, context, text }) for full source links, preview CSS URLs, embed snippet and an agent hand-off prompt. Or open /fonts.html?font=<id> to try it live.',
          results,
        };
      }
      case 'get_font': {
        if (!args.id) throw new Error('"id" is required. Use search_fonts to find a font id.');
        const fc = await loadWebFonts(); const all = fc.fonts || [];
        const want = String(args.id).toLowerCase();
        const f = all.find((x) => x.id.toLowerCase() === want) || all.find((x) => x.name.toLowerCase() === want);
        if (!f) throw new Error(`Unknown font "${args.id}". Use search_fonts({ query: "${args.id}" }) to find the id.`);
        const weight = Number.isFinite(Number(args.weight)) && Number(args.weight) > 0 ? Number(args.weight) : 400;
        const r = webFontResolve(f, weight);
        const src = webFontPreviewSource(f);
        const sources = (f.sources || []).map((s) => ({ ...s, ...(s.id === 'fontlibrary' && s.download ? { downloadUrl: webFontAbs(s.download) } : {}) }));
        const ctx = WEB_FONT_CONTEXTS[args.context] ? args.context : 'hero';
        const pageUrl = 'https://ui.djalokyt27.workers.dev/fonts.html?font=' + encodeURIComponent(f.id);
        const out = {
          ...f, sources, previewFamily: src.name,
          resolved: { family: r.family, weight: r.weight, weightRequested: weight, stack: r.stack, source: src.id },
          previewCssUrls: webFontCssUrls(f, r.weight),
          embed: webFontEmbed(f, r.weight),
          previewPage: src.page, testerUrl: pageUrl,
          usage: `Load the CSS URL(s) (or self-host from previewPage), use font-family: ${r.stack}, and apply the family to the role described in agentPrompt. Open ${pageUrl} for a live full-page preview. Fonts are not re-hosted by HeySVGs — metadata + official preview CSS only.`,
        };
        if (args.includePrompt !== false) out.agentPrompt = webFontPrompt(f, { context: ctx, text: args.text, weight, size: args.size, track: args.track, theme: args.theme });
        return out;
      }
      case 'get_3d_model': {
        if (!args.id) throw new Error('"id" is required.');
        const m = modelById.get(String(args.id));
        if (!m) throw new Error(`Unknown 3D model "${args.id}". Available: ${models.map((x) => x.id).join(', ')}`);
        const { _palettes, ...meta } = m; void _palettes;
        const out = { ...meta, url: '/' + m.file, mime: 'model/gltf-binary', usage: 'Load the .glb with three.js GLTFLoader, <model-viewer>, Babylon.js or any glTF 2.0 viewer. Y-up, baked base-colour texture, generated in ComfyUI (Qwen-Image 2.1 turnaround sheet → Pixal3D multi-view + TRELLIS.2 shape & texture).' };
        if (args.includeData) {
          const b64 = await loadBase64(m.file);
          out.base64 = b64; out.dataUri = 'data:model/gltf-binary;base64,' + b64;
        }
        return out;
      }
      case 'list_palettes': return { palettes, tokens: catalog.tokens || {}, hpTokens: catalog.hpTokens || {}, themeTokens: catalog.themeTokens || {} };
      case 'get_guide': {
        if (!args.id) throw new Error('"id" is required.');
        const id = String(args.id).toLowerCase();
        let g = guideById.get(id);
        if (!g && id.startsWith('theme-')) {
          const slug = id.slice(6); const t = themeBySlug.get(slug);
          if (t) g = { id: 'theme-' + slug, title: `${t.name} — UI theme brief`, file: t.briefFile || t.brief, kind: 'theme-brief' };
        }
        if (!g) throw new Error(`Unknown guide "${args.id}". Available: ${guides.map((x) => x.id).join(', ')}, theme-<slug>`);
        const content = await loadText(g.file);
        return { id: g.id, title: g.title, file: g.file, kind: g.kind, bytes: content.length, content };
      }
      default:
        throw Object.assign(new Error(`Unknown tool "${name}".`), { rpcCode: -32602 });
    }
  }

  /* ── resources ── */
  function resourceList() {
    const list = [{ uri: 'heysvgs://catalog', name: 'HeySVGs catalog overview', description: 'Counts, resource groups, tokens, palettes and endpoints.', mimeType: 'application/json' }];
    for (const t of themes) list.push({ uri: `heysvgs://theme/${t.slug}`, name: `${t.number ? String(t.number).padStart(2, '0') + ' · ' : ''}${t.name} — UI theme`, description: t.tagline, mimeType: 'text/markdown' });
    for (const x of studio) list.push({ uri: `heysvgs://studio/${x.slug}`, name: `${String(x.number || '').padStart(2, '0')} · ${x.name} — Stitch Studio full-page design`, description: x.tagline, mimeType: 'text/html' });
    for (const m of models) list.push({ uri: `heysvgs://model/${m.id}`, name: `${m.name} — 3D model (GLB)`, description: m.desc, mimeType: 'model/gltf-binary' });
    for (const g of guides) list.push({ uri: `heysvgs://guide/${g.id}`, name: g.title, description: g.file, mimeType: g.mime || 'text/markdown' });
    return list;
  }
  function resourceTemplates() {
    return [
      { uriTemplate: 'heysvgs://svg/{id}', name: 'SVG asset', description: 'Full SVG source for any asset id (use search_assets to find ids).', mimeType: 'image/svg+xml' },
      { uriTemplate: 'heysvgs://theme/{slug}', name: 'UI theme', description: 'UI theme tokens + agent brief markdown.', mimeType: 'application/json' },
      { uriTemplate: 'heysvgs://studio/{slug}', name: 'Stitch Studio design', description: 'Self-contained HTML page for a Stitch Studio full-page design.', mimeType: 'text/html' },
      { uriTemplate: 'heysvgs://font/{id}', name: 'Web font', description: 'Web Font Library family metadata, source links, preview CSS URLs, embed snippet and agent prompt JSON.', mimeType: 'application/json' },
      { uriTemplate: 'heysvgs://model/{id}', name: '3D model', description: 'GLB model as base64 blob.', mimeType: 'model/gltf-binary' },
      { uriTemplate: 'heysvgs://guide/{id}', name: 'Guide', description: 'Docs markdown (or theme-<slug>).', mimeType: 'text/markdown' },
    ];
  }
  async function resourceRead(uri) {
    if (!uri || typeof uri !== 'string') throw Object.assign(new Error('"uri" is required.'), { rpcCode: -32602 });
    if (uri === 'heysvgs://catalog') {
      return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(overview(), null, 2) }] };
    }
    let m;
    if ((m = uri.match(/^heysvgs:\/\/svg\/(.+)$/))) {
      const it = svgById.get(m[1]); if (!it) throw new Error(`Unknown SVG id "${m[1]}"`);
      return { contents: [{ uri, mimeType: 'image/svg+xml', text: it.svg }] };
    }
    if ((m = uri.match(/^heysvgs:\/\/theme\/(.+)$/))) {
      const t = themeBySlug.get(m[1].toLowerCase()); if (!t) throw new Error(`Unknown theme "${m[1]}"`);
      const res = await toolCall('get_ui_theme', { slug: t.slug });
      return { contents: [{ uri, mimeType: 'text/markdown', text: res.brief }, { uri: uri + '#tokens', mimeType: 'application/json', text: JSON.stringify({ slug: t.slug, tokens: t.tokens, fonts: t.fonts, radius: t.radius, page: res.page, css: res.css }, null, 2) }] };
    }
    if ((m = uri.match(/^heysvgs:\/\/studio\/(.+)$/))) {
      const x = studioBySlug.get(m[1].toLowerCase()); if (!x) throw new Error(`Unknown Stitch Studio design "${m[1]}"`);
      const html = await loadText(x.url);
      return { contents: [{ uri, mimeType: 'text/html', text: html }, { uri: uri + '#meta', mimeType: 'application/json', text: JSON.stringify({ slug: x.slug, name: x.name, category: x.category, designFamily: x.designFamily, fonts: x.fonts, palette: x.palette, page: '/' + x.url, thumb: '/' + x.thumb }, null, 2) }] };
    }
    if ((m = uri.match(/^heysvgs:\/\/font\/(.+)$/))) {
      const f = await toolCall('get_font', { id: decodeURIComponent(m[1]) });
      return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(f, null, 2) }] };
    }
    if ((m = uri.match(/^heysvgs:\/\/model\/(.+)$/))) {
      const mod = modelById.get(m[1]); if (!mod) throw new Error(`Unknown 3D model "${m[1]}"`);
      const b64 = await loadBase64(mod.file);
      return { contents: [{ uri, mimeType: 'model/gltf-binary', blob: b64 }] };
    }
    if ((m = uri.match(/^heysvgs:\/\/guide\/(.+)$/))) {
      const g = await toolCall('get_guide', { id: m[1] });
      return { contents: [{ uri, mimeType: 'text/markdown', text: g.content }] };
    }
    throw Object.assign(new Error(`Unknown resource uri "${uri}".`), { rpcCode: -32002 });
  }

  /* ── prompts ── */
  function promptList() { return PROMPT_DEFS; }
  async function promptGet(name, args = {}) {
    if (name === 'use-svg') {
      if (!args.need) throw new Error('"need" argument is required.');
      const text = `Find the best HeySVGs asset for this need: "${args.need}".\n\n1. Call search_assets({ query: "...", type: "svgs", limit: 8 }) and pick 1-3 candidates (prefer existing assets over inventing new ones).\n2. Call get_svg({ id }) — for Hackpack assets (ids starting with hp-), the SVG has named data-layer groups and --hp-* tokens; HeySVGs assets use --svg-* tokens.\n3. If brand colours are needed, call customize_svg({ id, tokens: {...} }) or pass a palette name, then inline the returned SVG.\n4. Use <img src="/svg/..."> only for default colours; inline the SVG when applying tokens. Keep viewBox, title, desc and ids intact.\n5. Mention which asset ids you used and why.`;
      return { description: 'Use a HeySVGs asset in a product', messages: [{ role: 'user', content: { type: 'text', text } }] };
    }
    if (name === 'build-ui-theme') {
      if (!args.slug) throw new Error('"slug" argument is required.');
      const text = `Build a page in the "${args.slug}" UI theme from HeySVGs.\n\n1. Call get_ui_theme({ slug: "${args.slug}" }) and read its tokens and brief carefully.\n2. Load styles/kit.css + styles/kit.js and set the six --k-* tokens on <body data-style="${args.slug}"> (or link /themes/${args.slug}.css).\n3. Use the .k-* component classes (k-btn, k-input, k-toggle, k-card, k-tabs, k-pill, k-alert, k-progress, ...) and the bundled fonts (Bricolage Grotesque, DM Sans, JetBrains Mono).\n4. Pair with SVGs: Hackpack icons via CSS color; Hackpack scenes/creatures via --hp-* variables mapped to the same palette; HeySVGs assets via --svg-* tokens.\n5. Follow the brief's rules and avoid-list; verify contrast, focus rings and prefers-reduced-motion.`;
      return { description: `Build a page in the ${args.slug} UI theme`, messages: [{ role: 'user', content: { type: 'text', text } }] };
    }
    if (name === 'use-3d-model') {
      if (!args.id) throw new Error('"id" argument is required.');
      const text = `Use the 3D model "${args.id}" from HeySVGs in a web page.\n\n1. Call get_3d_model({ id: "${args.id}" }) for metadata (dimensions, triangles, materials). Pass includeData:true if you need the GLB bytes as base64 / data URI.\n2. In three.js: const loader = new GLTFLoader(); loader.load('/models3d/${args.id}.glb', (gltf) => scene.add(gltf.scene)); add lights (e.g. hemisphere + directional) and slow Y rotation.\n3. Or use <model-viewer src="/models3d/${args.id}.glb" camera-controls auto-rotate></model-viewer>.\n4. The models are Y-up, textured (baked base-colour texture, glTF 2.0), roughly 1 unit across; rotate slowly (0.2–0.5 rad/s) and add soft studio lighting.`;
      return { description: `Use the ${args.id} 3D model`, messages: [{ role: 'user', content: { type: 'text', text } }] };
    }
    throw Object.assign(new Error(`Unknown prompt "${name}".`), { rpcCode: -32602 });
  }

  /* ── JSON-RPC dispatch ── */
  async function handleSingle(msg) {
    const hasId = msg && typeof msg === 'object' && 'id' in msg && msg.id !== undefined;
    const id = hasId ? msg.id : null;
    const isNotification = !hasId;
    if (!msg || typeof msg !== 'object' || Array.isArray(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
      return hasId || msg === undefined ? { jsonrpc: '2.0', id, error: { code: -32600, message: 'Invalid Request' } } : null;
    }
    const reply = (result) => (isNotification ? null : { jsonrpc: '2.0', id, result });
    const errorReply = (code, message, data) => (isNotification ? null : { jsonrpc: '2.0', id, error: data !== undefined ? { code, message, data } : { code, message } });
    const { method, params } = msg;
    try {
      switch (method) {
        case 'initialize': {
          const requested = params && params.protocolVersion;
          const protocolVersion = PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0];
          return reply({
            protocolVersion,
            capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false }, prompts: { listChanged: false }, logging: {} },
            serverInfo: { ...SERVER_INFO, version: catalog.version || SERVER_INFO.version },
            instructions: INSTRUCTIONS,
          });
        }
        case 'ping': return reply({});
        case 'notifications/initialized': case 'notifications/cancelled': case 'notifications/roots/list_changed': return null;
        case 'tools/list': return reply({ tools: TOOL_DEFS });
        case 'tools/call': {
          const name = params && params.name;
          const args = (params && params.arguments) || {};
          if (!name || typeof name !== 'string') return errorReply(-32602, 'Invalid params: "name" is required.');
          if (!TOOL_DEFS.some((t) => t.name === name)) return errorReply(-32602, `Unknown tool "${name}".`);
          try {
            const result = await toolCall(name, args);
            return reply(ok(result));
          } catch (err) {
            if (err && err.rpcCode) return errorReply(err.rpcCode, err.message);
            return reply(fail(err && err.message ? err.message : String(err)));
          }
        }
        case 'resources/list': return reply({ resources: resourceList() });
        case 'resources/templates/list': return reply({ resourceTemplates: resourceTemplates() });
        case 'resources/read': {
          try {
            return reply(await resourceRead(params && params.uri));
          } catch (err) {
            return errorReply(err && err.rpcCode ? err.rpcCode : -32602, err && err.message ? err.message : String(err));
          }
        }
        case 'prompts/list': return reply({ prompts: promptList() });
        case 'prompts/get': {
          try {
            if (!params || !params.name) throw Object.assign(new Error('"name" is required.'), { rpcCode: -32602 });
            return reply(await promptGet(params.name, params.arguments || {}));
          } catch (err) {
            return errorReply(err && err.rpcCode ? err.rpcCode : -32602, err && err.message ? err.message : String(err));
          }
        }
        case 'logging/setLevel': return reply({});
        default:
          return errorReply(-32601, `Method not found: ${method}`);
      }
    } catch (err) {
      return errorReply(-32603, 'Internal error', err && err.message ? err.message : String(err));
    }
  }

  return {
    serverInfo: SERVER_INFO,
    tools: TOOL_DEFS,
    prompts: PROMPT_DEFS,
    /** Handles a single JSON-RPC message or a batch. Returns response object/array, or null for notifications. */
    async handleRpc(msg) {
      if (Array.isArray(msg)) {
        if (!msg.length) return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request: empty batch' } };
        const out = [];
        for (const m of msg) { const r = await handleSingle(m); if (r) out.push(r); }
        return out.length ? out : null;
      }
      return handleSingle(msg);
    },
    info() {
      return {
        name: SERVER_INFO.name, title: SERVER_INFO.title, version: catalog.version || SERVER_INFO.version, description: catalog.description,
        transport: { http: { method: 'POST', contentType: 'application/json', protocol: 'JSON-RPC 2.0 (MCP Streamable HTTP compatible)' }, stdio: 'node runtime/mcp-server.mjs' },
        protocolVersions: PROTOCOL_VERSIONS,
        tools: TOOL_DEFS.map((t) => ({ name: t.name, description: t.description })),
        resources: resourceList().length, resourceTemplates: resourceTemplates().map((r) => r.uriTemplate),
        prompts: PROMPT_DEFS.map((p) => p.name),
        docs: '/docs/MCP.md',
      };
    },
  };
}

export const toolDefinitions = TOOL_DEFS;
