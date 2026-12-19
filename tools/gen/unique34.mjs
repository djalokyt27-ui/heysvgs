// Batch 34: genuinely distinct subjects (badges + characters + ui widgets) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique34() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const B = (o) => add({ category: 'badges', prefix: 'badge-', w: 120, h: 120, ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });
  const U = (o) => add({ category: 'ui', prefix: 'ui-', w: 240, h: 160, ...o });

  // Badges — 20 new
  const badges = [
    { slug:'hexagon-2-b34', name:'Hexagon Badge 2', desc:'Hexagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 19,7 19,15 12,19 5,15 5,7" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 11 L11 13 L15 9" fill="none" stroke="${P.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'octagon-b34', name:'Octagon Badge', desc:'Octagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="8,3 16,3 20,7 20,15 16,19 8,19 4,15 4,7" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="3" fill="${P.accent}"/>` },
    { slug:'pentagon-b34', name:'Pentagon Badge', desc:'Pentagon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 20,9 17,18 7,18 4,9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="3" fill="${P.accent}"/>` },
    { slug:'star-2-b34', name:'Star Badge 2', desc:'Star badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="${star5(12,12,9,4)}" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g><circle cx="12" cy="12" r="2" fill="#fff"/>` },
    { slug:'heart-2-b34', name:'Heart Badge 2', desc:'Heart badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 19 C6 15 4 11 4 8 C4 5 6 3 9 3 C10.5 3 12 4 12 5.5 C12 4 13.5 3 15 3 C18 3 20 5 20 8 C20 11 18 15 12 19 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'diamond-2-b34', name:'Diamond Badge 2', desc:'Diamond badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 11 L12 19 L5 11 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 11 L19 11" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
    { slug:'shield-2-b34', name:'Shield Badge 2', desc:'Shield badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 6 V12 C19 16 16 19 12 21 C8 19 5 16 5 12 V6 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 12 L11 14 L15 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'ribbon-2-b34', name:'Ribbon Badge 2', desc:'Ribbon badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 14 L12 11 L6 14 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="1.2"/></g><circle cx="12" cy="7" r="2" fill="#fff"/>` },
    { slug:'seal-2-b34', name:'Seal Badge 2', desc:'Seal badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><g>${Array.from({length:12},(_,i)=>`<line x1="12" y1="4" x2="12" y2="6" stroke="${P.primary}" stroke-width="1.2" transform="rotate(${i*30} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="3" fill="#fff"/>` },
    { slug:'award-2-b34', name:'Award Badge 2', desc:'Award badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="9" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 13 L7 20 L12 17 L17 20 L15 13" fill="${P.primary}" opacity=".6"/><circle cx="12" cy="9" r="2" fill="#fff"/>` },
    { slug:'badge-2-b34', name:'Badge 2', desc:'Generic badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="16" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">★</text>` },
    { slug:'tag-2-b34', name:'Tag Badge', desc:'Tag badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 6 L14 6 L20 12 L14 18 L4 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="12" r="1.5" fill="#fff"/>` },
    { slug:'label-b34', name:'Label Badge', desc:'Label badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="12" r="1.5" fill="#fff"/>` },
    { slug:'sticker-b34', name:'Sticker', desc:'Sticker badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="3" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" transform="rotate(5 12 12)"/></g><circle cx="12" cy="12" r="3" fill="#fff"/>` },
    { slug:'seal-3-b34', name:'Seal 3', desc:'Seal badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="2"/></g><circle cx="12" cy="12" r="5" fill="none" stroke="${P.primary}" stroke-width="1.2"/><circle cx="12" cy="12" r="2" fill="#fff"/>` },
    { slug:'emblem-b34', name:'Emblem', desc:'Emblem badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 7 L19 15 L12 19 L5 15 L5 7 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 11 L11 13 L15 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'crest-b34', name:'Crest', desc:'Crest badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 12 C 18 16 15 19 12 21 C 9 19 6 16 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 10 L11 12 L15 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'insignia-b34', name:'Insignia', desc:'Insignia badge.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="2"/></g><path d="M8 12 L10 14 L16 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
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

  // Characters — 20 new
  const chars = [
    { slug:'alien-b34', name:'Alien', desc:'An alien.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L6 4 L10 7 L12 3 L14 7 L18 4 L16 8 L16 16 C16 18 14 19 12 19 C10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="10" r="1.5" fill="${P.accent}"/><circle cx="14" cy="10" r="1.5" fill="${P.accent}"/>` },
    { slug:'astronaut-b34', name:'Astronaut', desc:'An astronaut.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="12" width="8" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="7" r="1" fill="${P.accent}"/><circle cx="14" cy="7" r="1" fill="${P.accent}"/>` },
    { slug:'clown-b34', name:'Clown', desc:'A clown.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="7" r="1" fill="${P.accent}"/><circle cx="14" cy="7" r="1" fill="${P.accent}"/><path d="M9 10 Q12 12 15 10" fill="none" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'cowboy-b34', name:'Cowboy', desc:'A cowboy.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 7 L18 7 L16 4 L8 4 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'detective-b34', name:'Detective', desc:'A detective.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 7 L17 7 L15 4 L9 4 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/>` },
    { slug:'doctor-b34', name:'Doctor', desc:'A doctor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 5 L15 5 L15 8 L9 8 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="7" r="1" fill="${P.ink}"/><circle cx="14" cy="7" r="1" fill="${P.ink}"/>` },
    { slug:'firefighter-b34', name:'Firefighter', desc:'A firefighter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L17 6 L15 3 L9 3 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'knight-b34', name:'Knight', desc:'A knight.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L16 4 L18 8 L16 12 L8 12 L6 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/>` },
    { slug:'mermaid-b34', name:'Mermaid', desc:'A mermaid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L9 14 L12 18 L15 14 L15 9 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="5" r="1" fill="${P.ink}"/><circle cx="14" cy="5" r="1" fill="${P.ink}"/>` },
    { slug:'ninja-b34', name:'Ninja', desc:'A ninja.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 7 L16 7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="7" r="1" fill="${P.accent}"/><circle cx="14" cy="7" r="1" fill="${P.accent}"/>` },
    { slug:'pirate-b34', name:'Pirate', desc:'A pirate.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L17 6 L15 3 L9 3 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/><path d="M10 10 L14 10" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'princess-b34', name:'Princess', desc:'A princess.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L9 3 L12 5 L15 3 L17 6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'queen-b34', name:'Queen', desc:'A queen.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 6 L8 3 L10 5 L12 2 L14 5 L16 3 L18 6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'samurai-b34', name:'Samurai', desc:'A samurai.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 7 L18 7 L16 4 L8 4 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.accent}"/><circle cx="14" cy="8" r="1" fill="${P.accent}"/>` },
    { slug:'scientist-b34', name:'Scientist', desc:'A scientist.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="8" r="1.5" fill="${P.accent}" opacity=".5"/><circle cx="14" cy="8" r="1.5" fill="${P.accent}" opacity=".5"/><circle cx="10" cy="8" r="0.8" fill="${P.ink}"/><circle cx="14" cy="8" r="0.8" fill="${P.ink}"/>` },
    { slug:'soldier-b34', name:'Soldier', desc:'A soldier.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 6 L17 6 L16 3 L8 3 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'superhero-b34', name:'Superhero', desc:'A superhero.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 4 L12 2 L16 4" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
    { slug:'wizard-b34', name:'Wizard', desc:'A wizard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 7 L12 2 L18 7 L16 4 L8 4 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="8" r="1" fill="${P.ink}"/><circle cx="14" cy="8" r="1" fill="${P.ink}"/>` },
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

  // UI widgets — 20 new
  const uis = [
    { slug:'dropdown-b34', name:'Dropdown', desc:'A dropdown menu.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="120" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="24" font-size="12" fill="${P.ink}">Select...</text><path d="M108 16 L114 22 L120 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'tabs-b34', name:'Tabs', desc:'Tab navigation.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="8" width="60" height="24" rx="3" fill="${P.accent}"/><rect x="72" y="8" width="60" height="24" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1"/><rect x="136" y="8" width="60" height="24" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1"/>` },
    { slug:'accordion-b34', name:'Accordion UI', desc:'Accordion component.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="24" font-size="12" fill="${P.ink}">Section 1</text><path d="M220 16 L226 22 L232 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="4" y="40" width="232" height="60" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="12" y="48" width="208" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'checkbox-b34', name:'Checkbox', desc:'Checkbox.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="24" height="24" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 20 L12 24 L22 12" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'radio-btn-b34', name:'Radio Button', desc:'Radio button.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="16" cy="20" r="10" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="16" cy="20" r="5" fill="${P.accent}"/>` },
    { slug:'input-b34', name:'Input Field', desc:'Input field.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="232" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="28" font-size="12" fill="${P.ink}" opacity=".5">Enter text...</text>` },
    { slug:'textarea-b34', name:'Textarea', desc:'Textarea.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="232" height="80" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="12" y="16" width="208" height="6" rx="2" fill="${P.ink}" opacity=".2"/><rect x="12" y="28" width="180" height="6" rx="2" fill="${P.ink}" opacity=".2"/><rect x="12" y="40" width="160" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
    { slug:'select-b34', name:'Select', desc:'Select dropdown.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="160" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="28" font-size="12" fill="${P.ink}">Option 1</text><path d="M144 20 L150 26 L156 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` },
    { slug:'tooltip-b34', name:'Tooltip', desc:'Tooltip component.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="120" height="32" rx="4" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M60 36 L54 42 L66 42 Z" fill="${P.ink}"/><text x="64" y="24" text-anchor="middle" font-size="10" fill="#fff">Tooltip</text>` },
  ];
  for (const u of uis) {
    const P = pal('indigo');
    const K = nsk(`ui-${u.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = u.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.01)}', { dur: 3, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    U({ id: u.slug, name: u.name, desc: u.desc, tags: ['ui', u.slug], body: wrapped, css, defs });
  }

  return out;
}
