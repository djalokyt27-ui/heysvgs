// Shared palette for Hackpack artwork.
// Every colour is a CSS custom property with a safe fallback, so the raw
// SVG files look right on their own and can be rethemed without editing paths.

export const P = {
  ink: 'var(--hp-ink, #1A1724)',
  accent: 'var(--hp-accent, #6C4DFF)',
  accent2: 'var(--hp-accent-2, #FF7A45)',
  accent3: 'var(--hp-accent-3, #D7FF3F)',
  surface: 'var(--hp-surface, #FFFDF7)',
  sky: 'var(--hp-sky, #8FD3FF)',
  pink: 'var(--hp-pink, #FF9ECF)',
  yellow: 'var(--hp-yellow, #FFD84D)',
  mint: 'var(--hp-mint, #9AF0C3)',
  lilac: 'var(--hp-lilac, #CFC5FF)',
};

export const DISPLAY = "var(--hp-font-display, 'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif)";
export const MONO = "var(--hp-font-mono, 'JetBrains Mono', ui-monospace, monospace)";
export const FONT_IMPORT = "@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&amp;family=JetBrains+Mono:wght@500;600&amp;display=swap');";
