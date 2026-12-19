#!/usr/bin/env node
// HeySVGs bundle build (v3):
//   SVGs (HeySVGs + imported Hackpack collection) → validated + written to svg/
//   UI Themes (150 styles across 12 categories) → styles/, themes/*.css, docs/
//   3D Models (ComfyUI-generated textured GLBs in models3d/) → validated + indexed
//   Unified catalog → svg/index.json, ui-themes.json, models-3d.json, openapi.json, api.json
//   Gallery data → preview/inline-data.js · Pack zip → heysvgs-pack.zip
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll, CATEGORIES } from './gen/all.mjs';
import { loadComfyModels } from './comfy/models.mjs';
import { validateSvg } from './lib/validate.mjs';
import { PALETTES } from './lib/core.mjs';
import { syncHackpackResources, loadStyleRecords, STYLE_CATEGORIES } from './lib/hackpack-resources.mjs';
import { extendedStyleVars } from '../hackpack-full/scripts/lib/style-css.mjs';
import { signatureFor, signatureVars, fontSlug, PACK_FONT_META } from '../hackpack-full/scripts/lib/style-signatures.mjs';
import { BLOCKS } from '../blocks/blocks.mjs';
import { createZip, zipEntries } from './lib/zip.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgRoot = path.join(root, 'svg');
const previewRoot = path.join(root, 'preview');

const VERSION = '3.6.0';

function fail(msg) {
  console.error(`\n✖ BUILD FAILED\n${msg}\n`);
  process.exit(1);
}

const t0 = Date.now();
let items;
try {
  items = buildAll();
} catch (err) {
  fail(err.stack || String(err));
}

// Normalise very small canvases so downloaded SVGs are usable and visually consistent.
for (const it of items) {
  const maxDim = Math.max(Number(it.w) || 0, Number(it.h) || 0);
  const minDim = Math.min(Number(it.w) || 0, Number(it.h) || 0);
  const isStandardIcon = Number(it.w) === 24 && Number(it.h) === 24;
  let factor = 0;
  if (!isStandardIcon && minDim > 0 && minDim < 80) factor = 120 / minDim;
  else if (!isStandardIcon && maxDim > 0 && maxDim < 121) factor = 120 / maxDim;
  if (factor) {
    it.w = Math.round((Number(it.w) || 0) * factor);
    it.h = Math.round((Number(it.h) || 0) * factor);
    it.svg = String(it.svg)
      .replace(/width="\d+(?:\.\d+)?"/, `width="${it.w}"`)
      .replace(/height="\d+(?:\.\d+)?"/, `height="${it.h}"`);
  }

  // Enlarge SVGs whose artwork occupies only a tiny corner of a large canvas.
  const vb = String(it.svg).match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  if (vb) {
    const vw = parseFloat(vb[1]);
    const vh = parseFloat(vb[2]);
    if (vw >= 120 && vh >= 120) {
      const scrubbed = String(it.svg).replace(/<defs>.*?<\/defs>/gs, '').replace(/<style>.*?<\/style>/gs, '').replace(/filter="[^"]*"/g, '').replace(/viewBox="[^"]*"/g, '').replace(/width="\d+(?:\.\d+)?"/g, '').replace(/height="\d+(?:\.\d+)?"/g, '').replace(/xmlns="[^"]*"/g, '').replace(/var\([^)]*\)/g, '').replace(/#[0-9A-Fa-f]{3,8}/g, '');
      const nums = [...scrubbed.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => parseFloat(m[0]));
      const maxCoord = nums.length ? Math.max(...nums) : 0;
      if (!isStandardIcon && maxCoord > 0 && maxCoord <= 48) {
        it.svg = String(it.svg).replace(/viewBox="0 0 [^"]*"/, 'viewBox="0 0 24 24"');
        it.viewBox = '0 0 24 24';
      }
    }
  }
}

// ---- integrity checks (SVGs) --------------------------------------------
const seen = new Set();
const errors = [];
for (const it of items) {
  if (seen.has(it.id)) errors.push(`duplicate item id: ${it.id}`);
  seen.add(it.id);
  if (!/^[a-z0-9-]+$/.test(it.id)) errors.push(`invalid id: ${it.id}`);
  errors.push(...validateSvg(it.svg, it.id));
  for (const tok of it.tokens || []) {
    if (!it.svg.includes(`--svg-${tok}`)) errors.push(`[${it.id}] token "${tok}" declared but not used`);
  }
  const used = [...new Set([...it.svg.matchAll(/var\(--svg-([a-z0-9-]+)/g)].map((m) => m[1]))];
  const declared = new Set(['speed', ...(it.tokens || [])]);
  for (const u of used) if (!declared.has(u)) errors.push(`[${it.id}] uses undeclared token --svg-${u}`);
  if (it.collection === 'hackpack') {
    const usedHp = new Set([...it.svg.matchAll(/var\(--hp-([a-z0-9-]+)/g)].map((m) => m[1]).filter((t) => !t.startsWith('font-')));
    for (const tok of it.hpTokens || []) if (!usedHp.has(tok)) errors.push(`[${it.id}] hp token "${tok}" declared but not used`);
    for (const u of usedHp) if (!(it.hpTokens || []).includes(u)) errors.push(`[${it.id}] uses undeclared hp token --hp-${u}`);
  }
}
if (errors.length) fail(errors.slice(0, 40).join('\n') + (errors.length > 40 ? `\n… and ${errors.length - 40} more` : ''));

// ---- write SVG files -------------------------------------------------
fs.rmSync(svgRoot, { recursive: true, force: true });
const catOrder = new Map(CATEGORIES.map((c, i) => [c.slug, i]));
function qualityScore(it) {
  let s = 0;
  if (it.collection === 'hackpack') s += 20;
  if ((it.layers || []).length) s += 25;
  s += (it.tokens || []).length * 3 + (it.hpTokens || []).length * 3;
  if ((it.desc || '').length > 40) s += 10;
  if ((it.tags || []).length > 3) s += 5;
  if (it.motion && it.motion !== 'none') s += 5;
  if (it.w * it.h >= 10000) s += 10;
  if (it.category === 'illustrations') s += 30;
  if (it.category === 'characters') s += 25;
  if (it.category === 'badges') s += 20;
  if (it.category === 'decor') s += 15;
  if (it.category === 'ui') s += 15;
  if (it.category === 'logos') s += 12;
  if (it.category === 'devices') s += 12;
  if (it.category === 'buttons') s += 10;
  if (it.category === 'loaders') s += 8;
  if (String(it.id).includes('-b1')) s -= 25;
  return s;
}
for (const it of items) { it.quality = qualityScore(it); it.featured = it.quality >= 60; }
items.sort((a, b) => b.quality - a.quality || (catOrder.get(a.category) ?? 99) - (catOrder.get(b.category) ?? 99) || a.id.localeCompare(b.id));
for (const it of items) {
  const dest = path.join(svgRoot, it.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, it.svg.endsWith('\n') ? it.svg : it.svg + '\n', 'utf8');
}

// ---- sync Hackpack resources (styles, docs, fonts, root files) --------
const hpSync = syncHackpackResources(root);
if (hpSync.warn.length) fail(hpSync.warn.join('\n'));
let styles = [];
try {
  styles = await loadStyleRecords(path.join(root, 'hackpack-full'));
} catch (err) {
  fail('Could not load Hackpack style metadata: ' + (err.stack || err));
}
for (const s of styles) {
  if (!fs.existsSync(path.join(root, 'styles', `${s.slug}.html`))) errors.push(`missing style page styles/${s.slug}.html`);
  if (!fs.existsSync(path.join(root, 'docs', 'styles', `${s.slug}.md`))) errors.push(`missing theme brief docs/styles/${s.slug}.md`);
}
if (errors.length) fail(errors.join('\n'));

// ---- UI theme CSS token files ------------------------------------------
const themesRoot = path.join(root, 'themes');
fs.rmSync(themesRoot, { recursive: true, force: true });
fs.mkdirSync(themesRoot, { recursive: true });
const kitCssRoot = (() => { try { return fs.readFileSync(path.join(root, 'styles', 'kit.css'), 'utf8'); } catch (_) { return ''; } })();
const themeCss = (s) => {
  const covered = kitCssRoot.includes(`[data-style="${s.slug}"]`);
  const sig = signatureFor(s, styles);
  const vars = { ...(s.tokens || {}), ...(covered ? {} : extendedStyleVars(s)), ...signatureVars(sig) };
  return `/* ${s.name} — ${s.slug} (HeySVGs UI theme)\n   Live demo: styles/${s.slug}.html · Agent brief: docs/styles/${s.slug}.md\n   Signature: ${sig.fonts.display} / ${sig.fonts.body} / ${sig.fonts.mono} · buttons: ${sig.btn} · pattern: ${sig.pattern}\n   Use with styles/kit.css + kit.js + site.css + designs.css + signatures.css: set data-style="${s.slug}" data-btn="${sig.btn}" data-pattern="${sig.pattern}" data-type="${fontSlug(sig.fonts.display)}" on <body>. */\n[data-style="${s.slug}"] {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`;
};
for (const s of styles) fs.writeFileSync(path.join(themesRoot, `${s.slug}.css`), themeCss(s), 'utf8');
const themesCssAll = `/* HeySVGs UI Themes — all ${styles.length} token sets.\n   Apply one with <body data-style="<slug>"> and load styles/kit.css + styles/kit.js.\n   Each theme also has a live demo (styles/<slug>.html) and an agent brief (docs/styles/<slug>.md). */\n\n` + styles.map(themeCss).join('\n');
fs.writeFileSync(path.join(themesRoot, 'all-themes.css'), themesCssAll, 'utf8');
const uiThemes = styles.map((s) => {
  const covered = kitCssRoot.includes(`[data-style="${s.slug}"]`);
  const sig = signatureFor(s, styles);
  const tokens = { ...(s.tokens || {}), ...(covered ? {} : extendedStyleVars(s)), ...signatureVars(sig) };
  return { ...s, fonts: sig.fonts, btn: sig.btn, pattern: sig.pattern, typeSlug: fontSlug(sig.fonts.display), tokens, css: `themes/${s.slug}.css`, url: `styles/${s.slug}.html`, cssUrl: `/themes/${s.slug}.css`, urlPath: `/styles/${s.slug}.html`, briefFile: s.brief };
});
const styleCategories = STYLE_CATEGORIES.map((c) => ({ ...c, count: uiThemes.filter((t) => t.category === c.id).length }));

// ---- 3D models (ComfyUI-generated GLBs already in models3d/) ------------
let modelsMeta = [], modelCategories = [], modelsMissing = [];
try {
  const loaded = loadComfyModels(root);
  modelsMeta = loaded.models;
  modelCategories = loaded.categories;
  modelsMissing = loaded.missing;
} catch (err) {
  fail('3D model loading failed: ' + (err.stack || String(err)));
}
if (!modelsMeta.length) fail('No ComfyUI 3D models found in models3d/ — run tools/comfy/build3d.mjs first.');
if (modelsMissing.length) console.warn(`! ${modelsMissing.length} ComfyUI models not generated yet: ${modelsMissing.join(', ')}`);
// remove stale GLBs that are not part of the ComfyUI collection
const knownIds = new Set(modelsMeta.map((m) => `${m.id}.glb`));
for (const f of fs.readdirSync(path.join(root, 'models3d'))) {
  if (f.endsWith('.glb') && !knownIds.has(f)) fs.rmSync(path.join(root, 'models3d', f));
}
const models = modelsMeta;

// ---- manifest --------------------------------------------------------
const counts = {};
for (const it of items) counts[it.category] = (counts[it.category] || 0) + 1;
const categories = CATEGORIES.map((c) => ({ ...c, count: counts[c.slug] || 0 }));

const tokenDocs = {
  primary: { cssVar: '--svg-primary', description: 'Main brand / body colour.' },
  secondary: { cssVar: '--svg-secondary', description: 'Supporting tint used for panels, accents and highlights.' },
  accent: { cssVar: '--svg-accent', description: 'High-contrast pop colour for badges, buttons, stars and glows.' },
  ink: { cssVar: '--svg-ink', description: 'Outlines, text and dark details.' },
  surface: { cssVar: '--svg-surface', description: 'Soft background / backdrop colour.' },
  speed: { cssVar: '--svg-speed', description: 'Global animation speed multiplier (1 = normal, 0.5 = twice as fast, 2 = half speed). Applies to CSS-animated HeySVGs assets.' },
};
const hpTokenDocs = {
  accent: { cssVar: '--hp-accent', description: 'Primary brand colour (maps from palette.primary).' },
  'accent-2': { cssVar: '--hp-accent-2', description: 'Secondary warm/contrast accent (maps from palette.accent).' },
  'accent-3': { cssVar: '--hp-accent-3', description: 'Tertiary pop accent (maps from palette.secondary).' },
  ink: { cssVar: '--hp-ink', description: 'Outlines, faces and dark details.' },
  surface: { cssVar: '--hp-surface', description: 'Highlights, cards and light fills.' },
  sky: { cssVar: '--hp-sky', description: 'Cool sky-blue decorative fill.' },
  pink: { cssVar: '--hp-pink', description: 'Blush / pink decorative fill.' },
  yellow: { cssVar: '--hp-yellow', description: 'Sunny yellow decorative fill.' },
  mint: { cssVar: '--hp-mint', description: 'Fresh mint-green decorative fill.' },
  lilac: { cssVar: '--hp-lilac', description: 'Soft lilac decorative fill.' },
  color: { cssVar: 'color', description: 'Icon stroke colour (Hackpack icons use stroke="currentColor", so set CSS `color`).' },
};
const themeTokenDocs = {
  '--k-bg': 'Page background.', '--k-surface': 'Card / panel surface.', '--k-ink': 'Primary text and icon colour.',
  '--k-accent': 'Primary accent (buttons, focus rings, highlights).', '--k-accent-2': 'Secondary accent.',
  '--k-radius': 'Corner radius for components.',
};

const manifestItems = items.map(({ svg, ...meta }) => ({
  ...meta,
  collection: meta.collection || 'heysvgs',
  motion: meta.motion || (meta.animated ? 'css' : 'none'),
  tokens: meta.tokens || [],
  hpTokens: meta.hpTokens || [],
  usesColor: !!meta.usesColor,
  layers: meta.layers || [],
  viewBox: `0 0 ${meta.w} ${meta.h}`,
}));
const collections = [
  { id: 'heysvgs', name: 'HeySVGs', description: 'Original CSS-animated SVGs themed with --svg-* tokens.', count: manifestItems.filter((i) => i.collection === 'heysvgs').length },
  { id: 'hackpack', name: 'Hackpack', description: 'Editable Hackpack SVGs with named layers and --hp-* tokens (SMIL motion).', count: manifestItems.filter((i) => i.collection === 'hackpack').length },
];

// ---- fonts, guides, downloads, resource types ---------------------------
const FONT_DEFS = [
  { id: 'bricolage-grotesque', name: 'Bricolage Grotesque', role: 'Display — headlines, big numbers, card titles', weight: '400–800 (variable)', file: 'assets/fonts/bricolage-grotesque.woff2', files: ['assets/fonts/bricolage-grotesque.woff2'], stack: "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif", group: 'core' },
  { id: 'dm-sans', name: 'DM Sans', role: 'Body — copy, buttons, forms', weight: '400–700 (variable)', file: 'assets/fonts/dm-sans.woff2', files: ['assets/fonts/dm-sans.woff2'], stack: "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif", group: 'core' },
  { id: 'jetbrains-mono', name: 'JetBrains Mono', role: 'Mono — labels, tags, code', weight: '500, 600', file: 'assets/fonts/jetbrains-mono-500.woff2', files: ['assets/fonts/jetbrains-mono-500.woff2', 'assets/fonts/jetbrains-mono-600.woff2'], stack: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace", group: 'core' },
  ...PACK_FONT_META.map((f) => ({ id: f.id, name: f.name, role: f.role, weight: f.weight, file: 'assets/fonts/' + f.files[0], files: f.files.map((x) => 'assets/fonts/' + x), stack: f.stack, group: 'pack' })),
];
const fonts = FONT_DEFS.filter((f) => f.files.every((x) => fs.existsSync(path.join(root, x)))).map((f) => ({
  ...f, format: 'woff2', url: '/' + f.file, urls: f.files.map((x) => '/' + x), bytes: f.files.reduce((a, x) => a + fs.statSync(path.join(root, x)).size, 0), license: 'SIL Open Font License 1.1',
}));

const HACKATHON_DOCS = [
  { id: 'hackathon-kit', title: 'Hackathon Kit — ship a great project in 24–48 hours', desc: 'The 10-step path from idea to submission, judging-rubric map, landing-page copy formulas and pre-flight rules.', file: 'docs/HACKATHON-KIT.md', kind: 'hackathon-kit' },
  { id: 'hackathon-readme', title: 'README template — problem, solution, stack, setup, team', desc: 'Copy-ready project README for hackathon submissions.', file: 'docs/hackathon/README-TEMPLATE.md', kind: 'template' },
  { id: 'hackathon-pitch', title: '60-second pitch script', desc: 'Stage pitch, 15-second backup and a 3-slide backup deck.', file: 'docs/hackathon/PITCH-60S.md', kind: 'template' },
  { id: 'hackathon-demo', title: 'Demo video storyboard & shot list', desc: '60–90 second storyline, recording checklist and narration template.', file: 'docs/hackathon/DEMO-VIDEO.md', kind: 'template' },
  { id: 'hackathon-submission', title: 'Submission checklist (T-3h → T-15m)', desc: 'Links, media specs, write-up, QA, emergency kit for Devpost-style submissions.', file: 'docs/hackathon/SUBMISSION-CHECKLIST.md', kind: 'template' },
  { id: 'hackathon-timeline', title: 'Hour-by-hour build timeline (24h & 48h)', desc: 'Phased plan, scope-cut rules, team roles and definition of done.', file: 'docs/hackathon/BUILD-TIMELINE.md', kind: 'template' },
  { id: 'hackathon-qa', title: 'Pre-demo QA checklist', desc: 'Final-hour QA for demo path, mobile, accessibility, performance and security.', file: 'docs/hackathon/QA-CHECKLIST.md', kind: 'template' },
  { id: 'hackathon-agents', title: 'AGENTS.md starter for hackathon teams', desc: 'Drop-in agent rules and MCP setup for Cursor, Claude Code, Codex, OpenCode and Windsurf.', file: 'docs/hackathon/AGENTS-STARTER.md', kind: 'template' },
];
const hackathonDocs = HACKATHON_DOCS.filter((d) => fs.existsSync(path.join(root, d.file))).map((d) => ({
  ...d, url: '/' + d.file, bytes: fs.statSync(path.join(root, d.file)).size, mime: 'text/markdown', content: fs.readFileSync(path.join(root, d.file), 'utf8'),
}));

const GUIDE_DEFS = [
  { id: 'readme', title: 'README — overview, quick start, tokens, API, deployment', file: 'README.md', kind: 'overview' },
  { id: 'agents', title: 'AGENTS.md — operating manual for AI agents', file: 'AGENTS.md', kind: 'agent-guide' },
  { id: 'llms-txt', title: 'llms.txt — condensed machine-readable overview', file: 'llms.txt', kind: 'agent-guide' },
  { id: 'mcp', title: 'docs/MCP.md — MCP server, tools & unified API reference', file: 'docs/MCP.md', kind: 'agent-guide' },
  { id: 'install-mcp', title: 'docs/INSTALL-MCP.md — master prompt to install the HeySVGs MCP server', file: 'docs/INSTALL-MCP.md', kind: 'agent-guide' },
  { id: 'agent-ui-guide', title: 'docs/AGENT-UI-GUIDE.md — build interfaces in any of the 150 UI themes', file: 'docs/AGENT-UI-GUIDE.md', kind: 'agent-guide' },
  { id: 'ui-styles', title: 'docs/UI-STYLES.md — index & comparison of all 150 UI themes', file: 'docs/UI-STYLES.md', kind: 'reference' },
  { id: 'docs-readme', title: 'docs/README.md — documentation index', file: 'docs/README.md', kind: 'reference' },
  ...HACKATHON_DOCS.map((d) => ({ id: d.id, title: d.title, file: d.file, kind: d.kind })),
];
const guides = GUIDE_DEFS.filter((g) => fs.existsSync(path.join(root, g.file))).map((g) => ({ ...g, url: '/' + g.file, bytes: fs.statSync(path.join(root, g.file)).size, mime: g.file.endsWith('.txt') ? 'text/plain' : 'text/markdown' }));
if (!guides.some((g) => g.id === 'mcp')) console.warn('! docs/MCP.md missing — MCP guide not indexed');

const studioManifestPath = path.join(root, 'studio/studio.json');
const studioManifest = fs.existsSync(studioManifestPath) ? JSON.parse(fs.readFileSync(studioManifestPath, 'utf8')) : { designs: [] };
const studioDesigns = (studioManifest.designs || [])
  .filter((d) => fs.existsSync(path.join(root, 'studio', d.slug, 'index.html')))
  .map((d, i) => ({
    number: i + 1,
    slug: d.slug, name: d.name, product: d.product || d.name, category: d.category || 'UI design', categoryId: d.categoryId || 'saas', categoryLabel: d.category || 'UI design', designFamily: d.designFamily || 'Stitch design',
    tagline: d.tagline || '', fonts: d.fonts || '', palette: d.palette || [], imagePrompt: d.imagePrompt || '',
    url: d.url || `studio/${d.slug}/index.html`, thumb: d.thumb || `studio/${d.slug}/thumb.jpg`,
    source: 'Google Stitch', bytes: fs.statSync(path.join(root, 'studio', d.slug, 'index.html')).size,
  }));

const blocksCss = fs.readFileSync(path.join(root, 'blocks/blocks.css'), 'utf8');
const blocks = BLOCKS.map((b) => ({ id: b.id, name: b.name, category: b.category, desc: b.desc, tags: b.tags || [], html: b.html.trim() }));
fs.writeFileSync(path.join(root, 'blocks/index.json'), JSON.stringify({ name: 'HeySVGs Hackathon Blocks', version: VERSION, count: blocks.length, css: 'blocks/blocks.css', cssUrl: '/blocks/blocks.css', usage: 'Wrap the block HTML in a container with the chosen UI style tokens, data-btn, data-pattern, data-type and the font pack; include blocks/blocks.css. On the site, Blocks studio previews and exports HTML / JSX / .html automatically.', blocks }, null, 2), 'utf8');

// ---- Web Font Library catalog (built by tools/fonts/build-font-catalog.mjs) ----
const FONT_CATALOG_FILE = 'fonts/index.json';
const fcPath = path.join(root, FONT_CATALOG_FILE);
if (!fs.existsSync(fcPath)) fail('fonts/index.json is missing — run node tools/fonts/build-font-catalog.mjs to rebuild the web font catalog.');
let fontCatalog;
try { fontCatalog = JSON.parse(fs.readFileSync(fcPath, 'utf8')); } catch (e) { fail('fonts/index.json is not valid JSON: ' + e.message); }
if (!Array.isArray(fontCatalog.fonts) || !fontCatalog.fonts.length || fontCatalog.count !== fontCatalog.fonts.length) fail('fonts/index.json has an invalid count/fonts array.');
const badFonts = fontCatalog.fonts.filter((f) => !f.id || !f.name || !f.preview || !Array.isArray(f.sources) || !f.sources.some((s) => s.id === f.preview));
if (badFonts.length) fail(`fonts/index.json has ${badFonts.length} malformed entries (e.g. ${badFonts[0]?.id || '?'})`);
const webFontSources = fontCatalog.sources.map((s) => ({ id: s.id, name: s.name, url: s.url, families: s.unique ?? s.families, preview: s.preview }));
const webFontsSummary = {
  count: fontCatalog.count, sourceEntries: fontCatalog.sourceEntries, multiSource: fontCatalog.multiSource || 0,
  generated: fontCatalog.generated, sources: webFontSources, categories: fontCatalog.categories, licenseGroups: fontCatalog.licenseGroups,
  endpoint: '/fonts/index.json', page: '/fonts.html',
  note: fontCatalog.note || 'Metadata only; previews stream real fonts from each catalog\'s official webfont CSS endpoint.',
};

const endpoints = {
  api: '/api', apiJson: '/api.json', svgManifest: '/svg/index.json', tokens: '/svg/tokens.json',
  uiThemes: '/ui-themes.json', models3d: '/models-3d.json', openapi: '/openapi.json',
  mcp: '/mcp', mcpStdio: 'node runtime/mcp-server.mjs', gallery: '/', workbench: '/preview/index.html', packZip: '/heysvgs-pack.zip',
  stylesKit: ['/styles/kit.css', '/styles/kit.js', '/styles/site.css'], themesCss: '/themes/all-themes.css', viewer3d: '/preview/viewer3d.js',
  studio: '/studio/', studioIndex: '/studio/studio.json', studioPages: '/studio/<slug>/index.html',
  blocks: '/blocks/blocks.css', blocksIndex: '/blocks/index.json', hackathon: '/docs/HACKATHON-KIT.md', hackathonDocs: '/docs/hackathon/',
  fontLibrary: '/fonts.html', fontCatalog: '/fonts/index.json', fontCatalogMeta: '/fonts/index.json#meta',
};

const resourceTypesBase = [
  { id: 'svgs', name: 'SVGs', count: manifestItems.length, description: 'Animated and editable SVG files in 15 categories across two collections (HeySVGs CSS-animated + Hackpack SMIL/editable). Themeable with --svg-* or --hp-* CSS variables.', subcategories: categories.map((c) => ({ slug: c.slug, name: c.name, count: c.count, collection: c.collection })), endpoints: { manifest: '/svg/index.json', tokens: '/svg/tokens.json', files: '/svg/<category>/<id>.svg' }, browse: '/#library' },
  { id: 'ui-themes', name: 'UI Themes', count: uiThemes.length, description: `${uiThemes.length} complete, dependency-free UI themes in 12 categories, each with its own layout design (14 design families × 3 structural variants = 42 structures), its own typography pairing from 19 bundled fonts, button treatment (17 options) and surface pattern (12 options), plus token set (--k-*), live component-lab page, CSS token file and agent brief. The ${studioDesigns.length} full-page designs crafted in Google Stitch are listed in the top-level studio array.`, subcategories: [{ id: 'token-css', name: 'Token CSS', count: uiThemes.length }, { id: 'live-demo', name: 'Live demo pages', count: uiThemes.length }, { id: 'briefs', name: 'Agent briefs', count: uiThemes.length }], endpoints: { index: '/ui-themes.json', css: '/themes/<slug>.css', allCss: '/themes/all-themes.css', page: '/styles/<slug>.html', brief: '/docs/styles/<slug>.md', kit: ['/styles/kit.css', '/styles/kit.js', '/styles/site.css'] }, browse: '/#styles' },
  { id: 'models-3d', name: '3D Models', count: modelsMeta.length, description: '22 textured, web-ready glTF 2.0 binary (.glb) objects generated with ComfyUI (Qwen-Image 2.1 turnaround sheets → Pixal3D multi-view + TRELLIS.2 shape and texture): folder, rocket, cart, shield, phone, laptop, headphones, gamepad, camera, smartwatch, card, lock, globe, crown and more for product and landing pages.', subcategories: modelCategories.map((m) => ({ id: m.id, name: m.name, count: m.count })), endpoints: { index: '/models-3d.json', files: '/models3d/<id>.glb', viewer: '/preview/viewer3d.js', pipeline: 'tools/comfy/build3d.mjs' }, browse: '/#models' },
  { id: 'web-fonts', name: 'Web Fonts', count: fontCatalog.count, description: `${fontCatalog.count} unique font families aggregated from four free/open catalogs (Google Fonts, Fontsource, Fontshare, Font Library; ${fontCatalog.sourceEntries} source entries merged by family). Metadata only — the Font Library page previews every family with its real webfont loaded on demand from the official CSS endpoint, provides a live web-page preview, CSS snippets and an agent hand-off prompt. No artificial cap.`, subcategories: fontCatalog.sources.map((s) => ({ id: s.id, name: s.name, count: s.unique ?? s.families })), endpoints: { index: '/fonts/index.json', page: '/fonts.html', preview: 'Google Fonts CSS2 · Fontsource/jsDelivr · Fontshare CSS API · Font Library face CSS', mcpTools: ['search_fonts', 'get_font'] }, browse: '/fonts.html' },
  { id: 'more', name: 'Fonts, Docs & Tools', count: fonts.length + guides.length, description: '19 bundled fonts (SIL OFL), agent guides (including the master MCP install prompt), CLI, MCP servers, downloadable packs and developer tools.', endpoints: { fonts: '/assets/fonts/', fontLibrary: '/fonts.html', fontCatalog: '/fonts/index.json', guides: '/docs/', installPrompt: '/docs/INSTALL-MCP.md', cli: 'tools/cli.mjs', mcpStdio: 'runtime/mcp-server.mjs', mcpHttp: '/mcp', zip: '/heysvgs-pack.zip' }, browse: '/#agents' },
];

const resourceCounts = { svgs: manifestItems.length, uiThemes: uiThemes.length, models3d: modelsMeta.length, fonts: fonts.length, guides: guides.length, blocks: blocks.length, categories: categories.length, totalResources: manifestItems.length + uiThemes.length + modelsMeta.length + fonts.length + guides.length, webFonts: fontCatalog.count, webFontSources: fontCatalog.sourceEntries };

const DESCRIPTION = `HeySVGs v${VERSION} — a unified, agent-ready design resource library: ${manifestItems.length.toLocaleString('en-US')} animated/editable SVGs, ${uiThemes.length} UI themes, ${studioDesigns.length} Stitch Studio full-page UI designs, ${blocks.length} theme-aware hackathon page blocks, ${modelsMeta.length} ComfyUI-generated textured 3D models (GLB), 19 bundled fonts, ${fontCatalog.count.toLocaleString('en-US')} web-font families to preview (Google Fonts, Fontsource, Fontshare, Font Library) and guides — exposed through a unified JSON API and a Model Context Protocol (MCP) server.`;

const manifest = {
  name: 'HeySVGs', version: VERSION, description: DESCRIPTION, generator: 'node tools/build.mjs',
  usage: 'See README.md, AGENTS.md, docs/MCP.md and llms.txt. SVGs are themed with CSS custom properties (--svg-* / --hp-*); UI themes with --k-*; 3D models are GLB files; agents can use the MCP server (runtime/mcp-server.mjs or POST /mcp).',
  counts: resourceCounts, collections, tokens: tokenDocs, hpTokens: hpTokenDocs, themeTokens: themeTokenDocs, palettes: PALETTES,
  categories, styles: uiThemes, total: manifestItems.length, items: manifestItems,
};
const manifestText = JSON.stringify(manifest, null, 2);
fs.writeFileSync(path.join(svgRoot, 'index.json'), manifestText, 'utf8');
fs.writeFileSync(path.join(svgRoot, 'tokens.json'), JSON.stringify({ tokens: tokenDocs, hpTokens: hpTokenDocs, themeTokens: themeTokenDocs, palettes: PALETTES }, null, 2), 'utf8');

// ---- unified indexes for the other resource groups ----------------------
const uiThemesJson = {
  name: 'HeySVGs UI Themes', version: VERSION, count: uiThemes.length,
  description: `${uiThemes.length} complete UI themes built on one shared component kit — each with its own page layout design (14 families × 3 variants), typography pairing (19 bundled fonts), button treatment and surface pattern, live demo page, token CSS file, agent brief and the --k-* tokens.`,
  kit: {
    files: ['styles/kit.css', 'styles/kit.js', 'styles/site.css'],
    tokens: themeTokenDocs, usage: 'Load styles/kit.css + styles/kit.js, then set the --k-* tokens on <body data-style="<slug>"> (or import themes/<slug>.css).',
    componentClasses: ['.k-btn', '.k-btn-primary', '.k-btn-secondary', '.k-btn-ghost', '.k-btn-icon', '.k-label', '.k-input', '.k-hint', '.k-check', '.k-toggle', '.k-card', '.k-card-head', '.k-card-title', '.k-card-sub', '.k-card-text', '.k-card-money', '.k-pill', '.k-pill-accent', '.k-pill-soft', '.k-alert', '.k-alert-ok', '.k-alert-warn', '.k-toast', '.k-progress', '.k-skeleton', '.k-spinner', '.k-tabset', '.k-tabs', '.k-tab', '.k-panel', '.k-avatar', '.k-avatars', '.k-list', '.k-marquee', '.k-reveal'],
    jsBehaviors: ['tabs with arrow keys ([data-tab-group])', 'toggles (.k-toggle)', 'toasts (data-toast="message")', 'copy buttons (data-copy-snippet)', 'scroll reveals (.k-reveal)'],
    fonts: fonts.filter((f) => f.format === 'woff2').map((f) => f.name).filter((v, i, a) => a.indexOf(v) === i),
  },
  categories: styleCategories,
  themes: uiThemes,
};
const models3dJson = {
  name: 'HeySVGs 3D Models', version: VERSION, count: modelsMeta.length, format: 'glb', upAxis: 'Y', units: 'meters (bounds listed per model)',
  description: '22 textured, web-ready glTF 2.0 binary models generated with ComfyUI: Qwen-Image 2.1 makes a 2×2 turnaround sheet, then Pixal3D multi-view + TRELLIS.2 build the shape, unwrap UVs and bake a base-colour texture. Categories: productivity, commerce, communication, lifestyle, devices, finance, symbols. Use them with three.js, model-viewer, Babylon.js, Blender or any GLB viewer.',
  pipeline: { tool: 'ComfyUI Desktop (local API)', steps: ['Qwen-Image 2.1 text-to-image turnaround sheet', 'Pixal3D multi-view conditioning (DINOv3 + BiRefNet background removal)', 'TRELLIS.2 structure + shape + texture sampling (12 steps)', 'Decimate → smooth normals → PEC unwrap → bake base-colour texture → SaveGLB'], script: 'tools/comfy/build3d.mjs', objects: 'tools/comfy/objects.json' },
  viewer: 'preview/viewer3d.js', categories: modelCategories, models: modelsMeta,
};

fs.writeFileSync(path.join(root, 'ui-themes.json'), JSON.stringify(uiThemesJson, null, 2), 'utf8');
fs.writeFileSync(path.join(root, 'models-3d.json'), JSON.stringify(models3dJson, null, 2), 'utf8');

// ---- OpenAPI 3.1 spec ----------------------------------------------------
const openapi = {
  openapi: '3.1.0',
  info: { title: 'HeySVGs Unified API', version: VERSION, summary: 'One catalog for SVGs, UI themes, Stitch Studio full-page designs, 3D models, fonts, guides and tools — plus an MCP endpoint for AI agents.', description: DESCRIPTION, license: { name: 'MIT', url: 'https://opensource.org/licenses/MIT' } },
  servers: [{ url: '/', description: 'Current deployment (static files + /api + /mcp)' }],
  paths: {
    '/api': { get: { operationId: 'getCatalog', summary: 'Unified catalog: resourceTypes, counts, SVG items (with source), UI themes, 3D models, fonts, guides, downloads, endpoints', responses: { '200': { description: 'Unified catalog JSON', content: { 'application/json': { schema: { $ref: '#/components/schemas/Catalog' } } } } } } },
    '/api.json': { get: { operationId: 'getCatalogStatic', summary: 'Same unified catalog as a static file (served without CORS headers by plain static hosts)', responses: { '200': { description: 'Unified catalog JSON', content: { 'application/json': { schema: { $ref: '#/components/schemas/Catalog' } } } } } } },
    '/svg/index.json': { get: { operationId: 'getSvgManifest', summary: 'SVG metadata manifest (no SVG source)', responses: { '200': { description: 'Manifest', content: { 'application/json': {} } } } } },
    '/ui-themes.json': { get: { operationId: 'listUiThemes', summary: 'UI theme index: tokens, fonts, radius, live page, CSS and brief paths, kit description', responses: { '200': { description: 'UI themes', content: { 'application/json': {} } } } } },
    '/studio/studio.json': { get: { operationId: 'listStudioDesigns', summary: 'Stitch Studio index: full-page Google Stitch designs with category, design family, fonts, palette, imagery direction, page + thumbnail URLs', responses: { '200': { description: 'Stitch Studio designs', content: { 'application/json': {} } } } } },
    '/studio/{slug}/index.html': { get: { operationId: 'getStudioDesignPage', summary: 'Self-contained full-page Stitch Studio design (HTML + compiled style.css + local fonts/images)', parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'HTML', content: { 'text/html': {} } } } } },
    '/models-3d.json': { get: { operationId: 'listModels3d', summary: '3D model index: dimensions, triangle/vertex counts, materials, tags, GLB paths', responses: { '200': { description: '3D models', content: { 'application/json': {} } } } } },
    '/openapi.json': { get: { operationId: 'getOpenApi', summary: 'This OpenAPI 3.1 document', responses: { '200': { description: 'OpenAPI document', content: { 'application/json': {} } } } } },
    '/mcp': {
      post: { operationId: 'mcpRpc', summary: 'MCP (Model Context Protocol) JSON-RPC 2.0 endpoint — initialize, tools/list, tools/call, resources/list, resources/read, prompts/list, prompts/get', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/JsonRpcRequest' } } } }, responses: { '200': { description: 'JSON-RPC response', content: { 'application/json': { schema: { $ref: '#/components/schemas/JsonRpcResponse' } } } } } },
      get: { operationId: 'mcpInfo', summary: 'MCP endpoint information (transport, tools, prompts, stdio alternative)', responses: { '200': { description: 'Info', content: { 'application/json': {} } } } },
    },
    '/svg/{category}/{id}.svg': { get: { operationId: 'getSvgFile', summary: 'Raw SVG file', parameters: [{ name: 'category', in: 'path', required: true, schema: { type: 'string' } }, { name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'SVG', content: { 'image/svg+xml': {} } } } } },
    '/styles/{slug}.html': { get: { operationId: 'getUiThemePage', summary: 'Live UI theme demo page (8-component lab)', parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'HTML', content: { 'text/html': {} } } } } },
    '/themes/{slug}.css': { get: { operationId: 'getUiThemeCss', summary: 'UI theme token CSS file', parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'CSS', content: { 'text/css': {} } } } } },
    '/blocks/index.json': { get: { operationId: 'listBlocks', summary: 'Hackathon page blocks index: 18 theme-aware blocks + starter landing page with HTML markup', responses: { '200': { description: 'Blocks index', content: { 'application/json': {} } } } } },
    '/fonts/index.json': { get: { operationId: 'getFontCatalog', summary: `Web Font Library catalog: ${fontCatalog.count} unique families from Google Fonts, Fontsource, Fontshare and Font Library with categories, licences, weights, source links and preview metadata (no font binaries)`, responses: { '200': { description: 'Font catalog', content: { 'application/json': { schema: { $ref: '#/components/schemas/WebFontCatalog' } } } } } } },
    '/fonts.html': { get: { operationId: 'getFontLibraryPage', summary: 'Interactive Font Library page: live text previews, context-aware web page previews, CSS snippets and agent hand-off prompts for every font', responses: { '200': { description: 'HTML page', content: { 'text/html': {} } } } } },
    '/blocks/blocks.css': { get: { operationId: 'getBlocksCss', summary: 'Blocks stylesheet (theme-aware via --k-* tokens, data-btn, data-pattern, data-type)', responses: { '200': { description: 'CSS', content: { 'text/css': {} } } } } },
    '/docs/HACKATHON-KIT.md': { get: { operationId: 'getHackathonKit', summary: 'Hackathon playbook (markdown): 10-step path, judging rubric map, copy formulas, timeline, templates', responses: { '200': { description: 'Markdown', content: { 'text/markdown': {} } } } } },
    '/models3d/{id}.glb': { get: { operationId: 'getModel3dFile', summary: 'glTF 2.0 binary 3D model', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'GLB', content: { 'model/gltf-binary': {} } } } } },
    '/heysvgs-pack.zip': { get: { operationId: 'downloadPack', summary: 'Complete downloadable pack (SVGs, themes, 3D models, docs, fonts, runtime, gallery) - served directly by tools/serve.mjs, redirected to the GitHub release asset on the deployed Worker', responses: { '200': { description: 'ZIP archive', content: { 'application/zip': {} } }, '302': { description: 'Redirect to the GitHub release asset' } } } },
  },
  components: {
    schemas: {
      Catalog: { type: 'object', properties: { name: { type: 'string' }, version: { type: 'string' }, description: { type: 'string' }, counts: { type: 'object' }, resourceTypes: { type: 'array', items: { type: 'object' } }, tokens: { type: 'object' }, hpTokens: { type: 'object' }, palettes: { type: 'object' }, categories: { type: 'array', items: { type: 'object' } }, items: { type: 'array', items: { type: 'object' } }, uiThemes: { type: 'array', items: { type: 'object' } }, studio: { type: 'array', items: { type: 'object' } }, blocks: { type: 'array', items: { type: 'object' } }, hackathon: { type: 'array', items: { type: 'object' } }, webFonts: { type: 'object' }, models3d: { type: 'array', items: { type: 'object' } }, fonts: { type: 'array', items: { type: 'object' } }, guides: { type: 'array', items: { type: 'object' } }, downloads: { type: 'array', items: { type: 'object' } }, endpoints: { type: 'object' } }, required: ['name', 'version', 'items', 'uiThemes', 'studio', 'blocks', 'models3d'] },
      StudioDesign: { type: 'object', properties: { slug: { type: 'string' }, number: { type: 'integer' }, name: { type: 'string' }, product: { type: 'string' }, category: { type: 'string' }, categoryId: { type: 'string' }, categoryLabel: { type: 'string' }, designFamily: { type: 'string' }, tagline: { type: 'string' }, fonts: { type: 'string' }, palette: { type: 'array', items: { type: 'string' } }, url: { type: 'string' }, thumb: { type: 'string' }, source: { type: 'string' }, bytes: { type: 'integer' } }, required: ['slug', 'name', 'category', 'designFamily', 'url', 'thumb'] },
      WebFontCatalog: { type: 'object', properties: { name: { type: 'string' }, version: { type: 'string' }, generated: { type: 'string' }, count: { type: 'integer' }, sourceEntries: { type: 'integer' }, multiSource: { type: 'integer' }, sources: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, name: { type: 'string' }, url: { type: 'string' }, families: { type: 'integer' }, unique: { type: 'integer' }, preview: { type: 'string' } } } }, categories: { type: 'array', items: { type: 'object' } }, licenseGroups: { type: 'array', items: { type: 'object' } }, fonts: { type: 'array', items: { $ref: '#/components/schemas/WebFont' } } }, required: ['count', 'sources', 'fonts'] },
      WebFont: { type: 'object', properties: { id: { type: 'string' }, name: { type: 'string' }, category: { type: 'string' }, license: { type: 'string' }, licenseName: { type: 'string' }, licenseGroup: { type: 'string' }, variable: { type: 'boolean' }, weights: { type: 'array', items: { type: 'integer' } }, styles: { type: 'array', items: { type: 'string' } }, subsets: { type: 'array', items: { type: 'string' } }, designers: { type: 'array', items: { type: 'string' } }, preview: { type: 'string' }, popularity: { type: ['integer', 'null'] }, added: { type: 'string' }, updated: { type: 'string' }, sourceIds: { type: 'array', items: { type: 'string' } }, sources: { type: 'array', items: { type: 'object' } }, blurb: { type: 'string' } }, required: ['id', 'name', 'category', 'license', 'preview', 'sources'] },
      JsonRpcRequest: { type: 'object', required: ['jsonrpc', 'method'], properties: { jsonrpc: { const: '2.0' }, id: { oneOf: [{ type: 'string' }, { type: 'number' }, { type: 'null' }] }, method: { type: 'string' }, params: { type: 'object' } } },
      JsonRpcResponse: { type: 'object', properties: { jsonrpc: { const: '2.0' }, id: {}, result: { type: 'object' }, error: { type: 'object', properties: { code: { type: 'integer' }, message: { type: 'string' }, data: {} } } } },
    },
  },
  'x-mcp': {
    http: { url: '/mcp', transport: 'JSON-RPC 2.0 over HTTP POST (Streamable HTTP compatible, JSON responses, CORS enabled)' },
    stdio: { command: 'node', args: ['runtime/mcp-server.mjs'], env: { HEYSVGS_API: 'optional URL of a remote /api catalog instead of local files' } },
    tools: ['list_resources', 'search_assets', 'get_svg', 'customize_svg', 'get_ui_theme', 'get_studio_design', 'get_block', 'get_3d_model', 'search_fonts', 'get_font', 'list_palettes', 'get_guide'],
    resources: ['heysvgs://svg/{id}', 'heysvgs://theme/{slug}', 'heysvgs://studio/{slug}', 'heysvgs://model/{id}', 'heysvgs://guide/{id}', 'heysvgs://catalog'],
    prompts: ['use-svg', 'build-ui-theme', 'use-3d-model'],
  },
};
fs.writeFileSync(path.join(root, 'openapi.json'), JSON.stringify(openapi, null, 2), 'utf8');

// ---- preview data (gallery) --------------------------------------------
fs.mkdirSync(previewRoot, { recursive: true });
const inline = {
  name: manifest.name, version: VERSION, total: manifest.total, counts: resourceCounts, collections,
  tokens: tokenDocs, hpTokens: hpTokenDocs, themeTokens: themeTokenDocs, palettes: PALETTES,
  categories, styles: uiThemes, styleCategories,
  models3d: modelsMeta.map((m) => ({ ...m, url: '/' + m.file })),
  modelCategories,
  fonts,
  guides: guides.map(({ id, title, file, kind, bytes }) => ({ id, title, file, kind, bytes })),
  endpoints,
  items: items.map((it) => ({
    id: it.id, name: it.name, title: it.title, category: it.category, collection: it.collection || 'heysvgs',
    desc: it.desc, tags: it.tags || [], tokens: it.tokens || [], hpTokens: it.hpTokens || [], usesColor: !!it.usesColor,
    layers: it.layers || [], animated: it.animated !== false, motion: it.motion || (it.animated ? 'css' : 'none'),
    w: it.w, h: it.h, file: it.file, hp: it.hp || null, svg: it.svg, featured: !!it.featured, quality: it.quality || 0,
  })),
};
fs.writeFileSync(path.join(previewRoot, 'inline-data.js'), `window.__SVG_BUNDLE = ${JSON.stringify(inline)};\n`, 'utf8');

// ---- main site catalog (Hackpack-designed site at /index.html) ----------
const SITE_HV_TYPES = { characters: 'Mascot', buttons: 'Button', loaders: 'Loader', ui: 'UI component', icons: 'Icon', illustrations: 'Illustration', decor: 'Decor', badges: 'Badge', logos: 'Logo', devices: 'Device mockup' };
const SITE_PREVIEW = { characters: 'characters', buttons: 'buttons', loaders: 'loaders', ui: 'ui', icons: 'icons', illustrations: 'illustrations', decor: 'decor', badges: 'badges', logos: 'logos', devices: 'devices', 'hp-illustrations': 'illustrations', 'hp-creatures': 'creatures', 'hp-animated': 'animated', 'hp-badges': 'badges', 'hp-icons': 'icons', 'hp-backgrounds': 'backgrounds' };
const SITE_CAT_LABEL = { 'hp-illustrations': 'Illustrations', 'hp-creatures': 'Creatures', 'hp-animated': 'Animated', 'hp-badges': 'Badges', 'hp-icons': 'Icons', 'hp-backgrounds': 'Backgrounds' };
const siteCatBySlug = new Map(categories.map((c) => [c.slug, c]));
const siteCategories = categories.map((c) => ({ id: c.slug, label: SITE_CAT_LABEL[c.slug] || c.short || c.name, collection: c.collection, count: c.count }));
const siteAssets = items.map((it) => {
  const collection = it.collection || 'heysvgs';
  const hp = collection === 'hackpack';
  const kind = hp ? it.category.replace(/^hp-/, '') : it.category;
  const system = hp ? ((it.hpTokens || []).length ? 'hp' : it.usesColor ? 'color' : 'plain') : 'svg';
  const chip = hp ? (it.category === 'hp-icons' ? (it.hp?.subcategory || 'Icon') : (it.hp?.type || 'Asset')) : (SITE_HV_TYPES[it.category] || 'Asset');
  const cat = siteCatBySlug.get(it.category);
  return {
    id: it.id, name: it.name, slug: it.id, collection, category: it.category, kind,
    categoryLabel: SITE_CAT_LABEL[it.category] || (cat ? cat.short || cat.name : it.category),
    type: chip, subcategory: hp ? (it.hp?.subcategory || '') : '', description: it.desc, tags: it.tags || [],
    width: it.w, height: it.h, viewBox: `0 0 ${it.w} ${it.h}`, bytes: Buffer.byteLength(it.svg), file: `svg/${it.file}`,
    preview: SITE_PREVIEW[it.category] || kind, system, tokens: it.tokens || [], hpTokens: it.hpTokens || [], usesColor: !!it.usesColor,
    motion: it.motion || (it.animated ? 'css' : 'none'), layers: it.layers || [], svg: it.svg, featured: !!it.featured, quality: it.quality || 0,
  };
});
const siteModels = modelsMeta.map((meta) => ({
  ...meta, collection: '3d-models', type: '3D model',
  categoryLabel: (modelCategories.find((c) => c.id === meta.category) || {}).name || meta.category,
  url: meta.file, file: meta.file, glb: '',
}));
const siteStyles = uiThemes.map((s) => ({
  number: s.number, slug: s.slug, name: s.name, tagline: s.tagline, description: s.description,
  category: s.category, categoryLabel: s.categoryLabel, design: s.design, designVariant: s.designVariant, designLabel: s.designLabel, designDescription: s.designDescription, product: s.product, cta: s.cta, headline: s.headline,
  colors: s.colors, pageBg: s.pageBg, cardBg: s.cardBg, radius: s.radius, fonts: s.fonts, btn: s.btn, pattern: s.pattern, typeSlug: s.typeSlug,
  heroArt: s.heroArt, heroPal: s.heroPal, url: s.url, brief: s.brief, tokens: s.tokens,
}));
const siteCatalog = {
  name: 'Hackpack × HeySVGs', version: VERSION,
  counts: { svgs: items.length, heysvgs: collections[0].count, hackpack: collections[1].count, models: modelsMeta.length, styles: uiThemes.length, styleCategories: styleCategories.length, studio: studioDesigns.length, blocks: blocks.length, fonts: fonts.length, hackathon: hackathonDocs.length, webFonts: fontCatalog.count },
  categories: siteCategories, assets: siteAssets, models: siteModels, modelCategories, styles: siteStyles, styleCategories, studio: studioDesigns, blocks, blocksCss, fonts, webFonts: webFontsSummary, palettes: PALETTES, tokens: tokenDocs, hpTokens: hpTokenDocs, themeTokens: themeTokenDocs, hackathon: hackathonDocs, endpoints,
};
fs.writeFileSync(path.join(root, 'catalog.js'), `/* Generated by tools/build.mjs — catalog for the main site (${items.length} SVGs, ${uiThemes.length} theme labs + ${studioDesigns.length} Stitch Studio designs, ${modelsMeta.length} ComfyUI 3D models). Do not edit by hand. */\nwindow.HACKPACK_CATALOG = ${JSON.stringify(siteCatalog)};\n`, 'utf8');

// ---- robots.txt + sitemap.xml + 404 ------------------------------------
const SITE_URL = 'https://ui.djalokyt27.workers.dev';
const sitemapPaths = ['/', '/fonts.html', '/preview/', ...styles.map((s) => `/styles/${s.slug}.html`), ...studioDesigns.map((s) => `/${s.url}`)];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><changefreq>weekly</changefreq></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');
if (!fs.existsSync(path.join(root, '404.html'))) console.warn('! 404.html missing — branded 404 page not generated');

// ---- downloadable pack zip --------------------------------------------
const zipFile = 'heysvgs-pack.zip';
// 3D GLBs (~40 MB) stay out of the zip because they are large binary assets;
// every model is downloadable individually from /models3d/<id>.glb and via get_3d_model.
// Stitch Studio binary assets (images + font subsets) stay out too, for the same reason:
// the pack must stay under Cloudflare's 25 MiB per-file limit. The studio HTML/CSS/manifest
// ship in the zip; each design's assets download individually from /studio/<slug>/.
// The zip bundles SVGs, 150 theme lab pages + CSS, the Stitch Studio code, docs, fonts,
// runtime/MCP, CLI/tools and the main site catalog.
const zipRoots = ['svg', 'styles', 'themes', 'studio', 'blocks', 'docs', 'assets/fonts', 'fonts', 'runtime', 'preview', 'cloudflare'];
const zipList = [];
for (const dir of zipRoots) {
  const filter = dir === 'studio' ? (rel) => !/\.(png|jpe?g|webp|gif|woff2?|ttf|otf)$/i.test(rel) : null;
  zipList.push(...zipEntries(root, dir, dir, filter || undefined));
}
if (fs.existsSync(path.join(root, 'assets/og-image.png'))) zipList.push({ name: 'assets/og-image.png', path: path.join(root, 'assets/og-image.png') });
// developer tools (CLI, installer, build + ComfyUI pipeline) without the large provenance PNG sheets
zipList.push(...zipEntries(root, 'tools', 'tools', (rel) => !rel.startsWith('sheets/') && !/\.(png|jpe?g|webp)$/i.test(rel)));
for (const rel of ['README.md', 'AGENTS.md', 'llms.txt', 'LICENSE', 'favicon.svg', 'index.html', 'site.css', 'site.js', 'catalog.js', 'fonts.html', 'fonts.css', 'fonts.js', 'svgs.html', 'package.json', 'ui-themes.json', 'models-3d.json', 'openapi.json', 'mcp.example.json', 'vercel.json', 'wrangler.jsonc', 'robots.txt', 'sitemap.xml', '404.html']) {
  if (fs.existsSync(path.join(root, rel))) zipList.push({ name: rel, path: path.join(root, rel) });
}
const zipBuf = createZip(zipList);
fs.writeFileSync(path.join(root, zipFile), zipBuf);

// ---- unified API catalog -----------------------------------------------
const downloads = [
  { id: 'pack-zip', name: 'HeySVGs toolkit pack (.zip)', file: 'heysvgs-pack.zip', url: '/heysvgs-pack.zip', bytes: zipBuf.length, description: 'All 1,200 SVGs, 150 theme lab pages + token CSS (with 20 bundled fonts), the 30 Stitch Studio full-page designs (HTML/CSS/manifest; their images and font subsets download individually from /studio/<slug>/), docs, runtime/MCP server, CLI/tools and gallery. The 22 ComfyUI GLBs (~40 MB) are not in the zip either — download them individually from /models3d/<id>.glb or via get_3d_model.' },
  ...['api.json', 'openapi.json', 'ui-themes.json', 'models-3d.json', 'fonts/index.json', 'svg/index.json', 'themes/all-themes.css', 'mcp.example.json'].map((f) => ({ id: f.replace(/[^a-z0-9]+/gi, '-').toLowerCase(), name: f, file: f, url: '/' + f, bytes: fs.statSync(path.join(root, f)).size, description: 'Static file' })),
];
const resourceTypes = resourceTypesBase.map((r) => (r.id === 'more' ? { ...r, fonts: fonts.map((f) => ({ id: f.id, name: f.name, role: f.role, file: f.file, url: f.url, bytes: f.bytes })), guides: guides.map((g) => ({ id: g.id, title: g.title, file: g.file, url: g.url, kind: g.kind, bytes: g.bytes })), downloads } : r));
const metaById = new Map(manifestItems.map((m) => [m.id, m]));
const api = {
  name: manifest.name, version: VERSION, description: DESCRIPTION, generator: manifest.generator,
  counts: resourceCounts, totals: Object.fromEntries(categories.map((c) => [c.slug, c.count])),
  resourceTypes, endpoints,
  tokens: tokenDocs, hpTokens: hpTokenDocs, themeTokens: themeTokenDocs, palettes: PALETTES,
  collections, categories, styles: uiThemes, uiThemes, styleCategories, studio: studioDesigns.map(({ ...d }) => d), blocks: blocks.map((b) => ({ ...b, preview: '/blocks/blocks.css' })), hackathon: hackathonDocs, webFonts: webFontsSummary, models3d: modelsMeta, modelCategories, fonts, guides, downloads,
  mcp: { http: '/mcp', stdio: 'node runtime/mcp-server.mjs', tools: openapi['x-mcp'].tools, resources: openapi['x-mcp'].resources, prompts: openapi['x-mcp'].prompts, docs: 'docs/MCP.md' },
  zip: { file: zipFile, bytes: zipBuf.length, files: zipList.length },
  total: manifestItems.length,
  items: items.map((it) => ({ ...metaById.get(it.id), svg: it.svg })),
};
fs.writeFileSync(path.join(root, 'api.json'), JSON.stringify(api), 'utf8');
// keep manifest in sync with the zip info
manifest.zip = api.zip;
manifest.resourceTypes = resourceTypes.map(({ id, name, count, description, browse }) => ({ id, name, count, description, browse }));
manifest.endpoints = endpoints;
manifest.mcp = api.mcp;
fs.writeFileSync(path.join(svgRoot, 'index.json'), JSON.stringify(manifest, null, 2), 'utf8');

// ---- report ----------------------------------------------------------
const totalKb = (items.reduce((a, it) => a + Buffer.byteLength(it.svg), 0) / 1024).toFixed(0);
console.log(`✔ HeySVGs v${VERSION} built in ${Date.now() - t0}ms`);
for (const c of categories) console.log(`  ${String(c.count).padStart(4)}  ${c.slug.padEnd(16)} ${c.name}${c.collection === 'hackpack' ? '  (Hackpack)' : ''}`);
console.log(`  ${String(items.length).padStart(4)}  total SVG files (${totalKb} KB source)`);
console.log(`  UI themes: ${uiThemes.length} pages + ${uiThemes.length} CSS token files + ${hpSync.briefs} briefs · fonts: ${fonts.length} bundled + ${fontCatalog.count} web-font families (${fontCatalog.sourceEntries} source entries)`);
console.log(`  3D models: ${modelsMeta.length} GLB (${modelsMeta.reduce((a, m) => a + m.bytes, 0)} bytes, ${modelsMeta.reduce((a, m) => a + m.triangles, 0)} triangles)`);
console.log(`  ${zipFile}: ${(zipBuf.length / 1024).toFixed(0)} KB (${zipList.length} files) · api.json: ${(fs.statSync(path.join(root, 'api.json')).size / 1024 / 1024).toFixed(1)} MB · preview data: ${(fs.statSync(path.join(previewRoot, 'inline-data.js')).size / 1024 / 1024).toFixed(1)} MB`);
