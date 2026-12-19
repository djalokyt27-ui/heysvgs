#!/usr/bin/env node
// Validate the generated pack, catalog, site references, and zip archive.
// Usage: node scripts/verify.mjs

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED = { illustrations: 32, creatures: 64, animated: 174, badges: 8, backgrounds: 8, icons: 161 };
const errors = [];
const fail = (message) => errors.push(message);
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

// ── 1. Load catalog ────────────────────────────────────────────────────────
const sandbox = { window: {} };
try {
  vm.runInNewContext(read('catalog.js'), sandbox, { filename: 'catalog.js', timeout: 1500 });
} catch (error) {
  fail(`catalog.js failed to evaluate: ${error.message}`);
}
const catalog = sandbox.window.HACKPACK_CATALOG;
const assets = catalog && Array.isArray(catalog.assets) ? catalog.assets : [];
if (!catalog) fail('catalog.js did not set window.HACKPACK_CATALOG');
if (assets.length !== 447) fail(`Expected 447 catalog assets, found ${assets.length}`);

const counts = {};
for (const asset of assets) counts[asset.category] = (counts[asset.category] || 0) + 1;
for (const [category, expected] of Object.entries(EXPECTED)) {
  if (counts[category] !== expected) fail(`Category ${category}: expected ${expected}, found ${counts[category]}`);
}

// ── 2. Check every SVG asset ───────────────────────────────────────────────
const seenFiles = new Set();
for (const asset of assets) {
  const key = asset.id || asset.file;
  if (!asset.file || !asset.svg) { fail(`${key}: missing file or svg source`); continue; }
  if (seenFiles.has(asset.file)) fail(`${asset.file}: duplicate catalog file entry`);
  seenFiles.add(asset.file);
  const diskPath = path.join(ROOT, asset.file);
  if (!fs.existsSync(diskPath)) { fail(`${asset.file}: file missing on disk`); continue; }
  const disk = fs.readFileSync(diskPath, 'utf8');
  if (disk !== asset.svg) fail(`${asset.file}: disk content differs from catalog.js (run npm run build)`);
  if (Buffer.byteLength(disk, 'utf8') !== asset.bytes) fail(`${asset.file}: byte size mismatch`);

  if (!/^<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(disk)) fail(`${asset.file}: missing SVG root or xmlns`);
  if (!disk.includes(`viewBox="${asset.viewBox}"`)) fail(`${asset.file}: viewBox mismatch`);
  if (!/<title id="[^"]+">[^<]+<\/title>/.test(disk)) fail(`${asset.file}: missing non-empty title`);
  if (!/<desc id="[^"]+">[^<]+<\/desc>/.test(disk)) fail(`${asset.file}: missing non-empty desc`);
  if (!/aria-labelledby="[^"]+"/.test(disk)) fail(`${asset.file}: missing aria-labelledby`);

  // No raster images or external asset references.
  if (/<image\b/i.test(disk)) fail(`${asset.file}: contains a raster <image> element`);
  if (/data:image\//i.test(disk)) fail(`${asset.file}: contains embedded raster data`);
  if (/(?:href|src)="(?!#)/i.test(disk)) fail(`${asset.file}: contains an external href/src`);

  // Unique ids.
  const ids = [...disk.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const idSet = new Set(ids);
  if (ids.length !== idSet.size) fail(`${asset.file}: duplicate ids`);
  if (ids.length === 0) fail(`${asset.file}: no ids found`);

  // Every local reference resolves.
  for (const match of disk.matchAll(/url\(#([^)]+)\)/g)) {
    if (!idSet.has(match[1])) fail(`${asset.file}: unresolved url(#${match[1]})`);
  }
  for (const match of disk.matchAll(/\bhref="#([^"]+)"/g)) {
    if (!idSet.has(match[1])) fail(`${asset.file}: unresolved href="#${match[1]}"`);
  }
  for (const match of disk.matchAll(/aria-labelledby="([^"]+)"/g)) {
    for (const token of match[1].trim().split(/\s+/)) {
      if (!idSet.has(token)) fail(`${asset.file}: aria-labelledby points at missing id "${token}"`);
    }
  }
  for (const match of disk.matchAll(/\bxlink:href="#([^"]+)"/g)) {
    if (!idSet.has(match[1])) fail(`${asset.file}: unresolved xlink:href="#${match[1]}"`);
  }

  // Accessibility: the wrapper ids exist and are prefixed.
  const labelled = disk.match(/aria-labelledby="([^"]+)"/);
  if (labelled && !labelled[1].split(/\s+/).every((token) => token.startsWith(`${asset.slug}-`))) {
    fail(`${asset.file}: aria-labelledby ids are not prefixed with the slug`);
  }

  // Structure metadata.
  if (!Array.isArray(asset.layers) || asset.layers.length === 0) fail(`${asset.file}: no data-layer names recorded`);
  if (!asset.subcategory) fail(`${asset.file}: missing subcategory/group`);
  if (!Array.isArray(asset.tags) || asset.tags.length === 0) fail(`${asset.file}: no tags`);
  if (!asset.description || asset.description.length < 20) fail(`${asset.file}: description too short`);
  if (!Number.isFinite(asset.width) || !Number.isFinite(asset.height)) fail(`${asset.file}: bad dimensions`);

  // Theme variable names must be known so the site theming works.
  const allowedVars = new Set(['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac', 'font-display', 'font-mono']);
  for (const match of disk.matchAll(/var\(--hp-([a-z0-9-]+),/g)) {
    if (!allowedVars.has(match[1])) fail(`${asset.file}: unknown CSS variable --hp-${match[1]}`);
  }
}

// Every SVG on disk must be in the catalog.
const diskSvgFiles = [];
for (const category of Object.keys(EXPECTED)) {
  const dir = path.join(ROOT, 'svg', category);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => name.endsWith('.svg')) : [];
  for (const name of files) diskSvgFiles.push(`svg/${category}/${name}`);
}
if (diskSvgFiles.length !== assets.length) fail(`Disk SVG count (${diskSvgFiles.length}) differs from catalog count (${assets.length})`);
for (const file of diskSvgFiles) if (!seenFiles.has(file)) fail(`${file}: exists on disk but is not in the catalog`);

// ── 3. Manifest ────────────────────────────────────────────────────────────
try {
  const manifest = JSON.parse(read('svg/manifest.json'));
  if (!manifest.assets || manifest.assets.length !== assets.length) fail('svg/manifest.json: asset count mismatch');
  if (JSON.stringify(manifest.totals) !== JSON.stringify(EXPECTED)) fail('svg/manifest.json: totals mismatch');
  if (manifest.assets && manifest.assets.some((entry) => 'svg' in entry)) fail('svg/manifest.json: should not embed SVG source');
} catch (error) {
  fail(`svg/manifest.json could not be parsed: ${error.message}`);
}

// ── 4. Site references ─────────────────────────────────────────────────────
const html = read('index.html');
const localRefs = new Set();
for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  const value = match[1];
  if (!value || value.startsWith('#') || /^(https?:|mailto:|tel:|data:)/.test(value)) continue;
  localRefs.add(value);
}
for (const ref of localRefs) {
  if (!fs.existsSync(path.join(ROOT, ref))) fail(`index.html references missing file: ${ref}`);
}
for (const id of ['asset-grid', 'search-input', 'category-filters', 'icon-groups', 'asset-dialog', 'modal-art', 'modal-code', 'modal-copy', 'modal-download', 'copy-agent-prompt']) {
  if (!html.includes(`id="${id}"`)) fail(`index.html is missing #${id}`);
}
const js = read('site.js');
if (!js.includes("window.HACKPACK_CATALOG")) fail('site.js does not read the catalog');
const css = read('site.css');
for (const match of css.matchAll(/url\('([^']+)'\)/g)) {
  if (!fs.existsSync(path.join(ROOT, match[1]))) fail(`site.css references missing file: ${match[1]}`);
}

// ── 5. Zip archive ─────────────────────────────────────────────────────────
const zipPath = path.join(ROOT, 'hackpack-svg-pack.zip');
if (!fs.existsSync(zipPath)) {
  fail('hackpack-svg-pack.zip is missing');
} else {
  try {
    const listing = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' }).trim().split('\n');
    if (!listing.includes('README.md')) fail('zip is missing README.md');
    if (!listing.includes('svg/README.md')) fail('zip is missing svg/README.md');
    if (!listing.includes('svg/manifest.json')) fail('zip is missing svg/manifest.json');
    for (const asset of assets) if (!listing.includes(asset.file)) fail(`zip is missing ${asset.file}`);
    const zipSvgCount = listing.filter((entry) => /^svg\/(icons|illustrations|creatures|animated|badges|backgrounds)\/.+\.svg$/.test(entry)).length;
    if (zipSvgCount !== assets.length) fail(`zip contains ${zipSvgCount} SVGs, expected ${assets.length}`);
    if (/node_modules|\.DS_Store|\.git\//.test(listing.join('\n'))) fail('zip contains unwanted build or system files');
  } catch (error) {
    fail(`Could not inspect zip (is unzip installed?): ${error.message}`);
  }
}

// ── Report ─────────────────────────────────────────────────────────────────
if (errors.length) {
  console.error(`✗ Hackpack verification failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`✓ Hackpack verified: ${assets.length} SVGs (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')})`);
console.log('  ids unique and resolved · no raster/external refs · catalog matches disk · zip complete');
