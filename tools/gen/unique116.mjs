// Batch 116: genuinely distinct subjects (illustrations) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique116() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });

  const scenes = [
    { slug:'amusement-park-2-b116', name:'Amusement Park 2', desc:'Amusement park scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M50 200 L 50 100 L 80 100 L 80 200 Z" fill="${P.primary}" opacity=".6"/><circle cx="65" cy="90" r="15" fill="${P.accent}" opacity=".7"/><rect x="200" y="150" width="120" height="80" fill="${P.primary}" opacity=".5"/><path d="M200 150 L 260 100 L 320 150 Z" fill="${P.primary}" opacity=".7"/>` },
    { slug:'aquarium-2-b116', name:'Aquarium 2', desc:'Aquarium scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.primary}" opacity=".2"/><rect x="40" y="60" width="320" height="180" rx="10" fill="${P.surface}" opacity=".8" stroke="${P.primary}" stroke-width="2"/><g fill="${P.accent}" opacity=".6">${Array.from({length:8},(_,i)=>`<circle cx="${80+i*40}" cy="${120+Math.sin(i)*30}" r="6"/>`).join('')}</g>` },
    { slug:'botanical-garden-2-b116', name:'Botanical Garden 2', desc:'Botanical garden scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:6},(_,i)=>`<circle cx="${50+i*60}" cy="200" r="25" fill="${P.accent}" opacity=".5"/>`).join('')}</g><path d="M0 240 Q 100 210 200 230 T 400 240 V 300 H 0 Z" fill="${P.primary}" opacity=".3"/>` },
    { slug:'carnival-2-b116', name:'Carnival 2', desc:'Carnival scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g fill="${P.accent}" opacity=".6">${Array.from({length:5},(_,i)=>`<circle cx="${60+i*70}" cy="180" r="30"/>`).join('')}</g><path d="M0 220 Q 100 190 200 210 T 400 220 V 300 H 0 Z" fill="${P.primary}" opacity=".3"/>` },
    { slug:'circus-2-b116', name:'Circus 2', desc:'Circus scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M100 200 L 200 60 L 300 200 Z" fill="${P.accent}" opacity=".5"/><rect x="140" y="200" width="120" height="40" fill="${P.primary}" opacity=".4"/>` },
    { slug:'hospital-3-b116', name:'Hospital 3', desc:'Hospital scene 3.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="120" y="60" width="160" height="180" fill="${P.primary}" opacity=".4"/><path d="M180 100 L 220 100 M 200 80 L 200 120" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    { slug:'school-2-b116', name:'School 2', desc:'School scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="80" y="100" width="240" height="140" fill="${P.primary}" opacity=".5"/><path d="M80 100 L 200 40 L 320 100 Z" fill="${P.primary}" opacity=".7"/><rect x="170" y="180" width="60" height="60" fill="${P.surface}" opacity=".6"/>` },
    { slug:'airport-2-b116', name:'Airport 2', desc:'Airport scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="50" y="180" width="300" height="60" fill="${P.primary}" opacity=".4"/><path d="M100 180 L 120 140 L 180 140 L 200 180 Z" fill="${P.primary}" opacity=".6"/><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'stadium-2-b116', name:'Stadium 2', desc:'Stadium scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><ellipse cx="200" cy="180" rx="150" ry="60" fill="${P.primary}" opacity=".4"/><rect x="100" y="120" width="200" height="60" fill="${P.accent}" opacity=".3"/>` },
    { slug:'laboratory-2-b116', name:'Laboratory 2', desc:'Laboratory scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="60" y="80" width="280" height="160" fill="${P.primary}" opacity=".3"/><g fill="${P.accent}" opacity=".5">${Array.from({length:5},(_,i)=>`<circle cx="${100+i*60}" cy="160" r="15"/>`).join('')}</g>` },
    { slug:'factory-2-b116', name:'Factory 2', desc:'Factory scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="80" y="140" width="240" height="100" fill="${P.primary}" opacity=".5"/><path d="M80 140 L 80 80 L 120 80 L 120 140 M 160 140 L 160 60 L 200 60 L 200 140 M 240 140 L 240 100 L 280 100 L 280 140 M 320 140 L 320 80 L 360 80 L 360 140" fill="${P.primary}" opacity=".7"/>` },
    { slug:'warehouse-2-b116', name:'Warehouse 2', desc:'Warehouse scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="60" y="100" width="280" height="140" fill="${P.primary}" opacity=".4"/><path d="M60 100 L 200 40 L 340 100 Z" fill="${P.primary}" opacity=".6"/>` },
    { slug:'office-2-b116', name:'Office 2', desc:'Office scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g fill="${P.primary}" opacity=".3">${Array.from({length:4},(_,i)=>`<rect x="${40+i*90}" y="80" width="70" height="50" rx="4"/>`).join('')}</g><rect x="40" y="160" width="320" height="80" rx="4" fill="${P.primary}" opacity=".2"/>` },
    { slug:'park-2-b116', name:'Park 2', desc:'Park scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q 100 190 200 210 T 400 220 V 300 H 0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:5},(_,i)=>`<circle cx="${60+i*70}" cy="180" r="20" fill="${P.accent}" opacity=".6"/>`).join('')}</g><circle cx="320" cy="60" r="20" fill="${P.accent}" opacity=".8"/>` },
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

  return out;
}
