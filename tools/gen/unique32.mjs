// Batch 32: genuinely distinct subjects (decor patterns + badges + characters) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique32() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });
  const B = (o) => add({ category: 'badges', prefix: 'badge-', w: 120, h: 120, ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });

  // Decor patterns (distinct)
  const decors = [
    { slug:'waves-b32', name:'Ocean Waves', desc:'Animated ocean waves.', draw:(P,K)=>`<g class="${K.cls('w')}"><path d="M0 60 C 60 30 120 90 180 60 C 240 30 300 90 360 60 V120 H0 Z" fill="${P.primary}" opacity=".4"/></g><g class="${K.cls('w2')}"><path d="M0 80 C 60 50 120 110 180 80 C 240 50 300 110 360 80 V120 H0 Z" fill="${P.accent}" opacity=".3"/></g>` },
    { slug:'dots-b32', name:'Dot Grid', desc:'Animated dot grid.', draw:(P,K)=>`<g>${Array.from({length:6},(_,r)=>Array.from({length:12},(_,c)=>`<circle cx="${10+c*20}" cy="${10+r*20}" r="2" fill="${P.primary}" opacity=".5"/>`).join('')).join('')}</g>` },
    { slug:'mesh-b32', name:'Mesh Gradient', desc:'Mesh gradient background.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.surface}"/><circle cx="60" cy="40" r="50" fill="${P.primary}" opacity=".3"/><circle cx="180" cy="80" r="60" fill="${P.accent}" opacity=".25"/>` },
    { slug:'stars-b32', name:'Starfield', desc:'Starfield background.', draw:(P,K)=>`<rect width="240" height="120" fill="${P.ink}"/><g>${Array.from({length:40},(_,i)=>`<circle cx="${Math.round(Math.random()*240)}" cy="${Math.round(Math.random()*120)}" r="${1+Math.round(Math.random()*2)}" fill="#fff" opacity=".7"/>`).join('')}</g>` },
    { slug:'blobs-b32', name:'Blobs', desc:'Floating blobs.', draw:(P,K)=>`<g class="${K.cls('b')}"><circle cx="60" cy="60" r="40" fill="${P.primary}" opacity=".4"/></g><g class="${K.cls('b2')}"><circle cx="180" cy="60" r="35" fill="${P.accent}" opacity=".35"/></g>` },
    { slug:'lines-b32', name:'Diagonal Lines', desc:'Diagonal line pattern.', draw:(P,K)=>`<g>${Array.from({length:20},(_,i)=>`<line x1="${i*12-60}" y1="0" x2="${i*12+60}" y2="120" stroke="${P.primary}" stroke-width="1" opacity=".3"/>`).join('')}</g>` },
    { slug:'chevrons-b32', name:'Chevrons', desc:'Chevron pattern.', draw:(P,K)=>`<g>${Array.from({length:6},(_,i)=>`<path d="M${i*40} 40 L${i*40+20} 60 L${i*40} 80" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".5"/>`).join('')}</g>` },
    { slug:'zigzag-b32', name:'Zigzag', desc:'Zigzag pattern.', draw:(P,K)=>`<path d="M0 60 L20 40 L40 60 L60 40 L80 60 L100 40 L120 60 L140 40 L160 60 L180 40 L200 60 L220 40 L240 60" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".5"/>` },
    { slug:'circles-b32', name:'Concentric Circles', desc:'Concentric circles.', draw:(P,K)=>`<g fill="none" stroke="${P.primary}" opacity=".4"><circle cx="120" cy="60" r="20"/><circle cx="120" cy="60" r="40"/><circle cx="120" cy="60" r="60"/></g>` },
    { slug:'hexagons-b32', name:'Hexagon Grid', desc:'Hexagon grid pattern.', draw:(P,K)=>`<g fill="none" stroke="${P.primary}" opacity=".4">${Array.from({length:3},(_,r)=>Array.from({length:6},(_,c)=>`<polygon points="${30+c*40+r*20},20 ${50+c*40+r*20},30 ${50+c*40+r*20},50 ${30+c*40+r*20},60 ${10+c*40+r*20},50 ${10+c*40+r*20},30" />`).join('')).join('')}</g>` },
    { slug:'triangles-b32', name:'Triangle Pattern', desc:'Triangle pattern.', draw:(P,K)=>`<g fill="${P.primary}" opacity=".3">${Array.from({length:6},(_,i)=>`<polygon points="${i*40},120 ${i*40+20},80 ${i*40+40},120" />`).join('')}</g>` },
    { slug:'squares-b32', name:'Square Grid', desc:'Square grid pattern.', draw:(P,K)=>`<g fill="none" stroke="${P.primary}" opacity=".4">${Array.from({length:6},(_,r)=>Array.from({length:12},(_,c)=>`<rect x="${c*20}" y="${r*20}" width="20" height="20" />`).join('')).join('')}</g>` },
    { slug:'spirals-b32', name:'Spiral', desc:'Spiral pattern.', draw:(P,K)=>`<path d="M120 60 C 120 40 140 40 140 60 C 140 80 100 80 100 60 C 100 30 150 30 150 60 C 150 90 90 90 90 60" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".5"/>` },
    { slug:'waves2-b32', name:'Double Waves', desc:'Double wave pattern.', draw:(P,K)=>`<g class="${K.cls('w')}"><path d="M0 40 C 40 20 80 60 120 40 C 160 20 200 60 240 40" fill="none" stroke="${P.primary}" stroke-width="3" opacity=".5"/><path d="M0 80 C 40 60 80 100 120 80 C 160 60 200 100 240 80" fill="none" stroke="${P.accent}" stroke-width="3" opacity=".4"/></g>` },
    { slug:'aurora-b32', name:'Aurora Pattern', desc:'Aurora borealis pattern.', draw:(P,K)=>`<g class="${K.cls('a')}"><path d="M0 40 C 60 10 120 70 180 40 C 240 10 300 70 360 40 V120 H0 Z" fill="${P.accent}" opacity=".3"/></g>` },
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

  // Badges (distinct)
  const badges = [
    { slug:'ribbon-b32', name:'Ribbon', desc:'Ribbon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 14 L12 11 L6 14 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="1.2"/></g><circle cx="12" cy="7" r="2" fill="${P.accent}"/>` },
    { slug:'seal-b32', name:'Seal', desc:'Seal badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g>${Array.from({length:12},(_,i)=>`<line x1="12" y1="4" x2="12" y2="6" stroke="${P.primary}" stroke-width="1.2" transform="rotate(${i*30} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="3" fill="${P.accent}"/>` },
    { slug:'star-b32', name:'Star Badge', desc:'Star badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="${star5(12,12,9,4)}" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g>` },
    { slug:'hexagon-b32', name:'Hexagon Badge', desc:'Hexagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 19,7 19,15 12,19 5,15 5,7" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="3" fill="${P.accent}"/>` },
    { slug:'diamond-b32', name:'Diamond Badge', desc:'Diamond badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 11 L12 19 L5 11 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="3" fill="${P.accent}"/>` },
    { slug:'heart-b32', name:'Heart Badge', desc:'Heart badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 19 C6 15 4 11 4 8 C4 5 6 3 9 3 C10.5 3 12 4 12 5.5 C12 4 13.5 3 15 3 C18 3 20 5 20 8 C20 11 18 15 12 19 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'crown-b32', name:'Crown Badge', desc:'Crown badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 17 L4 7 L8 11 L12 5 L16 11 L20 7 L20 17 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'medal-b32', name:'Medal', desc:'Medal badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="11" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 17 L7 22 L12 19 L17 22 L15 17" fill="${P.primary}" opacity=".6"/><circle cx="12" cy="11" r="2" fill="#fff"/>` },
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

  // Characters (distinct)
  const chars = [
    { slug:'robot-b32', name:'Robot', desc:'A friendly robot.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="6" width="8" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/><rect x="9" y="12" width="6" height="2" rx="0.5" fill="${P.ink}"/><rect x="10" y="14" width="4" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'ghost-b32', name:'Ghost', desc:'A friendly ghost.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 C8 4 10 3 12 3 C14 3 16 4 16 6 L16 16 C16 18 15 19 14 19 L14 17 C14 16 13 16 12 16 C11 16 10 16 10 17 L10 19 C9 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/>` },
    { slug:'cat-b32', name:'Cat', desc:'A cute cat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L6 4 L8 6 L10 4 L12 6 L14 4 L16 6 L18 4 L16 8 L16 16 C16 18 14 19 12 19 C10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'owl-b32', name:'Owl', desc:'A wise owl.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L6 4 L10 7 L12 4 L14 7 L18 4 L16 8 L16 16 C16 18 14 19 12 19 C10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="2" fill="${P.accent}"/><circle cx="14" cy="11" r="2" fill="${P.accent}"/><circle cx="10" cy="11" r="0.8" fill="${P.ink}"/><circle cx="14" cy="11" r="0.8" fill="${P.ink}"/>` },
    { slug:'fox-b32', name:'Fox', desc:'A clever fox.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L4 4 L8 7 L12 4 L16 7 L20 4 L18 8 L18 16 C18 18 16 19 12 19 C8 19 6 18 6 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="11" r="1" fill="${P.ink}"/><circle cx="15" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'bear-b32', name:'Bear', desc:'A friendly bear.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="6" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="16" cy="6" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/><ellipse cx="12" cy="14" rx="1.5" ry="1" fill="${P.accent}"/>` },
    { slug:'panda-b32', name:'Panda', desc:'A cute panda.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="6" r="2.5" fill="${P.ink}"/><circle cx="16" cy="6" r="2.5" fill="${P.ink}"/><circle cx="9" cy="11" r="1.5" fill="${P.ink}"/><circle cx="15" cy="11" r="1.5" fill="${P.ink}"/><ellipse cx="12" cy="14" rx="1.2" ry="0.8" fill="${P.accent}"/>` },
    { slug:'koala-b32', name:'Koala', desc:'A koala.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="7" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="17" cy="7" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="11" r="1.2" fill="${P.ink}"/><circle cx="14" cy="11" r="1.2" fill="${P.ink}"/><ellipse cx="12" cy="14" rx="2" ry="1.2" fill="${P.accent}"/>` },
    { slug:'lion-b32', name:'Lion', desc:'A lion.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="0.8" fill="${P.ink}"/><circle cx="14" cy="11" r="0.8" fill="${P.ink}"/><path d="M10 14 Q12 16 14 14" fill="none" stroke="${P.ink}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'tiger-b32', name:'Tiger', desc:'A tiger.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L10 10 M14 8 L16 10 M8 14 L10 12 M14 14 L16 12" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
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
