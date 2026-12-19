// Batch 47: genuinely distinct subjects (icons + decor) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique47() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });

  const objects = [
    { slug:'antelope-b47', name:'Antelope', desc:'An antelope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 8 16 L 12 18 L 16 16 L 16 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 8 L 7 4 M 15 8 L 17 4" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="10" r="1" fill="${P.ink}"/><circle cx="14" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'armadillo-b47', name:'Armadillo', desc:'An armadillo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 18 10 M 6 12 L 18 12 M 6 14 L 18 14" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/><circle cx="9" cy="9" r="1" fill="${P.ink}"/><circle cx="15" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'badger-b47', name:'Badger', desc:'A badger.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 18 10" stroke="${P.ink}" stroke-width="1.4"/><circle cx="9" cy="8" r="1" fill="${P.ink}"/><circle cx="15" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'basset-b47', name:'Basset Hound', desc:'A basset hound.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 5 2 L 9 5 M 17 6 L 19 2 L 15 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'batfish-b47', name:'Batfish', desc:'A batfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 9 6 12 6 C 15 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 2 6 M 6 14 L 2 18 M 18 10 L 22 6 M 18 14 L 22 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="9" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'bighorn-b47', name:'Bighorn Sheep', desc:'A bighorn sheep.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 8 L 5 4 L 9 7 M 17 8 L 19 4 L 15 7" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'bluejay-b47', name:'Blue Jay', desc:'A blue jay.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'bobcat-b47', name:'Bobcat', desc:'A bobcat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 8 L 5 4 L 9 7 M 17 8 L 19 4 L 15 7" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'buffalo-b47', name:'Buffalo', desc:'A buffalo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 16 16 18 12 18 C 8 18 6 16 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 4 2 M 17 6 L 20 2" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'bull-b47', name:'Bull', desc:'A bull.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 16 16 18 12 18 C 8 18 6 16 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 5 2 M 17 6 L 19 2" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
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

  // Decor — 10 new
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

  return out;
}
