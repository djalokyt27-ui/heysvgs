// Animated character mascots, part A (13 archetypes x 3 variants).
import { star5, sparkle, heart } from '../lib/shapes.mjs';
import {
  anim, bob, blinkAnim, twinkleCss, backdrop, ground, eyePair, limb, sparkles, bubbles, bubbleCss,
} from '../lib/char-helpers.mjs';

const ink = (P, w = 5) => `stroke="${P.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const bind = (P) => (a = 5, b) => (typeof a === 'number' ? ink(P, a) : ink(a, b));

/* ------------------------------------------------------------------ */
/* 1. Robo                                                             */
/* ------------------------------------------------------------------ */
const robo = {
  slug: 'robo', name: 'Robo', desc: 'a friendly waving robot with a glowing antenna',
  tags: ['robot', 'bot', 'ai', 'tech', 'mascot'],
  variants: [
    { name: 'indigo', label: 'Indigo', pal: 'indigo', opts: { antenna: 'ball' } },
    { name: 'mint', label: 'Mint', pal: 'mint', opts: { antenna: 'bolt' } },
    { name: 'coral', label: 'Coral', pal: 'coral', opts: { antenna: 'star' } },
  ],
  draw(P, K, o) {
    const S = bind(P);
    let topper;
    if (o.antenna === 'bolt') {
      topper = `<path d="M120 46 L102 68 H117 L108 88 L134 62 H118 Z" fill="${P.accent}" ${S(5)}/>`;
    } else if (o.antenna === 'star') {
      topper = `<path d="${star5(120, 52, 21, 9.5)}" fill="${P.accent}" ${S(5)}/>`;
    } else {
      topper = `<circle cx="120" cy="48" r="13" fill="${P.accent}" ${S(5)}/><circle cx="120" cy="48" r="5" fill="#fff" opacity=".75"/>`;
    }
    const scene =
      backdrop(P, `<circle cx="34" cy="74" r="6" fill="${P.secondary}"/><circle cx="206" cy="150" r="5" fill="${P.secondary}"/>` + sparkles(P, K, [[38, 148, 8, 0], [202, 72, 7, 0.8], [186, 38, 5, 1.3]])) +
      ground(P, 58) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('pulse')}">${topper}</g>` +
      `<path d="M120 66 V82" ${S(P, 6)}/>` +
      `<rect x="44" y="104" width="18" height="32" rx="9" fill="${P.secondary}" ${S(5)}/>` +
      `<rect x="178" y="104" width="18" height="32" rx="9" fill="${P.secondary}" ${S(5)}/>` +
      `<g class="${K.cls('arm')}">${limb('M64 146 Q42 144 36 122', P.secondary, P.ink, 22, 12)}<circle cx="35" cy="118" r="10" fill="#fff" ${S(4.5)}/></g>` +
      `<g class="${K.cls('arm2')}">${limb('M176 146 Q190 150 196 162', P.secondary, P.ink, 22, 12)}</g>` +
      `<rect x="80" y="180" width="34" height="26" rx="11" fill="${P.secondary}" ${S(5)}/>` +
      `<rect x="126" y="180" width="34" height="26" rx="11" fill="${P.secondary}" ${S(5)}/>` +
      `<rect x="60" y="66" width="120" height="122" rx="36" fill="${P.primary}" ${S(5)}/>` +
      `<rect x="84" y="140" width="72" height="38" rx="14" fill="${P.secondary}" ${S(4.5)}/>` +
      `<path d="${heart(120, 160, 10)}" fill="${P.accent}" ${S(3.5)}/>` +
      `<rect x="78" y="88" width="84" height="46" rx="21" fill="#fff" ${S(5)}/>` +
      `${eyePair(K, 102, 138, 108, 7, 9, P.raw.ink)}` +
      `<path d="M110 121 Q120 130 130 121" ${S(P, 4)}/>` +
      `</g>`;
    const css =
      bob(K, 6, 3.2) +
      blinkAnim(K, 108) +
      anim(K, 'arm', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(-24deg)}', { dur: 1.6, origin: '64px 146px' }) +
      anim(K, 'arm2', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(12deg)}', { dur: 2.8, origin: '176px 146px' }) +
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.14)}', { dur: 2, origin: '120px 48px' }) +
      twinkleCss(K) +
      `@media (prefers-reduced-motion: reduce){.${K.cls('body')},.${K.cls('body')} *{animation:none !important}}`;
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 2. Whiskers (cat)                                                   */
/* ------------------------------------------------------------------ */
const whiskers = {
  slug: 'whiskers', name: 'Whiskers', desc: 'a purring cat with a swishing tail',
  tags: ['cat', 'pet', 'animal', 'mascot', 'cute'],
  variants: [
    { name: 'sun', label: 'Ginger', pal: 'sun' },
    { name: 'slate', label: 'Smoky', pal: 'slate' },
    { name: 'candy', label: 'Cotton Candy', pal: 'candy' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[36, 68, 8, 0], [204, 92, 7, 0.9], [200, 168, 5, 1.4]])) +
      ground(P, 60) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('tail')}">${limb('M158 190 C 190 196 208 172 194 146', P.primary, P.ink, 24, 13)}</g>` +
      `<path d="M120 108 C 94 108 70 142 70 180 C 70 200 88 206 120 206 C 152 206 170 200 170 180 C 170 142 146 108 120 108 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M120 152 C 102 152 92 168 92 186 C 92 199 104 204 120 204 C 136 204 148 199 148 186 C 148 168 138 152 120 152 Z" fill="#fff" opacity=".9"/>` +
      `<ellipse cx="100" cy="198" rx="15" ry="9" fill="#fff" ${S(4.5)}/><ellipse cx="140" cy="198" rx="15" ry="9" fill="#fff" ${S(4.5)}/>` +
      `<path d="M78 86 L66 36 L106 60 Z" fill="${P.primary}" ${S(5)}/><path d="M82 74 L76 52 L96 62 Z" fill="${P.blush}"/>` +
      `<path d="M162 86 L174 36 L134 60 Z" fill="${P.primary}" ${S(5)}/><path d="M158 74 L164 52 L144 62 Z" fill="${P.blush}"/>` +
      `<circle cx="120" cy="106" r="50" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M84 148 Q120 166 156 148" stroke="${P.ink}" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M84 148 Q120 166 156 148" stroke="${P.accent}" stroke-width="6" stroke-linecap="round"/>` +
      `<ellipse cx="120" cy="123" rx="19" ry="12" fill="#fff"/>` +
      `<circle cx="120" cy="160" r="10" fill="${P.accent}" ${S(4)}/><path d="M114 159 H126" ${S(P, 3)}/>` +
      `${eyePair(K, 100, 140, 103, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="84" cy="121" r="7" fill="${P.blush}" opacity=".75"/><circle cx="156" cy="121" r="7" fill="${P.blush}" opacity=".75"/>` +
      `<path d="M114 118 H126 L120 125 Z" fill="${P.blush}" ${S(3.5)}/>` +
      `<path d="M120 125 Q113 134 105 129 M120 125 Q127 134 135 129" ${S(P, 3.8)}/>` +
      `<path d="M86 117 L60 111 M86 125 L60 127 M154 117 L180 111 M154 125 L180 127" ${S(P, 3.5)} opacity=".65"/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.4) +
      blinkAnim(K, 103, 4.8) +
      anim(K, 'tail', 'from{transform:rotate(-9deg)}to{transform:rotate(10deg)}', { dur: 1.9, origin: '158px 188px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 3. Boo (ghost)                                                      */
/* ------------------------------------------------------------------ */
const booPal = (primary, deep, secondary, accent, surface, ink, blush) => ({ primary, deep, secondary, accent, surface, ink, blush });
const boo = {
  slug: 'boo', name: 'Boo', desc: 'a friendly floating ghost that waves hello',
  tags: ['ghost', 'spooky', 'halloween', 'mascot', 'float'],
  variants: [
    { name: 'lilac', label: 'Lilac', pal: booPal('#DDD6FE', '#A78BFA', '#F5F3FF', '#FBBF24', '#F5F3FF', '#2E1065', '#F0ABFC') },
    { name: 'sky', label: 'Sky', pal: booPal('#BAE6FD', '#7DD3FC', '#F0F9FF', '#FB7185', '#E0F2FE', '#0C4A6E', '#FDA4AF') },
    { name: 'rose', label: 'Rose', pal: booPal('#FBCFE8', '#F9A8D4', '#FFF1F2', '#FDE047', '#FDF2F8', '#500724', '#FB7185') },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, `<path d="${sparkle(36, 70, 10)}" fill="${P.accent}" opacity=".55"/><circle cx="204" cy="156" r="6" fill="${P.accent}" opacity=".5"/>` + sparkles(P, K, [[204, 86, 9, 0], [34, 142, 8, 0.8], [176, 36, 6, 1.3]])) +
      `<ellipse class="${K.cls('shadow')}" cx="120" cy="212" rx="58" ry="8" fill="${P.ink}" opacity=".12"/>` +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('armL')}">${limb('M58 138 Q34 132 26 112', P.primary, P.ink, 24, 13)}</g>` +
      `<g class="${K.cls('armR')}">${limb('M182 138 Q206 128 210 104', P.primary, P.ink, 24, 13)}</g>` +
      `<path d="M52 190 V118 C 52 68 82 42 120 42 C 158 42 188 68 188 118 V190 C 182 208 170 208 164 190 C 158 208 146 208 140 190 C 134 208 122 208 116 190 C 110 208 98 208 92 190 C 86 208 74 208 68 190 C 62 204 54 202 52 190 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M78 110 C 82 86 98 68 118 64" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>` +
      `${eyePair(K, 100, 140, 114, 8, 10.5, P.raw.ink)}` +
      `<circle cx="80" cy="132" r="8.5" fill="${P.blush}" opacity=".8"/><circle cx="160" cy="132" r="8.5" fill="${P.blush}" opacity=".8"/>` +
      `<ellipse cx="120" cy="134" rx="7.5" ry="9.5" fill="${P.ink}"/><ellipse cx="120" cy="140" rx="4" ry="3.5" fill="${P.blush}"/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(4px)}50%{transform:translateY(-10px)}', { dur: 3.6 }) +
      anim(K, 'shadow', '0%,100%{transform:scale(1);opacity:.13}50%{transform:scale(.84);opacity:.07}', { dur: 3.6, origin: '120px 212px' }) +
      blinkAnim(K, 114, 4.2) +
      anim(K, 'armR', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(-16deg)}', { dur: 1.7, origin: '182px 138px' }) +
      anim(K, 'armL', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(9deg)}', { dur: 1.7, origin: '58px 138px' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 4. Blip (blob)                                                      */
/* ------------------------------------------------------------------ */
const blip = {
  slug: 'blip', name: 'Blip', desc: 'a squishy jelly blob with a bouncy smile',
  tags: ['blob', 'slime', 'jelly', 'mascot', 'cute'],
  variants: [
    { name: 'mint', label: 'Mint', pal: 'mint' },
    { name: 'grape', label: 'Grape', pal: 'grape' },
    { name: 'coral', label: 'Coral', pal: 'coral' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, `<path d="${sparkle(40, 66, 9)}" fill="${P.accent}" opacity=".5"/>` + sparkles(P, K, [[200, 78, 9, 0], [36, 154, 7, 0.7], [192, 36, 6, 1.2]])) +
      ground(P, 64) +
      `<g class="${K.cls('squish')}">` +
      `<path d="M120 76 C 166 76 190 108 190 146 C 190 182 160 204 120 204 C 80 204 50 182 50 146 C 50 108 74 76 120 76 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M78 124 C 82 102 96 90 112 86" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>` +
      `<circle cx="158" cy="98" r="5" fill="#fff" opacity=".5"/>` +
      `${eyePair(K, 98, 142, 130, 7.5, 10, P.raw.ink)}` +
      `<circle cx="78" cy="148" r="8" fill="${P.blush}" opacity=".8"/><circle cx="162" cy="148" r="8" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M104 149 Q120 172 136 149 Z" fill="${P.ink}" ${S(4)}/>` +
      `<ellipse cx="120" cy="162" rx="5.5" ry="3.5" fill="${P.blush}"/>` +
      `</g>`;
    const css =
      anim(K, 'squish', '0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-5px) scale(1.04,.96)}', { dur: 2.4, origin: '120px 204px' }) +
      blinkAnim(K, 130, 4.6, 'eyes', 0.1) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 5. Ninja                                                            */
/* ------------------------------------------------------------------ */
const ninja = {
  slug: 'ninja', name: 'Ninja', desc: 'a stealthy little ninja with fluttering headband tails',
  tags: ['ninja', 'warrior', 'stealth', 'mascot'],
  variants: [
    { name: 'midnight', label: 'Midnight', pal: 'midnight' },
    { name: 'coral', label: 'Crimson', pal: 'coral' },
    { name: 'slate', label: 'Shadow', pal: 'slate' },
  ],
  draw(P, K) {
    const S = bind(P);
    const skin = '#FFE3C4';
    const scene =
      backdrop(P, sparkles(P, K, [[36, 72, 9, 0], [204, 84, 7, 0.6], [200, 168, 6, 1.1]])) +
      ground(P, 56) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('tails')}">${limb('M172 88 C 190 82 198 72 208 62', P.accent, P.ink, 15, 7)}${limb('M172 91 C 190 96 200 104 212 106', P.accent, P.ink, 15, 7)}</g>` +
      `<ellipse cx="72" cy="178" rx="15" ry="20" fill="${P.primary}" ${S(5)}/><ellipse cx="168" cy="178" rx="15" ry="20" fill="${P.primary}" ${S(5)}/>` +
      `<circle cx="72" cy="194" r="8" fill="${skin}" ${S(4.5)}/><circle cx="168" cy="194" r="8" fill="${skin}" ${S(4.5)}/>` +
      `<rect x="82" y="164" width="76" height="42" rx="20" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="99" cy="205" rx="15" ry="8" fill="${P.deep}" ${S(5)}/><ellipse cx="141" cy="205" rx="15" ry="8" fill="${P.deep}" ${S(5)}/>` +
      `<rect x="82" y="180" width="76" height="11" rx="4" fill="${P.accent}" ${S(4)}/>` +
      `<circle cx="120" cy="106" r="52" fill="${P.primary}" ${S(5)}/>` +
      `<rect x="82" y="92" width="76" height="34" rx="14" fill="${skin}" ${S(5)}/>` +
      `${eyePair(K, 102, 138, 109, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="93" cy="116" r="4.5" fill="${P.blush}" opacity=".8"/><circle cx="147" cy="116" r="4.5" fill="${P.blush}" opacity=".8"/>` +
      `<rect x="66" y="80" width="108" height="17" rx="7" fill="${P.accent}" ${S(4.5)}/>` +
      `<circle cx="172" cy="89" r="8" fill="${P.accent}" ${S(4)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.1) +
      blinkAnim(K, 109, 4.5) +
      anim(K, 'tails', 'from{transform:rotate(-8deg)}to{transform:rotate(9deg)}', { dur: 1.5, origin: '172px 89px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 6. Spike (cactus)                                                   */
/* ------------------------------------------------------------------ */
const spike = {
  slug: 'spike', name: 'Spike', desc: 'a cheerful potted cactus waving from its pot',
  tags: ['cactus', 'plant', 'nature', 'mascot', 'desert'],
  variants: [
    { name: 'forest', label: 'Forest', pal: 'forest' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
    { name: 'lime', label: 'Lime', pal: 'lime' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[36, 70, 8, 0], [204, 86, 8, 0.8], [196, 164, 5, 1.3]])) +
      ground(P, 58) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('arm')}">${limb('M150 120 H166 C 178 120 186 112 186 100 V86', P.primary, P.ink, 28, 17)}</g>` +
      `${limb('M90 128 H76 C 64 128 56 120 56 108 V96', P.primary, P.ink, 28, 17)}` +
      `<rect x="86" y="66" width="68" height="108" rx="34" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M104 82 V150 M136 82 V150" stroke="${P.deep}" stroke-width="3.5" stroke-linecap="round" opacity=".45"/>` +
      `<path d="M88 94 l-9 -5 M88 118 l-9 2 M152 94 l9 -5 M152 118 l9 2" ${S(P, 3.5)}/>` +
      `<g class="${K.cls('flower')}">` +
      [0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return `<circle cx="${(120 + Math.cos(r) * 13).toFixed(1)}" cy="${(50 + Math.sin(r) * 13).toFixed(1)}" r="10" fill="${P.blush}" ${S(4)}/>`;
      }).join('') +
      `<circle cx="120" cy="50" r="9.5" fill="${P.accent}" ${S(4)}/></g>` +
      `${eyePair(K, 108, 132, 112, 6, 8, P.raw.ink)}` +
      `<circle cx="96" cy="124" r="5.5" fill="${P.blush}" opacity=".8"/><circle cx="144" cy="124" r="5.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M112 124 Q120 132 128 124" ${S(P, 4)}/>` +
      `<rect x="70" y="160" width="100" height="18" rx="9" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M76 178 H164 L154 204 C 153 208 150 210 146 210 H94 C 90 210 87 208 86 204 Z" fill="${P.accent}" ${S(5)}/>` +
      `<path d="M92 188 L97 200" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.3) +
      blinkAnim(K, 112, 4.6) +
      anim(K, 'arm', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(-18deg)}', { dur: 1.8, origin: '150px 122px' }) +
      anim(K, 'flower', 'from{transform:rotate(-5deg)}to{transform:rotate(5deg)}', { dur: 2.4, origin: '120px 60px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 7. Wiz (wizard)                                                     */
/* ------------------------------------------------------------------ */
const wiz = {
  slug: 'wiz', name: 'Wiz', desc: 'a little wizard with a twinkling star staff',
  tags: ['wizard', 'magic', 'hat', 'fantasy', 'mascot'],
  variants: [
    { name: 'grape', label: 'Amethyst', pal: 'grape' },
    { name: 'ocean', label: 'Sapphire', pal: 'ocean' },
    { name: 'fire', label: 'Ember', pal: 'fire' },
  ],
  draw(P, K) {
    const S = bind(P);
    const skin = '#FFDDBE';
    const scene =
      backdrop(P, sparkles(P, K, [[36, 66, 9, 0], [204, 160, 7, 0.7], [38, 156, 6, 1.2]])) +
      ground(P, 62) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('staff')}">` +
      limb('M192 102 V204', '#B45309', P.ink, 14, 7) +
      `<path d="M192 102 Q204 98 206 88" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>` +
      `<g class="${K.cls('star')}"><path d="${star5(192, 88, 22, 10)}" fill="${P.accent}" ${S(4.5)}/></g>` +
      `</g>` +
      `<path d="M62 206 C 62 170 86 152 120 152 C 154 152 178 170 178 206 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="${sparkle(98, 184, 7)}" fill="${P.accent}"/><path d="${sparkle(142, 190, 8)}" fill="${P.secondary}"/><path d="${sparkle(120, 197, 5)}" fill="${P.accent}"/>` +
      `<circle cx="120" cy="128" r="36" fill="${skin}" ${S(5)}/>` +
      `<path d="M84 138 C 82 168 98 190 120 190 C 142 190 158 168 156 138 C 148 148 138 146 130 138 C 126 150 114 150 110 138 C 102 146 92 148 84 138 Z" fill="#F8FAFC" ${S(5)}/>` +
      `${eyePair(K, 106, 134, 121, 6, 8, P.raw.ink)}` +
      `<circle cx="93" cy="132" r="5.5" fill="${P.blush}" opacity=".8"/><circle cx="147" cy="132" r="5.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M99 110 q6 -5 13 -1 M141 110 q-6 -5 -13 -1" ${S(P, 3.5)}/>` +
      `<path d="M84 92 C 96 76 104 58 112 40 C 118 28 130 20 148 22 C 138 30 135 40 141 52 C 152 68 160 80 168 92 Z" fill="${P.primary}" ${S(5)}/>` +
      `<circle cx="149" cy="24" r="9" fill="${P.accent}" ${S(4.5)}/>` +
      sparkles(P, K, [[122, 66, 7, 0], [103, 80, 4.5, 0.7], [146, 78, 5, 1.1]], { fill: 'accent' }) +
      `<rect x="62" y="88" width="116" height="16" rx="8" fill="${P.deep}" ${S(5)}/>` +
      `<circle cx="192" cy="158" r="9.5" fill="${skin}" ${S(4.5)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.4) +
      blinkAnim(K, 121, 4.8) +
      twinkleCss(K) +
      anim(K, 'star', '0%,100%{transform:scale(.88) rotate(-10deg)}50%{transform:scale(1.12) rotate(10deg)}', { dur: 2.2, origin: '192px 88px' });
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 8. Zorp (alien)                                                     */
/* ------------------------------------------------------------------ */
const zorp = {
  slug: 'zorp', name: 'Zorp', desc: 'a quirky alien with bobbing antennae and big curious eyes',
  tags: ['alien', 'space', 'ufo', 'mascot', 'galaxy'],
  variants: [
    { name: 'lime', label: 'Lime', pal: 'lime' },
    { name: 'grape', label: 'Nebula', pal: 'grape' },
    { name: 'mint', label: 'Mint', pal: 'mint' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, bubbles(P, K, [[38, 150, 5, 0.2], [202, 70, 6, 1.3], [198, 128, 4, 2.2]], 3.6) + sparkles(P, K, [[36, 70, 8, 0], [202, 168, 7, 0.9]])) +
      ground(P, 48, 212, 7) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('antL')}">${limb('M100 70 Q88 48 82 34', P.primary, P.ink, 12, 5)}<circle cx="82" cy="28" r="10" fill="${P.accent}" ${S(4.5)}/></g>` +
      `<g class="${K.cls('antR')}">${limb('M140 70 Q152 48 158 34', P.primary, P.ink, 12, 5)}<circle cx="158" cy="28" r="10" fill="${P.accent}" ${S(4.5)}/></g>` +
      `<ellipse cx="74" cy="178" rx="14" ry="18" fill="${P.primary}" ${S(5)}/><ellipse cx="166" cy="178" rx="14" ry="18" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M92 204 C 92 178 132 178 148 204 Z" fill="${P.secondary}" ${S(5)}/>` +
      `<g class="${K.cls('arm')}">${limb('M150 178 Q168 170 174 152', P.primary, P.ink, 20, 11)}</g>` +
      `<ellipse cx="120" cy="108" rx="58" ry="52" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M76 86 Q86 68 104 63" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>` +
      `<g class="${K.cls('eyes')}">` +
      `<ellipse cx="97" cy="110" rx="14" ry="19" transform="rotate(-14 97 110)" fill="${P.raw.ink}"/><circle cx="92" cy="103" r="4.5" fill="#fff"/>` +
      `<ellipse cx="143" cy="110" rx="14" ry="19" transform="rotate(14 143 110)" fill="${P.raw.ink}"/><circle cx="138" cy="103" r="4.5" fill="#fff"/>` +
      `</g>` +
      `<circle cx="76" cy="132" r="7" fill="${P.blush}" opacity=".8"/><circle cx="164" cy="132" r="7" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M110 140 Q120 148 130 140" ${S(P, 4)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:translateY(3px) rotate(-1.5deg)}50%{transform:translateY(-9px) rotate(1.5deg)}', { dur: 3.6, origin: '120px 160px' }) +
      blinkAnim(K, 110, 3.9) +
      anim(K, 'arm', 'from{transform:rotate(-8deg)}to{transform:rotate(16deg)}', { dur: 1.5, origin: '150px 178px', dir: 'alternate' }) +
      anim(K, 'antL', 'from{transform:rotate(-6deg)}to{transform:rotate(8deg)}', { dur: 1.8, origin: '100px 70px', dir: 'alternate' }) +
      anim(K, 'antR', 'from{transform:rotate(6deg)}to{transform:rotate(-8deg)}', { dur: 1.8, origin: '140px 70px', dir: 'alternate' }) +
      twinkleCss(K) +
      bubbleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 9. Hoot (owl)                                                       */
/* ------------------------------------------------------------------ */
const hoot = {
  slug: 'hoot', name: 'Hoot', desc: 'a wide-eyed owl flapping its wings',
  tags: ['owl', 'bird', 'night', 'animal', 'mascot'],
  variants: [
    { name: 'sun', label: 'Amber', pal: 'sun' },
    { name: 'ocean', label: 'Ocean', pal: 'ocean' },
    { name: 'grape', label: 'Plum', pal: 'grape' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, `<path d="M198 52 a14 14 0 1 0 10 22 a12 12 0 1 1 -10 -22 Z" fill="${P.accent}" opacity=".7"/>` + sparkles(P, K, [[36, 66, 8, 0], [42, 162, 6, 0.7], [204, 158, 7, 1.2]])) +
      ground(P, 58) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('wingL')}"><ellipse cx="56" cy="150" rx="14" ry="32" fill="${P.primary}" ${S(5)}/></g>` +
      `<g class="${K.cls('wingR')}"><ellipse cx="184" cy="150" rx="14" ry="32" fill="${P.primary}" ${S(5)}/></g>` +
      `<path d="M74 84 L64 48 L94 68 Z" fill="${P.primary}" ${S(5)}/><path d="M166 84 L176 48 L146 68 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M94 200 V210 M94 210 l-9 -4 M94 210 l9 -4 M146 200 V210 M146 210 l-9 -4 M146 210 l9 -4" ${S(P, 5)}/>` +
      `<path d="M120 56 C 158 56 182 106 182 150 C 182 182 156 204 120 204 C 84 204 58 182 58 150 C 58 106 82 56 120 56 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="164" rx="42" ry="34" fill="${P.secondary}" opacity=".9"/>` +
      `<path d="M100 160 q8 8 16 0 M124 160 q8 8 16 0 M112 177 q8 8 16 0" ${S(P, 3.5)} opacity=".5"/>` +
      `<circle cx="98" cy="114" r="23" fill="#fff" ${S(5)}/><circle cx="142" cy="114" r="23" fill="#fff" ${S(5)}/>` +
      `<g class="${K.cls('eyes')}">` +
      `<circle cx="100" cy="115" r="9.5" fill="${P.raw.ink}"/><circle cx="97" cy="112" r="3" fill="#fff"/>` +
      `<circle cx="140" cy="115" r="9.5" fill="${P.raw.ink}"/><circle cx="137" cy="112" r="3" fill="#fff"/>` +
      `</g>` +
      `<path d="M108 132 L132 132 L120 150 Z" fill="${P.accent}" ${S(4.5)}/>` +
      `<circle cx="76" cy="136" r="6.5" fill="${P.blush}" opacity=".8"/><circle cx="164" cy="136" r="6.5" fill="${P.blush}" opacity=".8"/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.3) +
      blinkAnim(K, 115, 4.1) +
      anim(K, 'wingR', 'from{transform:rotate(-10deg)}to{transform:rotate(20deg)}', { dur: 1.3, origin: '178px 124px', dir: 'alternate' }) +
      anim(K, 'wingL', 'from{transform:rotate(10deg)}to{transform:rotate(-12deg)}', { dur: 1.3, origin: '62px 124px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 10. Rusty (fox)                                                     */
/* ------------------------------------------------------------------ */
const rusty = {
  slug: 'rusty', name: 'Rusty', desc: 'a clever little fox with a swishing bushy tail',
  tags: ['fox', 'animal', 'woodland', 'mascot', 'cute'],
  variants: [
    { name: 'fire', label: 'Ember', pal: 'fire' },
    { name: 'coral', label: 'Rose', pal: 'coral' },
    { name: 'slate', label: 'Arctic', pal: 'slate' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 78, 7, 0.8], [36, 158, 6, 1.3]])) +
      ground(P, 62) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('tail')}">` +
      `<path d="M152 186 C 196 198 222 164 204 132 C 196 116 172 118 174 138 C 186 142 190 158 174 168 C 164 172 156 176 150 180 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M200 134 C 192 124 178 124 175 138 C 182 138 188 142 192 148 C 195 142 197 138 200 134 Z" fill="#fff" opacity=".9"/>` +
      `</g>` +
      `<path d="M120 108 C 94 108 70 142 70 178 C 70 200 88 206 120 206 C 152 206 170 200 170 178 C 170 142 146 108 120 108 Z" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M120 152 C 102 152 92 168 92 186 C 92 199 104 204 120 204 C 136 204 148 199 148 186 C 148 168 138 152 120 152 Z" fill="#fff" opacity=".95"/>` +
      `<ellipse cx="100" cy="199" rx="15" ry="8.5" fill="#fff" ${S(4.5)}/><ellipse cx="140" cy="199" rx="15" ry="8.5" fill="#fff" ${S(4.5)}/>` +
      `<path d="M80 78 L68 30 L110 56 Z" fill="${P.primary}" ${S(5)}/><path d="M82 66 L77 46 L97 57 Z" fill="${P.raw.ink}" opacity=".25"/>` +
      `<path d="M160 78 L172 30 L130 56 Z" fill="${P.primary}" ${S(5)}/><path d="M158 66 L163 46 L143 57 Z" fill="${P.raw.ink}" opacity=".25"/>` +
      `<circle cx="120" cy="94" r="48" fill="${P.primary}" ${S(5)}/>` +
      `<path d="M88 104 C 92 96 108 96 120 104 C 132 96 148 96 152 104 C 160 124 142 136 120 136 C 98 136 80 124 88 104 Z" fill="#fff"/>` +
      `${eyePair(K, 102, 138, 94, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="86" cy="110" r="6" fill="${P.blush}" opacity=".75"/><circle cx="154" cy="110" r="6" fill="${P.blush}" opacity=".75"/>` +
      `<ellipse cx="120" cy="114" rx="6.5" ry="4.5" fill="${P.raw.ink}"/>` +
      `<path d="M120 119 q-5 9 -12 4 M120 119 q5 9 12 4" ${S(P, 3.6)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.2) +
      blinkAnim(K, 94, 4.7) +
      anim(K, 'tail', 'from{transform:rotate(-8deg)}to{transform:rotate(9deg)}', { dur: 1.8, origin: '152px 184px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 11. Biscuit (bear)                                                  */
/* ------------------------------------------------------------------ */
const biscuit = {
  slug: 'biscuit', name: 'Biscuit', desc: 'a cuddly bear waving with a heart on its belly',
  tags: ['bear', 'teddy', 'animal', 'mascot', 'cute'],
  variants: [
    { name: 'sun', label: 'Honey', pal: 'sun' },
    { name: 'candy', label: 'Bubblegum', pal: 'candy' },
    { name: 'sky', label: 'Blueberry', pal: 'sky' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 72, 8, 0], [202, 80, 7, 0.8], [200, 166, 5, 1.2]])) +
      ground(P, 62) +
      `<g class="${K.cls('body')}">` +
      `<circle cx="82" cy="68" r="21" fill="${P.primary}" ${S(5)}/><circle cx="82" cy="68" r="11" fill="${P.secondary}"/>` +
      `<circle cx="158" cy="68" r="21" fill="${P.primary}" ${S(5)}/><circle cx="158" cy="68" r="11" fill="${P.secondary}"/>` +
      `<g class="${K.cls('armL')}"><ellipse cx="64" cy="170" rx="12" ry="23" fill="${P.primary}" ${S(5)}/></g>` +
      `<g class="${K.cls('armR')}"><ellipse cx="176" cy="170" rx="12" ry="23" fill="${P.primary}" ${S(5)}/></g>` +
      `<path d="M120 140 C 86 140 68 168 70 190 C 72 204 90 208 120 208 C 150 208 168 204 170 190 C 172 168 154 140 120 140 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="183" rx="31" ry="22" fill="#fff" opacity=".85"/>` +
      `<path d="${heart(120, 184, 9)}" fill="${P.accent}" ${S(3.5)}/>` +
      `<circle cx="120" cy="106" r="54" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="132" rx="28" ry="21" fill="#fff" ${S(4.5)}/>` +
      `${eyePair(K, 98, 142, 104, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="82" cy="120" r="6.5" fill="${P.blush}" opacity=".8"/><circle cx="158" cy="120" r="6.5" fill="${P.blush}" opacity=".8"/>` +
      `<ellipse cx="120" cy="123" rx="8" ry="5.5" fill="${P.raw.ink}"/>` +
      `<path d="M120 129 V135 M120 135 Q112 143 105 137 M120 135 Q128 143 135 137" ${S(P, 3.8)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 3.3) +
      blinkAnim(K, 104, 4.6) +
      anim(K, 'armL', 'from{transform:rotate(10deg)}to{transform:rotate(-26deg)}', { dur: 1.5, origin: '76px 154px', dir: 'alternate' }) +
      anim(K, 'armR', 'from{transform:rotate(-8deg)}to{transform:rotate(8deg)}', { dur: 1.5, origin: '164px 154px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 12. Clover (bunny)                                                  */
/* ------------------------------------------------------------------ */
const clover = {
  slug: 'clover', name: 'Clover', desc: 'a hoppy bunny with wiggly ears and a carrot snack',
  tags: ['bunny', 'rabbit', 'animal', 'easter', 'mascot'],
  variants: [
    { name: 'candy', label: 'Bubblegum', pal: 'candy', colors: { accent: '#FB923C', deep: '#F472B6' } },
    { name: 'sky', label: 'Sky', pal: 'sky', colors: { accent: '#FB923C' } },
    {
      name: 'snow', label: 'Snow',
      pal: { primary: '#F8FAFC', deep: '#CBD5E1', secondary: '#E2E8F0', accent: '#FB923C', surface: '#F1F5F9', ink: '#1E293B', blush: '#F9A8D4', white: '#FFFFFF' },
    },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 76, 7, 0.8], [36, 160, 6, 1.3]])) +
      ground(P, 58) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('earL')}"><rect x="86" y="24" width="24" height="80" rx="12" fill="${P.primary}" ${S(5)}/><rect x="94" y="36" width="8" height="54" rx="4" fill="${P.blush}"/></g>` +
      `<g class="${K.cls('earR')}"><rect x="130" y="24" width="24" height="80" rx="12" fill="${P.primary}" ${S(5)}/><rect x="138" y="36" width="8" height="54" rx="4" fill="${P.blush}"/></g>` +
      `<path d="M120 148 C 90 148 74 172 76 192 C 78 206 96 210 120 210 C 144 210 162 206 164 192 C 166 172 150 148 120 148 Z" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="186" rx="26" ry="22" fill="#fff" opacity=".9"/>` +
      `<g class="${K.cls('tail')}"><circle cx="170" cy="192" r="12" fill="#fff" ${S(4.5)}/></g>` +
      `<ellipse cx="98" cy="202" rx="15" ry="8.5" fill="#fff" ${S(4.5)}/><ellipse cx="142" cy="202" rx="15" ry="8.5" fill="#fff" ${S(4.5)}/>` +
      `<path d="M162 148 L186 156 L168 184 Z" fill="${P.accent}" ${S(4.5)}/>` +
      `<path d="M163 147 q-7 -10 1 -17 M167 148 q3 -11 12 -12" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>` +
      `<ellipse cx="168" cy="172" rx="11" ry="16" fill="${P.primary}" ${S(5)}/>` +
      `<g class="${K.cls('arm')}"><ellipse cx="72" cy="172" rx="10" ry="17" fill="${P.primary}" ${S(5)}/></g>` +
      `<circle cx="120" cy="110" r="46" fill="${P.primary}" ${S(5)}/>` +
      `${eyePair(K, 102, 138, 108, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="86" cy="122" r="7" fill="${P.blush}" opacity=".8"/><circle cx="154" cy="122" r="7" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M115 120 H125 L120 126 Z" fill="${P.blush}" ${S(3.5)}/>` +
      `<path d="M120 126 V130 M120 130 Q113 137 106 132 M120 130 Q127 137 134 132" ${S(P, 3.8)}/>` +
      `</g>`;
    const css =
      bob(K, 5, 2.8) +
      blinkAnim(K, 108, 4.5) +
      anim(K, 'earR', 'from{transform:rotate(-5deg)}to{transform:rotate(6deg)}', { dur: 1.7, origin: '140px 98px', dir: 'alternate' }) +
      anim(K, 'earL', 'from{transform:rotate(4deg)}to{transform:rotate(-4deg)}', { dur: 2.1, origin: '100px 98px', dir: 'alternate' }) +
      anim(K, 'arm', 'from{transform:rotate(12deg)}to{transform:rotate(-24deg)}', { dur: 1.4, origin: '78px 160px', dir: 'alternate' }) +
      anim(K, 'tail', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.2 }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

/* ------------------------------------------------------------------ */
/* 13. Pingu (penguin)                                                 */
/* ------------------------------------------------------------------ */
const pingu = {
  slug: 'pingu', name: 'Pingu', desc: 'a dapper penguin with a bow tie and flapping flippers',
  tags: ['penguin', 'bird', 'winter', 'animal', 'mascot'],
  variants: [
    { name: 'indigo', label: 'Indigo', pal: 'indigo' },
    { name: 'slate', label: 'Midnight', pal: 'slate' },
    { name: 'ocean', label: 'Ocean', pal: 'ocean' },
  ],
  draw(P, K) {
    const S = bind(P);
    const scene =
      backdrop(P, sparkles(P, K, [[38, 70, 8, 0], [202, 78, 7, 0.8], [36, 162, 6, 1.3]])) +
      ground(P, 58) +
      `<g class="${K.cls('body')}">` +
      `<g class="${K.cls('wingL')}"><ellipse cx="56" cy="140" rx="12" ry="32" fill="${P.primary}" ${S(5)}/></g>` +
      `<g class="${K.cls('wingR')}"><ellipse cx="184" cy="140" rx="12" ry="32" fill="${P.primary}" ${S(5)}/></g>` +
      `<ellipse cx="120" cy="126" rx="64" ry="80" fill="${P.primary}" ${S(5)}/>` +
      `<ellipse cx="120" cy="142" rx="42" ry="56" fill="#fff"/>` +
      `<ellipse cx="98" cy="206" rx="17" ry="8.5" fill="${P.accent}" ${S(5)}/><ellipse cx="142" cy="206" rx="17" ry="8.5" fill="${P.accent}" ${S(5)}/>` +
      `${eyePair(K, 102, 138, 98, 6.5, 8.5, P.raw.ink)}` +
      `<circle cx="86" cy="114" r="6" fill="${P.blush}" opacity=".8"/><circle cx="154" cy="114" r="6" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M108 112 Q120 104 132 112 Q120 128 108 112 Z" fill="${P.accent}" ${S(4.5)}/>` +
      `<path d="M120 148 L100 138 L100 158 Z" fill="${P.accent}" ${S(4.5)}/><path d="M120 148 L140 138 L140 158 Z" fill="${P.accent}" ${S(4.5)}/>` +
      `<circle cx="120" cy="148" r="6" fill="${P.deep}" ${S(4)}/>` +
      `</g>`;
    const css =
      anim(K, 'body', '0%,100%{transform:rotate(-3deg) translateY(0)}50%{transform:rotate(3deg) translateY(-4px)}', { dur: 2.6, origin: '120px 206px' }) +
      blinkAnim(K, 98, 4.3) +
      anim(K, 'wingR', 'from{transform:rotate(-6deg)}to{transform:rotate(24deg)}', { dur: 1.2, origin: '178px 114px', dir: 'alternate' }) +
      anim(K, 'wingL', 'from{transform:rotate(6deg)}to{transform:rotate(-10deg)}', { dur: 1.2, origin: '62px 114px', dir: 'alternate' }) +
      twinkleCss(K);
    return { body: scene, css };
  },
};

export const CHARACTERS_A = [robo, whiskers, boo, blip, ninja, spike, wiz, zorp, hoot, rusty, biscuit, clover, pingu];
