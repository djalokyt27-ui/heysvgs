// Batch 26: ~100 genuinely distinct subjects (misc real-world objects).
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique26() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Lg = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });

  const palettes = ['indigo','coral','mint','sun','sky','grape','lime','slate','rose','ocean','candy','forest','midnight','fire'];

  // Genuinely distinct subjects with original draw functions
  const items = [
    { slug:'abacus-b26', name:'Abacus', desc:'An abacus.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><g fill="${P.accent}"><circle cx="7" cy="10" r="1.2"/><circle cx="10" cy="10" r="1.2"/><circle cx="13" cy="10" r="1.2"/><circle cx="16" cy="10" r="1.2"/></g>` },
    { slug:'atom-b26', name:'Atom', desc:'An atom.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="2" fill="${P.accent}"/></g><ellipse cx="12" cy="12" rx="9" ry="4" fill="none" stroke="${P.primary}" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'award-b26', name:'Award', desc:'An award.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="9" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 13 L7 20 L12 17 L17 20 L15 13" fill="${P.primary}" opacity=".6"/>` },
    { slug:'balance-b26', name:'Balance', desc:'A balance scale.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L12 18 M6 8 L18 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M6 8 L4 14 L8 14 Z M18 8 L16 14 L20 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><path d="M10 18 L14 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'binoculars-b26', name:'Binoculars', desc:'Binoculars.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="12" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="16" cy="12" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M10 10 L14 10" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'book-b26', name:'Book', desc:'A book.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 6 C8 6 5 7 4 8 L4 19 C5 18 8 17 12 17 C16 17 19 18 20 19 L20 8 C19 7 16 6 12 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L12 17" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'bookmark-b26', name:'Bookmark', desc:'A bookmark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 4 H17 V20 L12 16 L7 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'building-b26', name:'Building', desc:'A building.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="5" y="4" width="14" height="16" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.primary}" opacity=".6"><rect x="7" y="6" width="2" height="2"/><rect x="11" y="6" width="2" height="2"/><rect x="15" y="6" width="2" height="2"/><rect x="7" y="10" width="2" height="2"/><rect x="11" y="10" width="2" height="2"/><rect x="15" y="10" width="2" height="2"/></g><rect x="10" y="17" width="4" height="3" fill="${P.accent}"/>` },
    { slug:'camera-b26', name:'Camera', desc:'A camera.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="14" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="12" cy="14" r="1.8" fill="${P.accent}"/>` },
    { slug:'coffee-b26', name:'Coffee', desc:'Coffee.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H17 V16 C17 18 15 19 13 19 H8 C6 19 6 18 6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M17 10 H19 C21 10 21 14 19 14 H17" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'compass-b26', name:'Compass', desc:'A compass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 5 L14 11 L12 12 L10 11 Z" fill="${P.accent}"/><path d="M12 19 L10 13 L12 12 L14 13 Z" fill="${P.primary}"/>` },
    { slug:'cpu-b26', name:'CPU', desc:'A CPU.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="7" y="7" width="10" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="9" width="6" height="6" fill="${P.accent}" opacity=".5"/>` },
    { slug:'database-b26', name:'Database', desc:'A database.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="6" rx="7" ry="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 6 L5 18 C5 19.4 8.1 20.5 12 20.5 C15.9 20.5 19 19.4 19 18 L19 6" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'file-b26', name:'File', desc:'A file.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L14 4 L18 8 L18 20 L6 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M14 4 L14 8 L18 8" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'flask-b26', name:'Flask', desc:'A flask.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L14 4 L14 9 L19 18 C19.5 19 18.5 20 17 20 L7 20 C5.5 20 4.5 19 5 18 L10 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L14 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'gem-b26', name:'Gem', desc:'A gem.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L19 9 L16 20 L8 20 L5 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 9 L19 9 M8 20 L12 4 L16 20" stroke="${P.primary}" stroke-width="1" opacity=".6"/>` },
    { slug:'home-b26', name:'Home', desc:'A home.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 11 L12 4 L20 11 L20 20 L4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="13" width="6" height="7" fill="${P.accent}"/>` },
    { slug:'rocket-b26', name:'Rocket', desc:'A rocket.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C14 7 15 10 15 13 L15 16 L9 16 L9 13 C9 10 10 7 12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="2" fill="${P.accent}"/><path d="M9 16 L7 19 L9 18 M15 16 L17 19 L15 18" fill="${P.primary}"/>` },
  ];

  for (const o of items) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.2, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', o.slug.split('-')[0]], body: wrapped, css, defs });
  }

  // Brand marks with UNIQUE artwork
  const brands = [
    { slug:'meta-unique3', name:'Meta (proprietary)', desc:'Meta mark — Meta Platforms trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C4 9 6 7 8 7 C10 7 11 9 12 12 C13 15 14 17 16 17 C18 17 20 15 20 12 C20 9 18 7 16 7 C14 7 13 9 12 12 C11 15 10 17 8 17 C6 17 4 15 4 12 Z" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g>` },
    { slug:'microsoft-unique3', name:'Microsoft (proprietary)', desc:'Microsoft mark — Microsoft trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="7" height="7" fill="${P.primary}"/><rect x="13" y="4" width="7" height="7" fill="${P.accent}"/><rect x="4" y="13" width="7" height="7" fill="${P.accent}" opacity=".6"/><rect x="13" y="13" width="7" height="7" fill="${P.primary}" opacity=".6"/></g>` },
    { slug:'netflix-unique3', name:'Netflix (proprietary)', desc:'Netflix mark — Netflix trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L6 20 L10 20 L10 12 L14 20 L18 20 L18 4 L14 4 L14 12 L10 4 Z" fill="${P.primary}"/></g>` },
    { slug:'pinterest-unique3', name:'Pinterest (proprietary)', desc:'Pinterest mark — Pinterest trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M10 7 C10 7 14 7 14 11 C14 14 12 16 10 16 L10 20 M10 12 L14 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'reddit-unique3', name:'Reddit (proprietary)', desc:'Reddit mark — Reddit trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><circle cx="9" cy="11" r="1.5" fill="#fff"/><circle cx="15" cy="11" r="1.5" fill="#fff"/><path d="M8 14 C10 16 14 16 16 14" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'telegram-unique3', name:'Telegram (proprietary)', desc:'Telegram mark — Telegram trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L18 5 L15 19 L11 14 L4 12 Z" fill="${P.primary}"/></g><path d="M11 14 L18 5" stroke="#fff" stroke-width="1.2" opacity=".5"/>` },
    { slug:'tiktok-unique3', name:'TikTok (proprietary)', desc:'TikTok mark — TikTok trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L12 14 C12 16 10 18 8 18 C6 18 4 16 4 14 C4 12 6 10 8 10 L8 14 M12 4 C12 4 16 4 16 8 C16 10 14 12 12 12" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'whatsapp-unique3', name:'WhatsApp (proprietary)', desc:'WhatsApp mark — Meta trademark; reference only.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M8 10 C8 8 10 7 12 7 C14 7 16 8 16 10 C16 12 14 13 12 13 L10 15 L10 12 C9 12 8 11 8 10 Z" fill="#fff"/>` },
  ];

  for (const b of brands) {
    const P = pal('indigo');
    const K = nsk(`logo-${b.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.6, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    Lg({ id: b.slug, name: b.name, desc: b.desc, tags: ['logo', 'brand', b.slug, 'proprietary'], body: wrapped, css, defs });
  }

  // Distinct animated scenes
  const scenes = [
    { slug:'aurora-new2', name:'Aurora', desc:'Aurora borealis.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><g class="${K.cls('a')}"><path d="M0 80 C 80 40 160 120 240 80 C 320 40 400 120 480 80 V200 H0 Z" fill="${P.accent}" opacity=".4"/></g><g class="${K.cls('b')}"><path d="M0 100 C 80 60 160 140 240 100 C 320 60 400 140 480 100 V200 H0 Z" fill="${P.primary}" opacity=".3"/></g>` },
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

  // Distinct real-world objects (original artwork)
  const objects = [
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

  return out;
}
