// Batch 8: tools, medical, science, office, misc distinct subjects.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique8() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const palettes = ['indigo','coral','mint','sun','sky','grape','lime','slate','rose','ocean','candy','forest','midnight','fire'];

  const items = [
    { slug:'bandage', name:'Bandage', desc:'A bandage.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="10" width="12" height="4" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M8 10 L8 14 M10 10 L10 14 M12 10 L12 14 M14 10 L14 14 M16 10 L16 14" stroke="${P.accent}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'beaker', name:'Beaker', desc:'A beaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L8 10 L5 18 C4.5 19.5 6 20 8 20 L16 20 C18 20 19.5 19.5 19 18 L16 10 L16 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M8 4 L16 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><rect x="9" y="14" width="6" height="4" fill="${P.accent}" opacity=".5"/>` },
    { slug:'bone', name:'Bone', desc:'A bone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 C4 10 4 8 6 8 C8 8 8 10 8 12 L16 12 C16 10 16 8 18 8 C20 8 20 10 18 10 C16 10 16 12 16 14 L8 14 C8 12 8 14 6 14 C4 14 4 12 6 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'brain', name:'Brain', desc:'A brain.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 C6 6 5 8 5 10 C5 12 6 13 7 14 C6 15 5 16 5 18 C5 20 7 21 9 21 L12 21 L12 6 C10 6 9 5 8 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M16 6 C18 6 19 8 19 10 C19 12 18 13 17 14 C18 15 19 16 19 18 C19 20 17 21 15 21 L12 21 L12 6 C14 6 15 5 16 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'briefcase-medical', name:'Medical Briefcase', desc:'Medical briefcase.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="9" width="16" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 9 L9 7 C9 6 10 5 12 5 C14 5 15 6 15 7 L15 9" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M12 12 L12 17 M9.5 14.5 L14.5 14.5" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'calendar-heart', name:'Calendar Heart', desc:'Calendar with heart.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="14" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L20 10" stroke="${P.primary}" stroke-width="1.4"/><path d="M8 4 L8 7 M16 4 L16 7" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M12 17 C10 15 9 14 9 12.5 C9 11.5 10 11 11 11 C11.5 11 12 11.5 12 12 C12 11.5 12.5 11 13 11 C14 11 15 11.5 15 12.5 C15 14 14 15 12 17 Z" fill="${P.accent}"/>` },
    { slug:'capsule', name:'Capsule', desc:'A capsule.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="9" width="16" height="6" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M4 9 L12 9 L12 15 L4 15 Z" fill="${P.accent}" opacity=".6"/><path d="M12 9 L20 9 L20 15 L12 15 Z" fill="${P.primary}" opacity=".3"/>` },
    { slug:'clipboard-list', name:'Clipboard List', desc:'Clipboard list.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="14" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="4" width="6" height="3" rx="1" fill="${P.accent}"/><path d="M8 10 L16 10 M8 13 L16 13 M8 16 L13 16" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/><circle cx="7" cy="10" r="0.6" fill="${P.accent}"/><circle cx="7" cy="13" r="0.6" fill="${P.accent}"/><circle cx="7" cy="16" r="0.6" fill="${P.accent}"/>` },
    { slug:'dna', name:'DNA', desc:'DNA helix.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M7 4 C7 8 17 8 17 12 C17 16 7 16 7 20" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M17 4 C17 8 7 8 7 12 C7 16 17 16 17 20" fill="none" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/><path d="M8 6 L16 6 M9 10 L15 10 M9 14 L15 14 M8 18 L16 18" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
    { slug:'dropper', name:'Dropper', desc:'A dropper.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L14 4 L14 10 L12 12 L10 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><rect x="11" y="12" width="2" height="8" fill="${P.accent}"/><circle cx="12" cy="20" r="1.5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1"/>` },
    { slug:'ear', name:'Ear', desc:'An ear.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 C6 6 5 8 5 10 C5 12 6 13 7 14 C6 15 5 16 5 18 C5 20 7 21 9 21 L12 21 L12 6 C10 6 9 5 8 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 10 C11 10 12 11 12 13 C12 15 11 16 10 16" fill="none" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'first-aid', name:'First Aid', desc:'First aid.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="5" y="7" width="14" height="10" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 9 L12 15 M9 12 L15 12" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'flask-lab', name:'Flask Lab', desc:'Lab flask.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L14 4 L14 9 L19 18 C19.5 19 18.5 20 17 20 L7 20 C5.5 20 4.5 19 5 18 L10 9 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 4 L14 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><rect x="8" y="15" width="8" height="3" fill="${P.accent}" opacity=".5"/>` },
    { slug:'hand', name:'Hand', desc:'A hand.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 L8 12 M11 5 L11 12 M14 5 L14 12 M17 7 L17 12" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M6 12 L18 12 L17 20 L7 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'heart-pulse', name:'Heart Pulse', desc:'Heart pulse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 20 C6 16 4 12 4 9 C4 6 6 4 9 4 C10.5 4 12 5 12 6.5 C12 5 13.5 4 15 4 C18 4 20 6 20 9 C20 12 18 16 12 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L7 12 L9 8 L12 16 L15 10 L17 12 L20 12" fill="none" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'lungs', name:'Lungs', desc:'Lungs.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 6 L12 10 M8 10 C6 10 5 12 5 15 C5 18 7 20 9 20 L11 20 L11 10 M16 10 C18 10 19 12 19 15 C19 18 17 20 15 20 L13 20 L13 10" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'microscope', name:'Microscope', desc:'A microscope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L8 8 L12 8 L12 4 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 8 L10 12 L6 18 L18 18 M10 12 L14 12" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="18" r="1.5" fill="${P.accent}"/>` },
    { slug:'pulse', name:'Pulse', desc:'Pulse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M3 12 L7 12 L9 6 L12 18 L15 9 L17 12 L21 12" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    { slug:'stethoscope', name:'Stethoscope', desc:'A stethoscope.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 6 L6 12 C6 15 8 16 10 16 L14 16 C16 16 18 15 18 12 L18 6" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="12" cy="19" r="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><path d="M10 16 L10 19 M14 16 L14 19" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'syringe', name:'Syringe', desc:'A syringe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="10" width="10" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M16 10 L20 6 M16 14 L20 18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><path d="M6 10 L6 14 M4 12 L6 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><rect x="8" y="11" width="4" height="2" fill="${P.accent}"/>` },
    { slug:'teeth', name:'Teeth', desc:'Teeth.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 8 L19 8 L19 16 L5 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M5 12 L19 12" stroke="${P.primary}" stroke-width="1" opacity=".5"/><path d="M9 8 L9 16 M13 8 L13 16 M17 8 L17 16" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'tongue', name:'Tongue', desc:'A tongue.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 C6 6 8 5 10 5 L14 5 C16 5 18 6 18 8 L18 14 C18 17 16 19 12 19 C8 19 6 17 6 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 19 L10 16 M14 19 L14 16" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    // Office / tools
    { slug:'notebook', name:'Notebook', desc:'A notebook.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="4" width="12" height="16" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 4 L8 20" stroke="${P.primary}" stroke-width="1.2"/><path d="M10 7 L16 7 M10 10 L16 10 M10 13 L16 13 M10 16 L14 16" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'pen', name:'Pen', desc:'A pen.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 20 L6 16 L16 6 L18 8 L8 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M16 6 L18 4 L20 6 L18 8 Z" fill="${P.accent}"/>` },
    { slug:'stapler', name:'Stapler', desc:'A stapler.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L20 12 L18 16 L6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><rect x="6" y="8" width="12" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'tape', name:'Tape', desc:'A tape roll.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="4" fill="${P.accent}"/><path d="M12 4 L12 8 M8 12 L4 12" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
  ];

  for (const o of items) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}-u8`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.2, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: `${o.slug}-u8`, name: o.name, desc: o.desc, tags: ['icon', o.slug], body: wrapped, css, defs });
  }

  return out;
}
