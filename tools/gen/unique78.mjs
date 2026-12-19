// Batch 78: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique78() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // More distinct subjects - focus on genuinely new compositions
    { slug:'abstract-1-b78', name:'Abstract 1', desc:'Abstract shape 1.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="8" r="4" fill="${P.primary}" opacity=".6"/><rect x="12" y="12" width="8" height="8" fill="${P.accent}" opacity=".5" transform="rotate(15 16 16)"/></g>` },
    { slug:'abstract-2-b78', name:'Abstract 2', desc:'Abstract shape 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 6 8 2 12 2 C 16 2 20 6 20 12 C 20 18 16 22 12 22 C 8 22 4 18 4 12 Z" fill="${P.accent}" opacity=".4" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'abstract-3-b78', name:'Abstract 3', desc:'Abstract shape 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 20 12 L 12 20 L 4 12 Z" fill="${P.primary}" opacity=".3" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="3" fill="${P.accent}"/>` },
    // More geometric patterns
    { slug:'pattern-1-b78', name:'Pattern 1', desc:'Pattern 1.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g>${Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>`<rect x="${c*6}" y="${r*6}" width="5" height="5" fill="${(r+c)%2===0 ? P.primary : P.accent}" opacity=".4"/>`).join('')).join('')}</g></g>` },
    // More UI elements
    { slug:'avatar-group-b78', name:'Avatar Group', desc:'Avatar group.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="16" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'badge-group-b78', name:'Badge Group', desc:'Badge group.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="8" height="8" rx="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><rect x="12" y="8" width="8" height="8" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'chip-group-b78', name:'Chip Group', desc:'Chip group.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="2" y="8" width="8" height="8" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="10" y="8" width="8" height="8" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="18" y="8" width="4" height="8" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'tag-group-b78', name:'Tag Group', desc:'Tag group.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="6" height="8" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><rect x="12" y="8" width="6" height="8" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'tooltip-2-b78', name:'Tooltip 2', desc:'Tooltip.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="8" rx="2" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 12 L 8 14 L 12 14 Z" fill="${P.ink}"/>` },
    // More arrows and navigation
    { slug:'arrow-circle-up-b78', name:'Arrow Circle Up', desc:'Arrow circle up.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 16 L 12 8 M 8 12 L 12 8 L 16 12" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'arrow-circle-down-b78', name:'Arrow Circle Down', desc:'Arrow circle down.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 16 M 8 12 L 12 16 L 16 12" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'arrow-circle-left-b78', name:'Arrow Circle Left', desc:'Arrow circle left.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 12 L 8 12 M 12 8 L 8 12 L 12 16" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'arrow-circle-right-b78', name:'Arrow Circle Right', desc:'Arrow circle right.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 16 12 M 12 8 L 16 12 L 12 16" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    // More shapes
    { slug:'trapezoid-b78', name:'Trapezoid', desc:'A trapezoid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 6 L 18 6 L 20 18 L 4 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'parallelogram-b78', name:'Parallelogram', desc:'A parallelogram.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 6 L 18 6 L 22 18 L 10 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', o.slug], body: wrapped, css, defs });
  }

  return out;
}
