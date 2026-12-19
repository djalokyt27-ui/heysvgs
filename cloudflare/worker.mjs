// HeySVGs static asset worker (Cloudflare Workers Static Assets).
// Serves the static bundle from env.ASSETS and adds:
//   • GET  /api, /api.json  → unified catalog (CORS enabled, cached)
//   • POST /mcp             → MCP server (JSON-RPC 2.0 over HTTP, CORS enabled)
//   • GET  /mcp             → MCP endpoint info
//   • GET  /heysvgs-pack.zip → 302 redirect to the GitHub release asset (keeps the
//                             Worker asset bundle small; the pack is hosted on the repo)
// Deploy: wrangler deploy   (see wrangler.jsonc — assets directory ./dist)
import { createMcpHandler } from '../runtime/mcp-core.mjs';

const PACK_RELEASE_URL = 'https://github.com/djalokyt27-ui/heysvgs/releases/latest/download/heysvgs-pack.zip';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Authorization',
  'Access-Control-Max-Age': '86400',
};

let handlerPromise = null;

function toBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

function getHandler(env, url) {
  if (!handlerPromise) {
    handlerPromise = (async () => {
      const assetFetch = (path) => env.ASSETS.fetch(new Request(new URL(path, url), { method: 'GET' }));
      const res = await assetFetch('/api.json');
      if (!res.ok) throw new Error('api.json not available in static assets (run node tools/build.mjs)');
      const catalog = await res.json();
      const loadText = async (rel) => {
        const r = await assetFetch('/' + String(rel).replace(/^\/+/, ''));
        if (!r.ok) throw new Error(`File not found: ${rel}`);
        return r.text();
      };
      const loadBase64 = async (rel) => {
        const r = await assetFetch('/' + String(rel).replace(/^\/+/, ''));
        if (!r.ok) throw new Error(`File not found: ${rel}`);
        return toBase64(await r.arrayBuffer());
      };
      return createMcpHandler({ catalog, loadText, loadBase64 });
    })().catch((err) => { handlerPromise = null; throw err; });
  }
  return handlerPromise;
}

function jsonResponse(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, ...extra },
  });
}

async function handleMcp(request, env, url) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  let handler;
  try { handler = await getHandler(env, url); } catch (err) { return jsonResponse({ error: String(err && err.message ? err.message : err) }, 500); }
  if (request.method === 'GET' || request.method === 'HEAD') {
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' } });
    return jsonResponse(handler.info(), 200, { 'Cache-Control': 'public, max-age=300' });
  }
  if (request.method === 'DELETE') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed. Use POST with a JSON-RPC 2.0 body.' }, 405);
  let msg;
  try { msg = await request.json(); } catch (_) {
    return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }
  try {
    const res = await handler.handleRpc(msg);
    if (res === null || res === undefined) return new Response(null, { status: 202, headers: CORS });
    return jsonResponse(res, 200);
  } catch (err) {
    return jsonResponse({ jsonrpc: '2.0', id: msg && 'id' in msg ? msg.id : null, error: { code: -32603, message: 'Internal error', data: String(err && err.message ? err.message : err) } }, 200);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === '/mcp' || pathname === '/mcp/') return handleMcp(request, env, url);

    // The toolkit pack lives on the GitHub release, not in the Worker assets.
    if (pathname === '/heysvgs-pack.zip') return Response.redirect(PACK_RELEASE_URL, 302);

    if (pathname === '/api' || pathname === '/api.json') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
      if (request.method !== 'GET' && request.method !== 'HEAD') return jsonResponse({ error: 'Method not allowed' }, 405);
      let response;
      try { response = await env.ASSETS.fetch(new Request(new URL('/api.json', url), { method: 'GET' })); }
      catch (_) { response = await env.ASSETS.fetch(request); }
      if (!response.ok) return response;
      const headers = new Headers(response.headers);
      headers.set('Content-Type', 'application/json; charset=utf-8');
      Object.entries(CORS).forEach(([k, v]) => headers.set(k, v));
      headers.set('Cache-Control', 'public, max-age=300');
      return new Response(request.method === 'HEAD' ? null : response.body, { status: 200, headers });
    }

    // Everything else is served straight from the static assets — "/" resolves to
    // the main site (index.html), relative asset paths stay root-relative.
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    // Unknown paths get the branded 404 page with a real 404 status.
    try {
      const notFound = await env.ASSETS.fetch(new Request(new URL('/404.html', url), { method: 'GET' }));
      if (notFound.ok) return new Response(request.method === 'HEAD' ? null : notFound.body, { status: 404, headers: notFound.headers });
    } catch (_) { /* fall through */ }
    return response;
  },
};
