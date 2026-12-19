// Vercel serverless function: MCP over HTTP at /api/mcp (rewritten to /mcp).
// Uses the same transport-agnostic handler as runtime/mcp-server.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { createMcpHandler } from '../runtime/mcp-core.mjs';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Authorization',
  'Access-Control-Max-Age': '86400',
};

let handlerPromise = null;
function getHandler() {
  if (!handlerPromise) {
    handlerPromise = (async () => {
      const root = process.cwd();
      const catalog = JSON.parse(await fs.promises.readFile(path.join(root, 'api.json'), 'utf8'));
      const loadText = (rel) => fs.promises.readFile(path.join(root, rel), 'utf8');
      const loadBase64 = async (rel) => (await fs.promises.readFile(path.join(root, rel))).toString('base64');
      return createMcpHandler({ catalog, loadText, loadBase64 });
    })().catch((err) => { handlerPromise = null; throw err; });
  }
  return handlerPromise;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS } });
}

export async function OPTIONS() { return new Response(null, { status: 204, headers: CORS }); }

export async function GET() {
  try { return json((await getHandler()).info()); }
  catch (err) { return json({ error: String(err && err.message ? err.message : err) }, 500); }
}

export async function POST(request) {
  let handler;
  try { handler = await getHandler(); } catch (err) { return json({ error: String(err && err.message ? err.message : err) }, 500); }
  let msg;
  try { msg = await request.json(); } catch (_) { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }
  try {
    const res = await handler.handleRpc(msg);
    if (res === null || res === undefined) return new Response(null, { status: 202, headers: CORS });
    return json(res);
  } catch (err) {
    return json({ jsonrpc: '2.0', id: msg && 'id' in msg ? msg.id : null, error: { code: -32603, message: 'Internal error', data: String(err && err.message ? err.message : err) } });
  }
}
