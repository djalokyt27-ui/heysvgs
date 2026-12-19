// Batch 84: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique84() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // More genuinely new subjects - different compositions
    // More icons (genuinely new)
    { slug:'database-4-b84', name:'Database 4', desc:'A database.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="6" rx="7" ry="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 6 L 5 18 C 5 19.4 8.1 20.5 12 20.5 C 15.9 20.5 19 19.4 19 18 L 19 6" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'delete-4-b84', name:'Delete 4', desc:'Delete.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 7 L 19 7 M 9 7 L 9 5 C 9 4 10 4 12 4 C 14 4 15 4 15 5 L 15 7 M 7 7 L 8 19 C 8 20 9 20 10 20 L 14 20 C 15 20 16 20 16 19 L 17 7" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'download-4-b84', name:'Download 4', desc:'Download.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 16 M 7 11 L 12 16 L 17 11" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M5 19 L 19 19" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'droplet-4-b84', name:'Droplet 4', desc:'A droplet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 12 4 6 11 6 15 C 6 18.3 8.7 21 12 21 C 15.3 21 18 18.3 18 15 C 18 11 12 4 12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><ellipse cx="9" cy="15" rx="1.5" ry="2.5" fill="#fff" opacity=".6"/>` },
    { slug:'edit-4-b84', name:'Edit 4', desc:'Edit.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 6 15 L 15 6 L 18 9 L 9 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M15 6 L 18 3 L 21 6 L 18 9 Z" fill="${P.accent}"/>` },
    { slug:'external-4-b84', name:'External 4', desc:'External.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M13 4 L 20 4 L 20 11" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M20 4 L 11 13" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M4 8 L 4 20 L 16 20 L 16 13" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'eye-4-b84', name:'Eye 4', desc:'An eye.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M3 12 C 6 7 9 5 12 5 C 15 5 18 7 21 12 C 18 17 15 19 12 19 C 9 19 6 17 3 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="3" fill="${P.accent}"/><circle cx="12" cy="12" r="1.2" fill="${P.ink}"/>` },
    { slug:'feather-4-b84', name:'Feather 4', desc:'A feather.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 18 6 C 19 5 20 5 20 6 L 6 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M6 20 L 10 16 M 8 18 L 12 14 M 10 16 L 14 12" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'file-4-b84', name:'File 4', desc:'A file.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 14 4 L 18 8 L 18 20 L 6 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M14 4 L 14 8 L 18 8" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'flag-4-b84', name:'Flag 4', desc:'A flag.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M6 4 L 18 7 L 6 11 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'flashlight-4-b84', name:'Flashlight 4', desc:'A flashlight.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="9" y="4" width="6" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 14 L 7 20 L 17 20 L 15 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="8" r="1.5" fill="${P.ink}"/>` },
    { slug:'folder-4-b84', name:'Folder 4', desc:'A folder.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 4 19 C 4 20 5 20 6 20 L 18 20 C 19 20 20 20 20 19 L 20 10 C 20 9 19 8 18 8 L 12 8 L 10 6 L 6 6 C 5 6 4 7 4 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'gamepad-4-b84', name:'Gamepad 4', desc:'A gamepad.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 10 C 5 8 7 7 9 7 L 15 7 C 17 7 19 8 19 10 L 19 15 C 19 17 17 18 15 18 L 9 18 C 7 18 5 17 5 15 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="12" r="1.2" fill="${P.ink}"/><circle cx="16" cy="11" r="1.2" fill="${P.accent}"/><circle cx="16" cy="14" r="1.2" fill="${P.accent}"/>` },
    { slug:'gem-4-b84', name:'Gem 4', desc:'A gem.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 19 9 L 16 20 L 8 20 L 5 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 9 L 19 9 M 8 20 L 12 4 L 16 20" stroke="${P.primary}" stroke-width="1" opacity=".6"/>` },
    { slug:'globe-4-b84', name:'Globe 4', desc:'A globe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M3 12 L 21 12 M 12 3 C 9 7 9 17 12 21 C 15 17 15 7 12 3" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'graduation-4-b84', name:'Graduation 4', desc:'Graduation.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 10 L 12 6 L 20 10 L 12 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 8 16 C 8 17 10 18 12 18 C 14 18 16 17 16 16 L 16 12" fill="none" stroke="${P.primary}" stroke-width="1.4"/><path d="M20 10 L 20 16" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'grid-4-b84', name:'Grid 4', desc:'A grid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="1" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 9.3 L 20 9.3 M 4 14.7 L 20 14.7 M 9.3 4 L 9.3 20 M 14.7 4 L 14.7 20" stroke="${P.primary}" stroke-width="1" opacity=".6"/>` },
    { slug:'image-4-b84', name:'Image 4', desc:'An image.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="5" width="16" height="14" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="9" r="1.6" fill="${P.accent}"/><path d="M4 16 L 9 12 L 13 15 L 17 11 L 20 14" fill="none" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'inbox-4-b84', name:'Inbox 4', desc:'An inbox.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 6 L 4 15 L 8 19 L 16 19 L 20 15 L 20 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 15 L 8 15 L 9 17 L 15 17 L 16 15 L 20 15" stroke="${P.accent}" stroke-width="1.4"/>` },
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
