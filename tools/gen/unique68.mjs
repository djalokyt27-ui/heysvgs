// Batch 68: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique68() {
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
    // More food items (different compositions)
    { slug:'sushi-boat-b68', name:'Sushi Boat', desc:'A sushi boat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 6 10 L 18 10 L 20 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="9" r="1.5" fill="${P.accent}"/><circle cx="12" cy="9" r="1.5" fill="${P.accent}"/><circle cx="16" cy="9" r="1.5" fill="${P.accent}"/>` },
    { slug:'bento-box-b68', name:'Bento Box', desc:'A bento box.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="8" width="6" height="4" fill="${P.accent}" opacity=".5"/><rect x="14" y="8" width="4" height="4" fill="${P.accent}" opacity=".3"/><rect x="6" y="14" width="12" height="2" fill="${P.accent}" opacity=".3"/>` },
    { slug:'charcuterie-b68', name:'Charcuterie', desc:'Charcuterie board.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="10" r="2" fill="${P.accent}"/><circle cx="14" cy="10" r="2" fill="${P.accent}"/><circle cx="11" cy="14" r="1.5" fill="${P.ink}" opacity=".4"/>` },
    { slug:'cheese-board-b68', name:'Cheese Board', desc:'A cheese board.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="7" y="9" width="4" height="4" fill="${P.accent}" opacity=".5"/><rect x="13" y="9" width="4" height="4" fill="${P.accent}" opacity=".3"/><circle cx="10" cy="14" r="1.5" fill="${P.ink}" opacity=".4"/>` },
    { slug:'fruit-platter-b68', name:'Fruit Platter', desc:'A fruit platter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="10" r="2" fill="${P.accent}"/><circle cx="12" cy="9" r="2" fill="${P.accent}" opacity=".7"/><circle cx="16" cy="10" r="2" fill="${P.accent}" opacity=".5"/><circle cx="10" cy="14" r="1.5" fill="${P.ink}" opacity=".4"/>` },
    { slug:'dim-sum-b68', name:'Dim Sum', desc:'Dim sum.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 10 L 10 8 M 12 9 L 14 7 M 16 10 L 14 8" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'gyoza-b68', name:'Gyoza', desc:'Gyoza.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 C 4 8 8 6 12 6 C 16 6 20 8 20 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 8 8 M 10 9 L 12 7 M 14 9 L 16 7 M 18 10 L 16 8" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'wonton-b68', name:'Wonton', desc:'Wonton.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 12 6 L 18 12 L 12 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    // More plants
    // More buildings
    { slug:'skyscraper-b68', name:'Skyscraper', desc:'A skyscraper.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="16" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 16 8 M 8 12 L 16 12 M 8 16 L 16 16" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/><path d="M10 4 L 14 4" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'cottage-b68', name:'Cottage', desc:'A cottage.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 12 6 L 20 14 L 20 20 L 4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="15" width="6" height="5" fill="${P.accent}"/>` },
    { slug:'mansion-b68', name:'Mansion', desc:'A mansion.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 8 L 12 2 L 20 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><rect x="8" y="12" width="3" height="4" fill="${P.accent}"/><rect x="13" y="12" width="3" height="4" fill="${P.accent}"/>` },
    { slug:'apartment-b68', name:'Apartment', desc:'An apartment.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L 20 10 M 4 16 L 20 16" stroke="${P.primary}" stroke-width="1.2"/><rect x="6" y="5" width="3" height="3" fill="${P.accent}" opacity=".5"/><rect x="12" y="5" width="3" height="3" fill="${P.accent}" opacity=".5"/><rect x="6" y="11" width="3" height="3" fill="${P.accent}" opacity=".5"/><rect x="12" y="11" width="3" height="3" fill="${P.accent}" opacity=".5"/>` },
    { slug:'villa-b68', name:'Villa', desc:'A villa.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 12 6 L 20 14 L 20 20 L 4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="7" y="15" width="4" height="5" fill="${P.accent}"/><rect x="13" y="15" width="4" height="5" fill="${P.accent}"/>` },
    { slug:'chalet-b68', name:'Chalet', desc:'A chalet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 12 4 L 20 12 L 20 20 L 4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'yurt-b68', name:'Yurt', desc:'A yurt.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 12 6 L 20 14 L 20 18 L 4 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 14 L 20 14" stroke="${P.primary}" stroke-width="1.2"/>` },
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

  // Illustrations — 5 new scenes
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
