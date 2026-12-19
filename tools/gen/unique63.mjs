// Batch 63: genuinely distinct subjects (food + plants + vehicles + buildings) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique63() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Food from different cuisines
    { slug:'paella-b63', name:'Paella', desc:'Paella.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="11" r="1" fill="${P.ink}"/><circle cx="12" cy="12" r="1" fill="${P.ink}"/><circle cx="16" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'pho-b63', name:'Pho', desc:'Pho.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="8" ry="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 C 8 8 10 12 12 10 C 14 8 16 12 18 10" stroke="${P.accent}" stroke-width="1.2" fill="none"/>` },
    { slug:'curry-b63', name:'Curry', desc:'Curry.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="8" ry="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="11" r="1.5" fill="${P.ink}" opacity=".4"/><circle cx="15" cy="12" r="1.5" fill="${P.ink}" opacity=".4"/>` },
    { slug:'bibimbap-b63', name:'Bibimbap', desc:'Bibimbap.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="8" ry="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="10" r="2" fill="${P.accent}"/><circle cx="8" cy="12" r="1.5" fill="${P.ink}" opacity=".5"/><circle cx="16" cy="12" r="1.5" fill="${P.ink}" opacity=".5"/>` },
    { slug:'enchilada-b63', name:'Enchilada', desc:'Enchilada.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 20 12 L 18 16 L 6 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 12 L 6 10 C 6 8 8 7 10 7 L 14 7 C 16 7 18 8 18 10 L 18 12" stroke="${P.primary}" stroke-width="1.4" fill="none"/>` },
    { slug:'burrito-b63', name:'Burrito', desc:'Burrito.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L 6 14 L 18 14 L 18 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 C 4 10 4 14 6 14 M 18 10 C 20 10 20 14 18 14" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'quesadilla-b63', name:'Quesadilla', desc:'Quesadilla.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 12 6 L 20 12 L 12 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 12 8 L 16 12" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    // Plants
    { slug:'bamboo-b63', name:'Bamboo', desc:'Bamboo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="10" y="4" width="4" height="16" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M8 8 L 14 8 M 8 12 L 14 12 M 8 16 L 14 16" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'bonsai-b63', name:'Bonsai', desc:'Bonsai.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 L 12 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="12" cy="8" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'clover-b63', name:'Clover', desc:'A clover.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 12 C 8 8 8 4 12 4 C 16 4 16 8 12 12 C 8 12 4 12 4 8 C 4 4 8 4 12 8 C 16 4 20 4 20 8 C 20 12 16 12 12 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 12 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'daisy-b63', name:'Daisy', desc:'A daisy.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 8 L 7 6 M 15 8 L 17 6 M 9 12 L 7 14 M 15 12 L 17 14 M 12 7 L 12 5 M 12 13 L 12 15" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/><path d="M12 13 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    // Vehicles
    { slug:'bicycle-2-b63', name:'Bicycle 2', desc:'A bicycle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="7" cy="16" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="16" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 16 L 12 10 L 17 16 M 12 10 L 12 6" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'car-2-b63', name:'Car 2', desc:'A car.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 L 4 18 L 20 18 L 20 14 L 18 10 L 6 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="18" r="2" fill="${P.ink}"/><circle cx="17" cy="18" r="2" fill="${P.ink}"/>` },
    { slug:'bus-2-b63', name:'Bus 2', desc:'A bus.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="8" width="12" height="6" fill="${P.accent}" opacity=".3"/><circle cx="7" cy="19" r="2" fill="${P.ink}"/><circle cx="17" cy="19" r="2" fill="${P.ink}"/>` },
    { slug:'truck-2-b63', name:'Truck 2', desc:'A truck.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="3" y="9" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M15 11 L 19 11 L 21 14 L 21 17 L 15 17 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="17" r="2" fill="${P.ink}"/><circle cx="18" cy="17" r="2" fill="${P.ink}"/>` },
    { slug:'helicopter-2-b63', name:'Helicopter 2', desc:'A helicopter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 20 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><rect x="8" y="8" width="8" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M12 14 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="19" r="1.5" fill="${P.ink}"/>` },
    // Buildings
    { slug:'house-3-b63', name:'House 3', desc:'A house.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 11 L 12 4 L 20 11 L 20 20 L 4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="13" width="6" height="7" fill="${P.accent}"/>` },
    { slug:'castle-2-b63', name:'Castle 2', desc:'A castle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 18 L 4 10 L 8 10 L 8 6 L 12 6 L 12 10 L 16 10 L 16 6 L 20 6 L 20 10 L 20 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="10" y="14" width="4" height="4" fill="${P.ink}"/>` },
    { slug:'lighthouse-2-b63', name:'Lighthouse 2', desc:'A lighthouse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 16 20 L 8 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="8" r="2" fill="${P.accent}"/>` },
    { slug:'church-2-b63', name:'Church 2', desc:'A church.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 20 L 6 10 L 12 4 L 18 10 L 18 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 0" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M10 0 L 14 0" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'mosque-2-b63', name:'Mosque 2', desc:'A mosque.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 20 L 6 12 L 12 6 L 18 12 L 18 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L 12 2" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="2" r="1.5" fill="${P.accent}"/>` },
    { slug:'temple-2-b63', name:'Temple 2', desc:'A temple.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 4 12 L 12 4 L 20 12 L 20 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 0" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'pagoda-3-b63', name:'Pagoda 3', desc:'A pagoda.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M18 8 L 22 8 L 20 6 Z" fill="${P.primary}" opacity=".7"/><rect x="17" y="8" width="6" height="4" fill="${P.primary}" opacity=".6"/><rect x="16" y="12" width="8" height="4" fill="${P.primary}" opacity=".5"/><rect x="15" y="16" width="10" height="4" fill="${P.primary}" opacity=".4"/></g>` },
    { slug:'pyramid-3-b63', name:'Pyramid 3', desc:'A pyramid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 4 18 L 20 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'igloo-b63', name:'Igloo', desc:'An igloo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 18 L 4 12 C 4 6 8 4 12 4 C 16 4 20 6 20 12 L 20 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 18 L 10 14 L 14 14 L 14 18" stroke="${P.primary}" stroke-width="1.2"/>` },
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
