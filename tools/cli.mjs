#!/usr/bin/env node
// HeySVGs CLI v3 — one toolbox for SVGs (1,200), UI themes (150 in 12 categories), 3D models (22 ComfyUI textured),
// docs, palettes, the unified API and the MCP server.
// Usage:
//   node tools/cli.mjs list
//   node tools/cli.mjs search <query> [--type svgs|themes|models|all] [--category <slug>] [--collection heysvgs|hackpack] [--limit <n>] [--json]
//   node tools/cli.mjs info <id>
//   node tools/cli.mjs get <id> [--palette <name>] [--tokens primary=#10B981,accent=#FDE047] [--speed 0.8] [--out file.svg] [--json]
//   node tools/cli.mjs themes [--json]         (alias: styles)
//   node tools/cli.mjs theme <slug> [--json]   (alias: style)
//   node tools/cli.mjs models [--json]
//   node tools/cli.mjs model <id> [--out file.glb] [--data-uri] [--json]
//   node tools/cli.mjs palettes
//   node tools/cli.mjs api [--json]
//   node tools/cli.mjs mcp [--selftest|--list-tools|--help]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { normalizeTokens, tokensToStyle, SVG_TOKEN_NAMES, HP_TOKEN_NAMES } from '../runtime/customize.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'svg', 'index.json');

if (!fs.existsSync(manifestPath)) {
  console.error('svg/index.json not found. Run "node tools/build.mjs" first.');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const themes = manifest.styles || [];
const models = JSON.parse(fs.readFileSync(path.join(root, 'models-3d.json'), 'utf8')).models || [];
const byId = new Map(manifest.items.map((it) => [it.id, it]));
const modelById = new Map(models.map((m) => [m.id, m]));

const argv = process.argv.slice(2);
const command = (argv.shift() || 'help').toLowerCase();

function parseFlags(args) {
  const flags = {};
  const rest = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = args[i + 1];
      if (next === undefined || next.startsWith('--')) flags[key] = true;
      else { flags[key] = next; i++; }
    } else rest.push(a);
  }
  return { flags, rest };
}
function parseTokenString(str) {
  const out = {};
  for (const pair of String(str).split(/[;,]/)) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    out[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
  }
  return out;
}
function fail(msg) { console.error('✖ ' + msg); process.exit(1); }
function itemSystem(it) {
  if (it.collection !== 'hackpack') return 'svg';
  if ((it.hpTokens || []).length) return 'hp';
  if (it.usesColor) return 'color';
  return 'plain';
}

/* ───────────────────────────── list / search / info ───────────────────────────── */
function cmdList() {
  console.log(`HeySVGs v${manifest.version} — ${manifest.total} SVGs · ${themes.length} UI themes · ${models.length} 3D models\n`);
  for (const col of manifest.collections || []) {
    console.log(`SVGs · ${col.name} collection — ${col.count}`);
    for (const c of manifest.categories.filter((x) => x.collection === col.id)) console.log(`  ${String(c.count).padStart(5)}  ${c.slug.padEnd(16)} ${c.name}`);
    console.log('');
  }
  console.log(`UI Themes — ${themes.length}  : node tools/cli.mjs themes`);
  console.log(`3D Models — ${models.length}  : node tools/cli.mjs models`);
  console.log('Docs & tools   : node tools/cli.mjs api · node tools/cli.mjs mcp (MCP server) · README.md · AGENTS.md · docs/MCP.md');
}

function cmdSearch(args) {
  const { flags, rest } = parseFlags(args);
  const q = rest.join(' ').trim().toLowerCase();
  const terms = q ? q.split(/\s+/) : [];
  const type = flags.type || 'svgs';
  const limit = flags.limit ? Math.max(1, parseInt(flags.limit, 10) || 20) : 0;
  const slice = (arr) => (limit ? arr.slice(0, limit) : arr);

  if (type === 'themes' || type === 'styles' || type === 'all') {
    const list = slice(themes.filter((s) => { if (!terms.length) return true; const hay = `${s.slug} ${s.name} ${s.tagline} ${s.description} ${s.product}`.toLowerCase(); return terms.every((t) => hay.includes(t)); }));
    if (flags.json) { console.log(JSON.stringify(list, null, 2)); return; }
    console.log(`${list.length} UI theme${list.length === 1 ? '' : 's'}${q ? ` for "${q}"` : ''}:\n`);
    for (const s of list) console.log(`  ${String(s.number).padStart(2, '0')}  ${s.slug.padEnd(16)} ${s.name} — ${s.tagline}`);
    if (type === 'themes' || type === 'styles') { console.log('\nInspect one: node tools/cli.mjs theme <slug>'); return; }
    console.log('');
  }
  if (type === 'models' || type === 'all') {
    const list = slice(models.filter((m) => { if (flags.category && m.category !== flags.category) return false; if (!terms.length) return true; const hay = `${m.id} ${m.name} ${m.category} ${m.desc} ${m.tags.join(' ')}`.toLowerCase(); return terms.every((t) => hay.includes(t)); }));
    if (flags.json && type === 'models') { console.log(JSON.stringify(list, null, 2)); return; }
    console.log(`${list.length} 3D model${list.length === 1 ? '' : 's'}${q ? ` for "${q}"` : ''} (categories: productivity | commerce | communication | lifestyle | devices | finance | symbols):\n`);
    for (const m of list) console.log(`  ${m.id.padEnd(18)} ${m.name} — ${m.desc} (${m.triangles} tris, ${m.bytes} bytes)`);
    if (type === 'models') { console.log('\nExport one: node tools/cli.mjs model <id> --out model.glb'); return; }
    console.log('');
  }
  if (type === 'themes' || type === 'models') return;

  let items = manifest.items.filter((it) => {
    if (flags.category && it.category !== flags.category) return false;
    if (flags.collection && it.collection !== flags.collection) return false;
    if (!terms.length) return true;
    const hay = `${it.id} ${it.name} ${it.desc} ${(it.tags || []).join(' ')} ${it.category}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
  items = slice(items);
  if (flags.json) {
    console.log(JSON.stringify(items.map((it) => ({ id: it.id, name: it.name, category: it.category, collection: it.collection, desc: it.desc, tokens: it.tokens, hpTokens: it.hpTokens, motion: it.motion, tags: it.tags, w: it.w, h: it.h, file: it.file, viewBox: it.viewBox })), null, 2));
    return;
  }
  if (!items.length) { console.log('No matches. Try a broader keyword or "node tools/cli.mjs list".'); return; }
  console.log(`${items.length} SVG${items.length === 1 ? '' : 's'}${q ? ` for "${q}"` : ''}${flags.category ? ` in ${flags.category}` : ''}${flags.collection ? ` (${flags.collection})` : ''}:\n`);
  for (const it of items) {
    const toks = itemSystem(it) === 'hp' ? '--hp: ' + (it.hpTokens || []).join(',') + (it.usesColor ? ',color' : '') : itemSystem(it) === 'color' ? 'color (currentColor)' : '--svg: ' + ((it.tokens || []).join(',') || '—');
    console.log(`  ${it.id}  ·  ${it.category}  ·  ${it.w}×${it.h}`);
    console.log(`    ${it.name} — ${it.desc}`);
    console.log(`    tokens: ${toks}`);
  }
  console.log('\nGet one with: node tools/cli.mjs get <id> --tokens primary=#10B981 --out asset.svg');
}

function cmdInfo(args) {
  const id = args[0];
  if (!id) fail('Usage: node tools/cli.mjs info <id>');
  const it = byId.get(id);
  if (it) { const { file, ...meta } = it; console.log(JSON.stringify({ type: 'svg', ...meta, file, path: path.join('svg', file), system: itemSystem(it) }, null, 2)); return; }
  const m = modelById.get(id);
  if (m) { console.log(JSON.stringify({ type: '3d-model', ...m, path: m.file, url: '/' + m.file }, null, 2)); return; }
  const t = themes.find((x) => x.slug === id);
  if (t) { console.log(JSON.stringify({ type: 'ui-theme', ...t, path: t.file }, null, 2)); return; }
  fail(`Unknown id "${id}". Try "node tools/cli.mjs search ${id}", "themes" or "models".`);
}

/* ───────────────────────────── svg get / customize ───────────────────────────── */
function hpFromPalette(pal, allowed) {
  const pick = (...keys) => keys.find((k) => allowed.has(k));
  const cand = { accent: pal.primary, 'accent-2': pal.accent, 'accent-3': pal.secondary, ink: pal.ink, surface: pal.surface, sky: pal.secondary, pink: pal.blush || pal.accent, yellow: pal.accent, mint: pal.secondary, lilac: pal.secondary };
  if (!allowed.has('accent')) { const target = pick('accent-2', 'accent-3', 'yellow', 'pink', 'sky', 'mint', 'lilac'); if (target) cand[target] = pal.primary; }
  const out = {};
  for (const k of HP_TOKEN_NAMES) if (k !== 'color' && allowed.has(k) && cand[k] !== undefined) out[k] = cand[k];
  return out;
}
function hpFromTokens(norm, allowed) {
  const pick = (...keys) => keys.find((k) => allowed.has(k));
  const out = {};
  const put = (k, v) => { if (k && v !== undefined) out[k] = v; };
  if (norm.primary !== undefined) put(pick('accent', 'accent-2', 'accent-3'), norm.primary);
  if (norm.secondary !== undefined) put(pick('accent-2', 'accent-3', 'accent'), norm.secondary);
  if (norm.tertiary !== undefined) put(pick('accent-3', 'accent-2'), norm.tertiary);
  for (const k of ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac']) {
    if (norm[k] === undefined) continue;
    if (allowed.has(k)) out[k] = norm[k];
    else if (k === 'accent' && norm.primary === undefined) put(pick('accent-2', 'accent-3'), norm[k]);
  }
  return out;
}
function buildCustomised(it, flags) {
  const system = itemSystem(it);
  const norm = normalizeTokens(flags.tokens && flags.tokens !== true ? parseTokenString(flags.tokens) : {});
  if (flags.speed !== undefined && flags.speed !== true) norm.speed = normalizeTokens({ speed: flags.speed }).speed;
  let pal = null;
  if (flags.palette) {
    pal = manifest.palettes[String(flags.palette).toLowerCase()];
    if (!pal) fail(`Unknown palette "${flags.palette}". Available: ${Object.keys(manifest.palettes).join(', ')}`);
  }
  let used = {};
  let style = '';
  if (system === 'svg') {
    const allowed = new Set([...(it.tokens || []), ...(it.motion === 'css' ? ['speed'] : [])]);
    const cand = pal ? { primary: pal.primary, secondary: pal.secondary, accent: pal.accent, ink: pal.ink, surface: pal.surface } : {};
    const merged = { ...cand, ...norm };
    for (const k of SVG_TOKEN_NAMES) if (allowed.has(k) && merged[k] !== undefined) used[k] = merged[k];
    style = tokensToStyle(used, 'svg');
  } else if (system === 'hp') {
    const allowed = new Set(it.hpTokens || []);
    used = { ...(pal ? hpFromPalette(pal, allowed) : {}), ...hpFromTokens(norm, allowed) };
    if (it.usesColor && (norm.color ?? norm.primary ?? (pal ? pal.primary : undefined)) !== undefined) used.color = norm.color ?? norm.primary ?? pal.primary;
    style = tokensToStyle(used, 'hp');
  } else if (system === 'color') {
    const c = norm.color ?? norm.accent ?? norm.primary ?? (pal ? pal.primary : undefined);
    if (c !== undefined) { used.color = c; style = tokensToStyle(used, 'color'); }
  }
  let svg = fs.readFileSync(path.join(root, 'svg', it.file), 'utf8');
  if (style) svg = svg.replace(/^<svg\b/, `<svg style="${style}"`);
  return { svg, tokens: used, style };
}
function cmdGet(args) {
  const { flags, rest } = parseFlags(args);
  const id = rest[0];
  if (!id) fail('Usage: node tools/cli.mjs get <id> [--tokens primary=#10B981] [--palette sun] [--speed 0.8] [--out file.svg]');
  const it = byId.get(id);
  if (it) {
    if (flags.speed !== undefined && it.motion !== 'css') console.error(`! ${it.id} uses ${it.motion === 'smil' ? 'SMIL' : 'no'} animation — --speed applies to CSS-animated HeySVGs assets only.`);
    const { svg, tokens, style } = buildCustomised(it, flags);
    if (flags.json) { console.log(JSON.stringify({ id: it.id, name: it.name, file: it.file, system: itemSystem(it), tokens, style, svg }, null, 2)); return; }
    if (flags.out) {
      const out = path.resolve(process.cwd(), String(flags.out));
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, svg + '\n', 'utf8');
      console.error(`✔ ${it.id} → ${out}${style ? '  (' + style + ')' : ''}`);
    } else process.stdout.write(svg + '\n');
    return;
  }
  if (modelById.get(id)) return cmdModel([id, ...(flags.out ? ['--out', flags.out] : []), ...(flags.json ? ['--json'] : [])]);
  fail(`Unknown id "${id}". Try "node tools/cli.mjs search ${id}", "themes" or "models".`);
}

/* ───────────────────────────── themes ───────────────────────────── */
function cmdThemes(args) {
  const { flags } = parseFlags(args);
  if (flags.json) { console.log(JSON.stringify(themes, null, 2)); return; }
  console.log(`${themes.length} UI themes — live pages in styles/<slug>.html, token CSS in themes/<slug>.css, briefs in docs/styles/<slug>.md\n`);
  for (const s of themes) console.log(`  ${String(s.number).padStart(2, '0')}  ${s.slug.padEnd(16)} ${s.name} — ${s.tagline}`);
  console.log('\nInspect one: node tools/cli.mjs theme <slug>');
}
function cmdTheme(args) {
  const { flags, rest } = parseFlags(args);
  const slug = rest[0];
  if (!slug) fail('Usage: node tools/cli.mjs theme <slug>   (list slugs with "node tools/cli.mjs themes")');
  const s = themes.find((x) => x.slug === slug);
  if (!s) fail(`Unknown theme "${slug}". Run "node tools/cli.mjs themes".`);
  const briefPath = path.join(root, 'docs', 'styles', `${slug}.md`);
  const brief = fs.existsSync(briefPath) ? fs.readFileSync(briefPath, 'utf8') : '';
  const css = fs.existsSync(path.join(root, 'themes', `${slug}.css`)) ? fs.readFileSync(path.join(root, 'themes', `${slug}.css`), 'utf8') : '';
  if (flags.json) { console.log(JSON.stringify({ ...s, cssContent: css, brief }, null, 2)); return; }
  console.log(css);
  console.log(brief);
  console.log(`\n---\nLive demo : ${s.file}\nToken CSS  : themes/${slug}.css\nBrief      : docs/styles/${slug}.md\nKit        : styles/kit.css + styles/kit.js`);
}

/* ───────────────────────────── 3D models ───────────────────────────── */
function cmdModels(args) {
  const { flags } = parseFlags(args);
  if (flags.json) { console.log(JSON.stringify(models, null, 2)); return; }
  console.log(`${models.length} 3D models (glTF 2.0 binary .glb, Y-up) — files in models3d/<id>.glb\n`);
  for (const m of models) console.log(`  ${m.id.padEnd(18)} ${m.category.padEnd(11)} ${String(m.triangles).padStart(4)} tris  ${String(m.bytes).padStart(5)} B  ${m.name} — ${m.desc}`);
  console.log('\nExport one: node tools/cli.mjs model <id> --out model.glb');
}
function cmdModel(args) {
  const { flags, rest } = parseFlags(args);
  const id = rest[0];
  if (!id) fail('Usage: node tools/cli.mjs model <id> [--out file.glb] [--data-uri] [--json]');
  const m = modelById.get(id);
  if (!m) fail(`Unknown 3D model "${id}". Available: ${models.map((x) => x.id).join(', ')}`);
  const file = path.join(root, m.file);
  if (flags.json) {
    const meta = { ...m, url: '/' + m.file };
    if (flags['data-uri']) meta.dataUri = 'data:model/gltf-binary;base64,' + fs.readFileSync(file).toString('base64');
    console.log(JSON.stringify(meta, null, 2));
    return;
  }
  if (flags['data-uri']) { process.stdout.write('data:model/gltf-binary;base64,' + fs.readFileSync(file).toString('base64') + '\n'); return; }
  if (flags.out) {
    const out = path.resolve(process.cwd(), String(flags.out));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.copyFileSync(file, out);
    console.error(`✔ ${m.id} → ${out} (${m.triangles} tris, ${m.bytes} bytes, ${m.materials.map((x) => x.color).join(' ')})`);
  } else {
    process.stdout.write(fs.readFileSync(file));
  }
}

/* ───────────────────────────── palettes / api / mcp ───────────────────────────── */
function cmdPalettes() {
  console.log('Built-in palettes (use with --palette <name>):\n');
  for (const [name, p] of Object.entries(manifest.palettes)) console.log(`  ${name.padEnd(9)} primary ${p.primary}  secondary ${p.secondary}  accent ${p.accent}  ink ${p.ink}  surface ${p.surface}`);
}
function cmdApi(args) {
  const { flags } = parseFlags(args);
  if (flags.json) { console.log(fs.readFileSync(path.join(root, 'api.json'), 'utf8')); return; }
  console.log(`HeySVGs unified API v${manifest.version}

  GET  /api  ·  /api.json           Unified catalog (CORS): ${manifest.total} SVGs (with source), ${themes.length} UI themes, ${models.length} 3D models, fonts, guides, downloads
  GET  /svg/index.json              SVG manifest (metadata only)
  GET  /ui-themes.json              UI themes index (tokens, fonts, page, css, brief)
  GET  /models-3d.json              3D models index (GLB metadata)
  GET  /openapi.json                OpenAPI 3.1 specification
  POST /mcp                         MCP server (JSON-RPC 2.0 over HTTP) · GET /mcp returns endpoint info
  GET  /svg/<category>/<id>.svg     Raw SVG files
  GET  /styles/<slug>.html          Live UI theme pages
  GET  /themes/<slug>.css           UI theme token CSS
  GET  /models3d/<id>.glb           Raw GLB models
  GET  /heysvgs-pack.zip            Complete pack download

Local server : node tools/serve.mjs          → http://localhost:4173/
MCP (stdio)  : node runtime/mcp-server.mjs   (see docs/MCP.md, mcp.example.json)
Deploy       : npx wrangler deploy (Cloudflare)  ·  npx vercel deploy --prod (Vercel)`);
}
function cmdMcp(args) {
  const server = path.join(root, 'runtime', 'mcp-server.mjs');
  const child = spawn(process.execPath, [server, ...args], { stdio: 'inherit' });
  child.on('exit', (code) => process.exit(code || 0));
}

function cmdHelp() {
  console.log(`HeySVGs CLI v${manifest.version} — ${manifest.total} SVGs · ${themes.length} UI themes · ${models.length} 3D models

Commands:
  list                                                 Resource overview (SVG categories, themes, models, docs)
  search <query> [--type svgs|themes|models|all] [--category <slug>] [--collection heysvgs|hackpack] [--limit n] [--json]
                                                       Search SVGs (default), UI themes, 3D models or everything
  info <id>                                            Metadata for an SVG id, theme slug or 3D model id (JSON)
  get <id> [options]                                   Print/save an SVG with optional customisation (or pass a 3D model id)
      --tokens primary=#10B981,accent=#FDE047        Colour token overrides (auto-mapped to --svg-* / --hp-* / color)
      --palette <name>                                 Apply a built-in palette (see "palettes")
      --speed <number>                                 Animation speed multiplier for CSS-animated assets
      --out <file>                                     Write to a file instead of stdout ·  --json  emit JSON
  themes [--json]                                      List the 150 UI themes          (alias: styles)
  theme <slug> [--json]                                Print a theme's token CSS + agent brief   (alias: style)
  models [--json]                                      List the 22 ComfyUI 3D models
  model <id> [--out file.glb] [--data-uri] [--json]   Export a GLB model (default: binary to stdout)
  palettes                                             List built-in palettes
  api [--json]                                         Print unified API endpoints     (--json dumps api.json)
  mcp [--selftest|--list-tools|--help]                Start the MCP stdio server / run its self-test
  help

Examples:
  node tools/cli.mjs search panda
  node tools/cli.mjs search rocket --type all --limit 6
  node tools/cli.mjs get char-astro-coral --tokens primary=#0EA5E9,accent=#F472B6 --speed 0.8 --out hero.svg
  node tools/cli.mjs get hp-ill-launch-day --palette ocean --out launch.svg
  node tools/cli.mjs theme glass > glass.md
  node tools/cli.mjs model model-folder --out folder.glb
  node tools/cli.mjs mcp --selftest`);
}

switch (command) {
  case 'list': case 'categories': cmdList(); break;
  case 'search': case 'find': cmdSearch(argv); break;
  case 'info': case 'show': cmdInfo(argv); break;
  case 'get': case 'export': cmdGet(argv); break;
  case 'themes': case 'styles': cmdThemes(argv); break;
  case 'theme': case 'style': cmdTheme(argv); break;
  case 'models': cmdModels(argv); break;
  case 'model': cmdModel(argv); break;
  case 'palettes': cmdPalettes(); break;
  case 'api': cmdApi(argv); break;
  case 'mcp': cmdMcp(argv); break;
  case 'help': case '--help': case '-h': cmdHelp(); break;
  default: fail(`Unknown command "${command}". Run "node tools/cli.mjs help".`);
}
