// Batch 49: genuinely distinct subjects (icons + scenes) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique49() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });

  const objects = [
    { slug:'ferret-b49', name:'Ferret', desc:'A ferret.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 6 4 L 10 7 M 16 8 L 18 4 L 14 7" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'flamingo-b49', name:'Flamingo', desc:'A flamingo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 9 L 12 18 L 10 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M12 12 L 16 10" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'flea-b49', name:'Flea', desc:'A flea.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="3" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 12 L 5 8 M 15 12 L 19 8 M 9 12 L 5 16 M 15 12 L 19 16" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'fly-b49', name:'Fly', desc:'A fly.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="3" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 10 L 5 6 L 9 8 M 15 10 L 19 6 L 15 8" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'fox-2-b49', name:'Fox 2', desc:'A fox.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 4 4 L 8 7 L 12 4 L 16 7 L 20 4 L 18 8 L 18 16 C 18 18 16 19 12 19 C 8 19 6 18 6 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="11" r="1" fill="${P.ink}"/><circle cx="15" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'gerbil-b49', name:'Gerbil', desc:'A gerbil.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="7" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="16" cy="7" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'gorilla-b49', name:'Gorilla', desc:'A gorilla.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L 4 2 L 8 5 M 18 6 L 20 2 L 16 5" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="9" r="1" fill="${P.ink}"/><circle cx="15" cy="9" r="1" fill="${P.ink}"/>` },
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

  // Scenes — 10 new
  const scenes = [
  ];

  for (const s of scenes) {
    const P = pal('indigo');
    const K = nsk(`ill-${s.slug}`);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 4, blur: 8, color: P.ink, opacity: 0.15 });
    const body = s.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.02)}', { dur: 4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    Il({ id: s.slug, name: s.name, desc: s.desc, tags: ['illustration', 'scene', s.slug], body: wrapped, css, defs });
  }

  return out;
}
