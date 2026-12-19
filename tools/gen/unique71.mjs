// Batch 71: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique71() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Create genuinely new subjects using different compositions
  const objects = [
    // Different arrow types
    { slug:'arrow-up-b71', name:'Arrow Up', desc:'Arrow up.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20 M 7 9 L 12 4 L 17 9" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-down-b71', name:'Arrow Down', desc:'Arrow down.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20 M 7 15 L 12 20 L 17 15" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-left-b71', name:'Arrow Left', desc:'Arrow left.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M20 12 L 4 12 M 9 7 L 4 12 L 9 17" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-right-b71', name:'Arrow Right', desc:'Arrow right.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 20 12 M 15 7 L 20 12 L 15 17" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-up-right-b71', name:'Arrow Up Right', desc:'Arrow up right.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 20 4 M 14 4 L 20 4 L 20 10" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-down-right-b71', name:'Arrow Down Right', desc:'Arrow down right.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 20 20 M 20 14 L 20 20 L 14 20" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-up-left-b71', name:'Arrow Up Left', desc:'Arrow up left.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M20 20 L 4 4 M 4 10 L 4 4 L 10 4" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'arrow-down-left-b71', name:'Arrow Down Left', desc:'Arrow down left.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M20 4 L 4 20 M 4 14 L 4 20 L 10 20" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    // Different chevron types
    { slug:'chevron-up-b71', name:'Chevron Up', desc:'Chevron up.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 15 L 12 9 L 18 15" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'chevron-down-b71', name:'Chevron Down', desc:'Chevron down.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 9 L 12 15 L 18 9" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'chevron-left-b71', name:'Chevron Left', desc:'Chevron left.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M15 6 L 9 12 L 15 18" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'chevron-right-b71', name:'Chevron Right', desc:'Chevron right.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M9 6 L 15 12 L 9 18" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    // Different plus/minus
    { slug:'plus-circle-b71', name:'Plus Circle', desc:'Plus in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 7 L 12 17 M 7 12 L 17 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'minus-circle-b71', name:'Minus Circle', desc:'Minus in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 12 L 17 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'x-circle-b71', name:'X Circle', desc:'X in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 16 16 M 16 8 L 8 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    // Different alert types
    { slug:'alert-circle-b71', name:'Alert Circle', desc:'Alert in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 7 L 12 13" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="1" fill="${P.accent}"/>` },
    { slug:'info-circle-b71', name:'Info Circle', desc:'Info in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="8" r="1" fill="${P.primary}"/><path d="M12 11 L 12 17" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round"/>` },
    { slug:'help-circle-b71', name:'Help Circle', desc:'Help in circle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 C 9 7 10 6 12 6 C 14 6 15 7 15 9 C 15 11 13 12 12 13 L 12 14" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="12" cy="17" r="1" fill="${P.primary}"/>` },
    // Different navigation
    { slug:'settings-b71', name:'Settings', desc:'Settings.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="3" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 7 M 12 17 L 12 20 M 4 12 L 7 12 M 17 12 L 20 12 M 6.3 6.3 L 8.5 8.5 M 15.5 15.5 L 17.7 17.7 M 6.3 17.7 L 8.5 15.5 M 15.5 8.5 L 17.7 6.3" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'user-b71', name:'User', desc:'A user.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 20 C 4 16 8 14 12 14 C 16 14 20 16 20 20" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'users-b71', name:'Users', desc:'Users.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="9" cy="8" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="16" cy="9" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4" opacity=".7"/><path d="M4 19 C 4 16 6.5 14 9 14 C 11.5 14 14 16 14 19 M 13 19 C 13 17 15 15.5 17 15.5 C 19 15.5 21 17 21 19" fill="none" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'menu-b71', name:'Menu', desc:'Menu.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 7 L 20 7 M 4 12 L 20 12 M 4 17 L 20 17" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g>` },
    { slug:'filter-b71', name:'Filter', desc:'A filter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 5 L 20 5 L 13 13 L 13 18 L 11 19 L 11 13 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'sort-b71', name:'Sort', desc:'Sort.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 L 8 18 M 6 8 L 8 6 L 10 8 M 16 6 L 16 18 M 14 16 L 16 18 L 18 16" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'refresh-b71', name:'Refresh', desc:'Refresh.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M18 8 C 16 5 13 4 10 5 C 7 6 5 8.5 5 12 C 5 15.5 8 18 12 18 C 14.5 18 16.5 16.5 17.5 14.5" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round"/></g><path d="M18 4 L 18 8 L 14 8" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.2" fill="${P.accent}"/>` },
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
