// Batch 70: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique70() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Create genuinely new subjects using different compositions and art styles
  const objects = [
    // Different styles of common objects (minimalist, detailed, geometric)
    { slug:'coffee-mug-minimal-b70', name:'Coffee Mug Minimal', desc:'A minimalist coffee mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H 18 V 16 C 18 18 16 19 14 19 H 8 C 6 19 6 18 6 16 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 H 20 C 22 10 22 14 20 14 H 18" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'coffee-mug-detailed-b70', name:'Coffee Mug Detailed', desc:'A detailed coffee mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H 18 V 17 C 18 19 16 20 14 20 H 8 C 6 20 6 19 6 17 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 H 20 C 22 10 22 14 20 14 H 18" fill="none" stroke="${P.primary}" stroke-width="1.6"/><g class="${K.cls('steam')}"><path d="M9 6 Q 10 3 9 1" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/></g><rect x="8" y="10" width="8" height="2" fill="${P.accent}" opacity=".2"/>` },
    { slug:'coffee-mug-geometric-b70', name:'Coffee Mug Geometric', desc:'A geometric coffee mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 18 8 L 18 16 L 6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 L 20 10 L 20 14 L 18 14" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'coffee-mug-organic-b70', name:'Coffee Mug Organic', desc:'An organic coffee mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 8 C 7 6 9 5 12 5 C 15 5 17 6 17 8 L 17 16 C 17 18 15 19 12 19 C 9 19 7 18 7 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M17 10 C 19 10 21 12 21 14 C 21 16 19 16 17 16" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    // Different house styles
    { slug:'house-modern-b70', name:'Modern House', desc:'A modern house.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="10" width="4" height="4" fill="${P.accent}" opacity=".5"/><rect x="14" y="10" width="4" height="4" fill="${P.accent}" opacity=".5"/><rect x="9" y="14" width="6" height="6" fill="${P.accent}"/>` },
    // Different tree styles
    { slug:'tree-willow-b70', name:'Willow Tree', desc:'A willow tree.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 L 12 10" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="12" cy="7" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><path d="M8 10 L 6 14 M 10 10 L 8 14 M 14 10 L 16 14 M 16 10 L 18 14" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'tree-birch-b70', name:'Birch Tree', desc:'A birch tree.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 L 12 10" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="12" cy="7" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M10 4 L 10 10 M 14 4 L 14 10" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    // Different flower styles
    // Different animal styles
    { slug:'cat-minimal-b70', name:'Cat Minimal', desc:'A minimalist cat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 6 4 L 8 6 L 10 4 L 12 6 L 14 4 L 16 6 L 18 4 L 16 8 L 16 16 C 16 18 14 19 12 19 C 10 19 8 18 8 16 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'cat-detailed-b70', name:'Cat Detailed', desc:'A detailed cat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 6 4 L 8 6 L 10 4 L 12 6 L 14 4 L 16 6 L 18 4 L 16 8 L 16 16 C 16 18 14 19 12 19 C 10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/><path d="M10 14 L 12 15 L 14 14" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'cat-geometric-b70', name:'Cat Geometric', desc:'A geometric cat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 6 4 L 10 8 L 12 4 L 14 8 L 18 4 L 16 8 L 16 16 L 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'dog-minimal-b70', name:'Dog Minimal', desc:'A minimalist dog.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 5 3 L 9 5 M 17 6 L 19 3 L 15 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'dog-detailed-b70', name:'Dog Detailed', desc:'A detailed dog.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 5 3 L 9 5 M 17 6 L 19 3 L 15 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/><path d="M10 12 L 12 13 L 14 12" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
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
