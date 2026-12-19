// Decorative elements, part 2: dividers, frames, sparkles/confetti,
// hand-drawn doodles, hero backgrounds and animated cursors.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildDecor2() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('decor-') ? id : `decor-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'decor', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'decor', file: `decor/${full}.svg`, name, title: name, desc, tags: [...tags, 'decor'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* -------------------------------- DIVIDERS -------------------------------- */
  {
    const id = 'decor-divider-diamond', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'left', [[0, P.primary, 0], [1, P.primary, 1]], [0, 0, 1, 0]) + grad(K, 'right', [[0, P.primary, 1], [1, P.primary, 0]], [0, 0, 1, 0]) + grad(K, 'dia', [[0, P.primary], [1, '#8B5CF6']], 'd');
    const body =
      `<rect class="${K.cls('gl')}" x="16" y="22" width="196" height="4" rx="2" fill="${K.url('left')}" style="transform-origin:212px 24px"/>` +
      `<rect class="${K.cls('gr')}" x="268" y="22" width="196" height="4" rx="2" fill="${K.url('right')}" style="transform-origin:268px 24px"/>` +
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:240px 24px"><rect x="228" y="12" width="24" height="24" rx="5" fill="${K.url('dia')}" transform="rotate(45 240 24)"/></g>` +
      `<circle class="${K.cls('dot')}" cx="240" cy="24" r="4" fill="#fff"/>` +
      `<circle cx="212" cy="24" r="3" fill="${P.accent}"/><circle cx="268" cy="24" r="3" fill="${P.accent}"/>`;
    const css =
      anim(K, 'gl', '0%,100%{transform:scaleX(.55);opacity:.7}50%{transform:scaleX(1);opacity:1}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'gr', '0%,100%{transform:scaleX(.55);opacity:.7}50%{transform:scaleX(1);opacity:1}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'spin', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(180deg)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(.6)}', { dur: 2, ease: 'ease-in-out', origin: '240px 24px' });
    add({ id, name: 'Divider — Diamond', desc: 'Gradient lines grow out from a rotating diamond ornament with a pulsing center dot.', tags: ['divider', 'diamond', 'separator', 'ornament', 'line'], body, css, defs, w: 480, h: 48 });
  }
  {
    const id = 'decor-divider-dots', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'll', [[0, P.primary, 0], [1, P.primary, 1]], [0, 0, 1, 0]) + grad(K, 'rr', [[0, P.primary, 1], [1, P.primary, 0]], [0, 0, 1, 0]);
    const xs = [204, 222, 240, 258, 276];
    const body =
      `<rect x="20" y="22.5" width="164" height="3" rx="1.5" fill="${K.url('ll')}"/>` +
      `<rect x="296" y="22.5" width="164" height="3" rx="1.5" fill="${K.url('rr')}"/>` +
      xs.map((x, i) => `<circle class="${K.cls('jump')}" cx="${x}" cy="24" r="${i === 2 ? 6 : 4.5}" fill="${i === 2 ? P.accent : P.primary}" style="transform-origin:${x}px 24px;animation-delay:calc(-${(i * 0.16).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('');
    const css = anim(K, 'jump', '0%,100%{transform:translateY(0);opacity:.65}40%{transform:translateY(-8px);opacity:1}', { dur: 2.2, ease: 'ease-in-out' });
    add({ id, name: 'Divider — Bouncing Dots', desc: 'Fading coral lines flank five dots that ripple up and down in a wave.', tags: ['divider', 'dots', 'wave', 'separator', 'coral'], body, css, defs, w: 480, h: 48 });
  }
  {
    const id = 'decor-divider-arrow', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'line', [[0, P.primary, 0], [0.3, P.primary, 1], [1, P.deep, 1]], 'h');
    const chev = (x, c) => `<path class="${K.cls(c)}" d="M${x} 16 l8 8 l-8 8" fill="none" stroke="${P.primary}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const body =
      `<rect x="24" y="22" width="392" height="4" rx="2" fill="${K.url('line')}"/>` +
      chev(420, 'c1') + chev(434, 'c2') + chev(448, 'c3') +
      `<circle cx="24" cy="24" r="5" fill="${P.deep}"/>`;
    const css = [['c1', 0], ['c2', 0.18], ['c3', 0.36]].map(([c, d]) => anim(K, c, '0%,100%{opacity:.2;transform:translateX(0)}50%{opacity:1;transform:translateX(3px)}', { dur: 1.8, ease: 'ease-in-out', delay: d })).join('');
    add({ id, name: 'Divider — Arrow Flow', desc: 'Teal gradient rule ending in three chevrons that light up in sequence like a flow indicator.', tags: ['divider', 'arrow', 'flow', 'chevron', 'separator', 'teal'], body, css, defs, w: 480, h: 48 });
  }
  {
    const id = 'decor-divider-flourish', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'f', [[0, P.primary], [1, '#F97316']], 'h');
    const body =
      `<g transform="translate(240,24)">` +
      `<g transform="scale(-1,1)"><path class="${K.cls('draw')}" d="M-14 2 C-44 2 -62 -10 -90 -4 C-106 -1 -112 10 -100 10 C-92 10 -92 0 -102 -4" fill="none" stroke="${K.url('f')}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="170"/></g>` +
      `<path class="${K.cls('draw')}" d="M-14 2 C-44 2 -62 -10 -90 -4 C-106 -1 -112 10 -100 10 C-92 10 -92 0 -102 -4" fill="none" stroke="${K.url('f')}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="170"/>` +
      `<g class="${K.cls('dia')}"><rect x="-8" y="-8" width="16" height="16" rx="4" fill="${P.accent}" transform="rotate(45)"/></g>` +
      `<circle cx="-118" cy="4" r="3.5" fill="${P.primary}"/><circle cx="118" cy="4" r="3.5" fill="${P.primary}"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(240, 10, 4.5, 1.4)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'draw', '0%{stroke-dashoffset:170;opacity:0}12%{opacity:1}55%,82%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'dia', '0%,100%{transform:rotate(0deg) scale(1)}50%{transform:rotate(90deg) scale(1.18)}', { dur: 3, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Divider — Hand-drawn Flourish', desc: 'Warm golden calligraphic swirls that draw themselves around a rotating diamond ornament.', tags: ['divider', 'flourish', 'ornament', 'vintage', 'gold', 'separator'], body, css, defs, w: 480, h: 48 });
  }

  /* ---------------------------------- FRAMES --------------------------------- */
  {
    const id = 'decor-frame-corners', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'g', [[0, P.primary], [1, '#8B5CF6']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 6, color: '#312E81', opacity: 0.18 });
    const corner = (cls, d, tx, ty) => `<g class="${K.cls(cls)}"><path d="${d}" fill="none" stroke="${K.url('g')}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const body =
      `<rect x="42" y="42" width="236" height="136" rx="14" fill="#fff" fill-opacity=".7" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="3 8" class="${K.cls('dash')}"/>` +
      `<g filter="${K.url('sh')}">` +
      corner('c1', 'M30 66 V44 a14 14 0 0 1 14 -14 H66', -3, -3) +
      corner('c2', 'M254 30 h22 a14 14 0 0 1 14 14 V66') +
      corner('c3', 'M290 154 v22 a14 14 0 0 1 -14 14 H254') +
      corner('c4', 'M66 190 H44 a14 14 0 0 1 -14 -14 V154') +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(160, 110, 20, 5)}" fill="${P.primary}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(190, 96, 8, 2.2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))" d="${sparkle(138, 128, 7, 2)}" fill="#8B5CF6"/>`;
    const css =
      anim(K, 'dash', 'to{stroke-dashoffset:-44}', { dur: 5, ease: 'linear' }) +
      anim(K, 'c1', '0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,-3px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'c2', '0%,100%{transform:translate(0,0)}50%{transform:translate(3px,-3px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'c3', '0%,100%{transform:translate(0,0)}50%{transform:translate(3px,3px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'c4', '0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,3px)}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Frame — Bracket Corners', desc: 'Rounded corner brackets that breathe outward around a marching dashed border and twinkling sparkles.', tags: ['frame', 'border', 'corners', 'bracket', 'photo', 'card'], body, css, defs, w: 320, h: 220 });
  }
  {
    const id = 'decor-frame-neon', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'bg', [[0, '#0F172A'], [1, '#1E1B4B']], 'd') + grad(K, 'stroke', [[0, '#22D3EE'], [0.5, '#818CF8'], [1, '#F472B6']], 'h');
    const body =
      `<rect x="24" y="20" width="272" height="160" rx="24" fill="${K.url('bg')}"/>` +
      `<rect class="${K.cls('glow')}" x="34" y="30" width="252" height="140" rx="20" fill="none" stroke="${K.url('stroke')}" stroke-width="8" filter="${K.url('blur')}"/>` +
      `<rect x="34" y="30" width="252" height="140" rx="20" fill="none" stroke="${K.url('stroke')}" stroke-width="3.2"/>` +
      `<rect x="42" y="38" width="236" height="124" rx="14" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.2"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(58, 52, 9, 2.4)}" fill="#22D3EE"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(262, 148, 9, 2.4)}" fill="#F472B6"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))" cx="262" cy="52" r="3" fill="#fff"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.6s * var(--svg-speed, 1))" cx="58" cy="148" r="2.6" fill="#fff"/>`;
    const defs2 = defs + `<filter id="${K.id('blur')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`;
    const css =
      anim(K, 'glow', '0%,100%{opacity:.35}50%{opacity:.95}', { dur: 2.8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Frame — Neon Glow', desc: 'Dark glass panel with a cyan-to-pink gradient border whose blurred neon glow pulses softly.', tags: ['frame', 'neon', 'glow', 'dark', 'glass', 'gradient'], body, css, defs: defs2, w: 320, h: 200 });
  }
  {
    const id = 'decor-frame-stamp', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'g', [[0, '#A855F7'], [1, '#6366F1']], 'd') + grad(K, 's', [[0, '#F0ABFC'], [1, '#A855F7']], 'd');
    const body =
      `<rect x="14" y="14" width="272" height="182" rx="20" fill="${P.surface}" stroke="${K.url('g')}" stroke-width="3.5"/>` +
      `<rect class="${K.cls('dash')}" x="28" y="28" width="244" height="154" rx="13" fill="none" stroke="${P.primary}" stroke-width="2.2" stroke-dasharray="10 8" opacity=".75"/>` +
      `<rect x="42" y="42" width="216" height="126" rx="9" fill="#fff" opacity=".75"/>` +
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:150px 105px"><path d="${star5(150, 105, 26, 11)}" fill="${K.url('s')}"/></g>` +
      `<circle cx="150" cy="105" r="4.5" fill="#fff"/>` +
      `<circle class="${K.cls('p')}" cx="56" cy="56" r="4" fill="${P.accent}"/><circle class="${K.cls('p')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))" cx="244" cy="56" r="4" fill="${P.accent}"/>` +
      `<circle class="${K.cls('p')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="244" cy="154" r="4" fill="${P.accent}"/><circle class="${K.cls('p')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" cx="56" cy="154" r="4" fill="${P.accent}"/>`;
    const css =
      anim(K, 'dash', 'to{stroke-dashoffset:-36}', { dur: 4, ease: 'linear' }) +
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 12, ease: 'linear' }) +
      anim(K, 'p', '0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.5);opacity:1}', { dur: 2, ease: 'ease-in-out', origin: 'self' });
    add({ id, name: 'Frame — Stamp', desc: 'Violet stamp-style double frame with marching dashes, a slowly spinning star emblem and corner rivets.', tags: ['frame', 'stamp', 'badge', 'violet', 'border', 'certificate'], body, css, defs, w: 300, h: 210 });
  }

  /* --------------------------------- SPARKLES -------------------------------- */
  {
    const id = 'decor-sparkles-cluster', K = nsk(id), P = pal('sun');
    const items = [
      [140, 96, 30, '#F59E0B', 0], [64, 54, 18, '#FB7185', 0.4], [220, 58, 20, '#6366F1', 0.8], [232, 138, 14, '#F59E0B', 1.2],
      [78, 142, 13, '#22D3EE', 0.6], [168, 44, 10, '#F59E0B', 1.5], [186, 152, 10, '#F472B6', 0.2], [44, 104, 7, '#FBBF24', 1.0], [252, 98, 7, '#FBBF24', 0.9],
    ];
    const body = items.map(([x, y, r, c, d]) => `<path class="${K.cls('tw')}" style="${d ? `animation-delay:calc(-${d}s * var(--svg-speed, 1));` : ''}transform-box:fill-box;transform-origin:center" d="${sparkle(x, y, r, r * 0.26)}" fill="${c}"/>`).join('') +
      `<circle class="${K.cls('tw')}" cx="108" cy="72" r="3" fill="#F59E0B"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-.7s * var(--svg-speed, 1))" cx="204" cy="108" r="3" fill="#F472B6"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.3s * var(--svg-speed, 1))" cx="120" cy="152" r="2.5" fill="#6366F1"/>`;
    const css = twinkleCss(K, 2.6);
    add({ id, name: 'Sparkles — Cluster', desc: 'Loose cluster of amber, pink, indigo and cyan four-point sparkles twinkling out of phase.', tags: ['sparkles', 'stars', 'magic', 'shine', 'twinkle', 'decoration'], body, css, defs: '', w: 280, h: 190 });
  }
  {
    const id = 'decor-confetti-burst', K = nsk(id), P = pal('grape');
    const cols = ['#A855F7', '#F472B6', '#FBBF24', '#22D3EE', '#34D399', '#FB7185'];
    let pieces = '';
    for (let i = 0; i < 18; i++) {
      const a = i * 20 + (i % 3) * 6, r = 62 + (i % 4) * 10, c = cols[i % cols.length], rot = (i * 37) % 90 - 45;
      const kind = i % 4;
      const shape = kind === 0 ? `<rect x="-4.5" y="-7" width="9" height="14" rx="2" fill="${c}"/>`
        : kind === 1 ? `<circle cx="0" cy="0" r="5" fill="${c}"/>`
        : kind === 2 ? `<path d="M0 -8 L4 0 L0 8 L-4 0 Z" fill="${c}"/>`
        : `<path d="M-8 0 Q-4 -7 0 0 T8 0" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
      pieces += `<g class="${K.cls('b')}" style="animation-delay:calc(-${(i * 0.17).toFixed(2)}s * var(--svg-speed, 1))"><g transform="translate(140,110) rotate(${a}) translate(0,${-r})"><g transform="rotate(${rot})">${shape}</g></g></g>`;
    }
    const body = `<circle cx="140" cy="110" r="30" fill="${P.accent}" opacity=".14" class="${K.cls('core')}"/>${pieces}`;
    const css =
      anim(K, 'b', '0%{transform:scale(0) rotate(0deg);opacity:0}14%{opacity:1}62%{transform:scale(1.06) rotate(70deg);opacity:1}100%{transform:scale(1.45) rotate(140deg);opacity:0}', { dur: 3.4, ease: 'ease-out', origin: '140px 110px' }) +
      anim(K, 'core', '0%,100%{transform:scale(.8);opacity:.08}50%{transform:scale(1.3);opacity:.2}', { dur: 3.4, ease: 'ease-in-out', origin: '140px 110px' });
    add({ id, name: 'Confetti — Burst', desc: 'Continuous radial burst of colorful confetti pieces expanding from the center with staggered timing.', tags: ['confetti', 'burst', 'celebration', 'party', 'reward', 'success'], body, css, defs: '', w: 280, h: 220 });
  }
  {
    const id = 'decor-stars-field', K = nsk(id), P = pal('indigo');
    const defs = `<clipPath id="${K.id('clip')}"><rect width="300" height="200" rx="22"/></clipPath>` +
      `<filter id="${K.id('blur')}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>` +
      grad(K, 'sky', [[0, '#0B1026'], [0.6, '#1E1B4B'], [1, '#312E81']], 'd') + grad(K, 'tail', [[0, '#fff', 1], [1, '#fff', 0]], [1, 0, 0, 0]);
    let stars = '';
    for (let i = 0; i < 34; i++) {
      const x = 12 + ((i * 73) % 276), y = 12 + ((i * 47 + 11) % 176), r = 1 + ((i * 13) % 3) * 0.55;
      stars += `<circle class="${K.cls('tw')}" cx="${x}" cy="${y}" r="${r}" fill="#fff" style="${i ? `animation-delay:calc(-${((i % 7) * 0.31).toFixed(2)}s * var(--svg-speed, 1));` : ''}transform-box:fill-box;transform-origin:center"/>`;
    }
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="300" height="200" fill="${K.url('sky')}"/>` +
      `<g filter="${K.url('blur')}"><circle cx="70" cy="160" r="60" fill="#6366F1" opacity=".55"/><circle cx="240" cy="60" r="52" fill="#7C3AED" opacity=".5"/><circle cx="190" cy="190" r="42" fill="#EC4899" opacity=".3"/></g>` +
      stars +
      `<g class="${K.cls('tw')}" transform="translate(232,44)"><path d="${sparkle(0, 0, 7, 2)}" fill="#FDE68A"/></g>` +
      `<g class="${K.cls('shoot')}"><path d="M0 0 L-46 -21" stroke="${K.url('tail')}" stroke-width="3.2" stroke-linecap="round"/><circle cx="0" cy="0" r="3.4" fill="#fff"/></g>` +
      `<path d="M232 44 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0" fill="none" stroke="#C7D2FE" stroke-opacity=".3" stroke-width="1.2"/>` +
      `</g>`;
    const css =
      twinkleCss(K, 2.8) +
      anim(K, 'shoot', '0%{transform:translate(70px,40px);opacity:0}8%{opacity:1}32%{transform:translate(230px,116px);opacity:0}100%{transform:translate(230px,116px);opacity:0}', { dur: 5, ease: 'ease-out' });
    add({ id, name: 'Night Sky — Shooting Star', desc: 'Deep indigo night sky with twinkling stars, a glowing crescent moon and a shooting star crossing every few seconds.', tags: ['night', 'stars', 'sky', 'shooting-star', 'moon', 'background'], body, css, defs, w: 300, h: 200 });
  }
  {
    const id = 'decor-bubbles', K = nsk(id), P = pal('sky');
    const defs = grad(K, 'bub', [[0, '#FFFFFF', 0.85], [1, '#BAE6FD', 0.25]], 'd') + grad(K, 'bg', [[0, '#F0F9FF'], [1, '#E0F2FE']], 'd');
    const bubs = [[52, 156, 24, 0], [128, 176, 14, 0.7], [196, 164, 30, 0.3], [232, 76, 16, 1.1], [154, 62, 20, 0.5], [84, 72, 11, 1.5], [104, 110, 7, 0.9]];
    const one = ([x, y, r, d], i) =>
      `<g class="${K.cls('fl')}" style="animation-delay:calc(-${d}s * var(--svg-speed, 1))">` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.url('bub')}" stroke="#fff" stroke-width="${r > 18 ? 2.2 : 1.6}"/>` +
      `<path d="M${n(x - r * 0.55)} ${n(y - r * 0.3)} A${n(r * 0.68)} ${n(r * 0.68)} 0 0 1 ${n(x - r * 0.15)} ${n(y - r * 0.62)}" fill="none" stroke="#fff" stroke-width="${r > 18 ? 3.2 : 2.2}" stroke-linecap="round" opacity=".9"/>` +
      (r > 15 ? `<circle cx="${n(x + r * 0.38)}" cy="${n(y + r * 0.42)}" r="${n(r * 0.13)}" fill="#38BDF8" opacity=".4"/>` : '') +
      `</g>`;
    const body =
      `<rect width="260" height="220" rx="26" fill="${K.url('bg')}"/>` +
      `<circle class="${K.cls('blob')}" cx="130" cy="150" r="86" fill="#7DD3FC" opacity=".28"/>` +
      bubs.map(one).join('');
    const css =
      anim(K, 'fl', '0%,100%{transform:translate(0px,6px) scale(.96)}50%{transform:translate(5px,-10px) scale(1.04)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'blob', '0%,100%{transform:scale(1);opacity:.2}50%{transform:scale(1.15);opacity:.36}', { dur: 6, ease: 'ease-in-out', origin: '130px 150px' });
    add({ id, name: 'Floating Bubbles', desc: 'Translucent soap bubbles bobbing gently over a soft sky-blue rounded card.', tags: ['bubbles', 'float', 'sky', 'calm', 'background', 'card'], body, css, defs, w: 260, h: 220 });
  }

  /* ---------------------------------- DOODLES -------------------------------- */
  {
    const id = 'decor-doodle-arrow', K = nsk(id), P = pal('coral');
    const body =
      `<path class="${K.cls('d1')}" d="M34 48 C 92 14, 206 22, 248 104" fill="none" stroke="${P.primary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="340"/>` +
      `<path class="${K.cls('d2')}" d="M248 104 L214 94 M248 104 L252 68" fill="none" stroke="${P.primary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="80"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(62, 100, 10, 2.6)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(266, 46, 7, 2)}" fill="${P.secondary}"/>`;
    const css =
      anim(K, 'd1', '0%{stroke-dashoffset:340}45%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'd2', '0%,36%{stroke-dashoffset:80}55%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Doodle — Curved Arrow', desc: 'Hand-drawn coral arrow swooping down to the right, animated with a smooth self-drawing stroke.', tags: ['doodle', 'arrow', 'hand-drawn', 'sketch', 'pointer', 'annotation'], body, css, defs: '', w: 300, h: 160 });
  }
  {
    const id = 'decor-doodle-circle', K = nsk(id), P = pal('sun');
    const body =
      `<path class="${K.cls('d')}" d="M58 74 C 64 34 148 16 216 24 C 268 30 284 62 252 88 C 216 116 118 124 66 100 C 42 88 48 58 82 42 C 112 28 160 24 196 32" fill="none" stroke="${P.primary}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="560"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(268, 46, 11, 2.8)}" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="34" cy="96" r="5" fill="${P.secondary}"/>`;
    const css =
      anim(K, 'd', '0%{stroke-dashoffset:560}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Doodle — Circle Scribble', desc: 'Sketchy hand-drawn double-loop circle that scribbles itself around an empty highlight area.', tags: ['doodle', 'circle', 'scribble', 'highlight', 'hand-drawn', 'sketch'], body, css, defs: '', w: 300, h: 140 });
  }
  {
    const id = 'decor-doodle-underline', K = nsk(id), P = pal('mint');
    const body =
      `<path class="${K.cls('d1')}" d="M40 58 C 80 46 110 68 150 56 C 190 44 220 66 260 52" fill="none" stroke="${P.primary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="240"/>` +
      `<path class="${K.cls('d2')}" d="M78 86 C 118 76 162 92 216 78" fill="none" stroke="${P.accent}" stroke-width="5" stroke-linecap="round" stroke-dasharray="150"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(272, 44, 9, 2.4)}" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" cx="40" cy="86" r="4" fill="${P.primary}"/>`;
    const css =
      anim(K, 'd1', '0%{stroke-dashoffset:240}40%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'd2', '0%,30%{stroke-dashoffset:150}60%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Doodle — Marker Underline', desc: 'Two hand-drawn marker strokes (teal and coral) that sweep in beneath a headline.', tags: ['doodle', 'underline', 'marker', 'highlight', 'hand-drawn', 'sketch'], body, css, defs: '', w: 300, h: 120 });
  }
  {
    const id = 'decor-doodle-spiral', K = nsk(id), P = pal('indigo');
    const pts = [];
    for (let i = 0; i <= 26; i++) {
      const a = i * 0.56, r = 6 + i * 4.1;
      pts.push(`${n(130 + Math.cos(a) * r)} ${n(110 + Math.sin(a) * r)}`);
    }
    const d = 'M' + pts.join(' L');
    const body =
      `<path class="${K.cls('d')}" d="${d}" fill="none" stroke="${P.primary}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="760"/>` +
      `<circle class="${K.cls('dot')}" cx="130" cy="110" r="6" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(224, 44, 9, 2.4)}" fill="#8B5CF6"/>`;
    const css =
      anim(K, 'd', '0%{stroke-dashoffset:760}60%,84%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.8, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(1.4)}', { dur: 1.8, ease: 'ease-in-out', origin: '130px 110px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Doodle — Spiral', desc: 'Hand-drawn indigo spiral that uncurls from the center outward with a pulsing amber dot.', tags: ['doodle', 'spiral', 'swirl', 'hand-drawn', 'sketch', 'hypnotic'], body, css, defs: '', w: 260, h: 220 });
  }

  /* ------------------------------ HERO BACKGROUNDS --------------------------- */
  {
    const id = 'decor-hero-grid', K = nsk(id), P = pal('indigo');
    const defs = `<clipPath id="${K.id('clip')}"><rect width="480" height="280" rx="26"/></clipPath>` +
      grad(K, 'bg', [[0, '#070B1F'], [0.6, '#111235'], [1, '#1E1B4B']], 'd') +
      grad(K, 'fade', [[0, '#fff', 0], [0.45, '#fff', 0.35], [1, '#fff', 1]], 'v') +
      `<mask id="${K.id('m')}"><rect width="480" height="280" fill="${K.url('fade')}"/></mask>` +
      `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter>`;
    let grid = '';
    for (let x = 0; x <= 480; x += 40) grid += `<path d="M${x} 0 V280"/>`;
    for (let y = 0; y <= 280; y += 40) grid += `<path d="M0 ${y} H480"/>`;
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="480" height="280" fill="${K.url('bg')}"/>` +
      `<g filter="${K.url('blur')}">` +
      `<circle class="${K.cls('o1')}" cx="120" cy="120" r="86" fill="#6366F1" opacity=".7"/>` +
      `<circle class="${K.cls('o2')}" cx="376" cy="150" r="92" fill="#22D3EE" opacity=".55"/>` +
      `<circle class="${K.cls('o3')}" cx="250" cy="260" r="80" fill="#C026D3" opacity=".5"/>` +
      `</g>` +
      `<g mask="${K.url('m')}" stroke="#818CF8" stroke-opacity=".42" stroke-width="1">${grid}</g>` +
      `<ellipse cx="240" cy="150" rx="190" ry="2.4" fill="#22D3EE" opacity=".65" filter="${K.url('blur')}"/>` +
      `<circle class="${K.cls('tw')}" cx="86" cy="60" r="2.2" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="392" cy="52" r="2.6" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.8s * var(--svg-speed, 1))" cx="310" cy="98" r="1.8" fill="#fff"/>` +
      `<rect x="0.75" y="0.75" width="478.5" height="278.5" rx="25.5" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/>` +
      `</g>`;
    const css =
      anim(K, 'o1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(60px,40px)}', { dur: 10, ease: 'ease-in-out' }) +
      anim(K, 'o2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-70px,-30px)}', { dur: 12, ease: 'ease-in-out' }) +
      anim(K, 'o3', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-40px,-50px)}', { dur: 9, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.8);
    add({ id, name: 'Hero Background — Neon Grid', desc: 'Dark tech hero panel with a masked perspective-style grid, drifting neon orbs and a glowing horizon line.', tags: ['hero', 'background', 'grid', 'tech', 'dark', 'neon', 'saas'], body, css, defs, w: 480, h: 280 });
  }
  {
    const id = 'decor-hero-orbit', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'bg', [[0, '#FAF5FF'], [1, '#EEF2FF']], 'd') + grad(K, 'core', [[0, '#A855F7'], [0.55, '#6366F1'], [1, '#22D3EE']], 'd') + grad(K, 'planet', [[0, '#F0ABFC'], [1, '#A855F7']], 'd');
    const body =
      `<rect width="480" height="280" rx="26" fill="${K.url('bg')}"/>` +
      `<circle cx="240" cy="140" r="160" fill="none" stroke="${P.secondary}" stroke-width="1.6" opacity=".8"/>` +
      `<circle cx="240" cy="140" r="122" fill="none" stroke="${P.primary}" stroke-width="2" stroke-dasharray="5 9" opacity=".45"/>` +
      `<circle cx="240" cy="140" r="84" fill="none" stroke="${P.secondary}" stroke-width="14" opacity=".45"/>` +
      `<circle cx="240" cy="140" r="84" fill="none" stroke="${P.primary}" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round" opacity=".7"/>` +
      // core
      `<circle class="${K.cls('breath')}" cx="240" cy="140" r="46" fill="${K.url('core')}" style="transform-origin:240px 140px"/>` +
      `<ellipse cx="226" cy="124" rx="17" ry="10" fill="#fff" opacity=".32" transform="rotate(-28 226 124)"/>` +
      // orbits
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:240px 140px">` +
      `<circle cx="362" cy="140" r="13" fill="${K.url('planet')}"/>` +
      `<circle cx="118" cy="140" r="6" fill="${P.accent}"/>` +
      `</g>` +
      `<g class="${K.cls('spinRev')}" style="transform-box:view-box;transform-origin:240px 140px">` +
      `<circle cx="240" cy="56" r="8" fill="#22D3EE"/>` +
      `<circle cx="240" cy="224" r="11" fill="#F472B6"/>` +
      `</g>` +
      `<g class="${K.cls('spinSlow')}" style="transform-box:view-box;transform-origin:240px 140px">` +
      `<circle cx="358" cy="56" r="5" fill="${P.accent}"/><circle cx="122" cy="224" r="4" fill="${P.primary}"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(92, 74, 11, 2.8)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(394, 208, 9, 2.4)}" fill="#F472B6"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" d="${sparkle(402, 92, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 12, ease: 'linear' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 16, ease: 'linear' }) +
      anim(K, 'spinSlow', 'to{transform:rotate(360deg)}', { dur: 26, ease: 'linear' }) +
      anim(K, 'breath', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.6);
    add({ id, name: 'Hero Background — Orbit System', desc: 'Light cosmic hero panel with a gradient planet, layered orbit rings and small colored satellites circling at different speeds.', tags: ['hero', 'background', 'orbit', 'planet', 'space', 'purple'], body, css, defs, w: 480, h: 280 });
  }
  {
    const id = 'decor-hero-beams', K = nsk(id), P = pal('indigo');
    const defs = `<clipPath id="${K.id('clip')}"><rect width="480" height="280" rx="26"/></clipPath>` +
      grad(K, 'bg', [[0, '#050816'], [1, '#111235']], 'd') +
      grad(K, 'beam', [[0, '#22D3EE', 0], [0.5, '#22D3EE', 0.4], [1, '#8B5CF6', 0]], 'v') +
      grad(K, 'beam2', [[0, '#F472B6', 0], [0.5, '#F472B6', 0.34], [1, '#8B5CF6', 0]], 'v') +
      `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter>`;
    const beam = (cls, x, w, fill, d) => `<g class="${K.cls('beam')}" style="animation-delay:calc(-${d}s * var(--svg-speed, 1))"><polygon points="${-w / 2},240 ${w / 2},240 ${w / 2 + 150},-20 ${-w / 2 + 150},-20" fill="${fill}" transform="translate(${x},0)"/></g>`;
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="480" height="280" fill="${K.url('bg')}"/>` +
      `<g filter="${K.url('blur')}"><circle cx="90" cy="250" r="80" fill="#4338CA" opacity=".75"/><circle cx="400" cy="250" r="90" fill="#0E7490" opacity=".65"/></g>` +
      beam('b1', 40, 64, K.url('beam'), 0) + beam('b2', 0, 84, K.url('beam2'), 2.4) + beam('b3', 0, 56, K.url('beam'), 4.2) +
      `<ellipse cx="240" cy="272" rx="220" ry="20" fill="#818CF8" opacity=".35" filter="${K.url('blur')}"/>` +
      `<circle class="${K.cls('tw')}" cx="92" cy="66" r="2.4" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="390" cy="88" r="2" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.7s * var(--svg-speed, 1))" cx="248" cy="42" r="2.2" fill="#fff"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(420, 186, 9, 2.4)}" fill="#22D3EE"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(70, 172, 8, 2.2)}" fill="#F472B6"/>` +
      `<rect x="0.75" y="0.75" width="478.5" height="278.5" rx="25.5" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/>` +
      `</g>`;
    const css =
      anim(K, 'beam', '0%{transform:translateX(-140px)}100%{transform:translateX(700px)}', { dur: 7, ease: 'linear' }) +
      twinkleCss(K, 2.8);
    add({ id, name: 'Hero Background — Light Beams', desc: 'Dark stage panel with sweeping diagonal cyan and pink light beams, glowing floor and sparkles.', tags: ['hero', 'background', 'beams', 'light', 'dark', 'event', 'launch'], body, css, defs, w: 480, h: 280 });
  }

  /* ---------------------------------- CURSORS -------------------------------- */
  {
    const id = 'decor-cursor-click', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'p', [[0, '#6366F1'], [1, '#8B5CF6']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 4, color: '#1E1B4B', opacity: 0.35 });
    const body =
      `<circle class="${K.cls('rip')}" cx="32" cy="30" r="20" fill="none" stroke="${P.accent}" stroke-width="3.5" style="transform-box:view-box;transform-origin:32px 30px"/>` +
      `<circle class="${K.cls('rip2')}" cx="32" cy="30" r="20" fill="none" stroke="${P.accent}" stroke-width="2.5" style="transform-box:view-box;transform-origin:32px 30px"/>` +
      `<g class="${K.cls('press')}"><g filter="${K.url('sh')}"><path d="M32 30 V70 L42 60.5 L49 74 L56.5 70.3 L49.5 56.5 L63 56.5 Z" fill="${K.url('p')}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g></g>`;
    const css =
      anim(K, 'rip', '0%,18%{transform:scale(.25);opacity:0}24%{opacity:.95}70%,100%{transform:scale(1.45);opacity:0}', { dur: 2, ease: 'ease-out' }) +
      anim(K, 'rip2', '0%,30%{transform:scale(.25);opacity:0}36%{opacity:.7}82%,100%{transform:scale(1.45);opacity:0}', { dur: 2, ease: 'ease-out' }) +
      anim(K, 'press', '0%,22%,34%,100%{transform:translateY(0)}26%{transform:translateY(3px)}', { dur: 2, ease: 'ease-in-out' });
    add({ id, name: 'Cursor — Click Ripple', desc: 'Gradient mouse pointer pressing down with two amber click ripples expanding from its tip.', tags: ['cursor', 'click', 'pointer', 'mouse', 'ripple', 'ui'], body, css, defs, w: 80, h: 80 });
  }
  {
    const id = 'decor-cursor-double-click', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'p', [[0, '#2DD4BF'], [1, '#0EA5E9']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 4, color: '#134E4A', opacity: 0.35 });
    const body =
      `<circle class="${K.cls('r1')}" cx="34" cy="28" r="18" fill="none" stroke="${P.primary}" stroke-width="3.5" style="transform-box:view-box;transform-origin:34px 28px"/>` +
      `<circle class="${K.cls('r2')}" cx="34" cy="28" r="18" fill="none" stroke="${P.accent}" stroke-width="3.5" style="transform-box:view-box;transform-origin:34px 28px"/>` +
      `<g class="${K.cls('move')}"><g class="${K.cls('press')}"><g filter="${K.url('sh')}"><path d="M34 28 V68 L44 58.5 L51 72 L58.5 68.3 L51.5 54.5 L65 54.5 Z" fill="${K.url('p')}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g></g></g>`;
    const css =
      anim(K, 'r1', '0%,14%{transform:scale(.3);opacity:0}20%{opacity:1}62%,100%{transform:scale(1.5);opacity:0}', { dur: 2.4, ease: 'ease-out' }) +
      anim(K, 'r2', '0%,40%{transform:scale(.3);opacity:0}46%{opacity:1}88%,100%{transform:scale(1.5);opacity:0}', { dur: 2.4, ease: 'ease-out' }) +
      anim(K, 'press', '0%,18%,28%,44%,54%,100%{transform:translateY(0)}22%,48%{transform:translateY(3px)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'move', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(3px,-3px)}', { dur: 4, ease: 'ease-in-out' });
    add({ id, name: 'Cursor — Double Click', desc: 'Teal mouse pointer double-clicking with two staggered ripple rings in teal and amber.', tags: ['cursor', 'double-click', 'pointer', 'mouse', 'ripple', 'select'], body, css, defs, w: 80, h: 80 });
  }
  {
    const id = 'decor-cursor-text', K = nsk(id), P = pal('slate');
    const body =
      `<rect x="21" y="12" width="6" height="40" rx="3" fill="${P.primary}" class="${K.cls('blink')}"/>` +
      `<path d="M13 10 H35 M13 54 H35" stroke="${P.primary}" stroke-width="4" stroke-linecap="round"/>` +
      `<circle class="${K.cls('tw')}" cx="38" cy="8" r="3" fill="${P.accent}"/>`;
    const css =
      anim(K, 'blink', '0%,44%{opacity:1}50%,94%{opacity:.12}100%{opacity:1}', { dur: 1.1, ease: 'steps(1,end)' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Cursor — Text Caret', desc: 'Blinking I-beam text caret with top and bottom serifs in slate.', tags: ['cursor', 'caret', 'text', 'typing', 'blink', 'i-beam'], body, css, defs: '', w: 48, h: 64 });
  }
  {
    const id = 'decor-cursor-target', K = nsk(id), P = pal('coral');
    const body =
      `<g class="${K.cls('spin')}"><circle cx="40" cy="40" r="30" fill="none" stroke="${P.primary}" stroke-width="2.6" stroke-dasharray="6 7" stroke-linecap="round"/></g>` +
      `<circle cx="40" cy="40" r="20" fill="none" stroke="${P.primary}" stroke-width="4"/>` +
      `<path d="M40 4 V16 M40 64 V76 M4 40 H16 M64 40 H76" stroke="${P.deep}" stroke-width="4" stroke-linecap="round"/>` +
      `<circle class="${K.cls('dot')}" cx="40" cy="40" r="5.5" fill="${P.accent}"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 6, ease: 'linear', origin: '40px 40px' }) +
      anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(.55)}', { dur: 1.6, ease: 'ease-in-out', origin: '40px 40px' });
    add({ id, name: 'Cursor — Precision Target', desc: 'Coral crosshair reticle with rotating dashed ring and a pulsing amber center dot.', tags: ['cursor', 'target', 'crosshair', 'aim', 'precision', 'reticle'], body, css, defs: '', w: 80, h: 80 });
  }

  return out;
}
