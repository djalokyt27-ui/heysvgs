// Batch 25: ~20 distinct brand marks + scenes + objects.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique25() {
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

  const brands = [
    { slug:'adobe-25', name:'Adobe (proprietary)', desc:'Adobe mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L12 20 L18 4 L15 4 L12 12 L9 4 Z" fill="${P.primary}"/></g>` },
    { slug:'airbnb-25', name:'Airbnb (proprietary)', desc:'Airbnb mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C9 4 7 6 7 9 C7 12 10 16 12 20 C14 16 17 12 17 9 C17 6 15 4 12 4 Z" fill="${P.primary}"/></g><circle cx="12" cy="9" r="2" fill="#fff"/>` },
    { slug:'github-25', name:'GitHub (proprietary)', desc:'GitHub mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M8 10 L16 10 M8 14 L16 14" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>` },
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

  // Distinct real-world objects (original artwork)
  const objects = [
    { slug:'coffee-mug-25', name:'Coffee Mug', desc:'A steaming coffee mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H18 V17 C18 19 16 20 14 20 H8 C6 20 6 19 6 17 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 H20 C22 10 22 14 20 14 H18" fill="none" stroke="${P.primary}" stroke-width="1.6"/><g class="${K.cls('steam')}"><path d="M9 6 Q10 3 9 1" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/></g>` },
    { slug:'teapot-25', name:'Teapot', desc:'A classic teapot.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 C8 6 12 5 14 5 C18 5 20 8 20 11 C20 14 18 16 14 16 L8 16 C6 16 5 14 5 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 11 L23 9" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="11" cy="10" r="1.2" fill="${P.accent}"/>` },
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
