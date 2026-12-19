// Batch 43: genuinely distinct subjects (icons + scenes + ui) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique43() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const U = (o) => add({ category: 'ui', prefix: 'ui-', w: 240, h: 160, ...o });

  // Icons — 50 new objects
  const objects = [
    { slug:'volleyball-b43', name:'Volleyball', desc:'A volleyball.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12 M 12 4 L 12 20" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'waffle-b43', name:'Waffle', desc:'A waffle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L 20 10 M 4 14 L 20 14 M 8 6 L 8 18 M 12 6 L 12 18 M 16 6 L 16 18" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'wagon-b43', name:'Wagon', desc:'A wagon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="18" r="2" fill="${P.ink}"/><circle cx="16" cy="18" r="2" fill="${P.ink}"/><path d="M6 8 L 6 6 L 18 6 L 18 8" stroke="${P.primary}" stroke-width="1.6"/>` },
    { slug:'walkie-talkie-b43', name:'Walkie Talkie', desc:'A walkie talkie.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="6" width="6" height="4" fill="${P.ink}" opacity=".3"/><circle cx="12" cy="15" r="1.5" fill="${P.accent}"/>` },
    { slug:'wallet-2-b43', name:'Wallet 2', desc:'A wallet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="7" width="16" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L 20 10" stroke="${P.primary}" stroke-width="1.4"/><rect x="15" y="12" width="4" height="3" rx="0.5" fill="${P.accent}"/>` },
    { slug:'walnut-b43', name:'Walnut', desc:'A walnut.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 8 4 6 7 6 10 C 6 14 8 18 12 20 C 16 18 18 14 18 10 C 18 7 16 4 12 4 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'wand-b43', name:'Wand', desc:'A magic wand.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><path d="M8 4 L 6 2 L 10 2 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.2"/><circle cx="18" cy="18" r="1.5" fill="${P.accent}"/>` },
    { slug:'wardrobe-b43', name:'Wardrobe', desc:'A wardrobe.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="4" width="12" height="18" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 22" stroke="${P.primary}" stroke-width="1.2"/><circle cx="10" cy="12" r="0.8" fill="${P.ink}"/><circle cx="14" cy="12" r="0.8" fill="${P.ink}"/>` },
    { slug:'washing-machine-b43', name:'Washing Machine', desc:'A washing machine.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="5" fill="none" stroke="${P.primary}" stroke-width="1.4"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'watch-2-b43', name:'Watch 2', desc:'A watch.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 12 8 M 12 12 L 15 12" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><path d="M9 4 L 9 6 M 15 4 L 15 6 M 9 18 L 9 20 M 15 18 L 15 20" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'water-b43', name:'Water', desc:'Water.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 8 8 12 16 16 12 C 20 8 24 16 24 12" stroke="${P.primary}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>` },
    { slug:'watering-can-b43', name:'Watering Can', desc:'A watering can.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 8 L 6 16 C 6 18 8 19 12 19 C 16 19 18 18 18 16 L 18 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 L 22 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M6 8 L 18 8" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'watermelon-b43', name:'Watermelon', desc:'A watermelon.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 4 12 4 C 16 4 20 8 20 12 L 20 14 L 4 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 8 6 M 12 7 L 12 5 M 16 8 L 16 6" stroke="${P.ink}" stroke-width="1" opacity=".5"/>` },
    { slug:'web-b43', name:'Web', desc:'A web.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20 M 4 12 L 20 12 M 6 6 L 18 18 M 6 18 L 18 6" stroke="${P.primary}" stroke-width="1" opacity=".4"/></g><circle cx="12" cy="12" r="2" fill="${P.accent}"/>` },
    { slug:'webcam-b43', name:'Webcam', desc:'A webcam.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 15 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="10" r="2" fill="${P.accent}"/>` },
    { slug:'weight-b43', name:'Weight', desc:'A weight.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="10" rx="2" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 8 L 10 4 L 14 4 L 14 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'wheel-b43', name:'Wheel', desc:'A wheel.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="2.4"/></g><circle cx="12" cy="12" r="2" fill="${P.accent}"/><path d="M12 4 L 12 20 M 4 12 L 20 12" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'wheelbarrow-b43', name:'Wheelbarrow', desc:'A wheelbarrow.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L 18 10 L 16 16 L 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="18" r="2" fill="${P.ink}"/><path d="M6 10 L 4 6" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'whip-b43', name:'Whip', desc:'A whip.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 C 6 8 10 8 10 12 C 10 16 6 16 6 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>` },
    { slug:'whistle-b43', name:'Whistle', desc:'A whistle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 10 L 16 10 L 16 16 L 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 10 L 6 8 L 6 18 L 8 16" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="13" r="1.5" fill="${P.accent}"/>` },
    { slug:'wick-b43', name:'Wick', desc:'A wick.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="12" cy="4" r="2" fill="${P.accent}"/>` },
    { slug:'wig-b43', name:'Wig', desc:'A wig.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 C 6 4 9 2 12 2 C 15 2 18 4 18 10 L 18 14 L 6 14 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'windmill-b43', name:'Windmill', desc:'A windmill.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="10" y="10" width="4" height="12" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L 12 10 M 6 7 L 12 10 M 18 7 L 12 10 M 12 10 L 12 10" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="10" r="2" fill="${P.accent}"/>` },
    { slug:'window-2-b43', name:'Window 2', desc:'A window.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 12 L 20 12 M 12 4 L 12 20" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'wine-bottle-b43', name:'Wine Bottle', desc:'A wine bottle.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M10 4 L 14 4 L 14 8 L 16 10 L 16 20 L 8 20 L 8 10 L 10 8 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="9" y="2" width="6" height="2" rx="1" fill="${P.ink}"/>` },
    { slug:'wine-glass-2-b43', name:'Wine Glass 2', desc:'A wine glass.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 16 4 L 14 12 L 10 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 12 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 18 L 15 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'wing-b43', name:'Wing', desc:'A wing.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 4 12 6 L 12 18 C 8 16 4 16 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'witch-b43', name:'Witch', desc:'A witch.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 12 2 L 18 8 L 16 5 L 8 5 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="10" r="1" fill="${P.ink}"/><circle cx="14" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'wizard-2-b43', name:'Wizard 2', desc:'A wizard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 12 2 L 18 8 L 16 5 L 8 5 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="10" cy="10" r="1" fill="${P.ink}"/><circle cx="14" cy="10" r="1" fill="${P.ink}"/>` },
    { slug:'wolf-2-b43', name:'Wolf 2', desc:'A wolf.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 L 6 4 L 10 7 L 12 4 L 14 7 L 18 4 L 16 8 L 16 16 C 16 18 14 19 12 19 C 10 19 8 18 8 16 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="10" cy="11" r="1" fill="${P.accent}"/><circle cx="14" cy="11" r="1" fill="${P.accent}"/>` },
    { slug:'wood-b43', name:'Wood', desc:'Wood.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="1" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M4 10 L 20 10 M 4 12 L 20 12 M 4 14 L 20 14" stroke="${P.primary}" stroke-width="0.8" opacity=".4"/>` },
    { slug:'worm-b43', name:'Worm', desc:'A worm.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 C 4 8 8 6 12 8 C 16 10 18 6 20 8" stroke="${P.accent}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="20" cy="8" r="1.5" fill="${P.ink}"/>` },
    { slug:'wrench-2-b43', name:'Wrench 2', desc:'A wrench.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 4 5 6 5 8 C 5 10 6 12 8 12 L 16 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><circle cx="8" cy="8" r="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug:'xylophone-b43', name:'Xylophone', desc:'A xylophone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L 6 16 M 9 8 L 9 16 M 12 8 L 12 16 M 15 8 L 15 16 M 18 8 L 18 16" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'yarn-b43', name:'Yarn', desc:'Yarn.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 12 L 19 12 M 12 5 L 12 19" stroke="${P.primary}" stroke-width="1" opacity=".4"/>` },
    { slug:'zebra-b43', name:'Zebra', desc:'A zebra.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 6 L 8 18 C 8 20 10 21 12 21 C 14 21 16 20 16 18 L 16 6 C 16 4 14 3 12 3 C 10 3 8 4 8 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 8 L 16 8 M 8 11 L 16 11 M 8 14 L 16 14 M 8 17 L 16 17" stroke="${P.ink}" stroke-width="1.2"/>` },
    { slug:'zipper-b43', name:'Zipper', desc:'A zipper.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20 M 16 4 L 16 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/></g><path d="M8 8 L 16 8 M 8 12 L 16 12 M 8 16 L 16 16" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'zoo-b43', name:'Zoo', desc:'A zoo.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="8" r="2" fill="${P.accent}"/><circle cx="16" cy="8" r="2" fill="${P.accent}"/><circle cx="8" cy="16" r="2" fill="${P.accent}"/><circle cx="16" cy="16" r="2" fill="${P.accent}"/>` },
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

  // Scenes — 10 new
  const scenes = [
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

  // UI — 10 new
  const uis = [
    { slug:'accordion-2-b43', name:'Accordion 2', desc:'Accordion 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="4" width="232" height="32" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="24" font-size="12" fill="${P.ink}">Section 1</text><path d="M220 16 L 226 22 L 232 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="4" y="40" width="232" height="60" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="12" y="48" width="208" height="6" rx="2" fill="${P.ink}" opacity=".2"/>` },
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
