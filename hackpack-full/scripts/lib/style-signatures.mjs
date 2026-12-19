// Per-style visual signature: typography pairing, button treatment and background pattern.
// Layered on top of the layout families (style-designs.mjs) so each of the 150 styles
// reads as its own designed website — different typefaces, different buttons, different
// surface texture — not a recolour of one template.
import { styleCategoryFor } from './style-categories.mjs';

export const FONT_STACKS = {
  'Bricolage Grotesque': "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif",
  'DM Sans': "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
  'JetBrains Mono': "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
  'Manrope': "'Manrope', 'DM Sans', system-ui, sans-serif",
  'Space Grotesk': "'Space Grotesk', 'DM Sans', system-ui, sans-serif",
  'Libre Franklin': "'Libre Franklin', 'DM Sans', system-ui, sans-serif",
  'Playfair Display': "'Playfair Display', Georgia, 'Times New Roman', serif",
  'Cormorant Garamond': "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  'Fraunces': "'Fraunces', Georgia, 'Times New Roman', serif",
  'DM Serif Display': "'DM Serif Display', Georgia, 'Times New Roman', serif",
  'Libre Baskerville': "'Libre Baskerville', Georgia, 'Times New Roman', serif",
  'Anton': "'Anton', Impact, 'Arial Narrow', sans-serif",
  'Archivo Black': "'Archivo Black', Impact, 'Arial Black', sans-serif",
  'Bebas Neue': "'Bebas Neue', Impact, 'Arial Narrow', sans-serif",
  'Orbitron': "'Orbitron', 'Space Grotesk', system-ui, sans-serif",
  'Baloo 2': "'Baloo 2', 'Fredoka', system-ui, sans-serif",
  'Fredoka': "'Fredoka', 'Baloo 2', system-ui, sans-serif",
  'Press Start 2P': "'Press Start 2P', 'Space Mono', ui-monospace, monospace",
  'Space Mono': "'Space Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
};
export const PACK_FONTS = Object.keys(FONT_STACKS).filter((f) => !['Bricolage Grotesque', 'DM Sans', 'JetBrains Mono'].includes(f));

// Metadata for the 16 additional OFL font families bundled in assets/fonts/pack-fonts.css.
export const PACK_FONT_META = [
  { id: 'manrope', name: 'Manrope', role: 'UI sans — clean product body & headings', weight: '400–800 (variable)', files: ['manrope.woff2'] },
  { id: 'space-grotesk', name: 'Space Grotesk', role: 'Geometric display & body for SaaS / tech', weight: '400–700 (variable)', files: ['space-grotesk.woff2'] },
  { id: 'libre-franklin', name: 'Libre Franklin', role: 'Neutral editorial body & UI text', weight: '300–800 (variable)', files: ['libre-franklin.woff2'] },
  { id: 'playfair-display', name: 'Playfair Display', role: 'High-contrast editorial serif display', weight: '500–900 (variable)', files: ['playfair-display.woff2'] },
  { id: 'cormorant-garamond', name: 'Cormorant Garamond', role: 'Elegant luxury serif display', weight: '500, 600, 700', files: ['cormorant-garamond-500.woff2', 'cormorant-garamond-600.woff2', 'cormorant-garamond-700.woff2'] },
  { id: 'fraunces', name: 'Fraunces', role: 'Soft expressive organic serif', weight: '400–800 (variable)', files: ['fraunces.woff2'] },
  { id: 'dm-serif-display', name: 'DM Serif Display', role: 'Bold magazine serif display', weight: '400', files: ['dm-serif-display.woff2'] },
  { id: 'libre-baskerville', name: 'Libre Baskerville', role: 'Classic bookish serif for body or display', weight: '400, 700', files: ['libre-baskerville-400.woff2', 'libre-baskerville-700.woff2'] },
  { id: 'anton', name: 'Anton', role: 'Condensed poster display for bold headlines', weight: '400', files: ['anton.woff2'] },
  { id: 'archivo-black', name: 'Archivo Black', role: 'Heavy grotesque display for posters & brutalism', weight: '400', files: ['archivo-black.woff2'] },
  { id: 'bebas-neue', name: 'Bebas Neue', role: 'Tall condensed caps for sport & promo headlines', weight: '400', files: ['bebas-neue.woff2'] },
  { id: 'orbitron', name: 'Orbitron', role: 'Futurist geometric display', weight: '400–900 (variable)', files: ['orbitron.woff2'] },
  { id: 'baloo-2', name: 'Baloo 2', role: 'Rounded playful display & headings', weight: '400–800 (variable)', files: ['baloo-2.woff2'] },
  { id: 'fredoka', name: 'Fredoka', role: 'Soft rounded playful body & display', weight: '300–700 (variable)', files: ['fredoka.woff2'] },
  { id: 'press-start-2p', name: 'Press Start 2P', role: '8-bit pixel display for retro / arcade styles', weight: '400', files: ['press-start-2p.woff2'] },
  { id: 'space-mono', name: 'Space Mono', role: 'Quirky mono for labels, code & retro UI', weight: '400, 700', files: ['space-mono-400.woff2', 'space-mono-700.woff2'] },
].map((f) => ({ ...f, stack: FONT_STACKS[f.name], family: f.name }));

// [display, body, mono] — cycled per category rank so neighbours differ.
const TYPE = {
  'os-device': [
    ['Manrope', 'Manrope', 'JetBrains Mono'],
    ['Space Grotesk', 'Manrope', 'Space Mono'],
    ['Bricolage Grotesque', 'DM Sans', 'JetBrains Mono'],
    ['Libre Franklin', 'Libre Franklin', 'Space Mono'],
    ['Manrope', 'DM Sans', 'JetBrains Mono'],
  ],
  saas: [
    ['Space Grotesk', 'Manrope', 'JetBrains Mono'],
    ['Manrope', 'Manrope', 'Space Mono'],
    ['Libre Franklin', 'Libre Franklin', 'JetBrains Mono'],
    ['Bricolage Grotesque', 'DM Sans', 'Space Mono'],
    ['Space Grotesk', 'Libre Franklin', 'JetBrains Mono'],
  ],
  editorial: [
    ['Playfair Display', 'Libre Franklin', 'Space Mono'],
    ['DM Serif Display', 'Libre Baskerville', 'JetBrains Mono'],
    ['Fraunces', 'Libre Franklin', 'Space Mono'],
    ['Cormorant Garamond', 'Manrope', 'JetBrains Mono'],
    ['Libre Baskerville', 'Space Grotesk', 'Space Mono'],
  ],
  luxury: [
    ['Cormorant Garamond', 'Manrope', 'JetBrains Mono'],
    ['Playfair Display', 'Libre Franklin', 'Space Mono'],
    ['DM Serif Display', 'Manrope', 'JetBrains Mono'],
    ['Libre Baskerville', 'Manrope', 'Space Mono'],
    ['Fraunces', 'Libre Franklin', 'JetBrains Mono'],
  ],
  playful: [
    ['Baloo 2', 'Fredoka', 'Space Mono'],
    ['Fredoka', 'Baloo 2', 'JetBrains Mono'],
    ['Bricolage Grotesque', 'Fredoka', 'Space Mono'],
    ['Baloo 2', 'DM Sans', 'Space Mono'],
    ['Fredoka', 'DM Sans', 'JetBrains Mono'],
  ],
  'dark-tech': [
    ['JetBrains Mono', 'Space Grotesk', 'JetBrains Mono'],
    ['Space Grotesk', 'Manrope', 'Space Mono'],
    ['Orbitron', 'Manrope', 'JetBrains Mono'],
    ['Space Mono', 'Space Mono', 'JetBrains Mono'],
    ['Manrope', 'Manrope', 'Space Mono'],
  ],
  minimal: [
    ['Manrope', 'Manrope', 'JetBrains Mono'],
    ['Libre Baskerville', 'Libre Franklin', 'Space Mono'],
    ['Fraunces', 'Manrope', 'JetBrains Mono'],
    ['Space Grotesk', 'Libre Franklin', 'Space Mono'],
    ['Cormorant Garamond', 'Manrope', 'JetBrains Mono'],
  ],
  retro: [
    ['Press Start 2P', 'Space Mono', 'Space Mono'],
    ['Bebas Neue', 'Space Grotesk', 'Space Mono'],
    ['Anton', 'DM Sans', 'JetBrains Mono'],
    ['Playfair Display', 'Libre Franklin', 'Space Mono'],
    ['Bricolage Grotesque', 'Space Mono', 'Space Mono'],
  ],
  nature: [
    ['Fraunces', 'Libre Franklin', 'Space Mono'],
    ['Cormorant Garamond', 'Manrope', 'JetBrains Mono'],
    ['Libre Baskerville', 'DM Sans', 'Space Mono'],
    ['Playfair Display', 'Manrope', 'Space Mono'],
    ['Fraunces', 'DM Sans', 'JetBrains Mono'],
  ],
  craft: [
    ['Fraunces', 'Libre Franklin', 'Space Mono'],
    ['DM Serif Display', 'Manrope', 'JetBrains Mono'],
    ['Libre Baskerville', 'Space Grotesk', 'Space Mono'],
    ['Cormorant Garamond', 'Libre Franklin', 'Space Mono'],
    ['Fraunces', 'Libre Franklin', 'JetBrains Mono'],
  ],
  bold: [
    ['Anton', 'Space Grotesk', 'Space Mono'],
    ['Archivo Black', 'Space Grotesk', 'JetBrains Mono'],
    ['Bebas Neue', 'Manrope', 'Space Mono'],
    ['Bricolage Grotesque', 'Space Grotesk', 'Space Mono'],
    ['Anton', 'Manrope', 'JetBrains Mono'],
  ],
  futurist: [
    ['Orbitron', 'Manrope', 'JetBrains Mono'],
    ['Space Grotesk', 'Manrope', 'Space Mono'],
    ['Manrope', 'Manrope', 'JetBrains Mono'],
    ['Archivo Black', 'Manrope', 'Space Mono'],
    ['Orbitron', 'Space Grotesk', 'Space Mono'],
  ],
};

const BTN = {
  'os-device': ['pill', 'glass', 'soft', 'pill', 'soft'],
  saas: ['soft', 'pill', 'solid', 'soft', 'pill'],
  editorial: ['editorial', 'underline', 'brutal', 'editorial', 'lux'],
  luxury: ['lux', 'underline', 'editorial', 'lux', 'lux'],
  playful: ['sticker', 'pill', 'sticker', 'sticker', 'orb'],
  'dark-tech': ['neon', 'bevel', 'brutal', 'neon', 'glitch'],
  minimal: ['underline', 'editorial', 'soft', 'underline', 'hairline'],
  retro: ['bevel', 'brutal', 'pill', 'bevel', 'sticker'],
  nature: ['organic', 'pill', 'soft', 'organic', 'orb'],
  craft: ['stamp', 'brutal', 'organic', 'editorial', 'stamp'],
  bold: ['brutal', 'sticker', 'solid', 'brutal', 'block'],
  futurist: ['glass', 'pill', 'glass', 'neon', 'glass'],
};

const PATTERN = {
  'os-device': ['mesh', 'dots', 'none', 'grid', 'dots'],
  saas: ['grid', 'dots', 'mesh', 'grid', 'none'],
  editorial: ['paper', 'grid', 'none', 'paper', 'rules'],
  luxury: ['none', 'paper', 'grain', 'none', 'grain'],
  playful: ['dots', 'confetti', 'stripes', 'dots', 'confetti'],
  'dark-tech': ['grid', 'mesh', 'scan', 'grid', 'dots'],
  minimal: ['none', 'rules', 'dots', 'none', 'grid'],
  retro: ['scan', 'stripes', 'dots', 'grid', 'scan'],
  nature: ['organic', 'dots', 'mesh', 'none', 'grain'],
  craft: ['paper', 'grid', 'grain', 'dots', 'paper'],
  bold: ['stripes', 'grid', 'dots', 'stripes', 'confetti'],
  futurist: ['aurora', 'mesh', 'grid', 'glow', 'aurora'],
};

// Hand-picked signatures for the flagship styles so their live pages feel intentional.
const OVERRIDES = {
  'ios-glass': { type: ['Manrope', 'Manrope', 'JetBrains Mono'], btn: 'glass', pattern: 'mesh' },
  'macos-finder': { type: ['Manrope', 'Manrope', 'JetBrains Mono'], btn: 'soft', pattern: 'grid' },
  'linear-clean': { type: ['Space Grotesk', 'Manrope', 'JetBrains Mono'], btn: 'soft', pattern: 'grid' },
  'terminal': { type: ['JetBrains Mono', 'JetBrains Mono', 'JetBrains Mono'], btn: 'neon', pattern: 'scan' },
  'obsidian-neon': { type: ['Space Grotesk', 'Manrope', 'Space Mono'], btn: 'neon', pattern: 'grid' },
  'cyberpunk': { type: ['Orbitron', 'Manrope', 'Space Mono'], btn: 'glitch', pattern: 'scan' },
  'broadsheet': { type: ['Playfair Display', 'Libre Franklin', 'Space Mono'], btn: 'editorial', pattern: 'paper' },
  'newspaper': { type: ['Playfair Display', 'Libre Baskerville', 'Space Mono'], btn: 'editorial', pattern: 'rules' },
  'noir-gold': { type: ['Cormorant Garamond', 'Manrope', 'JetBrains Mono'], btn: 'lux', pattern: 'grain' },
  'luxury': { type: ['Cormorant Garamond', 'Manrope', 'Space Mono'], btn: 'lux', pattern: 'none' },
  'gummy-bears': { type: ['Baloo 2', 'Fredoka', 'Space Mono'], btn: 'sticker', pattern: 'confetti' },
  'kawaii': { type: ['Baloo 2', 'Fredoka', 'Space Mono'], btn: 'orb', pattern: 'dots' },
  'quiet-white': { type: ['Manrope', 'Manrope', 'JetBrains Mono'], btn: 'underline', pattern: 'none' },
  'eight-bit': { type: ['Press Start 2P', 'Space Mono', 'Space Mono'], btn: 'bevel', pattern: 'scan' },
  'pixel': { type: ['Press Start 2P', 'Space Mono', 'Space Mono'], btn: 'bevel', pattern: 'scan' },
  'forest-mist': { type: ['Fraunces', 'Libre Franklin', 'Space Mono'], btn: 'organic', pattern: 'organic' },
  'pottery-studio': { type: ['Fraunces', 'Libre Franklin', 'Space Mono'], btn: 'stamp', pattern: 'paper' },
  'color-block': { type: ['Anton', 'Space Grotesk', 'Space Mono'], btn: 'brutal', pattern: 'stripes' },
  'neobrutalist': { type: ['Archivo Black', 'Space Grotesk', 'Space Mono'], btn: 'brutal', pattern: 'grid' },
  'liquid-glass': { type: ['Space Grotesk', 'Manrope', 'Space Mono'], btn: 'glass', pattern: 'aurora' },
  'glass': { type: ['Manrope', 'Manrope', 'JetBrains Mono'], btn: 'glass', pattern: 'mesh' },
  'editorial': { type: ['DM Serif Display', 'Libre Baskerville', 'Space Mono'], btn: 'editorial', pattern: 'paper' },
  'luxury-noir': { type: ['Libre Baskerville', 'Manrope', 'Space Mono'], btn: 'lux', pattern: 'none' },
};

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}

/** Deterministic visual signature for a style (fonts + button treatment + pattern). */
export function signatureFor(style, allStyles) {
  const slug = style.slug;
  const cat = styleCategoryFor(style);
  let rank = hash(slug);
  if (Array.isArray(allStyles)) {
    rank = 0;
    for (const s of allStyles) {
      if (s.slug === slug) break;
      if (styleCategoryFor(s) === cat) rank++;
    }
  }
  const ov = OVERRIDES[slug] || {};
  const typeList = TYPE[cat] || TYPE.saas;
  const btnList = BTN[cat] || BTN.saas;
  const patList = PATTERN[cat] || PATTERN.saas;
  const type = ov.type || typeList[rank % typeList.length];
  const btn = ov.btn || btnList[rank % btnList.length];
  const pattern = ov.pattern || patList[rank % patList.length];
  return {
    fonts: { display: type[0], body: type[1], mono: type[2] },
    btn,
    pattern,
  };
}

/** Slug used for body[data-type="…"] typography rules. */
export const fontSlug = (name) => String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** CSS custom properties for a signature's typography (usable in any --k-* context). */
export function signatureVars(sig) {
  const f = sig.fonts;
  return {
    '--k-display': FONT_STACKS[f.display] || FONT_STACKS['Bricolage Grotesque'],
    '--k-body': FONT_STACKS[f.body] || FONT_STACKS['DM Sans'],
    '--k-mono': FONT_STACKS[f.mono] || FONT_STACKS['JetBrains Mono'],
  };
}
