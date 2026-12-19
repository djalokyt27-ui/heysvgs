// Animated abstract logo marks for products, startups and brands.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5, polyPoints, blobPath } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildLogos() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w = 160, h = 160 }) => {
    const full = id.startsWith('logo-') ? id : `logo-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'logos', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'logos', file: `logos/${full}.svg`, name, title: name, desc, tags: [...tags, 'logo', 'brand'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* 1. Orbit */
  {
    const id = 'logo-orbit', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'core', [[0, '#6366F1'], [0.55, '#8B5CF6'], [1, '#22D3EE']], 'd');
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:80px 80px">` +
      `<ellipse cx="80" cy="80" rx="62" ry="26" fill="none" stroke="${P.primary}" stroke-width="5" transform="rotate(-28 80 80)"/>` +
      `<circle cx="136" cy="52" r="9" fill="${P.accent}"/>` +
      `</g>` +
      `<g class="${K.cls('spinRev')}" style="transform-box:view-box;transform-origin:80px 80px">` +
      `<ellipse cx="80" cy="80" rx="62" ry="26" fill="none" stroke="#22D3EE" stroke-width="5" transform="rotate(32 80 80)" opacity=".85"/>` +
      `<circle cx="32" cy="114" r="7" fill="#8B5CF6"/>` +
      `</g>` +
      `<circle class="${K.cls('breath')}" cx="80" cy="80" r="24" fill="${K.url('core')}" style="transform-box:view-box;transform-origin:80px 80px"/>` +
      `<circle cx="72" cy="72" r="7" fill="#fff" opacity=".35"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(134, 118, 7, 2)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 9, ease: 'linear' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 12, ease: 'linear' }) +
      anim(K, 'breath', '0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Orbit', desc: 'Gradient core surrounded by two tilted elliptical orbits with colored satellites spinning in opposite directions.', tags: ['orbit', 'planet', 'space', 'indigo', 'tech', 'abstract'], body, css, defs });
  }

  /* 2. Hex cluster */
  {
    const id = 'logo-hex', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'a', [[0, '#2DD4BF'], [1, '#0EA5E9']], 'd') + grad(K, 'b', [[0, '#0D9488'], [1, '#14B8A6']], 'd');
    const hex = (cx, cy, r, fill, cls, d = '') => `<g class="${K.cls(cls)}" style="${d ? `animation-delay:calc(-${d}s * var(--svg-speed, 1));` : ''}transform-box:fill-box;transform-origin:center"><polygon points="${polyPoints(cx, cy, r, 6)}" fill="${fill}" stroke="${fill}" stroke-width="6" stroke-linejoin="round"/></g>`;
    const body =
      hex(80, 44, 22, K.url('a'), 'h1', 0) +
      hex(48, 100, 22, K.url('b'), 'h2', 0.3) +
      hex(112, 100, 22, K.url('a'), 'h3', 0.6) +
      hex(80, 80, 10, '#fff', 'h4', 0.15) +
      `<path class="${K.cls('tw')}" d="${sparkle(128, 34, 7, 2)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'h1', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-5px) scale(1.04)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'h2', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-5px) scale(1.04)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'h3', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-5px) scale(1.04)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'h4', '0%,100%{transform:rotate(0deg) scale(.85);opacity:.7}50%{transform:rotate(60deg) scale(1.15);opacity:1}', { dur: 3.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Logo — Hex Cluster', desc: 'Three teal-gradient hexagons arranged in a honeycomb that bob in sequence around a rotating white core.', tags: ['hexagon', 'honeycomb', 'cluster', 'teal', 'modular', 'geometric'], body, css, defs });
  }

  /* 3. Spark */
  {
    const id = 'logo-spark', K = nsk(id), P = pal('sun');
    const defs = grad(K, 's', [[0, '#FBBF24'], [0.5, '#F97316'], [1, '#EC4899']], 'd') + grad(K, 'r', [[0, '#FDE047'], [1, '#F472B6']], [0, 0, 1, 1]);
    const body =
      `<circle cx="80" cy="80" r="64" fill="none" stroke="${P.secondary}" stroke-width="2" stroke-dasharray="4 8" stroke-linecap="round" class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:80px 80px"/>` +
      `<g class="${K.cls('spinRev')}" style="transform-box:view-box;transform-origin:80px 80px">` +
      `<path d="${sparkle(80, 80, 52, 13)}" fill="${K.url('s')}"/>` +
      `<path d="${sparkle(80, 80, 30, 7.5)}" fill="#fff" opacity=".35"/>` +
      `</g>` +
      `<circle cx="80" cy="80" r="9" fill="#fff"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(130, 36, 8, 2.2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(30, 122, 6, 1.8)}" fill="#F472B6"/>`;
    const css =
      anim(K, 'spinRev', '0%,100%{transform:rotate(0deg) scale(1)}50%{transform:rotate(180deg) scale(1.08)}', { dur: 8, ease: 'ease-in-out' }) +
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 20, ease: 'linear' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Spark', desc: 'Warm four-point sparkle inside a dashed orbit ring, slowly turning with a pulsing glow.', tags: ['spark', 'star', 'sparkle', 'warm', 'magic', 'creative'], body, css, defs });
  }

  /* 4. Layers */
  {
    const id = 'logo-layers', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'a', [[0, '#22D3EE'], [1, '#3B82F6']], 'd') + grad(K, 'b', [[0, '#8B5CF6'], [1, '#6366F1']], 'd') + grad(K, 'c', [[0, '#F472B6'], [1, '#A855F7']], 'd');
    const diamond = (cy, fill, w = 56) => `<path d="M80 ${cy - 22} L${80 + w} ${cy} L80 ${cy + 22} L${80 - w} ${cy} Z" fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/>`;
    const body =
      `<g class="${K.cls('l1')}">${diamond(116, K.url('a'))}</g>` +
      `<g class="${K.cls('l2')}">${diamond(86, K.url('b'))}</g>` +
      `<g class="${K.cls('l3')}">${diamond(56, K.url('c'))}</g>` +
      `<path class="${K.cls('gl')}" d="M80 46 L108 56 L80 66 L52 56 Z" fill="#fff" opacity=".25"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(130, 34, 7, 2)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'l1', '0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'l2', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 3, ease: 'ease-in-out', delay: 0.3 }) +
      anim(K, 'l3', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 3, ease: 'ease-in-out', delay: 0.6 }) +
      anim(K, 'gl', '0%,100%{opacity:.1}50%{opacity:.4}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Layers', desc: 'Three stacked gradient diamonds in cyan, violet and pink that float independently like a layered stack.', tags: ['layers', 'stack', 'diamond', 'gradient', 'purple', 'platform'], body, css, defs });
  }

  /* 5. Wave mark */
  {
    const id = 'logo-wave', K = nsk(id), P = pal('ocean');
    const defs = grad(K, 'w', [[0, '#0EA5E9'], [0.5, '#6366F1'], [1, '#EC4899']], 'h') + grad(K, 'bg', [[0, '#EFF6FF'], [1, '#EEF2FF']], 'd');
    const body =
      `<rect x="14" y="14" width="132" height="132" rx="34" fill="${K.url('bg')}"/>` +
      `<g class="${K.cls('slide')}">` +
      `<path d="M30 96 C 44 60 62 60 76 84 C 90 108 108 108 122 72" fill="none" stroke="${K.url('w')}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M30 116 C 44 92 60 92 74 108 C 90 126 108 126 128 92" fill="none" stroke="${K.url('w')}" stroke-width="7" stroke-linecap="round" opacity=".45"/>` +
      `</g>` +
      `<circle class="${K.cls('dot')}" cx="128" cy="40" r="6" fill="#FBBF24"/>`;
    const css =
      anim(K, 'slide', '0%,100%{transform:translateX(-6px)}50%{transform:translateX(6px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(4px) scale(1.25)}', { dur: 2.6, ease: 'ease-in-out', origin: '128px 40px' });
    add({ id, name: 'Logo — Wave Flow', desc: 'Rounded-square app icon with a flowing gradient wave mark and a bobbing amber dot.', tags: ['wave', 'app-icon', 'flow', 'gradient', 'ocean', 'saas'], body, css, defs });
  }

  /* 6. Prism */
  {
    const id = 'logo-prism', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'tri', [[0, '#312E81'], [1, '#4F46E5']], 'd') + grad(K, 'beam', [[0, '#22D3EE'], [0.25, '#818CF8'], [0.5, '#C084FC'], [0.75, '#F472B6'], [1, '#FBBF24']], 'd');
    const body =
      `<path d="M24 80 H58" stroke="#FDE047" stroke-width="5" stroke-linecap="round" class="${K.cls('in')}"/>` +
      `<g class="${K.cls('beam')}"><polygon points="104,80 150,48 152,118" fill="${K.url('beam')}" opacity=".9"/><polygon points="104,80 150,60 152,104" fill="#fff" opacity=".35"/></g>` +
      `<g class="${K.cls('tilt')}" style="transform-box:view-box;transform-origin:80px 96px">` +
      `<polygon points="80,24 124,110 36,110" fill="${K.url('tri')}" stroke="#C7D2FE" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<polygon points="80,46 106,96 54,96" fill="#fff" opacity=".14"/>` +
      `<polygon points="80,24 80,110 36,110" fill="#1E1B4B" opacity=".35"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(134, 40, 7, 2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(34, 122, 5, 1.5)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'tilt', '0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'beam', '0%,100%{transform:scaleY(.7);opacity:.55}50%{transform:scaleY(1.15);opacity:1}', { dur: 3, ease: 'ease-in-out', origin: '104px 80px' }) +
      anim(K, 'in', '0%,100%{opacity:.5}50%{opacity:1}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Prism', desc: 'Dark indigo glass prism that refracts a yellow light ray into a shimmering rainbow beam.', tags: ['prism', 'triangle', 'rainbow', 'light', 'gradient', 'creative'], body, css, defs });
  }

  /* 7. Pulse */
  {
    const id = 'logo-pulse', K = nsk(id), P = pal('rose');
    const defs = grad(K, 'sq', [[0, '#FB7185'], [1, '#E11D48']], 'd') + grad(K, 'line', [[0, '#FDE047'], [1, '#FB923C']], 'h');
    const body =
      `<g class="${K.cls('beat')}" style="transform-box:view-box;transform-origin:80px 80px">` +
      `<rect x="20" y="20" width="120" height="120" rx="34" fill="${K.url('sq')}"/>` +
      `<rect x="28" y="28" width="104" height="30" rx="15" fill="#fff" opacity=".14"/>` +
      `<path class="${K.cls('draw')}" d="M36 84 H58 L68 58 L80 108 L92 72 L100 84 H124" fill="none" stroke="${K.url('line')}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(138, 30, 7, 2)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'beat', '0%,100%{transform:scale(1)}14%{transform:scale(1.06)}28%{transform:scale(1)}42%{transform:scale(1.04)}56%{transform:scale(1)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'draw', '0%,100%{transform:scale(1)}45%{transform:scale(1.1)}', { dur: 2.2, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Logo — Pulse', desc: 'Rose rounded-square icon with a golden heartbeat line drawing across it as the tile pulses.', tags: ['pulse', 'heartbeat', 'health', 'fitness', 'app-icon', 'red'], body, css, defs });
  }

  /* 8. Bloom */
  {
    const id = 'logo-bloom', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'p', [[0, '#FB7185'], [1, '#F472B6']], 'd') + grad(K, 'p2', [[0, '#FBBF24'], [1, '#FB7185']], 'd');
    let petals = '';
    for (let i = 0; i < 6; i++) {
      const a = i * 60;
      petals += `<g transform="rotate(${a} 80 80)"><ellipse class="${K.cls('pt')}" style="animation-delay:calc(-${(i * 0.22).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:80px 44px" cx="80" cy="44" rx="17" ry="27" fill="${i % 2 ? K.url('p') : K.url('p2')}"/></g>`;
    }
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:80px 80px">${petals}</g>` +
      `<circle cx="80" cy="80" r="20" fill="#FFFBEB"/>` +
      `<circle cx="80" cy="80" r="11" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" cx="80" cy="80" r="4" fill="#fff"/>`;
    const css =
      anim(K, 'spin', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', { dur: 6, ease: 'ease-in-out' }) +
      anim(K, 'pt', '0%,100%{transform:scaleY(1)}50%{transform:scaleY(.78)}', { dur: 2.8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Logo — Bloom', desc: 'Six coral and amber petals that breathe in sequence around a glowing cream center, swaying gently.', tags: ['bloom', 'flower', 'petals', 'coral', 'organic', 'wellness'], body, css, defs });
  }

  /* 9. Bolt */
  {
    const id = 'logo-bolt', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'bg', [[0, '#111235'], [1, '#312E81']], 'd') + grad(K, 'bolt', [[0, '#FDE047'], [1, '#F97316']], 'd');
    const body =
      `<circle cx="80" cy="80" r="62" fill="${K.url('bg')}"/>` +
      `<circle class="${K.cls('ring')}" cx="80" cy="80" r="62" fill="none" stroke="#FBBF24" stroke-width="2.5" style="transform-box:view-box;transform-origin:80px 80px"/>` +
      `<g class="${K.cls('flick')}" style="transform-box:view-box;transform-origin:80px 80px">` +
      `<path d="M88 28 L50 88 H74 L68 132 L110 68 H84 Z" fill="${K.url('bolt')}" stroke="${K.url('bolt')}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M86 40 L62 78 H80 L76 100 Z" fill="#fff" opacity=".35"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(126, 40, 7, 2)}" fill="#FDE047"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(34, 112, 6, 1.8)}" fill="#FB923C"/>`;
    const css =
      anim(K, 'ring', '0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}', { dur: 2.2, ease: 'ease-out' }) +
      anim(K, 'flick', '0%,100%{transform:scale(1) rotate(-2deg)}50%{transform:scale(1.07) rotate(2deg)}', { dur: 2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Logo — Bolt', desc: 'Dark circular emblem with a glowing gold-orange lightning bolt that flickers and emits an energy ring.', tags: ['bolt', 'lightning', 'energy', 'power', 'dark', 'circular'], body, css, defs });
  }

  /* 10. Leaf */
  {
    const id = 'logo-leaf', K = nsk(id), P = pal('forest');
    const defs = grad(K, 'a', [[0, '#4ADE80'], [1, '#0D9488']], 'd') + grad(K, 'b', [[0, '#86EFAC'], [1, '#22C55E']], 'd');
    const body =
      `<g class="${K.cls('sway')}" style="transform-box:view-box;transform-origin:80px 132px">` +
      `<path d="M80 132 C 34 120 30 62 74 28 C 104 64 112 108 80 132 Z" fill="${K.url('a')}"/>` +
      `<path d="M80 132 C 126 120 130 62 86 28 C 56 64 48 108 80 132 Z" fill="${K.url('b')}" opacity=".88"/>` +
      `<path d="M80 132 V40" stroke="#065F46" stroke-width="4" stroke-linecap="round" opacity=".5"/>` +
      `<path d="M80 100 L54 76 M80 84 L104 68 M80 116 L60 104" stroke="#065F46" stroke-width="3" stroke-linecap="round" opacity=".35" fill="none"/>` +
      `</g>` +
      `<circle class="${K.cls('tw')}" cx="128" cy="38" r="5" fill="${P.accent}"/>`;
    const css =
      anim(K, 'sway', '0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Leaf', desc: 'Two-tone green leaf mark with delicate veins swaying in the breeze like a sustainable brand emblem.', tags: ['leaf', 'eco', 'green', 'nature', 'sustainable', 'organic'], body, css, defs });
  }

  /* 11. Quantum (atom) */
  {
    const id = 'logo-quantum', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'c', [[0, '#C084FC'], [1, '#6366F1']], 'd');
    const ring = (rot, col, cls, d) => `<g class="${K.cls(cls)}" style="transform-box:view-box;transform-origin:80px 80px;${d ? `animation-delay:calc(-${d}s * var(--svg-speed, 1))` : ''}"><g transform="rotate(${rot} 80 80)"><ellipse cx="80" cy="80" rx="58" ry="20" fill="none" stroke="${col}" stroke-width="5.5"/><circle cx="138" cy="80" r="7" fill="${col}"/></g></g>`;
    const body =
      ring(0, '#8B5CF6', 'r1') + ring(60, '#22D3EE', 'r2', 0.5) + ring(-60, '#F472B6', 'r3', 1) +
      `<circle class="${K.cls('core')}" cx="80" cy="80" r="16" fill="${K.url('c')}" style="transform-box:view-box;transform-origin:80px 80px"/>` +
      `<circle class="${K.cls('tw')}" cx="80" cy="80" r="5" fill="#fff"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(132, 34, 7, 2)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'r1', '0%,100%{transform:rotate(-28deg)}50%{transform:rotate(28deg)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'r2', '0%,100%{transform:rotate(28deg)}50%{transform:rotate(-28deg)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'r3', '0%,100%{transform:rotate(20deg)}50%{transform:rotate(-20deg)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'core', '0%,100%{transform:scale(1)}50%{transform:scale(1.18)}', { dur: 2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Logo — Quantum Atom', desc: 'Three colored electron orbits swaying around a glowing violet nucleus with a twinkling highlight.', tags: ['atom', 'quantum', 'science', 'orbit', 'purple', 'ai'], body, css, defs });
  }

  /* 12. Apex */
  {
    const id = 'logo-apex', K = nsk(id), P = pal('sky');
    const defs = grad(K, 'm', [[0, '#38BDF8'], [1, '#6366F1']], 'd') + grad(K, 'm2', [[0, '#F0ABFC'], [1, '#8B5CF6']], 'd') + softShadow(K, 'sh', { dy: 5, blur: 6, color: '#1E3A8A', opacity: 0.25 });
    const body =
      `<g filter="${K.url('sh')}">` +
      `<g class="${K.cls('a1')}"><path d="M80 24 L130 124 H98 L80 88 L62 124 H30 Z" fill="${K.url('m2')}" opacity=".92"/></g>` +
      `<g class="${K.cls('a2')}"><path d="M80 44 L114 116 H96 L80 84 L64 116 H46 Z" fill="${K.url('m')}"/></g>` +
      `</g>` +
      `<path class="${K.cls('snow')}" d="M80 44 L90 64 H70 Z" fill="#fff" opacity=".85"/>` +
      `<circle class="${K.cls('sun')}" cx="80" cy="22" r="9" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(128, 36, 7, 2)}" fill="#F0ABFC"/>`;
    const css =
      anim(K, 'a1', '0%,100%{transform:translateY(2px)}50%{transform:translateY(-2px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'a2', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 3.4, ease: 'ease-in-out', delay: 0.15 }) +
      anim(K, 'sun', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.15)}', { dur: 2.6, ease: 'ease-in-out', origin: '80px 22px' }) +
      anim(K, 'snow', '0%,100%{opacity:.55}50%{opacity:.95}', { dur: 2.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Logo — Apex Peak', desc: 'Two overlapping gradient mountain peaks with a snow cap, rising amber sun and floating sparkle.', tags: ['mountain', 'apex', 'peak', 'blue', 'summit', 'startup'], body, css, defs });
  }

  return out;
}
