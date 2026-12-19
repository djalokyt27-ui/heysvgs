// Animated line-icon set. Every icon is a 24x24 stroke glyph drawn with
// currentColor (driven by --svg-ink) and carries a subtle looping motion.
import { makeSvg, pal, nsk, usedTokens } from '../lib/core.mjs';
import { anim } from '../lib/ui-helpers.mjs';
import setA from './icons-a.mjs';
import setB from './icons-b.mjs';

const MOTION = {
  nudge: ['0%,100%{transform:translateX(0)}50%{transform:translateX(2.6px)}', 2.2, 'ease-in-out'],
  nudgeL: ['0%,100%{transform:translateX(0)}50%{transform:translateX(-2.6px)}', 2.2, 'ease-in-out'],
  nudgeUp: ['0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4px)}', 2.2, 'ease-in-out'],
  nudgeDown: ['0%,100%{transform:translateY(0)}50%{transform:translateY(2.4px)}', 2.2, 'ease-in-out'],
  bounce: ['0%,100%{transform:translateY(0)}50%{transform:translateY(-2.6px)}', 1.9, 'ease-in-out'],
  bob: ['0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-1.8px) rotate(-3deg)}', 2.6, 'ease-in-out'],
  pulse: ['0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', 2.4, 'ease-in-out'],
  beat: ['0%,100%{transform:scale(1)}22%{transform:scale(1.14)}38%{transform:scale(1)}58%{transform:scale(1.1)}74%{transform:scale(1)}', 2.2, 'ease-in-out'],
  twinkle: ['0%,100%{transform:scale(.88) rotate(0deg);opacity:.8}50%{transform:scale(1.1) rotate(8deg);opacity:1}', 2.4, 'ease-in-out'],
  spin: ['to{transform:rotate(360deg)}', 4.5, 'linear'],
  spinR: ['to{transform:rotate(-360deg)}', 4.5, 'linear'],
  spinSlow: ['to{transform:rotate(360deg)}', 9, 'linear'],
  spinQ: ['0%,100%{transform:rotate(0deg)}50%{transform:rotate(90deg)}', 2.6, 'ease-in-out'],
  wobble: ['0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}', 2.4, 'ease-in-out'],
  sway: ['0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}', 2.8, 'ease-in-out'],
  ring: ['0%,100%{transform:rotate(-11deg)}30%{transform:rotate(9deg)}55%{transform:rotate(-5deg)}80%{transform:rotate(4deg)}', 1.8, 'ease-in-out'],
  drip: ['0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(2.4px);opacity:.6}', 1.9, 'ease-in-out'],
  flash: ['0%,100%{opacity:1;transform:scale(1)}45%{opacity:.55;transform:scale(.96)}55%{opacity:1;transform:scale(1.06)}', 2.2, 'ease-in-out'],
  steam: ['0%,100%{transform:translateY(1.2px);opacity:.7}50%{transform:translateY(-1.6px);opacity:1}', 2.4, 'ease-in-out'],
  glow: ['0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.09);opacity:1}', 2.6, 'ease-in-out'],
  flicker: ['0%,100%{transform:scale(1) rotate(0deg)}25%{transform:scale(1.05,.97) rotate(-2deg)}55%{transform:scale(.97,1.06) rotate(2deg)}', 1.6, 'ease-in-out'],
  eq: ['0%,100%{transform:scaleY(.6)}50%{transform:scaleY(1.1)}', 1.3, 'ease-in-out'],
};

export function buildIcons() {
  const out = [];
  const all = [...setA, ...setB];
  const P = pal('indigo');
  all.forEach(([slug, label, tags, markup, motion], i) => {
    const id = `icon-${slug}`;
    const K = nsk(id);
    const [frames, dur, ease] = MOTION[motion] || MOTION.pulse;
    const isEq = motion === 'eq';
    const inner = markup.replaceAll('{A}', P.primary);
    // Some glyphs need stroke-only rendering; keep fill="none" on the group.
    const body =
      `<g class="${K.cls('m')}" color="${P.ink}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:calc(-${((i % 9) * 0.23).toFixed(2)}s * var(--svg-speed, 1))">${inner}</g>`;
    const css = anim(K, 'm', frames, { dur, ease, origin: isEq ? '50% 100%' : 'self' });
    const tokens = usedTokens(body + css);
    const svg = makeSvg({
      id, category: 'icons', w: 24, h: 24,
      title: `${label} Icon`,
      desc: `Animated line icon: ${label.toLowerCase()}. Tags: ${tags}.`,
      body, css, defs: '', tokens,
    });
    out.push({
      id, category: 'icons', file: `icons/${id}.svg`, name: `${label} Icon`, title: `${label} Icon`,
      desc: `Animated ${label.toLowerCase()} line icon with a looping ${motion === 'pulse' ? 'pulse' : motion} motion.`,
      tags: [...tags.split(','), 'icon', 'line', 'stroke', motion],
      tokens, animated: true, w: 24, h: 24, svg,
    });
  });
  return out;
}
