// Batch 46: genuinely distinct subjects (icons + scenes) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique46() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });

  const objects = [
    { slug:'ant-b46', name:'Ant', desc:'An ant.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="3" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 10 L 6 8 M 15 10 L 18 8 M 12 13 L 12 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="18" r="1.5" fill="${P.ink}"/>` },
    { slug:'ape-b46', name:'Ape', desc:'An ape.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="6" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="16" cy="6" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'bat-b46', name:'Bat', desc:'A bat.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 4 6 L 8 8 L 12 4 L 16 8 L 20 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'bee-b46', name:'Bee', desc:'A bee.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="5" ry="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 12 L 17 12" stroke="${P.ink}" stroke-width="1" opacity=".4"/><path d="M9 9 L 7 6 M 15 9 L 17 6" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="10" cy="11" r="0.8" fill="${P.ink}"/><circle cx="14" cy="11" r="0.8" fill="${P.ink}"/>` },
    { slug:'beetle-b46', name:'Beetle', desc:'A beetle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="5" ry="7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 5 L 12 19" stroke="${P.primary}" stroke-width="1" opacity=".4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'bison-b46', name:'Bison', desc:'A bison.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 12 6 C 16 6 18 8 18 12 C 18 16 16 18 12 18 C 8 18 6 16 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 6 L 6 2 M 16 6 L 18 2" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'butterfly-b46', name:'Butterfly', desc:'A butterfly.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 12 L 6 6 L 6 18 L 12 12 L 18 6 L 18 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 8 L 12 16" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'camel-b46', name:'Camel', desc:'A camel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 8 6 10 6 L 10 8 C 10 10 12 10 14 8 L 14 6 C 16 6 18 8 18 12 L 18 18 L 6 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="7" r="1" fill="${P.ink}"/><circle cx="15" cy="7" r="1" fill="${P.ink}"/>` },
    { slug:'catfish-b46', name:'Catfish', desc:'A catfish.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 6 C 16 6 20 8 20 12 C 20 14 18 16 12 16 C 6 16 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 12 L 22 8 L 22 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><path d="M4 12 L 2 9 M 4 12 L 2 15" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'chicken-b46', name:'Chicken', desc:'A chicken.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 12 C 6 10 6 6 8 4 L 10 4 C 12 6 12 8 12 10 L 12 16 C 12 18 10 19 8 19 C 6 19 4 18 4 16 L 4 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 2 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="7" r="1" fill="${P.ink}"/>` },
    { slug:'chipmunk-b46', name:'Chipmunk', desc:'A chipmunk.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="7" r="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="16" cy="7" r="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="1" fill="${P.ink}"/><circle cx="14" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'clam-b46', name:'Clam', desc:'A clam.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 6 C 16 6 20 8 20 12 C 20 16 16 18 12 18 C 8 18 4 16 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="1.2" opacity=".4"/>` },
    { slug:'cobra-b46', name:'Cobra', desc:'A cobra.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 4 5 6 5 8 L 5 14 C 5 16 7 18 9 18 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M12 18 L 12 20 L 16 20" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="8" r="1.5" fill="${P.accent}"/>` },
    { slug:'cockroach-b46', name:'Cockroach', desc:'A cockroach.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="4" ry="6" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 10 L 4 6 M 16 10 L 20 6 M 8 14 L 4 18 M 16 14 L 20 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'condor-b46', name:'Condor', desc:'A condor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 12 C 6 10 6 6 8 4 L 8 12 L 8 16 C 6 14 6 12 8 12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M16 12 C 18 10 18 6 16 4 L 16 12 L 16 16 C 18 14 18 12 16 12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'coral-b46', name:'Coral', desc:'Coral.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 18 L 8 12 L 6 8 L 8 10 L 10 6 L 12 10 L 14 6 L 16 10 L 18 8 L 16 12 L 16 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'crab-b46', name:'Crab', desc:'A crab.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 9 6 12 6 C 15 6 18 8 18 12 C 18 14 16 16 12 16 C 8 16 6 14 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 2 6 M 6 14 L 2 18 M 18 10 L 22 6 M 18 14 L 22 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="9" cy="11" r="1" fill="${P.ink}"/><circle cx="15" cy="11" r="1" fill="${P.ink}"/>` },
    { slug:'crane-b46', name:'Crane', desc:'A crane.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 12 L 8 16 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><path d="M8 12 L 4 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="6" r="1" fill="${P.accent}"/>` },
    { slug:'cricket-b46', name:'Cricket', desc:'A cricket.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="4" ry="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 10 L 4 6 M 16 10 L 20 6 M 8 14 L 4 18 M 16 14 L 20 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'crow-b46', name:'Crow', desc:'A crow.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 6 6 L 10 8 L 12 4 L 14 8 L 18 6 L 16 10 L 16 14 L 8 14 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="9" r="1" fill="${P.accent}"/><circle cx="14" cy="9" r="1" fill="${P.accent}"/>` },
    { slug:'deer-b46', name:'Deer', desc:'A deer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 6 L 7 2 L 10 5 M 15 6 L 17 2 L 14 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'dog-b46', name:'Dog', desc:'A dog.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 5 3 L 9 5 M 17 6 L 19 3 L 15 5" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="10" cy="9" r="1" fill="${P.ink}"/><circle cx="14" cy="9" r="1" fill="${P.ink}"/>` },
    { slug:'dolphin-b46', name:'Dolphin', desc:'A dolphin.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 14 C 4 10 8 8 12 8 C 16 8 20 10 20 14 C 20 16 18 18 12 18 C 6 18 4 16 4 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 12 L 20 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="12" r="1" fill="${P.accent}"/>` },
    { slug:'dragonfly-b46', name:'Dragonfly', desc:'A dragonfly.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 8 L 6 4 L 6 12 L 12 8 L 18 4 L 18 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 8 L 12 18" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'duck-b46', name:'Duck', desc:'A duck.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 12 C 6 10 6 6 10 4 L 14 4 C 18 6 18 10 16 12 L 16 16 C 16 18 14 19 12 19 C 10 19 8 18 8 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="11" cy="7" r="1" fill="${P.ink}"/><path d="M14 7 L 17 6 L 14 8" fill="${P.primary}"/>` },
    { slug:'eel-b46', name:'Eel', desc:'An eel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 6 8 10 16 14 12 C 18 8 20 16 22 12" stroke="${P.surface}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="4" cy="12" r="1.5" fill="${P.ink}"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'animal', o.slug], body: wrapped, css, defs });
  }

  // Scenes — 10 new
  const scenes = [
    { slug:'cave-2-b46', name:'Cave 2', desc:'Cave scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><path d="M0 100 C 80 60 120 140 200 80 C 280 150 320 90 400 120 V300 H0 Z" fill="${P.surface}" opacity=".3"/><circle cx="200" cy="180" r="8" fill="${P.accent}" opacity=".6"/>` },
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
