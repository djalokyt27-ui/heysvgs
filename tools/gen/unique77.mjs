// Batch 77: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique77() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Different geometric shapes
    { slug:'circle-b77', name:'Circle', desc:'A circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'square-b77', name:'Square', desc:'A square.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'pentagon-b77', name:'Pentagon', desc:'A pentagon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,4 20,9 17,18 7,18 4,9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'hexagon-b77', name:'Hexagon', desc:'A hexagon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,4 19,8 19,16 12,20 5,16 5,8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'octagon-b77', name:'Octagon', desc:'An octagon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="8,4 16,4 20,8 20,16 16,20 8,20 4,16 4,8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'diamond-b77', name:'Diamond', desc:'A diamond.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 20 12 L 12 20 L 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'heart-b77', name:'Heart', desc:'A heart.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 C 6 16 4 12 4 9 C 4 6 6 4 9 4 C 10.5 4 12 5 12 6.5 C 12 5 13.5 4 15 4 C 18 4 20 6 20 9 C 20 12 18 16 12 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    // Different arrows
    // Different check/x
    { slug:'check-2-b77', name:'Check 2', desc:'A check mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 10 16 L 18 8" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    // Different info/alert
    // Different navigation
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
