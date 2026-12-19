// Batch 118: genuinely distinct real-world subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique118() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    { slug:'compass-b118', name:'Compass', desc:'Compass icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M12 5 L 14 12 L 12 19 L 10 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1"/><circle cx="12" cy="12" r="1.5" fill="${P.primary}"/></g>` },
    { slug:'map-pin-b118', name:'Map Pin', desc:'Map pin icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 2 Q 6 2 6 8 Q 6 14 12 22 Q 18 14 18 8 Q 18 2 12 2 Z" fill="${P.accent}" opacity=".7" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="8" r="3" fill="${P.surface}"/></g>` },
    { slug:'anchor-b118', name:'Anchor', desc:'Anchor icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="4" r="2" fill="${P.accent}"/><line x1="12" y1="6" x2="12" y2="18" stroke="${P.primary}" stroke-width="1.6"/><path d="M6 12 L 12 18 L 18 12" stroke="${P.primary}" stroke-width="1.6" fill="none"/><line x1="6" y1="18" x2="18" y2="18" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'lifebuoy-b118', name:'Lifebuoy', desc:'Lifebuoy icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><g fill="${P.accent}" opacity=".7"><path d="M5 5 L 8 8 M 16 5 L 19 8 M 5 19 L 8 16 M 16 19 L 19 16"/></g></g>` },
    { slug:'flag-b118', name:'Flag', desc:'Flag icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><line x1="6" y1="3" x2="6" y2="21" stroke="${P.primary}" stroke-width="1.6"/><path d="M6 4 L 18 7 L 6 10 Z" fill="${P.accent}" opacity=".7" stroke="${P.primary}" stroke-width="1.2"/></g>` },
    { slug:'trophy-b118', name:'Trophy', desc:'Trophy icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 4 L 17 4 L 16 12 Q 16 16 12 16 Q 8 16 8 12 Z" fill="${P.accent}" opacity=".7" stroke="${P.primary}" stroke-width="1.4"/><rect x="10" y="16" width="4" height="4" fill="${P.primary}"/><rect x="8" y="20" width="8" height="2" rx="1" fill="${P.primary}"/><path d="M7 6 L 4 6 L 4 9 Q 4 11 7 11 M 17 6 L 20 6 L 20 9 Q 20 11 17 11" fill="none" stroke="${P.primary}" stroke-width="1.2"/></g>` },
    { slug:'medal-b118', name:'Medal', desc:'Medal icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="14" r="6" fill="${P.accent}" opacity=".7" stroke="${P.primary}" stroke-width="1.4"/><path d="M10 4 L 8 10 L 12 8 L 16 10 L 14 4 Z" fill="${P.primary}" opacity=".6" stroke="${P.primary}" stroke-width="1.2"/><circle cx="12" cy="14" r="2" fill="${P.surface}"/></g>` },
    { slug:'crown-b118', name:'Crown', desc:'Crown icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 18 L 4 10 L 8 14 L 12 6 L 16 14 L 20 10 L 20 18 Z" fill="${P.accent}" opacity=".7" stroke="${P.primary}" stroke-width="1.4"/><rect x="4" y="18" width="16" height="3" rx="1" fill="${P.primary}"/><circle cx="12" cy="6" r="1.5" fill="${P.surface}"/></g>` },
    { slug:'shield-b118', name:'Shield', desc:'Shield icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 2 L 4 6 L 4 12 Q 4 18 12 22 Q 20 18 20 12 L 20 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M12 6 L 12 18 M 8 10 L 16 10" stroke="${P.accent}" stroke-width="1.4" opacity=".7"/></g>` },
    { slug:'sword-b118', name:'Sword', desc:'Sword icon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 2 L 14 4 L 14 16 L 12 18 L 10 16 L 10 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="8" y="16" width="8" height="2" rx="1" fill="${P.accent}"/><rect x="11" y="18" width="2" height="4" fill="${P.primary}"/></g>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 })
      + grad(K, 'tile', [[0, P.surface], [1, P.primary]], 'd')
      + grad(K, 'shine', [[0, '#FFFFFF'], [1, P.surface]], 'v');
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}"><circle cx="12" cy="12" r="11.2" fill="url(#${K.id('tile')})" stroke="var(--svg-primary, ${P.primary})" stroke-width="1" opacity=".94"/><g>${body}</g><path d="M5 6 Q 12 3 19 6" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity=".45"/></g>`;
    I({ id: o.slug, name: o.name, desc: `${o.desc} Animated 24×24 icon; retint with --svg-primary, --svg-accent, --svg-surface and --svg-ink.`, tags: ['icon', 'svg', o.name.toLowerCase(), ...o.slug.split('-').filter((w) => !/^b\d+$/.test(w))], body: wrapped, css, defs });
  }

  return out;
}
