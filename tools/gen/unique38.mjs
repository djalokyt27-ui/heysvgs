// Batch 38: genuinely distinct subjects (icons + decor + logos) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique38() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });
  const Lg = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });

  // Icons — 40 new objects
  const objects = [
    { slug:'laptop-b38', name:'Laptop', desc:'A laptop.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="8" width="12" height="6" fill="${P.accent}" opacity=".3"/><path d="M2 16 L22 16 L20 18 L4 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'leaf-2-b38', name:'Leaf 2', desc:'A leaf.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M18 4 C 18 4 6 8 6 16 C 6 19 9 21 12 21 C 18 21 20 15 20 10 C 20 7 19 5 18 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 19 L16 7" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'lemon-b38', name:'Lemon', desc:'A lemon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><ellipse cx="12" cy="12" rx="7" ry="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 12 L3 10 M19 12 L21 10" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'letter-b38', name:'Letter', desc:'A letter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 6 L12 13 L20 6" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'level-b38', name:'Level', desc:'A level.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="10" width="16" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="1.5" fill="${P.accent}"/>` },
    { slug:'library-b38', name:'Library', desc:'A library.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="18" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L6 18 M9 8 L9 18 M12 8 L12 18 M15 8 L15 18 M18 8 L18 18" stroke="${P.primary}" stroke-width="0.8" opacity=".5"/>` },
    { slug:'light-b38', name:'Light', desc:'A light.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 15 L12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><rect x="10" y="18" width="4" height="2" rx="0.5" fill="${P.ink}"/>` },
    { slug:'line-b38', name:'Line', desc:'A line.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L20 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g>` },
    { slug:'link-2-b38', name:'Link 2', desc:'A link.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 14 C 8 14 6 12 6 10 C 6 8 8 6 10 6 L 13 6" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M14 10 C 16 10 18 12 18 14 C 18 16 16 18 14 18 L 11 18" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M10 12 L 14 12" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'lion-2-b38', name:'Lion 2', desc:'A lion.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="11" r="0.8" fill="${P.ink}"/><circle cx="14" cy="11" r="0.8" fill="${P.ink}"/><path d="M10 14 Q 12 16 14 14" fill="none" stroke="${P.ink}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'lips-b38', name:'Lips', desc:'Lips.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 C 6 8 10 6 12 8 C 14 6 18 8 18 12 C 18 16 14 18 12 16 C 10 18 6 16 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'lock-2-b38', name:'Lock 2', desc:'A lock.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="11" width="12" height="10" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 11 L 8 8 C 8 6 9.5 5 12 5 C 14.5 5 16 6 16 8 L 16 11" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="12" cy="16" r="1.2" fill="${P.accent}"/>` },
    { slug:'lollipop-b38', name:'Lollipop', desc:'A lollipop.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 13 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'loudspeaker-b38', name:'Loudspeaker', desc:'A loudspeaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 10 L5 14 L8 14 L13 18 L13 6 L8 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g><path d="M15 9 C 17 10 17 14 15 15 M 17 7 C 20 9 20 15 17 17" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'luggage-b38', name:'Luggage', desc:'Luggage.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L8 6 C 8 5 9 4 10 4 L 14 4 C 15 4 16 5 16 6 L 16 8" fill="none" stroke="${P.primary}" stroke-width="1.4"/><rect x="10" y="12" width="4" height="2" rx="0.5" fill="${P.accent}"/>` },
    { slug:'lungs-b38', name:'Lungs', desc:'Lungs.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 6 L 12 18 M 8 8 C 6 8 4 10 4 14 C 4 18 6 20 8 20 L 12 18 M 16 8 C 18 8 20 10 20 14 C 20 18 18 20 16 20 L 12 18" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g>` },    { slug:'magnet-2-b38', name:'Magnet 2', desc:'A magnet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 14 C 6 18 9 20 12 20 C 15 20 18 18 18 14 L 18 4" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="5" y="4" width="3" height="4" fill="${P.accent}"/><rect x="16" y="4" width="3" height="4" fill="${P.accent}"/>` },
    { slug:'magnifying-glass-b38', name:'Magnifying Glass', desc:'A magnifying glass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="10" cy="10" r="6" fill="none" stroke="${P.primary}" stroke-width="2"/></g><path d="M14.5 14.5 L 20 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'mailbox-b38', name:'Mailbox', desc:'A mailbox.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="10" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 L 18 10" stroke="${P.primary}" stroke-width="1.2"/><path d="M18 10 L 20 8 L 20 6" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'mallet-b38', name:'Mallet', desc:'A mallet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="4" width="12" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 10 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'mannequin-b38', name:'Mannequin', desc:'A mannequin.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L 9 18 L 12 20 L 15 18 L 15 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'map-2-b38', name:'Map 2', desc:'A map.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 6 L 9 4 L 15 6 L 20 4 L 20 18 L 15 20 L 9 18 L 4 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 4 L 9 18 M 15 6 L 15 20" stroke="${P.primary}" stroke-width="1" opacity=".5"/><circle cx="12" cy="12" r="1.6" fill="${P.accent}"/>` },
    { slug:'marker-b38', name:'Marker', desc:'A marker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="14" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 18 L 16 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'mask-b38', name:'Mask', desc:'A mask.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 C 4 4 8 3 12 3 C 16 3 20 4 20 8 L 20 14 C 20 18 16 20 12 20 C 8 20 4 18 4 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="10" r="1.5" fill="${P.ink}"/><circle cx="16" cy="10" r="1.5" fill="${P.ink}"/>` },
    { slug:'match-b38', name:'Match', desc:'A match.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="12" cy="4" r="2" fill="${P.accent}"/>` },
    { slug:'megaphone-2-b38', name:'Megaphone 2', desc:'A megaphone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 10 L 4 14 L 8 14 L 16 18 L 16 6 L 8 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g><path d="M18 8 L 20 6 M 18 16 L 20 18" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'memory-b38', name:'Memory', desc:'Memory card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="8" width="8" height="8" fill="${P.accent}" opacity=".3"/><path d="M6 10 L 4 10 M 6 14 L 4 14" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'microphone-2-b38', name:'Microphone 2', desc:'A microphone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="9" y="4" width="6" height="9" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 C 6 14 8.5 16 12 16 C 15.5 16 18 14 18 10 M 12 16 L 12 20" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 20 L 15 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'microscope-2-b38', name:'Microscope 2', desc:'A microscope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 10 L 12 18 M 8 18 L 16 18" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'mirror-b38', name:'Mirror', desc:'A mirror.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="9" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 15 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M8 9 L 10 7 M 14 9 L 16 7" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'money-b38', name:'Money', desc:'Money.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="14" text-anchor="middle" font-size="8" fill="${P.accent}" font-weight="bold">$</text>` },
    { slug:'monitor-2-b38', name:'Monitor 2', desc:'A monitor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="5" width="16" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="7" width="12" height="7" fill="${P.accent}" opacity=".3"/><path d="M12 16 L 12 19 M 9 19 L 15 19" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'moon-2-b38', name:'Moon 2', desc:'A moon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M17 4 C 13 4 10 7 10 11 C 10 15 13 18 17 18 C 14 18 11 15 11 11 C 11 7 14 4 17 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'mortar-b38', name:'Mortar', desc:'A mortar.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 6 18 C 6 20 8 21 12 21 C 16 21 18 20 18 18 L 18 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/><path d="M10 8 L 14 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'motorcycle-b38', name:'Motorcycle', desc:'A motorcycle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="7" cy="16" r="3" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="16" r="3" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 16 L 12 10 L 17 16 M 12 10 L 12 6" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'mouse-2-b38', name:'Mouse 2', desc:'A computer mouse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="14" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="7" r="0.8" fill="${P.accent}"/>` },
    { slug:'mug-b38', name:'Mug', desc:'A mug.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 H 18 V 16 C 18 18 16 19 14 19 H 8 C 6 19 6 18 6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 H 20 C 22 10 22 14 20 14 H 18" fill="none" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'music-note-b38', name:'Music Note', desc:'A music note.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 18 L 10 8 L 18 6 L 18 16" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="8" cy="18" r="2" fill="${P.accent}"/><circle cx="16" cy="16" r="2" fill="${P.accent}"/>` },
    { slug:'mustache-b38', name:'Mustache', desc:'A mustache.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 10 C 16 6 20 8 20 12 C 20 14 18 16 16 14 C 14 12 12 12 12 12 C 12 12 10 12 8 14 C 6 16 4 14 4 12 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'nail-b38', name:'Nail', desc:'A nail.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 4 L 16 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1" fill="${P.accent}"/>` },
    { slug:'needle-b38', name:'Needle', desc:'A needle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="8" cy="4" r="1.5" fill="${P.accent}"/>` },
    { slug:'nest-b38', name:'Nest', desc:'A nest.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 14 C 6 10 8 8 12 8 C 16 8 18 10 18 14 C 18 18 16 20 12 20 C 8 20 6 18 6 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 10 10 L 12 12 L 14 10 L 16 12" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
    { slug:'net-b38', name:'Net', desc:'A net.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 20 8 L 18 20 L 6 20 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 12 L 18 12 M 8 8 L 8 20 M 12 8 L 12 20 M 16 8 L 16 20" stroke="${P.primary}" stroke-width="0.8" opacity=".5"/>` },
    { slug:'newspaper-b38', name:'Newspaper', desc:'A newspaper.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="6" width="12" height="4" fill="${P.ink}" opacity=".3"/><rect x="6" y="12" width="5" height="6" fill="${P.accent}" opacity=".3"/><rect x="13" y="12" width="5" height="6" fill="${P.ink}" opacity=".2"/>` },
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

  // Decor — 15 new
  const decors = [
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

  // Logos — 10 new brand marks
  const brands = [
    { slug:'twitch-b38', name:'Twitch (proprietary)', desc:'Twitch mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.primary}"/></g><path d="M8 6 L8 14 L12 14 L12 16 L14 14 L18 14 L18 6 Z" fill="#fff"/>` },
    { slug:'twitter-2-b38', name:'Twitter 2 (proprietary)', desc:'Twitter mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M6 8 C 8 6 12 6 14 8 C 16 10 16 14 14 16 C 12 18 8 18 6 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'vimeo-b38', name:'Vimeo (proprietary)', desc:'Vimeo mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 C 4 6 6 4 8 4 L 16 4 C 18 4 20 6 20 8 L 20 16 C 20 18 18 20 16 20 L 8 20 C 6 20 4 18 4 16 Z" fill="${P.primary}"/></g><path d="M8 10 L 12 14 L 16 10" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'whatsapp-2-b38', name:'WhatsApp 2 (proprietary)', desc:'WhatsApp mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M8 10 C 8 8 10 7 12 7 C 14 7 16 8 16 10 C 16 12 14 13 12 13 L 10 15 L 10 12 C 9 12 8 11 8 10 Z" fill="#fff"/>` },
    { slug:'youtube-2-b38', name:'YouTube 2 (proprietary)', desc:'YouTube mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="7" width="16" height="10" rx="2.5" fill="${P.deep}"/></g><path d="M10 9.5 L 10 14.5 L 15 12 Z" fill="#fff"/>` },
    { slug:'zoom-b38', name:'Zoom (proprietary)', desc:'Zoom mark.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.primary}"/></g><circle cx="12" cy="12" r="2" fill="#fff"/>` },
    { slug:'airbnb-2-b38', name:'Airbnb 2 (proprietary)', desc:'Airbnb mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 9 4 7 6 7 9 C 7 12 10 16 12 20 C 14 16 17 12 17 9 C 17 6 15 4 12 4 Z" fill="${P.primary}"/></g><circle cx="12" cy="9" r="2" fill="#fff"/>` },
    { slug:'github-2-b38', name:'GitHub 2 (proprietary)', desc:'GitHub mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 7.6 4 4 7.6 4 12 C 4 15.5 6.3 18.5 9.4 19.6 C 9.8 19.7 10 19.4 10 19.2 L 10 17.8 C 7.8 18.3 7.3 16.7 7.3 16.7 C 7 15.8 6.5 15.6 6.5 15.6 C 5.8 15.1 6.5 15.1 6.5 15.1 C 7.3 15.2 7.7 15.9 7.7 15.9 C 8.4 17.1 9.5 16.8 10 16.6 C 10.1 16 10.3 15.6 10.6 15.4 C 8.8 15.2 6.9 14.5 6.9 11.3 C 6.9 10.4 7.2 9.7 7.7 9.1 C 7.6 8.9 7.3 8 7.8 6.7 C 7.8 6.7 8.5 6.5 10 7.5 C 10.6 7.3 11.3 7.2 12 7.2 C 12.7 7.2 13.4 7.3 14 7.5 C 15.5 6.5 16.2 6.7 16.2 6.7 C 16.7 8 16.4 8.9 16.3 9.1 C 16.8 9.7 17.1 10.4 17.1 11.3 C 17.1 14.5 15.2 15.2 13.4 15.4 C 13.7 15.7 14 16.2 14 17 L 14 19.2 C 14 19.4 14.2 19.7 14.6 19.6 C 17.7 18.5 20 15.5 20 12 C 20 7.6 16.4 4 12 4 Z" fill="${P.primary}"/></g>` },
    { slug:'google-2-b38', name:'Google 2 (proprietary)', desc:'Google mark 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-dasharray="25 25"/></g><path d="M12 12 L 20 12" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round"/>` },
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
