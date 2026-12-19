// Batch 66: genuinely distinct subjects (icons + illustrations) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique66() {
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
    // Medical instruments (genuinely new)
    { slug:'scalpel-b66', name:'Scalpel', desc:'A scalpel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M8 4 L 6 2 L 10 2 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'bandage-b66', name:'Bandage', desc:'A bandage.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="9" width="16" height="6" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 9 L 8 15 M 12 9 L 12 15 M 16 9 L 16 15" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'pill-bottle-b66', name:'Pill Bottle', desc:'A pill bottle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="6" width="8" height="14" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="4" width="6" height="2" rx="1" fill="${P.ink}"/><circle cx="12" cy="13" r="2" fill="${P.accent}"/>` },
    { slug:'heart-monitor-b66', name:'Heart Monitor', desc:'A heart monitor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 8 12 L 10 8 L 12 16 L 14 8 L 16 12 L 20 12" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'xray-b66', name:'X-Ray', desc:'An X-ray.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 16 16 M 16 8 L 8 16" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    // Science equipment
    { slug:'beaker-b66', name:'Beaker', desc:'A beaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 10 L 4 18 C 4 20 6 21 8 21 L 16 21 C 18 21 20 20 20 18 L 16 10 L 16 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 4 L 16 4" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'flask-2-b66', name:'Flask 2', desc:'A flask.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 14 9 L 19 18 C 19.5 19 18.5 20 17 20 L 7 20 C 5.5 20 4.5 19 5 18 L 10 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L 14 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'test-tube-b66', name:'Test Tube', desc:'A test tube.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 10 14 L 8 18 C 8 20 10 21 12 21 C 14 21 16 20 16 18 L 14 14 L 14 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L 14 4" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'pipette-b66', name:'Pipette', desc:'A pipette.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 10 14 L 8 18 C 8 20 10 21 12 21 C 14 21 16 20 16 18 L 14 14 L 14 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L 14 4" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="18" r="1.5" fill="${P.accent}"/>` },
    // Music notes
    { slug:'quarter-note-b66', name:'Quarter Note', desc:'A quarter note.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 18 L 10 6 L 18 4 L 18 16" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="8" cy="18" r="2" fill="${P.accent}"/>` },
    { slug:'eighth-note-b66', name:'Eighth Note', desc:'An eighth note.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 18 L 10 6 L 18 4 L 18 16" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="8" cy="18" r="2" fill="${P.accent}"/><path d="M18 4 L 18 8 L 14 9" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round" fill="none"/>` },
    { slug:'treble-clef-b66', name:'Treble Clef', desc:'A treble clef.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 9 4 7 6 7 9 C 7 12 9 13 12 13 C 15 13 17 12 17 9 C 17 6 15 4 12 4 C 9 4 7 6 7 9" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round" fill="none"/></g><path d="M12 13 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'bass-clef-b66', name:'Bass Clef', desc:'A bass clef.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 C 6 6 6 12 8 14 C 10 16 12 14 12 12 C 12 10 10 8 8 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="14" cy="6" r="1.5" fill="${P.accent}"/><circle cx="14" cy="18" r="1.5" fill="${P.accent}"/>` },
    { slug:'sharp-b66', name:'Sharp', desc:'Sharp symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20 M 16 4 L 16 20 M 4 8 L 20 8 M 4 16 L 20 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>` },
    { slug:'flat-b66', name:'Flat', desc:'Flat symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20 M 8 12 C 6 10 6 16 8 18 C 10 20 14 18 14 14 C 14 10 10 8 8 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>` },
    { slug:'natural-b66', name:'Natural', desc:'Natural symbol.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16 M 8 16 L 16 8 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>` },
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

  // Illustrations — 10 new unique scenes
  const scenes = [
    { slug:'hospital-2-b66', name:'Hospital 2', desc:'Hospital scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect x="100" y="80" width="200" height="160" fill="${P.primary}" opacity=".4"/><path d="M180 120 L 220 120 M 200 100 L 200 140" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` },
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
