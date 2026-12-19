#!/usr/bin/env node
// Capture 1280×800 JPEG thumbnails for Stitch Studio pages with headless Chrome/Chromium over CDP.
// Usage: node tools/studio/make-thumb.mjs [slug ...]     (default: every design in studio/studio.json)
// Set CHROME_PATH if Chrome is not in a standard location.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const studioDir = path.join(repo, 'studio');
const manifest = JSON.parse(fs.readFileSync(path.join(studioDir, 'studio.json'), 'utf8'));
const wanted = process.argv.slice(2);
const designs = manifest.designs.filter((d) => !wanted.length || wanted.includes(d.slug));
const candidates = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const chrome = candidates.find((p) => fs.existsSync(p));
if (!chrome) { console.error('Chrome not found — set CHROME_PATH'); process.exit(1); }

const port = 9399;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'heysvgs-thumb-'));
const proc = spawn(chrome, ['--headless=new', '--hide-scrollbars', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1280,800', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function target() { for (let i = 0; i < 100; i++) { try { const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); if (page) return page; } catch (_) {} await sleep(200); } throw new Error('Chrome did not start'); }
const t = await target();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
for (const d of designs) {
  const page = path.join(studioDir, d.slug, 'index.html');
  if (!fs.existsSync(page)) { console.log('! missing', page); continue; }
  await send('Page.navigate', { url: pathToFileURL(page).href });
  await sleep(2200);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84 });
  const buf = Buffer.from(shot.result.data, 'base64');
  fs.writeFileSync(path.join(studioDir, d.slug, 'thumb.jpg'), buf);
  console.log(`${d.slug.padEnd(14)} thumb.jpg ${(buf.length / 1024).toFixed(0)} KB`);
}
try { proc.kill(); } catch (_) {}
fs.rmSync(profile, { recursive: true, force: true });
process.exit(0);
