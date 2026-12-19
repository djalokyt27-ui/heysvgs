// Derives the extended component-kit variables (kit.css) from a style record's
// six core tokens, so every style — including the 100+ new pack styles that
// don't have a hard-coded kit.css block — renders cards, inputs, eyebrow pills,
// borders and primary buttons with the right contrast.
function hexToRgb(hex) {
  const h = String(hex || '#000000').replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.padEnd(6, '0').slice(0, 6);
  return [parseInt(v.slice(0, 2), 16) || 0, parseInt(v.slice(2, 4), 16) || 0, parseInt(v.slice(4, 6), 16) || 0];
}
function toHex(rgb) { return '#' + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, w) { const A = hexToRgb(a), B = hexToRgb(b); return toHex([A[0] * (1 - w) + B[0] * w, A[1] * (1 - w) + B[1] * w, A[2] * (1 - w) + B[2] * w]); }
function luminance(hex) { const [r, g, b] = hexToRgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function isHex(v) { return /^#[0-9a-fA-F]{3,8}$/.test(String(v || '')); }

export function extendedStyleVars(style) {
  const t = style.tokens || {};
  const c = style.colors || {};
  const bg = c.bg || t['--k-bg'] || '#F6F2E8';
  const surface = c.surface || t['--k-surface'] || '#FFFDF7';
  const ink = c.ink || t['--k-ink'] || '#17141F';
  const accent = c.accent || t['--k-accent'] || '#6C4DFF';
  const accent2 = c.accent2 || t['--k-accent-2'] || '#FF7A45';
  const accent3 = c.accent3 || accent2;
  const muted = c.muted || mix(ink, bg, 0.36);
  const dark = luminance(bg) < 0.28;
  const r = Math.max(2, parseInt(style.radius || t['--k-radius'] || '14', 10) || 14);
  const line = dark ? 'rgba(255,255,255,0.16)' : mix(bg, ink, 0.16);
  const onAccent = luminance(accent) > 0.5 ? '#0B0B0F' : '#FFFFFF';
  const ring = isHex(accent) ? accent + (accent.length === 4 ? '8' : '59') : 'rgba(108,77,255,0.35)';
  return {
    '--k-muted': muted,
    '--k-accent-3': accent3,
    '--k-on-accent': onAccent,
    '--k-card-bg': surface,
    '--k-card-fg': ink,
    '--k-field-bg': dark ? mix(surface, '#FFFFFF', 0.07) : mix(surface, bg, 0.35),
    '--k-line': line,
    '--k-border-w': '1px',
    '--k-radius-sm': `${Math.max(2, r - 6)}px`,
    '--k-radius-pill': '999px',
    '--k-shadow': style.shadow || (dark ? '0 18px 42px rgba(0,0,0,0.42)' : '0 14px 34px rgba(15,23,42,0.10)'),
    '--k-shadow-sm': dark ? '0 6px 16px rgba(0,0,0,0.34)' : '0 5px 14px rgba(15,23,42,0.08)',
    '--k-ring': ring,
    '--k-bg-image': 'none',
    '--k-demo-bg': dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)',
    '--k-code-bg': dark ? '#060A14' : '#14111C',
    '--k-upper': 'none',
    '--k-track': 'normal',
  };
}
