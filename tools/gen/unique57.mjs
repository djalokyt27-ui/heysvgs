// Batch 57: genuinely distinct subjects (sports + music + tools) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique57() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Sports equipment
    { slug:'baseball-b57', name:'Baseball', desc:'A baseball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 8 C 7 10 7 14 5 16 M 19 8 C 17 10 17 14 19 16" stroke="${P.accent}" stroke-width="1.2" fill="none"/>` },
    { slug:'basketball-b57', name:'Basketball', desc:'A basketball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12 M 12 4 L 12 20" stroke="${P.ink}" stroke-width="1" opacity=".4"/>` },
    { slug:'football-b57', name:'Football', desc:'A football.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="6" ry="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 20 M 8 8 L 16 8 M 8 16 L 16 16" stroke="${P.ink}" stroke-width="1" opacity=".4"/>` },
    { slug:'tennis-ball-b57', name:'Tennis Ball', desc:'A tennis ball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 C 8 8 16 8 20 12 M 4 12 C 8 16 16 16 20 12" stroke="${P.ink}" stroke-width="1" opacity=".4" fill="none"/>` },
    { slug:'volleyball-b57', name:'Volleyball', desc:'A volleyball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12 M 12 4 L 12 20 M 6 6 L 18 18" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'golf-ball-b57', name:'Golf Ball', desc:'A golf ball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.primary}" opacity=".3"><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/></g>` },
    { slug:'hockey-puck-b57', name:'Hockey Puck', desc:'A hockey puck.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="8" ry="4" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'cricket-bat-b57', name:'Cricket Bat', desc:'A cricket bat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 16 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'tennis-racket-b57', name:'Tennis Racket', desc:'A tennis racket.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="8" rx="5" ry="6" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M8 5 L 16 5 M 8 8 L 16 8 M 8 11 L 16 11" stroke="${P.primary}" stroke-width="0.6" opacity=".4"/>` },
    { slug:'golf-club-b57', name:'Golf Club', desc:'A golf club.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M10 18 L 14 18 L 13 20 L 11 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/>` },
    // Musical instruments
    { slug:'saxophone-b57', name:'Saxophone', desc:'A saxophone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 6 6 12 8 16 L 12 20 L 16 16 C 18 12 18 6 16 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/><circle cx="10" cy="12" r="1" fill="${P.accent}"/><circle cx="14" cy="12" r="1" fill="${P.accent}"/>` },
    { slug:'clarinet-b57', name:'Clarinet', desc:'A clarinet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="10" y="4" width="4" height="16" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="7" r="1" fill="${P.accent}"/><circle cx="12" cy="10" r="1" fill="${P.accent}"/><circle cx="12" cy="13" r="1" fill="${P.accent}"/><circle cx="12" cy="16" r="1" fill="${P.accent}"/>` },
    { slug:'flute-2-b57', name:'Flute 2', desc:'A flute.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 18 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="9" cy="12" r="1" fill="${P.accent}"/><circle cx="12" cy="12" r="1" fill="${P.accent}"/><circle cx="15" cy="12" r="1" fill="${P.accent}"/>` },
    { slug:'harp-2-b57', name:'Harp 2', desc:'A harp.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 8 6 16 8 20 L 16 20 C 14 16 14 8 16 4 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 8 L 14 8 M 10 12 L 14 12 M 10 16 L 14 16" stroke="${P.primary}" stroke-width="0.8"/>` },
    { slug:'accordion-2-b57', name:'Accordion 2', desc:'An accordion.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 18 10 M 6 12 L 18 12 M 6 14 L 18 14" stroke="${P.accent}" stroke-width="0.8"/>` },
    { slug:'banjo-b57', name:'Banjo', desc:'A banjo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L 12 2" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M10 10 L 14 10 M 10 12 L 14 12 M 10 14 L 14 14" stroke="${P.primary}" stroke-width="0.6" opacity=".4"/>` },
    // Tools
    { slug:'chainsaw-b57', name:'Chainsaw', desc:'A chainsaw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L 20 10 M 4 12 L 20 12" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/><path d="M20 10 L 22 8 L 22 14 L 20 12" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'chisel-2-b57', name:'Chisel 2', desc:'A chisel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 16 L 6 20 L 10 20 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'circular-saw-b57', name:'Circular Saw', desc:'A circular saw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="2"/></g><circle cx="12" cy="12" r="3" fill="${P.accent}"/><path d="M12 4 L 12 2 M 20 12 L 22 12 M 12 20 L 12 22 M 4 12 L 2 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'clamp-b57', name:'Clamp', desc:'A clamp.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 18 L 4 18 M 16 4 L 16 18 L 20 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 10 L 16 10" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'drill-b57', name:'Drill', desc:'A drill.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M10 20 L 14 20" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'hammer-3-b57', name:'Hammer 3', desc:'A hammer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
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
