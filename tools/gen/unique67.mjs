// Batch 67: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique67() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // More tools and instruments
    { slug:'anvil-2-b67', name:'Anvil 2', desc:'An anvil.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 14 L 18 14 L 16 18 L 8 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="10" width="8" height="4" fill="${P.ink}"/>` },
    { slug:'bellows-2-b67', name:'Bellows 2', desc:'Bellows.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L 10 6 L 14 10 L 10 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 14 L 10 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'blowtorch-b67', name:'Blowtorch', desc:'A blowtorch.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="6" width="8" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 16 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><g class="${K.cls('flame')}"><path d="M12 6 C 10 3 10 0 12 -2 C 14 0 14 3 12 6" fill="${P.accent}"/></g>` },
    { slug:'bolt-cutter-b67', name:'Bolt Cutter', desc:'A bolt cutter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 12 L 2 16 M 18 4 L 18 12 L 22 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M6 12 L 18 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'brace-b67', name:'Brace', desc:'A brace.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 12 L 4 16 M 16 4 L 16 12 L 20 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'c-clamp-b67', name:'C-Clamp', desc:'A C-clamp.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 18 C 6 20 8 21 10 21 L 14 21 C 16 21 18 20 18 18 L 18 4" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M18 4 L 20 4 M 6 4 L 4 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'compass-drawing-b67', name:'Drawing Compass', desc:'A drawing compass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 18 L 4 22 M 16 4 L 16 18 L 20 22" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><path d="M8 4 L 16 4" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'dividers-b67', name:'Dividers', desc:'Dividers.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 18 L 4 22 M 16 4 L 16 18 L 20 22" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><path d="M8 4 L 16 4" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="4" r="1.5" fill="${P.accent}"/>` },
    { slug:'graver-b67', name:'Graver', desc:'A graver.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 16 L 7 20 L 9 20 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'jack-plane-b67', name:'Jack Plane', desc:'A jack plane.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 4 6 L 6 6 M 18 8 L 20 6 L 18 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'marking-gauge-b67', name:'Marking Gauge', desc:'A marking gauge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="6" y="8" width="4" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'mortise-gauge-b67', name:'Mortise Gauge', desc:'A mortise gauge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="6" y="8" width="4" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><rect x="6" y="14" width="4" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'oilstone-b67', name:'Oilstone', desc:'An oilstone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 18 10 M 6 12 L 18 12 M 6 14 L 18 14" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'pincers-b67', name:'Pincers', desc:'Pincers.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 12 L 4 18 M 16 4 L 16 12 L 20 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'plumb-bob-b67', name:'Plumb Bob', desc:'A plumb bob.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M8 12 L 16 12 L 14 18 L 10 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'ratchet-b67', name:'Ratchet', desc:'A ratchet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="8" width="8" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 4 M 12 16 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'reamer-b67', name:'Reamer', desc:'A reamer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M10 4 L 14 4 L 13 8 L 11 8 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'scribing-block-b67', name:'Scribing Block', desc:'A scribing block.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 4 6 L 6 6 M 18 8 L 20 6 L 18 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'spokeshave-b67', name:'Spokeshave', desc:'A spokeshave.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 4 6 L 6 6 M 18 8 L 20 6 L 18 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><path d="M8 11 L 16 11" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'square-tool-b67', name:'Square Tool', desc:'A square tool.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 4 18 L 18 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M4 4 L 18 4 L 18 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'try-square-b67', name:'Try Square', desc:'A try square.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 4 18 L 18 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M4 4 L 18 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'vise-b67', name:'Vise', desc:'A vise.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 4 6 L 6 6 M 18 8 L 20 6 L 18 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><path d="M12 16 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'tool', o.slug], body: wrapped, css, defs });
  }

  return out;
}
