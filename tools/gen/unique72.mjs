// Batch 72: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique72() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Different badge/shield variations
    { slug:'badge-heart-b72', name:'Heart Badge', desc:'Heart badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 19 C 6 15 4 11 4 8 C 4 5 6 3 9 3 C 10.5 3 12 4 12 5.5 C 12 4 13.5 3 15 3 C 18 3 20 5 20 8 C 20 11 18 15 12 19 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-diamond-b72', name:'Diamond Badge', desc:'Diamond badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L 19 11 L 12 19 L 5 11 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-shield-b72', name:'Shield Badge', desc:'Shield badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L 19 6 V 12 C 19 16 16 19 12 21 C 8 19 5 16 5 12 V 6 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-circle-b72', name:'Circle Badge', desc:'Circle badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-square-b72', name:'Square Badge', desc:'Square badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-triangle-b72', name:'Triangle Badge', desc:'Triangle badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 20 18 L 4 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-hexagon-b72', name:'Hexagon Badge', desc:'Hexagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 19,7 19,15 12,19 5,15 5,7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-octagon-b72', name:'Octagon Badge', desc:'Octagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="8,3 16,3 20,7 20,15 16,19 8,19 4,15 4,7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'badge-pentagon-b72', name:'Pentagon Badge', desc:'Pentagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 20,9 17,18 7,18 4,9" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    // More UI elements (different styles)
    { slug:'button-primary-b72', name:'Primary Button', desc:'Primary button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="14" text-anchor="middle" font-size="8" fill="#fff" font-weight="bold">OK</text>` },
    { slug:'button-secondary-b72', name:'Secondary Button', desc:'Secondary button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="14" text-anchor="middle" font-size="8" fill="${P.primary}" font-weight="bold">OK</text>` },
    { slug:'button-ghost-b72', name:'Ghost Button', desc:'Ghost button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="14" text-anchor="middle" font-size="8" fill="${P.primary}" font-weight="bold">OK</text>` },
    { slug:'button-icon-b72', name:'Icon Button', desc:'Icon button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 12 L 16 12 M 12 8 L 12 16" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'button-pill-b72', name:'Pill Button', desc:'Pill button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="2" y="9" width="20" height="6" rx="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="14" text-anchor="middle" font-size="7" fill="#fff" font-weight="bold">PILL</text>` },
    // More progress/loading styles
    { slug:'progress-bar-b72', name:'Progress Bar', desc:'Progress bar.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="10" width="16" height="4" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><rect x="4" y="10" width="10" height="4" rx="2" fill="${P.accent}"/>` },
    { slug:'progress-ring-b72', name:'Progress Ring', desc:'Progress ring.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.surface}" stroke-width="2.4"/></g><path d="M12 4 A 8 8 0 0 1 20 12" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round"/>` },
    { slug:'progress-dots-b72', name:'Progress Dots', desc:'Progress dots.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="6" cy="12" r="2" fill="${P.accent}"/><circle cx="12" cy="12" r="2" fill="${P.accent}" opacity=".5"/><circle cx="18" cy="12" r="2" fill="${P.accent}" opacity=".3"/></g>` },
    { slug:'progress-wave-b72', name:'Progress Wave', desc:'Progress wave.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 6 8 8 16 10 12 C 12 8 14 16 16 12 C 18 8 20 16 20 12" stroke="${P.accent}" stroke-width="2" fill="none" stroke-linecap="round"/></g>` },
    { slug:'spinner-b72', name:'Spinner', desc:'Spinner.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.surface}" stroke-width="2.4"/></g><g class="${K.cls('a')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-dasharray="12 38" stroke-linecap="round"/></g>` },
    // More UI cards
    { slug:'card-minimal-b72', name:'Minimal Card', desc:'Minimal card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="6" width="12" height="2" fill="${P.primary}" opacity=".3"/><rect x="6" y="10" width="10" height="2" fill="${P.primary}" opacity=".2"/><rect x="6" y="14" width="8" height="2" fill="${P.primary}" opacity=".2"/>` },
    { slug:'card-elevated-b72', name:'Elevated Card', desc:'Elevated card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="6" width="12" height="4" fill="${P.accent}" opacity=".3"/><rect x="6" y="12" width="12" height="2" fill="${P.primary}" opacity=".2"/><rect x="6" y="16" width="8" height="2" fill="${P.primary}" opacity=".2"/>` },
    { slug:'card-outlined-b72', name:'Outlined Card', desc:'Outlined card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="${P.primary}" stroke-width="2"/></g><rect x="6" y="6" width="12" height="4" fill="${P.accent}" opacity=".3"/><rect x="6" y="12" width="12" height="2" fill="${P.primary}" opacity=".2"/>` },
    { slug:'card-filled-b72', name:'Filled Card', desc:'Filled card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" opacity=".2"/></g><rect x="6" y="6" width="12" height="4" fill="${P.primary}" opacity=".4"/><rect x="6" y="12" width="12" height="2" fill="${P.primary}" opacity=".3"/>` },
    { slug:'card-interactive-b72', name:'Interactive Card', desc:'Interactive card.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.accent}" stroke-width="2"/></g><rect x="6" y="6" width="12" height="4" fill="${P.accent}" opacity=".3"/><rect x="6" y="12" width="12" height="2" fill="${P.primary}" opacity=".2"/><circle cx="18" cy="6" r="1.5" fill="${P.accent}"/>` },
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
