// Batch 44: genuinely distinct subjects (icons + characters) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique44() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });

  // Icons — 25 new objects
  const objects = [
    { slug:'anchor-3-b44', name:'Anchor 3', desc:'An anchor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="2" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 18 M 8 18 C 8 14 6 14 5 16 M 16 18 C 16 14 18 14 19 16 M 7 12 L 17 12" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'award-6-b44', name:'Award 6', desc:'An award.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="9" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 13 L 7 20 L 12 17 L 17 20 L 15 13" fill="${P.primary}" opacity=".6"/>` },
    { slug:'binoculars-3-b44', name:'Binoculars 3', desc:'Binoculars.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="12" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="16" cy="12" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M10 10 L 14 10" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'book-3-b44', name:'Book 3', desc:'A book.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 6 C 8 6 5 7 4 8 L 4 19 C 5 18 8 17 12 17 C 16 17 19 18 20 19 L 20 8 C 19 7 16 6 12 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L 12 17" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'bookmark-3-b44', name:'Bookmark 3', desc:'A bookmark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 4 H 17 V 20 L 12 16 L 7 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'box-3-b44', name:'Box 3', desc:'A box.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 12 4 L 20 8 L 20 18 L 12 22 L 4 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 8 L 12 12 L 20 8 M 12 12 L 12 22" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'briefcase-3-b44', name:'Briefcase 3', desc:'A briefcase.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="9" width="16" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L 9 7 C 9 6 10 5 12 5 C 14 5 15 6 15 7 L 15 9" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M4 13 L 20 13" stroke="${P.accent}" stroke-width="1.4"/>` },
    { slug:'chart-3-b44', name:'Chart 3', desc:'A chart.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="16" width="3" height="6" fill="${P.primary}"/><rect x="9" y="12" width="3" height="10" fill="${P.primary}"/><rect x="14" y="8" width="3" height="14" fill="${P.accent}"/><rect x="19" y="14" width="3" height="8" fill="${P.primary}"/></g><path d="M3 22 L 22 22" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'chat-3-b44', name:'Chat 3', desc:'A chat bubble.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 6 C 4 4 6 3 8 3 L 16 3 C 18 3 20 4 20 6 L 20 12 C 20 14 18 15 16 15 L 9 15 L 6 18 L 6 15 C 4 15 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="9" r="1" fill="${P.accent}"/><circle cx="12" cy="9" r="1" fill="${P.accent}"/><circle cx="16" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'check-3-b44', name:'Check 3', desc:'A check mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 12 L 10.5 15.5 L 17 9" fill="none" stroke="${P.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'clock-3-b44', name:'Clock 3', desc:'A clock.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 12 7 M 12 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="1" fill="${P.accent}"/>` },
    { slug:'code-3-b44', name:'Code 3', desc:'Code brackets.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 4 12 L 8 16 M 16 8 L 20 12 L 16 16" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M13 7 L 11 17" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'coffee-3-b44', name:'Coffee 3', desc:'Coffee.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H 17 V 16 C 17 18 15 19 13 19 H 8 C 6 19 6 18 6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M17 10 H 19 C 21 10 21 14 19 14 H 17" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'compass-3-b44', name:'Compass 3', desc:'A compass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 5 L 14 11 L 12 12 L 10 11 Z" fill="${P.accent}"/><path d="M12 19 L 10 13 L 12 12 L 14 13 Z" fill="${P.primary}"/>` },
  ];
  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'object', o.slug], body: wrapped, css, defs });
  }

  // Characters — 15 new
  const chars = [
    { slug:'barber-2-b44', name:'Barber 2', desc:'A barber.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 5 L 16 5 L 15 3 L 9 3 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'bartender-2-b44', name:'Bartender 2', desc:'A bartender.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 17 6 L 16 3 L 8 3 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'beekeeper-2-b44', name:'Beekeeper 2', desc:'A beekeeper.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 5 L 18 5 L 17 2 L 7 2 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'chef-3-b44', name:'Chef 3', desc:'A chef.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L 18 6 L 16 2 L 8 2 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
  ];
  for (const c of chars) {
    const P = pal('indigo');
    const K = nsk(`char-${c.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = c.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.03)}', { dur: 2.8, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    C({ id: c.slug, name: c.name, desc: c.desc, tags: ['character', c.slug], body: wrapped, css, defs });
  }

  return out;
}
