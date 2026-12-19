// Batch 61: genuinely distinct subjects (weather + space + symbols) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique61() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Weather
    { slug:'rain-b61', name:'Rain', desc:'Rain.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g class="${K.cls('rain')}">${Array.from({length:8},(_,i)=>`<line x1="${4+i*3}" y1="4" x2="${2+i*3}" y2="12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g></g><path d="M4 4 L 20 4" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'snow-b61', name:'Snow', desc:'Snow.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g class="${K.cls('snow')}">${Array.from({length:6},(_,i)=>`<circle cx="${4+i*4}" cy="${6+Math.sin(i)*3}" r="1.5" fill="${P.primary}"/>`).join('')}</g></g><path d="M4 4 L 20 4" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'thunder-b61', name:'Thunder', desc:'Thunder.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M13 3 L 5 13 L 11 13 L 10 21 L 19 10 L 13 10 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g>` },
    { slug:'hail-b61', name:'Hail', desc:'Hail.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g class="${K.cls('hail')}">${Array.from({length:6},(_,i)=>`<circle cx="${4+i*4}" cy="${6+Math.sin(i)*3}" r="2" fill="${P.primary}"/>`).join('')}</g></g><path d="M4 4 L 20 4" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'fog-b61', name:'Fog', desc:'Fog.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g class="${K.cls('fog')}">${Array.from({length:4},(_,i)=>`<line x1="4" y1="${6+i*4}" x2="20" y2="${6+i*4}" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>`).join('')}</g></g>` },
    { slug:'hurricane-b61', name:'Hurricane', desc:'A hurricane.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 8 4 4 8 4 12 C 4 16 8 20 12 20 C 16 20 20 16 20 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="12" cy="12" r="3" fill="${P.accent}"/>` },
    { slug:'blizzard-b61', name:'Blizzard', desc:'A blizzard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><g class="${K.cls('blizzard')}">${Array.from({length:12},(_,i)=>`<circle cx="${2+i*2}" cy="${4+Math.sin(i)*8}" r="1.5" fill="${P.primary}"/>`).join('')}</g></g>` },
    { slug:'rainbow-b61', name:'Rainbow', desc:'A rainbow.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 18 C 4 10 8 4 12 4 C 16 4 20 10 20 18" stroke="${P.accent}" stroke-width="2" fill="none" stroke-linecap="round"/></g><path d="M6 18 C 6 12 9 7 12 7 C 15 7 18 12 18 18" stroke="${P.primary}" stroke-width="1.4" fill="none" stroke-linecap="round"/>` },
    { slug:'drought-b61', name:'Drought', desc:'Drought.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 3 L 12 5 M 12 19 L 12 21 M 3 12 L 5 12 M 19 12 L 21 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    // Space
    { slug:'comet-b61', name:'Comet', desc:'A comet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="18" cy="8" r="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M15 8 L 4 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M15 8 L 6 14 M 15 8 L 8 12" stroke="${P.primary}" stroke-width="1" opacity=".4" stroke-linecap="round"/>` },
    { slug:'asteroid-b61', name:'Asteroid', desc:'An asteroid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 16 6 L 20 12 L 16 18 L 8 20 L 4 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'nebula-b61', name:'Nebula', desc:'A nebula.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" opacity=".4" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="10" cy="10" r="3" fill="${P.primary}" opacity=".3"/><circle cx="14" cy="14" r="2" fill="${P.primary}" opacity=".3"/>` },
    { slug:'galaxy-b61', name:'Galaxy', desc:'A galaxy.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="4" fill="${P.accent}" opacity=".4" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="12" cy="12" r="2" fill="${P.primary}"/>` },
    { slug:'meteor-b61', name:'Meteor', desc:'A meteor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 18 8" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="18" cy="8" r="2" fill="${P.accent}"/><path d="M4 20 L 8 16 M 4 20 L 6 14" stroke="${P.primary}" stroke-width="1" opacity=".4" stroke-linecap="round"/>` },
    { slug:'ufo-b61', name:'UFO', desc:'A UFO.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="9" ry="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 C 8 8 10 6 12 6 C 14 6 16 8 16 12" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    // Symbols
    { slug:'pi-b61', name:'Pi', desc:'Pi symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 18 8 M 8 8 L 8 18 M 16 8 L 16 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'infinity-b61', name:'Infinity', desc:'Infinity symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 9 8 12 12 C 15 16 18 16 18 12 C 18 8 15 8 12 12 C 9 16 6 16 6 12 Z" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g>` },
    { slug:'sum-b61', name:'Sum', desc:'Sum symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M18 4 L 6 4 L 12 12 L 6 20 L 18 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` },
    { slug:'omega-b61', name:'Omega', desc:'Omega symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 C 6 4 9 3 12 3 C 15 3 18 4 18 8 L 18 14 C 18 16 16 18 14 18 L 10 18 C 8 18 6 16 6 14 Z" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M10 18 L 10 20 M 14 18 L 14 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'delta-b61', name:'Delta', desc:'Delta symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 20 20 L 4 20 Z" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'lambda-b61', name:'Lambda', desc:'Lambda symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 20 L 12 4 L 18 20 M 9 12 L 15 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` },
    { slug:'mu-b61', name:'Mu', desc:'Mu symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 16 C 6 18 8 20 10 20 L 12 20 L 12 4 M 12 8 L 18 8 L 18 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` },
    { slug:'theta-b61', name:'Theta', desc:'Theta symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="6" ry="8" fill="none" stroke="${P.primary}" stroke-width="2"/></g><path d="M6 12 L 18 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'phi-b61', name:'Phi', desc:'Phi symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="none" stroke="${P.primary}" stroke-width="2"/></g><path d="M12 2 L 12 22" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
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
