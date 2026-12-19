// QA helper: writes a contact sheet HTML for a category so it can be
// screenshotted with a headless browser. Usage: node tools/qa-sheet.mjs <category> [cols] [cell] [out]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'svg', 'index.json'), 'utf8'));
const category = process.argv[2] || 'characters';
const cols = Number(process.argv[3] || 8);
const cell = Number(process.argv[4] || 200);
const out = process.argv[5] || path.join(root, 'preview', `_qa-${category}.html`);
const from = Number(process.argv[6] || 0);
const to = Number(process.argv[7] || 99999);
const items = manifest.items.filter((it) => category === 'all' || it.category === category).slice(from, to);
const cards = items
  .map((it) => {
    const src = 'file:///' + path.join(root, 'svg', it.file).replace(/\\/g, '/');
    return `<figure><div class="box"><img src="${src}" alt=""></div><figcaption>${it.id}</figcaption></figure>`;
  })
  .join('\n');
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:16px;background:#f1f5f9;font:11px/1.3 Consolas,monospace;color:#334155}
main{display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px}
figure{margin:0;background:#fff;border-radius:12px;padding:8px;box-shadow:0 1px 3px #0002;text-align:center}
.box{height:${cell}px;display:flex;align-items:center;justify-content:center}
img{width:100%;height:100%;object-fit:contain}
figcaption{margin-top:4px;word-break:break-all}
</style><main>${cards}</main>`;
fs.writeFileSync(out, html, 'utf8');
console.log(out, items.length, 'items');
