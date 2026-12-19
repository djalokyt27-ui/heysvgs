#!/usr/bin/env node
// Stages the complete static HeySVGs site into dist/ for deployment
// (gallery, SVGs, UI themes, 3D models, docs, fonts, runtime/MCP, pack zip, API catalogs).
// Usage: node tools/stage-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ITEMS = [
  'index.html', 'site.css', 'site.js', 'catalog.js', 'fonts.html', 'fonts.css', 'fonts.js', 'svgs.html', 'ui-components.html', 'ui-components', 'fonts', 'favicon.svg', 'svg', 'preview', 'styles', 'themes', 'studio', 'blocks', 'models3d', 'docs', 'assets', 'runtime',
  'api.json', 'ui-components.json', 'ui-themes.json', 'models-3d.json', 'openapi.json', 'mcp.example.json',
  // heysvgs-pack.zip is intentionally NOT staged: the deployed Worker redirects
  // /heysvgs-pack.zip to the GitHub release asset instead of serving the bytes.
  'robots.txt', 'sitemap.xml', '404.html',
  'README.md', 'AGENTS.md', 'llms.txt', 'LICENSE',
];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
let files = 0;
let bytes = 0;
for (const name of ITEMS) {
  const src = path.join(root, name);
  if (!fs.existsSync(src)) { console.warn(`! skipping missing ${name} (run node tools/build.mjs first)`); continue; }
  const dest = path.join(dist, name);
  fs.cpSync(src, dest, { recursive: true });
  const count = (p) => {
    const st = fs.statSync(p);
    if (st.isFile()) { files++; bytes += st.size; return; }
    for (const e of fs.readdirSync(p)) count(path.join(p, e));
  };
  count(dest);
}
console.log(`✔ staged dist/ — ${files} files, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
console.log('  Cloudflare: npx wrangler deploy        (wrangler.jsonc → cloudflare/worker.mjs serves dist/ + /api + /mcp)');
console.log('  Vercel    : npx vercel deploy --prod   (vercel.json builds + stages, api/mcp.mjs provides /mcp)');
