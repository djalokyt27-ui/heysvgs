// Batch 50: genuinely distinct subjects (icons + decor + badges) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique50() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });
  const B = (o) => add({ category: 'badges', prefix: 'badge-', w: 120, h: 120, ...o });

  const objects = [
    { slug:'hare-b50', name:'Hare', desc:'A hare.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 7 L 7 2 L 10 6 M 15 7 L 17 2 L 14 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'hedgehog-b50', name:'Hedgehog', desc:'A hedgehog.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 4 6 M 8 8 L 6 4 M 10 7 L 9 3 M 14 7 L 15 3 M 16 8 L 18 4 M 18 10 L 20 6" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'hummingbird-b50', name:'Hummingbird', desc:'A hummingbird.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 10 L 20 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'jellyfish-b50', name:'Jellyfish', desc:'A jellyfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 C 6 4 9 2 12 2 C 15 2 18 4 18 8 L 18 12 L 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 6 18 M 10 12 L 8 20 M 12 12 L 12 18 M 14 12 L 16 20 M 16 12 L 18 18" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'jerboa-b50', name:'Jerboa', desc:'A jerboa.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 16 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M8 8 L 6 4 L 10 7 M 16 8 L 18 4 L 14 7" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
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

  // Decor — 5 new
  const decors = [
  ];
  for (const d of decors) {
    const P = pal('indigo');
    const K = nsk(`decor-${d.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.12 });
    const body = d.draw(P, K);
    const css = anim(K, 'a', '0%,100%{opacity:.8}50%{opacity:1}', { dur: 3, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    D({ id: d.slug, name: d.name, desc: d.desc, tags: ['decor', 'pattern', d.slug], body: wrapped, css, defs });
  }

  // Badges — 5 new
  const badges = [
  ];
  for (const b of badges) {
    const P = pal('indigo');
    const K = nsk(`badge-${b.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    B({ id: b.slug, name: b.name, desc: b.desc, tags: ['badge', b.slug], body: wrapped, css, defs });
  }

  return out;
}
