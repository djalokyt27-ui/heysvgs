// Helpers shared by UI component generators.
import { FONT, esc } from './core.mjs';

export const PAL = (o) => ({
  primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#FBBF24',
  surface: '#EEF2FF', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF', ...o,
});

export function anim(K, cls, frames, { dur = 1, ease = 'linear', delay = 0, iter = 'infinite', dir = '', origin = null, fill = '' } = {}) {
  const o = origin ? (origin === 'self' ? 'transform-box:fill-box;transform-origin:center;' : `transform-box:view-box;transform-origin:${origin};`) : '';
  const d = delay ? `animation-delay:calc(${delay}s * var(--svg-speed, 1));` : '';
  return (
    `.${K.cls(cls)}{${o}animation:${K.kf(cls)} calc(${dur}s * var(--svg-speed, 1)) ${ease} ${iter} ${dir};${fill ? `animation-fill-mode:${fill};` : ''}${d}}` +
    `@keyframes ${K.kf(cls)}{${frames}}` +
    `@media (prefers-reduced-motion: reduce){.${K.cls(cls)}{animation:none !important;}}`
  );
}

export function twinkleCss(K, dur = 2.6, cls = 'tw') {
  const d = (v) => `calc(${v}s * var(--svg-speed, 1))`;
  return (
    `.${K.cls(cls)}{transform-box:fill-box;transform-origin:center;animation:${K.kf(cls)} ${d(dur)} ease-in-out infinite}` +
    `@keyframes ${K.kf(cls)}{0%,100%{transform:scale(.55);opacity:.4}50%{transform:scale(1.1);opacity:1}}` +
    `@media (prefers-reduced-motion: reduce){.${K.cls(cls)}{animation:none !important;}}`
  );
}

export function T(text, { x = 0, y = 0, size = 14, weight = 500, fill = '#0F172A', anchor = 'start', family = FONT, spacing = 0, opacity = null, extra = '' } = {}) {
  return (
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}"` +
    `${spacing ? ` letter-spacing="${spacing}"` : ''}${opacity !== null ? ` opacity="${opacity}"` : ''}${extra ? ' ' + extra : ''}>${esc(text)}</text>`
  );
}

export function grad(K, key, stops, dir = 'h') {
  const v = { h: [0, 0, 1, 0], v: [0, 0, 0, 1], d: [0, 0, 1, 1], r: [1, 0, 0, 1] }[dir] || dir;
  return (
    `<linearGradient id="${K.id(key)}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}">` +
    stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op !== undefined ? ` stop-opacity="${op}"` : ''}/>`).join('') +
    `</linearGradient>`
  );
}

export function softShadow(K, key, { dy = 8, blur = 10, color = '#0F172A', opacity = 0.14, pad = 30 } = {}) {
  return (
    `<filter id="${K.id(key)}" x="-${pad}%" y="-${pad}%" width="${100 + pad * 2}%" height="${100 + pad * 2}%">` +
    `<feDropShadow dx="0" dy="${dy}" stdDeviation="${blur}" flood-color="${color}" flood-opacity="${opacity}"/></filter>`
  );
}

/** Common keys for small line icons inside UI components (24x24, stroke current). */
export const ICON_PATHS = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  chat: 'M21 12a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 .4-1.6-1L15 4h-6l-.4 2.4-1.6 1L5 7l-2 4 2 1-2 1 2 4 2-.4 1.6 1L9 20h6l.4-2.4 1.6-1 2 .4 2-4z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M14 21a2 2 0 0 1-4 0',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',
  check: 'M20 6 9 17l-5-5',
  x: 'M18 6 6 18M6 6l12 12',
  plus: 'M12 5v14M5 12h14',
  chevronRight: 'M9 18l6-6-6-6',
  chevronDown: 'M6 9l6 6 6-6',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  lock: 'M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4',
  eyeOff: 'M17.9 17.9A10 10 0 0 1 12 20C5 20 1 12 1 12a18 18 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.2 3.2M1 1l22 22M9.9 9.9a3 3 0 0 0 4.2 4.2',
  cloud: 'M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
  play: 'M7 4l13 8-13 8z',
  credit: 'M2 5h20v14H2zM2 10h20',
  sparkle: 'M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z',
  trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  gift: 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
  coffee: 'M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4zM6 1v3M10 1v3M14 1v3',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
  alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
  menu: 'M3 6h18M3 12h18M3 18h18',
  folder: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
  image: 'M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
  mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  external: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
  grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
  truck: 'M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

/** Renders an icon from ICON_PATHS at (x,y) with size s. */
export function icon(name, x, y, s = 20, attrs = '') {
  const paths = ICON_PATHS[name].split('M').filter(Boolean).map((p) => 'M' + p);
  return `<g transform="translate(${x},${y}) scale(${s / 24})" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${paths.map((d) => `<path d="${d}"/>`).join('')}</g>`;
}
