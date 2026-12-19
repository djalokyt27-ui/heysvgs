// QA helper: build a contact sheet for specific ids.
// usage: node tools/qa-pick.mjs <cols> <out.html> <id1> <id2> ...
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..');

const cols = Number(process.argv[2] || 3);
const outFile = process.argv[3];
const ids = process.argv.slice(4);
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'svg/index.json'), 'utf8'));
const items = ids.map((id) => manifest.items.find((i) => i.id === id)).filter(Boolean);
const cells = items.map((it) => `<div class="c"><div class="img"><img src="file:///${path.join(ROOT, 'svg', it.file).replace(/\\/g, '/')}"></div><div class="n">${it.id}</div></div>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#eef2f7;font:12px system-ui;display:grid;grid-template-columns:repeat(${cols},1fr);gap:14px;padding:14px}.c{background:#fff;border-radius:14px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:8px}.img{display:flex;align-items:center;justify-content:center;min-height:60px}.img img{max-width:100%;max-height:300px}</style>${cells}`;
fs.writeFileSync(outFile, html);
console.log(outFile, items.length, 'items');
