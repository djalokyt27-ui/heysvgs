// Hackpack collection — imports the 447 editable SVGs from the Hackpack pack
// (hackpack-full/) into the unified HeySVGs manifest. Files keep their
// original artwork, named layers (data-layer), live text and SMIL animation;
// ids are re-prefixed so every asset is globally unique inside the bundle.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const HP_ROOT = path.join(root, 'hackpack-full');

/** Hackpack folder → unified category, id prefix, display names. */
export const HACKPACK_CATEGORIES = [
  { hp: 'illustrations', slug: 'hp-illustrations', prefix: 'hp-ill-', name: 'Hackpack Scenes', short: 'HP Scenes', description: 'Editable 320×220 illustration scenes with named layers and 10 CSS colour tokens — rockets, teams, demos, debugging and more.' },
  { hp: 'creatures', slug: 'hp-creatures', prefix: 'hp-creature-', name: 'Hackpack Creatures', short: 'HP Creatures', description: '64 cute mascot characters — cats, frogs, owls, robots, ghosts and more — with blinking faces and editable layers.' },
  { hp: 'animated', slug: 'hp-animated', prefix: 'hp-anim-', name: 'Hackpack Motion', short: 'HP Motion', description: '174 SMIL-animated vectors that loop inside <img> tags and inline with zero JavaScript.' },
  { hp: 'icons', slug: 'hp-icons', prefix: 'hp-icon-', name: 'Hackpack Icons', short: 'HP Icons', description: '161 crisp 24×24 stroke icons using currentColor with a 1.8px rounded stroke.' },
  { hp: 'badges', slug: 'hp-badges', prefix: 'hp-badge-', name: 'Hackpack Badges', short: 'HP Badges', description: '8 event sticker badges with live, editable text — hacker, shipper, demo day, winner and more.' },
  { hp: 'backgrounds', slug: 'hp-backgrounds', prefix: 'hp-bg-', name: 'Hackpack Backdrops', short: 'Backdrops', description: '8 full-bleed 1200×800 backdrops — grid paper, halftone, aurora mesh, circuit board and more.' },
];

const HP_TOKENS_ORDER = ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac'];
const NON_COLOR_TOKENS = new Set(['font-display', 'font-mono']);

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Re-prefixes every internal id (and references to it) from the Hackpack slug prefix to the new global id. */
export function reprefixIds(svg, slug, newId) {
  const ids = [...new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))];
  const rename = new Map();
  for (const id of ids) {
    const tail = id.startsWith(`${slug}-`) ? id.slice(slug.length + 1) : id;
    rename.set(id, `${newId}-${tail}`);
  }
  let out = svg.replace(/aria-labelledby="([^"]+)"/g, (m, list) => {
    const parts = list.trim().split(/\s+/).map((p) => rename.get(p) || p);
    return `aria-labelledby="${parts.join(' ')}"`;
  });
  // Longest ids first so that a shorter id never partially rewrites a longer one.
  for (const id of [...rename.keys()].sort((a, b) => b.length - a.length)) {
    const next = rename.get(id);
    const tok = escapeRe(id);
    out = out
      .replace(new RegExp(`\\bid="${tok}"`, 'g'), `id="${next}"`)
      .replace(new RegExp(`url\\(#${tok}\\)`, 'g'), `url(#${next})`)
      .replace(new RegExp(`\\bhref="#${tok}"`, 'g'), `href="#${next}"`);
  }
  return out;
}

/** Decides the motion system used by an SVG: CSS keyframes, SMIL or none. */
export function detectMotion(svg) {
  if (/@keyframes\s+/.test(svg)) return 'css';
  if (/<animate(?:Transform|Motion)?\b/.test(svg)) return 'smil';
  return 'none';
}

export function buildHackpack() {
  const manifestPath = path.join(HP_ROOT, 'svg', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error('Hackpack source not found at hackpack-full/svg/manifest.json — cannot build the Hackpack collection.');
  }
  const hpManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const byCategory = new Map(HACKPACK_CATEGORIES.map((c) => [c.hp, c]));
  const out = [];

  for (const asset of hpManifest.assets) {
    const map = byCategory.get(asset.category);
    if (!map) throw new Error(`Unknown Hackpack category "${asset.category}" for ${asset.id}`);
    const id = `${map.prefix}${asset.slug}`;
    const srcFile = path.join(HP_ROOT, asset.file);
    if (!fs.existsSync(srcFile)) throw new Error(`Missing Hackpack source file: ${asset.file}`);
    let svg = fs.readFileSync(srcFile, 'utf8').trim();

    // 1) globally unique internal ids
    svg = reprefixIds(svg, asset.slug, id);

    // 2) add unified data attributes on the root <svg>
    const motion = detectMotion(svg);
    svg = svg.replace(/<svg\b([^>]*)>/, (m, attrs) => {
      if (/\bdata-svg=/.test(attrs)) return m;
      return `<svg${attrs} data-svg="${id}" data-category="${map.slug}" data-collection="hackpack" data-motion="${motion}">`;
    });

    // 3) tokens declared by this asset
    const hpSet = new Set();
    for (const m of svg.matchAll(/var\(--hp-([a-z0-9-]+)/g)) {
      if (!NON_COLOR_TOKENS.has(m[1])) hpSet.add(m[1]);
    }
    const hpTokens = HP_TOKENS_ORDER.filter((t) => hpSet.has(t));
    const usesColor = /currentColor/i.test(svg);
    const animated = motion !== 'none';
    const title = asset.name;
    const desc = asset.description;
    const tags = [...new Set([...(asset.tags || []), asset.subcategory || '', asset.category === 'animated' ? 'animated' : '', 'hackpack', map.slug])].filter(Boolean).map((t) => String(t).toLowerCase().replace(/\s+/g, '-'));

    out.push({
      id,
      category: map.slug,
      collection: 'hackpack',
      file: `${map.slug}/${id}.svg`,
      name: asset.name,
      title,
      desc,
      tags,
      tokens: [],              // no --svg-* variables (Hackpack assets use --hp-* instead)
      hpTokens,
      usesColor,
      layers: asset.layers || [],
      hp: { category: asset.category, slug: asset.slug, subcategory: asset.subcategory || '', type: asset.type || '', accent: asset.accent || '', ids: asset.ids || 0, bytes: asset.bytes || 0 },
      animated,
      motion,
      w: asset.width,
      h: asset.height,
      svg: svg + '\n',
    });
  }
  return out;
}
