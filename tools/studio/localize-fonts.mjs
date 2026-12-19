// Self-host ALL Google Fonts (latin woff2 subsets + subset Material Symbols icons) for Stitch Studio pages.
// Replaces external fonts.googleapis.com links with ./fonts.css + ./fonts/*.woff2
// Self-host Google Fonts (latin woff2 subsets) + subset Material Symbols icons for Stitch Studio pages.
// Replaces external fonts.googleapis.com links with ./fonts.css + ./fonts/*.woff2 (offline-ready).
// Usage: node tools/studio/localize-fonts.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const STUDIO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'studio');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const designs = JSON.parse(fs.readFileSync(path.join(STUDIO, 'studio.json'), 'utf8')).designs;
let grand = 0;

function parseBlocks(cssText) {
  const re = /(?:\/\*\s*([a-z-]+)\s*\*\/\s*)?@font-face\s*\{([^}]+)\}/g;
  const blocks = [];
  let m;
  while ((m = re.exec(cssText))) blocks.push({ subset: (m[1] || '').toLowerCase(), body: m[2] });
  return blocks;
}
const prop = (body, k) => ((body.match(new RegExp(k + '\\s*:\\s*([^;]+);')) || [])[1] || '').trim();

async function localizeTextFonts(cssText, fontsDir) {
  const blocks = parseBlocks(cssText);
  let chosen = blocks.filter((b) => b.subset === 'latin');
  if (!chosen.length) {
    const withLatin = blocks.filter((b) => /U\+0000-00FF/.test(b.body));
    chosen = withLatin.length ? withLatin : blocks.slice(0, 1);
  }
  const faces = [];
  let idx = 0, bytes = 0;
  for (const b of chosen) {
    const weight = prop(b.body, 'font-weight') || '400';
    const style = prop(b.body, 'font-style') || 'normal';
    const family = prop(b.body, 'font-family').replace(/^['"]|['"]$/g, '');
    const src = (b.body.match(/url\(([^)]+)\)/) || [])[1];
    if (!src) continue;
    const url = src.replace(/^['"]|['"]$/g, '');
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!r.ok) continue;
    const buf = Buffer.from(await r.arrayBuffer());
    bytes += buf.length;
    const name = `text-${++idx}.woff2`;
    fs.writeFileSync(path.join(fontsDir, name), buf);
    faces.push(`@font-face { font-family: '${family}'; src: url('./fonts/${name}') format('woff2'); font-weight: ${weight}; font-style: ${style}; font-display: swap; }`);
  }
  return { css: faces.join('\n'), bytes };
}

async function localizeIcons(href, html, fontsDir) {
  const names = [...new Set([...html.matchAll(/<[a-z]+[^>]*class="[^"]*material-symbols[^"]*"[^>]*>([\s\S]*?)<\/[a-z]+>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim()).filter((s) => /^[a-z0-9_]+$/.test(s)))];
  if (!names.length) return { css: '', bytes: 0, names };
  // Rebuild the CSS2 request with a text= subset containing only the icons this page uses.
  const u = new URL(href.replace(/&amp;/g, '&'));
  const fam = u.searchParams.get('family') || 'Material+Symbols+Outlined:wght,FILL@100..700,0..1';
  const subsetUrl = `https://fonts.googleapis.com/css2?family=${fam}&display=block&text=${encodeURIComponent(names.join(' '))}`;
  const r = await fetch(subsetUrl, { headers: { 'User-Agent': UA } });
  if (!r.ok) return { css: '', bytes: 0, names, failed: true };
  const cssText = await r.text();
  const blocks = parseBlocks(cssText);
  const face = blocks[0];
  if (!face) return { css: '', bytes: 0, names, failed: true };
  const src = (face.body.match(/url\(([^)]+)\)/) || [])[1];
  if (!src) return { css: '', bytes: 0, names, failed: true };
  const wr = await fetch(src.replace(/^['"]|['"]$/g, ''), { headers: { 'User-Agent': UA } });
  if (!wr.ok) return { css: '', bytes: 0, names, failed: true };
  const buf = Buffer.from(await wr.arrayBuffer());
  fs.writeFileSync(path.join(fontsDir, 'icons.woff2'), buf);
  const after = cssText.slice(cssText.indexOf('}', cssText.indexOf(face.body.slice(0, 30))) + 1);
  const utility = cssText.replace(/@font-face\s*\{[^}]+\}/g, '').trim();
  const faceCss = `@font-face { font-family: '${prop(face.body, 'font-family').replace(/^['"]|['"]$/g, '')}'; src: url('./fonts/icons.woff2') format('woff2'); font-weight: ${prop(face.body, 'font-weight') || '100 700'}; font-style: ${prop(face.body, 'font-style') || 'normal'}; font-display: block; }`;
  return { css: faceCss + '\n' + utility, bytes: buf.length, names };
}

for (const d of designs) {
  const page = path.join(STUDIO, d.slug, 'index.html');
  let html = fs.readFileSync(page, 'utf8');
  const linkRe = /<link\b[^>]*fonts\.googleapis\.com[^>]*>/gi;
  const links = html.match(linkRe) || [];
  if (!links.length) { console.log(`${d.slug.padEnd(14)} already localized (no google links)`); continue; }
  const fontsDir = path.join(STUDIO, d.slug, 'fonts');
  fs.rmSync(fontsDir, { recursive: true, force: true });
  fs.mkdirSync(fontsDir, { recursive: true });
  let cssOut = `/* Self-hosted typefaces for ${d.name} (latin woff2 subsets + icon subset, OFL). */\n`;
  let total = 0, iconNames = [];
  const replacements = [];
  for (const tag of links) {
    const href = (tag.match(/href=["']([^"']+)["']/) || [])[1] || '';
    if (!href) { replacements.push(tag); continue; }
    const clean = href.replace(/&amp;/g, '&');
    if (/Material\+Symbols|Material\+Icons/i.test(clean)) {
      const ic = await localizeIcons(clean, html, fontsDir);
      if (ic.css) { cssOut += ic.css + '\n'; total += ic.bytes; iconNames = ic.names; replacements.push(''); }
      else { console.log('  ! icon subset failed for', d.slug); replacements.push(tag); }
    } else {
      try {
        const r = await fetch(clean, { headers: { 'User-Agent': UA } });
        if (!r.ok) { replacements.push(tag); continue; }
        const out = await localizeTextFonts(await r.text(), fontsDir);
        if (!out.css) { replacements.push(tag); continue; }
        cssOut += out.css + '\n'; total += out.bytes;
        replacements.push('<link rel="stylesheet" href="./fonts.css">');
      } catch (e) { replacements.push(tag); }
    }
  }
  // replace each link tag with its replacement (dedupe: only first text link needs the stylesheet reference)
  let seenSheet = false;
  let i = 0;
  // If we had duplicates of the sheet placeholder (unlikely), keep the first only.
  html = html.replace(linkRe, (tag) => {
    let rep = replacements[i++] ?? tag;
    if (rep.includes('fonts.css')) { if (seenSheet) rep = ''; seenSheet = true; }
    return rep;
  });
  if (total > 0) {
    fs.writeFileSync(path.join(STUDIO, d.slug, 'fonts.css'), cssOut, 'utf8');
    fs.writeFileSync(page, html, 'utf8');
  }
  grand += total;
  console.log(`${d.slug.padEnd(14)} links=${links.length} woff2=${(total / 1024).toFixed(0)}KB icons=[${iconNames.join(',')}] replaced=${replacements.filter((r) => !r.startsWith(tag => false)).length}`);
}
console.log('total studio woff2', (grand / 1024 / 1024).toFixed(2), 'MB');
