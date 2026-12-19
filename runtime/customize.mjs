// HeySVGs runtime helper — inject design tokens into any SVG string.
// Works in Node 18+ and modern browsers (no dependencies).
//
// Two token systems are supported and auto-detected from the SVG source:
//   • HeySVGs CSS-animated assets:  --svg-primary/secondary/accent/ink/surface/speed
//   • Hackpack editable assets:     --hp-accent/accent-2/accent-3/ink/surface/sky/pink/yellow/mint/lilac
//   • currentColor line icons:      `color` (sets CSS color on the root <svg>)
//
//   import { customizeSvg } from './runtime/customize.mjs';
//   customizeSvg(svg, { primary: '#10B981', accent: '#FDE047', speed: 0.8 });        // --svg-* asset
//   customizeSvg(hpSvg, { accent: '#6C4DFF', 'accent-2': '#FF7A45', ink: '#1A1724' }); // --hp-* asset
//   customizeSvg(iconSvg, { color: '#E11D48' });                                      // currentColor icon

export const SVG_TOKEN_NAMES = ['primary', 'secondary', 'accent', 'ink', 'surface', 'speed'];
export const HP_TOKEN_NAMES = ['accent', 'accent-2', 'accent-3', 'ink', 'surface', 'sky', 'pink', 'yellow', 'mint', 'lilac', 'color'];
/** @deprecated use SVG_TOKEN_NAMES */
export const TOKEN_NAMES = SVG_TOKEN_NAMES;

const ALIASES = {
  // HeySVGs
  '--svg-primary': 'primary', brand: 'primary', main: 'primary',
  '--svg-secondary': 'secondary', tint: 'secondary',
  '--svg-accent': 'accent', highlight: 'accent',
  '--svg-ink': 'ink', outline: 'ink', text: 'ink',
  '--svg-surface': 'surface', background: 'surface', bg: 'surface',
  '--svg-speed': 'speed', duration: 'speed',
  // Hackpack (--hp-* mapped onto canonical keys)
  '--hp-accent': 'accent', '--hp-accent-2': 'accent-2', 'accent2': 'accent-2', 'accent-2': 'accent-2',
  '--hp-accent-3': 'accent-3', 'accent3': 'accent-3', 'accent-3': 'accent-3', tertiary: 'tertiary',
  '--hp-ink': 'ink', '--hp-surface': 'surface',
  '--hp-sky': 'sky', '--hp-pink': 'pink', '--hp-yellow': 'yellow', '--hp-mint': 'mint', '--hp-lilac': 'lilac',
  // currentColor
  color: 'color', stroke: 'color', currentcolor: 'color', 'current-color': 'color',
};

const KNOWN = new Set([
  'primary', 'secondary', 'accent', 'accent-2', 'accent-3', 'tertiary', 'ink', 'surface', 'speed', 'color',
  'sky', 'pink', 'yellow', 'mint', 'lilac',
]);

function cleanValue(value) {
  return String(value).trim().replace(/^--[a-z0-9-]+:\s*/i, '').replace(/["'<>;{}]/g, '').trim();
}

/** Normalises token keys ("primary", "--svg-primary", "--hp-accent-2" → canonical keys) and drops unknown/empty entries. */
export function normalizeTokens(tokens = {}) {
  const out = {};
  for (const [rawKey, rawVal] of Object.entries(tokens || {})) {
    if (rawVal === undefined || rawVal === null || rawVal === '') continue;
    const k = String(rawKey).trim().toLowerCase();
    const key = ALIASES[k] || (KNOWN.has(k) ? k : null);
    if (!key) continue;
    const val = cleanValue(rawVal);
    if (val) out[key] = val;
  }
  return out;
}

/** Detects which token system an SVG uses. */
export function detectSystem(svg) {
  const s = String(svg);
  if (/var\(--hp-[a-z0-9-]+/i.test(s)) return 'hp';
  if (/var\(--svg-[a-z0-9-]+/i.test(s)) return 'svg';
  if (/currentColor/.test(s)) return 'color';
  return 'plain';
}

/**
 * Serialises tokens to an inline style attribute value for the given system.
 * @param {object} tokens
 * @param {'svg'|'hp'|'color'} [system]
 */
export function tokensToStyle(tokens = {}, system = 'svg') {
  const t = normalizeTokens(tokens);
  const parts = [];
  const push = (prop, val) => { if (val !== undefined) parts.push(`${prop}:${val}`); };
  if (system === 'hp') {
    push('--hp-accent', t.accent ?? t.primary);
    push('--hp-accent-2', t['accent-2'] ?? t.secondary);
    push('--hp-accent-3', t['accent-3'] ?? t.tertiary);
    push('--hp-ink', t.ink);
    push('--hp-surface', t.surface);
    push('--hp-sky', t.sky);
    push('--hp-pink', t.pink);
    push('--hp-yellow', t.yellow);
    push('--hp-mint', t.mint);
    push('--hp-lilac', t.lilac);
    push('color', t.color);
  } else if (system === 'color') {
    push('color', t.color ?? t.accent ?? t.primary);
  } else if (system === 'svg') {
    push('--svg-primary', t.primary);
    push('--svg-secondary', t.secondary);
    push('--svg-accent', t.accent);
    push('--svg-ink', t.ink);
    push('--svg-surface', t.surface);
    push('--svg-speed', t.speed);
  }
  return parts.join(';');
}

/**
 * Returns a copy of the SVG with the given tokens applied as CSS custom properties
 * on the root <svg> element. Unknown tokens and unsafe values are ignored.
 */
export function customizeSvg(svg, tokens = {}, { system } = {}) {
  const src = String(svg);
  if (!/^\s*<svg[\s>]/.test(src)) throw new Error('customizeSvg expects an SVG string');
  const sys = system || detectSystem(src);
  const style = tokensToStyle(tokens, sys);
  if (!style || sys === 'plain') return src;
  return src.replace(/^(\s*<svg\b[^>]*?)(\s*>)/, (m, open, close) => {
    if (/\sstyle="/.test(open)) {
      return open.replace(/\sstyle="([^"]*)"/, (mm, existing) => ` style="${existing.replace(/;?\s*$/, ';')}${style}"`) + close;
    }
    return `${open} style="${style}" data-heysvgs-custom="true"${close}`;
  });
}

/** Encodes an SVG string as a data URI usable in <img src> or CSS url(). */
export function svgToDataUri(svg) {
  const compact = String(svg).replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim();
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(compact);
}

export default customizeSvg;
