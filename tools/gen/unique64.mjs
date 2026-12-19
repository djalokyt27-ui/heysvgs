// Batch 64: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique64() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // More food items
    { slug:'baguette-b64', name:'Baguette', desc:'A baguette.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 10 L 20 10 L 18 14 L 6 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 8 12 M 10 10 L 12 12 M 14 10 L 16 12" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'churro-b64', name:'Churro', desc:'A churro.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 6 8 10 16 14 12 C 18 8 20 16 20 12" stroke="${P.accent}" stroke-width="3" stroke-linecap="round" fill="none"/></g>` },
    { slug:'empanada-b64', name:'Empanada', desc:'An empanada.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 14 C 6 8 9 6 12 6 C 15 6 18 8 18 14 L 18 16 L 6 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 10 L 10 8 M 12 9 L 14 7 M 16 10 L 14 8" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'falafel-b64', name:'Falafel', desc:'Falafel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="10" r="1" fill="${P.ink}" opacity=".4"/><circle cx="14" cy="12" r="1" fill="${P.ink}" opacity=".4"/><circle cx="11" cy="14" r="1" fill="${P.ink}" opacity=".4"/>` },
    { slug:'kebab-b64', name:'Kebab', desc:'A kebab.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="12" cy="7" r="2" fill="${P.accent}"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/><circle cx="12" cy="17" r="2" fill="${P.accent}"/>` },
    { slug:'nachos-b64', name:'Nachos', desc:'Nachos.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 8 8 L 12 14 L 16 8 L 20 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'queso-b64', name:'Queso', desc:'Queso.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="8" ry="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="11" r="1" fill="${P.ink}" opacity=".4"/><circle cx="15" cy="12" r="1" fill="${P.ink}" opacity=".4"/>` },
    // More plants
    { slug:'iris-b64', name:'Iris', desc:'An iris.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 9 4 7 7 7 10 C 7 13 9 15 12 15 C 15 15 17 13 17 10 C 17 7 15 4 12 4 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 8 L 7 6 M 15 8 L 17 6" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 15 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'jasmine-b64', name:'Jasmine', desc:'Jasmine.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 8 L 7 6 M 15 8 L 17 6 M 9 12 L 7 14 M 15 12 L 17 14 M 12 7 L 12 5 M 12 13 L 12 15" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 13 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'lavender-b64', name:'Lavender', desc:'Lavender.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 L 12 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><g fill="${P.accent}"><circle cx="10" cy="8" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="10" cy="4" r="2"/><circle cx="14" cy="10" r="2"/></g>` },
    { slug:'magnolia-b64', name:'Magnolia', desc:'A magnolia.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 7 L 7 5 M 15 7 L 17 5 M 9 13 L 7 15 M 15 13 L 17 15 M 12 6 L 12 4 M 12 14 L 12 16" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'marigold-b64', name:'Marigold', desc:'A marigold.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 7 L 7 5 M 15 7 L 17 5 M 9 13 L 7 15 M 15 13 L 17 15 M 12 6 L 12 4 M 12 14 L 12 16" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'peony-b64', name:'Peony', desc:'A peony.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M8 7 L 6 5 M 16 7 L 18 5 M 8 13 L 6 15 M 16 13 L 18 15 M 12 5 L 12 3 M 12 15 L 12 17" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 15 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'poppy-b64', name:'Poppy', desc:'A poppy.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="12" cy="10" r="1.5" fill="${P.ink}"/><path d="M9 7 L 7 5 M 15 7 L 17 5 M 9 13 L 7 15 M 15 13 L 17 15" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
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
