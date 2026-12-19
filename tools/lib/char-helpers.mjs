// Helpers shared by the character generators.
import { sparkle } from './shapes.mjs';

/** CSS animation rule with --svg-speed aware timing. */
export function anim(K, cls, frames, { dur = 3, ease = 'ease-in-out', delay = 0, iter = 'infinite', dir = '', origin = null, fill = '' } = {}) {
  const o = origin ? `transform-box:view-box;transform-origin:${origin};` : '';
  const d = delay ? `animation-delay:calc(${delay}s * var(--svg-speed, 1));` : '';
  return (
    `.${K.cls(cls)}{${o}animation:${K.kf(cls)} calc(${dur}s * var(--svg-speed, 1)) ${ease} ${iter} ${dir};${fill ? `animation-fill-mode:${fill};` : ''}${d}}` +
    `@keyframes ${K.kf(cls)}{${frames}}`
  );
}

/** Gentle vertical float applied to the whole character. */
export function bob(K, amt = 6, dur = 3.2, cls = 'body') {
  return anim(K, cls, `0%,100%{transform:translateY(0)}50%{transform:translateY(${-amt}px)}`, { dur });
}

/** Blink for a group of eyes centred around y. */
export function blinkAnim(K, y, dur = 4.4, cls = 'eyes', amount = 0.1, delay = 0) {
  return anim(K, cls, `0%,90%,100%{transform:scaleY(1)}93%,96%{transform:scaleY(${amount})}`, {
    dur,
    ease: 'linear',
    origin: `120px ${y}px`,
    delay,
  });
}

/** Twinkle animation for sparkle shapes (uses fill-box origin). */
export function twinkleCss(K, dur = 2.6, cls = 'tw') {
  return (
    `.${K.cls(cls)}{transform-box:fill-box;transform-origin:center;animation:${K.kf(cls)} calc(${dur}s * var(--svg-speed, 1)) ease-in-out infinite}` +
    `@keyframes ${K.kf(cls)}{0%,100%{transform:scale(.45) rotate(0deg);opacity:.35}50%{transform:scale(1) rotate(45deg);opacity:1}}`
  );
}

/** Soft circular backdrop painted behind every character. */
export function backdrop(P, deco = '') {
  return (
    `<circle cx="120" cy="116" r="98" fill="${P.surface}"/>` +
    `<circle cx="120" cy="116" r="88" stroke="${P.secondary}" stroke-width="3.5" stroke-dasharray="1 13" stroke-linecap="round" opacity=".9"/>` +
    deco
  );
}

/** Ground shadow. */
export function ground(P, rx = 60, cy = 214, ry = 8) {
  return `<ellipse cx="120" cy="${cy}" rx="${rx}" ry="${ry}" fill="${P.ink}" opacity=".1"/>`;
}

/** Pair of cute eyes inside a group that can blink. */
export function eyePair(K, x1, x2, y, rx, ry, fill, cls = 'eyes') {
  const one = (x) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>` +
    `<circle cx="${x - rx * 0.32}" cy="${y - ry * 0.36}" r="${Math.min(2.6, rx * 0.36)}" fill="#fff"/>`;
  return `<g class="${K.cls(cls)}">${one(x1)}${one(x2)}</g>`;
}

/** Outlined thick limb (double stroke). */
export function limb(d, color, ink, ow = 24, iw = 14) {
  return (
    `<path d="${d}" stroke="${ink}" stroke-width="${ow}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" stroke="${color}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

/** Collection of twinkling sparkles. */
export function sparkles(P, K, list, { dur = 2.6, fill = 'accent' } = {}) {
  return list
    .map(([x, y, r, delay = 0], i) => {
      const c = fill === 'accent' ? P.accent : fill === 'secondary' ? P.secondary : fill;
      return `<path d="${sparkle(x, y, r)}" fill="${c}" class="${K.cls('tw')}" style="animation-delay:-${delay || (i * 0.4).toFixed(2)}s"/>`;
    })
    .join('');
}

/** A small rising bubble / dot for decorative motion. */
export function bubbles(P, K, list, dur = 3.4) {
  return list
    .map(
      ([x, y, r, delay = 0, fill = 'secondary'], i) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill === 'accent' ? P.accent : fill === 'primary' ? P.primary : P.secondary}" opacity=".55" class="${K.cls('bub')}" style="animation-delay:-${delay || i * 1.1}s"/>`,
    )
    .join('');
}

export function bubbleCss(K, dy = -18, dur = 3.4) {
  return (
    `.${K.cls('bub')}{animation:${K.kf('bub')} calc(${dur}s * var(--svg-speed, 1)) ease-in-out infinite;transform-box:fill-box}` +
    `@keyframes ${K.kf('bub')}{0%,100%{transform:translateY(0);opacity:.25}50%{transform:translateY(${dy}px);opacity:.8}}`
  );
}
