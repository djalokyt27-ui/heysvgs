#!/usr/bin/env node
// Convert a Google Stitch export (code.html using the Tailwind Play CDN) into a
// self-contained static page for HeySVGs Stitch Studio.
//
// Usage:
//   node tools/studio/convert-stitch.mjs <slug> <path/to/code.html> [outRoot]
//
// What it does:
//   1. Extracts Stitch's `<script id="tailwind-config">` block into a Tailwind config.
//   2. Compiles the page's Tailwind classes to `studio/<slug>/style.css` (via npx tailwindcss@3.4.17).
//   3. Swaps the CDN <script> tags for `<link rel="stylesheet" href="./style.css">`.
//   4. Replaces remote images with local files in `studio/<slug>/assets/`.
//      If `assets/img-1.jpg`, `img-2.jpg`, … already exist (in the order the URLs appear
//      in the HTML) they are reused; otherwise the tool tries to fetch them. Stitch's
//      `lh3.googleusercontent.com/aida/…` images usually need your browser session —
//      open each URL in the signed-in browser and save it as `assets/img-<n>.<ext>`.
//   5. Writes `studio/<slug>/index.html`.
//
// After converting: add/update the entry in `studio/studio.json`, generate a thumbnail
// (1440×900 headless-Chrome screenshot → `studio/<slug>/thumb.jpg`), then run
// `node tools/build.mjs`.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const [, , slug, srcHtmlArg, outRootArg] = process.argv;
if (!slug || !srcHtmlArg) {
  console.error('usage: node tools/studio/convert-stitch.mjs <slug> <code.html> [outRoot]');
  process.exit(1);
}
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const outRoot = path.resolve(outRootArg || path.join(repoRoot, 'studio'));
const outDir = path.join(outRoot, slug);
const assetsDir = path.join(outDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

let html = fs.readFileSync(srcHtmlArg, 'utf8');

// 1) pull the tailwind config script out
const cfgMatch = html.match(/<script id="tailwind-config">([\s\S]*?)<\/script>/);
if (!cfgMatch) throw new Error('no <script id="tailwind-config"> block found in the Stitch export');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `stitch-build-${slug}-`));
const scanHtml = path.join(tmpDir, 'scan.html');
const cfgPath = path.join(tmpDir, 'tailwind.config.cjs');
const inputCss = path.join(tmpDir, 'input.css');
fs.writeFileSync(scanHtml, html, 'utf8');
fs.writeFileSync(cfgPath, `${cfgMatch[1]}\nmodule.exports = module.exports || globalThis.tailwind.config;\nmodule.exports.content = [${JSON.stringify(scanHtml)}];\n`, 'utf8');
fs.writeFileSync(inputCss, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n', 'utf8');

// 2) compile Tailwind
const outCss = path.join(outDir, 'style.css');
const cmd = `npx --yes tailwindcss@3.4.17 -c "${cfgPath}" -i "${inputCss}" -o "${outCss}" --minify`;
const npx = spawnSync(cmd, { shell: true, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', timeout: 240000 });
if (npx.status !== 0 || !fs.existsSync(outCss)) {
  console.error(npx.stderr || npx.stdout || 'tailwindcss failed');
  process.exit(1);
}
fs.rmSync(tmpDir, { recursive: true, force: true });

// 3) swap the CDN scripts for the compiled stylesheet
html = html.replace(/<script src="https:\/\/cdn\.tailwindcss\.com[^"]*"><\/script>\s*/i, '');
html = html.replace(/<script id="tailwind-config">[\s\S]*?<\/script>\s*/i, '');
if (!html.includes('name="viewport"')) html = html.replace('<head>', '<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">');
html = html.replace(/<\/title>/i, '</title>\n  <link rel="stylesheet" href="./style.css">');
if (!/rel="icon"/.test(html)) html = html.replace(/<\/head>/i, '  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">\n</head>');

// 4) localize remote images
const existingAsset = (n) => {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg']) {
    if (fs.existsSync(path.join(assetsDir, `img-${n}.${ext}`))) return `img-${n}.${ext}`;
  }
  return null;
};
const urls = [];
for (const m of html.matchAll(/https?:\/\/[^"'\s)<>]+/g)) {
  const u = m[0].replace(/&amp;/g, '&').replace(/&quot;/g, '').replace(/[),.;]+$/, '');
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.tailwindcss\.com|www\.w3\.org/.test(u)) continue;
  if (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(u) || /googleusercontent\.com\/aida\//.test(u)) {
    if (!urls.includes(u)) urls.push(u);
  }
}
const replacements = new Map();
let imgCount = 0;
const pending = [];
for (const url of urls) {
  const n = imgCount + 1;
  const have = existingAsset(n);
  if (have) { imgCount = n; replacements.set(url, `./assets/${have}`); console.log('using local image', have, fs.statSync(path.join(assetsDir, have)).size, 'bytes'); }
  else pending.push(url);
}
for (const url of pending) {
  try {
    const r = await fetch(url);
    const ct = (r.headers.get('content-type') || '').split(';')[0];
    if (!r.ok || !ct.startsWith('image/')) { console.log('! remote image needs browser session — save it as assets/img-' + (imgCount + 1) + '.jpg', url.slice(0, 70) + '…'); continue; }
    const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : ct.includes('gif') ? 'gif' : ct.includes('svg') ? 'svg' : 'jpg';
    const buf = Buffer.from(await r.arrayBuffer());
    const name = `img-${++imgCount}.${ext}`;
    fs.writeFileSync(path.join(assetsDir, name), buf);
    replacements.set(url, `./assets/${name}`);
    console.log('saved image', name, buf.length, 'bytes');
  } catch (e) { console.log('! image fetch error', String(e).slice(0, 90)); }
}
for (const [url, local] of replacements) html = html.split(url).join(local);
let css = fs.readFileSync(outCss, 'utf8');
let cssChanged = false;
for (const [url, local] of replacements) if (css.includes(url)) { css = css.split(url).join(local); cssChanged = true; }
if (cssChanged) fs.writeFileSync(outCss, css, 'utf8');

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
console.log(`✔ converted ${slug} → ${path.relative(repoRoot, outDir)} (html ${html.length} chars, css ${fs.statSync(outCss).size} bytes, local images ${imgCount})`);
