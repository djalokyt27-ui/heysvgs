// Batch 48: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique48() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const items = [
    { slug:'capybara-b48', name:'Capybara', desc:'A capybara.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/><path d="M10 14 L 14 14" stroke="${P.ink}" stroke-width="1" opacity=".4"/>` },
    { slug:'cassowary-b48', name:'Cassowary', desc:'A cassowary.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 6 L 6 3 L 10 5" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'centipede-b48', name:'Centipede', desc:'A centipede.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 6 8 10 16 14 12 C 18 8 20 16 22 12" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="4" cy="12" r="1.5" fill="${P.accent}"/>` },
    { slug:'chameleon-b48', name:'Chameleon', desc:'A chameleon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 9 6 12 6 C 15 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 12 L 21 9 L 21 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'chinchilla-b48', name:'Chinchilla', desc:'A chinchilla.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="7" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="16" cy="7" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'clownfish-b48', name:'Clownfish', desc:'A clownfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 6 C 16 6 20 8 20 12 C 20 14 18 16 12 16 C 6 16 4 14 4 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 12 L 22 8 L 22 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><rect x="9" y="9" width="2" height="6" fill="${P.surface}" opacity=".5"/><rect x="13" y="9" width="2" height="6" fill="${P.surface}" opacity=".5"/>` },
    { slug:'cockatoo-b48', name:'Cockatoo', desc:'A cockatoo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 2" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
  ];

  for (const o of items) {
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
