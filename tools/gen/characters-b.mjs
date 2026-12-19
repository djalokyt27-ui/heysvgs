// Animated character mascots, part B (13 archetypes x 3 variants).
import { star5, sparkle, heart } from '../lib/shapes.mjs';
import {
  anim, bob, blinkAnim, twinkleCss, backdrop, ground, eyePair, limb, sparkles, bubbles, bubbleCss,
} from '../lib/char-helpers.mjs';

const ink = (P, w = 5) => `stroke="${P.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const bind = (P) => (a = 5, b) => (typeof a === 'number' ? ink(P, a) : ink(a, b));

/* ------------------------------------------------------------------ */
/* 14. Brew (coffee cup)                                               */
/* ------------------------------------------------------------------ */
const brew = {
  slug: 'brew', name: 'Brew', desc: 'a cozy smiling coffee cup with curling steam',
  tags: ['coffee', 'cup', 'cafe', 'drink', 'mascot'],
  variants: [
    { name: 'coral', label: 'Coral', pal: 'coral' },
    { name: 'indigo', label: 'Indigo', pal: 'indigo' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
  ],
  draw(P, K) {
    const S = bind(P);
    const steam = (d, delay) =>
      `<g class="${K.cls('steam')}" style="animation-delay:calc(${delay}s * var(--svg-speed, 1))"><path d="${d}" stroke="${P.deep}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
    const scene =
      backdrop(P, sparkles(P, K, [[38, 72, 8, 0], [202, 82, 7, 0.8], [38, 158, 6, 1.3]])) +
      ground(P, 66) +
      `<g class="${K.cls('body')}">` +
      steam('M96 92 C 86 76 104 66 94 44', -0.9) +
      steam('M120 88 C 110 70 128 58 118 34', -1.7) +
      steam('M144 92 C 134 76 152 66 142 44', -0.3) +
      limb('M172 132 H182 C 200 132 204 150 198 162 C 194 172 182 174 172 170', P.primary, P.ink, 24, 14) +
      `<ellipse cx="120" cy="202" rx="74" ry="10" fill="${P.secondary}" ${S(5)}/>` +
      `<path d="M66 112 H174 V170 C 174 190 158 202 138 202 H102 C 82 202 66 190 66 170 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="112" rx="54" ry="13" fill="${P.secondary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="113" rx="41" ry="7.5" fill="#7C4A2D"/>` +
      `<path d="M92 116 q10 5 22 5" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".35"/>` +
      `<path d="M78 150 V176" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>` +
      `${eyePair(K, 102, 138, 150, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="86" cy="164" r="6.5" fill="${P.blush}" opacity=".8"/><circle cx="154" cy="164" r="6.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M108 162 Q120 175 132 162" ${S(4)}/>` +
      `</g>`;
    const css =
      bob(K, 3, 3.4) +
      blinkAnim(K, 150, 4.6) +
      anim(K, 'steam', '0%{transform:translateY(8px);opacity:0}40%{opacity:.55}100%{transform:translateY(-24px);opacity:0}', { dur: 2.8, ease: 'ease-out' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 15. Nimbus (cloud)                                                  */
/* ------------------------------------------------------------------ */
const nimbus = {
  slug: 'nimbus', name: 'Nimbus', desc: 'a fluffy cloud with a little rain shower',
  tags: ['cloud', 'weather', 'rain', 'sky', 'mascot'],
  variants: [
    { name: 'sky', label: 'Sky', pal: 'sky' },
    { name: 'grape', label: 'Dusk', pal: 'grape' },
    {
      name: 'snow', label: 'Snow',
      pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#7DD3FC', accent: '#FBBF24', surface: '#E0F2FE', ink: '#0C4A6E', blush: '#FDA4AF', white: '#FFFFFF' },
    },
  ],
  draw(P, K) {
    const S = bind(P);
    const drop = (x, y, delay) =>
      `<g class="${K.cls('drop')}" style="animation-delay:calc(${delay}s * var(--svg-speed, 1))">` +
      `<path d="M${x} ${y} c 4 6 7 10 7 14 a 7 7 0 1 1 -14 0 c 0 -4 3 -8 7 -14 z" fill="${P.secondary}" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
    const scene =
      backdrop(P, `<path d="M198 52 a14 14 0 1 0 10 22 a12 12 0 1 1 -10 -22 Z" fill="${P.accent}" opacity=".7"/>` + sparkles(P, K, [[36, 68, 8, 0], [204, 146, 6, 0.8], [42, 156, 5, 1.3]])) +
      `<ellipse cx="120" cy="216" rx="46" ry="6" fill="${P.ink}" opacity=".08"/>` +
      `<g class="${K.cls('body')}">` +
      `<path d="M64 178 C 40 178 26 160 30 140 C 34 122 52 112 72 116 C 76 88 100 70 128 72 C 156 74 176 94 178 120 C 198 118 212 134 210 152 C 208 168 194 178 176 178 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M66 132 C 70 120 80 114 90 114" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>` +
      `${eyePair(K, 100, 140, 136, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="82" cy="150" r="7" fill="${P.blush}" opacity=".8"/><circle cx="158" cy="150" r="7" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M110 150 Q120 162 130 150" ${S(4.5)}/>` +
      `</g>` +
      drop(84, 180, 0) +
      drop(120, 188, -0.6) +
      drop(156, 180, -1.2);
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(3px)}50%{transform:translateY(-8px)}', { dur: 3.8 }) +
      blinkAnim(K, 136, 4.4) +
      anim(K, 'drop', '0%{transform:translateY(-6px);opacity:0}25%{opacity:1}100%{transform:translateY(18px);opacity:0}', { dur: 1.8, ease: 'ease-in' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 16. Astro (rocket)                                                  */
/* ------------------------------------------------------------------ */
const astro = {
  slug: 'astro', name: 'Astro', desc: 'a grinning rocket blasting off with flickering flames',
  tags: ['rocket', 'space', 'launch', 'startup', 'mascot'],
  variants: [
    { name: 'sky', label: 'Sky', pal: 'sky' },
    { name: 'coral', label: 'Coral', pal: 'coral' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, `<g transform="rotate(-20 198 60)"><circle cx="198" cy="60" r="12" fill="${P.accent}" ${S(4)}/><ellipse cx="198" cy="60" rx="21" ry="6" stroke="${P.ink}" stroke-width="3.5"/></g>` + sparkles(P, K, [[38, 72, 9, 0], [42, 150, 6, 0.7], [196, 136, 7, 1.1], [64, 38, 5, 1.5]])) +
      `<ellipse cx="120" cy="220" rx="40" ry="5" fill="${P.ink}" opacity=".08"/>` +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('flame')}">` +
      `<path d="M92 164 C 92 184 104 196 120 214 C 136 196 148 184 148 164 Z" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M106 164 C 106 178 112 188 120 198 C 128 188 134 178 134 164 Z" fill="#FEF3C7"/>` +
      `</g>` +
      `<path d="M78 116 C 54 124 44 150 44 178 L78 162 Z" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M162 116 C 186 124 196 150 196 178 L162 162 Z" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M120 28 C 152 52 164 96 164 138 V166 H76 V138 C 76 96 88 52 120 28 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M120 28 C 136 40 146 56 153 82 H87 C 94 56 104 40 120 28 Z" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M96 80 C 98 68 104 56 112 46" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>` +
      `<circle cx="120" cy="110" r="25" fill="${P.secondary}" ${S(5)}/>` +
      `<circle cx="120" cy="110" r="16" fill="#fff" ${S(3.5)}/>` +
      `${eyePair(K, 114, 126, 109, 3.6, 5, P.raw.ink)}` +
      `<path d="M115 116 Q120 121 125 116" ${S(P, 3)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(3px)}50%{transform:translateY(-8px)}', { dur: 3.1 }) +
      blinkAnim(K, 109, 4, 'eyes', 0.15) +
      anim(K, 'flame', '0%,100%{transform:scale(1,1)}50%{transform:scale(.9,1.14)}', { dur: 0.55, origin: '120px 164px' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 17. Croak (frog)                                                    */
/* ------------------------------------------------------------------ */
const croak = {
  slug: 'croak', name: 'Croak', desc: 'a bouncy frog with big glossy eyes and a wide grin',
  tags: ['frog', 'animal', 'pond', 'mascot', 'cute'],
  variants: [
    { name: 'lime', label: 'Lime', pal: 'lime' },
    { name: 'forest', label: 'Forest', pal: 'forest' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, `<circle cx="202" cy="66" r="5" fill="${P.secondary}"/><circle cx="38" cy="150" r="6" fill="${P.secondary}"/>` + sparkles(P, K, [[36, 70, 8, 0], [204, 150, 7, 0.8], [198, 38, 5, 1.3]])) +
      ground(P, 64) +
      `<g class="${K.cls('squish')}">` +
      `<circle cx="92" cy="86" r="27" fill="${P.primary}" ${S(5)}/><circle cx="148" cy="86" r="27" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M120 96 C 166 96 188 130 188 164 C 188 194 160 208 120 208 C 80 208 52 194 52 164 C 52 130 74 96 120 96 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="186" rx="46" ry="22" fill="${P.secondary}" opacity=".55"/>` +
      `<ellipse cx="94" cy="204" rx="17" ry="9" fill="${P.primary}" ${S(5)}/><ellipse cx="146" cy="204" rx="17" ry="9" fill="${P.primary}" ${S(5)}/>` +
      `<circle cx="92" cy="84" r="16" fill="#fff" ${S(4.5)}/><circle cx="148" cy="84" r="16" fill="#fff" ${S(4.5)}/>` +
      `${eyePair(K, 92, 148, 86, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="74" cy="158" r="8.5" fill="${P.blush}" opacity=".8"/><circle cx="166" cy="158" r="8.5" fill="${P.blush}" opacity=".8"/>` +
      `<circle cx="112" cy="128" r="2.5" fill="${P.ink}" opacity=".55"/><circle cx="128" cy="128" r="2.5" fill="${P.ink}" opacity=".55"/>` +
      `<path d="M84 148 Q120 182 156 148" ${S(5)}/>` +
      `</g>`;
    const css =
      anim(K, 'squish', '0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-5px) scale(.985,1.025)}', { dur: 2.2, origin: '120px 208px' }) +
      blinkAnim(K, 86, 5) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 18. Rex (dino)                                                      */
/* ------------------------------------------------------------------ */
const rex = {
  slug: 'rex', name: 'Rex', desc: 'a chubby little dinosaur with a wagging tail and tiny arms',
  tags: ['dino', 'dinosaur', 'rex', 'animal', 'mascot'],
  variants: [
    { name: 'forest', label: 'Forest', pal: 'forest' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
    { name: 'sky', label: 'Sky', pal: 'sky' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [200, 76, 7, 0.7], [36, 160, 6, 1.2]])) +
      ground(P, 64) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('tail')}"><path d="M156 174 C 190 192 216 180 220 148 C 204 162 188 162 168 150 Z" fill="${P.primary}" ${S(5)}/></g>` +
      `<path d="M84 102 L74 80 L102 92 Z" fill="${P.accent}" ${S(4.5)}/><path d="M110 92 L116 68 L138 88 Z" fill="${P.accent}" ${S(4.5)}/><path d="M146 94 L166 74 L166 102 Z" fill="${P.accent}" ${S(4.5)}/>` +
      `<ellipse cx="96" cy="204" rx="17" ry="9" fill="${P.primary}" ${S(5)}/><ellipse cx="144" cy="204" rx="17" ry="9" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M120 92 C 156 92 178 128 178 164 C 178 194 154 208 120 208 C 86 208 62 194 62 164 C 62 128 84 92 120 92 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="178" rx="38" ry="26" fill="${P.secondary}" opacity=".8"/>` +
      `<g class="${K.cls('armL')}">${limb('M64 158 Q50 156 48 142', P.primary, P.ink, 18, 9)}</g>` +
      `<g class="${K.cls('armR')}">${limb('M176 158 Q190 156 192 142', P.primary, P.ink, 18, 9)}</g>` +
      `${eyePair(K, 102, 138, 136, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="84" cy="152" r="7.5" fill="${P.blush}" opacity=".8"/><circle cx="156" cy="152" r="7.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M106 156 Q120 170 134 156" ${S(4.5)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 2.9) +
      blinkAnim(K, 136, 4.4) +
      anim(K, 'tail', 'from{transform:rotate(-7deg)}to{transform:rotate(8deg)}', { dur: 1.4, origin: '164px 176px', dir: 'alternate' }) +
      anim(K, 'armR', 'from{transform:rotate(-8deg)}to{transform:rotate(14deg)}', { dur: 1.2, origin: '176px 158px', dir: 'alternate' }) +
      anim(K, 'armL', 'from{transform:rotate(8deg)}to{transform:rotate(-14deg)}', { dur: 1.2, origin: '64px 158px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 19. Inky (octopus)                                                  */
/* ------------------------------------------------------------------ */
const inky = {
  slug: 'inky', name: 'Inky', desc: 'a bouncy octopus waving eight wiggly tentacles',
  tags: ['octopus', 'sea', 'ocean', 'animal', 'mascot'],
  variants: [
    { name: 'rose', label: 'Rose', pal: 'rose' },
    { name: 'grape', label: 'Grape', pal: 'grape' },
    { name: 'sky', label: 'Sky', pal: 'sky' },
  ],
  draw(P, K) {
    const S = bind(P);
    const legs = [
      ['M66 148 C 50 166 50 190 36 198', '66px 150px', 2.2, -0.3, -7],
      ['M86 160 C 78 180 88 196 76 206', '86px 162px', 1.9, -0.9, 6],
      ['M120 162 C 114 184 128 196 120 210', '120px 164px', 2.1, -1.4, -6],
      ['M154 160 C 162 180 152 196 164 206', '154px 162px', 1.9, -0.5, 6],
      ['M174 148 C 190 166 190 190 204 198', '174px 150px', 2.2, -1.1, 7],
    ];
    let legCss = '';
    const legMarkup = legs
      .map(([d, origin, dur, delay, deg], i) => {
        legCss += anim(K, `leg${i}`, `from{transform:rotate(${-deg}deg)}to{transform:rotate(${deg}deg)}`, { dur, origin, dir: 'alternate', delay });
        return `<g class="${K.cls('leg' + i)}">${limb(d, P.primary, P.ink, 26, 16)}</g>`;
      })
      .join('');
    const scene =
      backdrop(P, bubbles(P, K, [[40, 142, 5, 0.2], [200, 72, 6, 1.3], [198, 130, 4, 2.2], [42, 70, 4, 1.0]], 3.6) + sparkles(P, K, [[38, 70, 8, 0], [204, 166, 7, 0.9]])) +
      `<ellipse cx="120" cy="214" rx="52" ry="7" fill="${P.ink}" opacity=".1"/>` +
      `<g class="${K.cls('body')}">` +
      legMarkup +
      `<path d="M60 140 C 60 88 86 52 120 52 C 154 52 180 88 180 140 C 180 158 164 166 148 166 H92 C 76 166 60 158 60 140 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M78 118 C 80 92 96 70 116 64" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>` +
      `${eyePair(K, 102, 138, 112, 7, 9.5, P.raw.ink)}` +
      `<circle cx="82" cy="128" r="7.5" fill="${P.blush}" opacity=".8"/><circle cx="158" cy="128" r="7.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M110 128 Q120 141 130 128" ${S(4.5)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(3px)}50%{transform:translateY(-8px)}', { dur: 3.3 }) +
      blinkAnim(K, 112, 4.4) +
      legCss +
      bubbleCss(K) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 20. Shroom (mushroom)                                               */
/* ------------------------------------------------------------------ */
const shroom = {
  slug: 'shroom', name: 'Shroom', desc: 'a happy toadstool puffing out glowing spores',
  tags: ['mushroom', 'fungus', 'forest', 'nature', 'mascot'],
  variants: [
    { name: 'coral', label: 'Toadstool', pal: 'coral' },
    { name: 'grape', label: 'Amethyst', pal: 'grape' },
    { name: 'ocean', label: 'Ocean', pal: 'ocean' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 66, 8, 0], [204, 78, 7, 0.8], [200, 150, 6, 1.2]])) +
      ground(P, 62) +
      `<g class="${K.cls('body')}">` +
      `<path d="M56 204 q4 -14 12 -2 q2 -10 10 -4 M160 202 q5 -14 12 -3 q4 -8 9 -1" stroke="${P.deep}" stroke-width="5" stroke-linecap="round" fill="none"/>` +
      `<path d="M92 116 H148 V186 C 148 200 138 208 120 208 C 102 208 92 200 92 186 Z" fill="${P.secondary}" ${S(5)}/>` +
      `${eyePair(K, 108, 132, 160, 5.5, 7.5, P.raw.ink)}` +
      `<circle cx="98" cy="170" r="5" fill="${P.blush}" opacity=".85"/><circle cx="142" cy="170" r="5" fill="${P.blush}" opacity=".85"/>` +
      `<path d="M112 172 Q120 181 128 172" ${S(4)}/>` +
      `<g class="${K.cls('cap')}">` +
      `<path d="M42 126 C 42 76 76 44 120 44 C 164 44 198 76 198 126 C 198 134 190 138 180 138 H60 C 50 138 42 134 42 126 Z" fill="${P.primary}" ${S(5)}/>` +
      `<circle cx="86" cy="88" r="15" fill="#fff" opacity=".9"/><circle cx="142" cy="74" r="11" fill="#fff" opacity=".9"/><circle cx="166" cy="110" r="8.5" fill="#fff" opacity=".9"/><circle cx="112" cy="112" r="7" fill="#fff" opacity=".9"/><circle cx="64" cy="116" r="5" fill="#fff" opacity=".9"/>` +
      `<path d="M70 104 C 76 86 90 72 106 64" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>` +
      `</g>` +
      `</g>` +
      bubbles(P, K, [[48, 74, 5, 0, 'accent'], [196, 66, 4, 1.1, 'accent'], [198, 150, 5, 2.0, 'accent'], [36, 130, 3.5, 1.6, 'secondary']], 3.2);
    const css =
      bob(K, 5, 3.2) +
      blinkAnim(K, 160, 4.7) +
      anim(K, 'cap', '0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}', { dur: 2.6, origin: '120px 136px' }) +
      bubbleCss(K, -20, 3.2) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 21. Mochi (cupcake)                                                 */
/* ------------------------------------------------------------------ */
const mochi = {
  slug: 'mochi', name: 'Mochi', desc: 'a sweet cupcake with swirled frosting and a cherry on top',
  tags: ['cupcake', 'sweet', 'dessert', 'bakery', 'mascot'],
  variants: [
    { name: 'candy', label: 'Strawberry', pal: 'candy' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
    { name: 'grape', label: 'Grape', pal: 'grape' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 80, 7, 0.8], [36, 162, 6, 1.3]])) +
      ground(P, 54) +
      `<g class="${K.cls('body')}">` +
      `<path d="M80 140 H160 L148 202 C 147 207 143 210 138 210 H102 C 97 210 93 207 92 202 Z" fill="${P.secondary}" ${S(5)}/>` +
      `<path d="M101 146 L106 208 M119 144 L115 208 M140 148 L132 206" stroke="${P.deep}" stroke-width="5" stroke-linecap="round" opacity=".4"/>` +
      `<path d="M72 150 C 58 130 76 110 94 116 C 94 90 122 80 134 98 C 152 86 176 100 172 120 C 192 126 190 152 168 152 H72 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M94 138 q14 7 28 0 M128 124 q12 7 24 0" ${S(P, 3.5)} opacity=".35"/>` +
      `<path d="M108 96 Q120 78 134 96 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M90 130 l7 -5 M130 112 l8 2 M152 128 l6 -6 M110 104 l3 7" stroke="${P.accent}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<path d="M114 144 l6 -3 M136 138 l6 -3" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>` +
      `<g class="${K.cls('cherry')}">` +
      `<path d="M122 55 Q124 40 138 38" stroke="${P.ink}" stroke-width="5" stroke-linecap="round" fill="none"/>` +
      `<circle cx="122" cy="66" r="13.5" fill="${P.accent}" ${S(5)}/><circle cx="117" cy="61" r="3.5" fill="#fff" opacity=".7"/>` +
      `</g>` +
      `${eyePair(K, 104, 136, 172, 5.5, 7.5, P.raw.ink)}` +
      `<circle cx="91" cy="182" r="5" fill="${P.blush}" opacity=".85"/><circle cx="149" cy="182" r="5" fill="${P.blush}" opacity=".85"/>` +
      `<path d="M110 182 Q120 191 130 182" ${S(4)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.1) +
      blinkAnim(K, 172, 4.8) +
      anim(K, 'cherry', 'from{transform:rotate(-8deg)}to{transform:rotate(8deg)}', { dur: 1.6, origin: '122px 82px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 22. Pip (light bulb)                                                */
/* ------------------------------------------------------------------ */
const pip = {
  slug: 'pip', name: 'Pip', desc: 'a bright idea light bulb with pulsing rays',
  tags: ['bulb', 'idea', 'light', 'innovation', 'mascot'],
  variants: [
    {
      name: 'sunny', label: 'Sunny',
      pal: { primary: '#FCD34D', deep: '#B45309', secondary: '#CBD5E1', accent: '#F97316', surface: '#FEF9C3', ink: '#422006', blush: '#FB923C', white: '#FFFFFF' },
    },
    {
      name: 'teal', label: 'Teal',
      pal: { primary: '#5EEAD4', deep: '#0F766E', secondary: '#CBD5E1', accent: '#14B8A6', surface: '#CCFBF1', ink: '#134E4A', blush: '#FDA4AF', white: '#FFFFFF' },
    },
    {
      name: 'lilac', label: 'Lilac',
      pal: { primary: '#D8B4FE', deep: '#7E22CE', secondary: '#CBD5E1', accent: '#A855F7', surface: '#F3E8FF', ink: '#3B0764', blush: '#F0ABFC', white: '#FFFFFF' },
    },
  ],
  draw(P, K) {
    const S = bind(P);
    const rayAngles = [-160, -125, -90, -55, -20, 15, 165];
    const rays = rayAngles
      .map((deg) => {
        const a = (deg * Math.PI) / 180;
        const x1 = 120 + Math.cos(a) * 78, y1 = 100 + Math.sin(a) * 78;
        const x2 = 120 + Math.cos(a) * 93, y2 = 100 + Math.sin(a) * 93;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${P.ink}" stroke-width="14" stroke-linecap="round"/><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${P.accent}" stroke-width="6.5" stroke-linecap="round"/>`;
      })
      .join('');
    const scene =
      backdrop(P, sparkles(P, K, [[36, 64, 8, 0], [204, 84, 7, 0.8], [38, 158, 6, 1.3]])) +
      ground(P, 48, 217, 7) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('rays')}">${rays}</g>` +
      `<path d="M120 40 C 82 40 60 70 60 102 C 60 128 76 144 88 160 C 94 168 96 176 96 184 H144 C 144 176 146 168 152 160 C 164 144 180 128 180 102 C 180 70 158 40 120 40 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M80 98 C 82 78 98 62 118 60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>` +
      `${eyePair(K, 104, 136, 108, 6, 8, P.raw.ink)}` +
      `<circle cx="88" cy="122" r="6" fill="${P.blush}" opacity=".85"/><circle cx="152" cy="122" r="6" fill="${P.blush}" opacity=".85"/>` +
      `<path d="M109 124 Q120 137 131 124" ${S(4.5)}/>` +
      `<rect x="96" y="184" width="48" height="22" rx="8" fill="${P.secondary}" ${S(5)}/>` +
      `<path d="M101 193 H139 M101 200 H139" ${S(P, 3.5)} opacity=".7"/>` +
      `<rect x="108" y="204" width="24" height="9" rx="4.5" fill="${P.deep}" ${S(4.5)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.3) +
      blinkAnim(K, 108, 4.5) +
      anim(K, 'rays', '0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.07);opacity:.8}', { dur: 1.8, origin: '120px 100px' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 23. Sunny (sun)                                                     */
/* ------------------------------------------------------------------ */
const sunny = {
  slug: 'sunny', name: 'Sunny', desc: 'a beaming sun with slowly spinning rays',
  tags: ['sun', 'summer', 'weather', 'sunshine', 'mascot'],
  variants: [
    {
      name: 'classic', label: 'Classic',
      pal: { primary: '#FBBF24', deep: '#B45309', secondary: '#FDE68A', accent: '#FB923C', surface: '#FFF7ED', ink: '#451A03', blush: '#FB7185', white: '#FFFFFF' },
    },
    { name: 'coral', label: 'Coral', pal: { primary: '#FB7185', deep: '#BE123C', secondary: '#FECDD3', accent: '#FDBA74', surface: '#FFF1F2', ink: '#4C0519', blush: '#F472B6', white: '#FFFFFF' } },
    { name: 'mint', label: 'Mint', pal: { primary: '#2DD4BF', deep: '#0F766E', secondary: '#99F6E4', accent: '#A7F3D0', surface: '#F0FDFA', ink: '#134E4A', blush: '#FDA4AF', white: '#FFFFFF' } },
  ],
  draw(P, K) {
    const S = bind(P);
    const rays = Array.from({ length: 12 }, (_, i) => {
      const a = ((-90 + i * 30) * Math.PI) / 180;
      const x1 = 120 + Math.cos(a) * 64, y1 = 116 + Math.sin(a) * 64;
      const x2 = 120 + Math.cos(a) * 84, y2 = 116 + Math.sin(a) * 84;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${P.ink}" stroke-width="20" stroke-linecap="round"/><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${P.accent}" stroke-width="11" stroke-linecap="round"/>`;
    }).join('');
    const scene =
      backdrop(P, sparkles(P, K, [[38, 64, 8, 0], [204, 160, 7, 0.8], [196, 48, 5, 1.3]])) +
      ground(P, 46, 220, 6) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('rays')}">${rays}</g>` +
      `<circle cx="120" cy="116" r="52" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M86 100 C 90 82 104 70 120 68" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>` +
      `${eyePair(K, 102, 138, 110, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="84" cy="128" r="8.5" fill="${P.blush}" opacity=".8"/><circle cx="156" cy="128" r="8.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M100 130 Q120 153 140 130" ${S(5)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.4) +
      blinkAnim(K, 110, 4.2) +
      anim(K, 'rays', 'from{transform:rotate(0deg)}to{transform:rotate(360deg)}', { dur: 22, ease: 'linear', origin: '120px 116px' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 24. Skelly (skull)                                                  */
/* ------------------------------------------------------------------ */
const skelly = {
  slug: 'skelly', name: 'Skelly', desc: 'a goofy grinning skull with glowing eyes',
  tags: ['skull', 'skeleton', 'halloween', 'spooky', 'mascot'],
  variants: [
    { name: 'classic', label: 'Classic', pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#E2E8F0', accent: '#818CF8', surface: '#EEF2FF', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF' } },
    { name: 'toxic', label: 'Toxic', pal: { primary: '#F0FDF4', deep: '#BBF7D0', secondary: '#DCFCE7', accent: '#84CC16', surface: '#ECFCCB', ink: '#1A2E05', blush: '#F9A8D4', white: '#FFFFFF' } },
    { name: 'sunset', label: 'Sunset', pal: { primary: '#FFF7ED', deep: '#FED7AA', secondary: '#FFEDD5', accent: '#FB7185', surface: '#FFE4E6', ink: '#4C0519', blush: '#FDA4AF', white: '#FFFFFF' } },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 78, 7, 0.8], [38, 160, 6, 1.3]])) +
      ground(P, 46, 214, 7) +
      `<g class="${K.cls('body')}">` +
      `<path d="M120 44 C 78 44 54 72 54 108 C 54 132 68 148 86 158 V172 C 86 182 94 190 104 190 H136 C 146 190 154 182 154 172 V158 C 172 148 186 132 186 108 C 186 72 162 44 120 44 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M138 58 l-7 12 l9 7" ${S(3.5)} opacity=".55"/>` +
      `<g class="${K.cls('eyes')}">` +
      `<ellipse cx="98" cy="112" rx="16" ry="18" fill="${P.ink}"/><ellipse cx="142" cy="112" rx="16" ry="18" fill="${P.ink}"/>` +
      `<circle class="${K.cls('glow')}" cx="98" cy="113" r="5.5" fill="${P.accent}"/><circle class="${K.cls('glow')}" cx="142" cy="113" r="5.5" fill="${P.accent}"/>` +
      `</g>` +
      `<circle cx="74" cy="132" r="7.5" fill="${P.blush}" opacity=".8"/><circle cx="166" cy="132" r="7.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M120 128 L128 141 H112 Z" fill="${P.ink}" ${S(4)}/>` +
      `<rect x="100" y="160" width="40" height="26" rx="7" fill="#fff" ${S(4.5)}/>` +
      `<path d="M113 162 V184 M128 162 V184" ${S(P, 3.5)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}', { dur: 3, origin: '120px 190px' }) +
      blinkAnim(K, 112, 4.9) +
      anim(K, 'glow', '0%,100%{opacity:1}50%{opacity:.45}', { dur: 1.6, ease: 'ease-in-out' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 25. Bamboo (panda)                                                  */
/* ------------------------------------------------------------------ */
const bamboo = {
  slug: 'bamboo', name: 'Bamboo', desc: 'a munching panda holding a fresh bamboo stalk',
  tags: ['panda', 'bear', 'bamboo', 'china', 'mascot'],
  variants: [
    { name: 'classic', label: 'Classic', pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#E2E8F0', accent: '#22C55E', surface: '#F0FDF4', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF' } },
    { name: 'ocean', label: 'Ocean', pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#E2E8F0', accent: '#38BDF8', surface: '#EFF6FF', ink: '#0C4A6E', blush: '#FDA4AF', white: '#FFFFFF' } },
    { name: 'rose', label: 'Rose', pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#E2E8F0', accent: '#F472B6', surface: '#FDF2F8', ink: '#500724', blush: '#FB7185', white: '#FFFFFF' } },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 78, 7, 0.8], [38, 160, 6, 1.3]])) +
      ground(P, 60) +
      `<g class="${K.cls('body')}">` +
      `<rect x="42" y="102" width="13" height="100" rx="6.5" fill="${P.accent}" ${S(4.5)}/>` +
      `<path d="M42 132 H55 M42 164 H55" ${S(P, 3.5)}/>` +
      `<path d="M44 116 q-16 -6 -20 -24 q18 4 20 24 Z" fill="${P.accent}" ${S(4)}/>` +
      `<path d="M54 112 q14 -10 30 -8 q-10 14 -30 8 Z" fill="${P.accent}" ${S(4)}/>` +
      `<ellipse cx="94" cy="202" rx="16" ry="10" fill="${P.ink}"/><ellipse cx="146" cy="202" rx="16" ry="10" fill="${P.ink}"/>` +
      `<path d="M120 148 C 88 148 72 172 74 190 C 76 204 96 208 120 208 C 144 208 164 204 166 190 C 168 172 152 148 120 148 Z" fill="${P.primary}" ${S(5)}/>` +
      `<circle cx="78" cy="68" r="20" fill="${P.ink}"/><circle cx="162" cy="68" r="20" fill="${P.ink}"/>` +
      `<circle cx="120" cy="106" r="54" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="98" cy="108" rx="14" ry="18" transform="rotate(-18 98 108)" fill="${P.ink}"/>` +
      `<ellipse cx="142" cy="108" rx="14" ry="18" transform="rotate(18 142 108)" fill="${P.ink}"/>` +
      `${eyePair(K, 100, 140, 106, 5.5, 6.5, '#fff')}` +
      `<circle cx="76" cy="128" r="6" fill="${P.blush}" opacity=".85"/><circle cx="164" cy="128" r="6" fill="${P.blush}" opacity=".85"/>` +
      `<ellipse cx="120" cy="124" rx="7" ry="5" fill="${P.ink}"/>` +
      `<path d="M120 129 q-7 9 -14 3 M120 129 q7 9 14 3" ${S(3.8)}/>` +
      `<ellipse cx="58" cy="166" rx="14" ry="20" fill="${P.ink}"/>` +
      `<g class="${K.cls('arm')}"><ellipse cx="176" cy="164" rx="12" ry="19" fill="${P.ink}"/></g>` +
      `</g>`;
    const css =
      bob(K, 5, 3.3) +
      blinkAnim(K, 106, 4.6, 'eyes', 0.15) +
      anim(K, 'arm', 'from{transform:rotate(-10deg)}to{transform:rotate(22deg)}', { dur: 1.4, origin: '170px 152px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 26. Spooks (pumpkin)                                                */
/* ------------------------------------------------------------------ */
const spooks = {
  slug: 'spooks', name: 'Spooks', desc: 'a giggling jack-o-lantern with a leafy stem',
  tags: ['pumpkin', 'halloween', 'jack-o-lantern', 'autumn', 'mascot'],
  variants: [
    { name: 'harvest', label: 'Harvest', pal: { primary: '#FB923C', deep: '#EA580C', secondary: '#FDBA74', accent: '#65A30D', surface: '#FFF7ED', ink: '#431407', blush: '#FDA4AF', white: '#FFFFFF' } },
    { name: 'grape', label: 'Grape', pal: { primary: '#C084FC', deep: '#9333EA', secondary: '#D8B4FE', accent: '#4ADE80', surface: '#FAF5FF', ink: '#3B0764', blush: '#F0ABFC', white: '#FFFFFF' } },
    { name: 'frost', label: 'Frost', pal: { primary: '#67E8F9', deep: '#0891B2', secondary: '#A5F3FC', accent: '#4ADE80', surface: '#ECFEFF', ink: '#164E63', blush: '#FDA4AF', white: '#FFFFFF' } },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 68, 8, 0], [202, 80, 7, 0.8], [38, 160, 6, 1.3]])) +
      ground(P, 66) +
      `<g class="${K.cls('body')}">` +
      `<ellipse cx="94" cy="148" rx="36" ry="42" fill="${P.deep}" ${S(5)}/>` +
      `<ellipse cx="146" cy="148" rx="36" ry="42" fill="${P.deep}" ${S(5)}/>` +
      `<ellipse cx="120" cy="148" rx="43" ry="46" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M76 132 q-5 12 -1 26 M164 132 q5 12 1 26" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/>` +
      `<path d="M116 104 Q110 80 128 66" stroke="${P.ink}" stroke-width="15" stroke-linecap="round" fill="none"/>` +
      `<path d="M116 104 Q110 80 128 66" stroke="${P.accent}" stroke-width="8" stroke-linecap="round" fill="none"/>` +
      `<g class="${K.cls('leaf')}"><path d="M128 82 q16 -14 28 -3 q-13 14 -28 3 Z" fill="${P.accent}" ${S(4)}/></g>` +
      `<g class="${K.cls('eyes')}">` +
      `<path d="M92 132 L106 114 L122 132 Z" fill="${P.ink}" ${S(4)}/><path d="M118 132 L134 114 L148 132 Z" fill="${P.ink}" ${S(4)}/>` +
      `</g>` +
      `<path d="M115 144 L120 136 L125 144 Z" fill="${P.ink}" ${S(3.5)}/>` +
      `<circle cx="76" cy="150" r="7" fill="${P.blush}" opacity=".75"/><circle cx="164" cy="150" r="7" fill="${P.blush}" opacity=".75"/>` +
      `<path d="M90 158 Q120 190 150 158 Q136 170 128 162 Q120 176 112 162 Q104 170 90 158 Z" fill="${P.ink}" ${S(4)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-4px) rotate(2deg)}', { dur: 2.7, origin: '120px 196px' }) +
      blinkAnim(K, 128, 4.9, 'eyes', 0.12) +
      anim(K, 'leaf', 'from{transform:rotate(-8deg)}to{transform:rotate(10deg)}', { dur: 1.5, origin: '128px 82px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

export const CHARACTERS_B = [brew, nimbus, astro, croak, rex, inky, shroom, mochi, pip, sunny, skelly, bamboo, spooks];
