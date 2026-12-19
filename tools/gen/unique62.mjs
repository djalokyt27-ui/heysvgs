// Batch 62: genuinely distinct subjects (icons) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique62() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });

  const objects = [
    // Zodiac signs (genuinely new subjects)
    { slug:'aries-b62', name:'Aries', desc:'Aries zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 18 C 6 14 6 8 8 6 C 10 4 12 6 12 8 C 12 6 14 4 16 6 C 18 8 18 14 16 18" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'taurus-b62', name:'Taurus', desc:'Taurus zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="5" fill="none" stroke="${P.primary}" stroke-width="2"/></g><path d="M8 8 C 6 4 8 2 10 4 M 16 8 C 18 4 16 2 14 4" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'gemini-b62', name:'Gemini', desc:'Gemini zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 20 M 16 4 L 16 20 M 8 4 L 16 4 M 8 20 L 16 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'cancer-b62', name:'Cancer', desc:'Cancer zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 8 C 6 6 6 12 8 14 C 10 16 12 14 12 12 C 12 10 10 8 8 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M16 8 C 18 6 18 12 16 14 C 14 16 12 14 12 12 C 12 10 14 8 16 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g>` },
    { slug:'leo-b62', name:'Leo', desc:'Leo zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="5" fill="none" stroke="${P.primary}" stroke-width="2"/></g><path d="M17 12 L 17 6 L 12 6" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'virgo-b62', name:'Virgo', desc:'Virgo zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 L 8 16 C 8 18 10 20 12 20 L 14 20 C 16 20 18 18 18 16 L 18 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    { slug:'libra-b62', name:'Libra', desc:'Libra zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 12 L 18 12 M 8 16 L 16 16" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M8 8 C 6 6 6 12 8 14 C 10 16 14 16 16 14 C 18 12 18 6 16 8" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'scorpio-b62', name:'Scorpio', desc:'Scorpio zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L 6 14 C 6 16 8 18 10 18 L 12 18 C 14 18 16 16 16 14 L 16 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M16 14 L 18 16 L 20 14" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/>` },
    { slug:'sagittarius-b62', name:'Sagittarius', desc:'Sagittarius zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 18 L 18 6 M 14 6 L 18 6 L 18 10" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g><path d="M6 10 L 10 14" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'aquarius-b62', name:'Aquarius', desc:'Aquarius zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 10 C 7 7 9 13 12 10 C 15 7 17 13 20 10 M 4 16 C 7 13 9 19 12 16 C 15 13 17 19 20 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>` },
    { slug:'pisces-b62', name:'Pisces', desc:'Pisces zodiac.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M8 4 C 6 6 6 12 8 14 C 10 16 12 14 12 12 C 12 10 10 8 8 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/><path d="M16 4 C 18 6 18 12 16 14 C 14 16 12 14 12 12 C 12 10 14 8 16 8 Z" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 8 L 12 16" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    // Playing cards
    { slug:'ace-spades-b62', name:'Ace of Spades', desc:'Ace of spades.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 16 10 L 12 16 L 8 10 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 16 L 14 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'ace-hearts-b62', name:'Ace of Hearts', desc:'Ace of hearts.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 18 C 6 14 4 10 4 7 C 4 4 6 3 9 3 C 10.5 3 12 4 12 5.5 C 12 4 13.5 3 15 3 C 18 3 20 4 20 7 C 20 10 18 14 12 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'ace-diamonds-b62', name:'Ace of Diamonds', desc:'Ace of diamonds.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 18 12 L 12 20 L 6 12 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g>` },
    { slug:'ace-clubs-b62', name:'Ace of Clubs', desc:'Ace of clubs.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 6 C 10 6 8 8 8 10 C 8 12 10 13 12 12 C 14 13 16 12 16 10 C 16 8 14 6 12 6 Z" fill="${P.ink}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 12 L 12 18" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    // Dice
    { slug:'dice-1-b62', name:'Dice 1', desc:'Dice showing 1.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="1.5" fill="${P.ink}"/>` },
    { slug:'dice-2-b62', name:'Dice 2', desc:'Dice showing 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="15" cy="15" r="1.5" fill="${P.ink}"/>` },
    { slug:'dice-3-b62', name:'Dice 3', desc:'Dice showing 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="12" cy="12" r="1.5" fill="${P.ink}"/><circle cx="15" cy="15" r="1.5" fill="${P.ink}"/>` },
    { slug:'dice-4-b62', name:'Dice 4', desc:'Dice showing 4.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="15" cy="9" r="1.5" fill="${P.ink}"/><circle cx="9" cy="15" r="1.5" fill="${P.ink}"/><circle cx="15" cy="15" r="1.5" fill="${P.ink}"/>` },
    { slug:'dice-5-b62', name:'Dice 5', desc:'Dice showing 5.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="15" cy="9" r="1.5" fill="${P.ink}"/><circle cx="12" cy="12" r="1.5" fill="${P.ink}"/><circle cx="9" cy="15" r="1.5" fill="${P.ink}"/><circle cx="15" cy="15" r="1.5" fill="${P.ink}"/>` },
    { slug:'dice-6-b62', name:'Dice 6', desc:'Dice showing 6.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="15" cy="9" r="1.5" fill="${P.ink}"/><circle cx="9" cy="12" r="1.5" fill="${P.ink}"/><circle cx="15" cy="12" r="1.5" fill="${P.ink}"/><circle cx="9" cy="15" r="1.5" fill="${P.ink}"/><circle cx="15" cy="15" r="1.5" fill="${P.ink}"/>` },
    // Mathematical symbols
    { slug:'plus-sign-b62', name:'Plus Sign', desc:'Plus sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 L 12 20 M 4 12 L 20 12" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g>` },
    { slug:'minus-sign-b62', name:'Minus Sign', desc:'Minus sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g>` },
    { slug:'multiply-b62', name:'Multiply', desc:'Multiply sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 6 L 18 18 M 18 6 L 6 18" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g>` },
    { slug:'divide-b62', name:'Divide', desc:'Divide sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 20 12" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="12" cy="6" r="1.5" fill="${P.primary}"/><circle cx="12" cy="18" r="1.5" fill="${P.primary}"/>` },
    { slug:'equals-b62', name:'Equals', desc:'Equals sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 9 L 20 9 M 4 15 L 20 15" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g>` },
    { slug:'percent-b62', name:'Percent', desc:'Percent sign.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="7" cy="7" r="2.5" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="17" r="2.5" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 18 L 18 6" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'sqrt-b62', name:'Square Root', desc:'Square root.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 12 L 8 20 L 12 4 L 20 4" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` },
    { slug:'integral-b62', name:'Integral', desc:'Integral.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 4 C 8 4 8 8 8 12 C 8 16 8 20 12 20" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" fill="none"/></g>` },
    // Emotions/expressions
    { slug:'sad-b62', name:'Sad', desc:'Sad face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/><path d="M8 16 Q 12 13 16 16" fill="none" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'angry-b62', name:'Angry', desc:'Angry face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 8 L 9 10 M 17 8 L 15 10" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="11" r="1" fill="${P.ink}"/><circle cx="15" cy="11" r="1" fill="${P.ink}"/><path d="M8 16 L 16 16" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'surprised-b62', name:'Surprised', desc:'Surprised face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="9" r="1.5" fill="${P.ink}"/><circle cx="15" cy="9" r="1.5" fill="${P.ink}"/><circle cx="12" cy="16" r="2" fill="${P.ink}"/>` },
    { slug:'neutral-b62', name:'Neutral', desc:'Neutral face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/><path d="M8 15 L 16 15" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'love-b62', name:'Love', desc:'Love face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 9 C 8 7 9 6 10 6 C 11 6 12 7 12 8 C 12 7 13 6 14 6 C 15 6 16 7 16 9 C 16 11 14 13 12 15 C 10 13 8 11 8 9 Z" fill="${P.ink}"/><path d="M8 16 Q 12 18 16 16" fill="none" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'cool-b62', name:'Cool', desc:'Cool face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 9 L 11 9 L 10 11 Z" fill="${P.ink}"/><path d="M13 9 L 17 9 L 16 11 Z" fill="${P.ink}"/><path d="M8 15 L 16 15" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'wink-b62', name:'Wink', desc:'Wink face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><path d="M14 9 L 16 11" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/><path d="M8 15 Q 12 18 16 15" fill="none" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'tired-b62', name:'Tired', desc:'Tired face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 9 L 10 10 M 14 9 L 17 10" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/><path d="M8 16 L 16 16" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'sick-b62', name:'Sick', desc:'Sick face.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="9" cy="10" r="1" fill="${P.ink}"/><circle cx="15" cy="10" r="1" fill="${P.ink}"/><path d="M8 16 Q 10 14 12 16 Q 14 14 16 16" fill="none" stroke="${P.ink}" stroke-width="1.4" stroke-linecap="round"/>` },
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
