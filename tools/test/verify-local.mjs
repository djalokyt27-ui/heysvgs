#!/usr/bin/env node
// Offline verification for the HeySVGs repo: catalog, 150 theme labs, 10 Stitch Studio designs,
// 18 hackathon blocks, 19 fonts, 16 guides (Hackathon Kit), MCP core, OpenAPI, pack zip and MCP selftest.
// Usage: npm test   (or node tools/test/verify-local.mjs)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const R = (...p) => path.join(root, ...p);
let pass = 0; const failed = [];
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log(`  ✓ ${name}${extra ? ' — ' + extra : ''}`); } else { failed.push(name); console.log(`  ✗ ${name}${extra ? ' — ' + extra : ''}`); } };

const api = JSON.parse(fs.readFileSync(R('api.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(R('package.json'), 'utf8'));
const catalogSrc = fs.readFileSync(R('catalog.js'), 'utf8');
const ctx = { window: {} }; vm.runInNewContext(catalogSrc, ctx);
const site = ctx.window.HACKPACK_CATALOG;

console.log('\nCatalog & version');
ok('version matches package.json', api.version === pkg.version && site.version === api.version, api.version);
ok('counts >=1,200 SVGs / 150 themes / 22 models', api.items.length >= 1200 && api.uiThemes.length === 150 && api.models3d.length === 22);
ok('16 SVG categories & 12 style categories', api.categories.length === 16 && api.styleCategories.length === 12);
ok('v3.6 counts: 19 fonts / 16 guides / 18 blocks / 8 hackathon docs', api.counts.fonts === 19 && api.fonts.length === 19 && api.counts.guides === 16 && api.guides.length === 16 && api.counts.blocks === 18 && api.blocks.length === 18 && api.hackathon.length === 8 && api.counts.totalResources >= 1407, JSON.stringify(api.counts));

console.log('\nUI theme labs (150)');
const themeIssues = [];
for (const t of api.uiThemes) {
  if (!fs.existsSync(R('styles', `${t.slug}.html`))) themeIssues.push(t.slug + ':page');
  if (!fs.existsSync(R('themes', `${t.slug}.css`))) themeIssues.push(t.slug + ':css');
  if (!t.btn || !t.pattern || !t.fonts?.display || !t.fonts?.body || !t.fonts?.mono) themeIssues.push(t.slug + ':signature');
  if (!t.tokens['--k-display'] || !t.tokens['--k-body'] || !t.tokens['--k-mono']) themeIssues.push(t.slug + ':type-tokens');
}
ok('all 150 labs have page, CSS, signature & typography tokens', themeIssues.length === 0, themeIssues.slice(0, 4).join(', '));
const sample = fs.readFileSync(R('styles', 'noir-gold.html'), 'utf8');
ok('lab pages load pack-fonts.css + signatures.css + data-type/btn/pattern', sample.includes('../assets/fonts/pack-fonts.css') && sample.includes('signatures.css') && /data-btn="[a-z]+"/.test(sample) && /data-pattern="[a-z]+"/.test(sample));
const sigCount = new Set(api.uiThemes.map((t) => `${t.design}/${t.designVariant}/${t.fonts.display}/${t.btn}/${t.pattern}`)).size;
ok('design combos are highly varied', sigCount > 100, `${sigCount} distinct layout+type+button+pattern combos`);
const fontCss = fs.readFileSync(R('assets/fonts/pack-fonts.css'), 'utf8');
const fontRefs = [...fontCss.matchAll(/url\('\.\/([^']+)'\)/g)].map((m) => m[1]);
ok('pack-fonts.css @font-face files exist', fontRefs.length >= 16 && fontRefs.every((f) => fs.existsSync(R('assets/fonts', f))), `${fontRefs.length} faces`);

const studio = JSON.parse(fs.readFileSync(R('studio/studio.json'), 'utf8')).designs;
console.log(`\nStitch Studio (${studio.length} full-page designs)`);
ok('api.studio matches studio.json + categoryId + palette', api.studio.length === studio.length && api.studio.every((d) => d.categoryId && d.palette.length >= 5 && d.number));
const studioIssues = [];
for (const d of studio) {
  const htmlPath = R('studio', d.slug, 'index.html');
  if (!fs.existsSync(htmlPath)) { studioIssues.push(d.slug + ':page'); continue; }
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (html.includes('fonts.googleapis.com') || html.includes('fonts.gstatic.com')) studioIssues.push(d.slug + ':external-fonts');
  if (!html.includes('./fonts.css') || !fs.existsSync(R('studio', d.slug, 'fonts.css'))) studioIssues.push(d.slug + ':local-fonts');
  if (!html.includes('./style.css') || !fs.existsSync(R('studio', d.slug, 'style.css'))) studioIssues.push(d.slug + ':style');
  if (html.includes('data:image/png;base64')) studioIssues.push(d.slug + ':inline-base64');
  if (!fs.existsSync(R('studio', d.slug, 'thumb.jpg'))) studioIssues.push(d.slug + ':thumb');
  const fcss = fs.existsSync(R('studio', d.slug, 'fonts.css')) ? fs.readFileSync(R('studio', d.slug, 'fonts.css'), 'utf8') : '';
  for (const m of fcss.matchAll(/url\('\.\/(fonts\/[^']+)'\)/g)) if (!fs.existsSync(R('studio', d.slug, m[1]))) studioIssues.push(`${d.slug}:missing ${m[1]}`);
}
ok('10 studio pages are self-contained (local fonts/CSS/thumbs, no external font links or inline base64)', studioIssues.length === 0, studioIssues.slice(0, 5).join(', '));

console.log('\nHackathon Kit: blocks, fonts, docs');
const blockIssues = [];
for (const b of api.blocks) {
  if (!b.id || !b.name || !b.html || b.html.length < 150) blockIssues.push(b.id + ':html');
  if (!/class="[^"]*bk-/.test(b.html)) blockIssues.push(b.id + ':bk-class');
}
ok('18 blocks have HTML with .bk-* markup', blockIssues.length === 0 && new Set(api.blocks.map((b) => b.id)).size === 18, blockIssues.slice(0, 4).join(', '));
const blocksIdx = JSON.parse(fs.readFileSync(R('blocks/index.json'), 'utf8'));
const blocksCss = fs.readFileSync(R('blocks/blocks.css'), 'utf8');
ok('blocks/index.json + blocks.css exist and match catalog', blocksIdx.count === 18 && blocksIdx.blocks.length === 18 && blocksCss.includes('.bk-scope') && blocksCss.includes('data-btn') && site.blocks.length === 18 && site.blocksCss.includes('.bk-scope'), `${blocksCss.length} B CSS`);
const fontIssues = [];
for (const f of api.fonts) {
  if (!f.stack || !f.urls?.length || (f.group === 'pack' && !f.files?.length)) fontIssues.push(f.id + ':meta');
  for (const u of f.urls || []) if (!fs.existsSync(R(u.replace(/^\//, '')))) fontIssues.push(f.id + ':missing ' + u);
}
ok('19 fonts carry stacks and resolvable files/urls', api.fonts.length === 19 && api.fonts.filter((f) => f.group === 'pack').length === 16 && fontIssues.length === 0 && site.fonts.length === 19 && site.fonts.every((f) => f.stack && f.urls?.length), fontIssues.slice(0, 4).join(', '));
const hackFiles = ['docs/HACKATHON-KIT.md', 'docs/hackathon/README-TEMPLATE.md', 'docs/hackathon/PITCH-60S.md', 'docs/hackathon/DEMO-VIDEO.md', 'docs/hackathon/SUBMISSION-CHECKLIST.md', 'docs/hackathon/BUILD-TIMELINE.md', 'docs/hackathon/QA-CHECKLIST.md', 'docs/hackathon/AGENTS-STARTER.md'];
ok('Hackathon playbook + 7 templates exist and are embedded in catalog.js', hackFiles.every((f) => fs.existsSync(R(f))) && api.hackathon.length === 8 && api.hackathon.every((h) => h.content && h.content.length > 400) && site.hackathon.every((h) => h.content && h.content.length > 400), `${api.hackathon.reduce((n, h) => n + h.content.length, 0)} chars`);

console.log('\nWeb Font Library (fonts.html + fonts/index.json)');
const fc = JSON.parse(fs.readFileSync(R('fonts/index.json'), 'utf8'));
const fcFonts = fc.fonts || [];
const fcBad = fcFonts.filter((f) => !f.id || !f.name || !f.category || !f.license || !f.preview || !Array.isArray(f.sources) || !f.sources.length || !f.sources.some((s) => s.id === f.preview) || !Array.isArray(f.weights) || !f.weights.length);
ok('font catalog: 3,643 unique families from 4 official sources, all records valid', fc.count === 3643 && fcFonts.length === 3643 && fc.sources.length === 4 && ['google', 'fontsource', 'fontshare', 'fontlibrary'].every((id) => fc.sources.some((s) => s.id === id)) && fcBad.length === 0 && fc.sourceEntries >= 5800 && fc.multiSource >= 2000, `${fc.count} families · ${fc.sourceEntries} source entries · ${fc.multiSource} merged`);
ok('font catalog covers all 4 preview sources + licence groups', fcFonts.some((f) => f.preview === 'google') && fcFonts.some((f) => f.preview === 'fontsource') && fcFonts.some((f) => f.preview === 'fontshare') && fcFonts.some((f) => f.preview === 'fontlibrary') && fc.licenseGroups.some((g) => g.id === 'ofl') && fc.licenseGroups.some((g) => g.id === 'free') && fc.licenseGroups.some((g) => g.id === 'gpl'));
ok('font catalog marks metadata-only (no font binaries stored)', /no fonts are copied|not re-hosted|metadata only/i.test(fc.note) && !fs.existsSync(R('fonts/Inter.woff2')) && fs.readdirSync(R('fonts')).every((f) => !/\.(woff2?|ttf|otf)$/i.test(f)), fs.readdirSync(R('fonts')).join(', '));
const fontsHtml = fs.readFileSync(R('fonts.html'), 'utf8');
const fontsJs = fs.readFileSync(R('fonts.js'), 'utf8');
const fontsCss = fs.readFileSync(R('fonts.css'), 'utf8');
ok('fonts.html is a complete interactive page (text, role, filters, grid, preview + prompt dialogs)', ['id="fl-text"', 'id="fl-context"', 'id="fl-search"', 'id="fl-cats"', 'id="fl-source-pills"', 'id="fl-license"', 'id="fl-sort"', 'id="fl-grid"', 'id="fl-preview-dialog"', 'id="fl-page-frame"', 'id="fl-prompt-dialog"', 'id="fl-prompt-text"', 'id="fl-prompt-copy"', 'id="fl-copy-mcp"', 'src="fonts.js"', 'href="fonts.css"'].every((x) => fontsHtml.includes(x)));
ok('fonts.js previews real fonts from all 4 official CSS endpoints + builds agent prompts', ['fonts.googleapis.com/css2', 'cdn.jsdelivr.net/fontsource/css/', 'api.fontshare.com/v2/css', 'fontlibrary.org/face/', 'function buildPrompt', 'function pageDoc', 'function embedSnippet', 'function ensureFont', 'IntersectionObserver', 'function resolveFont', 'Master MCP install prompt copied'].every((x) => fontsJs.includes(x)));
ok('fonts.css styles the page, all 13 context previews, responsive + dialogs', fontsCss.length > 15000 && fontsCss.includes('.fl-grid') && fontsCss.includes('.fl-card') && fontsCss.includes('.fl-dialog-page .fl-dialog-shell') && fontsCss.includes('@media (max-width: 680px)') && fontsCss.includes('.fl-pv-landing') && fontsCss.includes('.fl-pv-poster'));
ok('catalog wired into api/catalog.js + docs/FONT-LIBRARY.md exists', api.counts.webFonts === 3643 && api.webFonts.count === 3643 && api.webFonts.sources.length === 4 && api.endpoints.fontLibrary === '/fonts.html' && api.endpoints.fontCatalog === '/fonts/index.json' && api.resourceTypes.some((r) => r.id === 'web-fonts' && r.count === 3643) && site.webFonts.count === 3643 && site.counts.webFonts === 3643 && fs.existsSync(R('docs/FONT-LIBRARY.md')));
ok('main site links to fonts.html (nav, footer, CTA, command palette, search chip)', fs.readFileSync(R('index.html'), 'utf8').includes('href="fonts.html"') && fs.readFileSync(R('index.html'), 'utf8').includes('class="fontlib-cta"') && fs.readFileSync(R('index.html'), 'utf8').includes('data-fontlib-count') && fs.readFileSync(R('site.js'), 'utf8').includes("window.location.href = 'fonts.html'") && fs.readFileSync(R('site.js'), 'utf8').includes('fonts.html?q='));

console.log('\nMain site + OpenAPI + assets');
const html = fs.readFileSync(R('index.html'), 'utf8');
ok('Stitch Studio + 150 labs live in one #styles section', html.includes('id="styles"') && html.includes('id="studio"') && html.indexOf('id="studio-grid"') < html.indexOf('id="style-grid"') && !html.includes('id="studio-title"'));
ok('main site loads pack-fonts.css & OG/Twitter meta', html.includes('assets/fonts/pack-fonts.css') && html.includes('og:image') && html.includes('twitter:card'));
ok('global search mount exists', html.includes('id="search-global"'));
ok('v3.6 sections exist: #blocks, #fonts, #hackathon, #tools, command + export dialogs', ['id="blocks"', 'id="fonts"', 'id="hackathon"', 'id="tools"', 'id="command-dialog"', 'id="export-dialog"', 'id="open-palette"', 'id="blocks-frame"', 'id="ts-frame"', 'id="fav-canvas"', 'id="og-canvas"', 'id="mup-canvas"'].every((x) => html.includes(x)) && html.includes('class="export-row"') && html.includes('id="download-sprite"'));
const siteJs = fs.readFileSync(R('site.js'), 'utf8');
ok('site.js implements v3.6 globals (blocks, fonts, tools, ⌘K, exports, sprite, JSX, Tailwind)', ['initBlocks', 'initFonts', 'initHackathon', 'initTools', 'initV36', 'v36HtmlToJsx', 'v36SpriteData', 'v36BuildCommands', 'v36TailwindTheme', 'initPaletteTool', 'initFaviconTool', 'initOgTool', 'initMockupTool', 'sd-copy-tailwind'].every((x) => siteJs.includes(x)));
ok('SVG agent prompts are self-contained (actual SVG + no bracket placeholders) in edit guide & inspect dialog', html.includes('id="modal-copy-prompt"') && siteJs.includes('function agentPrompt(') && siteJs.includes("$('#modal-copy-prompt')") && siteJs.includes('COMPLETE SVG SOURCE TO EDIT') && !siteJs.includes('[paste the SVG here]') && !siteJs.includes('[describe your edit here') && !siteJs.includes('Here is the SVG:'));
const oa = JSON.parse(fs.readFileSync(R('openapi.json'), 'utf8'));
ok('openapi documents studio, blocks + fonts paths and MCP tools', !!oa.paths['/studio/studio.json'] && !!oa.paths['/studio/{slug}/index.html'] && !!oa.paths['/blocks/index.json'] && !!oa.paths['/blocks/blocks.css'] && !!oa.paths['/fonts/index.json'] && !!oa.paths['/fonts.html'] && !!oa.components.schemas.StudioDesign && !!oa.components.schemas.WebFontCatalog && !!oa.components.schemas.WebFont && oa['x-mcp'].tools.includes('get_studio_design') && oa['x-mcp'].tools.includes('get_block') && oa['x-mcp'].tools.includes('search_fonts') && oa['x-mcp'].tools.includes('get_font') && oa['x-mcp'].tools.length === 12 && oa['x-mcp'].resources.includes('heysvgs://studio/{slug}'));
ok('robots.txt, sitemap.xml (incl. studio + fonts pages), 404.html, og-image.png', fs.existsSync(R('robots.txt')) && fs.existsSync(R('404.html')) && fs.existsSync(R('assets/og-image.png')) && fs.readFileSync(R('sitemap.xml'), 'utf8').includes('/fonts.html') && studio.every((d) => fs.readFileSync(R('sitemap.xml'), 'utf8').includes(`/studio/${d.slug}/index.html`)));

console.log('\nPack zip');
const zip = fs.readFileSync(R('heysvgs-pack.zip'));
const names = [];
for (let i = 0; i < zip.length - 46; i++) if (zip[i] === 0x50 && zip[i + 1] === 0x4b && zip[i + 2] === 0x01 && zip[i + 3] === 0x02) { const n = zip.readUInt16LE(i + 28); names.push(zip.slice(i + 46, i + 46 + n).toString()); }
ok('zip includes studio pages, blocks, fonts catalog/page, hackathon docs, fonts.css, 404/robots/sitemap, og-image', names.some((n) => n.startsWith('studio/broadsheet/index.html')) && names.some((n) => n === 'studio/forest-mist/fonts.css') && names.includes('blocks/index.json') && names.includes('blocks/blocks.css') && names.includes('blocks/blocks.mjs') && names.includes('fonts/index.json') && names.includes('fonts.html') && names.includes('fonts.js') && names.includes('fonts.css') && names.includes('docs/FONT-LIBRARY.md') && names.includes('docs/HACKATHON-KIT.md') && names.includes('docs/hackathon/README-TEMPLATE.md') && names.includes('404.html') && names.includes('robots.txt') && names.includes('sitemap.xml') && names.includes('assets/og-image.png'), `${names.length} files, ${(zip.length / 1024 / 1024).toFixed(1)} MB`);

console.log('\nMCP stdio selftest');
let st = null;
try { st = JSON.parse(execFileSync(process.execPath, [R('runtime/mcp-server.mjs'), '--selftest'], { encoding: 'utf8' })); } catch (e) { st = null; }
ok('runtime/mcp-server.mjs --selftest ok (12 tools incl. search_fonts/get_font, resources)', st && st.ok === true && st.checks.every((c) => c.ok) && st.checks.some((c) => c.name === 'tools/list' && /12 tools/.test(c.extra || '')) && st.checks.some((c) => c.name === 'resources/list' && /\d+ resources/.test(c.extra || '')) && st.checks.some((c) => c.name === 'get_block' && c.ok) && st.checks.some((c) => c.name === 'search_fonts' && c.ok) && st.checks.some((c) => c.name === 'get_font' && c.ok), st ? `${st.checks.length} checks` : 'failed');

console.log(`\n${pass}/${pass + failed.length} local checks passed${failed.length ? ' — FAILED: ' + failed.join(', ') : ''}`);
process.exit(failed.length ? 1 : 0);
