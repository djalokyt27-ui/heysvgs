// Badges, ribbons, seals, shields and stickers.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { star5, sparkle, heart } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

function burstPoints(cx, cy, R, r, points, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * rad)} ${n(cy + Math.sin(a) * rad)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function scallop(cx, cy, R, bumps, br) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}"/>`;
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2 + 0.12;
    s += `<circle cx="${n(cx + Math.cos(a) * R)}" cy="${n(cy + Math.sin(a) * R)}" r="${br}"/>`;
  }
  return s;
}

export function buildBadges() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('badge-') ? id : `badge-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'badges', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'badges', file: `badges/${full}.svg`, name, title: name, desc, tags: [...tags, 'badge'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* --------------------------------- RIBBONS -------------------------------- */
  {
    const id = 'badge-ribbon-new', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'band', [[0, '#6366F1'], [1, '#8B5CF6']]) + grad(K, 'end', [[0, '#3730A3'], [1, '#4338CA']]);
    const body =
      `<g class="${K.cls('wave')}">` +
      `<path d="M40 28 L14 28 L24 47 L14 66 H40 Z" fill="${K.url('end')}"/>` +
      `<path d="M200 28 L226 28 L216 47 L226 66 H200 Z" fill="${K.url('end')}"/>` +
      `<path d="M40 66 L40 78 L58 66 Z" fill="${P.deep}"/><path d="M200 66 L200 78 L182 66 Z" fill="${P.deep}"/>` +
      `<rect x="40" y="28" width="160" height="38" fill="${K.url('band')}"/>` +
      `<rect x="48" y="36" width="144" height="22" rx="11" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="4 4"/>` +
      T('NEW', { x: 120, y: 56, size: 21, weight: 800, fill: '#fff', anchor: 'middle', spacing: 5 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(28, 28, 8, 2.2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(212, 22, 6.5, 2)}" fill="#A5B4FC"/>`;
    const css =
      anim(K, 'wave', '0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}', { dur: 3, ease: 'ease-in-out', origin: '120px 48px' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Ribbon — New', desc: 'Purple folded ribbon banner reading “NEW” that gently rocks with twinkling sparkles.', tags: ['ribbon', 'banner', 'new', 'label', 'indigo', 'ecommerce'], body, css, defs, w: 240, h: 90 });
  }
  {
    const id = 'badge-ribbon-sale', K = nsk(id), P = pal('rose');
    const defs = grad(K, 'pill', [[0, '#EC4899'], [0.55, '#F43F5E'], [1, '#FB7185']]) + grad(K, 'end', [[0, '#9D174D'], [1, '#BE185D']]) + `<clipPath id="${K.id('clip')}"><rect x="30" y="26" width="200" height="46" rx="23"/></clipPath>`;
    const body =
      `<path d="M30 34 H12 L22 50 L12 66 H30 Z" fill="${K.url('end')}"/>` +
      `<path d="M230 34 H248 L238 50 L248 66 H230 Z" fill="${K.url('end')}"/>` +
      `<rect class="${K.cls('pop')}" x="30" y="26" width="200" height="46" rx="23" fill="${K.url('pill')}" style="transform-origin:130px 49px"/>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('shine')}" x="-20" y="18" width="26" height="62" fill="#fff" opacity=".38" transform="skewX(-22)"/></g>` +
      T('SALE 50% OFF', { x: 130, y: 55.5, size: 18, weight: 800, fill: '#fff', anchor: 'middle', spacing: 0.8 }) +
      `<circle class="${K.cls('tw')}" cx="44" cy="49" r="3" fill="#FDE68A"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" cx="216" cy="49" r="3" fill="#FDE68A"/>`;
    const css =
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'shine', '0%{transform:translateX(0px) skewX(-22deg)}55%,100%{transform:translateX(290px) skewX(-22deg)}', { dur: 3.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Ribbon — Sale 50% Off', desc: 'Pink pill-shaped sale ribbon with folded swallowtail ends, a glossy shine sweep and gentle pulse.', tags: ['ribbon', 'sale', 'discount', 'promo', 'pink', 'ecommerce'], body, css, defs, w: 260, h: 96 });
  }
  {
    const id = 'badge-ribbon-award', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'gold', [[0, '#FDE047'], [0.5, '#FBBF24'], [1, '#F59E0B']], 'd') + grad(K, 'rib', [[0, '#F59E0B'], [1, '#EA580C']], 'v') + softShadow(K, 'sh', { dy: 5, blur: 6, color: '#78350F', opacity: 0.3 });
    const body =
      `<g filter="${K.url('sh')}">` +
      `<g class="${K.cls('sw1')}"><path d="M78 106 L56 196 L76 184 L88 208 L100 122 Z" fill="${K.url('rib')}"/></g>` +
      `<g class="${K.cls('sw2')}"><path d="M122 106 L144 196 L124 184 L112 208 L100 122 Z" fill="${K.url('rib')}" opacity=".85"/></g>` +
      `<g class="${K.cls('pin')}"><circle cx="100" cy="76" r="48" fill="${K.url('gold')}"/>` +
      `<circle cx="100" cy="76" r="39" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 5"/>` +
      `<circle cx="100" cy="76" r="30" fill="#FFFBEB"/>` +
      `<path d="${star5(100, 76, 20, 9)}" fill="#F59E0B"/></g>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(158, 36, 9, 2.4)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(42, 54, 7, 2)}" fill="#FBBF24"/>` +
      T('AWARD', { x: 100, y: 144, size: 13, weight: 800, fill: P.deep, anchor: 'middle', spacing: 2.5 });
    const css =
      anim(K, 'pin', '0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}', { dur: 3, ease: 'ease-in-out', origin: '100px 24px' }) +
      anim(K, 'sw1', '0%,100%{transform:rotate(4deg)}50%{transform:rotate(-5deg)}', { dur: 3.2, ease: 'ease-in-out', origin: '86px 110px' }) +
      anim(K, 'sw2', '0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}', { dur: 3.2, ease: 'ease-in-out', origin: '114px 110px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Ribbon — Award Medal', desc: 'Gold medal with a star centerpiece and two swaying orange ribbons for awards and achievements.', tags: ['award', 'medal', 'ribbon', 'gold', 'achievement', 'prize'], body, css, defs, w: 200, h: 220 });
  }
  {
    const id = 'badge-ribbon-banner', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'ban', [[0, '#6366F1'], [1, '#A855F7']]) + grad(K, 'end', [[0, '#3730A3'], [1, '#4C1D95']]);
    const body =
      `<g class="${K.cls('wave')}">` +
      `<path d="M30 36 L10 42 V76 L30 70 Z" fill="${K.url('end')}"/>` +
      `<path d="M250 36 L270 42 V76 L250 70 Z" fill="${K.url('end')}"/>` +
      `<path d="M30 34 Q140 10 250 34 V68 Q140 46 30 68 Z" fill="${K.url('ban')}"/>` +
      `<path d="M38 40 Q140 19 242 40" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.5" stroke-linecap="round"/>` +
      `<path d="M38 63 Q140 42 242 63" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5" stroke-linecap="round"/>` +
      T('GRAND OPENING', { x: 140, y: 53, size: 15, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2.2 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(140, 16, 8, 2.2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(276, 30, 6.5, 2)}" fill="#F0ABFC"/>`;
    const css =
      anim(K, 'wave', '0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-3px) rotate(1.2deg)}', { dur: 3.4, ease: 'ease-in-out', origin: '140px 50px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Ribbon — Grand Opening', desc: 'Curved gradient banner reading “GRAND OPENING” with folded ends, gently swaying as if hung.', tags: ['ribbon', 'banner', 'grand-opening', 'announcement', 'purple', 'header'], body, css, defs, w: 280, h: 96 });
  }

  /* ------------------------------- STARBURSTS ------------------------------- */
  {
    const id = 'badge-starburst-sale', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'burst', [[0, '#FDE047'], [1, '#F59E0B']], 'd') + grad(K, 'in', [[0, '#FFFFFF'], [1, '#FEF3C7']], 'v') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#78350F', opacity: 0.28 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:100px 100px"><g filter="${K.url('sh')}"><path d="${burstPoints(100, 100, 88, 72, 18)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<circle class="${K.cls('pop')}" cx="100" cy="100" r="58" fill="${K.url('in')}" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5 5" style="transform-origin:100px 100px"/>` +
      T('SALE', { x: 100, y: 95, size: 26, weight: 900, fill: '#DC2626', anchor: 'middle', spacing: 1 }) +
      T('50% OFF', { x: 100, y: 119, size: 18, weight: 900, fill: P.ink, anchor: 'middle' }) +
      `<path class="${K.cls('tw')}" d="${sparkle(100, 64, 5.5, 1.6)}" fill="#F59E0B"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 26, ease: 'linear' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Starburst — Sale 50% Off', desc: 'Yellow starburst promo badge with slowly spinning rays, inner dashed disc and bold red SALE 50% OFF text.', tags: ['starburst', 'sale', 'promo', 'discount', 'yellow', 'sticker'], body, css, defs, w: 200, h: 200 });
  }
  {
    const id = 'badge-starburst-new', K = nsk(id), P = pal('ocean');
    const body = '';
    const defs = grad(K, 'burst', [[0, '#38BDF8'], [1, '#4F46E5']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#1E3A8A', opacity: 0.3 });
    const inner =
      `<g class="${K.cls('spinRev')}" style="transform-box:view-box;transform-origin:100px 100px"><g filter="${K.url('sh')}"><path d="${burstPoints(100, 100, 88, 74, 16)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:100px 100px">` +
      `<circle cx="100" cy="100" r="58" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="3 6"/>` +
      T('NEW', { x: 100, y: 108, size: 36, weight: 900, fill: '#fff', anchor: 'middle', spacing: 1 }) +
      T('ARRIVAL', { x: 100, y: 128, size: 11, weight: 800, fill: '#E0F2FE', anchor: 'middle', spacing: 3 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(154, 52, 9, 2.4)}" fill="#FDE047"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(46, 148, 7, 2)}" fill="#FDE047"/>`;
    const css =
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 22, ease: 'linear' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Starburst — New Arrival', desc: 'Blue-to-indigo spinning starburst badge with bold white NEW ARRIVAL lettering and gold sparkles.', tags: ['starburst', 'new', 'arrival', 'blue', 'launch', 'sticker'], body: inner, css, defs, w: 200, h: 200 });
    void body;
  }
  {
    const id = 'badge-starburst-free', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'burst', [[0, '#34D399'], [1, '#0D9488']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#134E4A', opacity: 0.28 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:95px 95px"><g filter="${K.url('sh')}"><path d="${burstPoints(95, 95, 84, 70, 20)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<circle cx="95" cy="95" r="54" fill="#ECFDF5" opacity=".16"/>` +
      `<circle class="${K.cls('pop')}" cx="95" cy="95" r="54" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 6" style="transform-origin:95px 95px"/>` +
      T('FREE', { x: 95, y: 96, size: 32, weight: 900, fill: '#fff', anchor: 'middle', spacing: 1 }) +
      T('SHIPPING', { x: 95, y: 116, size: 12.5, weight: 800, fill: '#D1FAE5', anchor: 'middle', spacing: 2.4 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(158, 46, 8, 2.2)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(38, 142, 7, 2)}" fill="#FDE047"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 28, ease: 'linear' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Starburst — Free Shipping', desc: 'Green starburst badge reading FREE SHIPPING that slowly rotates with a pulsing inner ring.', tags: ['starburst', 'free-shipping', 'shipping', 'green', 'ecommerce', 'sticker'], body, css, defs, w: 190, h: 190 });
  }
  {
    const id = 'badge-starburst-price', K = nsk(id), P = pal('candy');
    const defs = grad(K, 'burst', [[0, '#F472B6'], [1, '#A855F7']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#581C87', opacity: 0.28 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:90px 90px"><g filter="${K.url('sh')}"><path d="${burstPoints(90, 90, 84, 68, 14)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<circle cx="90" cy="90" r="54" fill="#fff"/>` +
      T('ONLY', { x: 90, y: 66, size: 11, weight: 800, fill: '#A855F7', anchor: 'middle', spacing: 2.5 }) +
      T('$9', { x: 83, y: 102, size: 40, weight: 900, fill: P.ink, anchor: 'middle' }) +
      T('/mo', { x: 118, y: 102, size: 13, weight: 700, fill: P.ink, anchor: 'start', opacity: 0.55 }) +
      `<rect x="62" y="112" width="56" height="4" rx="2" fill="${P.secondary}"/>` +
      `<circle class="${K.cls('tw')}" cx="90" cy="126" r="3" fill="#F472B6"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 24, ease: 'linear' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Starburst — Price $9/mo', desc: 'Pink-to-violet rotating starburst pricing badge with a white center disc reading ONLY $9/mo.', tags: ['starburst', 'price', 'pricing', 'cheap', 'pink', 'saas'], body, css, defs, w: 180, h: 180 });
  }

  /* ---------------------------------- SEALS --------------------------------- */
  {
    const id = 'badge-seal-verified', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'seal', [[0, '#3B82F6'], [1, '#4F46E5']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#1E3A8A', opacity: 0.3 });
    const body =
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:95px 82px"><g filter="${K.url('sh')}" fill="${K.url('seal')}">${scallop(95, 82, 60, 20, 9.5)}</g></g>` +
      `<circle cx="95" cy="82" r="45" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 5"/>` +
      `<path class="${K.cls('tick')}" d="M76 83 l13 13 l26 -28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="64"/>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:95px 162px"><rect x="49" y="148" width="92" height="26" rx="13" fill="${P.ink}"/>` +
      T('VERIFIED', { x: 95, y: 165.5, size: 11.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 1.6 }) + `</g>`;
    const css =
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}40%{transform:scale(1.18)}70%{transform:scale(1)}', { dur: 2.6, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.2, ease: 'ease-in-out' });
    add({ id, name: 'Seal — Verified', desc: 'Scalloped blue verification seal with an animated check mark and a dark VERIFIED pill label.', tags: ['seal', 'verified', 'check', 'trust', 'blue', 'stamp'], body, css, defs, w: 200, h: 190 });
  }
  {
    const id = 'badge-seal-premium', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'gold', [[0, '#FDE047'], [1, '#F59E0B']], 'd') + grad(K, 'rib', [[0, '#B45309'], [1, '#92400E']], 'v') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#78350F', opacity: 0.32 });
    const body =
      `<g filter="${K.url('sh')}">` +
      `<g class="${K.cls('sw1')}"><path d="M76 124 L54 210 L74 198 L88 220 L100 140 Z" fill="${K.url('rib')}"/></g>` +
      `<g class="${K.cls('sw2')}"><path d="M124 124 L146 210 L126 198 L112 220 L100 140 Z" fill="${K.url('rib')}" opacity=".85"/></g>` +
      `<g class="${K.cls('sway')}" style="transform-box:view-box;transform-origin:100px 92px"><g fill="${K.url('gold')}">${scallop(100, 92, 56, 16, 9.5)}</g>` +
      `<circle cx="100" cy="92" r="42" fill="#FFFBEB"/>` +
      `<circle cx="100" cy="92" r="36" fill="none" stroke="#F59E0B" stroke-width="2.4" stroke-dasharray="4 5"/>` +
      `<path d="M82 102 L77 78 L91 88 L100 70 L109 88 L123 78 L118 102 Z" fill="#F59E0B"/>` +
      `<rect x="82" y="104" width="36" height="6" rx="3" fill="#F59E0B"/>` +
      `</g></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(158, 44, 9, 2.4)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(40, 54, 7.5, 2)}" fill="#FBBF24"/>`;
    const css =
      anim(K, 'sway', '0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'sw1', '0%,100%{transform:rotate(5deg)}50%{transform:rotate(-4deg)}', { dur: 3.6, ease: 'ease-in-out', origin: '86px 136px' }) +
      anim(K, 'sw2', '0%,100%{transform:rotate(-5deg)}50%{transform:rotate(4deg)}', { dur: 3.6, ease: 'ease-in-out', origin: '114px 136px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Seal — Premium Crown', desc: 'Gold scalloped rosette seal with a crown emblem and two dark-gold ribbons swaying beneath.', tags: ['seal', 'premium', 'crown', 'rosette', 'gold', 'vip'], body, css, defs, w: 200, h: 224 });
  }
  {
    const id = 'badge-seal-guarantee', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'seal', [[0, '#14B8A6'], [1, '#0F766E']], 'd') + grad(K, 'ring', [[0, '#2DD4BF'], [1, '#0EA5E9']], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#134E4A', opacity: 0.28 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:100px 88px"><circle cx="100" cy="88" r="84" fill="none" stroke="${K.url('ring')}" stroke-width="3.5" stroke-dasharray="8 9" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:100px 88px"><g filter="${K.url('sh')}" fill="${K.url('seal')}">${scallop(100, 88, 56, 18, 9)}</g></g>` +
      `<circle cx="100" cy="88" r="42" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 5"/>` +
      `<path d="M100 62 L124 70 V90 C124 106 113 118 100 124 C87 118 76 106 76 90 V70 Z" fill="#fff" opacity=".95"/>` +
      `<path class="${K.cls('tick')}" d="M90 91 l7 7 l14 -15" fill="none" stroke="#0F766E" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="36"/>` +
      `<rect x="36" y="162" width="128" height="28" rx="14" fill="${P.ink}"/>` +
      T('100% GUARANTEE', { x: 100, y: 180, size: 11, weight: 800, fill: '#fff', anchor: 'middle', spacing: 1.4 });
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 18, ease: 'linear' }) +
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}40%{transform:scale(1.18)}70%{transform:scale(1)}', { dur: 2.6, ease: 'ease-in-out', origin: 'self' });
    add({ id, name: 'Seal — 100% Guarantee', desc: 'Teal scalloped guarantee seal with a shield and check, encircled by a slowly rotating dashed ring.', tags: ['seal', 'guarantee', 'shield', 'teal', 'trust', 'money-back'], body, css, defs, w: 200, h: 204 });
  }
  {
    const id = 'badge-seal-top-rated', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'seal', [[0, '#FBBF24'], [1, '#F97316']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#7C2D12', opacity: 0.28 });
    const body =
      `<g class="${K.cls('spinRev')}" style="transform-box:view-box;transform-origin:95px 88px"><g filter="${K.url('sh')}" fill="${K.url('seal')}">${scallop(95, 88, 60, 22, 9)}</g></g>` +
      `<circle cx="95" cy="88" r="48" fill="#fff"/>` +
      `<g class="${K.cls('tw')}"><path d="${star5(95, 74, 20, 9)}" fill="#F59E0B"/></g>` +
      T('5.0', { x: 95, y: 116, size: 19, weight: 900, fill: P.ink, anchor: 'middle' }) +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:95px 162px"><rect x="45" y="148" width="100" height="26" rx="13" fill="#7C2D12"/>` +
      T('TOP RATED', { x: 95, y: 165.5, size: 11, weight: 800, fill: '#FDE68A', anchor: 'middle', spacing: 1.6 }) + `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(160, 48, 8, 2.2)}" fill="#F59E0B"/>`;
    const css =
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 28, ease: 'linear' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Seal — Top Rated 5.0', desc: 'Amber scalloped seal with a white center displaying a gold star, 5.0 rating and a TOP RATED ribbon.', tags: ['seal', 'rating', 'top-rated', 'stars', 'review', 'gold'], body, css, defs, w: 190, h: 190 });
  }

  /* --------------------------------- SHIELDS -------------------------------- */
  {
    const id = 'badge-shield-secure', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'fill', [[0, '#334155'], [1, '#0F172A']], 'd') + softShadow(K, 'sh', { dy: 7, blur: 9, color: '#020617', opacity: 0.35 });
    const body =
      `<circle class="${K.cls('ring')}" cx="90" cy="96" r="70" fill="none" stroke="${P.secondary}" stroke-width="2.5" style="transform-box:view-box;transform-origin:90px 96px"/>` +
      `<circle class="${K.cls('ring2')}" cx="90" cy="96" r="70" fill="none" stroke="#38BDF8" stroke-width="2.5" style="transform-box:view-box;transform-origin:90px 96px"/>` +
      `<g class="${K.cls('breath')}" style="transform-box:view-box;transform-origin:90px 96px"><g filter="${K.url('sh')}">` +
      `<path d="M90 22 L148 42 V96 C148 134 122 158 90 172 C58 158 32 134 32 96 V42 Z" fill="${K.url('fill')}" stroke="#38BDF8" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<path d="M90 34 L138 50 V96 C138 126 116 146 90 158 C64 146 42 126 42 96 V50 Z" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>` +
      `</g>` +
      `<rect x="74" y="86" width="32" height="26" rx="6" fill="#38BDF8"/>` +
      `<path d="M80 86 V77 a10 10 0 0 1 20 0 V86" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round"/>` +
      `<circle cx="90" cy="97" r="4" fill="#0F172A"/><rect x="88" y="98" width="4" height="8" rx="2" fill="#0F172A"/>` +
      T('SECURED', { x: 90, y: 136, size: 11, weight: 800, fill: '#E0F2FE', anchor: 'middle', spacing: 1.8 }) +
      `</g>`;
    const css =
      anim(K, 'breath', '0%,100%{transform:scale(1)}50%{transform:scale(1.04)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'ring', '0%{transform:scale(.8);opacity:.7}100%{transform:scale(1.22);opacity:0}', { dur: 2.4, ease: 'ease-out' }) +
      anim(K, 'ring2', '0%{transform:scale(.8);opacity:.7}100%{transform:scale(1.22);opacity:0}', { dur: 2.4, ease: 'ease-out', delay: 1.2 });
    add({ id, name: 'Shield — SSL Secured', desc: 'Dark security shield with a glowing blue padlock and two expanding signal rings.', tags: ['shield', 'secure', 'ssl', 'lock', 'security', 'dark'], body, css, defs, w: 180, h: 190 });
  }
  {
    const id = 'badge-shield-trust', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'fill', [[0, '#34D399'], [1, '#0D9488']], 'd') + softShadow(K, 'sh', { dy: 7, blur: 9, color: '#134E4A', opacity: 0.3 });
    const body =
      `<g class="${K.cls('float')}"><g filter="${K.url('sh')}">` +
      `<path d="M90 20 L150 40 V94 C150 133 123 158 90 174 C57 158 30 133 30 94 V40 Z" fill="${K.url('fill')}"/>` +
      `<path d="M90 33 L139 49 V94 C139 125 117 146 90 159 C63 146 41 125 41 94 V49 Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>` +
      `</g>` +
      `<circle cx="90" cy="88" r="28" fill="#fff" opacity=".2"/>` +
      `<path class="${K.cls('tick')}" d="M74 89 l11 11 l21 -24" fill="none" stroke="#fff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="54"/>` +
      T('TRUSTED', { x: 90, y: 138, size: 12.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(152, 38, 9, 2.4)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(30, 66, 7, 2)}" fill="#99F6E4"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}40%{transform:scale(1.18)}70%{transform:scale(1)}', { dur: 2.6, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Shield — Trusted', desc: 'Green gradient trust shield with white inset outline, drawn check mark and TRUSTED caption.', tags: ['shield', 'trusted', 'check', 'green', 'trust', 'security'], body, css, defs, w: 180, h: 190 });
  }
  {
    const id = 'badge-shield-pro', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'fill', [[0, '#1E1B4B'], [1, '#0F172A']], 'd') + grad(K, 'gold', [[0, '#FDE047'], [0.5, '#FBBF24'], [1, '#F59E0B']], 'd') + softShadow(K, 'sh', { dy: 7, blur: 9, color: '#020617', opacity: 0.35 });
    const body =
      `<g class="${K.cls('float')}"><g filter="${K.url('sh')}">` +
      `<path d="M90 20 L150 40 V94 C150 133 123 158 90 174 C57 158 30 133 30 94 V40 Z" fill="${K.url('fill')}" stroke="${K.url('gold')}" stroke-width="4" stroke-linejoin="round"/>` +
      `</g>` +
      `<path d="M90 34 L138 50 V94 C138 124 116 145 90 158 C64 145 42 124 42 94 V50 Z" fill="none" stroke="#FBBF24" stroke-opacity=".28" stroke-width="1.6"/>` +
      `<g class="${K.cls('shine')}"><path d="M79 98 L72 68 L88 80 L90 62 L92 80 L108 68 L101 98 Z" fill="${K.url('gold')}"/><rect x="79" y="101" width="22" height="5" rx="2.5" fill="${K.url('gold')}"/></g>` +
      `<circle cx="90" cy="78" r="2.8" fill="#1E1B4B"/><circle cx="101" cy="78" r="2.8" fill="#1E1B4B"/>` +
      T('PRO', { x: 90, y: 140, size: 19, weight: 900, fill: '#FDE047', anchor: 'middle', spacing: 4 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(150, 36, 8, 2.2)}" fill="#FDE047"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(34, 70, 6, 1.8)}" fill="#FBBF24"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'shine', '0%,100%{opacity:.85}50%{opacity:1}', { dur: 2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Shield — Pro Plan', desc: 'Premium navy shield with gold rim, a cute crowned face emblem and bold gold PRO lettering.', tags: ['shield', 'pro', 'premium', 'gold', 'crown', 'plan'], body, css, defs, w: 180, h: 190 });
  }
  {
    const id = 'badge-shield-verified', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'fill', [[0, '#8B5CF6'], [1, '#4F46E5']], 'd') + grad(K, 'pill', [[0, '#EC4899'], [1, '#A855F7']]) + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#3B0764', opacity: 0.3 });
    const body =
      `<g class="${K.cls('float')}"><g filter="${K.url('sh')}">` +
      `<path d="M90 16 L148 36 V86 C148 122 122 146 90 160 C58 146 32 122 32 86 V36 Z" fill="${K.url('fill')}"/>` +
      `</g>` +
      `<path d="M90 29 L137 45 V86 C137 115 116 134 90 145 C64 134 43 115 43 86 V45 Z" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>` +
      `<path class="${K.cls('tick')}" d="M72 84 l12 12 l24 -26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="60"/>` +
      `</g>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:90px 166px"><rect x="26" y="152" width="128" height="28" rx="14" fill="${K.url('pill')}"/>` +
      T('VERIFIED', { x: 90, y: 170, size: 12, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2 }) + `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(152, 36, 8, 2.2)}" fill="#FDE047"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" cx="30" cy="58" r="3.5" fill="#F0ABFC"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}40%{transform:scale(1.18)}70%{transform:scale(1)}', { dur: 2.6, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.07)}', { dur: 2.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Shield — Verified Pill', desc: 'Violet gradient shield with a bold white check and a pink-to-purple VERIFIED pill across its base.', tags: ['shield', 'verified', 'check', 'purple', 'trust', 'badge'], body, css, defs, w: 180, h: 190 });
  }

  /* --------------------------------- STICKERS ------------------------------- */
  {
    const id = 'badge-sticker-wow', K = nsk(id), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 5, blur: 6, color: '#78350F', opacity: 0.25 });
    const body =
      `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:100px 82px">` +
      `<g filter="${K.url('sh')}">` +
      `<path d="${burstPoints(100, 74, 82, 58, 13, -84)}" fill="#FDE047" stroke="#0F172A" stroke-width="4.5" stroke-linejoin="round"/>` +
      `<path d="M64 112 L48 144 L92 124 Z" fill="#FDE047" stroke="#0F172A" stroke-width="4.5" stroke-linejoin="round"/>` +
      `</g>` +
      `<g transform="rotate(-8 100 76)">` +
      T('WOW!', { x: 100, y: 88, size: 36, weight: 900, fill: '#E11D48', anchor: 'middle' }) +
      `</g>` +
      `<path d="M44 62 l4 -12 M156 58 l-2 -13" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(170, 28, 9, 2.4)}" fill="#FB7185"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(28, 36, 7, 2)}" fill="#38BDF8"/>`;
    const css =
      anim(K, 'wob', '0%,100%{transform:rotate(-4deg) scale(1)}50%{transform:rotate(4deg) scale(1.04)}', { dur: 2.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Sticker — WOW!', desc: 'Comic-style yellow burst speech-bubble sticker reading WOW! in red, wobbling with excitement.', tags: ['sticker', 'wow', 'comic', 'speech-bubble', 'fun', 'yellow'], body, css, defs, w: 200, h: 156 });
  }
  {
    const id = 'badge-sticker-hot', K = nsk(id), P = pal('fire');
    const defs = grad(K, 'pill', [[0, '#F97316'], [1, '#E11D48']]) + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#7C2D12', opacity: 0.3 });
    const body =
      `<rect class="${K.cls('glow')}" x="20" y="24" width="130" height="40" rx="20" fill="#FB7185" opacity=".5"/>` +
      `<g filter="${K.url('sh')}"><rect x="14" y="20" width="142" height="46" rx="23" fill="${K.url('pill')}"/></g>` +
      `<rect x="18" y="23" width="134" height="14" rx="7" fill="#fff" opacity=".16"/>` +
      `<g class="${K.cls('flick')}" style="transform-box:fill-box;transform-origin:50% 100%">` +
      `<path d="M44 58 C 34 54 34 44 40 40 C 40 46 44 46 45 36 C 49 40 54 46 52 52 C 55 49 56 46 56 43 C 60 48 62 54 56 58 C 53 60 47 60 44 58 Z" fill="#FDE047"/>` +
      `<path d="M47 58 C 42 56 43 50 47 47 C 49 50 52 52 51 56 C 52 55 53 53 53 52 C 55 55 54 58 50 58 Z" fill="#F97316"/>` +
      `</g>` +
      T('HOT', { x: 98, y: 51, size: 22, weight: 900, fill: '#fff', anchor: 'middle', spacing: 3.5 });
    const css =
      anim(K, 'glow', '0%,100%{opacity:.25;transform:scale(.96)}50%{opacity:.6;transform:scale(1.06)}', { dur: 1.8, ease: 'ease-in-out', origin: '85px 43px' }) +
      anim(K, 'flick', '0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.1) rotate(4deg)}', { dur: 0.9, ease: 'ease-in-out' });
    add({ id, name: 'Sticker — Hot', desc: 'Fiery orange-red pill sticker with flickering flame icon and bold white HOT text.', tags: ['sticker', 'hot', 'trending', 'flame', 'pill', 'red'], body, css, defs, w: 170, h: 84 });
  }
  {
    const id = 'badge-sticker-love', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'h', [[0, '#FB7185'], [1, '#EC4899']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 6, color: '#9F1239', opacity: 0.22 });
    const body =
      `<rect x="10" y="18" width="190" height="48" rx="24" fill="#FFF1F2" stroke="${P.primary}" stroke-width="2.5"/>` +
      `<rect x="18" y="25" width="174" height="16" rx="8" fill="#fff" opacity=".7"/>` +
      `<g class="${K.cls('beat')}" style="transform-box:fill-box;transform-origin:center"><g filter="${K.url('sh')}"><path d="${heart(45, 42, 14)}" fill="${K.url('h')}"/></g><path d="M39.5 37.5 q1.5 -3 5 -2.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6"/></g>` +
      T('Made with love', { x: 76, y: 48, size: 16, weight: 800, fill: '#9F1239' }) +
      `<circle class="${K.cls('tw')}" cx="186" cy="30" r="3" fill="${P.accent}"/>`;
    const css =
      anim(K, 'beat', '0%,100%{transform:scale(1)}18%{transform:scale(1.22)}36%{transform:scale(1)}54%{transform:scale(1.14)}72%{transform:scale(1)}', { dur: 1.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Sticker — Made With Love', desc: 'Soft pink pill sticker with a beating heart and “Made with love” lettering in rose.', tags: ['sticker', 'love', 'heart', 'handmade', 'pink', 'pill'], body, css, defs, w: 210, h: 84 });
  }
  {
    const id = 'badge-sticker-free-shipping', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'pill', [[0, '#2DD4BF'], [1, '#0D9488']], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#134E4A', opacity: 0.28 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="26" width="190" height="52" rx="26" fill="${K.url('pill')}"/></g>` +
      `<rect x="18" y="30" width="174" height="15" rx="7.5" fill="#fff" opacity=".16"/>` +
      `<g class="${K.cls('drive')}">` +
      `<rect x="28" y="40" width="27" height="19" rx="3" fill="#fff"/>` +
      `<path d="M55 45 h11 l8 8 v6 h-19 z" fill="#fff"/><rect x="58" y="48" width="9" height="6" rx="1.5" fill="#0D9488"/>` +
      `<circle cx="39" cy="62" r="5" fill="#0F766E" stroke="#fff" stroke-width="2.2"/><circle cx="65" cy="62" r="5" fill="#0F766E" stroke="#fff" stroke-width="2.2"/>` +
      `<path d="M23 45 h-5 M21 51 h-7" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>` +
      `</g>` +
      T('FREE SHIPPING', { x: 84, y: 57.5, size: 12.5, weight: 800, fill: '#fff', spacing: 0.5 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(188, 32, 5.5, 1.6)}" fill="#FDE68A"/>`;
    const css =
      anim(K, 'drive', '0%,100%{transform:translateX(0px)}25%{transform:translateX(3px)}50%{transform:translateX(0px)}75%{transform:translateX(-2px)}', { dur: 2.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Sticker — Free Shipping', desc: 'Teal pill sticker with a delivery truck driving in place and bold white FREE SHIPPING text.', tags: ['sticker', 'free-shipping', 'truck', 'delivery', 'teal', 'ecommerce'], body, css, defs, w: 210, h: 104 });
  }
  {
    const id = 'badge-sticker-limited', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'bg', [[0, '#312E81'], [0.6, '#4C1D95'], [1, '#1E1B4B']], 'd') + grad(K, 'glint', [[0, '#FDE68A', 0], [0.5, '#FEF3C7', 0.75], [1, '#FDE68A', 0]]) + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#020617', opacity: 0.3 }) + `<clipPath id="${K.id('clip')}"><rect x="12" y="22" width="206" height="52" rx="14"/></clipPath>`;
    const body =
      `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:115px 48px">` +
      `<g filter="${K.url('sh')}"><rect x="12" y="22" width="206" height="52" rx="14" fill="${K.url('bg')}"/></g>` +
      `<rect x="17" y="27" width="196" height="42" rx="10" fill="none" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="5 4" opacity=".85"/>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('glint')}" x="-40" y="14" width="46" height="70" fill="${K.url('glint')}" transform="skewX(-24)"/></g>` +
      `<path d="${sparkle(35, 48, 8, 2.2)}" fill="#FBBF24"/><path d="${sparkle(195, 48, 8, 2.2)}" fill="#FBBF24"/>` +
      T('LIMITED EDITION', { x: 115, y: 53.5, size: 14, weight: 800, fill: '#FEF3C7', anchor: 'middle', spacing: 2.2 }) +
      `</g>`;
    const css =
      anim(K, 'wob', '0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'glint', '0%{transform:translateX(0px) skewX(-24deg)}60%,100%{transform:translateX(330px) skewX(-24deg)}', { dur: 3.4, ease: 'ease-in-out' });
    add({ id, name: 'Sticker — Limited Edition', desc: 'Dark indigo collector sticker with a dashed gold border, star accents and a sweeping golden glint.', tags: ['sticker', 'limited-edition', 'exclusive', 'gold', 'dark', 'collector'], body, css, defs, w: 230, h: 96 });
  }
  {
    const id = 'badge-sticker-best-seller', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'bg', [[0, '#FBBF24'], [1, '#F97316']]) + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#7C2D12', opacity: 0.3 }) + `<clipPath id="${K.id('clip')}"><rect x="14" y="26" width="182" height="54" rx="15"/></clipPath>`;
    const body =
      `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:105px 53px">` +
      `<g filter="${K.url('sh')}"><rect x="14" y="26" width="182" height="54" rx="15" fill="${K.url('bg')}"/></g>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('shine')}" x="-20" y="18" width="24" height="70" fill="#fff" opacity=".4" transform="skewX(-22)"/></g>` +
      `<circle cx="46" cy="53" r="17" fill="#fff"/><path d="${star5(46, 53.5, 10.5, 4.8)}" fill="#F59E0B"/>` +
      T('BEST SELLER', { x: 72, y: 58.5, size: 15, weight: 800, fill: '#fff', spacing: 0.8 }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(196, 26, 7, 2)}" fill="#FBBF24"/>`;
    const css =
      anim(K, 'wob', '0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'shine', '0%{transform:translateX(0px) skewX(-22deg)}55%,100%{transform:translateX(280px) skewX(-22deg)}', { dur: 3.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Sticker — Best Seller', desc: 'Amber-orange sticker with a star medallion, BEST SELLER lettering, gentle rocking and a shine sweep.', tags: ['sticker', 'best-seller', 'star', 'ecommerce', 'orange', 'award'], body, css, defs, w: 210, h: 106 });
  }
  {
    const id = 'badge-sticker-new-drop', K = nsk(id), P = pal('slate');
    const defs = grad(K, 'bg', [[0, '#1E293B'], [1, '#0F172A']], 'd') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#020617', opacity: 0.3 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="16" width="176" height="40" rx="20" fill="${K.url('bg')}"/></g>` +
      `<circle class="${K.cls('dot')}" cx="36" cy="36" r="5" fill="#22D3EE"/>` +
      `<circle class="${K.cls('ping')}" cx="36" cy="36" r="8" fill="none" stroke="#22D3EE" stroke-width="2" style="transform-box:view-box;transform-origin:36px 36px"/>` +
      T('NEW DROP', { x: 86, y: 41.5, size: 14.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 1.6 }) +
      `<circle cx="160" cy="36" r="13" fill="${K.url('gold')}"/>` +
      `<g class="${K.cls('arr')}"><path d="M154 36 h11 M161 32 l4 4 l-4 4" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const defsAll = defs + grad(K, 'gold', [[0, '#FDE047'], [1, '#F59E0B']], 'd');
    const css =
      anim(K, 'ping', '0%{transform:scale(.6);opacity:.9}100%{transform:scale(2);opacity:0}', { dur: 1.8, ease: 'ease-out' }) +
      anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.55}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'arr', '0%,100%{transform:translateX(0)}50%{transform:translateX(2.5px)}', { dur: 1.4, ease: 'ease-in-out' });
    add({ id, name: 'Sticker — New Drop', desc: 'Sleek dark capsule with a pinging cyan live dot, NEW DROP text and an arrow button that nudges.', tags: ['sticker', 'new-drop', 'release', 'dark', 'capsule', 'launch'], body, css, defs: defsAll, w: 200, h: 72 });
  }
  {
    const id = 'badge-sticker-eco', K = nsk(id), P = pal('forest');
    const defs = grad(K, 'leaf', [[0, '#4ADE80'], [1, '#16A34A']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 6, color: '#14532D', opacity: 0.22 });
    const body =
      `<rect x="10" y="20" width="170" height="46" rx="23" fill="#F0FDF4" stroke="#22C55E" stroke-width="2.5"/>` +
      `<g class="${K.cls('sway')}" style="transform-box:fill-box;transform-origin:50% 80%"><g filter="${K.url('sh')}"><circle cx="42" cy="43" r="16" fill="${K.url('leaf')}"/></g>` +
      `<path d="M35 47 C 36 36 44 32 51 33 C 51 42 45 48 35 47 Z" fill="#fff"/><path d="M37 46 L46 38" stroke="#16A34A" stroke-width="2" stroke-linecap="round"/></g>` +
      T('ECO FRIENDLY', { x: 68, y: 47.5, size: 13.5, weight: 800, fill: '#166534', spacing: 0.4 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(166, 30, 5, 1.5)}" fill="#F59E0B"/>`;
    const css = anim(K, 'sway', '0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}', { dur: 2.4, ease: 'ease-in-out' }) + twinkleCss(K, 2);
    add({ id, name: 'Sticker — Eco Friendly', desc: 'Soft green pill sticker with a swaying leaf medallion and ECO FRIENDLY label.', tags: ['sticker', 'eco', 'leaf', 'green', 'sustainable', 'pill'], body, css, defs, w: 190, h: 84 });
  }
  {
    const id = 'badge-sticker-support', K = nsk(id), P = pal('ocean');
    const defs = grad(K, 'c', [[0, '#38BDF8'], [1, '#4F46E5']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#1E3A8A', opacity: 0.3 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:95px 84px"><circle cx="95" cy="84" r="76" fill="none" stroke="${P.primary}" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:95px 84px"><g filter="${K.url('sh')}"><circle cx="95" cy="84" r="56" fill="${K.url('c')}"/></g>` +
      `<circle cx="95" cy="84" r="45" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>` +
      `<path d="M68 86 V78 a27 27 0 0 1 54 0 V86" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>` +
      `<rect x="61" y="82" width="13" height="23" rx="6" fill="#fff"/><rect x="116" y="82" width="13" height="23" rx="6" fill="#fff"/>` +
      `<path class="${K.cls('voice')}" d="M122 106 q-2 18 -25 20" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>` +
      `<circle class="${K.cls('voice')}" cx="92" cy="126" r="6" fill="#fff"/>` +
      `</g>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:95px 164px"><rect x="31" y="150" width="128" height="28" rx="14" fill="${P.ink}"/>` +
      T('24/7 SUPPORT', { x: 95, y: 168, size: 11.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 1.6 }) + `</g>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 20, ease: 'linear' }) +
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'voice', '0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.2, ease: 'ease-in-out' });
    add({ id, name: 'Sticker — 24/7 Support', desc: 'Round blue gradient badge with a white headset, rotating dashed orbit and a 24/7 SUPPORT label.', tags: ['sticker', 'support', 'headset', '24-7', 'service', 'blue'], body, css, defs, w: 190, h: 200 });
  }
  {
    const id = 'badge-sticker-discount', K = nsk(id), P = pal('rose');
    const defs = grad(K, 'burst', [[0, '#FB7185'], [1, '#E11D48']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#881337', opacity: 0.3 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:90px 90px"><g filter="${K.url('sh')}"><path d="${burstPoints(90, 90, 84, 70, 12)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<circle cx="90" cy="90" r="54" fill="#FFF1F2"/>` +
      `<circle class="${K.cls('pop')}" cx="90" cy="90" r="47" fill="none" stroke="#FB7185" stroke-width="2.4" stroke-dasharray="4 5" style="transform-origin:90px 90px"/>` +
      T('20%', { x: 90, y: 92, size: 30, weight: 900, fill: '#E11D48', anchor: 'middle' }) +
      T('OFF', { x: 90, y: 112, size: 14, weight: 800, fill: P.ink, anchor: 'middle', spacing: 2.5 }) +
      `<circle class="${K.cls('tw')}" cx="160" cy="42" r="4" fill="#FBBF24"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="26" cy="140" r="4" fill="#FBBF24"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 22, ease: 'linear' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Sticker — 20% Off', desc: 'Red-pink rotating starburst discount sticker with 20% OFF on a white disc.', tags: ['sticker', 'discount', '20-off', 'coupon', 'red', 'promo'], body, css, defs, w: 180, h: 180 });
  }
  {
    const id = 'badge-sticker-members', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'bg', [[0, '#1E1B4B'], [1, '#0F172A']], 'd') + grad(K, 'gold', [[0, '#FDE68A'], [0.5, '#FBBF24'], [1, '#D97706']], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#020617', opacity: 0.35 }) + `<clipPath id="${K.id('clip')}"><rect x="12" y="22" width="206" height="44" rx="22"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="22" width="206" height="44" rx="22" fill="${K.url('bg')}" stroke="${K.url('gold')}" stroke-width="2"/></g>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('shine')}" x="-20" y="16" width="22" height="60" fill="#fff" opacity=".28" transform="skewX(-22)"/></g>` +
      `<path d="M33 48 L30 36 L39 42 L44 31 L49 42 L58 36 L55 48 Z" fill="${K.url('gold')}"/><rect x="33" y="50" width="22" height="4" rx="2" fill="${K.url('gold')}"/>` +
      T('MEMBERS ONLY', { x: 134, y: 50.5, size: 13.5, weight: 800, fill: '#FDE68A', anchor: 'middle', spacing: 2 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(196, 26, 6, 1.8)}" fill="#FBBF24"/>`;
    const css =
      anim(K, 'shine', '0%{transform:translateX(0px) skewX(-22deg)}60%,100%{transform:translateX(300px) skewX(-22deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Sticker — Members Only', desc: 'Black and gold pill sticker with a gold crown icon, MEMBERS ONLY lettering and a shine sweep.', tags: ['sticker', 'members-only', 'vip', 'exclusive', 'gold', 'dark'], body, css, defs, w: 230, h: 86 });
  }
  {
    const id = 'badge-sticker-beta', K = nsk(id), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 4, blur: 6, color: '#312E81', opacity: 0.2 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="14" width="126" height="38" rx="19" fill="${P.surface}" stroke="${P.primary}" stroke-width="2.4"/></g>` +
      `<circle class="${K.cls('ping')}" cx="36" cy="33" r="8" fill="none" stroke="${P.primary}" stroke-width="2.2" style="transform-box:view-box;transform-origin:36px 33px"/>` +
      `<circle cx="36" cy="33" r="5" fill="${P.primary}"/>` +
      T('BETA', { x: 85, y: 39.5, size: 16.5, weight: 800, fill: P.deep, anchor: 'middle', spacing: 2.6 });
    const css = anim(K, 'ping', '0%{transform:scale(.6);opacity:.85}100%{transform:scale(2);opacity:0}', { dur: 1.8, ease: 'ease-out' });
    add({ id, name: 'Sticker — Beta', desc: 'Light indigo capsule with a pulsing signal dot and BETA lettering for pre-release features.', tags: ['sticker', 'beta', 'pill', 'pre-release', 'indigo', 'status'], body, css, defs, w: 150, h: 64 });
  }
  {
    const id = 'badge-sticker-live', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'bg', [[0, '#F43F5E'], [1, '#BE123C']], 'h') + softShadow(K, 'sh', { dy: 4, blur: 6, color: '#881337', opacity: 0.3 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="14" width="126" height="38" rx="19" fill="${K.url('bg')}"/></g>` +
      `<rect x="17" y="17" width="116" height="11" rx="5.5" fill="#fff" opacity=".18"/>` +
      `<circle class="${K.cls('ping')}" cx="36" cy="33" r="7" fill="none" stroke="#fff" stroke-width="2.2" style="transform-box:view-box;transform-origin:36px 33px"/>` +
      `<circle class="${K.cls('dot')}" cx="36" cy="33" r="4.5" fill="#fff"/>` +
      T('LIVE', { x: 85, y: 39.5, size: 16.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 3 });
    const css =
      anim(K, 'ping', '0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.1);opacity:0}', { dur: 1.6, ease: 'ease-out' }) +
      anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.55}', { dur: 1.6, ease: 'ease-in-out' });
    add({ id, name: 'Sticker — Live', desc: 'Rose-red LIVE pill with a broadcasting dot and expanding ping ring.', tags: ['sticker', 'live', 'broadcast', 'stream', 'red', 'status'], body, css, defs, w: 150, h: 64 });
  }

  return out;
}
