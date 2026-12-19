#!/usr/bin/env node
// Build the Hackpack SVG files, catalog.js, manifest.json, and zip archive.
// Usage: node scripts/build.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { icons } from './lib/icons.mjs';
import { extraIcons } from './lib/icons-extra.mjs';
import { illustrations } from './lib/illustrations.mjs';
import { creatures } from './lib/creatures.mjs';
import { animated } from './lib/animated.mjs';
import { generatedIllustrations, generatedCreatures, generatedAnimated } from './lib/generated.mjs';
import { animatedExtras } from './lib/animated-extras.mjs';
import { badges } from './lib/badges.mjs';
import { backgrounds } from './lib/backgrounds.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SVG_DIR = path.join(ROOT, 'svg');
const PACK_VERSION = '2.0.0';

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

function prefixSvgIds(svg, prefix) {
  const ids = [...new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))];
  ids.sort((a, b) => b.length - a.length);
  // Point aria-labelledby at the prefixed title/desc ids before renaming them.
  let out = svg.replace(/aria-labelledby="([^"]+)"/g, (match, list) =>
    `aria-labelledby="${list.trim().split(/\s+/).map((part) => `${prefix}-${part}`).join(' ')}"`);
  for (const id of ids) {
    const token = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`\\bid="${token}"`, 'g'), `id="${prefix}-${id}"`)
      .replace(new RegExp(`url\\(#${token}\\)`, 'g'), `url(#${prefix}-${id})`)
      .replace(new RegExp(`\\bhref="#${token}"`, 'g'), `href="#${prefix}-${id}"`);
  }
  return out;
}

function assertUniqueRawIds(svg, assetId) {
  const rawIds = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  const dupes = new Set();
  for (const id of rawIds) (seen.has(id) ? dupes : seen).add(id);
  // The root wrapper's own title/desc ids are added after this check, so the
  // raw markup is the only place a duplicate can hide.
  if (dupes.size) throw new Error(`Duplicate id(s) in ${assetId}: ${[...dupes].join(', ')}`);
}

function collectLayers(svg) {
  const layers = [];
  for (const m of svg.matchAll(/\bdata-layer="([^"]+)"/g)) {
    if (!layers.includes(m[1])) layers.push(m[1]);
  }
  return layers;
}

function countIds(svg) {
  return (svg.match(/\bid="/g) || []).length;
}

const ICON_EXTRA = '24 by 24 stroke icon. Stroke follows currentColor so it can be recolored with CSS color.';
const ART_EXTRA = 'Editable vector with named layers. Colors use CSS custom properties with fallbacks.';
const ANIM_EXTRA = 'Animated vector with named layers. Motion uses SMIL animate elements, so it plays in img tags and inline with no JavaScript. Pause it with svg.pauseAnimations() for reduced motion.';

const ART_WRAP = (a, kind, singular) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a.width} ${a.height}" width="${a.width}" height="${a.height}" role="img" aria-labelledby="title desc" data-hackpack="${PACK_VERSION}" data-asset="${kind}/${a.slug}">\n  <title id="title">${esc(a.name)} — Hackpack ${singular}</title>\n  <desc id="desc">${esc(a.desc)} ${ART_EXTRA}${a.animated ? ` ${ANIM_EXTRA}` : ''}</desc>\n  <defs>${a.defs || ''}</defs>\n  ${a.body.trim()}\n</svg>\n`;

const categories = [
  {
    key: 'illustrations', label: 'Illustrations', singular: 'Illustration', folder: 'illustrations',
    accent: 'violet',
    items: [...illustrations, ...generatedIllustrations].map((a) => ({ ...a, subcategory: 'Scenes', extra: ART_EXTRA })),
    wrap: (a) => ART_WRAP(a, 'illustrations', 'illustration'),
  },
  {
    key: 'creatures', label: 'Creatures', singular: 'Creature', folder: 'creatures',
    accent: 'pink',
    items: [...creatures, ...generatedCreatures].map((a) => ({ ...a, subcategory: 'Cute characters', extra: ART_EXTRA })),
    wrap: (a) => ART_WRAP(a, 'creatures', 'creature'),
  },
  {
    key: 'animated', label: 'Animated', singular: 'Animated SVG', folder: 'animated',
    accent: 'yellow',
    items: [...animated, ...generatedAnimated, ...animatedExtras].map((a) => ({ ...a, subcategory: a.subcategory || 'Motion loops', animated: true, extra: ANIM_EXTRA })),
    wrap: (a) => ART_WRAP(a, 'animated', 'animated SVG'),
  },
  {
    key: 'badges', label: 'Badges', singular: 'Badge', folder: 'badges',
    accent: 'orange',
    items: badges.map((a) => ({ ...a, subcategory: 'Stickers', extra: ART_EXTRA })),
    wrap: (a) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a.width} ${a.height}" width="${a.width}" height="${a.height}" role="img" aria-labelledby="title desc" data-hackpack="${PACK_VERSION}" data-asset="badges/${a.slug}">\n  <title id="title">${esc(a.name)} — Hackpack badge</title>\n  <desc id="desc">${esc(a.desc)} ${ART_EXTRA} Text stays editable.</desc>\n  ${a.defs ? `<defs>${a.defs}</defs>\n  ` : ''}${a.body.trim()}\n</svg>\n`,
  },
  {
    key: 'backgrounds', label: 'Backgrounds', singular: 'Background', folder: 'backgrounds',
    accent: 'lime',
    items: backgrounds.map((a) => ({ ...a, subcategory: 'Backdrops', extra: ART_EXTRA })),
    wrap: (a) => ART_WRAP(a, 'backgrounds', 'background'),
  },
  {
    key: 'icons', label: 'Icons', singular: 'Icon', folder: 'icons',
    accent: 'sky',
    items: [...icons, ...extraIcons].map((a) => ({ ...a, subcategory: a.group, width: 24, height: 24, extra: ICON_EXTRA })),
    wrap: (a) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-labelledby="title desc" data-hackpack="${PACK_VERSION}" data-asset="icons/${a.slug}">\n  <title id="title">${esc(a.name)} — Hackpack icon</title>\n  <desc id="desc">${esc(a.desc)} ${ICON_EXTRA}</desc>\n  ${a.body.trim()}\n</svg>\n`,
  },
];

// Clean generated folders so removed assets do not linger.
for (const c of categories) {
  const dir = path.join(SVG_DIR, c.folder);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

const assets = [];

for (const c of categories) {
  for (const a of c.items) {
    const id = `${c.key}/${a.slug}`;
    if (assets.some((x) => x.id === id)) throw new Error(`Duplicate asset id: ${id}`);
    assertUniqueRawIds(a.body + (a.defs || ''), id);

    const raw = c.wrap(a);
    const svg = prefixSvgIds(raw, a.slug);
    const bytes = Buffer.byteLength(svg, 'utf8');
    const file = `svg/${c.folder}/${a.slug}.svg`;
    fs.writeFileSync(path.join(ROOT, file), svg, 'utf8');

    assets.push({
      id,
      slug: a.slug,
      name: a.name,
      category: c.key,
      categoryLabel: c.label,
      type: c.singular,
      accent: c.accent,
      subcategory: a.subcategory,
      description: a.desc,
      tags: a.tags,
      width: a.width,
      height: a.height,
      viewBox: `0 0 ${a.width} ${a.height}`,
      file,
      bytes,
      ids: countIds(svg),
      layers: collectLayers(svg),
      ...(a.animated ? { animated: true } : {}),
      svg,
    });
  }
}

// A tiny checksum-like manifest for agents and pack browsers.
const manifest = {
  name: 'Hackpack',
  version: PACK_VERSION,
  description: 'Editable SVG pack for hackathon interfaces: icons, illustrations, cute creatures, animated vectors, badges, and backgrounds.',
  totals: Object.fromEntries(categories.map((c) => [c.key, c.items.length])),
  assets: assets.map(({ svg, ...meta }) => meta),
};

const catalog = {
  name: 'Hackpack',
  version: PACK_VERSION,
  assets,
};

fs.writeFileSync(
  path.join(ROOT, 'catalog.js'),
  `// Generated by scripts/build.mjs. Do not edit by hand.\nwindow.HACKPACK_CATALOG = ${JSON.stringify(catalog)};\n`,
  'utf8',
);
// Machine-readable API for agents and tools: one JSON endpoint with the full catalog.
fs.writeFileSync(path.join(ROOT, 'api.json'), JSON.stringify(catalog), 'utf8');
fs.writeFileSync(path.join(SVG_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

// Zip archive for the "Download pack" button (and for sharing).
const zipPath = path.join(ROOT, 'hackpack-svg-pack.zip');
try {
  fs.rmSync(zipPath, { force: true });
  execFileSync('zip', ['-r', '-q', zipPath, 'svg', 'README.md', 'AGENTS.md', 'docs', 'styles', '-x', 'styles/kit-snippets/*'], { cwd: ROOT, stdio: 'pipe' });
  manifest.zip = { file: 'hackpack-svg-pack.zip', bytes: fs.statSync(zipPath).size };
} catch (error) {
  console.warn('! Could not build zip archive (is `zip` installed?):', error.message);
}

const totals = Object.fromEntries(categories.map((c) => [c.key, c.items.length]));
console.log(`Hackpack ${PACK_VERSION} built: ${assets.length} SVGs`, totals);
console.log(`catalog.js: ${(fs.statSync(path.join(ROOT, 'catalog.js')).size / 1024).toFixed(1)} KB`);
if (fs.existsSync(zipPath)) console.log(`hackpack-svg-pack.zip: ${(fs.statSync(zipPath).size / 1024).toFixed(1)} KB`);
