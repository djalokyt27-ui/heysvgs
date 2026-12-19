// Buttons & CTAs: 75+ animated, token-customisable button SVGs.
import { makeSvg, pal, nsk, usedTokens, esc, FONT, MONO, shadowFilter } from '../lib/core.mjs';
import { star5, sparkle, heart } from '../lib/shapes.mjs';

const PAL = (o) => ({
  primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#FBBF24',
  surface: '#EEF2FF', ink: '#1E1B4B', blush: '#F9A8D4', white: '#FFFFFF', ...o,
});

const W = 280, H = 88, X = 20, Y = 16, PW = 240, PH = 56, RX = 28, CX = 140, CY = 44;

const T = (text, { x = 140, y = 50, size = 17, weight = 700, fill = '#fff', family = FONT, spacing = 0, anchor = 'middle', extra = '' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}"${spacing ? ` letter-spacing="${spacing}"` : ''}${extra ? ' ' + extra : ''}>${esc(text)}</text>`;

const grad = (K, key, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) =>
  `<linearGradient id="${K.id(key)}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op !== undefined ? ` stop-opacity="${op}"` : ''}/>`).join('') +
  `</linearGradient>`;

const anim = (K, cls, frames, { dur = 3, ease = 'ease-in-out', delay = 0, iter = 'infinite', dir = '', origin = null, fill = '' } = {}) => {
  const o = origin ? (origin === 'self' ? 'transform-box:fill-box;transform-origin:center;' : `transform-box:view-box;transform-origin:${origin};`) : '';
  const d = delay ? `animation-delay:calc(${delay}s * var(--svg-speed, 1));` : '';
  return (
    `.${K.cls(cls)}{${o}animation:${K.kf(cls)} calc(${dur}s * var(--svg-speed, 1)) ${ease} ${iter} ${dir};${fill ? `animation-fill-mode:${fill};` : ''}${d}}` +
    `@keyframes ${K.kf(cls)}{${frames}}`
  );
};

export function buildButtons() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w = W, h = H, family = 'button' }) => {
    const title = name;
    const d = desc || `${name} — animated ${family} component.`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id, category: 'buttons', w, h, title, desc: d, body, css, defs, tokens });
    out.push({ id, category: 'buttons', file: `buttons/${id}.svg`, name, title, desc: d, tags: [...tags, 'button', 'cta', 'animated'], tokens, animated: true, w, h, svg });
  };

  /* ============================ 1. GRADIENT ============================ */
  const gradients = [
    { slug: 'violet', label: 'Get Started', pal: PAL({ primary: '#6366F1', deep: '#4338CA', accent: '#A855F7', secondary: '#C4B5FD', surface: '#F5F3FF' }) },
    { slug: 'sunset', label: 'Buy Now', pal: PAL({ primary: '#F43F5E', deep: '#BE123C', accent: '#FB923C', secondary: '#FDA4AF', surface: '#FFF1F2', ink: '#4C0519' }) },
    { slug: 'ocean', label: 'Try It Free', pal: PAL({ primary: '#2563EB', deep: '#1D4ED8', accent: '#06B6D4', secondary: '#7DD3FC', surface: '#EFF6FF', ink: '#172554' }) },
    { slug: 'emerald', label: 'Download', pal: PAL({ primary: '#16A34A', deep: '#15803D', accent: '#84CC16', secondary: '#86EFAC', surface: '#F0FDF4', ink: '#052E16' }) },
    { slug: 'candy', label: 'Join the Beta', pal: PAL({ primary: '#DB2777', deep: '#9D174D', accent: '#8B5CF6', secondary: '#F9A8D4', surface: '#FDF2F8', ink: '#500724' }) },
    { slug: 'amber', label: 'Explore Now', pal: PAL({ primary: '#EA580C', deep: '#9A3412', accent: '#F59E0B', secondary: '#FDBA74', surface: '#FFF7ED', ink: '#431407' }) },
  ];
  for (const g of gradients) {
    const id = `btn-gradient-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const defs =
      grad(K, 'fill', [[0, P.primary], [1, P.accent]]) +
      grad(K, 'gloss', [[0, '#fff', 0.38], [1, '#fff', 0]]) +
      `<clipPath id="${K.id('clip')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}"/></clipPath>` +
      shadowFilter(K, 'sh', { dy: 5, blur: 4, color: P.deep, opacity: 0.45 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${K.url('fill')}"/></g>` +
      `<rect x="${X + 1.5}" y="${Y + 1.5}" width="${PW - 3}" height="${PH - 3}" rx="${RX - 1.5}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>` +
      `<rect x="${X + 10}" y="${Y + 4}" width="${PW - 20}" height="${PH / 2 - 2}" rx="${PH / 4 - 2}" fill="${K.url('gloss')}"/>` +
      `<g clip-path="${K.url('clip')}"><g class="${K.cls('sheen')}"><rect x="-34" y="${Y - 6}" width="42" height="${PH + 12}" fill="url(#${K.id('gloss')})" transform="skewX(-22)"/></g></g>` +
      T(g.label, { y: CY + 6, size: 17.5, weight: 700, extra: 'style="letter-spacing:.2px"' });
    const css = anim(K, 'sheen', '0%{transform:translateX(0)}55%,100%{transform:translateX(352px)}', { dur: 3.4, ease: 'cubic-bezier(.4,0,.2,1)' });
    add({ id, name: `Gradient Button — ${g.label}`, desc: `Glossy gradient pill button labelled "${g.label}" with a looping light sheen.`, tags: ['gradient', 'pill', 'primary', 'sheen', g.slug], body, css, defs, family: 'gradient button' });
  }

  /* ============================ 2. GLOSSY ============================ */
  const glossies = [
    { slug: 'indigo', label: 'Sign Up Free', pal: 'indigo' },
    { slug: 'coral', label: 'Start Free Trial', pal: 'coral' },
    { slug: 'sun', label: 'Upgrade to Pro', pal: 'sun' },
    { slug: 'sky', label: 'Launch App', pal: 'sky' },
  ];
  for (const g of glossies) {
    const id = `btn-glossy-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const light = P.raw.primary;
    const defs =
      grad(K, 'fill', [[0, '#fff', 0.38], [0.45, '#fff', 0.06], [1, '#000', 0.14]], 0, 0, 0, 1) +
      `<clipPath id="${K.id('clip')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}"/></clipPath>` +
      shadowFilter(K, 'sh', { dy: 6, blur: 5, color: P.deep, opacity: 0.4 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.primary}"/></g>` +
      `<g clip-path="${K.url('clip')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="${K.url('fill')}"/>` +
      `<ellipse cx="86" cy="${Y - 10}" rx="86" ry="26" fill="#fff" opacity=".34"/></g>` +
      `<rect x="${X + 1.5}" y="${Y + 1.5}" width="${PW - 3}" height="${PH - 3}" rx="${RX - 1.5}" fill="none" stroke="${P.deep}" stroke-opacity=".55" stroke-width="1.5"/>` +
      `<path d="M${X + 16} ${Y + 6} H${X + PW - 16}" stroke="#fff" stroke-opacity=".65" stroke-width="2.4" stroke-linecap="round"/>` +
      T(g.label, { y: CY + 6, size: 17.5 }) +
      `<path d="${star5(X + PW - 34, CY - 12, 6, 2.6)}" fill="#fff" opacity=".85" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/>`;
    const css = anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.1) rotate(45deg);opacity:1}', { dur: 2.2, ease: 'ease-in-out' });
    add({ id, name: `Glossy Button — ${g.label}`, desc: `Shiny capsule button labelled "${g.label}" with a glassy highlight.`, tags: ['glossy', 'shine', 'capsule', 'primary', g.pal], body, css, defs, family: 'glossy button' });
  }

  /* ============================ 3. 3D PUSH ============================ */
  const pushBtns = [
    { slug: 'indigo', label: 'Press Me', colors: { primary: '#6366F1', deep: '#3730A3', light: '#A5B4FC', surface: '#EEF2FF' } },
    { slug: 'coral', label: 'Play Now', colors: { primary: '#FB7185', deep: '#BE123C', light: '#FECDD3', surface: '#FFF1F2' } },
    { slug: 'emerald', label: 'Shop Deals', colors: { primary: '#10B981', deep: '#047857', light: '#A7F3D0', surface: '#ECFDF5' } },
    { slug: 'amber', label: 'Get Yours', colors: { primary: '#F59E0B', deep: '#B45309', light: '#FDE68A', surface: '#FFFBEB' } },
  ];
  for (const g of pushBtns) {
    const id = `btn-3d-${g.slug}`;
    const P = pal(PAL({ ...g.colors, accent: g.colors.light, secondary: g.colors.light, ink: '#0F172A' })), K = nsk(id);
    const defs =
      grad(K, 'face', [[0, P.secondary], [0.35, P.primary], [1, P.raw.primary]], 0, 0, 0, 1) +
      `<clipPath id="${K.id('clip')}"><rect x="${X}" y="12" width="${PW}" height="${PH}" rx="${RX}"/></clipPath>`;
    // base is primary deep; face sits 4px above base
    const body =
      `<rect x="${X}" y="21" width="${PW}" height="${PH}" rx="${RX}" fill="${P.deep}"/>` +
      `<g class="${K.cls('face')}">` +
      `<rect x="${X}" y="14" width="${PW}" height="${PH}" rx="${RX}" fill="${P.primary}"/>` +
      `<g clip-path="${K.url('clip')}" transform="translate(0,2)"><rect x="${X}" y="14" width="${PW}" height="${PH}" fill="${K.url('face')}"/>` +
      `<ellipse cx="94" cy="6" rx="94" ry="24" fill="#fff" opacity=".28"/></g>` +
      `<rect x="${X + 1.5}" y="15.5" width="${PW - 3}" height="${PH - 3}" rx="${RX - 1.5}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>` +
      T(g.label, { y: 48, size: 18 }) +
      `</g>` +
      `<rect x="${X + 26}" y="21" width="${PW - 52}" height="4" rx="2" fill="${P.ink}" opacity=".12"/>`;
    const css = anim(K, 'face', '0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: `3D Push Button — ${g.label}`, desc: `Chunky tactile 3D button labelled "${g.label}" that gently presses itself.`, tags: ['3d', 'push', 'tactile', 'primary', g.slug], body, css, defs, family: '3D button' });
  }

  /* ============================ 4. NEON ============================ */
  const neons = [
    { slug: 'cyan', label: 'Play Game', colors: { primary: '#22D3EE', secondary: '#CFFAFE', accent: '#0EA5E9', ink: '#081226', deep: '#164E63', surface: '#ECFEFF' } },
    { slug: 'pink', label: 'Neon Dreams', colors: { primary: '#F472B6', secondary: '#FCE7F3', accent: '#C084FC', ink: '#160B1F', deep: '#831843', surface: '#FDF2F8' } },
    { slug: 'lime', label: 'Insert Coin', colors: { primary: '#A3E635', secondary: '#ECFCCB', accent: '#34D399', ink: '#0B1405', deep: '#3F6212', surface: '#F7FEE7' } },
    { slug: 'violet', label: 'Go Live', colors: { primary: '#A78BFA', secondary: '#EDE9FE', accent: '#22D3EE', ink: '#100A24', deep: '#4C1D95', surface: '#F5F3FF' } },
  ];
  for (const g of neons) {
    const id = `btn-neon-${g.slug}`;
    const P = pal(PAL(g.colors)), K = nsk(id);
    const defs =
      `<filter id="${K.id('glow')}" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
      grad(K, 'line', [[0, P.primary], [0.5, P.secondary], [1, P.accent]], 0, 0, 1, 0);
    const body =
      `<g filter="${K.url('glow')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.ink}"/></g>` +
      `<rect class="${K.cls('halo')}" x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${P.primary}" stroke-width="5" filter="${K.url('glow')}"/>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${K.url('line')}" stroke-width="2.5"/>` +
      `<rect x="${X + 22}" y="${Y + 5}" width="${PW - 44}" height="14" rx="7" fill="${P.primary}" opacity=".12"/>` +
      T(g.label, { y: CY + 6, size: 17, fill: P.secondary, spacing: 1.2, extra: `style="text-shadow:0 0 10px ${P.raw.primary}"` }) +
      `<path d="${sparkle(X + 36, Y + 14, 4)}" fill="${P.secondary}"/>`;
    const css = anim(K, 'halo', '0%,100%{opacity:.15}50%{opacity:.55}', { dur: 1.8 });
    add({ id, name: `Neon Button — ${g.label}`, desc: `Glowing neon sign button labelled "${g.label}" with a breathing halo.`, tags: ['neon', 'glow', 'dark', 'gaming', 'night', g.slug], body, css, defs, family: 'neon button' });
  }

  /* ============================ 5. OUTLINE ============================ */
  const outlines = [
    { slug: 'indigo', label: 'Learn More', pal: 'indigo' },
    { slug: 'coral', label: 'View Docs', pal: 'coral' },
    { slug: 'forest', label: 'See Pricing', pal: 'forest' },
    { slug: 'ink', label: 'Read Story', pal: PAL({ primary: '#0F172A', deep: '#020617', secondary: '#CBD5E1', accent: '#38BDF8', surface: '#F8FAFC', ink: '#0F172A' }) },
  ];
  for (const g of outlines) {
    const id = `btn-outline-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const body =
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="#fff" fill-opacity=".92"/>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${P.primary}" stroke-width="2.5"/>` +
      `<rect x="${X + 22}" y="${Y + 5}" width="${PW - 44}" height="12" rx="6" fill="${P.primary}" opacity=".08"/>` +
      T(g.label, { x: 124, y: CY + 6, size: 17, fill: P.primary }) +
      `<g class="${K.cls('arrow')}"><path d="M194 ${CY} H210 M203 ${CY - 6} L209 ${CY} L203 ${CY + 6}" stroke="${P.primary}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>` +
      `<circle cx="${X + 22}" cy="${CY}" r="3.5" fill="${P.accent}"/>`;
    const css = anim(K, 'arrow', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 1.6, ease: 'ease-in-out' });
    add({ id, name: `Outline Button — ${g.label}`, desc: `Clean outlined button labelled "${g.label}" with a nudging arrow.`, tags: ['outline', 'ghost', 'secondary', 'arrow', g.slug], body, css, defs: '', family: 'outline button' });
  }

  /* ============================ 6. GLASS ============================ */
  const glasses = [
    { slug: 'indigo', label: 'Discover', pal: 'indigo' },
    { slug: 'sky', label: 'Continue', pal: 'sky' },
    { slug: 'grape', label: 'Open Dashboard', pal: 'grape' },
  ];
  for (const g of glasses) {
    const id = `btn-glass-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const defs =
      grad(K, 'glass', [[0, '#ffffff', 0.9], [0.55, P.surface, 0.78], [1, P.secondary, 0.62]]) +
      shadowFilter(K, 'sh', { dy: 7, blur: 6, color: P.raw.primary, opacity: 0.4 }) +
      `<clipPath id="${K.id('clip')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${K.url('glass')}"/></g>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${P.primary}" stroke-opacity=".45" stroke-width="1.6"/>` +
      `<g clip-path="${K.url('clip')}"><rect x="${X + 16}" y="${Y + 4}" width="${PW - 32}" height="20" rx="10" fill="#fff" opacity=".55"/>` +
      `<circle cx="${X + PW - 46}" cy="${Y + 8}" r="22" fill="${P.accent}" opacity=".28"/></g>` +
      `<path d="${sparkle(X + 42, CY, 8)}" fill="${P.primary}"/>` +
      T(g.label, { x: 152, y: CY + 6, size: 17, fill: P.ink });
    add({ id, name: `Glass Button — ${g.label}`, desc: `Frosted glassmorphism pill labelled "${g.label}" with a soft coloured shadow.`, tags: ['glass', 'glassmorphism', 'frosted', 'modern', g.slug], body, defs, family: 'glass button' });
  }

  /* ============================ 7. CLAY ============================ */
  const clays = [
    { slug: 'indigo', label: 'Say Hello', colors: { secondary: '#B4C0FF', deep: '#4338CA', primary: '#6366F1', surface: '#EEF2FF', ink: '#1E1B4B' } },
    { slug: 'coral', label: 'Add to Cart', colors: { secondary: '#FFB3BF', deep: '#BE123C', primary: '#FB7185', surface: '#FFF1F2', ink: '#4C0519' } },
    { slug: 'mint', label: 'Subscribe', colors: { secondary: '#8FF0E2', deep: '#0F766E', primary: '#2DD4BF', surface: '#F0FDFA', ink: '#134E4A' } },
    { slug: 'sun', label: 'Book a Table', colors: { secondary: '#FDE08A', deep: '#B45309', primary: '#F59E0B', surface: '#FFFBEB', ink: '#451A03' } },
  ];
  for (const g of clays) {
    const id = `btn-clay-${g.slug}`;
    const P = pal(PAL({ ...g.colors, accent: '#fff' })), K = nsk(id);
    const defs =
      shadowFilter(K, 'sh', { dy: 7, blur: 6, color: P.raw.deep, opacity: 0.35 }) +
      `<clipPath id="${K.id('clip')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.secondary}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<ellipse cx="140" cy="${Y + PH + 10}" rx="130" ry="26" fill="${P.primary}" opacity=".38"/>` +
      `<ellipse cx="98" cy="${Y - 2}" rx="92" ry="16" fill="#fff" opacity=".55"/>` +
      `</g>` +
      `<path d="M${X + 22} ${Y + 9} Q${CX} ${Y + 2} ${X + PW - 22} ${Y + 9}" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/>` +
      T(g.label, { y: CY + 6, size: 17.5, fill: P.ink });
    add({ id, name: `Clay Button — ${g.label}`, desc: `Soft pastel claymorphism button labelled "${g.label}" with pillowy highlights.`, tags: ['clay', 'claymorphism', 'soft', 'pastel', 'rounded', g.slug], body, defs, family: 'clay button' });
  }

  /* ============================ 8. PIXEL ============================ */
  const pixelPath = 'M36 18 H244 V26 H252 V34 H260 V54 H252 V62 H244 V70 H36 V62 H28 V54 H20 V34 H28 V26 H36 Z';
  const pixels = [
    { slug: 'gold', label: 'START', colors: { primary: '#F59E0B', deep: '#B45309', accent: '#FCD34D', surface: '#FFFBEB', ink: '#1E1B4B' } },
    { slug: 'cyan', label: 'PRESS START', colors: { primary: '#06B6D4', deep: '#0E7490', accent: '#67E8F9', surface: '#ECFEFF', ink: '#164E63' } },
    { slug: 'pink', label: 'LEVEL UP', colors: { primary: '#EC4899', deep: '#BE185D', accent: '#F9A8D4', surface: '#FDF2F8', ink: '#500724' } },
    { slug: 'lime', label: 'CONTINUE?', colors: { primary: '#65A30D', deep: '#3F6212', accent: '#BEF264', surface: '#F7FEE7', ink: '#1A2E05' } },
  ];
  for (const g of pixels) {
    const id = `btn-pixel-${g.slug}`;
    const P = pal(PAL({ ...g.colors, secondary: g.colors.accent })), K = nsk(id);
    const body =
      `<path d="${pixelPath}" transform="translate(5,5)" fill="${P.ink}"/>` +
      `<path d="${pixelPath}" fill="${P.accent}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="miter"/>` +
      `<path d="M38 24 H242 M38 24 V30 M242 24 V30" stroke="#fff" stroke-width="3" opacity=".65"/>` +
      `<rect x="34" y="60" width="212" height="4" fill="${P.raw.deep}" opacity=".5"/>` +
      T(g.label, { y: 50, size: g.label.length > 9 ? 18 : 21, weight: 800, fill: P.ink, family: MONO, spacing: 1.5 }) +
      `<rect class="${K.cls('blink')}" x="40" y="30" width="6" height="6" fill="${P.primary}"/>` +
      `<rect class="${K.cls('blink')}" x="234" y="52" width="6" height="6" fill="${P.primary}" style="animation-delay:-.6s"/>` +
      `<rect class="${K.cls('blink')}" x="232" y="28" width="4" height="4" fill="#fff" style="animation-delay:-1.1s"/>`;
    const css = anim(K, 'blink', '0%,100%{opacity:1}50%{opacity:.2}', { dur: 1.2, ease: 'steps(2,end)' });
    add({ id, name: `Pixel Button — ${g.label}`, desc: `Retro 8-bit style button labelled "${g.label}" with blinking pixel accents.`, tags: ['pixel', 'retro', '8bit', 'gaming', 'arcade', g.slug], body, css, defs: '', family: 'pixel button' });
  }

  /* ============================ 9. BRUTALIST ============================ */
  const bruts = [
    { slug: 'yellow', label: 'BUY NOW!', fill: '#FDE047', surface: '#FEFCE8' },
    { slug: 'pink', label: 'CLICK ME', fill: '#F9A8D4', surface: '#FDF2F8' },
    { slug: 'cyan', label: "LET'S GO", fill: '#67E8F9', surface: '#ECFEFF' },
    { slug: 'lime', label: 'READ MORE', fill: '#BEF264', surface: '#F7FEE7' },
  ];
  for (const g of bruts) {
    const id = `btn-brutal-${g.slug}`;
    const P = pal(PAL({ primary: g.fill, accent: g.fill, secondary: g.surface, surface: g.surface, ink: '#0F172A', deep: '#0F172A' })), K = nsk(id);
    const body =
      `<rect x="26" y="22" width="232" height="52" fill="${P.ink}"/>` +
      `<rect x="20" y="16" width="232" height="52" fill="${P.accent}" stroke="${P.ink}" stroke-width="3"/>` +
      `<path d="M26 22 H246" stroke="#fff" stroke-width="3" opacity=".55"/>` +
      `<path d="M206 16 L214 24 M222 16 L230 24 M238 16 L246 24 M206 60 L214 68 M222 60 L230 68 M238 60 L246 68" stroke="${P.ink}" stroke-width="2" opacity=".25"/>` +
      T(g.label, { x: 136, y: 49, size: 18, weight: 800, fill: P.ink, spacing: 0.6 }) +
      `<circle cx="236" cy="24" r="4" fill="${P.ink}"/>`;
    add({ id, name: `Brutalist Button — ${g.label}`, desc: `Bold neo-brutalist button labelled "${g.label}" with a hard offset shadow.`, tags: ['brutalist', 'neo-brutalism', 'bold', 'hard-shadow', g.slug], body, defs: '', family: 'brutalist button' });
  }

  /* ============================ 10. ARROW ============================ */
  const arrows = [
    { slug: 'violet', label: 'Get Started', pal: PAL({ primary: '#6366F1', deep: '#4338CA', accent: '#A855F7', secondary: '#C4B5FD', surface: '#F5F3FF' }) },
    { slug: 'sunset', label: 'See How It Works', pal: PAL({ primary: '#F43F5E', deep: '#BE123C', accent: '#FB923C', secondary: '#FDA4AF', surface: '#FFF1F2', ink: '#4C0519' }) },
    { slug: 'ocean', label: 'Next Step', pal: PAL({ primary: '#2563EB', deep: '#1D4ED8', accent: '#06B6D4', secondary: '#7DD3FC', surface: '#EFF6FF', ink: '#172554' }) },
    { slug: 'emerald', label: 'Explore Features', pal: PAL({ primary: '#16A34A', deep: '#15803D', accent: '#84CC16', secondary: '#86EFAC', surface: '#F0FDF4', ink: '#052E16' }) },
  ];
  for (const g of arrows) {
    const id = `btn-arrow-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const defs =
      grad(K, 'fill', [[0, P.primary], [1, P.accent]]) +
      grad(K, 'gloss', [[0, '#fff', 0.35], [1, '#fff', 0]], 0, 0, 0, 1) +
      shadowFilter(K, 'sh', { dy: 5, blur: 4, color: P.deep, opacity: 0.45 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${K.url('fill')}"/></g>` +
      `<rect x="${X + 1.5}" y="${Y + 1.5}" width="${PW - 3}" height="${PH - 3}" rx="${RX - 1.5}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>` +
      `<path d="M${X + 26} ${Y + 8} Q${CX} ${Y + 2} ${X + PW - 26} ${Y + 8}" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round" fill="none"/>` +
      T(g.label, { x: 114, y: CY + 6, size: 16, weight: 700 }) +
      `<g class="${K.cls('arrow')}"><circle cx="208" cy="${CY}" r="17" fill="#fff" opacity=".24"/>` +
      `<path d="M200 ${CY} H216 M209 ${CY - 7} L216 ${CY} L209 ${CY + 7}" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
    const css = anim(K, 'arrow', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 1.5, ease: 'ease-in-out' });
    add({ id, name: `Arrow Button — ${g.label}`, desc: `Gradient call-to-action button labelled "${g.label}" with a gliding arrow.`, tags: ['gradient', 'arrow', 'next', 'cta', 'primary', g.slug], body, css, defs, family: 'arrow button' });
  }

  /* ============================ 11. GLOW RING ============================ */
  const glows = [
    { slug: 'indigo', label: 'Join Now', pal: 'indigo' },
    { slug: 'rose', label: 'Watch Live', pal: 'rose' },
    { slug: 'emerald', label: 'Notify Me', pal: PAL({ primary: '#10B981', deep: '#047857', secondary: '#A7F3D0', accent: '#34D399', surface: '#ECFDF5', ink: '#022C22' }) },
  ];
  for (const g of glows) {
    const id = `btn-glow-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const defs =
      grad(K, 'fill', [[0, P.primary], [1, P.deep]]) +
      shadowFilter(K, 'sh', { dy: 5, blur: 4, color: P.deep, opacity: 0.5 });
    const body =
      `<rect class="${K.cls('ring')}" x="32" y="19" width="216" height="50" rx="25" fill="none" stroke="${P.accent}" stroke-width="3"/>` +
      `<rect class="${K.cls('ring2')}" x="32" y="19" width="216" height="50" rx="25" fill="none" stroke="${P.primary}" stroke-width="3"/>` +
      `<g filter="${K.url('sh')}"><rect x="32" y="19" width="216" height="50" rx="25" fill="${K.url('fill')}"/></g>` +
      `<path d="M54 29 Q140 21 226 29" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round" fill="none"/>` +
      `<path d="${sparkle(64, 44, 7)}" fill="${P.accent}"/>` +
      T(g.label, { x: 148, y: 49, size: 17.5, weight: 700 });
    const css =
      anim(K, 'ring', '0%{transform:scale(1);opacity:.8}100%{transform:scale(1.14,.95);opacity:0}', { dur: 2.2, origin: '140px 44px' }) +
      anim(K, 'ring2', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.14,.95);opacity:0}', { dur: 2.2, origin: '140px 44px', delay: 1.1 });
    add({ id, name: `Glow Ring Button — ${g.label}`, desc: `Pill button labelled "${g.label}" with expanding pulse rings.`, tags: ['pulse', 'ring', 'glow', 'notification', 'primary', g.slug], body, css, defs, family: 'pulse button' });
  }

  /* ============================ 12. GRADIENT BORDER ============================ */
  const gborders = [
    { slug: 'violet', label: 'Try for Free', colors: { primary: '#A855F7', accent: '#22D3EE', ink: '#0F0A24', secondary: '#E9D5FF', surface: '#F5F3FF', deep: '#4C1D95' } },
    { slug: 'sunset', label: 'Get Access', colors: { primary: '#FB7185', accent: '#FBBF24', ink: '#1F0A0A', secondary: '#FDE68A', surface: '#FFF1F2', deep: '#9F1239' } },
    { slug: 'aurora', label: 'Book a Demo', colors: { primary: '#34D399', accent: '#60A5FA', ink: '#071A16', secondary: '#A7F3D0', surface: '#ECFDF5', deep: '#065F46' } },
  ];
  for (const g of gborders) {
    const id = `btn-border-${g.slug}`;
    const P = pal(PAL(g.colors)), K = nsk(id);
    const defs =
      grad(K, 'line', [[0, P.primary], [0.5, P.accent], [1, P.primary]], 0, 0, 1, 0) +
      grad(K, 'inner', [[0, P.primary, 0.22], [1, P.accent, 0.06]]) +
      shadowFilter(K, 'sh', { dy: 5, blur: 5, color: P.primary, opacity: 0.35 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.ink}"/></g>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${K.url('inner')}"/>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${K.url('line')}" stroke-width="2.6"/>` +
      `<rect x="${X + 20}" y="${Y + 5}" width="${PW - 40}" height="13" rx="6.5" fill="#fff" opacity=".08"/>` +
      `<path d="M${X + 40} ${CY} l4 4 l7 -8" stroke="${P.primary}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
      T(g.label, { x: 148, y: CY + 6, size: 17, fill: '#fff' });
    add({ id, name: `Gradient Border Button — ${g.label}`, desc: `Dark glass button labelled "${g.label}" with an animated gradient border.`, tags: ['gradient-border', 'dark', 'glass', 'sleek', 'primary', g.slug], body, defs, family: 'gradient border button' });
  }

  /* ============================ 13. DASHED ADD ============================ */
  const dashed = [
    { slug: 'indigo', label: 'Add New', pal: 'indigo' },
    { slug: 'mint', label: 'Upload File', pal: 'mint' },
  ];
  for (const g of dashed) {
    const id = `btn-dashed-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const body =
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.surface}"/>` +
      `<rect class="${K.cls('dash')}" x="${X + 1.5}" y="${Y + 1.5}" width="${PW - 3}" height="${PH - 3}" rx="${RX - 1.5}" fill="none" stroke="${P.primary}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="9 9"/>` +
      `<g class="${K.cls('plus')}"><circle cx="${X + 46}" cy="${CY}" r="13" fill="${P.primary}"/><path d="M${X + 40} ${CY} H${X + 52} M${X + 46} ${CY - 6} V${CY + 6}" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></g>` +
      T(g.label, { x: 158, y: CY + 6, size: 17, fill: P.ink });
    const css =
      anim(K, 'dash', 'to{stroke-dashoffset:-36}', { dur: 1.6, ease: 'linear' }) +
      anim(K, 'plus', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(90deg)}', { dur: 2.6, origin: `${X + 46}px ${CY}px` });
    add({ id, name: `Dashed Button — ${g.label}`, desc: `Dashed-outline add button labelled "${g.label}" with marching dashes and a rotating plus.`, tags: ['dashed', 'add', 'upload', 'ghost', 'outline', g.slug], body, css, defs: '', family: 'dashed button' });
  }

  /* ============================ 14. STATUS PILLS ============================ */
  const statuses = [
    { slug: 'available', label: 'Available for work', dot: '#22C55E', halo: '#86EFAC', surface: '#F0FDF4', ink: '#052E16', border: '#BBF7D0' },
    { slug: 'live', label: 'Live now', dot: '#F43F5E', halo: '#FDA4AF', surface: '#FFF1F2', ink: '#4C0519', border: '#FECDD3' },
    { slug: 'online', label: '2,480 online', dot: '#3B82F6', halo: '#93C5FD', surface: '#EFF6FF', ink: '#172554', border: '#BFDBFE' },
    { slug: 'shipping', label: 'Free shipping', dot: '#F59E0B', halo: '#FCD34D', surface: '#FFFBEB', ink: '#451A03', border: '#FDE68A' },
  ];
  for (const g of statuses) {
    const id = `btn-status-${g.slug}`;
    const K = nsk(id);
    const size = 15.5;
    const tw = g.label.length * size * 0.54;
    const pillW = Math.min(236, 58 + tw);
    const px = Math.round((W - pillW) / 2);
    const P = pal(PAL({ primary: g.dot, accent: g.halo, secondary: g.border, surface: g.surface, ink: g.ink, deep: g.ink }));
    const body =
      `<rect x="${px}" y="20" width="${pillW}" height="48" rx="24" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.8"/>` +
      `<circle class="${K.cls('ping')}" cx="${px + 28}" cy="44" r="11" fill="${P.accent}"/>` +
      `<circle cx="${px + 28}" cy="44" r="7" fill="${P.primary}"/>` +
      T(g.label, { x: px + 44, y: 49.5, size, weight: 600, fill: P.ink, anchor: 'start' });
    const css = anim(K, 'ping', '0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.9);opacity:0}', { dur: 1.8, origin: `${px + 28}px 44px` });
    add({ id, name: `Status Pill — ${g.label}`, desc: `Live status badge labelled "${g.label}" with a pulsing indicator dot.`, tags: ['status', 'badge', 'pill', 'online', 'availability', g.slug], body, css, defs: '', family: 'status pill' });
  }

  /* ============================ 15. ICON + TEXT ============================ */
  const icons = {
    play: '<path d="M-5 -7 L7 0 L-5 7 Z" fill="#fff"/>',
    download: '<path d="M0 -8 V5 M-6 -1 L0 5 L6 -1 M-8 8 H8" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    cart: '<path d="M-8 -7 H-5 L-3 4 H6 L8 -3 H-4 M-2 8 a1.5 1.5 0 1 0 .1 0 M5 8 a1.5 1.5 0 1 0 .1 0" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    video: '<rect x="-8" y="-6" width="11" height="12" rx="2.5" stroke="#fff" stroke-width="2.3" fill="none"/><path d="M3 -2 L8 -5 V5 L3 2 Z" fill="#fff"/>',
    gift: '<path d="M-8 -1 H8 V7 H-8 Z M-9 -5 H9 V-1 H-9 Z M0 -5 V7 M0 -5 Q-7 -5 -6 -9 Q0 -9 0 -5 Q6 -9 7 -5 Q7 -1 0 -5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    check: '<path d="M-7 0 L-2 5 L7 -5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    share: '<circle cx="-6" cy="0" r="2.8" fill="#fff"/><circle cx="6" cy="-6" r="2.8" fill="#fff"/><circle cx="6" cy="6" r="2.8" fill="#fff"/><path d="M-3.5 -1.4 L3.6 -4.8 M-3.5 1.4 L3.6 4.8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
    bell: '<path d="M0 -8 Q6 -8 6 -1 V3 L8 5 H-8 L-6 3 V-1 Q-6 -8 0 -8 Z M-2 7 Q0 9 2 7" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    star: '<path d="M0 -8 L2.4 -2.6 L8 -2 L3.8 1.8 L5 7.4 L0 4.4 L-5 7.4 L-3.8 1.8 L-8 -2 L-2.4 -2.6 Z" fill="#fff"/>',
    bolt: '<path d="M1 -9 L-6 1 H-1 L-2 9 L6 -2 H1 Z" fill="#fff"/>',
    heart: '<path d="M0 7 C-9 1 -9 -6 -4 -7 C-1.5 -7.6 0 -5.5 0 -4.5 C0 -5.5 1.5 -7.6 4 -7 C9 -6 9 1 0 7 Z" fill="#fff"/>',
    user: '<circle cx="0" cy="-4" r="4" stroke="#fff" stroke-width="2.3" fill="none"/><path d="M-8 8 Q-8 1 0 1 Q8 1 8 8" stroke="#fff" stroke-width="2.3" stroke-linecap="round" fill="none"/>',
  };
  const iconBtns = [
    { slug: 'play-demo', label: 'Play demo', icon: 'play', pal: 'indigo' },
    { slug: 'download', label: 'Download', icon: 'download', pal: PAL({ primary: '#0EA5E9', deep: '#0369A1', secondary: '#7DD3FC', accent: '#22D3EE', surface: '#F0F9FF', ink: '#0C4A6E' }) },
    { slug: 'add-to-cart', label: 'Add to cart', icon: 'cart', pal: 'coral' },
    { slug: 'watch-video', label: 'Watch video', icon: 'video', pal: 'rose' },
    { slug: 'get-reward', label: 'Get reward', icon: 'gift', pal: 'sun' },
    { slug: 'save-changes', label: 'Save changes', icon: 'check', pal: PAL({ primary: '#10B981', deep: '#047857', secondary: '#A7F3D0', accent: '#34D399', surface: '#ECFDF5', ink: '#022C22' }) },
    { slug: 'share', label: 'Share', icon: 'share', pal: 'sky' },
    { slug: 'subscribe', label: 'Subscribe', icon: 'bell', pal: 'grape' },
  ];
  for (const g of iconBtns) {
    const id = `btn-icon-text-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const body =
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${P.surface}"/>` +
      `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="none" stroke="${P.primary}" stroke-opacity=".35" stroke-width="1.8"/>` +
      `<g class="${K.cls('ic')}"><circle cx="${X + 34}" cy="${CY}" r="19" fill="${P.primary}"/><g transform="translate(${X + 34},${CY})">${icons[g.icon]}</g></g>` +
      T(g.label, { x: X + 64, y: CY + 6, size: 16.5, weight: 700, fill: P.ink, anchor: 'start' }) +
      `<path d="M${X + PW - 34} ${CY - 5} l5 5 l-5 5" stroke="${P.primary}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const css = anim(K, 'ic', '0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', { dur: 2.2, origin: `${X + 34}px ${CY}px` });
    add({ id, name: `Icon Button — ${g.label}`, desc: `Tinted pill button labelled "${g.label}" with a bouncing icon tile.`, tags: ['icon', 'pill', 'tinted', 'action', g.icon, g.slug], body, css, defs: '', family: 'icon-text button' });
  }

  /* ============================ 16. LOADING BUTTONS ============================ */
  const loaders = [
    { slug: 'indigo', label: 'Loading...', pal: 'indigo' },
    { slug: 'coral', label: 'Processing...', pal: 'coral' },
    { slug: 'ocean', label: 'Uploading...', pal: 'ocean' },
  ];
  for (const g of loaders) {
    const id = `btn-loading-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const defs = grad(K, 'fill', [[0, P.primary], [1, P.deep]]) + shadowFilter(K, 'sh', { dy: 5, blur: 4, color: P.deep, opacity: 0.45 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="${RX}" fill="${K.url('fill')}"/></g>` +
      `<path d="M${X + 24} ${Y + 8} Q${CX} ${Y + 2} ${X + PW - 24} ${Y + 8}" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round" fill="none"/>` +
      `<g class="${K.cls('spin')}"><circle cx="62" cy="${CY}" r="10" stroke="#fff" stroke-opacity=".28" stroke-width="3.2"/><path d="M62 ${CY - 10} A10 10 0 0 1 72 ${CY}" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></g>` +
      T(g.label, { x: 152, y: CY + 6, size: 16.5, weight: 600 }) +
      `<circle class="${K.cls('dot')}" cx="${X + PW - 44}" cy="${CY}" r="3" fill="#fff"/><circle class="${K.cls('dot')}" cx="${X + PW - 32}" cy="${CY}" r="3" fill="#fff" style="animation-delay:-.4s"/><circle class="${K.cls('dot')}" cx="${X + PW - 20}" cy="${CY}" r="3" fill="#fff" style="animation-delay:-.8s"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 0.9, ease: 'linear', origin: `62px ${CY}px` }) +
      anim(K, 'dot', '0%,100%{opacity:.3}50%{opacity:1}', { dur: 1.2 });
    add({ id, name: `Loading Button — ${g.label}`, desc: `Busy-state button reading "${g.label}" with a rotating spinner and typing dots.`, tags: ['loading', 'spinner', 'busy', 'progress', 'state', g.slug], body, css, defs, family: 'loading button' });
  }

  /* ============================ 17. SUCCESS BUTTONS ============================ */
  const successes = [
    { slug: 'green', label: 'Saved!', colors: { primary: '#22C55E', deep: '#15803D', secondary: '#86EFAC', accent: '#BBF7D0', surface: '#F0FDF4', ink: '#052E16' } },
    { slug: 'blue', label: 'Payment Complete', colors: { primary: '#3B82F6', deep: '#1D4ED8', secondary: '#93C5FD', accent: '#BFDBFE', surface: '#EFF6FF', ink: '#172554' } },
  ];
  for (const g of successes) {
    const id = `btn-success-${g.slug}`;
    const P = pal(PAL(g.colors)), K = nsk(id);
    const sx = 78;
    const body =
      `<rect x="30" y="19" width="220" height="50" rx="25" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.8"/>` +
      `<circle cx="${sx}" cy="44" r="16" fill="${P.primary}"/>` +
      `<circle class="${K.cls('pop')}" cx="${sx}" cy="44" r="16" fill="none" stroke="${P.primary}" stroke-width="2.5"/>` +
      `<path class="${K.cls('check')}" d="M${sx - 7} 44 l5 5 l9 -10" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="24" stroke-dashoffset="0"/>` +
      T(g.label, { x: g.label.length > 10 ? 168 : 158, y: 50, size: g.label.length > 10 ? 14.5 : 17, weight: 700, fill: P.ink });
    const css =
      anim(K, 'check', '0%{stroke-dashoffset:24}30%,100%{stroke-dashoffset:0}', { dur: 2.8, ease: 'ease-out' }) +
      anim(K, 'pop', '0%{transform:scale(1);opacity:.7}60%,100%{transform:scale(1.6);opacity:0}', { dur: 2.2, origin: `${sx}px 44px` });
    add({ id, name: `Success Button — ${g.label}`, desc: `Confirmed-state button reading "${g.label}" with an animated check mark.`, tags: ['success', 'confirm', 'done', 'check', 'state', g.slug], body, css, defs: '', family: 'success button' });
  }

  /* ============================ 18. ROUND ICON BUTTONS ============================ */
  const roundBtns = [
    { slug: 'heart', name: 'Heart', icon: icons.heart, pal: 'rose', mo: 'beat' },
    { slug: 'play', name: 'Play', icon: icons.play, pal: PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#818CF8', surface: '#EEF2FF', ink: '#1E1B4B' }), mo: 'pulse' },
    { slug: 'plus', name: 'Add', icon: '<path d="M0 -8 V8 M-8 0 H8" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>', pal: PAL({ primary: '#0EA5E9', deep: '#0369A1', secondary: '#BAE6FD', accent: '#38BDF8', surface: '#F0F9FF', ink: '#0C4A6E' }), mo: 'spinQ' },
    { slug: 'bell', name: 'Notifications', icon: icons.bell, pal: 'sun', mo: 'ring' },
    { slug: 'download', name: 'Download', icon: icons.download, pal: 'mint', mo: 'bobY' },
    { slug: 'share', name: 'Share', icon: icons.share, pal: 'sky', mo: 'pulse' },
    { slug: 'sparkles', name: 'Magic', icon: `<path d="${sparkle(1, -1, 9, 2.4)}" fill="#fff"/><path d="${sparkle(-7, 6, 4, 1.2)}" fill="#fff" opacity=".85"/>`, pal: 'grape', mo: 'twist' },
    { slug: 'star', name: 'Favorite', icon: icons.star, pal: PAL({ primary: '#F59E0B', deep: '#B45309', secondary: '#FDE68A', accent: '#FBBF24', surface: '#FFFBEB', ink: '#451A03' }), mo: 'twist' },
    { slug: 'bolt', name: 'Boost', icon: icons.bolt, pal: PAL({ primary: '#F97316', deep: '#C2410C', secondary: '#FDBA74', accent: '#FB923C', surface: '#FFF7ED', ink: '#431407' }), mo: 'pulse' },
    { slug: 'user', name: 'Profile', icon: icons.user, pal: 'slate', mo: 'bobY' },
  ];
  for (const g of roundBtns) {
    const id = `btn-round-${g.slug}`;
    const P = pal(g.pal), K = nsk(id);
    const w = 112, h = 96, cx = 56, cy = 44, r = 30;
    const defs =
      grad(K, 'fill', [[0, '#fff', 0.35], [0.5, '#fff', 0.05], [1, '#000', 0.16]], 0, 0, 0, 1) +
      shadowFilter(K, 'sh', { dy: 6, blur: 5, color: P.deep, opacity: 0.45 });
    const moCss = {
      beat: anim(K, 'ic', '0%,100%{transform:scale(1)}20%{transform:scale(1.18)}40%{transform:scale(.98)}60%{transform:scale(1.1)}80%{transform:scale(1)}', { dur: 1.6, origin: `${cx}px ${cy}px` }),
      pulse: anim(K, 'ic', '0%,100%{transform:scale(1)}50%{transform:scale(1.14)}', { dur: 1.8, origin: `${cx}px ${cy}px` }),
      spinQ: anim(K, 'ic', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(90deg)}', { dur: 2.4, origin: `${cx}px ${cy}px` }),
      ring: anim(K, 'ic', '0%,100%{transform:rotate(0deg)}20%{transform:rotate(14deg)}40%{transform:rotate(-12deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-5deg)}', { dur: 2.4, origin: `${cx}px ${cy - 20}px` }),
      bobY: anim(K, 'ic', '0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}', { dur: 1.6 }),
      twist: anim(K, 'ic', '0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.16) rotate(18deg)}', { dur: 2.2, origin: `${cx}px ${cy}px` }),
    }[g.mo];
    const ring = `<g class="${K.cls('ring')}"><circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="none" stroke="${P.accent}" stroke-width="2.5"/></g>`;
    const body =
      ring +
      `<g filter="${K.url('sh')}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.primary}"/></g>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${K.url('fill')}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r - 1.5}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>` +
      `<g class="${K.cls('ic')}"><g transform="translate(${cx},${cy})">${g.icon}</g></g>`;
    const css = moCss + anim(K, 'ring', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.45);opacity:0}', { dur: 2.2, origin: `${cx}px ${cy}px` });
    add({ id, name: `Icon Button — ${g.name}`, desc: `Circular 3D icon button with a ${g.name.toLowerCase()} glyph and a pulsing accent ring.`, tags: ['icon-button', 'round', 'circle', '3d', g.slug], body, css, defs, w, h, family: 'icon button' });
  }

  return out;
}
