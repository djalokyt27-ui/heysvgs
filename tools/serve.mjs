#!/usr/bin/env node
// Tiny zero-dependency static server for the HeySVGs gallery, SVG files, UI
// themes, 3D models, docs, the /api catalog, and the POST /mcp MCP endpoint.
// Usage: node tools/serve.mjs [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMcpHandler } from '../runtime/mcp-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = parseInt(process.argv[2] || process.env.PORT || '4173', 10);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.zip': 'application/zip', '.glb': 'model/gltf-binary', '.map': 'application/json',
};
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Authorization',
  'Access-Control-Max-Age': '86400',
};

let mcpPromise = null;
function getMcp() {
  if (!mcpPromise) {
    mcpPromise = (async () => {
      const catalog = JSON.parse(await fs.promises.readFile(path.join(root, 'api.json'), 'utf8'));
      return createMcpHandler({
        catalog,
        loadText: (rel) => fs.promises.readFile(path.join(root, rel), 'utf8'),
        loadBase64: async (rel) => (await fs.promises.readFile(path.join(root, rel))).toString('base64'),
      });
    })().catch((err) => { mcpPromise = null; throw err; });
  }
  return mcpPromise;
}

function sendJson(res, status, obj, extra = {}) {
  const body = typeof obj === 'string' ? obj : JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, 'Content-Length': Buffer.byteLength(body), ...extra });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => { size += c.length; if (size > 4 * 1024 * 1024) { reject(new Error('Body too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleMcp(req, res) {
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }
  let handler;
  try { handler = await getMcp(); } catch (err) { return sendJson(res, 500, { error: String(err && err.message ? err.message : err) }); }
  if (req.method === 'GET' || req.method === 'HEAD') {
    const body = JSON.stringify(handler.info());
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...CORS, 'Content-Length': Buffer.byteLength(body) });
    return res.end(req.method === 'HEAD' ? undefined : body);
  }
  if (req.method === 'DELETE') { res.writeHead(204, CORS); return res.end(); }
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed. POST a JSON-RPC 2.0 message to /mcp.' });
  let msg;
  try { msg = JSON.parse(await readBody(req)); } catch (_) { return sendJson(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
  try {
    const out = await handler.handleRpc(msg);
    if (out === null || out === undefined) { res.writeHead(202, CORS); return res.end(); }
    return sendJson(res, 200, out);
  } catch (err) {
    return sendJson(res, 200, { jsonrpc: '2.0', id: msg && 'id' in msg ? msg.id : null, error: { code: -32603, message: 'Internal error', data: String(err && err.message ? err.message : err) } });
  }
}

const server = http.createServer(async (req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch (_) { res.writeHead(400); return res.end('Bad request'); }

  if (urlPath === '/mcp' || urlPath === '/mcp/') return handleMcp(req, res);

  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
    res.writeHead(405, { Allow: 'GET, HEAD, OPTIONS' });
    return res.end('Method not allowed');
  }

  // JSON API for agents (CORS enabled), mirroring cloudflare/worker.mjs
  if (urlPath === '/api' || urlPath === '/api.json') {
    if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }
    const apiFile = path.join(root, 'api.json');
    if (!fs.existsSync(apiFile)) return sendJson(res, 404, { error: 'api.json not built yet — run node tools/build.mjs' });
    const st = fs.statSync(apiFile);
    res.writeHead(200, { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(apiFile).pipe(res);
  }

  // "/" serves the main site (root index.html — the Hackpack-designed gallery).
  let rel = urlPath.replace(/^\/+/, '');
  if (urlPath.endsWith('/')) rel += 'index.html';
  const file = path.resolve(root, rel);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found: ' + urlPath);
    }
    const corsJson = /\.(json)$/.test(file) && /(index\.json|ui-themes\.json|models-3d\.json|openapi\.json|tokens\.json)$/.test(file);
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'Content-Length': st.size,
      ...(corsJson ? { 'Access-Control-Allow-Origin': '*' } : {}),
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
});
server.listen(port, () => {
  console.log(`HeySVGs running at http://localhost:${port}/`);
  console.log(`  Main site : http://localhost:${port}/        (Hackpack × HeySVGs site: #library · #models · #styles · #agents · #edit)`);
  console.log(`  Workbench : http://localhost:${port}/preview/ (dark v3 gallery)`);
  console.log(`  API       : http://localhost:${port}/api   ·  MCP: POST http://localhost:${port}/mcp`);
  console.log(`  Indexes   : /ui-themes.json · /models-3d.json · /svg/index.json · /openapi.json`);
  console.log(`  Pack zip  : http://localhost:${port}/heysvgs-pack.zip`);
});
