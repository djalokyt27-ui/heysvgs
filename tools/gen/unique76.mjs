// Batch 76: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique76() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Different weather icons (genuinely new compositions)
    { slug:'rain-cloud-b76', name:'Rain Cloud', desc:'Rain cloud.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 C 4 10 4 6 7 6 C 7 4 9 3 11 4 C 13 2 17 3 17 6 C 20 6 20 10 17 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g class="${K.cls('rain')}">${Array.from({length:4},(_,i)=>`<line x1="${8+i*3}" y1="12" x2="${6+i*3}" y2="18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g>` },
    { slug:'snow-cloud-b76', name:'Snow Cloud', desc:'Snow cloud.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 C 4 10 4 6 7 6 C 7 4 9 3 11 4 C 13 2 17 3 17 6 C 20 6 20 10 17 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g class="${K.cls('snow')}">${Array.from({length:4},(_,i)=>`<circle cx="${8+i*3}" cy="${14+Math.sin(i)*2}" r="1.5" fill="${P.primary}"/>`).join('')}</g>` },
    { slug:'thunder-cloud-b76', name:'Thunder Cloud', desc:'Thunder cloud.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 C 4 10 4 6 7 6 C 7 4 9 3 11 4 C 13 2 17 3 17 6 C 20 6 20 10 17 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 9 17 L 13 17 L 10 22" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'sun-cloud-b76', name:'Sun Cloud', desc:'Sun cloud.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="8" r="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 10 C 10 10 10 6 13 6 C 13 4 15 3 17 4 C 19 2 23 3 23 6 C 26 6 26 10 23 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'moon-cloud-b76', name:'Moon Cloud', desc:'Moon cloud.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M17 4 C 13 4 10 7 10 11 C 10 15 13 18 17 18 C 14 18 11 15 11 11 C 11 7 14 4 17 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 12 C 4 12 4 8 7 8 C 7 6 9 5 11 6 C 13 4 17 5 17 8 C 20 8 20 12 17 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'wind-icon-b76', name:'Wind', desc:'Wind.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 C 8 8 10 6 12 6 C 14 6 14 8 12 8 L 4 8 M 4 12 C 9 12 12 10 15 10 C 17 10 17 12 15 12 L 4 12 M 4 16 C 7 16 9 14 11 14 C 13 14 13 16 11 16 L 4 16" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g>` },
    { slug:'humidity-b76', name:'Humidity', desc:'Humidity.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 12 4 6 11 6 15 C 6 18.3 8.7 21 12 21 C 15.3 21 18 18.3 18 15 C 18 11 12 4 12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 15 L 15 15" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'pressure-b76', name:'Pressure', desc:'Pressure.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 8 M 12 16 L 12 20 M 4 12 L 8 12 M 16 12 L 20 12" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    // More medical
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
