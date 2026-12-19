// Core helpers shared by every generator in the SVG bundle build.
// No external dependencies.

export const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const MONO = "'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace";

export const TOKEN_KEYS = ['primary', 'secondary', 'accent', 'ink', 'surface'];

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Round to at most 2 decimals and trim trailing zeros. */
export function n(v) {
  return String(Math.round(Number(v) * 100) / 100);
}

/* ------------------------------------------------------------------ */
/*  Palettes                                                           */
/* ------------------------------------------------------------------ */

export const PALETTES = {
  indigo: { primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#FBBF24', surface: '#EEF2FF', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF' },
  coral: { primary: '#FB7185', deep: '#E11D48', secondary: '#FDA4AF', accent: '#FDE047', surface: '#FFF1F2', ink: '#4C0519', blush: '#F472B6', white: '#FFFFFF' },
  mint: { primary: '#2DD4BF', deep: '#0D9488', secondary: '#99F6E4', accent: '#FB7185', surface: '#F0FDFA', ink: '#134E4A', blush: '#FDA4AF', white: '#FFFFFF' },
  sun: { primary: '#F59E0B', deep: '#B45309', secondary: '#FCD34D', accent: '#EF4444', surface: '#FFFBEB', ink: '#451A03', blush: '#FB923C', white: '#FFFFFF' },
  sky: { primary: '#38BDF8', deep: '#0284C7', secondary: '#BAE6FD', accent: '#FB7185', surface: '#F0F9FF', ink: '#0C4A6E', blush: '#FDA4AF', white: '#FFFFFF' },
  grape: { primary: '#A855F7', deep: '#7E22CE', secondary: '#D8B4FE', accent: '#2DD4BF', surface: '#FAF5FF', ink: '#3B0764', blush: '#F0ABFC', white: '#FFFFFF' },
  lime: { primary: '#84CC16', deep: '#4D7C0F', secondary: '#D9F99D', accent: '#F472B6', surface: '#F7FEE7', ink: '#1A2E05', blush: '#F9A8D4', white: '#FFFFFF' },
  slate: { primary: '#64748B', deep: '#334155', secondary: '#CBD5E1', accent: '#38BDF8', surface: '#F8FAFC', ink: '#0F172A', blush: '#FDA4AF', white: '#FFFFFF' },
  rose: { primary: '#EC4899', deep: '#BE185D', secondary: '#F9A8D4', accent: '#FDE047', surface: '#FDF2F8', ink: '#500724', blush: '#F472B6', white: '#FFFFFF' },
  ocean: { primary: '#3B82F6', deep: '#1D4ED8', secondary: '#93C5FD', accent: '#FBBF24', surface: '#EFF6FF', ink: '#172554', blush: '#F9A8D4', white: '#FFFFFF' },
  candy: { primary: '#F472B6', deep: '#DB2777', secondary: '#FBCFE8', accent: '#60A5FA', surface: '#FDF2F8', ink: '#500724', blush: '#FB7185', white: '#FFFFFF' },
  forest: { primary: '#22C55E', deep: '#15803D', secondary: '#86EFAC', accent: '#FBBF24', surface: '#F0FDF4', ink: '#052E16', blush: '#FDBA74', white: '#FFFFFF' },
  midnight: { primary: '#312E81', deep: '#1E1B4B', secondary: '#818CF8', accent: '#22D3EE', surface: '#E0E7FF', ink: '#0B1026', blush: '#F0ABFC', white: '#FFFFFF' },
  fire: { primary: '#F97316', deep: '#C2410C', secondary: '#FDBA74', accent: '#FACC15', surface: '#FFF7ED', ink: '#431407', blush: '#FB7185', white: '#FFFFFF' },
};

/**
 * Build a palette whose token keys are already CSS custom properties with
 * safe fallbacks, so the same markup works standalone and inlined.
 */
export function pal(name, overrides = {}) {
  const base = typeof name === 'string' ? PALETTES[name] : name;
  if (!base) throw new Error(`Unknown palette: ${name}`);
  const raw = { ...base, ...overrides };
  const v = {};
  for (const k of TOKEN_KEYS) v[k] = `var(--svg-${k}, ${raw[k]})`;
  return {
    ...raw,
    raw,
    v,
    primary: v.primary,
    secondary: v.secondary,
    accent: v.accent,
    ink: v.ink,
    surface: v.surface,
    deep: raw.deep,
    blush: raw.blush,
    white: raw.white,
    name: typeof name === 'string' ? name : 'custom',
  };
}

/* ------------------------------------------------------------------ */
/*  Namespacing                                                        */
/* ------------------------------------------------------------------ */

/** Returns helpers that prefix every id / class / keyframe with the item id. */
export function nsk(id) {
  const idOf = (s) => `${id}-${s}`;
  return {
    id: idOf,
    url: (s) => `url(#${idOf(s)})`,
    kf: idOf,
    cls: idOf,
    sel: (s) => `.${idOf(s)}`,
  };
}

/* ------------------------------------------------------------------ */
/*  SVG document assembly                                              */
/* ------------------------------------------------------------------ */

export function makeSvg({ id, category, w, h, title, desc, body, css = '', defs = '', tokens = [], animated = true, extra = '' }) {
  const style = css.trim() ? `<style>${css.trim()}</style>` : '';
  const d = defs.trim() ? `<defs>${defs.trim()}</defs>` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" role="img" ` +
    `aria-labelledby="${id}-title ${id}-desc" data-svg="${id}" data-category="${category}"${extra}>` +
    `<title id="${id}-title">${esc(title)}</title>` +
    `<desc id="${id}-desc">${esc(desc)}</desc>` +
    style +
    d +
    body +
    `</svg>`
  );
}

/** Returns the subset of standard colour tokens referenced in a string. */
export function usedTokens(str) {
  return TOKEN_KEYS.filter((k) => str.includes(`--svg-${k}`));
}

/** Picks a deterministic item from a list by index. */
export function pick(arr, i) {
  return arr[i % arr.length];
}

/** Standard drop shadow filter definition. */
export function shadowFilter(K, key, { dy = 6, blur = 6, color = '#0f172a', opacity = 0.22 } = {}) {
  return (
    `<filter id="${K.id(key)}" x="-30%" y="-30%" width="160%" height="170%">` +
    `<feDropShadow dx="0" dy="${dy}" stdDeviation="${blur}" flood-color="${color}" flood-opacity="${opacity}"/>` +
    `</filter>`
  );
}

/** Standard soft shadow filter (no dy) for glowing elements. */
export function glowFilter(K, key, { blur = 4, color = '#fff', opacity = 0.8 } = {}) {
  return (
    `<filter id="${K.id(key)}" x="-60%" y="-60%" width="220%" height="220%">` +
    `<feGaussianBlur stdDeviation="${blur}" result="b"/>` +
    `<feFlood flood-color="${color}" flood-opacity="${opacity}"/>` +
    `<feComposite in2="b" operator="in" result="g"/>` +
    `<feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>` +
    `</filter>`
  );
}
