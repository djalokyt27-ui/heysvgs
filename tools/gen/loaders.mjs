// Loaders, spinners and progress indicators.
import { makeSvg, pal, nsk, usedTokens, esc, FONT } from '../lib/core.mjs';
import { heart, sparkle } from '../lib/shapes.mjs';

const PAL = (o) => ({
  primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#FBBF24',
  surface: '#EEF2FF', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF', ...o,
});

function anim(K, cls, frames, { dur = 1, ease = 'linear', delay = 0, iter = 'infinite', dir = '', origin = null, fill = '' } = {}) {
  const o = origin ? (origin === 'self' ? 'transform-box:fill-box;transform-origin:center;' : `transform-box:view-box;transform-origin:${origin};`) : '';
  const d = delay ? `animation-delay:calc(${delay}s * var(--svg-speed, 1));` : '';
  return (
    `.${K.cls(cls)}{${o}animation:${K.kf(cls)} calc(${dur}s * var(--svg-speed, 1)) ${ease} ${iter} ${dir};${fill ? `animation-fill-mode:${fill};` : ''}${d}}` +
    `@keyframes ${K.kf(cls)}{${frames}}`
  );
}

const grad = (K, key, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) =>
  `<linearGradient id="${K.id(key)}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op !== undefined ? ` stop-opacity="${op}"` : ''}/>`).join('') +
  `</linearGradient>`;

const T = (text, { x = 60, y = 60, size = 20, weight = 700, fill = '#1E1B4B', anchor = 'middle', family = FONT, spacing = 0 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}"${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(text)}</text>`;

export function buildLoaders() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w = 120, h = 120 }) => {
    const slug = `loader-${id}`;
    const title = name;
    const d = desc || `${name} — animated loading indicator.`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: slug, category: 'loaders', w, h, title, desc: d, body, css, defs, tokens });
    out.push({ id: slug, category: 'loaders', file: `loaders/${slug}.svg`, name, title, desc: d, tags: [...tags, 'loader', 'spinner', 'loading', 'animated'], tokens, animated: true, w, h, svg });
  };
  const baseDefs = (K, P, key = 'grad') => grad(K, key, [[0, P.primary], [1, P.accent]]);

  /* 1. ring */
  {
    const id = 'loader-ring', K = nsk(id), P = pal('indigo', { accent: '#22D3EE' });
    add({
      id: 'ring', name: 'Ring Spinner', desc: 'Classic circular spinner with a gradient sweep.',
      tags: ['ring', 'circle', 'spinner', 'gradient'],
      defs: baseDefs(K, P),
      body: `<circle cx="60" cy="60" r="34" stroke="${P.secondary}" stroke-opacity=".45" stroke-width="8"/><g class="${K.cls('spin')}"><circle cx="60" cy="60" r="34" stroke="${K.url('grad')}" stroke-width="8" stroke-linecap="round" stroke-dasharray="64 214"/></g>`,
      css: anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 0.95, origin: '60px 60px' }),
    });
  }

  /* 2. dual-ring */
  {
    const id = 'loader-dual-ring', K = nsk(id), P = pal('indigo');
    add({
      id: 'dual-ring', name: 'Dual Ring Spinner', desc: 'Two counter-rotating arcs in primary and accent colours.',
      tags: ['ring', 'dual', 'orbit', 'spinner'],
      defs: grad(K, 'grad', [[0, P.primary], [1, P.secondary]]),
      body:
        `<circle cx="60" cy="60" r="38" stroke="${P.secondary}" stroke-opacity=".3" stroke-width="7"/>` +
        `<circle cx="60" cy="60" r="22" stroke="${P.secondary}" stroke-opacity=".3" stroke-width="5"/>` +
        `<g class="${K.cls('spin')}"><circle cx="60" cy="60" r="38" stroke="${K.url('grad')}" stroke-width="7" stroke-linecap="round" stroke-dasharray="78 240"/></g>` +
        `<g class="${K.cls('spin2')}"><circle cx="60" cy="60" r="22" stroke="${P.accent}" stroke-width="5" stroke-linecap="round" stroke-dasharray="42 140"/></g>`,
      css:
        anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 1.15, origin: '60px 60px' }) +
        anim(K, 'spin2', 'to{transform:rotate(-360deg)}', { dur: 0.8, origin: '60px 60px' }),
    });
  }

  /* 3. tail-spin */
  {
    const id = 'loader-tail-spin', K = nsk(id), P = pal('grape');
    add({
      id: 'tail-spin', name: 'Growing Tail Spinner', desc: 'A gradient arc that stretches and shrinks as it spins.',
      tags: ['ring', 'grow', 'tail', 'spinner'],
      defs: baseDefs(K, P),
      body: `<circle cx="60" cy="60" r="34" stroke="${P.secondary}" stroke-opacity=".3" stroke-width="9"/><g class="${K.cls('spin')}"><circle class="${K.cls('dash')}" cx="60" cy="60" r="34" stroke="${K.url('grad')}" stroke-width="9" stroke-linecap="round"/></g>`,
      css:
        anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 1.6, origin: '60px 60px' }) +
        anim(K, 'dash', '0%{stroke-dasharray:4 214;stroke-dashoffset:0}50%{stroke-dasharray:130 214;stroke-dashoffset:-32}100%{stroke-dasharray:4 214;stroke-dashoffset:-208}', { dur: 1.6, ease: 'ease-in-out' }),
    });
  }

  /* 4. comet */
  {
    const id = 'loader-comet', K = nsk(id), P = pal(PAL({ primary: '#6366F1', accent: '#22D3EE', secondary: '#A5B4FC', surface: '#EEF2FF', ink: '#1E1B4B' }));
    add({
      id: 'comet', name: 'Comet Spinner', desc: 'A glowing comet head circling with a fading tail.',
      tags: ['comet', 'orbit', 'space', 'spinner'],
      defs:
        grad(K, 'tail', [[0, P.primary, 0], [1, P.accent, 1]], 0, 0, 1, 1) +
        `<filter id="${K.id('glow')}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
      body:
        `<circle cx="60" cy="60" r="34" stroke="${P.secondary}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>` +
        `<circle cx="60" cy="60" r="12" fill="${P.secondary}" opacity=".45"/>` +
        `<g class="${K.cls('spin')}"><path d="M60 26 A34 34 0 0 0 26 60" fill="none" stroke="${K.url('tail')}" stroke-width="7" stroke-linecap="round"/>` +
        `<circle cx="60" cy="26" r="7.5" fill="${P.accent}" filter="${K.url('glow')}"/><circle cx="60" cy="26" r="3" fill="#fff" opacity=".8"/></g>`,
      css: anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 1.3, origin: '60px 60px' }),
    });
  }

  /* 5. orbit */
  {
    const id = 'loader-orbit', K = nsk(id), P = pal('ocean');
    add({
      id: 'orbit', name: 'Orbit Spinner', desc: 'A planet and its moon orbiting around a glowing core.',
      tags: ['orbit', 'planet', 'space', 'spinner'],
      defs: baseDefs(K, P) + grad(K, 'sat', [[0, P.accent], [1, '#FB7185']]),
      body:
        `<circle cx="60" cy="60" r="36" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="2.2" stroke-dasharray="2 8" stroke-linecap="round"/>` +
        `<circle cx="60" cy="60" r="14" fill="${K.url('grad')}"/><circle cx="55" cy="55" r="4" fill="#fff" opacity=".45"/>` +
        `<g class="${K.cls('spin')}"><circle cx="60" cy="24" r="8.5" fill="${P.accent}"/><circle cx="57" cy="21" r="2.5" fill="#fff" opacity=".7"/></g>` +
        `<g class="${K.cls('spin2')}"><circle cx="96" cy="60" r="5" fill="${P.primary}"/></g>`,
      css:
        anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 2.2, origin: '60px 60px' }) +
        anim(K, 'spin2', 'to{transform:rotate(-360deg)}', { dur: 1.5, origin: '60px 60px' }),
    });
  }

  /* 6. spinner-dots */
  {
    const id = 'loader-spinner-dots', K = nsk(id), P = pal('indigo');
    add({
      id: 'spinner-dots', name: 'Fading Dots Spinner', desc: 'Eight orbiting dots that pulse in sequence.',
      tags: ['dots', 'fade', 'ios', 'spinner'],
      body:
        Array.from({ length: 8 }, (_, i) => {
          const a = (i * 45 * Math.PI) / 180;
          return `<circle class="${K.cls('dot')}" cx="${(60 + Math.cos(a) * 36).toFixed(1)}" cy="${(60 + Math.sin(a) * 36).toFixed(1)}" r="6.5" fill="${P.primary}" style="animation-delay:calc(-${(i * 0.125).toFixed(3)}s * var(--svg-speed, 1))"/>`;
        }).join(''),
      css: anim(K, 'dot', '0%{opacity:1}100%{opacity:.12}', { dur: 1, ease: 'linear' }),
    });
  }

  /* 7. spokes */
  {
    const id = 'loader-spokes', K = nsk(id), P = pal('coral');
    add({
      id: 'spokes', name: 'Spokes Spinner', desc: 'Twelve radial spokes fading around the clock.',
      tags: ['spokes', 'bars', 'radial', 'spinner'],
      body:
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const x1 = 60 + Math.cos(a) * 19, y1 = 60 + Math.sin(a) * 19;
          const x2 = 60 + Math.cos(a) * 38, y2 = 60 + Math.sin(a) * 38;
          return `<line class="${K.cls('spoke')}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${P.primary}" stroke-width="5.5" stroke-linecap="round" style="animation-delay:calc(-${(i * 0.091).toFixed(3)}s * var(--svg-speed, 1))"/>`;
        }).join(''),
      css: anim(K, 'spoke', '0%{opacity:1}100%{opacity:.12}', { dur: 1.1, ease: 'linear' }),
    });
  }

  /* 8. dots-bounce */
  {
    const id = 'loader-dots-bounce', K = nsk(id), P = pal('indigo');
    add({
      id: 'dots-bounce', name: 'Bouncing Dots', desc: 'Three balls bouncing with soft ground shadows.',
      tags: ['dots', 'bounce', 'three', 'typing'],
      body:
        [0, 1, 2].map((i) => `<ellipse class="${K.cls('sh')}" cx="${36 + i * 24}" cy="88" rx="8" ry="2.6" fill="${P.ink}" opacity=".15" style="animation-delay:calc(-${(i * 0.16).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('') +
        [0, 1, 2].map((i) => `<circle class="${K.cls('ball')}" cx="${36 + i * 24}" cy="52" r="9.5" fill="${i === 1 ? P.accent : P.primary}" style="animation-delay:calc(-${(i * 0.16).toFixed(2)}s * var(--svg-speed, 1))"/>`).join(''),
      css:
        anim(K, 'ball', '0%,100%{transform:translateY(-16px)}50%{transform:translateY(12px)}', { dur: 0.9, ease: 'ease-in-out' }) +
        anim(K, 'sh', '0%,100%{transform:scale(.55);opacity:.08}50%{transform:scale(1);opacity:.2}', { dur: 0.9, ease: 'ease-in-out', origin: 'self' }),
    });
  }

  /* 9. dots-wave */
  {
    const id = 'loader-dots-wave', K = nsk(id), P = pal('mint');
    add({
      id: 'dots-wave', name: 'Wave Dots', desc: 'Five dots pulsing in a smooth wave.',
      tags: ['dots', 'wave', 'pulse', 'five'],
      body: [0, 1, 2, 3, 4]
        .map((i) => `<circle class="${K.cls('dot')}" cx="${26 + i * 17}" cy="60" r="7.5" fill="${i === 2 ? P.accent : P.primary}" style="animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1))"/>`)
        .join(''),
      css: anim(K, 'dot', '0%,100%{transform:scale(.55);opacity:.4}50%{transform:scale(1.25);opacity:1}', { dur: 1.2, ease: 'ease-in-out', origin: 'self' }),
    });
  }

  /* 10. bars */
  {
    const id = 'loader-bars', K = nsk(id), P = pal('indigo');
    add({
      id: 'bars', name: 'Equalizer Bars', desc: 'Five gradient bars bouncing like an audio equalizer.',
      tags: ['bars', 'equalizer', 'audio', 'music'],
      defs: grad(K, 'grad', [[0, P.accent], [1, P.primary]], 0, 0, 0, 1),
      body: [0, 1, 2, 3, 4]
        .map((i) => {
          const x = 30 + i * 14;
          return `<rect class="${K.cls('bar')}" x="${x}" y="36" width="8" height="48" rx="4" fill="${K.url('grad')}" style="transform-origin:${x + 4}px 84px;animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1))"/>`;
        })
        .join(''),
      css: anim(K, 'bar', '0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}', { dur: 1, ease: 'ease-in-out' }),
    });
  }

  /* 11. dot-matrix */
  {
    const id = 'loader-dot-matrix', K = nsk(id), P = pal('grape');
    add({
      id: 'dot-matrix', name: 'Dot Matrix Loader', desc: 'A three by three grid of dots rippling diagonally.',
      tags: ['matrix', 'grid', 'dots', 'ripple'],
      body: [0, 1, 2]
        .flatMap((r) => [0, 1, 2].map((c) => `<circle class="${K.cls('dot')}" cx="${32 + c * 28}" cy="${32 + r * 28}" r="6.5" fill="${r === 1 && c === 1 ? P.accent : P.primary}" style="animation-delay:calc(-${((r + c) * 0.13).toFixed(2)}s * var(--svg-speed, 1))"/>`))
        .join(''),
      css: anim(K, 'dot', '0%,100%{transform:scale(.4);opacity:.3}40%{transform:scale(1.15);opacity:1}', { dur: 1.4, ease: 'ease-in-out', origin: 'self' }),
    });
  }

  /* 12. squares-rotate */
  {
    const id = 'loader-squares-rotate', K = nsk(id), P = pal('coral');
    add({
      id: 'squares-rotate', name: 'Rotating Squares', desc: 'Four rounded tiles pirouetting around the centre.',
      tags: ['squares', 'tiles', 'rotate', 'grid'],
      body:
        `<g class="${K.cls('spin')}">` +
        `<rect x="34" y="34" width="22" height="22" rx="6" fill="${P.primary}"/>` +
        `<rect x="64" y="34" width="22" height="22" rx="6" fill="${P.accent}"/>` +
        `<rect x="34" y="64" width="22" height="22" rx="6" fill="${P.accent}"/>` +
        `<rect x="64" y="64" width="22" height="22" rx="6" fill="${P.primary}"/>` +
        `</g>`,
      css: anim(K, 'spin', '0%{transform:rotate(0deg) scale(1)}50%{transform:rotate(180deg) scale(.82)}100%{transform:rotate(360deg) scale(1)}', { dur: 2.4, ease: 'ease-in-out', origin: '60px 60px' }),
    });
  }

  /* 13. flip-square */
  {
    const id = 'loader-flip-square', K = nsk(id), P = pal('indigo', { accent: '#22D3EE' });
    add({
      id: 'flip-square', name: 'Flipping Tile', desc: 'A glossy gradient tile flipping around its axis.',
      tags: ['square', 'flip', 'tile', 'gradient'],
      defs: baseDefs(K, P) + grad(K, 'gl', [[0, '#fff', 0.45], [1, '#fff', 0]], 0, 0, 0, 1),
      body:
        `<g class="${K.cls('flip')}"><rect x="34" y="34" width="52" height="52" rx="13" fill="${K.url('grad')}"/>` +
        `<rect x="38" y="36" width="44" height="22" rx="9" fill="${K.url('gl')}"/><path d="${sparkle(60, 60, 10)}" fill="#fff" opacity=".75"/></g>`,
      css: anim(K, 'flip', '0%{transform:rotate(0deg) scaleX(1)}25%{transform:rotate(90deg) scaleX(.25)}50%{transform:rotate(180deg) scaleX(1)}75%{transform:rotate(270deg) scaleX(.25)}100%{transform:rotate(360deg) scaleX(1)}', { dur: 2.2, ease: 'ease-in-out', origin: '60px 60px' }),
    });
  }

  /* 14. pulse-rings */
  {
    const id = 'loader-pulse-rings', K = nsk(id), P = pal('rose');
    add({
      id: 'pulse-rings', name: 'Pulse Rings', desc: 'Expanding sonar rings radiating from a glossy core.',
      tags: ['pulse', 'rings', 'radar', 'signal'],
      defs: baseDefs(K, P),
      body:
        [0, 1, 2].map((i) => `<circle class="${K.cls('ring')}" cx="60" cy="60" r="32" stroke="${i === 1 ? P.accent : P.primary}" stroke-width="4" style="animation-delay:calc(-${(i * 0.6).toFixed(1)}s * var(--svg-speed, 1))"/>`).join('') +
        `<circle cx="60" cy="60" r="11" fill="${K.url('grad')}"/><circle cx="57" cy="56" r="3.5" fill="#fff" opacity=".55"/>`,
      css: anim(K, 'ring', '0%{transform:scale(.28);opacity:.95}100%{transform:scale(1.2);opacity:0}', { dur: 1.8, ease: 'ease-out', origin: '60px 60px' }),
    });
  }

  /* 15. goo */
  {
    const id = 'loader-goo', K = nsk(id), P = pal('mint');
    add({
      id: 'goo', name: 'Gooey Blob Loader', desc: 'Three metaballs merging and separating in a gooey orbit.',
      tags: ['goo', 'blob', 'metaball', 'morph'],
      defs:
        `<filter id="${K.id('goo')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo"/></filter>`,
      body:
        `<g filter="${K.url('goo')}"><circle cx="60" cy="60" r="15" fill="${P.primary}"/>` +
        `<g class="${K.cls('spin')}">` +
        [0, 120, 240].map((a) => {
          const r = (a * Math.PI) / 180;
          return `<circle cx="${(60 + Math.cos(r) * 22).toFixed(1)}" cy="${(60 + Math.sin(r) * 22).toFixed(1)}" r="13" fill="${P.accent}"/>`;
        }).join('') +
        `</g></g>`,
      css: anim(K, 'spin', '0%{transform:rotate(0deg) scale(1)}50%{transform:rotate(180deg) scale(1.18)}100%{transform:rotate(360deg) scale(1)}', { dur: 2.2, ease: 'ease-in-out', origin: '60px 60px' }),
    });
  }

  /* 16. infinity */
  {
    const id = 'loader-infinity', K = nsk(id), P = pal('indigo', { accent: '#22D3EE' });
    add({
      id: 'infinity', name: 'Infinity Loop', desc: 'A gradient comet chasing itself around an endless loop.',
      tags: ['infinity', 'loop', 'path', 'gradient'],
      w: 140, h: 100,
      defs: baseDefs(K, P),
      body:
        `<path d="M70 50 C 62 22 28 22 28 50 C 28 78 62 78 70 50 C 78 22 112 22 112 50 C 112 78 78 78 70 50 Z" stroke="${P.secondary}" stroke-opacity=".4" stroke-width="9" stroke-linecap="round"/>` +
        `<path class="${K.cls('move')}" d="M70 50 C 62 22 28 22 28 50 C 28 78 62 78 70 50 C 78 22 112 22 112 50 C 112 78 78 78 70 50 Z" stroke="${K.url('grad')}" stroke-width="9" stroke-linecap="round" stroke-dasharray="105 200"/>`,
      css: anim(K, 'move', 'to{stroke-dashoffset:-305}', { dur: 2.1, ease: 'linear' }),
    });
  }

  /* 17. heartbeat */
  {
    const id = 'loader-heartbeat', K = nsk(id), P = pal('rose');
    add({
      id: 'heartbeat', name: 'Heartbeat Loader', desc: 'A gradient heart beating with a live ECG trace.',
      tags: ['heart', 'health', 'pulse', 'ecg'],
      defs: baseDefs(K, P),
      body:
        `<circle class="${K.cls('ring')}" cx="60" cy="58" r="38" stroke="${P.accent}" stroke-width="3"/>` +
        `<g class="${K.cls('beat')}"><path d="${heart(60, 58, 29)}" fill="${K.url('grad')}"/>` +
        `<path class="${K.cls('ecg')}" d="M32 60 H46 L52 48 L60 74 L66 55 L70 60 H88" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="96"/></g>`,
      css:
        anim(K, 'beat', '0%,100%{transform:scale(1)}15%{transform:scale(1.13)}30%{transform:scale(1)}45%{transform:scale(1.08)}60%{transform:scale(1)}', { dur: 1.5, ease: 'ease-in-out', origin: '60px 60px' }) +
        anim(K, 'ecg', '0%{stroke-dashoffset:96}55%,100%{stroke-dashoffset:0}', { dur: 1.5, ease: 'ease-out' }) +
        anim(K, 'ring', '0%,100%{transform:scale(.9);opacity:.25}20%{transform:scale(1.06);opacity:.8}55%{transform:scale(1);opacity:.2}', { dur: 1.5, ease: 'ease-in-out', origin: '60px 58px' }),
    });
  }

  /* 18. bounce-ball */
  {
    const id = 'loader-bounce-ball', K = nsk(id), P = pal('ocean');
    add({
      id: 'bounce-ball', name: 'Bouncing Ball', desc: 'A gradient ball bouncing with a squishy landing and shadow.',
      tags: ['ball', 'bounce', 'shadow', 'physics'],
      defs: baseDefs(K, P),
      body:
        `<ellipse cx="60" cy="94" rx="30" ry="5" fill="${P.ink}" opacity=".1"/>` +
        `<ellipse class="${K.cls('sh')}" cx="60" cy="94" rx="20" ry="4" fill="${P.ink}"/>` +
        `<g class="${K.cls('ball')}"><circle cx="60" cy="72" r="15" fill="${K.url('grad')}"/><circle cx="54" cy="66" r="5" fill="#fff" opacity=".5"/><path d="M46 58 A15 15 0 0 1 72 62" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" fill="none"/></g>`,
      css:
        anim(K, 'ball', '0%,100%{transform:translateY(-40px)}45%{transform:translateY(0) scale(1.12,.88)}55%{transform:translateY(-3px) scale(1,1)}', { dur: 0.95, ease: 'cubic-bezier(.5,0,.6,1)', origin: '60px 88px' }) +
        anim(K, 'sh', '0%,100%{transform:scale(.45);opacity:.08}45%{transform:scale(1.05);opacity:.24}55%{transform:scale(.95);opacity:.2}', { dur: 0.95, ease: 'ease-in-out', origin: '60px 94px' }),
    });
  }

  /* 19. chevrons */
  {
    const id = 'loader-chevrons', K = nsk(id), P = pal('indigo');
    add({
      id: 'chevrons', name: 'Cascading Chevrons', desc: 'Three downward chevrons gliding in sequence.',
      tags: ['chevrons', 'arrows', 'down', 'sequence'],
      body: [0, 1, 2]
        .map((i) => `<path class="${K.cls('ch')}" d="M42 ${40 + i * 17} L60 ${58 + i * 17} L78 ${40 + i * 17}" fill="none" stroke="${i === 1 ? P.accent : P.primary}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:calc(-${(i * 0.24).toFixed(2)}s * var(--svg-speed, 1))"/>`)
        .join(''),
      css: anim(K, 'ch', '0%{transform:translateY(-10px);opacity:0}30%{opacity:1}70%{opacity:1}100%{transform:translateY(8px);opacity:0}', { dur: 1.45, ease: 'ease-in-out' }),
    });
  }

  /* 20. typing */
  {
    const id = 'loader-typing', K = nsk(id), P = pal('indigo');
    add({
      id: 'typing', name: 'Typing Indicator', desc: 'Chat bubble with three bouncing typing dots.',
      tags: ['typing', 'chat', 'bubble', 'message', 'dots'],
      w: 150, h: 84,
      body:
        `<path d="M46 63 L42 77 L61 63 Z" fill="${P.surface}"/>` +
        `<rect x="32" y="14" width="86" height="50" rx="23" fill="${P.surface}"/>` +
        `<path d="M46 62.5 L42.5 76 L60 62.5" fill="none" stroke="${P.secondary}" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<rect x="32" y="14" width="86" height="50" rx="23" fill="none" stroke="${P.secondary}" stroke-width="2.5"/>` +
        [0, 1, 2]
          .map((i) => `<circle class="${K.cls('d')}" cx="${56 + i * 19}" cy="39" r="6" fill="${i === 1 ? P.accent : P.primary}" style="animation-delay:calc(-${(i * 0.18).toFixed(2)}s * var(--svg-speed, 1))"/>`)
          .join(''),
      css: anim(K, 'd', '0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-7px);opacity:1}', { dur: 1.2, ease: 'ease-in-out' }),
    });
  }

  /* 21. text-dots */
  {
    const id = 'loader-text-dots', K = nsk(id), P = pal('slate');
    add({
      id: 'text-dots', name: 'Loading Text Dots', desc: 'The word "Loading" followed by animated ellipsis dots.',
      tags: ['text', 'dots', 'label', 'ellipsis'],
      w: 200, h: 60,
      body:
        T('Loading', { x: 88, y: 37, size: 21, weight: 700, fill: P.ink, anchor: 'end', spacing: 0.3 }) +
        [0, 1, 2]
          .map((i) => `<circle class="${K.cls('d')}" cx="${100 + i * 15}" cy="30" r="4.6" fill="${i === 1 ? P.accent : P.primary}" style="animation-delay:calc(-${(i * 0.2).toFixed(2)}s * var(--svg-speed, 1))"/>`)
          .join(''),
      css: anim(K, 'd', '0%,100%{transform:translateY(0);opacity:.3}40%{transform:translateY(-6px);opacity:1}', { dur: 1.1, ease: 'ease-in-out' }),
    });
  }

  /* 22. morph-check */
  {
    const id = 'loader-morph-check', K = nsk(id), P = pal(PAL({ primary: '#22C55E', deep: '#15803D', secondary: '#86EFAC', accent: '#34D399', surface: '#F0FDF4', ink: '#052E16' }));
    add({
      id: 'morph-check', name: 'Progress to Check', desc: 'A progress ring that completes and draws a check mark.',
      tags: ['check', 'success', 'progress', 'morph', 'confirm'],
      defs: baseDefs(K, P),
      body:
        `<circle cx="60" cy="60" r="32" stroke="${P.secondary}" stroke-opacity=".45" stroke-width="6"/>` +
        `<g transform="rotate(-90 60 60)"><circle class="${K.cls('draw')}" cx="60" cy="60" r="32" stroke="${K.url('grad')}" stroke-width="6" stroke-linecap="round" stroke-dasharray="201"/></g>` +
        `<path class="${K.cls('tick')}" d="M44 61 l11 11 l21 -24" fill="none" stroke="${P.deep}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="52"/>`,
      css:
        anim(K, 'draw', '0%{stroke-dashoffset:201}55%,100%{stroke-dashoffset:0}', { dur: 2.2, ease: 'ease-in-out' }) +
        anim(K, 'tick', '0%,45%{stroke-dashoffset:52}72%,100%{stroke-dashoffset:0}', { dur: 2.2, ease: 'ease-out' }),
    });
  }

  /* 23. progress-bar */
  {
    const id = 'loader-progress-bar', K = nsk(id), P = pal('indigo', { accent: '#22D3EE' });
    add({
      id: 'progress-bar', name: 'Progress Bar — Uploading', desc: 'Labelled progress bar at 68% with a gradient fill and shimmer sweep.',
      tags: ['progress', 'bar', 'percent', 'upload', 'determinate'],
      w: 320, h: 64,
      defs:
        baseDefs(K, P) +
        grad(K, 'shine', [[0, '#fff', 0], [0.5, '#fff', 0.55], [1, '#fff', 0]], 0, 0, 1, 0) +
        `<clipPath id="${K.id('clip')}"><rect x="16" y="34" width="196" height="16" rx="8"/></clipPath>`,
      body:
        T('Uploading design files…', { x: 16, y: 20, size: 13.5, weight: 600, fill: P.ink, anchor: 'start' }) +
        `<text x="304" y="20" text-anchor="end" font-family="${FONT}" font-size="14" font-weight="800" fill="${P.deep}">68%</text>` +
        `<rect x="16" y="34" width="288" height="16" rx="8" fill="${P.secondary}" opacity=".45"/>` +
        `<rect x="16" y="34" width="196" height="16" rx="8" fill="${K.url('grad')}"/>` +
        `<g clip-path="${K.url('clip')}"><g class="${K.cls('shine')}"><rect x="-40" y="30" width="46" height="24" fill="${K.url('shine')}" transform="skewX(-22)"/></g></g>` +
        `<circle cx="204" cy="42" r="5" fill="#fff" opacity=".8"/>`,
      css: anim(K, 'shine', '0%{transform:translateX(0)}60%,100%{transform:translateX(280px)}', { dur: 2.2, ease: 'ease-in-out' }),
    });
  }

  /* 24. progress-striped */
  {
    const id = 'loader-progress-striped', K = nsk(id), P = pal(PAL({ primary: '#0EA5E9', deep: '#0369A1', accent: '#22C55E', secondary: '#BAE6FD', surface: '#F0F9FF', ink: '#0C4A6E' }));
    const stripes = Array.from({ length: 18 }, (_, i) => `<rect x="${-20 + i * 24}" y="22" width="10" height="36" fill="#fff" opacity=".28" transform="skewX(-24)"/>`).join('');
    add({
      id: 'progress-striped', name: 'Striped Progress Bar', desc: 'Barber-pole striped progress bar with moving diagonal highlights.',
      tags: ['progress', 'striped', 'barberpole', 'syncing', 'bar'],
      w: 320, h: 64,
      defs: baseDefs(K, P) + `<clipPath id="${K.id('clip')}"><rect x="16" y="34" width="200" height="16" rx="8"/></clipPath>`,
      body:
        T('Syncing files…', { x: 16, y: 20, size: 13.5, weight: 600, fill: P.ink, anchor: 'start' }) +
        `<text x="304" y="20" text-anchor="end" font-family="${FONT}" font-size="14" font-weight="800" fill="${P.deep}">69%</text>` +
        `<rect x="16" y="34" width="288" height="16" rx="8" fill="${P.secondary}" opacity=".5"/>` +
        `<rect x="16" y="34" width="200" height="16" rx="8" fill="${K.url('grad')}"/>` +
        `<g clip-path="${K.url('clip')}"><g class="${K.cls('stripes')}">${stripes}</g></g>`,
      css: anim(K, 'stripes', 'to{transform:translateX(48px)}', { dur: 0.8, ease: 'linear' }),
    });
  }

  /* 25. progress-indeterminate */
  {
    const id = 'loader-progress-indeterminate', K = nsk(id), P = pal('grape');
    add({
      id: 'progress-indeterminate', name: 'Indeterminate Progress Bar', desc: 'Slim gradient bar with a sliding indeterminate segment.',
      tags: ['progress', 'indeterminate', 'slider', 'bar', 'slim'],
      w: 320, h: 56,
      defs: baseDefs(K, P) + `<clipPath id="${K.id('clip')}"><rect x="16" y="21" width="288" height="14" rx="7"/></clipPath>`,
      body:
        `<rect x="16" y="21" width="288" height="14" rx="7" fill="${P.secondary}" opacity=".45"/>` +
        `<g clip-path="${K.url('clip')}"><g class="${K.cls('slide')}"><rect x="0" y="21" width="120" height="14" rx="7" fill="${K.url('grad')}"/><rect x="106" y="21" width="14" height="14" rx="7" fill="${P.accent}"/></g></g>`,
      css: anim(K, 'slide', '0%{transform:translateX(-130px)}100%{transform:translateX(300px)}', { dur: 1.7, ease: 'ease-in-out' }),
    });
  }

  /* 26. progress-ring */
  {
    const id = 'loader-progress-ring', K = nsk(id), P = pal('indigo', { accent: '#22D3EE' });
    const c = 2 * Math.PI * 40;
    const off = c * (1 - 0.76);
    add({
      id: 'progress-ring', name: 'Circular Progress 76%', desc: 'Radial progress ring that fills to 76% with a large percentage readout.',
      tags: ['progress', 'ring', 'percent', 'circle', 'radial'],
      defs: baseDefs(K, P),
      body:
        `<circle cx="60" cy="60" r="40" stroke="${P.secondary}" stroke-opacity=".4" stroke-width="9"/>` +
        `<g transform="rotate(-90 60 60)"><circle class="${K.cls('arc')}" cx="60" cy="60" r="40" stroke="${K.url('grad')}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></g>` +
        T('76%', { x: 60, y: 67, size: 22, weight: 800, fill: P.ink }),
      css: anim(K, 'arc', `0%{stroke-dashoffset:${c.toFixed(1)}}65%,100%{stroke-dashoffset:${off.toFixed(1)}}`, { dur: 2, ease: 'ease-out' }),
    });
  }

  /* 27. progress-segments */
  {
    const id = 'loader-progress-segments', K = nsk(id), P = pal('mint');
    add({
      id: 'progress-segments', name: 'Segmented Progress', desc: 'Eight segments filling one after another in a looping wave.',
      tags: ['progress', 'segments', 'steps', 'bar', 'sequence'],
      w: 260, h: 56,
      defs: baseDefs(K, P),
      body: Array.from({ length: 8 }, (_, i) => `<rect class="${K.cls('seg')}" x="${13 + i * 30}" y="21" width="24" height="14" rx="7" fill="${K.url('grad')}" style="animation-delay:calc(${(i * 0.16).toFixed(2)}s * var(--svg-speed, 1))"/>`).join(''),
      css: anim(K, 'seg', '0%,8%{opacity:.22}32%,82%{opacity:1}100%{opacity:.22}', { dur: 2.3, ease: 'ease-in-out' }),
    });
  }

  /* 28. skeleton-card */
  {
    const id = 'loader-skeleton-card', K = nsk(id), P = pal('slate');
    add({
      id: 'skeleton-card', name: 'Skeleton Card', desc: 'Content-placeholder card with a shimmering light sweep.',
      tags: ['skeleton', 'placeholder', 'shimmer', 'card', 'content'],
      w: 300, h: 200,
      defs:
        grad(K, 'sh', [[0, '#fff', 0], [0.5, '#fff', 0.85], [1, '#fff', 0]], 0, 0, 1, 0) +
        `<clipPath id="${K.id('clip')}"><rect x="12" y="12" width="276" height="176" rx="20"/></clipPath>`,
      body:
        `<rect x="12" y="12" width="276" height="176" rx="20" fill="${P.surface}"/>` +
        `<rect x="28" y="28" width="96" height="96" rx="14" fill="${P.secondary}" opacity=".7"/>` +
        `<path d="${sparkle(76, 70, 13)}" fill="${P.primary}" opacity=".35"/><circle cx="64" cy="58" r="5" fill="${P.primary}" opacity=".25"/>` +
        `<rect x="140" y="38" width="118" height="15" rx="7.5" fill="${P.secondary}" opacity=".85"/>` +
        `<rect x="140" y="64" width="92" height="10" rx="5" fill="${P.secondary}" opacity=".6"/>` +
        `<rect x="140" y="82" width="108" height="10" rx="5" fill="${P.secondary}" opacity=".6"/>` +
        `<rect x="140" y="100" width="70" height="10" rx="5" fill="${P.secondary}" opacity=".6"/>` +
        `<rect x="28" y="142" width="180" height="12" rx="6" fill="${P.secondary}" opacity=".7"/>` +
        `<rect x="220" y="136" width="54" height="24" rx="12" fill="${P.secondary}" opacity=".9"/>` +
        `<g clip-path="${K.url('clip')}"><g class="${K.cls('shim')}"><rect x="-70" y="0" width="70" height="200" fill="${K.url('sh')}" transform="skewX(-18)"/></g></g>`,
      css: anim(K, 'shim', '0%{transform:translateX(0)}100%{transform:translateX(480px)}', { dur: 1.9, ease: 'ease-in-out' }),
    });
  }

  /* 29. skeleton-list */
  {
    const id = 'loader-skeleton-list', K = nsk(id), P = pal('slate');
    const rows = [0, 1, 2].map((i) => {
      const y = 32 + i * 40;
      return `<circle cx="44" cy="${y}" r="16" fill="${P.secondary}" opacity=".75"/><rect x="72" y="${y - 10}" width="${130 - i * 18}" height="9" rx="4.5" fill="${P.secondary}" opacity=".8"/><rect x="72" y="${y + 5}" width="${90 - i * 8}" height="7" rx="3.5" fill="${P.secondary}" opacity=".55"/>`;
    }).join('');
    add({
      id: 'skeleton-list', name: 'Skeleton List', desc: 'Three avatar list rows with placeholder text and a shimmer sweep.',
      tags: ['skeleton', 'list', 'placeholder', 'shimmer', 'rows'],
      w: 300, h: 150,
      defs:
        grad(K, 'sh', [[0, '#fff', 0], [0.5, '#fff', 0.85], [1, '#fff', 0]], 0, 0, 1, 0) +
        `<clipPath id="${K.id('clip')}"><rect x="12" y="12" width="276" height="126" rx="18"/></clipPath>`,
      body: `<rect x="12" y="12" width="276" height="126" rx="18" fill="${P.surface}"/>${rows}<g clip-path="${K.url('clip')}"><g class="${K.cls('shim')}"><rect x="-60" y="0" width="60" height="150" fill="${K.url('sh')}" transform="skewX(-18)"/></g></g>`,
      css: anim(K, 'shim', '0%{transform:translateX(0)}100%{transform:translateX(420px)}', { dur: 1.8, ease: 'ease-in-out' }),
    });
  }

  /* 30. wave */
  {
    const id = 'loader-wave', K = nsk(id), P = pal('ocean');
    const wavePath = (base, amp, end) => {
      let d = `M0 ${base} Q27.5 ${base - amp} 55 ${base}`;
      for (let x = 110; x <= end; x += 55) d += ` T${x} ${base}`;
      return d + ` V100 H0 Z`;
    };
    add({
      id: 'wave', name: 'Liquid Wave Loader', desc: 'Layered animated liquid waves rolling across a wide panel.',
      tags: ['wave', 'liquid', 'water', 'panel', 'gradient'],
      w: 220, h: 80,
      defs: grad(K, 'g1', [[0, P.primary], [1, P.secondary]], 0, 0, 1, 0) + `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="220" height="80" rx="16"/></clipPath>`,
      body:
        `<g clip-path="${K.url('clip')}"><rect x="0" y="0" width="220" height="80" fill="${P.surface}"/>` +
        `<g class="${K.cls('w2')}"><path d="${wavePath(46, -14, 660)}" fill="${P.accent}" opacity=".55"/></g>` +
        `<g class="${K.cls('w1')}"><path d="${wavePath(50, 18, 660)}" fill="${K.url('g1')}"/></g>` +
        `<g class="${K.cls('w3')}"><path d="${wavePath(60, -12, 660)}" fill="${P.deep}" opacity=".35"/></g></g>`,
      css:
        anim(K, 'w1', 'to{transform:translateX(-220px)}', { dur: 2.6, ease: 'linear' }) +
        anim(K, 'w2', 'to{transform:translateX(-220px)}', { dur: 3.8, ease: 'linear' }) +
        anim(K, 'w3', 'from{transform:translateX(-220px)}to{transform:translateX(0px)}', { dur: 3.1, ease: 'linear' }),
    });
  }

  /* 31. asterisk */
  {
    const id = 'loader-asterisk', K = nsk(id), P = pal('coral');
    add({
      id: 'asterisk', name: 'Asterisk Spinner', desc: 'Six rounded petals forming a spinning, breathing asterisk.',
      tags: ['asterisk', 'star', 'petals', 'spin'],
      defs: baseDefs(K, P),
      body:
        `<g class="${K.cls('spin')}">` +
        Array.from({ length: 6 }, (_, i) => {
          const a = (i * 60 * Math.PI) / 180;
          const x1 = 60 + Math.cos(a) * 12, y1 = 60 + Math.sin(a) * 12;
          const x2 = 60 + Math.cos(a) * 36, y2 = 60 + Math.sin(a) * 36;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${K.url('grad')}" stroke-width="10" stroke-linecap="round"/>`;
        }).join('') +
        `</g><circle cx="60" cy="60" r="6" fill="${P.accent}"/>`,
      css: anim(K, 'spin', '0%{transform:rotate(0deg) scale(.88)}50%{transform:rotate(180deg) scale(1.06)}100%{transform:rotate(360deg) scale(.88)}', { dur: 1.9, ease: 'ease-in-out', origin: '60px 60px' }),
    });
  }

  /* 32. coffee cup */
  {
    const id = 'loader-cup', K = nsk(id), P = pal('sun');
    add({
      id: 'cup', name: 'Coffee Break Cup', desc: 'A cheerful steamy cup loader for long-running tasks.',
      tags: ['cup', 'coffee', 'steam', 'cute', 'break'],
      defs: grad(K, 'grad', [[0, P.primary], [1, P.accent]], 0, 0, 0, 1),
      body:
        `<ellipse cx="58" cy="98" rx="38" ry="6" fill="${P.secondary}" opacity=".8"/>` +
        [0, 1, 2]
          .map((i) => `<g class="${K.cls('steam')}" style="animation-delay:calc(-${(i * 0.45).toFixed(2)}s * var(--svg-speed, 1))"><path d="M${46 + i * 11} 42 C ${40 + i * 11} 34 ${52 + i * 11} 30 ${46 + i * 11} 20" fill="none" stroke="${P.deep}" stroke-width="4.5" stroke-linecap="round" opacity=".6"/></g>`)
          .join('') +
        `<path d="M80 56 H88 C 102 56 104 76 86 80" fill="none" stroke="${P.deep}" stroke-width="8" stroke-linecap="round"/>` +
        `<path d="M34 48 H82 V78 C 82 89 73 96 62 96 H54 C 43 96 34 89 34 78 Z" fill="${K.url('grad')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>` +
        `<path d="M42 56 V74" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".45"/>` +
        `<circle cx="50" cy="70" r="3.6" fill="${P.ink}"/><circle cx="66" cy="70" r="3.6" fill="${P.ink}"/>` +
        `<path d="M52 78 Q58 84 64 78" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>`,
      css: anim(K, 'steam', '0%{transform:translateY(6px);opacity:0}45%{opacity:1}100%{transform:translateY(-12px);opacity:0}', { dur: 1.8, ease: 'ease-out' }),
    });
  }

  return out;
}
