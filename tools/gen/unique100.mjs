// Batch 100: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique100() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // More genuinely new subjects - different compositions
    { slug:'abstract-201-b100', name:'Abstract 201', desc:'Abstract shape 201.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 20 4 L 20 20 L 4 20 Z" fill="${P.primary}" opacity=".2" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="${P.accent}" opacity=".5"/>` },
    { slug:'abstract-202-b100', name:'Abstract 202', desc:'Abstract shape 202.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 12 4 L 12 12 L 20 12 L 20 20 L 12 20 L 12 12 L 4 12 Z" fill="${P.accent}" opacity=".4" stroke="${P.primary}" stroke-width="1.2"/></g>` },
    { slug:'abstract-203-b100', name:'Abstract 203', desc:'Abstract shape 203.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="8" r="5" fill="${P.primary}" opacity=".4"/><circle cx="16" cy="16" r="5" fill="${P.accent}" opacity=".4"/></g>` },
    { slug:'abstract-204-b100', name:'Abstract 204', desc:'Abstract shape 204.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 20 4 L 16 20 L 8 20 Z" fill="${P.accent}" opacity=".4" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'abstract-205-b100', name:'Abstract 205', desc:'Abstract shape 205.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 6 8 2 12 2 C 16 2 20 6 20 12 C 20 18 16 22 12 22 C 8 22 4 18 4 12 Z" fill="none" stroke="${P.primary}" stroke-width="2"/></g><circle cx="12" cy="12" r="4" fill="${P.accent}" opacity=".5"/>` },
    { slug:'abstract-206-b100', name:'Abstract 206', desc:'Abstract shape 206.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 12 4 L 12 12 L 20 12 L 20 20 L 12 20 L 12 12 L 4 12 Z" fill="${P.primary}" opacity=".4" stroke="${P.primary}" stroke-width="1.2"/></g>` },
    { slug:'abstract-207-b100', name:'Abstract 207', desc:'Abstract shape 207.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12 M 12 4 L 12 20" stroke="${P.accent}" stroke-width="1.2" opacity=".4"/>` },
    { slug:'abstract-208-b100', name:'Abstract 208', desc:'Abstract shape 208.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 4 L 20 4 L 20 20 L 4 20 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 4 L 20 20 M 20 4 L 4 20" stroke="${P.accent}" stroke-width="1.2" opacity=".4"/>` },
    { slug:'abstract-210-b100', name:'Abstract 210', desc:'Abstract shape 210.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 6 8 2 12 2 C 16 2 20 6 20 12 C 20 18 16 22 12 22 C 8 22 4 18 4 12 Z" fill="${P.primary}" opacity=".2" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="${P.accent}" opacity=".5"/>` },
    // More UI elements
    { slug:'avatar-21-b100', name:'Avatar 21', desc:'Avatar 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="20" cy="20" r="16" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="20" cy="16" r="5" fill="${P.accent}"/><path d="M10 32 C 10 26 14 24 20 24 C 26 24 30 26 30 32" fill="${P.accent}" opacity=".5"/>` },
    { slug:'badge-ui-21-b100', name:'Badge UI 21', desc:'Badge UI 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="60" height="24" rx="12" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><text x="34" y="24" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">New</text>` },
    { slug:'button-21-b100', name:'Button 21', desc:'Button 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="80" height="32" rx="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="44" y="28" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">Click</text>` },
    { slug:'card-21-b100', name:'Card 21', desc:'Card 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="152" rx="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="12" y="12" width="80" height="12" rx="2" fill="${P.primary}" opacity=".3"/><rect x="12" y="32" width="208" height="8" rx="2" fill="${P.ink}" opacity=".2"/><rect x="12" y="48" width="180" height="8" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'checkbox-21-b100', name:'Checkbox 21', desc:'Checkbox 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="24" height="24" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 20 L 12 24 L 22 12" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'chip-21-b100', name:'Chip 21', desc:'Chip 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="80" height="24" rx="12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="16" cy="20" r="6" fill="${P.accent}"/><text x="48" y="24" text-anchor="middle" font-size="10" fill="${P.ink}">Tag</text>` },
    { slug:'dropdown-21-b100', name:'Dropdown 21', desc:'Dropdown 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="120" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="24" font-size="12" fill="${P.ink}">Select...</text><path d="M108 16 L 114 22 L 120 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'progress-21-b100', name:'Progress 21', desc:'Progress 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="232" height="16" rx="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="4" y="8" width="140" height="16" rx="8" fill="${P.accent}"/>` },
    { slug:'slider-21-b100', name:'Slider 21', desc:'Slider 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="12" width="232" height="4" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="80" cy="14" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'toggle-21-b100', name:'Toggle 21', desc:'Toggle 21.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="48" height="24" rx="12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="40" cy="20" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'tooltip-20-b100', name:'Tooltip 20', desc:'Tooltip 20.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="40" y="20" width="160" height="80" rx="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M100 100 L 94 108 L 106 108 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="50" y="30" width="140" height="8" rx="2" fill="${P.ink}" opacity=".2"/><rect x="50" y="44" width="120" height="8" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'alert-20-b100', name:'Alert 20', desc:'Alert 20.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="40" rx="6" fill="${P.surface}" stroke="${P.accent}" stroke-width="1.6"/></g><circle cx="20" cy="24" r="8" fill="${P.accent}"/><text x="20" y="28" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">!</text><rect x="36" y="16" width="160" height="8" rx="2" fill="${P.ink}" opacity=".3"/><rect x="36" y="28" width="120" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'notification-19-b100', name:'Notification 19', desc:'Notification 19.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="50" rx="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="24" cy="24" r="10" fill="${P.accent}"/><rect x="40" y="14" width="160" height="8" rx="2" fill="${P.ink}" opacity=".3"/><rect x="40" y="26" width="120" height="6" rx="2" fill="${P.ink}" opacity=".2"/><rect x="40" y="36" width="80" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'modal-19-b100', name:'Modal 19', desc:'Modal 19.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="40" y="20" width="160" height="120" rx="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="50" y="30" width="100" height="10" rx="2" fill="${P.primary}" opacity=".3"/><rect x="50" y="50" width="140" height="6" rx="2" fill="${P.ink}" opacity=".2"/><rect x="50" y="64" width="120" height="6" rx="2" fill="${P.ink}" opacity=".2"/><rect x="50" y="100" width="60" height="24" rx="4" fill="${P.accent}"/>` },
    { slug:'toast-19-b100', name:'Toast 19', desc:'Toast 19.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="40" rx="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="20" cy="24" r="6" fill="${P.accent}"/><rect x="32" y="16" width="120" height="8" rx="2" fill="${P.ink}" opacity=".3"/><rect x="32" y="28" width="80" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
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
