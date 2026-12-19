// Batch 69: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique69() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Create genuinely new subjects using different compositions
  const objects = [
    // Agriculture
    { slug:'plow-b69', name:'Plow', desc:'A plow.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 12 12 L 12 18 L 4 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 16 8 L 20 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'scythe-b69', name:'Scythe', desc:'A scythe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M12 4 C 8 4 4 8 4 12 C 4 16 8 20 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'pitchfork-b69', name:'Pitchfork', desc:'A pitchfork.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 4 L 8 8 M 12 4 L 12 8 M 16 4 L 16 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'hoe-2-b69', name:'Hoe 2', desc:'A hoe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M12 4 L 18 8 L 12 8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    // More musical instruments
    { slug:'bassoon-b69', name:'Bassoon', desc:'A bassoon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 14 20 L 10 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="7" r="1" fill="${P.accent}"/><circle cx="12" cy="10" r="1" fill="${P.accent}"/><circle cx="12" cy="13" r="1" fill="${P.accent}"/><circle cx="12" cy="16" r="1" fill="${P.accent}"/><circle cx="12" cy="19" r="1" fill="${P.accent}"/>` },
    { slug:'recorder-b69', name:'Recorder', desc:'A recorder.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 14 20 L 10 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="7" r="1" fill="${P.accent}"/><circle cx="12" cy="10" r="1" fill="${P.accent}"/><circle cx="12" cy="13" r="1" fill="${P.accent}"/><circle cx="12" cy="16" r="1" fill="${P.accent}"/>` },
    { slug:'triangle-instr-b69', name:'Triangle Instrument', desc:'A triangle instrument.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 18 L 12 4 L 18 18 Z" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="12" cy="4" r="1.5" fill="${P.accent}"/>` },
    // More vehicles
    { slug:'scooter-2-b69', name:'Scooter 2', desc:'A scooter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="7" cy="18" r="2" fill="${P.ink}"/><circle cx="17" cy="18" r="2" fill="${P.ink}"/></g><path d="M7 18 L 12 10 L 17 18 M 12 10 L 12 6" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'roller-skate-b69', name:'Roller Skate', desc:'A roller skate.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L 18 10 L 16 14 L 8 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="16" r="1.5" fill="${P.ink}"/><circle cx="12" cy="16" r="1.5" fill="${P.ink}"/><circle cx="16" cy="16" r="1.5" fill="${P.ink}"/>` },
    { slug:'ice-skate-b69', name:'Ice Skate', desc:'An ice skate.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L 18 10 L 16 14 L 8 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 14 L 4 16 L 20 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'snowboard-b69', name:'Snowboard', desc:'A snowboard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="3" stroke-linecap="round"/></g><path d="M6 12 L 8 8 M 18 12 L 16 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'kayak-2-b69', name:'Kayak 2', desc:'A kayak.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 10 8 8 12 8 C 16 8 20 10 20 12 C 20 14 16 16 12 16 C 8 16 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 12 L 14 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'paddle-b69', name:'Paddle', desc:'A paddle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 10 14 L 6 18 L 14 18 L 10 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L 10 2" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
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
