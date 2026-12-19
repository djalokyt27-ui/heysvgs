// Syncs Hackpack's non-SVG resources into the HeySVGs site tree with paths
// and copy fixed up: 36 UI style showcase pages, the shared kit, fonts, agent
// guides, favicon and root redirect. Source of truth: hackpack-full/.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HACKPACK_CATEGORIES } from '../gen/hackpack.mjs';
import { STYLE_CATEGORIES, styleCategoryFor, styleCategoryName } from '../../hackpack-full/scripts/lib/style-categories.mjs';
import { designFor } from '../../hackpack-full/scripts/lib/style-designs.mjs';
import { signatureFor, signatureVars as signatureCssVars, fontSlug } from '../../hackpack-full/scripts/lib/style-signatures.mjs';

export { STYLE_CATEGORIES };

const HP_MAP = new Map(HACKPACK_CATEGORIES.map((c) => [c.hp, c]));

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDirFiles(srcDir, destDir, filter = () => true) {
  if (!fs.existsSync(srcDir)) return 0;
  let n = 0;
  for (const name of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile() || !filter(name)) continue;
    copyFile(src, path.join(destDir, name));
    n++;
  }
  return n;
}

/** Rewrites relative links inside a Hackpack style page for the unified tree. */
export function rewriteStylePage(html, slug, hpRoot) {
  let missing = 0;
  let out = html.replace(/\.\.\/svg\/([a-z]+)\/([a-z0-9-]+)\.svg/g, (m, cat, fileSlug) => {
    const map = HP_MAP.get(cat);
    if (!map) { missing++; return m; }
    const exists = fs.existsSync(path.join(hpRoot, 'svg', cat, `${fileSlug}.svg`));
    if (!exists) { missing++; return m; }
    return `../svg/${map.slug}/${map.prefix}${fileSlug}.svg`;
  });
  // The main site lives at the repo root (index.html) and keeps the original
  // section ids (#library, #styles, #models, #agents, #edit), so ../index.html
  // links stay as they are. Only the zip name changes.
  out = out
    .replace(/\.\.\/hackpack-svg-pack\.zip/g, '../heysvgs-pack.zip')
    .replace(/16 UI styles/g, '36 UI styles')
    .replace(/All 16 styles/g, 'All 36 styles')
    .replace(/all 16 styles/g, 'all 36 styles');
  void slug;
  return { html: out, missing };
}

/** Extracts the 36 style records for the gallery's Styles view + manifest. */
export async function loadStyleRecords(hpRoot) {
  const mod = await import(pathToFileURL(path.join(hpRoot, 'scripts', 'lib', 'styles.mjs')).href);
  return mod.styles.map((s, i) => {
    const category = styleCategoryFor(s);
    const design = designFor(s, mod.styles, i);
    const sig = signatureFor(s, mod.styles);
    return {
      number: i + 1,
      slug: s.slug,
      name: s.name,
      category,
      categoryLabel: styleCategoryName(category),
      design: design.family,
      designVariant: design.variant,
      designLabel: design.label,
      designDescription: design.description,
      tagline: s.tagline,
      description: s.description,
      product: s.product || '',
      headline: s.headline || '',
      cta: s.cta || '',
      colors: s.colors || {},
      pageBg: s.pageBg || '',
      cardBg: s.cardBg || '',
      border: s.border || '',
      shadow: s.shadow || '',
      tokens: { ...(s.tokens || {}), ...signatureCssVars(sig) },
      fonts: sig.fonts,
      btn: sig.btn,
      pattern: sig.pattern,
      typeSlug: fontSlug(sig.fonts.display),
      radius: s.radius || s.tokens?.['--k-radius'] || '16px',
      heroArt: s.heroArt || '',
      heroPal: s.heroPal || '',
      heroBadge: s.heroBadge || '',
      file: `styles/${s.slug}.html`,
      brief: `docs/styles/${s.slug}.md`,
    };
  });
}

/**
 * Copies/updates Hackpack resources into the root project tree.
 * Returns the list of generated files relative to root.
 */
export function syncHackpackResources(root) {
  const hpRoot = path.join(root, 'hackpack-full');
  const written = [];
  const warn = [];

  // 1) fonts
  const fontDir = path.join(hpRoot, 'assets', 'fonts');
  if (fs.existsSync(fontDir)) {
    for (const name of fs.readdirSync(fontDir)) {
      if (!name.endsWith('.woff2')) continue;
      copyFile(path.join(fontDir, name), path.join(root, 'assets', 'fonts', name));
      written.push(`assets/fonts/${name}`);
    }
  }

  // 2) docs
  const docsOut = path.join(root, 'docs');
  for (const name of ['AGENT-UI-GUIDE.md', 'UI-STYLES.md']) {
    const src = path.join(hpRoot, 'docs', name);
    if (!fs.existsSync(src)) continue;
    let text = fs.readFileSync(src, 'utf8');
    if (name === 'UI-STYLES.md') {
      // Add live-demo links next to every style brief link and note the unified location.
      text = text.replace(/\| \[([^\]]+)\]\(styles\/([a-z0-9-]+)\.md\) \|/g, '| [$1](styles/$2.md) · [live ↗](../styles/$2.html) |');
      text = text.replace(/^# Hackpack UI styles/m, '# UI Styles (Hackpack collection)');
    }
    fs.mkdirSync(docsOut, { recursive: true });
    fs.writeFileSync(path.join(docsOut, name), text, 'utf8');
    written.push(`docs/${name}`);
  }
  const briefs = copyDirFiles(path.join(hpRoot, 'docs', 'styles'), path.join(docsOut, 'styles'), (n) => n.endsWith('.md'));
  for (let i = 0; i < briefs; i++) written.push('docs/styles/*.md');

  // 3) styles showcase
  const styleSrc = path.join(hpRoot, 'styles');
  const styleOut = path.join(root, 'styles');
  fs.mkdirSync(styleOut, { recursive: true });
  for (const name of ['kit.css', 'kit.js', 'site.css', 'designs.css', 'signatures.css']) {
    const src = path.join(styleSrc, name);
    if (fs.existsSync(src)) { copyFile(src, path.join(styleOut, name)); written.push(`styles/${name}`); }
  }
  let pages = 0;
  for (const name of fs.readdirSync(styleSrc)) {
    if (!name.endsWith('.html')) continue;
    const slug = name.replace(/\.html$/, '');
    const res = rewriteStylePage(fs.readFileSync(path.join(styleSrc, name), 'utf8'), slug, hpRoot);
    if (res.missing) warn.push(`styles/${name}: ${res.missing} SVG link(s) could not be remapped`);
    if (/\.\.\/svg\/(?!hp-)/.test(res.html)) warn.push(`styles/${name}: still contains un-remapped ../svg/ links`);
    fs.writeFileSync(path.join(styleOut, name), res.html, 'utf8');
    pages++;
  }
  written.push(`styles/*.html (${pages} pages)`);

  // 4) shared brand file — keep Hackpack's original favicon (lime bolt on ink)
  const favSrc = path.join(hpRoot, 'favicon.svg');
  if (fs.existsSync(favSrc)) {
    copyFile(favSrc, path.join(root, 'favicon.svg'));
    written.push('favicon.svg');
  }

  return { written, warn, pages, briefs };
}
