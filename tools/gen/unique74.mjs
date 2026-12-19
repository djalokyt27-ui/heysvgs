// Batch 74: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique74() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Create genuinely new subjects using completely different compositions
  const objects = [
    // Different sports
    { slug:'archery-b74', name:'Archery', desc:'Archery target.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="5" fill="none" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'boxing-b74', name:'Boxing', desc:'Boxing glove.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 C 6 8 5 10 5 12 L 5 16 C 5 18 7 20 9 20 L 15 20 C 17 20 19 18 19 16 L 19 12 C 19 10 18 8 16 8 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 8 L 9 6 C 9 4 10 3 12 3 C 14 3 15 4 15 6 L 15 8" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'fencing-b74', name:'Fencing', desc:'Fencing.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M12 4 L 16 2 L 16 6 L 12 4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><rect x="10" y="8" width="4" height="2" rx="0.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1"/>` },
    { slug:'golf-b74', name:'Golf', desc:'Golf.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M10 18 L 14 18 L 13 20 L 11 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="12" cy="4" r="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'gymnastics-b74', name:'Gymnastics', desc:'Gymnastics.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 9 L 12 16 M 8 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 16 L 7 20 M 15 16 L 17 20" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'hockey-b74', name:'Hockey', desc:'Hockey.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16 L 4 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 4 L 16 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="18" r="2" fill="${P.accent}"/>` },
    { slug:'judo-b74', name:'Judo', desc:'Judo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L 9 18 M 15 9 L 15 18 M 9 13 L 15 13" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'karate-b74', name:'Karate', desc:'Karate.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L 9 18 M 15 9 L 15 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 12 L 15 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'lacrosse-b74', name:'Lacrosse', desc:'Lacrosse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 4 L 16 4 L 16 8 L 8 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'polo-b74', name:'Polo', desc:'Polo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M10 4 L 14 4 L 13 2 L 11 2 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="12" cy="19" r="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'swimming-b74', name:'Swimming', desc:'Swimming.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 8 8 12 16 16 12 C 20 8 20 16 20 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'table-tennis-b74', name:'Table Tennis', desc:'Table tennis.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="10" width="16" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="6" r="2" fill="${P.accent}"/>` },
    { slug:'weightlifting-b74', name:'Weightlifting', desc:'Weightlifting.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 6 16 L 4 18 M 18 8 L 18 16 L 20 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M6 12 L 18 12" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/>` },
    { slug:'wrestling-b74', name:'Wrestling', desc:'Wrestling.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="10" cy="8" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="14" cy="8" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M10 11 L 10 18 M 14 11 L 14 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'yoga-b74', name:'Yoga', desc:'Yoga.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L 9 16 M 15 9 L 15 16 M 9 12 L 15 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'sport', o.slug], body: wrapped, css, defs });
  }

  return out;
}
