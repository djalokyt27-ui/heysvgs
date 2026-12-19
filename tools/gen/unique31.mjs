// Batch 31: genuinely distinct subjects (brand marks + scenes + objects) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique31() {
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

  // Brand marks with UNIQUE artwork (companies not yet covered)
  const brands = [
    { slug:'apple-b31', name:'Apple (proprietary)', desc:'Apple mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M16 6 C16 4 14 3 12 4 C11 3 9 4 9 6 C9 8 11 10 12 11 C13 10 15 8 16 6 Z" fill="${P.ink}"/><path d="M12 11 C9 11 6 14 6 18 C6 21 9 24 12 24 C15 24 18 21 18 18 C18 14 15 11 12 11 Z" fill="${P.ink}"/></g>` },
    { slug:'amazon-b31', name:'Amazon (proprietary)', desc:'Amazon mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 C8 12 12 11 16 12 C20 13 20 16 16 17 C12 18 8 18 4 17" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/></g><path d="M19 14 L20 18" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'stripe-b31', name:'Stripe (proprietary)', desc:'Stripe mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="7" width="16" height="10" rx="2" fill="${P.primary}"/></g><path d="M8 12 L16 12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'paypal-b31', name:'PayPal (proprietary)', desc:'PayPal mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 4 L14 4 C17 4 18 6 17 9 C16 12 13 13 10 13 L8 13 L7 18 Z" fill="${P.primary}"/></g><path d="M10 4 L17 4 C20 4 21 6 20 9 C19 12 16 13 13 13 L11 13 L10 18 Z" fill="${P.accent}" opacity=".7"/>` },
    { slug:'uber-b31', name:'Uber (proprietary)', desc:'Uber mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="9" width="16" height="6" rx="1" fill="${P.ink}"/></g><circle cx="12" cy="12" r="1.5" fill="#fff"/>` },
    { slug:'lyft-b31', name:'Lyft (proprietary)', desc:'Lyft mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 16 L8 8 L12 14 L16 6 L20 16" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'shopify-b31', name:'Shopify (proprietary)', desc:'Shopify mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 L16 6 L18 20 L6 20 Z" fill="${P.primary}"/></g><path d="M10 6 L10 4 C10 3 11 2 12 2 C13 2 14 3 14 4 L14 6" fill="none" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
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

  // Distinct animated scenes (illustrations)
  const scenes = [
    { slug:'volcano-b31', name:'Volcano', desc:'Volcano erupting.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M150 200 L200 100 L250 200 Z" fill="${P.primary}" opacity=".7"/><g class="${K.cls('lava')}"><circle cx="200" cy="95" r="8" fill="${P.accent}"/></g>` },
    { slug:'waterfall-b31', name:'Waterfall', desc:'Waterfall scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M180 60 L180 200 L220 200 L220 60 Z" fill="${P.primary}" opacity=".5"/><g class="${K.cls('water')}"><circle cx="200" cy="220" r="6" fill="${P.accent}" opacity=".6"/></g>` },
    { slug:'winter-b31', name:'Winter', desc:'Winter snow scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:30},(_,i)=>`<circle cx="${Math.round(Math.random()*400)}" cy="${Math.round(Math.random()*300)}" r="2" fill="#fff" opacity=".8"/>`).join('')}</g><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'spring-b31', name:'Spring', desc:'Spring blossoms.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:20},(_,i)=>`<circle cx="${20+i*19}" cy="${80+Math.sin(i)*30}" r="6" fill="${P.accent}" opacity=".6"/>`).join('')}</g><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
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
    { slug:'guitar-b31', name:'Guitar', desc:'An acoustic guitar.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C9 4 7 6 7 9 L7 15 C7 18 9 20 12 20 C15 20 17 18 17 15 L17 9 C17 6 15 4 12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 8 L10 16 M12 8 L12 16 M14 8 L14 16" stroke="${P.ink}" stroke-width="0.8"/>` },
    { slug:'piano-b31', name:'Piano', desc:'A piano keyboard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.ink}"><rect x="5" y="8" width="1.5" height="5"/><rect x="7.5" y="8" width="1.5" height="5"/><rect x="10" y="8" width="1.5" height="5"/><rect x="12.5" y="8" width="1.5" height="5"/><rect x="15" y="8" width="1.5" height="5"/></g>` },
    { slug:'camera-b31', name:'Camera', desc:'A vintage camera.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="14" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="12" cy="14" r="1.8" fill="${P.accent}"/><rect x="6" y="6" width="4" height="2" fill="${P.ink}"/>` },
    { slug:'bicycle-b31', name:'Bicycle', desc:'A bicycle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="7" cy="16" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="16" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 16 L12 10 L17 16 M12 10 L12 6" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'sailboat-b31', name:'Sailboat', desc:'A sailboat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L12 18 M12 4 L18 14 L12 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 18 L18 18" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'airplane-b31', name:'Airplane', desc:'An airplane.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L12 8 L20 12 L12 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L12 16 M8 12 L16 12" stroke="${P.ink}" stroke-width="1.2"/>` },
    { slug:'telescope-b31', name:'Telescope', desc:'A telescope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 18 L14 10 L18 14 L10 22 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M14 10 L16 8" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'microscope-b31', name:'Microscope', desc:'A microscope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 10 L12 18 M8 18 L16 18" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'hourglass-b31', name:'Hourglass', desc:'An hourglass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 8 L12 12 L18 16 L18 20 L6 20 L6 16 L12 12 L6 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 6 L16 6 M8 18 L16 18" stroke="${P.ink}" stroke-width="1.2"/>` },
    { slug:'magnet-b31', name:'Magnet', desc:'A magnet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L6 14 C6 18 9 20 12 20 C15 20 18 18 18 14 L18 4" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="5" y="4" width="3" height="4" fill="${P.accent}"/><rect x="16" y="4" width="3" height="4" fill="${P.accent}"/>` },
    { slug:'dna-b31', name:'DNA', desc:'DNA double helix.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C8 8 16 8 16 12 C16 16 8 16 8 20 M16 4 C16 8 8 8 8 12 C8 16 16 16 16 20" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L16 8 M8 12 L16 12 M8 16 L16 16" stroke="${P.accent}" stroke-width="1.2"/>` },
    { slug:'beaker-b31', name:'Beaker', desc:'A beaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L8 10 L4 18 C4 20 6 21 8 21 L16 21 C18 21 20 20 20 18 L16 10 L16 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 4 L16 4" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'trophy-b31', name:'Trophy', desc:'A trophy.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L16 4 L16 10 C16 13 14 15 12 15 C10 15 8 13 8 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="10" y="15" width="4" height="4" fill="${P.ink}"/><rect x="8" y="19" width="8" height="2" rx="0.5" fill="${P.ink}"/>` },
    { slug:'crown-b31', name:'Crown', desc:'A crown.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 18 L4 8 L8 12 L12 6 L16 12 L20 8 L20 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'diamond-b31', name:'Diamond', desc:'A diamond.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L20 12 L12 20 L4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L20 12 M12 4 L12 20" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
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
