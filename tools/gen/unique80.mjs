// Batch 80: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique80() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Different UI elements (genuinely new compositions)
    { slug:'stepper-2-b80', name:'Stepper 2', desc:'Stepper 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="20" cy="20" r="8" fill="${P.accent}"/><circle cx="60" cy="20" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><circle cx="100" cy="20" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M28 20 L 52 20 M 68 20 L 92 20" stroke="${P.primary}" stroke-width="1.4"/><text x="20" y="24" text-anchor="middle" font-size="10" fill="#fff">1</text>` },
    { slug:'timeline-2-b80', name:'Timeline 2', desc:'Timeline 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M20 4 L 20 152" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="20" cy="20" r="6" fill="${P.accent}"/><circle cx="20" cy="60" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><circle cx="20" cy="100" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><rect x="32" y="14" width="180" height="12" rx="2" fill="${P.ink}" opacity=".2"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'ui', o.slug], body: wrapped, css, defs });
  }

  return out;
}
