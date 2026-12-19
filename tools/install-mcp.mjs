#!/usr/bin/env node
// HeySVGs MCP installer + verifier — zero dependencies (Node 18+ ESM).
//
//   node tools/install-mcp.mjs --check
//   node tools/install-mcp.mjs --client cursor --dir ./my-app
//   node tools/install-mcp.mjs --client all --dir ./my-app
//   node tools/install-mcp.mjs --client claude-desktop --write   (writes user config)
//   node tools/install-mcp.mjs --client claude-code --local --dry-run
//
// Clients: claude-code, cursor, vscode, opencode, codex, windsurf, claude-desktop, all
// Defaults: remote streamable-HTTP MCP at https://ui.djalokyt27.workers.dev/mcp
// Flags: --url <mcp url>  --dir <project dir>  --local (stdio via node)  --dry-run
//        --write (allow writing outside --dir, e.g. Claude Desktop config)  --check  --json
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const opt = (name, dflt) => { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : dflt; };

const DEFAULT_MCP = 'https://ui.djalokyt27.workers.dev/mcp';
let mcpUrl = opt('--url', process.env.HEYSVGS_MCP_URL || DEFAULT_MCP);
if (!/^https?:\/\//.test(mcpUrl)) { console.error('--url must be an http(s) URL, e.g. https://host/mcp'); process.exit(2); }
if (!/\/mcp\/?$/.test(mcpUrl)) mcpUrl = mcpUrl.replace(/\/+$/, '') + '/mcp';
const origin = mcpUrl.replace(/\/mcp\/?$/, '');
const projectDir = path.resolve(opt('--dir', process.cwd()));
const local = flag('--local');
const dryRun = flag('--dry-run');
const allowWrite = flag('--write') || dryRun;
const asJson = flag('--json');
const clientArg = opt('--client', 'claude-code');
const serverScript = path.join(root, 'runtime', 'mcp-server.mjs');

/* ── JSON-RPC over HTTP helper ───────────────────────────────────────────── */
let rpcId = 0;
async function rpc(method, params, { notify = false } = {}) {
  const body = { jsonrpc: '2.0', method, ...(notify ? {} : { id: ++rpcId }), ...(params !== undefined ? { params } : {}) };
  const res = await fetch(mcpUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify(body) });
  const text = await res.text();
  if (notify) return { ok: res.ok, status: res.status };
  let data;
  try { data = JSON.parse(text); } catch {
    const line = text.split(/\r?\n/).find((l) => l.startsWith('data:'));
    data = line ? JSON.parse(line.slice(5).trim()) : null;
  }
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status} ${text.slice(0, 160)}`);
  if (!data || data.error) throw new Error(`${method}: ${data?.error ? JSON.stringify(data.error) : 'empty response'}`);
  return data.result;
}

async function check() {
  const report = { mcpUrl, checks: [] };
  const add = (name, ok, detail = '') => { report.checks.push({ name, ok: !!ok, detail }); };
  // 1) plain HTTP info + catalog
  try {
    const info = await (await fetch(mcpUrl, { headers: { Accept: 'application/json' } })).json();
    add('GET /mcp returns transport info', !!info && (info.name || info.transport || info.tools), JSON.stringify(info).slice(0, 120));
  } catch (e) { add('GET /mcp returns transport info', false, e.message); }
  try {
    const api = await (await fetch(origin + '/api')).json();
    add('GET /api catalog reachable', !!api.counts && Array.isArray(api.items), `counts: ${JSON.stringify(api.counts || {})}`);
    report.counts = api.counts;
  } catch (e) { add('GET /api catalog reachable', false, e.message); }
  // 2) MCP handshake over HTTP
  try {
    const init = await rpc('initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'heysvgs-install-check', version: '1.0.0' } });
    add('initialize', !!init.protocolVersion && !!init.serverInfo, `${init.serverInfo?.name} ${init.serverInfo?.version} · protocol ${init.protocolVersion}`);
    await rpc('notifications/initialized', undefined, { notify: true });
    const tools = await rpc('tools/list', {});
    add('tools/list returns 12 tools', Array.isArray(tools.tools) && tools.tools.length === 12, (tools.tools || []).map((t) => t.name).join(', '));
    const search = await rpc('tools/call', { name: 'search_assets', arguments: { query: 'rocket', type: 'all', limit: 3 } });
    const searchData = JSON.parse(search.content?.[0]?.text || '{}');
    const results = searchData.results || searchData.items || [];
    add('tools/call search_assets', results.length > 0, `${results.length} results`);
    const model = await rpc('tools/call', { name: 'get_3d_model', arguments: { id: 'model-rocket', includeData: false } });
    const modelData = JSON.parse(model.content?.[0]?.text || '{}');
    add('tools/call get_3d_model (ComfyUI model)', !!modelData.model || !!modelData.id || !!modelData.file, JSON.stringify(modelData).slice(0, 140));
    const block = await rpc('tools/call', { name: 'get_block', arguments: { id: 'hero', style: 'neobrutalist', includeCss: false } });
    const blockData = JSON.parse(block.content?.[0]?.text || '{}');
    add('tools/call get_block (theme-aware page block)', !!blockData.html && blockData.attributes?.includes('data-style="neobrutalist"') && !!blockData.tokensCss, `${(blockData.html || '').length} chars HTML`);
    const sfonts = await rpc('tools/call', { name: 'search_fonts', arguments: { query: 'playfair', limit: 3 } });
    const sfontsData = JSON.parse(sfonts.content?.[0]?.text || '{}');
    add('tools/call search_fonts (Web Font Library)', (sfontsData.totalFamilies || 0) >= 3600 && (sfontsData.results || []).length > 0 && !!sfontsData.results[0].previewCssUrl, `${sfontsData.matched} matched / ${sfontsData.totalFamilies} families`);
    const gfont = await rpc('tools/call', { name: 'get_font', arguments: { id: 'playfair-display', context: 'hero', text: 'Ship it beautifully' } });
    const gfontData = JSON.parse(gfont.content?.[0]?.text || '{}');
    add('tools/call get_font (CSS + agent prompt)', gfontData.id === 'playfair-display' && !!gfontData.previewCssUrls?.[0] && (gfontData.embed || '').includes('font-family') && (gfontData.agentPrompt || '').includes('Ship it beautifully'), `${(gfontData.agentPrompt || '').length} chars prompt`);
    const resources = await rpc('resources/list', {});
    add('resources/list', Array.isArray(resources.resources) && resources.resources.length >= 199, `${resources.resources?.length || 0} resources`);
  } catch (e) { add('MCP handshake', false, e.message); }
  // 3) local stdio server selftest
  const st = spawnSync(process.execPath, [serverScript, '--selftest'], { encoding: 'utf8', cwd: root, timeout: 60000 });
  let ok = false, detail = (st.stderr || '').slice(0, 160);
  try { const out = JSON.parse(st.stdout); ok = out.ok === true; detail = `${(out.checks || []).filter((c) => c.ok).length}/${(out.checks || []).length} checks passed`; } catch { /* ignore */ }
  add('local stdio server --selftest', ok, detail);
  report.ok = report.checks.every((c) => c.ok);
  return report;
}

/* ── Client config writers ───────────────────────────────────────────────── */
const nodeEntry = () => ({ command: 'node', args: [serverScript], env: { HEYSVGS_API: origin + '/api' } });
const httpEntry = () => (local ? nodeEntry() : { type: 'http', url: mcpUrl });

function mergeJson(file, patch) {
  let existing = {};
  if (fs.existsSync(file)) {
    const raw = fs.readFileSync(file, 'utf8').trim();
    if (raw) {
      try { existing = JSON.parse(raw); } catch { throw new Error(`Existing ${file} is not valid JSON — not touching it.`); }
    }
  }
  return { ...existing, ...patch(existing) };
}
function writeJson(file, obj, label) {
  const text = JSON.stringify(obj, null, 2) + '\n';
  if (dryRun) return { client: label, file, action: 'dry-run', preview: JSON.parse(text) };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak');
  fs.writeFileSync(file, text, 'utf8');
  return { client: label, file, action: 'written' };
}

function planFor(client) {
  switch (client) {
    case 'claude-code':
      return writeJson(path.join(projectDir, '.mcp.json'), mergeJson(path.join(projectDir, '.mcp.json'), (ex) => ({ mcpServers: { ...(ex.mcpServers || {}), heysvgs: httpEntry() } })), 'claude-code');
    case 'cursor':
      return writeJson(path.join(projectDir, '.cursor', 'mcp.json'), mergeJson(path.join(projectDir, '.cursor', 'mcp.json'), (ex) => ({ mcpServers: { ...(ex.mcpServers || {}), heysvgs: httpEntry() } })), 'cursor');
    case 'vscode':
      return writeJson(path.join(projectDir, '.vscode', 'mcp.json'), mergeJson(path.join(projectDir, '.vscode', 'mcp.json'), (ex) => ({ servers: { ...(ex.servers || {}), heysvgs: httpEntry() } })), 'vscode');
    case 'opencode': {
      const entry = local ? { type: 'local', command: ['node', serverScript], environment: { HEYSVGS_API: origin + '/api' }, enabled: true } : { type: 'remote', url: mcpUrl, enabled: true };
      return writeJson(path.join(projectDir, 'opencode.json'), mergeJson(path.join(projectDir, 'opencode.json'), (ex) => ({ $schema: ex.$schema || 'https://opencode.ai/config.json', mcp: { ...(ex.mcp || {}), heysvgs: entry } })), 'opencode');
    }
    case 'codex': {
      const file = path.join(projectDir, '.codex', 'config.toml');
      const block = local
        ? `[mcp_servers.heysvgs]\ncommand = "node"\nargs = [${JSON.stringify(serverScript)}]\nenv = { HEYSVGS_API = "${origin}/api" }\n`
        : `[mcp_servers.heysvgs]\nurl = "${mcpUrl}"\n`;
      return patchFile(file, 'codex', (prev) => (prev.includes('[mcp_servers.heysvgs]') ? prev.replace(/\[mcp_servers\.heysvgs\][\s\S]*?(?=\n\[|$)/, block.trimEnd() + '\n') : prev.replace(/\s*$/, '\n\n') + block));
    }
    case 'windsurf': {
      const home = process.env.HOME || process.env.USERPROFILE || os.homedir();
      const file = path.join(home, '.codeium', 'windsurf', 'mcp_config.json');
      if (!dryRun && !allowWrite) return { client: 'windsurf', file, action: 'skipped', reason: 'user-global config — re-run with --write (or use --dry-run to preview)' };
      return writeJson(file, mergeJson(file, (ex) => ({ mcpServers: { ...(ex.mcpServers || {}), heysvgs: httpEntry() } })), 'windsurf');
    }
    case 'claude-desktop': {
      const home = process.env.HOME || process.env.USERPROFILE || os.homedir();
      const file = process.platform === 'win32'
        ? path.join(process.env.APPDATA || path.join(home, 'AppData', 'Roaming'), 'Claude', 'claude_desktop_config.json')
        : process.platform === 'darwin' ? path.join(home, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json') : path.join(home, '.config', 'Claude', 'claude_desktop_config.json');
      if (!dryRun && !allowWrite) return { client: 'claude-desktop', file, action: 'skipped', reason: 'user-global config — re-run with --write (or use --dry-run to preview)' };
      // Claude Desktop's config file speaks stdio; bridge to the hosted MCP with the local Node server.
      return writeJson(file, mergeJson(file, (ex) => ({ mcpServers: { ...(ex.mcpServers || {}), heysvgs: nodeEntry() } })), 'claude-desktop');
    }
    default:
      throw new Error(`Unknown client "${client}". Use claude-code, cursor, vscode, opencode, codex, windsurf, claude-desktop or all.`);
  }
}
function patchFile(file, label, transform) {
  const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const next = transform(prev);
  if (dryRun) return { client: label, file, action: 'dry-run', preview: next };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak');
  fs.writeFileSync(file, next, 'utf8');
  return { client: label, file, action: 'written' };
}

const ALL = ['claude-code', 'cursor', 'vscode', 'opencode', 'codex', 'windsurf', 'claude-desktop'];

if (flag('--check')) {
  const report = await check();
  if (asJson) console.log(JSON.stringify(report, null, 2));
  else {
    console.log(`HeySVGs MCP check — ${report.mcpUrl}`);
    for (const c of report.checks) console.log(`  ${c.ok ? '✔' : '✖'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
    console.log(report.ok ? '\nALL CHECKS PASSED' : '\nSOME CHECKS FAILED');
  }
  process.exit(report.ok ? 0 : 1);
}

if (flag('--help') || (!flag('--client') && !flag('--check') && argv.length === 0)) {
  console.log(`HeySVGs MCP installer
  node tools/install-mcp.mjs --check
  node tools/install-mcp.mjs --client <${ALL.join('|')}|all> [--dir <project>] [--url <mcp url>] [--local] [--dry-run] [--write]
  --check verifies the remote /mcp endpoint (initialize, tools/list, tools/call, resources/list) + local stdio selftest.
  --dry-run prints the config it would write; --write allows touching user-global configs (Claude Desktop, Windsurf).`);
  process.exit(0);
}

const clients = clientArg === 'all' ? ALL : clientArg.split(',').map((s) => s.trim()).filter(Boolean);
const results = [];
for (const c of clients) {
  try { results.push(planFor(c)); } catch (e) { results.push({ client: c, action: 'error', error: e.message }); }
}
if (asJson) console.log(JSON.stringify({ mcpUrl, client: clientArg, local, results }, null, 2));
else {
  console.log(`HeySVGs MCP (${local ? 'local stdio' : mcpUrl}) → ${clientArg}`);
  for (const r of results) {
    if (r.action === 'written') console.log(`  ✔ wrote ${r.file}`);
    else if (r.action === 'dry-run') console.log(`  • would write ${r.file}\n${JSON.stringify(r.preview, null, 2).split('\n').map((l) => '      ' + l).join('\n')}`);
    else console.log(`  ! ${r.client}: ${r.reason || r.error}`);
  }
  console.log('\nNext: restart your MCP client, then verify with: node tools/install-mcp.mjs --check');
}
process.exit(results.some((r) => r.action === 'error') ? 1 : 0);
