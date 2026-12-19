#!/usr/bin/env node
// Builds the HeySVGs Web Font Library catalog from four free/open font catalogs:
//   • Google Fonts   — https://fonts.google.com/metadata/fonts
//   • Fontsource     — https://api.fontsource.org/v1/fonts
//   • Fontshare      — https://api.fontshare.com/v2/fonts
//   • Font Library   — https://fontlibrary.org/api/catalogue
//
// Only metadata is stored (no font binaries): previews stream the real fonts from each
// catalog's official webfont CSS endpoint at runtime. Output: fonts/index.json
//
// Usage: node tools/fonts/build-font-catalog.mjs [--out fonts/index.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const outArg = args.includes('--out') ? args[args.indexOf('--out') + 1] : 'fonts/index.json';
const OUT = path.resolve(ROOT, outArg);
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const CONCURRENCY = 10;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJson(url, tries = 3) {
  let lastErr;
  for (let t = 0; t < tries; t++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { lastErr = e; await sleep(350 * (t + 1)); }
  }
  throw new Error(`${url}: ${lastErr?.message || lastErr}`);
}
async function pool(items, worker, limit = CONCURRENCY) {
  const out = new Array(items.length);
  let next = 0; let done = 0;
  async function run() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      try { out[i] = await worker(items[i], i); } catch (e) { out[i] = { __error: String(e?.message || e) }; }
      done++;
      if (done % 150 === 0 || done === items.length) console.log(`  details ${done}/${items.length}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return out;
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
function slugify(s) {
  return clean(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'font';
}
function uniq(arr) { return [...new Set(arr.filter(Boolean))]; }

const CAT_MAP = {
  'sans serif': 'sans-serif', 'sans-serif': 'sans-serif', 'sans': 'sans-serif',
  'serif': 'serif', 'slab': 'slab-serif', 'slab-serif': 'slab-serif',
  'display': 'display', 'handwriting': 'handwriting', 'handwritten': 'handwriting', 'script': 'handwriting',
  'monospace': 'monospace', 'monospaced': 'monospace',
  'blackletter': 'blackletter', 'dingbat': 'icons', 'icons': 'icons', 'symbols': 'icons', 'other': 'other',
};
function categoryOf(raw) {
  const s = String(raw || '').toLowerCase().trim();
  if (CAT_MAP[s]) return CAT_MAP[s];
  if (s.includes('blackletter')) return 'blackletter';
  if (s.includes('dingbat') || s.includes('icon')) return 'icons';
  if (s.includes('slab')) return 'slab-serif';
  if (s.includes('mono')) return 'monospace';
  if (s.includes('hand') || s.includes('script')) return 'handwriting';
  if (s.includes('serif')) return 'serif';
  if (s.includes('sans')) return 'sans-serif';
  if (s.includes('display')) return 'display';
  return 'other';
}

const LICENSE_NAMES = {
  'OFL-1.1': 'SIL Open Font License 1.1', 'Apache-2.0': 'Apache License 2.0', 'MIT': 'MIT License',
  'UFL-1.0': 'Ubuntu Font License 1.0', 'CC0-1.0': 'CC0 1.0 (Public Domain)', 'Unlicense': 'The Unlicense',
  'OFL-1.1 AND CC-BY-4.0': 'SIL OFL 1.1 + CC BY 4.0', 'GPL': 'GNU General Public License', 'LGPL': 'GNU Lesser General Public License',
  'GPL + font exception': 'GPL with font exception', 'CC-BY': 'Creative Commons Attribution', 'CC-BY-SA': 'CC BY-SA',
  'Public Domain': 'Public Domain', 'Bitstream Vera': 'Bitstream Vera License', 'Arphic PL': 'Arphic Public License',
  'M+ License': 'M+ Fonts Project License', 'GUST Font License': 'GUST Font License', 'Aladdin FPL': 'Aladdin Free Public License',
  'Fontshare FFL': 'Fontshare Free Font License (ITF FFL)', 'Freeware': 'Freeware (see source)',
  'Open source (Google Fonts)': 'Open-source (OFL / Apache / UFL — see Google Fonts)',
};
function normalizeLicense(raw) {
  const s = clean(raw);
  if (!s || /unknown|proprietary/i.test(s)) return '';
  if (/^OFL/i.test(s) && /CC-BY/i.test(s)) return 'OFL-1.1 AND CC-BY-4.0';
  if (/^OFL/i.test(s)) return 'OFL-1.1';
  if (/^Apache/i.test(s)) return 'Apache-2.0';
  if (/^MIT/i.test(s)) return 'MIT';
  if (/^UFL/i.test(s)) return 'UFL-1.0';
  if (/^CC-0/i.test(s) || /^CC0/i.test(s)) return 'CC0-1.0';
  if (/^Unlicense/i.test(s)) return 'Unlicense';
  if (/with font exception/i.test(s)) return 'GPL + font exception';
  if (/^GNU Lesser/i.test(s)) return 'LGPL';
  if (/^GNU General/i.test(s)) return 'GPL';
  if (/^CC-BY-SA/i.test(s)) return 'CC-BY-SA';
  if (/^CC-BY/i.test(s)) return 'CC-BY';
  if (/Public Domain/i.test(s)) return 'Public Domain';
  if (/Bitstream Vera/i.test(s)) return 'Bitstream Vera';
  if (/Arphic/i.test(s)) return 'Arphic PL';
  if (/M\+/.test(s)) return 'M+ License';
  if (/GUST/i.test(s)) return 'GUST Font License';
  if (/Aladdin/i.test(s)) return 'Aladdin FPL';
  if (/^Freeware/i.test(s)) return 'Freeware';
  return '';
}
function licenseGroup(lic) {
  if (!lic) return 'other';
  if (lic.startsWith('OFL')) return 'ofl';
  if (lic === 'Apache-2.0') return 'apache';
  if (lic === 'MIT') return 'mit';
  if (lic === 'CC0-1.0' || lic === 'Public Domain' || lic.startsWith('CC-BY')) return 'cc';
  if (lic.startsWith('GPL') || lic === 'LGPL') return 'gpl';
  if (lic === 'Fontshare FFL' || lic === 'Freeware' || lic === 'Aladdin FPL') return 'free';
  return 'other';
}

console.log('Fetching source catalogs…');
const [googleRaw, fontsource, fontshareRaw, flFirst] = await Promise.all([
  getJson('https://fonts.google.com/metadata/fonts'),
  getJson('https://api.fontsource.org/v1/fonts'),
  getJson('https://api.fontshare.com/v2/fonts'),
  getJson('https://fontlibrary.org/api/catalogue?page=1&limit=60&order=name'),
]);
const google = (googleRaw.familyMetadataList || []).filter((f) => f.isOpenSource !== false);
const fontshare = [...(fontshareRaw.fonts || [])];
try {
  const extra = await getJson('https://api.fontshare.com/v2/fonts?page=2');
  for (const f of extra.fonts || []) if (!fontshare.some((x) => x.slug === f.slug)) fontshare.push(f);
} catch (_) { /* page 2 optional */ }

// Font Library: paginate the whole catalogue, then fetch per-family details for the real fontface family names.
const flAll = [...(flFirst.families || [])];
let flTotal = flFirst.total || flAll.length;
for (let p = 2; p <= Math.ceil(flTotal / 60) && p < 40; p++) {
  const j = await getJson(`https://fontlibrary.org/api/catalogue?page=${p}&limit=60&order=name`);
  if (!j.families?.length) break;
  flAll.push(...j.families);
  flTotal = j.total || flTotal;
}
const flUsable = flAll.filter((f) => {
  const lic = clean(f.license);
  return lic && !/unknown|proprietary/i.test(lic) && normalizeLicense(lic);
});
console.log(`Google ${google.length} · Fontsource ${fontsource.length} · Fontshare ${fontshare.length} · Font Library ${flUsable.length}/${flAll.length} (raw ${flTotal})`);
console.log(`Fetching Font Library family details (${flUsable.length})…`);
const flDetails = await pool(flUsable, async (f) => {
  const j = await getJson(`https://fontlibrary.org/api/catalogue/${encodeURIComponent(f.project_name)}`);
  return { slug: f.project_name, detail: j };
});
const flBySlug = new Map();
let flFail = 0;
for (const r of flDetails) {
  if (!r || r.__error || !r.detail?.fonts?.length) { flFail++; continue; }
  flBySlug.set(r.slug, r.detail);
}
console.log(`Font Library details: ${flBySlug.size} ok, ${flFail} skipped`);

const entries = new Map();
function ensure(name, fallbackName) {
  const key = norm(name || fallbackName);
  if (!key) return null;
  if (!entries.has(key)) {
    entries.set(key, {
      key, name: clean(name || fallbackName), sources: [], categories: [], weights: new Set(), styles: new Set(),
      subsets: new Set(), designers: [], license: '', variable: false, pop: null, added: '', updated: '', blurbs: [],
    });
  }
  return entries.get(key);
}
function addDesigners(e, list) {
  const vals = Array.isArray(list) ? list : [list];
  for (const raw of vals) {
    const d = clean(typeof raw === 'object' && raw ? (raw.name || raw.title || '') : raw);
    if (d && d.length < 90 && !e.designers.includes(d) && e.designers.length < 5) e.designers.push(d);
  }
}

// 1) Google Fonts ----------------------------------------------------------
for (const f of google) {
  const e = ensure(f.family);
  if (!e) continue;
  const keys = Object.keys(f.fonts || {});
  const weights = uniq(keys.map((k) => (k.match(/^(\d+)/) || [])[1]).filter(Boolean).map(Number)).sort((a, b) => a - b);
  const italics = keys.some((k) => /i$/.test(k));
  const wghtAxis = (f.axes || []).find((a) => a.tag === 'wght');
  const range = wghtAxis && Number.isFinite(wghtAxis.min) && Number.isFinite(wghtAxis.max) ? `${wghtAxis.min}..${wghtAxis.max}` : '';
  const variable = !!range;
  const w = weights.length ? weights : [400];
  w.forEach((x) => e.weights.add(x));
  e.styles.add('normal'); if (italics) e.styles.add('italic');
  e.variable = e.variable || variable;
  (f.subsets || []).filter((s) => s !== 'menu').slice(0, 8).forEach((s) => e.subsets.add(s));
  e.categories.push(categoryOf(f.category));
  addDesigners(e, f.designers || []);
  const added = String(f.dateAdded || '').slice(0, 10);
  const updated = String(f.lastModified || '').slice(0, 10);
  if (!e.added || (added && added < e.added)) e.added = added;
  if (updated > e.updated) e.updated = updated;
  if (Number.isFinite(f.popularity)) e.pop = e.pop == null ? f.popularity : Math.min(e.pop, f.popularity);
  e.sources.push({
    id: 'google', name: f.family, page: 'https://fonts.google.com/specimen/' + encodeURIComponent(f.family.replace(/ /g, '+')).replace(/%2B/g, '+'),
    weights: w, range, variable, added, updated, popularity: Number.isFinite(f.popularity) ? f.popularity : null,
  });
}

// 2) Fontsource ------------------------------------------------------------
for (const f of fontsource) {
  const e = ensure(f.family);
  if (!e) continue;
  const w = (f.weights || []).map(Number).filter(Number.isFinite).sort((a, b) => a - b);
  const weights = w.length ? w : [400];
  weights.forEach((x) => e.weights.add(x));
  for (const st of f.styles || ['normal']) if (st === 'normal' || st === 'italic') e.styles.add(st);
  e.variable = e.variable || !!f.variable;
  const license = normalizeLicense(f.license || '');
  if (license) {
    // Fontsource records exact SPDX licences for Google families too — prefer them.
    if (!e.license || e.sources.some((s) => s.id === 'fontsource')) e.license = license;
  }
  if (f.subsets?.length && e.subsets.size === 0) f.subsets.slice(0, 8).forEach((s) => e.subsets.add(s));
  e.categories.push(categoryOf(f.category || f.type));
  if (String(f.lastModified || '') > e.updated) e.updated = String(f.lastModified || '').slice(0, 10);
  e.sources.push({ id: 'fontsource', name: f.family, slug: f.id, page: 'https://fontsource.org/fonts/' + f.id, weights, variable: !!f.variable, license });
}

// 3) Fontshare -------------------------------------------------------------
function shareWeights(f) {
  // Fontshare's styles array mixes real weights with axis/instance IDs (1, 2, 101, …); keep standard weights only.
  const ws = uniq((f.styles || []).map((s) => Number(s?.weight?.number || s?.weight?.weight)).filter((w) => Number.isFinite(w) && w >= 100 && w <= 1000 && w % 100 === 0));
  return ws.length ? ws.sort((a, b) => a - b) : [400];
}
for (const f of fontshare) {
  const e = ensure(f.name);
  if (!e) continue;
  const weights = shareWeights(f);
  weights.forEach((x) => e.weights.add(x));
  const italic = (f.styles || []).some((s) => s.is_italic);
  e.styles.add('normal'); if (italic) e.styles.add('italic');
  const variable = !!((f.axes || []).length || (f.styles || []).some((s) => s.is_variable));
  e.variable = e.variable || variable;
  const lic = f.license_type === 'sil_ofl' ? 'OFL-1.1' : (f.license_type === 'itf_ffl' ? 'Fontshare FFL' : normalizeLicense(f.license_type || '') || 'Fontshare FFL');
  if (!e.license) e.license = lic;
  e.categories.push(categoryOf(f.category));
  addDesigners(e, (f.designers || []).map((d) => (typeof d === 'object' ? d.name : d)));
  const added = String(f.inserted_at || '').slice(0, 10);
  if (!e.added && added) e.added = added;
  e.sources.push({ id: 'fontshare', name: f.name, slug: f.slug, page: 'https://www.fontshare.com/fonts/' + f.slug, weights, variable, license: lic });
}

// 4) Font Library ----------------------------------------------------------
function flWeight(w) {
  if (typeof w === 'number' && Number.isFinite(w)) return w;
  const s = String(w || '').toLowerCase();
  if (/^\d+$/.test(s)) return Number(s);
  if (s === 'bold') return 700;
  return 400;
}
for (const f of flUsable) {
  const detail = flBySlug.get(f.project_name);
  if (!detail) continue;
  const e = ensure(f.family_name, f.project_name);
  if (!e) continue;
  const fonts = detail.fonts || [];
  const variants = new Map();
  let added = String(f.created_at || '').slice(0, 10);
  let updated = String(f.changed_at || '').slice(0, 10);
  for (const fo of fonts) {
    const fam = clean(fo.fontface_family);
    if (!fam) continue;
    const sub = String(fo.sub_family || '');
    if (/italic|oblique/i.test(sub) || /italic|oblique/i.test(fam)) continue;
    const w = flWeight(fo.weight);
    const key = w + '|' + fam;
    if (!variants.has(key)) variants.set(key, { w, family: fam, sub });
  }
  let vlist = [...variants.values()];
  if (!vlist.length) {
    // fall back to any variant, even italic, so the family still previews
    for (const fo of fonts) { const fam = clean(fo.fontface_family); if (fam) { vlist.push({ w: flWeight(fo.weight), family: fam, sub: fo.sub_family || '' }); break; } }
  }
  if (!vlist.length) continue;
  // Only keep the regular + bold families for preview weights (closest matching at runtime).
  const reg = vlist.find((v) => v.w === 400) || vlist.find((v) => /regular|roman|book/i.test(v.sub)) || vlist[0];
  const bold = vlist.find((v) => v.w === 700) || vlist.find((v) => /bold|black|heavy/i.test(v.sub));
  const chosen = [reg]; if (bold && bold.family !== reg.family) chosen.push(bold);
  const weights = uniq(chosen.map((v) => v.w)).sort((a, b) => a - b);
  const variantsOut = [];
  for (const v of chosen) if (!variantsOut.some((x) => x[0] === v.w && x[1] === v.family)) variantsOut.push([v.w, v.family]);
  weights.forEach((x) => e.weights.add(x));
  e.styles.add('normal');
  const lic = normalizeLicense(f.license);
  if (!e.license) e.license = lic || 'Freeware';
  e.categories.push(categoryOf(f.category_tag || f.category));
  addDesigners(e, f.designer || f.contributor || '');
  if (!e.added && added) e.added = added;
  if (updated > e.updated) e.updated = updated;
  if (f.description) e.blurbs.push(clean(f.description).slice(0, 240));
  e.sources.push({
    id: 'fontlibrary', name: clean(f.family_name), slug: f.project_name, page: 'https://fontlibrary.org/en/font/' + encodeURIComponent(f.project_name) + '/',
    weights, variants: variantsOut, license: lic || 'Freeware', download: detail.download_url || '', category: f.category || '',
  });
}

// ── Finalize records ───────────────────────────────────────────────────────
const PREVIEW_PRIORITY = ['google', 'fontsource', 'fontshare', 'fontlibrary'];
const CAT_PRIORITY = ['sans-serif', 'serif', 'display', 'handwriting', 'monospace', 'slab-serif', 'blackletter', 'icons', 'other'];
const previewOf = (sources) => PREVIEW_PRIORITY.find((id) => sources.some((s) => s.id === id)) || sources[0].id;
const catOf = (cats) => CAT_PRIORITY.find((c) => cats.includes(c)) || 'other';

const usedSlugs = new Set();
const fonts = [];
for (const e of entries.values()) {
  if (!e.sources.length) continue;
  let lic = e.license || normalizeLicense('');
  if (!lic) lic = 'Open source (Google Fonts)';
  let id = slugify(e.name);
  let n = 2; const base = id;
  while (usedSlugs.has(id)) id = `${base}-${n++}`;
  usedSlugs.add(id);
  const weights = [...e.weights].filter(Number.isFinite).sort((a, b) => a - b);
  if (!weights.length) weights.push(400);
  // Sort sources in catalogue order for stable API output
  const order = { google: 0, fontsource: 1, fontshare: 2, fontlibrary: 3 };
  e.sources.sort((a, b) => (order[a.id] ?? 9) - (order[b.id] ?? 9));
  fonts.push({
    id, name: e.name,
    category: catOf(e.categories),
    license: lic, licenseName: LICENSE_NAMES[lic] || lic, licenseGroup: licenseGroup(lic),
    variable: e.variable, weights, styles: [...e.styles].length ? ['normal', ...(e.styles.has('italic') ? ['italic'] : [])] : ['normal'],
    subsets: [...e.subsets].slice(0, 8),
    designers: e.designers.slice(0, 4),
    preview: previewOf(e.sources),
    popularity: e.pop,
    added: e.added || '', updated: e.updated || '',
    sourceIds: e.sources.map((s) => s.id),
    sources: e.sources.map((s) => {
      const o = { id: s.id, name: s.name, slug: s.slug || '', page: s.page, weights: s.weights };
      if (s.id === 'google') { o.range = s.range || ''; o.variable = !!s.variable; }
      if (s.id === 'fontsource' || s.id === 'fontshare') { o.variable = !!s.variable; o.license = s.license || ''; }
      if (s.id === 'fontlibrary') { o.variants = s.variants; o.license = s.license || ''; if (s.download) o.download = s.download; }
      return o;
    }),
    blurb: e.blurbs[0] || '',
  });
}
fonts.sort((a, b) => (a.popularity ?? 1e9) - (b.popularity ?? 1e9) || a.name.localeCompare(b.name));

const bySource = {}; for (const s of ['google', 'fontsource', 'fontshare', 'fontlibrary']) bySource[s] = fonts.filter((f) => f.sourceIds.includes(s)).length;
const multi = fonts.filter((f) => f.sources.length > 1).length;
const sourceList = [
  { id: 'google', name: 'Google Fonts', url: 'https://fonts.google.com/', families: google.length, unique: bySource.google, preview: 'Official Google Fonts CSS2 API (fonts.googleapis.com)', note: 'Open-source families (OFL, Apache, UFL). Full catalog; no API key.' },
  { id: 'fontsource', name: 'Fontsource', url: 'https://fontsource.org/', families: fontsource.length, unique: bySource.fontsource, preview: 'Fontsource CSS on jsDelivr (cdn.jsdelivr.net/fontsource)', note: 'Open-source font packages with exact SPDX licences (OFL, Apache, MIT, UFL, CC0).' },
  { id: 'fontshare', name: 'Fontshare', url: 'https://www.fontshare.com/', families: fontshare.length, unique: bySource.fontshare, preview: 'Official Fontshare CSS API (api.fontshare.com/v2/css)', note: 'Free fonts by the Indian Type Foundry (ITF FFL and SIL OFL).' },
  { id: 'fontlibrary', name: 'Font Library', url: 'https://fontlibrary.org/', families: flUsable.length, unique: bySource.fontlibrary, preview: 'Official Font Library family CSS (fontlibrary.org/face/<slug>)', note: 'Community free fonts (OFL, GPL, MIT, CC, public domain, freeware). Unknown/proprietary licences excluded.' },
];
const catalog = {
  name: 'HeySVGs Web Font Library',
  version: '1.0.0',
  generated: new Date().toISOString(),
  count: fonts.length,
  sourceEntries: fonts.reduce((n, f) => n + f.sources.length, 0),
  multiSource: multi,
  sources: sourceList,
  categories: CAT_PRIORITY.map((id) => ({ id, count: fonts.filter((f) => f.category === id).length })).filter((c) => c.count),
  licenseGroups: ['ofl', 'apache', 'mit', 'cc', 'gpl', 'free', 'other'].map((id) => ({ id, count: fonts.filter((f) => f.licenseGroup === id).length })).filter((g) => g.count),
  note: 'Metadata only. Every preview loads the real font from its official webfont CSS endpoint; fonts are never copied, faked or re-hosted here. Each family keeps its own licence and source links.',
  fonts,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(catalog));
const kb = (fs.statSync(OUT).size / 1024).toFixed(0);
console.log(`\n✔ ${catalog.name} v${catalog.version}: ${catalog.count} unique families · ${catalog.sourceEntries} source entries · ${multi} merged across sources`);
console.log(`  by source: ${sourceList.map((s) => `${s.name} ${s.unique}`).join(' · ')}`);
console.log(`  categories: ${catalog.categories.map((c) => `${c.id} ${c.count}`).join(' · ')}`);
console.log(`  licenses: ${catalog.licenseGroups.map((g) => `${g.id} ${g.count}`).join(' · ')}`);
console.log(`  wrote ${path.relative(ROOT, OUT)} (${kb} KB)`);
