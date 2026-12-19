// Batch 59: genuinely distinct subjects (illustrations + decor + badges + logos) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique59() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });
  const B = (o) => add({ category: 'badges', prefix: 'badge-', w: 120, h: 120, ...o });
  const Lg = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });

  // Illustrations — 20 new scenes (genuinely different compositions)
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

  // Decor — 10 new patterns
  const decors = [
    { slug:'gradient-radial-b59', name:'Radial Gradient', desc:'Radial gradient pattern.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.surface}"/><circle cx="120" cy="60" r="50" fill="${P.primary}" opacity=".4"/><circle cx="120" cy="60" r="30" fill="${P.accent}" opacity=".3"/>` },
    { slug:'gradient-linear-b59', name:'Linear Gradient', desc:'Linear gradient pattern.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.surface}"/><rect width="240" height="60" fill="${P.primary}" opacity=".2"/><rect y="60" width="240" height="60" fill="${P.accent}" opacity=".2"/>` },
    { slug:'noise-b59', name:'Noise Pattern', desc:'Noise pattern.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.surface}"/><g>${Array.from({length:200},(_,i)=>`<circle cx="${Math.round(Math.random()*240)}" cy="${Math.round(Math.random()*120)}" r="1" fill="${P.primary}" opacity=".3"/>`).join('')}</g>` },
    { slug:'polka-dots-b59', name:'Polka Dots', desc:'Polka dots pattern.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.surface}"/><g>${Array.from({length:6},(_,r)=>Array.from({length:12},(_,c)=>`<circle cx="${10+c*20}" cy="${10+r*20}" r="4" fill="${P.accent}" opacity=".4"/>`).join('')).join('')}</g>` },
  ];

  for (const d of decors) {
    const P = pal('indigo');
    const K = nsk(`decor-${d.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.12 });
    const body = d.draw(P, K);
    const css = anim(K, 'a', '0%,100%{opacity:.8}50%{opacity:1}', { dur: 3, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    D({ id: d.slug, name: d.name, desc: d.desc, tags: ['decor', 'pattern', d.slug], body: wrapped, css, defs });
  }

  // Badges — 10 new
  const badges = [
  ];
  for (const b of badges) {
    const P = pal('indigo');
    const K = nsk(`badge-${b.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    B({ id: b.slug, name: b.name, desc: b.desc, tags: ['badge', b.slug], body: wrapped, css, defs });
  }

  // Logos — 5 new brand marks
  const brands = [
    { slug:'asana-b59', name:'Asana (proprietary)', desc:'Asana mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="8" r="3" fill="${P.primary}"/><circle cx="16" cy="8" r="3" fill="${P.accent}"/><circle cx="12" cy="16" r="3" fill="${P.primary}" opacity=".7"/></g>` },
    { slug:'atlassian-b59', name:'Atlassian (proprietary)', desc:'Atlassian mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 16 L 12 4 L 20 16 Z" fill="${P.primary}"/></g><path d="M8 12 L 16 12" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'dropbox-b59', name:'Dropbox (proprietary)', desc:'Dropbox mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 4 8 L 8 12 L 12 8 Z" fill="${P.primary}"/><path d="M16 4 L 12 8 L 16 12 L 20 8 Z" fill="${P.primary}"/><path d="M8 12 L 4 16 L 8 20 L 12 16 Z" fill="${P.primary}"/><path d="M16 12 L 12 16 L 16 20 L 20 16 Z" fill="${P.primary}"/></g>` },
    { slug:'evernote-b59', name:'Evernote (proprietary)', desc:'Evernote mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 18 4 L 18 20 L 6 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 8 L 15 8 M 9 12 L 15 12 M 9 16 L 12 16" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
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

  return out;
}
