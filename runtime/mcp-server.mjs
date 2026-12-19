#!/usr/bin/env node
// HeySVGs MCP server — Model Context Protocol over stdio (JSON-RPC 2.0,
// newline-delimited). Zero dependencies. Works from any MCP client
// (Claude Desktop, Claude Code, Codex, OpenCode, Cursor, ...).
//
//   Local files (default):   node runtime/mcp-server.mjs
//   Remote deployment:       HEYSVGS_API=https://your-deploy.example/api node runtime/mcp-server.mjs
//   Debug helpers:           --help | --list-tools | --selftest
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { createMcpHandler, SERVER_INFO } from './mcp-core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(process.env.HEYSVGS_ROOT || path.join(here, '..'));
const cliArgs = process.argv.slice(2);

function toBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

async function buildContext() {
  const remote = (process.env.HEYSVGS_API || '').trim();
  if (remote) {
    const base = remote.replace(/\/api(\.json)?\/?$/, '').replace(/\/$/, '');
    const res = await fetch(base + '/api.json');
    if (!res.ok) throw new Error(`Could not fetch remote catalog ${base}/api.json (HTTP ${res.status})`);
    const catalog = await res.json();
    return {
      catalog,
      loadText: async (rel) => {
        const r = await fetch(`${base}/${String(rel).replace(/^\/+/, '')}`);
        if (!r.ok) throw new Error(`Remote file not found: ${rel} (HTTP ${r.status})`);
        return r.text();
      },
      loadBase64: async (rel) => {
        const r = await fetch(`${base}/${String(rel).replace(/^\/+/, '')}`);
        if (!r.ok) throw new Error(`Remote file not found: ${rel} (HTTP ${r.status})`);
        return toBase64(await r.arrayBuffer());
      },
      source: base,
    };
  }
  const catalogPath = path.join(root, 'api.json');
  if (!fs.existsSync(catalogPath)) throw new Error(`Catalog not found at ${catalogPath}. Run "node tools/build.mjs" first (or set HEYSVGS_ROOT / HEYSVGS_API).`);
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  return {
    catalog,
    loadText: async (rel) => fs.promises.readFile(path.join(root, rel), 'utf8'),
    loadBase64: async (rel) => (await fs.promises.readFile(path.join(root, rel))).toString('base64'),
    source: root,
  };
}

const HELP = `HeySVGs MCP server v${SERVER_INFO.version} (stdio transport, JSON-RPC 2.0)

Usage:
  node runtime/mcp-server.mjs                 Start the MCP server on stdin/stdout
  node runtime/mcp-server.mjs --list-tools    Print tool, resource and prompt names (JSON)
  node runtime/mcp-server.mjs --selftest      Run an in-process protocol self-test
  node runtime/mcp-server.mjs --help          Show this message

Environment:
  HEYSVGS_ROOT   Folder that contains api.json, svg/, models3d/, docs/ (default: repo root)
  HEYSVGS_API    Remote catalog URL (e.g. https://your-deploy.example/api) — proxies files over HTTP

MCP client configuration (e.g. mcp.json / claude_desktop_config.json):
  {
    "mcpServers": {
      "heysvgs": { "command": "node", "args": ["${path.join(root, 'runtime', 'mcp-server.mjs').replace(/\\/g, '/')}"] }
    }
  }

Tools: list_resources, search_assets, get_svg, customize_svg, get_ui_theme, get_studio_design, get_block, get_3d_model, search_fonts, get_font, list_palettes, get_guide
Resources: heysvgs://catalog, heysvgs://svg/{id}, heysvgs://theme/{slug}, heysvgs://studio/{slug}, heysvgs://font/{id}, heysvgs://model/{id}, heysvgs://guide/{id}
Prompts: use-svg, build-ui-theme, use-3d-model`;

async function selftest() {
  const ctx = await buildContext();
  const handler = createMcpHandler(ctx);
  const call = (method, params, id = 1) => handler.handleRpc({ jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) });
  const checks = [];
  const check = (name, cond, extra = '') => { checks.push({ name, ok: !!cond, extra }); };
  const init = await call('initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'selftest', version: '1' } });
  check('initialize', init.result && init.result.serverInfo && init.result.serverInfo.name === 'heysvgs' && init.result.capabilities.tools);
  const tl = await call('tools/list', {});
  check('tools/list', tl.result && tl.result.tools.length === 12, `${tl.result?.tools?.length} tools`);
  const lr = await call('tools/call', { name: 'list_resources', arguments: {} });
  const lrData = lr.result?.structuredContent;
  check('list_resources', lrData && lrData.counts && lrData.counts.svgs >= 1200 && lrData.counts.uiThemes === 150 && lrData.counts.models3d >= 22 && lrData.counts.blocks >= 18, JSON.stringify(lrData?.counts || {}));
  const sa = await call('tools/call', { name: 'search_assets', arguments: { query: 'rocket', limit: 6 } });
  const saData = sa.result?.structuredContent;
  check('search_assets', saData && saData.results.length > 0 && saData.results.every((r) => r.type), `${saData?.results?.length} results`);
  const gs = await call('tools/call', { name: 'get_svg', arguments: { id: 'char-astro-coral' } });
  check('get_svg', gs.result?.structuredContent?.svg?.startsWith('<svg'), 'svg bytes ' + (gs.result?.structuredContent?.svg?.length || 0));
  const cs = await call('tools/call', { name: 'customize_svg', arguments: { id: 'hp-ill-launch-day', palette: 'ocean' } });
  const csData = cs.result?.structuredContent;
  check('customize_svg (hp palette)', csData?.svg?.includes('--hp-accent:#3B82F6') && csData.system === 'hp');
  const cs2 = await call('tools/call', { name: 'customize_svg', arguments: { id: 'hp-icon-alien', tokens: { color: '#E11D48' } } });
  check('customize_svg (color icon)', cs2.result?.structuredContent?.svg?.includes('style="color:#E11D48"'));
  const cs3 = await call('tools/call', { name: 'customize_svg', arguments: { id: 'char-astro-coral', tokens: { primary: '#10B981' }, speed: 0.8 } });
  check('customize_svg (svg speed)', cs3.result?.structuredContent?.svg?.includes('--svg-primary:#10B981') && cs3.result?.structuredContent?.svg?.includes('--svg-speed:0.8'));
  const gt = await call('tools/call', { name: 'get_ui_theme', arguments: { slug: 'neobrutalist' } });
  check('get_ui_theme', gt.result?.structuredContent?.tokens?.['--k-accent'] === '#C8FF2E' && gt.result.structuredContent.brief.length > 500, 'brief ' + (gt.result?.structuredContent?.brief?.length || 0) + ' chars');
  const gm = await call('tools/call', { name: 'get_3d_model', arguments: { id: 'model-folder', includeData: true } });
  const gmData = gm.result?.structuredContent;
  check('get_3d_model', gmData?.dataUri?.startsWith('data:model/gltf-binary;base64,') && gmData.triangles > 0, `${gmData?.triangles} tris, ${gmData?.bytes} bytes`);
  const gg = await call('tools/call', { name: 'get_guide', arguments: { id: 'theme-glass' } });
  check('get_guide (theme brief)', gg.result?.structuredContent?.content?.includes('Glassmorphism'), (gg.result?.structuredContent?.content?.length || 0) + ' chars');
  const rl = await call('resources/list', {});
  check('resources/list', (rl.result?.resources?.length ?? 0) >= 199, `${rl.result?.resources?.length} resources`);
const rlStudio = await call('tools/call', { name: 'get_studio_design', arguments: { slug: 'noir-gold' } });
check('get_studio_design', rlStudio.result?.structuredContent?.slug === 'noir-gold' && rlStudio.result.structuredContent.page === '/studio/noir-gold/index.html' && rlStudio.result.structuredContent.palette?.length >= 5, rlStudio.result?.structuredContent?.designFamily);
const saStudio = await call('tools/call', { name: 'search_assets', arguments: { query: 'arcade', type: 'studio', limit: 4 } });
check('search_assets studio', saStudio.result?.structuredContent?.results?.length > 0 && saStudio.result.structuredContent.results.every((r) => r.type === 'studio-design'), `${saStudio.result?.structuredContent?.results?.length} studio results`);
const rrStudio = await call('resources/read', { uri: 'heysvgs://studio/forest-mist' });
check('resources/read studio', rrStudio.result?.contents?.[0]?.text?.includes('<!DOCTYPE html') || rrStudio.result?.contents?.[0]?.text?.includes('<!doctype html'), `${rrStudio.result?.contents?.[0]?.text?.length || 0} chars`);
const saBlocks = await call('tools/call', { name: 'search_assets', arguments: { query: 'pricing', type: 'blocks', limit: 5 } });
check('search_assets blocks', saBlocks.result?.structuredContent?.results?.length > 0 && saBlocks.result.structuredContent.results.every((r) => r.type === 'block'), `${saBlocks.result?.structuredContent?.results?.length} block results`);
const gb = await call('tools/call', { name: 'get_block', arguments: { id: 'hero', style: 'neobrutalist' } });
const gbData = gb.result?.structuredContent;
check('get_block', gbData?.id === 'hero' && gbData.html?.includes('bk-') && gbData.css?.includes('.bk-') && gbData.tokensCss?.includes('--k-accent') && gbData.attributes?.includes('data-style="neobrutalist"'), `html ${gbData?.html?.length || 0} chars`);
const ggHack = await call('tools/call', { name: 'get_guide', arguments: { id: 'hackathon-kit' } });
check('get_guide (hackathon)', ggHack.result?.structuredContent?.content?.includes('Hackathon'), (ggHack.result?.structuredContent?.content?.length || 0) + ' chars');
const sf = await call('tools/call', { name: 'search_fonts', arguments: { query: 'playfair', limit: 5 } });
const sfData = sf.result?.structuredContent;
check('search_fonts', sfData && sfData.totalFamilies >= 3000 && sfData.results.length > 0 && sfData.results.every((r) => r.type === 'web-font' && r.id && r.previewCssUrl), `${sfData?.matched} matched / ${sfData?.totalFamilies} families`);
const gf = await call('tools/call', { name: 'get_font', arguments: { id: 'playfair-display', context: 'hero', text: 'Ship it beautifully', weight: 700 } });
const gfData = gf.result?.structuredContent;
check('get_font', gfData && gfData.name === 'Playfair Display' && gfData.previewCssUrls?.[0]?.includes('fonts.googleapis.com') && gfData.embed?.includes('font-family') && gfData.agentPrompt?.includes('Playfair Display') && gfData.agentPrompt?.includes('Ship it beautifully'), `css ${gfData?.previewCssUrls?.[0]?.slice(0, 48)}…`);
const sff = await call('tools/call', { name: 'search_fonts', arguments: { source: 'fontlibrary', category: 'display', limit: 3 } });
check('search_fonts (fontlibrary display)', sff.result?.structuredContent?.results?.length > 0 && sff.result.structuredContent.results.every((r) => r.sources.includes('fontlibrary')), `${sff.result?.structuredContent?.matched} matched`);
const rrFont = await call('resources/read', { uri: 'heysvgs://font/inter' });
check('resources/read font', rrFont.result?.contents?.[0]?.text?.includes('"id": "inter"') && rrFont.result.contents[0].text.includes('agentPrompt'), `${rrFont.result?.contents?.[0]?.text?.length || 0} chars`);
  const rr = await call('resources/read', { uri: 'heysvgs://svg/icon-heart' });
  check('resources/read svg', rr.result?.contents?.[0]?.text?.includes('icon-heart'));
  const rm = await call('resources/read', { uri: 'heysvgs://model/model-folder' });
  check('resources/read model blob', rm.result?.contents?.[0]?.blob?.length > 100);
  const pg = await call('prompts/get', { name: 'build-ui-theme', arguments: { slug: 'glass' } });
  check('prompts/get', pg.result?.messages?.[0]?.content?.text?.includes('glass'));
  const bad = await call('tools/call', { name: 'get_svg', arguments: { id: 'nope' } });
  check('error handling (unknown id → isError)', bad.result?.isError === true);
  const unk = await call('bogus/method', {});
  check('error handling (unknown method → -32601)', unk.error?.code === -32601);
  const note = await handler.handleRpc({ jsonrpc: '2.0', method: 'notifications/initialized' });
  check('notifications produce no response', note === null);
  const failed = checks.filter((c) => !c.ok);
  return { ok: failed.length === 0, source: ctx.source, checks };
}

/* ───────────────────────────── entry point ───────────────────────────── */
if (cliArgs.includes('--help') || cliArgs.includes('-h')) {
  console.log(HELP);
  process.exit(0);
}

if (cliArgs.includes('--selftest')) {
  selftest().then((r) => { console.log(JSON.stringify(r, null, 2)); process.exit(r.ok ? 0 : 1); }).catch((e) => { console.error(e.stack || String(e)); process.exit(1); });
} else if (cliArgs.includes('--list-tools')) {
  buildContext().then((ctx) => {
    const h = createMcpHandler(ctx);
    console.log(JSON.stringify({ server: h.serverInfo, tools: h.tools.map((t) => ({ name: t.name, description: t.description, inputSchema: t.inputSchema })), prompts: h.prompts }, null, 2));
  }).catch((e) => { console.error(String(e)); process.exit(1); });
} else {
  main().catch((err) => { console.error('[heysvgs-mcp] fatal:', err && err.stack ? err.stack : err); process.exit(1); });
}

async function main() {
  const ctx = await buildContext();
  const handler = createMcpHandler(ctx);
  const send = (obj) => { process.stdout.write(JSON.stringify(obj) + '\n'); };
  process.stderr.write(`[heysvgs-mcp] v${ctx.catalog.version} ready · ${ctx.catalog.counts?.svgs} SVGs · ${ctx.catalog.counts?.uiThemes} UI themes · ${ctx.catalog.counts?.models3d} 3D models · source: ${ctx.source}\n`);
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  let chain = Promise.resolve();
  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    chain = chain.then(async () => {
      let msg;
      try { msg = JSON.parse(trimmed); } catch (_) { send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); return; }
      try {
        const res = await handler.handleRpc(msg);
        if (res !== null && res !== undefined) send(res);
      } catch (err) {
        send({ jsonrpc: '2.0', id: msg && 'id' in msg ? msg.id : null, error: { code: -32603, message: 'Internal error', data: err && err.message ? err.message : String(err) } });
      }
    });
  });
  rl.on('close', () => { chain.finally(() => process.exit(0)); });
  process.on('uncaughtException', (err) => { process.stderr.write('[heysvgs-mcp] uncaught: ' + (err && err.stack ? err.stack : err) + '\n'); });
}
