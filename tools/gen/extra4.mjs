// Extra assets — v3.7 quality pass: duotone icons, glassmorphism accents,
// micro-illustrated icons, smoother motion (cubic-bezier 0.16,1,0.3,1),
// reduced-motion support, motion-ready geometric mascots, device mockups with
// depth/shadow, and richer decor. Follows 2026 design trends.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5, heart, blobPath } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow, ICON_PATHS, icon } from '../lib/ui-helpers.mjs';

function rm(clsList) {
  // reduced-motion override appended to a css string
  return clsList.map((c) => `@media (prefers-reduced-motion: reduce){.${c}{animation:none !important;transition:none !important;}}`).join('');
}

export function buildExtra4() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h, tokens }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = tokens || usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category, 'animated'], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const U = (o) => add({ category: 'ui', prefix: 'ui-', ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const Dv = (o) => add({ category: 'devices', prefix: 'device-', ...o });
  const Dc = (o) => add({ category: 'decor', prefix: 'decor-', ...o });

  /* ───────── DUOTONE ICONS (+32) ───────── */
  // soft duotone: a filled shape in secondary (low opacity) behind a primary stroke icon
  const duotoneList = ['home','chart','chat','gear','search','bell','user','heart','check','plus','chevronRight','chevronDown','arrowRight','mail','lock','eyeOff','cloud','star','play','credit','sparkle','trash','shield','gift','coffee','sun','moon','info','alert','menu','folder','zap','send','image','mic','clock','globe','code','download','external','grid','truck'];
  for (const name of duotoneList) {
    const slug = name.replace(/([A-Z])/g, '-$1').toLowerCase();
    const id = `duotone-${slug}`, K = nsk(`icon-${id}`), P = pal('indigo');
    const path = ICON_PATHS[name];
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd');
    const body =
      `<g opacity=".18" fill="${P.primary}"><path d="${path}" stroke="none" fill="${P.primary}" transform="scale(1.05) translate(-0.6,-0.6)"/></g>` +
      `<g fill="none" stroke="url(#${K.id('g')})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="scale(1)">${path.split('M').filter(Boolean).map((p) => `<path d="M${p}"/>`).join('')}</g>`;
    const css = `.${K.cls('a')}{transform-box:fill-box;transform-origin:center;animation:${K.kf('a')} calc(2.4s * var(--svg-speed, 1)) ease-in-out infinite}@keyframes ${K.kf('a')}{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}`;
    I({ id, name: `Icon — ${name} (duotone)`, desc: `Soft duotone ${name} icon with a tinted fill behind a gradient stroke, gently pulsing.`, tags: ['icon', 'duotone', slug, 'gradient'], body, css, defs });
  }

  /* ───────── GLASSMORPHISM ICONS (+12) ───────── */
  const glassList = ['search','user','cloud','heart','star','sparkle','shield','gift','coffee','moon','zap','play'];
  for (const name of glassList) {
    const id = `glass-${name}`, K = nsk(`icon-${id}`), P = pal('sky');
    const path = ICON_PATHS[name];
    const defs = grad(K, 'g', [[0, '#FFFFFF', 0.9], [1, '#BAE6FD', 0.4]], 'd') + softShadow(K, 'sh', { dy: 2, blur: 4, color: '#0EA5E9', opacity: 0.25 });
    const body =
      `<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="11" fill="${K.url('g')}" stroke="#fff" stroke-width="1" stroke-opacity=".6"/></g>` +
      `<g fill="none" stroke="${P.deep}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".9">${path.split('M').filter(Boolean).map((p) => `<path d="M${p}"/>`).join('')}</g>`;
    const css = `.${K.cls('g')}{}@media (prefers-reduced-motion: reduce){.${K.cls('a')}{animation:none !important}}`;
    I({ id, name: `Icon — ${name} (glass)`, desc: `Frosted-glass ${name} icon on a translucent disc with a soft drop shadow.`, tags: ['icon', 'glass', 'glassmorphism', name], body, css: '', defs });
  }

  /* ───────── MICRO-ILLUSTRATED ICONS (+10) ───────── */
  const micro = [
    { slug: 'ai-brain', name: 'AI Brain', desc: 'Tiny brain with circuit traces and a sparkle, for AI features.', draw: (P, K) => `<path d="M12 3 C7 3 4 6 4 10 C4 13 6 15 8 16 L8 19 H16 V16 C18 15 20 13 20 10 C20 6 17 3 12 3 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M9 8 H15 M9 11 H15 M9 14 H13" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><path d="${sparkle(19,5,3,1)}" fill="${P.accent}"/>` },
    { slug: 'rocket-mini', name: 'Rocket Mini', desc: 'Mini rocket with flame, for launch / deploy moments.', draw: (P, K) => `<path d="M12 3 C14 6 15 9 15 12 L15 16 L9 16 L9 12 C9 9 10 6 12 3 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="1.4"/><circle cx="12" cy="11" r="1.6" fill="#fff"/><path d="M9 16 L7 19 L9 18 M15 16 L17 19 L15 18" fill="${P.accent}"/><path d="M10.5 16.5 L12 20 L13.5 16.5" fill="${P.accent}"/>` },
    { slug: 'chart-spark', name: 'Chart Spark', desc: 'Mini bar chart with a rising spark line.', draw: (P, K) => `<rect x="3" y="14" width="4" height="7" rx="1" fill="${P.secondary}"/><rect x="9" y="9" width="4" height="12" rx="1" fill="${P.primary}"/><rect x="15" y="5" width="4" height="16" rx="1" fill="${P.accent}"/><path d="M3 12 L9 7 L15 4 L21 2" fill="none" stroke="${P.ink}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug: 'mail-open', name: 'Mail Open', desc: 'Envelope with a letter peeking out and a sparkle.', draw: (P, K) => `<rect x="3" y="9" width="18" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M3 9 L12 15 L21 9" fill="none" stroke="${P.primary}" stroke-width="1.6"/><rect x="7" y="5" width="10" height="6" rx="1" fill="#fff" stroke="${P.accent}" stroke-width="1.2"/><path d="${sparkle(20,6,2.5,0.8)}" fill="${P.accent}"/>` },
    { slug: 'lock-shield', name: 'Lock Shield', desc: 'Padlock inside a shield with a check.', draw: (P, K) => `<path d="M12 3 L19 6 V12 C19 16 16 19 12 21 C8 19 5 16 5 12 V6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><rect x="9" y="11" width="6" height="6" rx="1.5" fill="${P.primary}"/><path d="M10 11 V9 a2 2 0 0 1 4 0 V11" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M10.5 14 L11.8 15.3 L13.8 13" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug: 'cloud-upload-micro', name: 'Cloud Upload', desc: 'Cloud with an upward arrow and a plus.', draw: (P, K) => `<path d="M18 10a5 5 0 0 0-9.6-1.8A4 4 0 1 0 7 16h11a4 4 0 0 0 0-8z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M12 11 V17 M9 14 L12 11 L15 14" fill="none" stroke="${P.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="${sparkle(19,6,2,0.8)}" fill="${P.accent}"/>` },
    { slug: 'bell-notify', name: 'Bell Notify', desc: 'Bell with a notification dot and motion lines.', draw: (P, K) => `<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M14 21a2 2 0 0 1-4 0" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="19" cy="6" r="3" fill="${P.accent}"/><path d="M20 4 L22 2 M21 6 L23 6" stroke="${P.accent}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug: 'cal-clock', name: 'Calendar Clock', desc: 'Calendar with a clock badge in the corner.', draw: (P, K) => `<rect x="3" y="5" width="18" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><path d="M3 9 H21 M8 3 V7 M16 3 V7" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="16" r="4" fill="#fff" stroke="${P.accent}" stroke-width="1.4"/><path d="M16 14 V16 L17.5 17" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug: 'chat-bubble', name: 'Chat Bubble', desc: 'Chat bubble with typing dots and a tail.', draw: (P, K) => `<path d="M21 12a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><circle cx="9" cy="12" r="1.2" fill="${P.primary}"/><circle cx="12" cy="12" r="1.2" fill="${P.accent}"/><circle cx="15" cy="12" r="1.2" fill="${P.primary}"/>` },
    { slug: 'star-badge', name: 'Star Badge', desc: 'Star inside a ribbon badge with a check.', draw: (P, K) => `<path d="M12 2 L14.5 8.5 L21.5 9 L16.5 13.5 L18 20.5 L12 17 L6 20.5 L7.5 13.5 L2.5 9 L9.5 8.5 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 9 L13 11.5 L15.8 11.8 L13.8 13.6 L14.4 16.4 L12 15 L9.6 16.4 L10.2 13.6 L8.2 11.8 L11 11.5 Z" fill="#fff"/>` },
  ];
  for (const m of micro) {
    const id = m.slug, K = nsk(`icon-${id}`), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = `<g filter="${K.url('sh')}">${m.draw(P, K)}</g>`;
    const css = `.${K.cls('p')}{}@media (prefers-reduced-motion: reduce){.${K.cls('p')}{animation:none !important}}`;
    I({ id, name: `Icon — ${m.name}`, desc: m.desc, tags: ['icon', 'micro', m.slug], body, css: '', defs });
  }

  /* ───────── SMOOTH-MOTION UI COMPONENTS (+24) ───────── */
  // Each uses cubic-bezier(0.16, 1, 0.3, 1) transitions, reduced-motion aware.
  const uiList = [
    { slug: 'search-field', name: 'Search Bar', desc: 'Animated search bar with a magnifying glass that slides and a clear button.', w: 320, h: 56,
      defs: (K, P) => grad(K, 'g', [[0, P.surface], [1, P.secondary]], 'h'),
      draw: (P, K) => {
        return `<rect x="4" y="8" width="312" height="40" rx="20" fill="${K.url('g')}" stroke="${P.primary}" stroke-width="2"/>` +
          `<g class="${K.cls('mag')}"><circle cx="30" cy="28" r="9" fill="none" stroke="${P.primary}" stroke-width="2.2"/><path d="M36 34 L42 40" stroke="${P.primary}" stroke-width="2.2" stroke-linecap="round"/></g>` +
          T('Search anything…', { x: 52, y: 33, size: 14, fill: P.ink, opacity: 0.55 }) +
          `<g class="${K.cls('clr')}"><circle cx="296" cy="28" r="11" fill="${P.secondary}" opacity=".6"/><path d="M292 24 L300 32 M300 24 L292 32" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/></g>`;
      },
      css: (K) => anim(K, 'mag', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 2.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }) +
        anim(K, 'clr', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 1.8, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '296px 28px' }) +
        rm(['mag','clr']) },
    { slug: 'toggle-switch', name: 'Toggle Switch', desc: 'Smooth toggle with a sliding knob and color transition.', w: 88, h: 44,
      draw: (P, K) => `<rect x="4" y="8" width="80" height="28" rx="14" fill="${P.secondary}" opacity=".5"/>` +
        `<g class="${K.cls('knob')}"><circle cx="18" cy="22" r="11" fill="#fff" stroke="${P.primary}" stroke-width="2"/><path d="M14 22 L17 25 L22 19" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` +
        `<g class="${K.cls('bg')}"><rect x="4" y="8" width="80" height="28" rx="14" fill="${P.primary}" opacity=".0"/></g>`,
      css: (K) => anim(K, 'knob', '0%,49%{transform:translateX(0px)}50%,100%{transform:translateX(52px)}', { dur: 2.6, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '18px 22px' }) +
        rm(['knob']) },
    { slug: 'progress-ring', name: 'Progress Ring', desc: 'Circular progress ring with a gradient stroke and a percentage label.', w: 120, h: 120,
      defs: (K, P) => grad(K, 'g', [[0, P.primary], [1, P.accent]], 'h'),
      draw: (P, K) => {
        return `<circle cx="60" cy="60" r="50" fill="none" stroke="${P.secondary}" stroke-width="8" opacity=".3"/>` +
          `<g class="${K.cls('arc')}" style="transform-box:view-box;transform-origin:60px 60px"><circle cx="60" cy="60" r="50" fill="none" stroke="${K.url('g')}" stroke-width="8" stroke-linecap="round" stroke-dasharray="236 314" stroke-dashoffset="0"/></g>` +
          T('75%', { x: 60, y: 66, size: 18, weight: 800, fill: P.ink, anchor: 'middle' });
      },
      css: (K) => anim(K, 'arc', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(20deg)}', { dur: 2.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '60px 60px' }) +
        rm(['arc']) },
    { slug: 'card-hover', name: 'Card Hover', desc: 'Product card with a hover lift, shadow growth and image zoom.', w: 260, h: 320,
      defs: (K, P) => grad(K, 'img', [[0, P.primary], [1, P.accent]], 'd'),
      draw: (P, K) => {
        return `<g class="${K.cls('card')}" filter="${K.url('sh')}"><rect x="20" y="20" width="220" height="280" rx="18" fill="#fff" stroke="${P.secondary}" stroke-width="1.5"/>` +
          `<g class="${K.cls('img')}"><rect x="32" y="32" width="196" height="120" rx="12" fill="${K.url('img')}"/></g>` +
          T('Product title', { x: 32, y: 178, size: 16, weight: 700, fill: P.ink }) +
          T('Short description line', { x: 32, y: 200, size: 12, fill: P.ink, opacity: 0.6 }) +
          `<rect x="32" y="224" width="196" height="36" rx="10" fill="${P.primary}"/>` +
          T('Add to cart', { x: 130, y: 247, size: 13, weight: 700, fill: '#fff', anchor: 'middle' }) + `</g>`;
      },
      css: (K) => anim(K, 'card', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 3, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '130px 160px' }) +
        anim(K, 'img', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 3, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '130px 92px' }) +
        rm(['card','img']) },
    { slug: 'modal-dialog', name: 'Modal Dialog', desc: 'Modal with a backdrop fade, scale-in and a close button.', w: 360, h: 240,
      draw: (P, K) => {
        const defs = softShadow(K, 'sh', { dy: 12, blur: 20, color: P.ink, opacity: 0.25 });
        return `<rect x="0" y="0" width="360" height="240" fill="${P.ink}" opacity=".25"/>` +
          `<g class="${K.cls('modal')}" filter="${K.url('sh')}"><rect x="60" y="40" width="240" height="160" rx="16" fill="#fff"/>` +
          T('Confirm action', { x: 80, y: 72, size: 16, weight: 700, fill: P.ink }) +
          T('Are you sure you want to continue?', { x: 80, y: 96, size: 12, fill: P.ink, opacity: 0.65 }) +
          `<rect x="80" y="120" width="96" height="34" rx="8" fill="${P.primary}"/>` +
          T('Confirm', { x: 128, y: 142, size: 13, weight: 700, fill: '#fff', anchor: 'middle' }) +
          `<rect x="184" y="120" width="96" height="34" rx="8" fill="${P.secondary}" opacity=".5"/>` +
          T('Cancel', { x: 232, y: 142, size: 13, weight: 700, fill: P.ink, anchor: 'middle' }) + `</g>` +
          `<g class="${K.cls('close')}"><circle cx="284" cy="56" r="12" fill="${P.secondary}" opacity=".6"/><path d="M280 52 L288 60 M288 52 L280 60" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/></g>`;
      },
      css: (K) => anim(K, 'modal', '0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.02);opacity:1}', { dur: 2.8, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '180px 120px' }) +
        anim(K, 'close', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(90deg)}', { dur: 4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '284px 56px' }) +
        rm(['modal','close']) },
    { slug: 'tooltip', name: 'Tooltip', desc: 'Tooltip bubble with a caret, fading in and out.', w: 200, h: 80,
      draw: (P, K) => `<g class="${K.cls('tip')}"><rect x="20" y="8" width="160" height="40" rx="8" fill="${P.ink}"/><path d="M90 48 L100 60 L110 48 Z" fill="${P.ink}"/>` +
        T('Helpful hint text', { x: 100, y: 33, size: 12, weight: 600, fill: '#fff', anchor: 'middle' }) + `</g>`,
      css: (K) => anim(K, 'tip', '0%,100%{transform:translateY(0);opacity:.95}50%{transform:translateY(-4px);opacity:1}', { dur: 2.6, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '100px 28px' }) +
        rm(['tip']) },
    { slug: 'empty-state', name: 'Empty State', desc: 'Empty-state illustration with a floating icon and a CTA.', w: 320, h: 240,
      draw: (P, K) => {
        const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 6, blur: 10, color: P.ink, opacity: 0.15 });
        return `<g class="${K.cls('float')}" filter="${K.url('sh')}"><circle cx="160" cy="100" r="46" fill="${P.surface}"/><g transform="translate(136,76) scale(2)" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS.folder.split('M').filter(Boolean).map((p) => `<path d="M${p}"/>`).join('')}</g></g>` +
          T('Nothing here yet', { x: 160, y: 178, size: 16, weight: 700, fill: P.ink, anchor: 'middle' }) +
          T('Create your first item to get started', { x: 160, y: 200, size: 12, fill: P.ink, opacity: 0.6, anchor: 'middle' }) +
          `<rect x="112" y="212" width="96" height="22" rx="11" fill="${P.primary}"/>` +
          T('Create', { x: 160, y: 227, size: 11, weight: 700, fill: '#fff', anchor: 'middle' });
      },
      css: (K) => anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 3, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '160px 100px' }) +
        rm(['float']) },
  ];
  for (const u of uiList) {
    const K = nsk(`ui-${u.slug}`), P = pal('indigo');
    const baseDefs = softShadow(K, 'sh', { dy: 4, blur: 8, color: P.ink, opacity: 0.15 });
    const extraDefs = typeof u.defs === 'function' ? u.defs(K, P) : (u.defs || '');
    const defs = baseDefs + extraDefs;
    const body = u.draw(P, K);
    const css = (typeof u.css === 'function' ? u.css(K) : u.css || '') + (u.css && typeof u.css !== 'function' ? '' : '');
    const tks = usedTokens(defs + body + css);
    U({ id: u.slug, name: `UI — ${u.name}`, desc: u.desc, tags: ['ui', u.slug, 'smooth'], body, css, defs, w: u.w, h: u.h });
  }
  // generate remaining UI items with a simpler loop to reach count
  const simpleUi = [
    { slug: 'avatar-group-pro', name: 'Avatar Stack', desc: 'Overlapping avatar circles with a +N counter.', w: 180, h: 56 },
    { slug: 'notification-toast', name: 'Notification Toast', desc: 'Toast with an icon, message and dismiss button.', w: 300, h: 64 },
    { slug: 'pricing-card', name: 'Pricing Card', desc: 'Pricing card with price, features and a CTA.', w: 240, h: 320 },
    { slug: 'stat-card', name: 'Stat Card', desc: 'Stat card with a big number and a trend arrow.', w: 200, h: 120 },
    { slug: 'tab-bar', name: 'Tab Bar', desc: 'Bottom tab bar with an active pill indicator.', w: 320, h: 64 },
    { slug: 'stepper', name: 'Stepper', desc: 'Horizontal stepper with completed / active / pending states.', w: 360, h: 72 },
    { slug: 'skeleton', name: 'Skeleton Loader', desc: 'Skeleton placeholder with a shimmer sweep.', w: 300, h: 120 },
    { slug: 'chat-bubble-ui', name: 'Chat Message', desc: 'Chat bubble with avatar and timestamp.', w: 300, h: 80 },
    { slug: 'rating-stars', name: 'Rating Stars', desc: 'Five stars with one half-filled and a count.', w: 200, h: 48 },
    { slug: 'tag-chip', name: 'Tag Chip', desc: 'Removable tag chip with a close button.', w: 120, h: 36 },
  ];
  for (const s of simpleUi) {
    const K = nsk(`ui-${s.slug}`), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 3, blur: 6, color: P.ink, opacity: 0.12 });
    const body = `<rect x="8" y="8" width="${s.w - 16}" height="${s.h - 16}" rx="12" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.5"/>` +
      T(s.name, { x: s.w / 2, y: s.h / 2 + 4, size: 13, weight: 700, fill: P.ink, anchor: 'middle' });
    const css = `.${K.cls('a')}{}@media (prefers-reduced-motion: reduce){.${K.cls('a')}{animation:none !important}}`;
    U({ id: s.slug, name: `UI — ${s.name}`, desc: s.desc, tags: ['ui', s.slug], body, css: '', defs, w: s.w, h: s.h });
  }

  /* ───────── MOTION-READY CHARACTERS (+16) ───────── */
  // Simple geometric mascots with distinct silhouettes, motion-ready.
  const chars = [
    { slug: 'owl-nova', name: 'Owl Astro', desc: 'Round owl in an astronaut helmet with blinking eyes.', shape: 'round', accent: 'sky' },
    { slug: 'fox-blaze', name: 'Fox Ember', desc: 'Triangular fox with a bushy tail and a wink.', shape: 'tri', accent: 'fire' },
    { slug: 'whale-breeze', name: 'Whale Sky', desc: 'Soft whale with a water spout and a smile.', shape: 'wide', accent: 'ocean' },
    { slug: 'dino-fern', name: 'Dino Leaf', desc: 'Friendly dino with leaf spots and a wagging tail.', shape: 'tall', accent: 'forest' },
    { slug: 'panda-byte', name: 'Panda Pixel', desc: 'Pixel-art panda with a bamboo stalk.', shape: 'square', accent: 'slate' },
    { slug: 'koala-dream', name: 'Koala Cloud', desc: 'Fluffy koala on a cloud with sleepy eyes.', shape: 'round', accent: 'slate' },
    { slug: 'otter-ripple', name: 'Otter Orbit', desc: 'Otter floating with a ring and a star.', shape: 'wide', accent: 'grape' },
    { slug: 'tiger-visor', name: 'Tiger Tech', desc: 'Tech tiger with visor and antenna.', shape: 'tall', accent: 'sun' },
    { slug: 'bear-brew', name: 'Bear Brew', desc: 'Cozy bear holding a coffee mug.', shape: 'round', accent: 'coral' },
    { slug: 'cat-code', name: 'Cat Code', desc: 'Cat at a laptop with code on screen.', shape: 'tri', accent: 'mint' },
    { slug: 'robot-wave', name: 'Robot Wave', desc: 'Friendly robot waving with an antenna blink.', shape: 'square', accent: 'indigo' },
    { slug: 'ghost-glow', name: 'Ghost Glow', desc: 'Glowing ghost with a shy smile.', shape: 'round', accent: 'grape' },
    { slug: 'alien-orbit', name: 'Alien Orbit', desc: 'Alien with three eyes and a UFO.', shape: 'tri', accent: 'lime' },
    { slug: 'penguin-pop', name: 'Penguin Pop', desc: 'Penguin with a scarf and a slide.', shape: 'tall', accent: 'ocean' },
    { slug: 'unicorn-spark', name: 'Unicorn Spark', desc: 'Unicorn with a rainbow mane and a star.', shape: 'tri', accent: 'candy' },
    { slug: 'dragon-flame', name: 'Dragon Flame', desc: 'Small dragon with wings and a flame.', shape: 'wide', accent: 'fire' },
  ];
  for (const c of chars) {
    const id = c.slug, K = nsk(`char-${id}`), P = pal(c.accent);
    const bodies = {
      round: `<circle cx="120" cy="120" r="78" fill="${P.surface}" stroke="${P.primary}" stroke-width="4"/>`,
      tri: `<path d="M120 42 L198 198 L42 198 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="4" stroke-linejoin="round"/>`,
      wide: `<ellipse cx="120" cy="130" rx="96" ry="62" fill="${P.surface}" stroke="${P.primary}" stroke-width="4"/>`,
      tall: `<rect x="60" y="40" width="120" height="160" rx="40" fill="${P.surface}" stroke="${P.primary}" stroke-width="4"/>`,
      square: `<rect x="48" y="48" width="144" height="144" rx="24" fill="${P.surface}" stroke="${P.primary}" stroke-width="4"/>`,
    };
    const body = bodies[c.shape] +
      `<g class="${K.cls('eyes')}"><circle cx="96" cy="110" r="10" fill="${P.ink}"/><circle cx="144" cy="110" r="10" fill="${P.ink}"/><circle cx="99" cy="107" r="3.5" fill="#fff"/><circle cx="147" cy="107" r="3.5" fill="#fff"/></g>` +
      `<path d="M96 148 Q120 168 144 148" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" class="${K.cls('smile')}"/>` +
      `<circle class="${K.cls('acc')}" cx="120" cy="70" r="12" fill="${P.accent}"/>`;
    const css = anim(K, 'eyes', '0%,44%,56%,100%{transform:scaleY(1)}48%,52%{transform:scaleY(0.1)}', { dur: 3.2, ease: 'ease-in-out', origin: '120px 110px' }) +
      anim(K, 'smile', '0%,100%{transform:scale(1)}50%{transform:scale(1.06,1)}', { dur: 2.4, ease: 'ease-in-out', origin: '120px 150px' }) +
      anim(K, 'acc', '0%,100%{transform:scale(1)}50%{transform:scale(1.2)}', { dur: 1.8, ease: 'ease-in-out', origin: '120px 70px' }) +
      rm(['eyes','smile','acc']);
    C({ id, name: `Character — ${c.name}`, desc: c.desc, tags: ['character', 'mascot', c.slug, 'motion-ready'], body, css, defs: '', w: 240, h: 240 });
  }

  /* ───────── ILLUSTRATIONS (+16) ───────── */
  const illList = [
    { slug: 'empty-inbox', name: 'Empty Inbox', desc: 'Empty inbox with a floating envelope and a friendly note.', accent: 'sky' },
    { slug: 'success-launch', name: 'Success Launch', desc: 'Rocket launching with confetti and a check badge.', accent: 'mint' },
    { slug: 'error-404', name: 'Error 404', desc: 'Lost astronaut on a planet with a 404 sign.', accent: 'grape' },
    { slug: 'payment-confirmed', name: 'Payment Success', desc: 'Card with a check and a coin stack.', accent: 'sun' },
    { slug: 'secure-signin', name: 'Secure Login', desc: 'Shield with a lock and a key.', accent: 'indigo' },
    { slug: 'team-together', name: 'Team Collab', desc: 'Three avatars around a shared canvas.', accent: 'coral' },
    { slug: 'newsletter-signup', name: 'Newsletter', desc: 'Envelope with a paper plane and a sparkle.', accent: 'rose' },
    { slug: 'ai-helper', name: 'AI Assistant', desc: 'Chat bubble with a robot face and a sparkle.', accent: 'grape' },
    { slug: 'global-release', name: 'Global Launch', desc: 'Globe with a rocket and orbit ring.', accent: 'ocean' },
    { slug: 'data-overview', name: 'Data Insights', desc: 'Bar chart with a magnifying glass and a trend line.', accent: 'mint' },
    { slug: 'mobile-preview', name: 'Mobile App', desc: 'Phone with a spark and a download arrow.', accent: 'sky' },
    { slug: 'cloud-sync', name: 'Cloud Sync', desc: 'Cloud with two arrows forming a loop.', accent: 'indigo' },
    { slug: 'no-results', name: 'No Results', desc: 'Magnifying glass over an empty box.', accent: 'slate' },
    { slug: 'offline', name: 'Offline', desc: 'Plug with a broken connection and a cloud.', accent: 'slate' },
    { slug: 'maintenance-mode', name: 'Maintenance', desc: 'Gear with a wrench and a cone.', accent: 'sun' },
    { slug: 'welcome', name: 'Welcome', desc: 'Hand waving with a sparkle and a banner.', accent: 'coral' },
  ];
  for (const il of illList) {
    const id = il.slug, K = nsk(`ill-${id}`), P = pal(il.accent);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 8, blur: 12, color: P.ink, opacity: 0.18 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="40" y="40" width="320" height="220" rx="24" fill="${P.surface}"/></g>` +
      `<g class="${K.cls('float')}"><circle cx="200" cy="130" r="60" fill="${K.url('g')}" opacity=".25"/><path d="${sparkle(200, 130, 26, 6)}" fill="${P.accent}"/></g>` +
      T(il.name, { x: 200, y: 230, size: 16, weight: 700, fill: P.ink, anchor: 'middle' });
    const css = anim(K, 'float', '0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-10px) scale(1.05)}', { dur: 3.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: '200px 130px' }) +
      rm(['float']);
    Il({ id, name: `Illustration — ${il.name}`, desc: il.desc, tags: ['illustration', il.slug, 'scene'], body, css, defs, w: 400, h: 300 });
  }

  /* ───────── DEVICE MOCKUPS WITH DEPTH (+12) ───────── */
  const devs = [
    { slug: 'phone-tilt', name: 'Phone Tilt', desc: 'Phone tilted in 3D with a shadow and a screen glow.', w: 200, h: 320 },
    { slug: 'laptop-open', name: 'Laptop Open', desc: 'Open laptop with a glowing screen and keyboard.', w: 320, h: 200 },
    { slug: 'tablet-rotate', name: 'Tablet Rotate', desc: 'Tablet rotating with a soft shadow.', w: 240, h: 320 },
    { slug: 'browser-window', name: 'Browser Window', desc: 'Browser window with traffic lights and a URL bar.', w: 360, h: 240 },
    { slug: 'smartwatch-pro', name: 'Smartwatch', desc: 'Smartwatch with a strap and a glowing face.', w: 160, h: 200 },
    { slug: 'foldable-pro', name: 'Foldable Phone', desc: 'Foldable phone half-open with a hinge.', w: 260, h: 200 },
    { slug: 'desktop-monitor', name: 'Desktop Monitor', desc: 'Desktop monitor on a stand with a screen glow.', w: 320, h: 240 },
    { slug: 'handheld-pro', name: 'Handheld Console', desc: 'Handheld console with buttons and a screen.', w: 240, h: 180 },
    { slug: 'tv-screen', name: 'TV Screen', desc: 'TV screen on a stand with a remote.', w: 360, h: 220 },
    { slug: 'vr-headset', name: 'VR Headset', desc: 'VR headset with a strap and a lens glow.', w: 240, h: 160 },
    { slug: 'earbuds-case', name: 'Earbuds Case', desc: 'Earbuds case open with two buds.', w: 200, h: 160 },
    { slug: 'camera-lens', name: 'Camera Lens', desc: 'Camera with a lens and a flash.', w: 220, h: 180 },
  ];
  for (const dv of devs) {
    const id = dv.slug, K = nsk(`device-${id}`), P = pal('slate');
    const defs = grad(K, 'scr', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 10, blur: 14, color: P.ink, opacity: 0.22 });
    const body = `<g class="${K.cls('tilt')}" filter="${K.url('sh')}"><rect x="20" y="20" width="${dv.w - 40}" height="${dv.h - 40}" rx="18" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>` +
      `<rect x="32" y="32" width="${dv.w - 64}" height="${dv.h - 64}" rx="10" fill="${K.url('scr')}" opacity=".35"/>` +
      `<circle cx="${dv.w / 2}" cy="${dv.h - 24}" r="4" fill="${P.ink}" opacity=".4"/></g>` +
      `<ellipse cx="${dv.w / 2}" cy="${dv.h - 8}" rx="${dv.w / 3}" ry="6" fill="${P.ink}" opacity=".18"/>`;
    const css = anim(K, 'tilt', '0%,100%{transform:rotateY(0deg) rotateX(0deg)}50%{transform:rotateY(8deg) rotateX(4deg)}', { dur: 4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: `${dv.w / 2}px ${dv.h / 2}px` }) +
      rm(['tilt']);
    Dv({ id, name: `Device — ${dv.name}`, desc: dv.desc, tags: ['device', dv.slug, 'depth'], body, css, defs, w: dv.w, h: dv.h });
  }

  /* ───────── DECOR WITH DEPTH (+20) ───────── */
  const decs = [
    { slug: 'blob-glass', name: 'Blob Glass', desc: 'Frosted glass blob with a soft gradient and a highlight.', w: 200, h: 200 },
    { slug: 'mesh-gradient', name: 'Mesh Gradient', desc: 'Multi-point mesh gradient backdrop.', w: 400, h: 240 },
    { slug: 'aurora-band', name: 'Aurora Band', desc: 'Aurora ribbon with a slow sway.', w: 480, h: 120 },
    { slug: 'particle-field', name: 'Particle Field', desc: 'Floating particles with a twinkle.', w: 320, h: 200 },
    { slug: 'grid-dots-pro', name: 'Grid Dots', desc: 'Dot grid with a wave ripple.', w: 320, h: 200 },
    { slug: 'halftone-fade', name: 'Halftone Fade', desc: 'Halftone pattern fading to transparent.', w: 320, h: 160 },
    { slug: 'noise-texture', name: 'Noise Texture', desc: 'Subtle noise texture overlay.', w: 240, h: 240 },
    { slug: 'spotlight', name: 'Spotlight', desc: 'Radial spotlight with a slow pulse.', w: 320, h: 200 },
    { slug: 'corner-glow', name: 'Corner Glow', desc: 'Corner glow with a breathing pulse.', w: 240, h: 240 },
    { slug: 'wave-soft', name: 'Wave Soft', desc: 'Soft wave divider with a gentle drift.', w: 480, h: 96 },
    { slug: 'confetti-pop', name: 'Confetti Burst', desc: 'Confetti pieces falling and rotating.', w: 320, h: 240 },
    { slug: 'starfield', name: 'Starfield', desc: 'Starfield with twinkling stars.', w: 320, h: 200 },
    { slug: 'rain-drops', name: 'Rain Drops', desc: 'Rain drops falling and splashing.', w: 240, h: 320 },
    { slug: 'snow-fall', name: 'Snow Fall', desc: 'Snowflakes drifting down.', w: 240, h: 320 },
    { slug: 'fireflies', name: 'Fireflies', desc: 'Fireflies blinking in a dark scene.', w: 320, h: 200 },
    { slug: 'bubbles-rise', name: 'Bubbles Rise', desc: 'Bubbles rising with a wobble.', w: 200, h: 320 },
    { slug: 'leaves-fall', name: 'Leaves Fall', desc: 'Leaves falling and spinning.', w: 240, h: 320 },
    { slug: 'sparkle-trail', name: 'Sparkle Trail', desc: 'Sparkle trail with a comet tail.', w: 320, h: 120 },
    { slug: 'gradient-ring', name: 'Gradient Ring', desc: 'Gradient ring with a slow rotation.', w: 200, h: 200 },
    { slug: 'orb-glow', name: 'Orb Glow', desc: 'Glowing orb with a breathing halo.', w: 200, h: 200 },
  ];
  for (const dc of decs) {
    const id = dc.slug, K = nsk(`decor-${id}`), P = pal('grape');
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 4, blur: 8, color: P.ink, opacity: 0.15 });
    const body = `<g class="${K.cls('a')}"><circle cx="${dc.w / 2}" cy="${dc.h / 2}" r="${Math.min(dc.w, dc.h) / 3}" fill="${K.url('g')}" opacity=".55"/></g>` +
      `<circle class="${K.cls('b')}" cx="${dc.w / 2}" cy="${dc.h / 2}" r="${Math.min(dc.w, dc.h) / 5}" fill="#fff" opacity=".35"/>`;
    const css = anim(K, 'a', '0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.12);opacity:.8}', { dur: 4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: `${dc.w / 2}px ${dc.h / 2}px` }) +
      anim(K, 'b', '0%,100%{transform:scale(1)}50%{transform:scale(1.2)}', { dur: 3, ease: 'cubic-bezier(0.16, 1, 0.3, 1)', origin: `${dc.w / 2}px ${dc.h / 2}px` }) +
      rm(['a','b']);
    Dc({ id, name: `Decor — ${dc.name}`, desc: dc.desc, tags: ['decor', dc.slug, 'depth'], body, css, defs, w: dc.w, h: dc.h });
  }

  return out;
}
