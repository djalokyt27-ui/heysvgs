// Batch 52: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique52() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    { slug:'opossum-b52', name:'Opossum', desc:'An opossum.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 6 L 6 3 L 10 5 M 16 6 L 18 3 L 14 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'orangutan-b52', name:'Orangutan', desc:'An orangutan.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="6" r="2.5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="17" cy="6" r="2.5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'ostrich-b52', name:'Ostrich', desc:'An ostrich.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 9 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="5" r="1" fill="${P.ink}"/><circle cx="14" cy="5" r="1" fill="${P.ink}"/>` },
    { slug:'panther-b52', name:'Panther', desc:'A panther.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 10 10 M 14 8 L 16 10 M 8 14 L 10 12 M 14 14 L 16 12" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'pelican-b52', name:'Pelican', desc:'A pelican.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 10 L 20 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'pheasant-b52', name:'Pheasant', desc:'A pheasant.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 10 L 20 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'pigeon-b52', name:'Pigeon', desc:'A pigeon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'platypus-b52', name:'Platypus', desc:'A platypus.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 2 10" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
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
