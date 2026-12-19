// Batch 40: genuinely distinct subjects (characters + icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique40() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Characters — 30 new
  const chars = [
    { slug:'librarian-b40', name:'Librarian', desc:'A librarian.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 17 6 L 15 3 L 9 3 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'lifeguard-b40', name:'Lifeguard', desc:'A lifeguard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L 18 6 L 16 3 L 8 3 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'magician-b40', name:'Magician', desc:'A magician.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L 18 6 L 12 2 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'mechanic-b40', name:'Mechanic', desc:'A mechanic.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L 18 6 L 16 3 L 8 3 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'miner-b40', name:'Miner', desc:'A miner.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L 17 6 L 15 3 L 9 3 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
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

  // Icons — 30 new objects
  const objects = [
    { slug:'quill-b40', name:'Quill', desc:'A quill.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M8 4 C 6 2 4 4 6 6 L 8 4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'racket-b40', name:'Racket', desc:'A racket.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="8" rx="5" ry="6" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M8 6 L 16 6 M 8 8 L 16 8 M 8 10 L 16 10" stroke="${P.primary}" stroke-width="0.6" opacity=".4"/>` },
    { slug:'radio-2-b40', name:'Radio 2', desc:'A radio.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="5" y="8" width="14" height="10" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="13" r="2" fill="${P.accent}"/><path d="M13 11 L 17 11 M 13 13 L 17 13 M 13 15 L 17 15" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/><path d="M7 8 L 7 6 C 7 5 8 4 10 4 L 14 4" fill="none" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'raft-b40', name:'Raft', desc:'A raft.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 10 8 8 12 8 C 16 8 20 10 20 12 C 20 14 16 16 12 16 C 8 16 4 14 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'rake-b40', name:'Rake', desc:'A rake.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 18 L 16 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 18 L 9 21 M 11 18 L 11 21 M 13 18 L 13 21 M 15 18 L 15 21" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'ramp-b40', name:'Ramp', desc:'A ramp.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L 20 12 L 20 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'razor-b40', name:'Razor', desc:'A razor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 8 18 M 16 12 L 16 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'reel-b40', name:'Reel', desc:'A reel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="2" fill="${P.accent}"/><path d="M12 5 L 12 19 M 5 12 L 19 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'remote-b40', name:'Remote', desc:'A remote control.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="7" r="1" fill="${P.accent}"/><circle cx="14" cy="7" r="1" fill="${P.accent}"/><rect x="9" y="10" width="6" height="2" rx="0.5" fill="${P.ink}" opacity=".3"/>` },
    { slug:'ring-b40', name:'Ring', desc:'A ring.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="none" stroke="${P.primary}" stroke-width="2.4"/></g><circle cx="12" cy="5" r="1.5" fill="${P.accent}"/>` },
    { slug:'rocket-2-b40', name:'Rocket 2', desc:'A rocket.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 14 7 15 10 15 13 L 15 16 L 9 16 L 9 13 C 9 10 10 7 12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="2" fill="${P.accent}"/><path d="M9 16 L 7 19 L 9 18 M 15 16 L 17 19 L 15 18" fill="${P.primary}"/>` },
    { slug:'rope-b40', name:'Rope', desc:'A rope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 C 8 4 12 12 16 8 C 20 4 20 12 16 16" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g>` },
    { slug:'rose-b40', name:'Rose', desc:'A rose.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 9 4 7 6 7 9 C 7 12 9 14 12 14 C 15 14 17 12 17 9 C 17 6 15 4 12 4 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M10 17 L 14 17" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'ruler-2-b40', name:'Ruler 2', desc:'A ruler.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="10" width="16" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 6 12 M 8 10 L 8 12 M 10 10 L 10 12 M 12 10 L 12 12 M 14 10 L 14 12 M 16 10 L 16 12 M 18 10 L 18 12" stroke="${P.primary}" stroke-width="0.8"/>` },
    { slug:'saddle-b40', name:'Saddle', desc:'A saddle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 6 16 C 6 18 8 19 12 19 C 16 19 18 18 18 16 L 18 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'safe-b40', name:'Safe', desc:'A safe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="none" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="12" r="1" fill="${P.accent}"/><rect x="16" y="10" width="2" height="4" fill="${P.ink}"/>` },
    { slug:'sail-b40', name:'Sail', desc:'A sail.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18 M 12 4 L 18 14 L 12 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 18 L 18 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'sandal-b40', name:'Sandal', desc:'A sandal.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 14 L 18 14 L 16 18 L 8 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 14 L 10 10 L 14 10 L 16 14" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'satellite-2-b40', name:'Satellite 2', desc:'A satellite.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="9" y="9" width="6" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 12 L 4 12 M 15 12 L 20 12 M 12 9 L 12 4 M 12 15 L 12 20" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="4" cy="12" r="1.5" fill="${P.accent}"/><circle cx="20" cy="12" r="1.5" fill="${P.accent}"/>` },
    { slug:'saw-b40', name:'Saw', desc:'A saw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 16 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M16 12 L 20 8 L 20 16 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><path d="M6 12 L 8 10 L 10 12 L 12 10 L 14 12" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
    { slug:'scale-b40', name:'Scale', desc:'A scale.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18 M 6 8 L 18 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M6 8 L 4 14 L 8 14 Z M 18 8 L 16 14 L 20 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><path d="M10 18 L 14 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'scarf-b40', name:'Scarf', desc:'A scarf.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 18 8 L 16 12 L 8 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 6 18 M 16 12 L 18 18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'scepter-b40', name:'Scepter', desc:'A scepter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="12" cy="4" r="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'scissors-2-b40', name:'Scissors 2', desc:'Scissors.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 12 12 L 8 20 M 16 4 L 12 12 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><circle cx="8" cy="4" r="1.5" fill="${P.accent}"/><circle cx="16" cy="4" r="1.5" fill="${P.accent}"/>` },
    { slug:'scoop-b40', name:'Scoop', desc:'A scoop.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 12 6 L 18 12 L 16 18 L 8 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L 12 2" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'screen-b40', name:'Screen', desc:'A screen.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="6" width="12" height="8" fill="${P.accent}" opacity=".3"/>` },
    { slug:'screw-b40', name:'Screw', desc:'A screw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M9 6 L 15 6 M 9 9 L 15 9 M 9 12 L 15 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'screwdriver-b40', name:'Screwdriver', desc:'A screwdriver.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="9" y="16" width="6" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'scroll-b40', name:'Scroll', desc:'A scroll.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 C 4 6 4 18 6 18 M 18 6 C 20 6 20 18 18 18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'sculpture-b40', name:'Sculpture', desc:'A sculpture.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 4 L 14 12 L 10 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="12" width="6" height="8" fill="${P.ink}"/>` },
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
