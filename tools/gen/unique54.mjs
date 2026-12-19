// Batch 54: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique54() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    { slug:'alligator-b54', name:'Alligator', desc:'An alligator.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 6 C 16 6 20 8 20 12 C 20 14 18 16 12 16 C 6 16 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 12 L 22 8 L 22 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="8" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'alpaca-b54', name:'Alpaca', desc:'An alpaca.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 15 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'anaconda-b54', name:'Anaconda', desc:'An anaconda.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 8 C 16 10 18 6 20 8" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><circle cx="20" cy="8" r="1.5" fill="${P.ink}"/>` },
    { slug:'angelfish-b54', name:'Angelfish', desc:'An angelfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 9 6 12 6 C 15 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 2 6 M 6 14 L 2 18 M 18 10 L 22 6 M 18 14 L 22 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'cat-2-b54', name:'Cat 2', desc:'A cat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 6 4 L 8 6 L 10 4 L 12 6 L 14 4 L 16 6 L 18 4 L 16 8 L 16 16 C 16 18 14 19 12 19 C 10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'animal', o.slug], body: wrapped, css, defs });
  }

  return out;
}
