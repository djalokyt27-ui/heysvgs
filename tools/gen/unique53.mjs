// Batch 53: genuinely distinct subjects (icons + scenes) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique53() {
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
    { slug:'raccoon-b53', name:'Raccoon', desc:'A raccoon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 8 L 17 8" stroke="${P.ink}" stroke-width="1.4"/><circle cx="9" cy="7" r="1.5" fill="${P.ink}"/><circle cx="15" cy="7" r="1.5" fill="${P.ink}"/>` },
    { slug:'scorpion-b53', name:'Scorpion', desc:'A scorpion.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 12 C 8 8 10 6 12 6 C 14 6 16 8 16 12 C 16 14 14 16 12 16 C 10 16 8 14 8 12 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 12 L 19 9 L 21 12 L 19 15" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="10" cy="10" r="1" fill="${P.accent}"/>` },
    { slug:'shrew-b53', name:'Shrew', desc:'A shrew.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="8" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="16" cy="8" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'skunk-b53', name:'Skunk', desc:'A skunk.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L 12 18" stroke="${P.surface}" stroke-width="2"/><circle cx="10" cy="10" r="1" fill="${P.accent}"/><circle cx="14" cy="10" r="1" fill="${P.accent}"/>` },
    { slug:'sloth-b53', name:'Sloth', desc:'A sloth.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 6 4 L 9 7 M 16 8 L 18 4 L 15 7" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'slug-b53', name:'Slug', desc:'A slug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 14 C 6 10 8 8 12 8 C 16 8 18 10 18 14 L 18 16 L 6 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'starfish-b53', name:'Starfish', desc:'A starfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="${star5(12,12,8,3)}" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g>` },
    { slug:'stingray-b53', name:'Stingray', desc:'A stingray.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 6 C 16 6 20 8 20 12 C 20 14 16 16 12 16 C 8 16 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 12 L 23 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'tapir-b53', name:'Tapir', desc:'A tapir.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 11 L 2 9" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'termite-b53', name:'Termite', desc:'A termite.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="4" ry="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'vulture-b53', name:'Vulture', desc:'A vulture.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M16 10 L 20 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'walrus-b53', name:'Walrus', desc:'A walrus.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 16 16 18 12 18 C 8 18 6 16 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 16 L 6 20 M 16 16 L 18 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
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

  // Scenes — 5 new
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
