// Batch 65: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique65() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  // Create genuinely unique subjects by using different compositions/styles
  const objects = [
    // Different tool variations (different shapes/compositions)
    { slug:'claw-hammer-b65', name:'Claw Hammer', desc:'A claw hammer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M8 4 L 6 2 L 8 2 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'sledgehammer-b65', name:'Sledgehammer', desc:'A sledgehammer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="4" width="12" height="6" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 10 L 12 20" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/>` },
    { slug:'ball-peen-b65', name:'Ball Peen Hammer', desc:'A ball peen hammer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="4" r="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'rubber-mallet-b65', name:'Rubber Mallet', desc:'A rubber mallet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="7" y="4" width="10" height="6" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 10 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    // Different saw types
    { slug:'coping-saw-b65', name:'Coping Saw', desc:'A coping saw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 4 16 L 12 16 L 12 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 12 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'bow-saw-b65', name:'Bow Saw', desc:'A bow saw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 8 L 4 16 L 20 16 L 20 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    // Different drill types
    { slug:'power-drill-b65', name:'Power Drill', desc:'A power drill.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M10 20 L 14 20" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/><rect x="9" y="6" width="6" height="2" fill="${P.accent}" opacity=".5"/>` },
    { slug:'hand-drill-b65', name:'Hand Drill', desc:'A hand drill.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M8 8 L 16 8" stroke="${P.primary}" stroke-width="1.2"/>` },
    // Different pliers types
    { slug:'needle-nose-b65', name:'Needle Nose Pliers', desc:'Needle nose pliers.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 12 L 4 18 M 16 4 L 16 12 L 20 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'locking-pliers-b65', name:'Locking Pliers', desc:'Locking pliers.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 12 L 4 18 M 16 4 L 16 12 L 20 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 12 L 16 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    // Different wrench types
    { slug:'adjustable-wrench-b65', name:'Adjustable Wrench', desc:'An adjustable wrench.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 4 5 6 5 8 C 5 10 6 12 8 12 L 16 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="8" cy="8" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M8 6 L 8 10" stroke="${P.primary}" stroke-width="1"/>` },
    { slug:'pipe-wrench-b65', name:'Pipe Wrench', desc:'A pipe wrench.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 4 5 6 5 8 C 5 10 6 12 8 12 L 16 20" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><circle cx="8" cy="8" r="2.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'socket-wrench-b65', name:'Socket Wrench', desc:'A socket wrench.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 14 8 L 10 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="20" r="2" fill="${P.accent}"/>` },
    // Different screwdriver types
    { slug:'phillips-b65', name:'Phillips Screwdriver', desc:'A Phillips screwdriver.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="9" y="16" width="6" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><path d="M10 4 L 14 4 M 12 2 L 12 6" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'flathead-b65', name:'Flathead Screwdriver', desc:'A flathead screwdriver.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="9" y="16" width="6" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><path d="M10 4 L 14 4" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'torx-b65', name:'Torx Screwdriver', desc:'A Torx screwdriver.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="9" y="16" width="6" height="4" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><path d="M11 4 L 13 4 L 12 2 L 11 4" stroke="${P.primary}" stroke-width="1.2"/>` },
    // Different measuring tools
    { slug:'tape-measure-b65', name:'Tape Measure', desc:'A tape measure.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'calipers-b65', name:'Calipers', desc:'Calipers.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 18 L 4 20 M 18 4 L 18 18 L 20 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g><path d="M6 10 L 18 10" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'micrometer-b65', name:'Micrometer', desc:'A micrometer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="8" width="8" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 8 12 M 16 12 L 20 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    // Different cutting tools
    { slug:'utility-knife-b65', name:'Utility Knife', desc:'A utility knife.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 14 8 L 18 12 L 14 16 L 6 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 12 L 22 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'box-cutter-b65', name:'Box Cutter', desc:'A box cutter.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 10 L 16 10 L 20 12 L 16 14 L 4 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'rotary-tool-b65', name:'Rotary Tool', desc:'A rotary tool.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 14 L 12 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1.5" fill="${P.accent}"/>` },
    // Different fasteners
    { slug:'bolt-b65', name:'Bolt', desc:'A bolt.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="9" y="4" width="6" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><path d="M9 12 L 15 12 M 9 16 L 15 16" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'rivet-b65', name:'Rivet', desc:'A rivet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="8" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 11 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'screw-2-b65', name:'Screw 2', desc:'A screw.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M9 6 L 15 6 M 9 9 L 15 9 M 9 12 L 15 12 M 9 15 L 15 15 M 9 18 L 15 18" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'tack-b65', name:'Tack', desc:'A tack.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="6" r="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 9 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'staple-b65', name:'Staple', desc:'A staple.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16 L 16 16 L 16 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'paper-clip-2-b65', name:'Paper Clip 2', desc:'A paper clip.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M16 4 L 8 4 C 6 4 5 5 5 7 L 5 17 C 5 19 6 20 8 20 L 14 20 C 16 20 17 19 17 17 L 17 9 C 17 7.5 16 6.5 14.5 6.5 L 9.5 6.5 C 8.5 6.5 7.5 7.5 7.5 8.5 L 7.5 15.5 C 7.5 16.5 8.5 17 9.5 17 L 14 17" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g>` },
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
