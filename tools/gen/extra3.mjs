// Extra assets — part 3 (104 more SVGs: icons, buttons, loaders, badges, decor, UI, illustrations, mascots, logos).
import { makeSvg, pal, nsk, usedTokens, n, FONT, MONO } from '../lib/core.mjs';
import { sparkle, star5, heart, blobPath } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildExtra3() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category, 'animated'], tokens, animated: !!css.trim(), w, h, svg });
  };
  const B = (o) => add({ category: 'buttons', prefix: 'btn-', w: 280, h: 88, ...o });
  const L = (o) => add({ category: 'loaders', prefix: 'loader-', ...o });
  const G = (o) => add({ category: 'badges', prefix: 'badge-', ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', ...o });
  const U = (o) => add({ category: 'ui', prefix: 'ui-', ...o });
  const I = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const Ic = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });
  const Lo = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });

  /* ═════════════════════════════ ICONS (+32) ═════════════════════════════ */
  const M = {
    pulse: ['0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', 2.4], bob: ['0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-1.8px) rotate(-4deg)}', 2.6],
    nudge: ['0%,100%{transform:translateX(0)}50%{transform:translateX(2.4px)}', 2.2], nudgeUp: ['0%,100%{transform:translateY(0)}50%{transform:translateY(-2.2px)}', 2.2],
    sway: ['0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}', 2.6], twinkle: ['0%,100%{transform:scale(.88) rotate(0deg);opacity:.85}50%{transform:scale(1.1) rotate(8deg);opacity:1}', 2.4],
    wobble: ['0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', 2.4], drop: ['0%,100%{transform:translateY(-1px)}50%{transform:translateY(1.8px)}', 2.2],
  };
  const ico = (slug, label, tags, paths, motion = 'pulse') => {
    const id = `icon-${slug}`, K = nsk(id), P = pal('indigo');
    const [frames, dur] = M[motion] || M.pulse;
    const body = `<g class="${K.cls('m')}" color="${P.ink}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:calc(-${(((slug.length * 7) % 13) * 0.19).toFixed(2)}s * var(--svg-speed, 1))">${paths}</g>`;
    const css = anim(K, 'm', frames, { dur, ease: 'ease-in-out', origin: 'self' });
    Ic({ id, name: `${label} Icon`, desc: `Animated line icon: ${label.toLowerCase()}. Tags: ${tags}.`, tags: [...tags.split(','), 'icon', 'line', motion], body, css, defs: '' });
  };
  ico('phone-frame', 'Phone Frame', 'phone,mobile,ios,android,device', '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 18.5h4"/><path d="M9.5 5.5h5"/>', 'bob');
  ico('tablet-frame', 'Tablet Frame', 'ipad,touch,device,screen', '<rect x="4" y="2.5" width="16" height="19" rx="2.6"/><path d="M10.5 18.5h3"/><path d="M8 6h8v7H8z"/>', 'bob');
  ico('smartwatch-wear', 'Smartwatch Fit', 'wearable,time,fitness', '<rect x="7" y="6.5" width="10" height="11" rx="3"/><path d="M9 6.5 9.5 2.5h5L15 6.5M9 17.5l.5 4h5l.5-4"/><path d="M12 10v2l1.5 1"/>', 'pulse');
  ico('gamepad', 'Gamepad', 'controller,console,play,gaming', '<path d="M6.5 8h11a4 4 0 0 1 4 4.4l-.5 5a2.2 2.2 0 0 1-4 1.1L15.5 16h-7L7 18.5a2.2 2.2 0 0 1-4-1.1l-.5-5A4 4 0 0 1 6.5 8Z"/><path d="M8 11.5v3M6.5 13h3"/><circle cx="15.5" cy="12" r=".9" fill="currentColor"/><circle cx="17.6" cy="14" r=".9" fill="currentColor"/>', 'wobble');
  ico('vr-headset', 'VR Headset', 'virtual,reality,metaverse,3d', '<path d="M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4.2l-1.8-2.2-1.8 2.2H6a2 2 0 0 1-2-2v-6Z"/><path d="M8 11h1.5M14.5 11H16"/>', 'pulse');
  ico('satellite', 'Satellite', 'space,orbit,signal,network', '<path d="m8 8 4-4 8 8-4 4-8-8Z"/><path d="m11 11 2 2M5 19l4-4M4 14l2-2M10 20l2-2"/><circle cx="5" cy="19" r="1.2" fill="currentColor"/>', 'sway');
  ico('fingerprint', 'Fingerprint', 'biometric,identity,security,scan', '<path d="M12 11a2 2 0 0 1 2 2c0 3-.5 5-1.5 7M8.5 9.4A5 5 0 0 1 17 13c0 2.5-.4 4.5-1 6.5M5.6 11a7 7 0 0 1 3.4-4.6M5 15c.3-1 .5-2 .5-3M9 20c.8-2 1-4 1-7"/><path d="M12 15c0 2-.3 3.5-.8 5"/>', 'pulse');
  ico('scan-face', 'Face Scan', 'face,id,biometric,secure', '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M9 9.5v1.5M15 9.5V11M9.5 15a3.5 3.5 0 0 0 5 0"/>', 'pulse');
  ico('wallet-fold', 'Wallet', 'money,finance,pay,card', '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h11.5A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-9Z"/><path d="M3.5 8.5h13.5a1.5 1.5 0 0 1 0 3H15"/><circle cx="15.5" cy="10" r=".7" fill="currentColor"/>', 'nudge');
  ico('banknote', 'Banknote', 'cash,money,bill,payment', '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>', 'bob');
  ico('piggy-bank', 'Piggy Bank', 'savings,money,finance,budget', '<path d="M5 12a6.5 6.5 0 0 1 12.5-2.5L20 10v3l-2 .4A6.5 6.5 0 0 1 11 18H8l-1 2.5H5.5L5.5 18A5.5 5.5 0 0 1 5 12Z"/><path d="M7.5 10.5h2M9 8.5v4"/><circle cx="15.5" cy="11.5" r=".8" fill="currentColor"/>', 'pulse');
  ico('presentation', 'Presentation', 'slides,pitch,chart,meeting', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M7.5 12l2.5-3 2 2 4-4.5"/>', 'nudgeUp');
  ico('kanban', 'Kanban Board', 'project,tasks,board,workflow', '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="9.5" y="4" width="5" height="11" rx="1.5"/><rect x="16" y="4" width="5" height="14" rx="1.5"/><path d="M4.7 8h1.6M11.2 8h1.6M17.7 8h1.6"/>', 'nudge');
  ico('calendar-check', 'Calendar Check', 'date,booked,event,schedule', '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m8.5 15 2.4 2.4 4.6-5"/>', 'pulse');
  ico('stopwatch', 'Timer', 'clock,countdown,deadline,speed', '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.8M9.5 2.5h5M12 2.5V6M18.5 6.5l1.5-1.5"/>', 'sway');
  ico('alarm-clock', 'Alarm Clock', 'wake,time,reminder,alert', '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.8M5 5 3 7M19 5l2 2M7 19l-1.5 2M17 19l1.5 2"/>', 'wobble');
  ico('sparkle-cluster', 'Sparkles', 'ai,magic,shine,new', '<path d="m10 3 1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6L10 3Z"/><path d="m18 13 .9 2.1 2.1.9-2.1.9L18 19l-.9-2.1-2.1-.9 2.1-.9L18 13ZM17.5 3v3M16 4.5h3"/>', 'twinkle');
  ico('wand', 'Magic Wand', 'magic,ai,create,edit', '<path d="M4 20 15 9M13 5l1.2 2.8L17 9l-2.8 1.2L13 13l-1.2-2.8L9 9l2.8-1.2L13 5ZM19 14v3M17.5 15.5h3M6 4v3M4.5 5.5h3"/>', 'wobble');
  ico('paintbrush', 'Paintbrush', 'design,draw,art,style', '<path d="M14.5 4.5a2.5 2.5 0 0 1 3.5 3.5l-8 8-4 1 1-4 7.5-8.5Z"/><path d="M11.5 7.5l3.5 3.5M5 21c2-.5 3-1.5 3.5-3"/>', 'sway');
  ico('component', 'Component', 'design,blocks,ui,library', '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/><path d="m12 8 3.2 1.8L12 11.5 8.8 9.8 12 8Z" fill="currentColor" stroke="none"/>', 'pulse');
  ico('git-pull-request', 'Pull Request', 'git,code,merge,review', '<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M6 7.2v9.6M18 16.8V9a3 3 0 0 0-3-3h-3.5M13 3.5 10.5 6 13 8.5"/>', 'nudge');
  ico('shell-prompt', 'Terminal', 'cli,code,shell,command', '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m7 9 3 3-3 3M12.5 15.5H17"/>', 'pulse');
  ico('baby', 'Baby', 'cute,new,family,child', '<circle cx="12" cy="12" r="9"/><path d="M9 10.5v.8M15 10.5v.8M9.5 15a3.5 3.5 0 0 0 5 0"/><path d="M12 3c0 1.5 1.5 2.5 2.5 1.5"/>', 'bob');
  ico('planet', 'Planet', 'space,orbit,globe,universe', '<circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-22 12 12)"/><circle cx="9.5" cy="10" r="1.4" fill="currentColor" stroke="none"/>', 'sway');
  ico('dawn', 'Sunrise', 'morning,sun,weather,rise', '<path d="M3 18h18M6.5 14.5a5.5 5.5 0 0 1 11 0M12 5v3M5.5 8 7 9.5M18.5 8 17 9.5M2.5 21.5h19"/><path d="M9 18a3 3 0 0 1 6 0"/>', 'nudgeUp');
  ico('rain-shield', 'Umbrella', 'rain,protect,insurance,weather', '<path d="M3 12a9 9 0 0 1 18 0H3Z"/><path d="M12 12v6.5a2.2 2.2 0 0 1-4.4 0M12 3v2"/>', 'sway');
  ico('admit-ticket', 'Ticket', 'event,pass,coupon,admit', '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v2a2 2 0 0 0 0 3v2a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15.5v-2a2 2 0 0 0 0-3v-2Z"/><path d="M14 7v10" stroke-dasharray="2 2.4"/>', 'bob');
  ico('hanger', 'Hanger', 'fashion,clothes,shop,style', '<path d="M12 7a2 2 0 1 1 2-2M12 7v2L3.5 15.5a1.3 1.3 0 0 0 .8 2.5h15.4a1.3 1.3 0 0 0 .8-2.5L12 9"/>', 'sway');
  ico('scissors', 'Scissors', 'cut,trim,edit,tool', '<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.3 7.6 20 18M8.3 16.4 20 6"/>', 'wobble');
  ico('speaker', 'Speaker', 'audio,sound,music,volume', '<rect x="5" y="2.5" width="14" height="19" rx="3"/><circle cx="12" cy="14.5" r="3.4"/><circle cx="12" cy="7" r="1.4" fill="currentColor" stroke="none"/>', 'pulse');
  ico('battery-charging', 'Battery Charging', 'power,energy,charge,eco', '<rect x="2.5" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3M11 8.5 8.5 12h3L9.5 15.5M14 8.5 12 12h2.5"/>', 'pulse');
  ico('router', 'Router', 'wifi,network,internet,modem', '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M10.5 16.5h.01M17 16.5h1.5M12 13V9M8.5 6.5a5 5 0 0 1 7 0M6 4a8.5 8.5 0 0 1 12 0"/>', 'pulse');

  /* ═════════════════════════════ BUTTONS (+14) ═════════════════════════════ */
  {
    const K = nsk('btn-appstore');
    const body = `<rect x="20" y="17" width="240" height="56" rx="16" fill="#0B0F19"/><path d="M48 36c-2.4 0-4 1.7-4 4.2 0 2.8 1.9 5 4.2 5 1.2 0 2.2-.4 3.4-1.2 1 .8 2 1.2 3.4 1.2 2.2 0 4.2-2.4 4.2-5 0-2.6-1.6-4.2-4-4.2-1.4 0-2.6.6-3.6 1.4-1-.8-2.2-1.4-3.6-1.4Zm.4 1.6c.9 0 1.8.5 2.4 1.2-.8.8-1.6 1.2-2.6 1.2-.9 0-1.8-.6-2.4-1.4.7-.6 1.6-1 2.6-1Zm7 0c1 0 2 .4 2.7 1.1-.7.8-1.6 1.3-2.6 1.3-1 0-1.8-.4-2.4-1.2.6-.7 1.4-1.2 2.3-1.2Z" fill="#fff"/><path d="M50 41c0 1.9 1.2 3.4 3 4-.5 1.2-1.2 2.4-2.4 2.4-1 0-1.4-.6-2.6-.6-1.2 0-1.6.6-2.6.6-1.4 0-2.8-1.8-2.8-4.4 0-2.4 1.4-4 3-4 1 0 1.6.6 2.4.6.6 0 1.4-.6 2.6-.6.4 0 1.6.1 2.4 1.2-2.2 1-2.9 2.9-3 3.8" fill="none"/>` +
      `<path d="M52 35c-1.2.1-2.8.9-3.6 2-.8 1-1.4 2.4-1.2 3.8 1.4.1 2.8-.7 3.6-1.8.8-1 1.3-2.4 1.2-4Z" fill="#fff"/>` +
      T('Download on the', { x: 86, y: 40, size: 10.5, weight: 500, fill: '#CBD5E1' }) + T('App Store', { x: 86, y: 60, size: 20, weight: 800, fill: '#fff' }) +
      `<path class="${K.cls('dl')}" d="M236 46 v14 M230 54 l6 6 l6 -6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'dl', '0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}', { dur: 1.8, ease: 'ease-in-out' });
    B({ id: 'btn-appstore', name: 'Store Button — App Store', desc: 'Black rounded App Store download badge with a white apple-style glyph and bouncing arrow.', tags: ['appstore', 'ios', 'download', 'store', 'dark', 'badge'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-playstore');
    const defs = grad(K, 'tri', [[0, '#22D3EE'], [1, '#34D399'], [1, '#FBBF24']], 'd');
    const body = `<rect x="20" y="17" width="240" height="56" rx="16" fill="#0F172A" stroke="#334155" stroke-width="1.5"/><g class="${K.cls('tri')}" style="transform-box:view-box;transform-origin:54px 45px"><path d="M42 32 L62 45 L42 58 Z" fill="${K.url('tri')}"/><path d="M42 32 L52 45 L42 58 Z" fill="#fff" opacity=".25"/></g>` +
      T('GET IT ON', { x: 84, y: 40, size: 10, weight: 700, fill: '#94A3B8', spacing: 1.2 }) + T('Google Play', { x: 84, y: 61, size: 20, weight: 800, fill: '#fff' }) +
      `<path d="M236 39 l10 6 l-10 6 z" fill="#34D399"/>`;
    const css = anim(K, 'tri', '0%,100%{transform:scale(1)}50%{transform:scale(1.14)}', { dur: 2, ease: 'ease-in-out' });
    B({ id: 'btn-playstore', name: 'Store Button — Google Play', desc: 'Dark rounded Google Play badge with a colorful gradient play triangle that pulses.', tags: ['playstore', 'android', 'download', 'store', 'dark'], body, css, defs });
  }
  {
    const K = nsk('btn-book-demo'), P = pal('indigo');
    const defs = grad(K, 'g', [[0, '#4F46E5'], [1, '#9333EA']], 'h');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="${K.url('g')}"/><circle class="${K.cls('cal')}" cx="54" cy="45" r="15" fill="#fff" opacity=".18"/>` + `<g class="${K.cls('cal')}"><rect x="46" y="36" width="16" height="15" rx="3" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M46 41 h16 M50 34 v4 M58 34 v4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>` +
      T('Book a demo', { x: 152, y: 51, size: 17, weight: 800, fill: '#fff', anchor: 'middle' }) + `<path class="${K.cls('ar')}" d="M222 45 h14 M230 39 l6 6 l-6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'ar', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 1.8, ease: 'ease-in-out' }) + anim(K, 'cal', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.4, ease: 'ease-in-out', origin: '54px 45px' });
    B({ id: 'btn-book-demo', name: 'Button — Book a Demo', desc: 'Indigo-violet gradient pill with a calendar icon and nudging arrow for sales and demo CTAs.', tags: ['demo', 'calendar', 'gradient', 'sales', 'pill'], body, css, defs });
  }
  {
    const K = nsk('btn-start-free');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="#D7FF3F" stroke="#111827" stroke-width="2.6"/><circle cx="54" cy="45" r="15" fill="#111827"/>` + `<path d="M49 38 l12 7 l-12 7 z" fill="#D7FF3F"/>` + T('Start for free', { x: 148, y: 51, size: 17, weight: 800, fill: '#111827', anchor: 'middle' }) + `<path class="${K.cls('sp')}" d="${sparkle(232, 34, 8, 2.2)}" fill="#111827"/>`;
    const css = anim(K, 'sp', '0%,100%{transform:rotate(0deg) scale(.8);opacity:.6}50%{transform:rotate(30deg) scale(1.15);opacity:1}', { dur: 2.2, ease: 'ease-in-out', origin: '232px 34px' });
    B({ id: 'btn-start-free', name: 'Button — Start for Free', desc: 'Lime pill with ink outline, dark play disc and twinkling sparkle for signup CTAs.', tags: ['free', 'signup', 'lime', 'play', 'bold'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-join-waitlist');
    const body = `<rect x="20" y="17" width="240" height="56" rx="16" fill="#111827"/><rect x="26" y="23" width="228" height="44" rx="11" fill="none" stroke="#A78BFA" stroke-width="1.6" stroke-dasharray="5 5"/><circle class="${K.cls('dot')}" cx="56" cy="45" r="8" fill="#A78BFA"/><circle cx="56" cy="45" r="14" fill="none" stroke="#A78BFA" stroke-width="1.6" opacity=".5"/>` + T('Join the waitlist', { x: 152, y: 51, size: 17, weight: 700, fill: '#fff', anchor: 'middle' }) + `<path d="M222 45 h14 M230 39 l6 6 l-6 6" fill="none" stroke="#A78BFA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.35}', { dur: 1.6, ease: 'ease-in-out' });
    B({ id: 'btn-join-waitlist', name: 'Button — Join Waitlist', desc: 'Dark rounded button with dashed violet inner border, pulsing status dot and arrow.', tags: ['waitlist', 'dark', 'violet', 'dashed', 'launch'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-subscribe');
    const defs = grad(K, 'g', [[0, '#FB7185'], [1, '#E11D48']], 'h');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="${K.url('g')}"/><g class="${K.cls('bell')}" style="transform-box:view-box;transform-origin:54px 44px"><path d="M54 31 a10 10 0 0 0-10 10 c0 6-2 8-2 8 h24 s-2-2-2-8a10 10 0 0 0-10-10Z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><path d="M50 52 a4 4 0 0 0 8 0" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></g>` + T('Subscribe', { x: 152, y: 51, size: 17, weight: 800, fill: '#fff', anchor: 'middle' }) + `<circle cx="228" cy="45" r="4" fill="#fff" opacity=".6"/>`;
    const css = anim(K, 'bell', '0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}', { dur: 1.8, ease: 'ease-in-out' });
    B({ id: 'btn-subscribe', name: 'Button — Subscribe', desc: 'Rose gradient pill with a ringing bell icon for newsletters and notifications.', tags: ['subscribe', 'bell', 'newsletter', 'rose', 'gradient'], body, css, defs });
  }
  {
    const K = nsk('btn-contact-sales');
    const body = `<rect x="20" y="18" width="240" height="56" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.4"/><path d="M40 37 h24 a5 5 0 0 1 5 5 v10 a5 5 0 0 1-5 5 H50 l-7 6 v-6 a5 5 0 0 1-3-5 V42 a5 5 0 0 1 5-5Z" fill="#6366F1"/><circle cx="45" cy="47" r="2" fill="#fff"/><circle cx="53" cy="47" r="2" fill="#fff"/><circle cx="61" cy="47" r="2" fill="#fff"/>` + T('Talk to sales', { x: 156, y: 51, size: 17, weight: 700, fill: '#0F172A', anchor: 'middle' }) + `<path d="M224 45 h14 M232 39 l6 6 l-6 6" fill="none" stroke="#6366F1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    B({ id: 'btn-contact-sales', name: 'Button — Talk to Sales', desc: 'Light outlined button with an indigo chat bubble icon for enterprise and sales CTAs.', tags: ['sales', 'contact', 'chat', 'outline', 'light'], body, css: '', defs: '' });
  }
  {
    const K = nsk('btn-explore');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="2.4"/>` + T('Explore features', { x: 130, y: 51, size: 17, weight: 700, fill: '#4C1D95', anchor: 'middle' }) + `<g class="${K.cls('ch')}"><path d="M216 39 l7 6 l-7 6" fill="none" stroke="#6D28D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="234" cy="45" r="13" fill="#6D28D9"/><path d="M229 39 l8 6 l-8 6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css = anim(K, 'ch', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 1.8, ease: 'ease-in-out' });
    B({ id: 'btn-explore', name: 'Button — Explore Features', desc: 'Soft violet pill with double chevrons nudging right.', tags: ['explore', 'violet', 'chevron', 'soft', 'features'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-claim-offer');
    const defs = grad(K, 'g', [[0, '#F59E0B'], [1, '#EA580C']], 'h');
    const body = `<rect x="20" y="17" width="240" height="56" rx="18" fill="${K.url('g')}"/><circle cx="54" cy="45" r="15" fill="#fff" opacity=".2"/><g class="${K.cls('tag')}" style="transform-box:view-box;transform-origin:54px 45px"><path d="M44 36 h14 l8 9 -8 9 H44 Z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><circle cx="50" cy="45" r="2.4" fill="#fff"/></g>` + T('Claim 50% off', { x: 152, y: 51, size: 17, weight: 800, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'tag', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', { dur: 2, ease: 'ease-in-out' });
    B({ id: 'btn-claim-offer', name: 'Button — Claim 50% Off', desc: 'Amber-orange gradient button with a swinging price-tag icon for promos.', tags: ['offer', 'discount', 'tag', 'amber', 'promo'], body, css, defs });
  }
  {
    const K = nsk('btn-view-pricing');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2.4"/><circle cx="54" cy="45" r="15" fill="#10B981"/><path d="M54 35 v20 M59 39.5 c-1.5-1.5-3-2-5-2-2.8 0-5 1.6-5 4s2 3.4 5 3.6c3 .2 5 1.2 5 3.6s-2.2 4-5 4c-2 0-3.8-.7-5.2-2.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` + T('See pricing', { x: 154, y: 51, size: 17, weight: 700, fill: '#065F46', anchor: 'middle' }) + `<path class="${K.cls('b')}" d="M226 38 l6 7 l-6 7" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'b', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.7, ease: 'ease-in-out' });
    B({ id: 'btn-view-pricing', name: 'Button — See Pricing', desc: 'Mint outlined pill with a dollar disc and nudging chevron for pricing links.', tags: ['pricing', 'mint', 'money', 'outline'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-github-star');
    const body = `<rect x="20" y="17" width="240" height="56" rx="16" fill="#111827"/><circle cx="54" cy="45" r="15" fill="#1F2937"/><path d="M54 33c-6.4 0-10.6 4.4-10.6 10 0 4.4 2.8 8 6.6 9.4.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.7 1a9.2 9.2 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.5 4.8.3.3.7 1 .7 2v2.8c0 .3.2.6.7.5a10.5 10.5 0 0 0 6.6-9.4c0-5.6-4.2-10-10.6-10Z" fill="#fff"/>` + T('Star on GitHub', { x: 154, y: 51, size: 17, weight: 800, fill: '#fff', anchor: 'middle' }) + `<path class="${K.cls('st')}" d="${star5(230, 45, 10, 4.4)}" fill="${P => P}"/>`.replace('fill="${P => P}"', 'fill="#FBBF24"');
    const css = anim(K, 'st', '0%,100%{transform:scale(.7) rotate(0deg);opacity:.55}50%{transform:scale(1.15) rotate(18deg);opacity:1}', { dur: 2.2, ease: 'ease-in-out', origin: '230px 45px' });
    B({ id: 'btn-github-star', name: 'Button — Star on GitHub', desc: 'Dark button with a white GitHub mark and twinkling gold star for open-source CTAs.', tags: ['github', 'star', 'open-source', 'dark', 'dev'], body, css, defs: '' });
  }
  {
    const K = nsk('btn-add-to-cart'), P = pal('coral');
    const defs = grad(K, 'g', [[0, '#FB7185'], [1, '#EA580C']], 'h');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="${K.url('g')}"/><g class="${K.cls('cart')}" style="transform-box:view-box;transform-origin:54px 45px"><path d="M40 34 h5 l4 17 h17 l4 -12 H47" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51" cy="57" r="3" fill="#fff"/><circle cx="63" cy="57" r="3" fill="#fff"/></g>` + T('Add to cart', { x: 154, y: 51, size: 17, weight: 800, fill: '#fff', anchor: 'middle' }) + `<circle cx="230" cy="45" r="12" fill="#fff" opacity=".22"/>` + T('2', { x: 230, y: 50, size: 14, weight: 800, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'cart', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.8, ease: 'ease-in-out' });
    B({ id: 'btn-add-to-cart', name: 'Button — Add to Cart (Count)', desc: 'Coral-orange gradient pill with a nudging cart icon and count bubble for e-commerce.', tags: ['cart', 'ecommerce', 'buy', 'coral', 'gradient'], body, css, defs });
  }
  {
    const K = nsk('btn-get-template'), P = pal('sky');
    const defs = grad(K, 'g', [[0, '#0EA5E9'], [1, '#6366F1']], 'h');
    const body = `<rect x="20" y="17" width="240" height="56" rx="18" fill="${K.url('g')}"/><g class="${K.cls('box')}" style="transform-box:view-box;transform-origin:54px 45px"><path d="M42 38 l12 -6 l12 6 v14 l-12 6 l-12 -6 Z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><path d="M42 38 l12 6 l12 -6 M54 44 v14" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></g>` + T('Get the template', { x: 152, y: 51, size: 16.5, weight: 800, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'box', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 2.2, ease: 'ease-in-out' });
    B({ id: 'btn-get-template', name: 'Button — Get the Template', desc: 'Sky-blue to indigo gradient button with a floating 3D cube icon.', tags: ['template', 'download', 'sky', 'gradient', 'cube'], body, css, defs });
  }
  {
    const K = nsk('btn-login');
    const body = `<rect x="20" y="17" width="240" height="56" rx="28" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.4"/><circle cx="54" cy="45" r="15" fill="#F1F5F9"/><rect x="48" y="42" width="12" height="10" rx="2.5" fill="#0F172A"/><path d="M50.5 42 v-3 a3.5 3.5 0 0 1 7 0 v3" fill="none" stroke="#0F172A" stroke-width="2.4"/>` + T('Sign in', { x: 150, y: 51, size: 17, weight: 700, fill: '#0F172A', anchor: 'middle' }) + `<circle class="${K.cls('p')}" cx="230" cy="45" r="5" fill="#22C55E"/>`;
    const css = anim(K, 'p', '0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:.55}', { dur: 1.8, ease: 'ease-in-out', origin: '230px 45px' });
    B({ id: 'btn-login', name: 'Button — Sign In', desc: 'Clean white outlined pill with a lock icon and pulsing green online dot.', tags: ['login', 'signin', 'lock', 'clean', 'light'], body, css, defs: '' });
  }

  /* ═════════════════════════════ LOADERS (+10) ═════════════════════════════ */
  {
    const K = nsk('loader-cube-grid'), P = pal('indigo');
    const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect class="${K.cls('c')}" style="transform-box:fill-box;transform-origin:center;animation-delay:calc(-${(0.12 * (i % 5 + Math.floor(i / 3))).toFixed(2)}s * var(--svg-speed, 1))" x="${26 + (i % 3) * 24}" y="${26 + Math.floor(i / 3) * 24}" width="18" height="18" rx="5" fill="${i === 4 ? P.accent : P.primary}"/>`).join('');
    const css = anim(K, 'c', '0%,100%{transform:scale(.35);opacity:.35}50%{transform:scale(1);opacity:1}', { dur: 1.5, ease: 'ease-in-out' });
    L({ id: 'cube-grid', name: 'Loader — Cube Grid', desc: 'Nine rounded squares rolling through a diagonal wave in indigo and amber.', tags: ['grid', 'squares', 'wave', 'indigo', 'spinner'], body: cells, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-ripple'), P = pal('sky');
    const body = [0, 0.5, 1, 1.5].map((d, i) => `<circle class="${K.cls('r')}" style="transform-box:view-box;transform-origin:60px 60px;animation-delay:calc(-${d}s * var(--svg-speed, 1))" cx="60" cy="60" r="12" fill="none" stroke="${i % 2 ? P.accent : P.primary}" stroke-width="5"/>`).join('') + `<circle cx="60" cy="60" r="9" fill="${P.ink}"/>`;
    const css = anim(K, 'r', '0%{transform:scale(.4);opacity:1}100%{transform:scale(4);opacity:0}', { dur: 2, ease: 'ease-out' });
    L({ id: 'ripple', name: 'Loader — Water Ripple', desc: 'Four staggered concentric rings expanding like water ripples from a dark centre drop.', tags: ['ripple', 'rings', 'water', 'sky', 'calm'], body, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-hourglass'), P = pal('sun');
    const defs = grad(K, 'sand', [[0, '#FBBF24'], [1, '#F97316']], 'v');
    const body = `<rect x="40" y="18" width="40" height="8" rx="4" fill="${P.ink}"/><rect x="40" y="94" width="40" height="8" rx="4" fill="${P.ink}"/><path d="M44 26 c0 20 16 22 16 34 c0 -12 16 -14 16 -34 Z" fill="#fff" stroke="${P.ink}" stroke-width="3.5"/><path d="M44 94 c0 -20 16 -22 16 -34 c0 12 16 14 16 34 Z" fill="#fff" stroke="${P.ink}" stroke-width="3.5"/><g class="${K.cls('top')}" style="transform-box:view-box;transform-origin:60px 46px"><path d="M48 30 h24 c-1 10 -12 14 -12 22 c0 -8 -11 -12 -12 -22Z" fill="${K.url('sand')}"/></g><path class="${K.cls('sand')}" d="M60 56 v0 M60 60 c-7 10 -14 14 -14 26 h28 c0 -12 -7 -16 -14 -26Z" fill="${K.url('sand')}"/><g class="${K.cls('stream')}"><circle cx="60" cy="58" r="2" fill="${P.accent}"/><circle cx="60" cy="68" r="2.4" fill="${P.accent}"/></g>`;
    const css = anim(K, 'top', '0%,100%{transform:scaleY(1)}50%{transform:scaleY(.55)}', { dur: 2.4, ease: 'ease-in-out' }) + anim(K, 'sand', '0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1)}', { dur: 2.4, ease: 'ease-in-out', origin: '60px 90px' }) + anim(K, 'stream', '0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(14px);opacity:0}', { dur: 1.2, ease: 'ease-in' });
    L({ id: 'hourglass', name: 'Loader — Hourglass', desc: 'Amber sand trickling through an outlined hourglass with a pulsing top bulb.', tags: ['hourglass', 'time', 'wait', 'amber', 'playful'], body, css, defs, w: 120, h: 120 });
  }
  {
    const K = nsk('loader-battery'), P = pal('mint');
    const body = `<rect x="22" y="38" width="66" height="44" rx="10" fill="none" stroke="${P.ink}" stroke-width="4"/><rect x="90" y="50" width="8" height="20" rx="4" fill="${P.ink}"/>` + [0, 1, 2].map((i) => `<rect class="${K.cls('b')}" style="animation-delay:calc(-${i * 0.45}s * var(--svg-speed, 1))" x="${30 + i * 18}" y="46" width="14" height="28" rx="4" fill="${i === 2 ? P.accent : P.primary}"/>`).join('') + `<path class="${K.cls('bolt')}" d="M62 28 l-9 12 h7 l-3 12 l11 -15 h-8 z" fill="${P.accent}"/>`;
    const css = anim(K, 'b', '0%,100%{opacity:.25}50%{opacity:1}', { dur: 1.8, ease: 'ease-in-out' }) + anim(K, 'bolt', '0%,100%{transform:translateY(0);opacity:.7}50%{transform:translateY(-4px);opacity:1}', { dur: 1.2, ease: 'ease-in-out' });
    L({ id: 'battery', name: 'Loader — Charging Battery', desc: 'Outlined battery filling up with three staggered mint cells and a floating lightning bolt.', tags: ['battery', 'charging', 'power', 'mint', 'energy'], body, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-prism'), P = pal('grape');
    const defs = grad(K, 'g', [[0, '#22D3EE'], [0.5, '#A855F7'], [1, '#F472B6']], 'd');
    const body = `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:64px 64px"><path d="M64 20 L104 90 H24 Z" fill="none" stroke="${K.url('g')}" stroke-width="8" stroke-linejoin="round" stroke-dasharray="230" stroke-dashoffset="0" class="${K.cls('dash')}"/><path d="M64 42 L86 80 H42 Z" fill="${K.url('g')}" opacity=".35"/></g><circle class="${K.cls('dot')}" cx="64" cy="64" r="5" fill="${P.accent}"/>`;
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 3.4, ease: 'linear' }) + anim(K, 'dash', '0%,100%{stroke-dashoffset:0}50%{stroke-dashoffset:120}', { dur: 2, ease: 'ease-in-out' }) + anim(K, 'dot', '0%,100%{transform:scale(.8);opacity:.6}50%{transform:scale(1.5);opacity:1}', { dur: 1.6, ease: 'ease-in-out', origin: '64px 64px' });
    L({ id: 'prism', name: 'Loader — Gradient Prism', desc: 'Rotating triangle prism with cyan-violet-pink gradient stroke and breathing centre dot.', tags: ['prism', 'triangle', 'gradient', 'purple', 'modern'], body, css, defs, w: 128, h: 128 });
  }
  {
    const K = nsk('loader-compass'), P = pal('coral');
    const body = `<circle cx="60" cy="60" r="44" fill="none" stroke="${P.secondary}" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><circle cx="60" cy="60" r="34" fill="none" stroke="${P.ink}" stroke-width="4"/><g class="${K.cls('needle')}" style="transform-box:view-box;transform-origin:60px 60px"><path d="M60 28 L68 60 L60 92 L52 60 Z" fill="${P.primary}"/><path d="M60 60 L68 60 L60 92 L52 60 Z" fill="${P.ink}"/></g><circle cx="60" cy="60" r="7" fill="#fff" stroke="${P.ink}" stroke-width="4"/>`;
    const css = anim(K, 'needle', '0%,100%{transform:rotate(-35deg)}50%{transform:rotate(215deg)}', { dur: 2.6, ease: 'ease-in-out' });
    L({ id: 'compass', name: 'Loader — Compass Needle', desc: 'Two-tone compass needle searching back and forth inside a ticked ring.', tags: ['compass', 'needle', 'explore', 'coral', 'search'], body, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-planet'), P = pal('sky');
    const defs = grad(K, 'p', [[0, '#7DD3FC'], [1, '#6366F1']], 'd');
    const body = `<circle class="${K.cls('core')}" cx="64" cy="64" r="22" fill="${K.url('p')}"/><ellipse cx="64" cy="64" rx="52" ry="17" fill="none" stroke="${P.accent}" stroke-width="5" transform="rotate(-24 64 64)"/><g class="${K.cls('orb')}" style="transform-box:view-box;transform-origin:64px 64px"><circle cx="112" cy="42" r="7" fill="${P.ink}"/></g><circle cx="30" cy="86" r="4" fill="${P.primary}"/><circle cx="98" cy="96" r="3" fill="${P.secondary}"/>`;
    const css = anim(K, 'orb', 'to{transform:rotate(360deg)}', { dur: 4, ease: 'linear' }) + anim(K, 'core', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.4, ease: 'ease-in-out', origin: '64px 64px' });
    L({ id: 'planet', name: 'Loader — Orbiting Planet', desc: 'Blue-violet planet with a tilted amber ring and a small moon orbiting around it.', tags: ['planet', 'space', 'orbit', 'sky', 'cosmic'], body, css, defs, w: 128, h: 128 });
  }
  {
    const K = nsk('loader-cloud-sync'), P = pal('slate');
    const body = `<path d="M38 78 a18 18 0 0 1 3 -35 a24 24 0 0 1 46 -3 a16 16 0 0 1 7 30 Z" fill="${P.surface}"/><path d="M38 78 a18 18 0 0 1 3 -35 a24 24 0 0 1 46 -3 a16 16 0 0 1 7 30" fill="none" stroke="${P.primary}" stroke-width="5" stroke-linecap="round"/><g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:150px 0px"><path class="${K.cls('ar')}" d="M52 84 a20 20 0 0 0 34 8 M86 80 a20 20 0 0 0 -34 -8" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/></g><path d="M78 82 l8 10 l-12 0" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 74 l-8 -10 l12 0" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'ar', '0%,100%{stroke-dasharray:60 30}50%{stroke-dasharray:30 60}', { dur: 1.8, ease: 'ease-in-out' });
    L({ id: 'cloud-sync', name: 'Loader — Cloud Sync', desc: 'Outlined cloud with paired sync arrows pulsing beneath it for upload and backup states.', tags: ['cloud', 'sync', 'upload', 'slate', 'backup'], body, css, defs: '', w: 140, h: 110 });
  }
  {
    const K = nsk('loader-stepping-bars'), P = pal('grape');
    const body = [0, 1, 2, 3, 4].map((i) => `<rect class="${K.cls('b')}" style="animation-delay:calc(-${i * 0.16}s * var(--svg-speed, 1))" x="${26 + i * 18}" y="${64 - (i + 1) * 8}" width="12" height="${(i + 1) * 16}" rx="6" fill="${i % 2 ? P.accent : P.primary}"/>`).join('') + `<path d="M20 92 H116" stroke="${P.secondary}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    const css = anim(K, 'b', '0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}', { dur: 1.4, ease: 'ease-in-out', origin: '64px 92px' });
    L({ id: 'stepping-bars', name: 'Loader — Stepping Bars', desc: 'Five ascending bars growing in a staircase pattern, alternating violet and amber.', tags: ['bars', 'steps', 'growth', 'purple', 'equalizer'], body, css, defs: '', w: 136, h: 112 });
  }
  {
    const K = nsk('loader-globe-spin'), P = pal('mint');
    const body = `<circle cx="60" cy="60" r="40" fill="${P.surface}" stroke="${P.primary}" stroke-width="4"/><ellipse class="${K.cls('m')}" style="transform-box:view-box;transform-origin:60px 60px" cx="60" cy="60" rx="16" ry="40" fill="none" stroke="${P.primary}" stroke-width="3.5"/><path d="M22 48 h76 M22 72 h76" stroke="${P.primary}" stroke-width="3.5" stroke-linecap="round"/><g class="${K.cls('s')}" style="transform-box:view-box;transform-origin:60px 60px"><ellipse cx="60" cy="60" rx="16" ry="40" fill="none" stroke="${P.accent}" stroke-width="3.5" stroke-dasharray="40 160" stroke-linecap="round"/></g><circle class="${K.cls('d')}" cx="60" cy="20" r="6" fill="${P.accent}"/>`;
    const css = anim(K, 's', 'to{transform:rotate(360deg)}', { dur: 2.4, ease: 'linear' }) + anim(K, 'm', '0%,100%{transform:scaleX(1)}50%{transform:scaleX(.35)}', { dur: 2.4, ease: 'ease-in-out' }) + anim(K, 'd', 'to{transform:rotate(360deg)}', { dur: 2.4, ease: 'linear', origin: '60px 60px' });
    L({ id: 'globe-spin', name: 'Loader — Spinning Globe', desc: 'Mint outlined globe with a swooping meridian highlight and orbiting satellite dot.', tags: ['globe', 'world', 'spin', 'mint', 'travel'], body, css, defs: '', w: 120, h: 120 });
  }

  /* ═════════════════════════════ BADGES (+12) ═════════════════════════════ */
  const pill = (slug, label, c1, c2, textCol, iconFn, dark) => {
    const K = nsk(`badge-pill-${slug}`), defs = grad(K, 'g', [[0, c1], [1, c2]], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#020617', opacity: 0.26 }) + grad(K, 'gl', [[0, '#fff', 0], [0.5, '#fff', 0.5], [1, '#fff', 0]], 'h') + `<clipPath id="${K.id('c')}"><rect x="14" y="22" width="132" height="44" rx="22"/></clipPath>`;
    const tx = iconFn ? 100 : 80;
    const body = `<g filter="${K.url('sh')}"><rect x="14" y="22" width="132" height="44" rx="22" fill="${K.url('g')}"/></g><g clip-path="${K.url('c')}"><rect class="${K.cls('shine')}" x="-30" y="14" width="24" height="60" fill="${K.url('gl')}" transform="skewX(-20)"/></g>` + (iconFn ? iconFn(K) : '') + T(label, { x: tx, y: 49.5, size: 15, weight: 800, fill: textCol, anchor: 'middle', spacing: 2 }) + (dark ? '' : `<rect x="19" y="27" width="122" height="34" rx="17" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/>`);
    const css = anim(K, 'shine', '0%{transform:translateX(0px) skewX(-20deg)}60%,100%{transform:translateX(240px) skewX(-20deg)}', { dur: 3.2, ease: 'ease-in-out' });
    G({ id: `pill-${slug}`, name: `Pill Badge — ${label}`, desc: `Compact pill badge reading “${label}” with a glossy shine sweep.`, tags: ['pill', 'badge', slug, 'label'], body, css, defs, w: 160, h: 88 });
  };
  pill('new', 'NEW', '#6366F1', '#A855F7', '#fff', (K) => `<path d="${sparkle(38, 44, 8, 2.2)}" fill="#FDE047"/>`, false);
  pill('hot', 'HOT', '#FB7185', '#F97316', '#fff', (K) => `<path class="${K.cls('fl')}" d="M38 34 c6 6 8 10 4 16 c-2 3 -7 3 -9 0 c-3 -5 0 -9 3 -12 c0 4 1 5 2 6 c0 -4 0 -7 0 -10 Z" fill="#fff"/>`, false);
  pill('beta', 'BETA', '#0EA5E9', '#22D3EE', '#082F49', null, false);
  pill('pro', 'PRO', '#111827', '#374151', '#FDE047', (K) => `<path d="${star5(38, 44, 9, 4)}" fill="#FDE047"/>`, true);
  pill('free', 'FREE', '#D7FF3F', '#86EFAC', '#14532D', null, false);
  pill('live', 'LIVE', '#EF4444', '#F43F5E', '#fff', (K) => `<circle class="${K.cls('dot')}" cx="36" cy="44" r="4.5" fill="#fff"/>`, false);
  {
    const K = nsk('badge-verified'), P = pal('sky');
    const defs = grad(K, 's', [[0, '#38BDF8'], [1, '#2563EB']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#0C4A6E', opacity: 0.3 });
    const body = `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:90px 88px"><g filter="${K.url('sh')}"><path d="M90 16 l17 10 20 -2 6 19 17 11 -8 18 4 20 -19 8 -11 17 -20 -6 -19 9 -12 -16 -19 -8 5 -20 -9 -18 17 -11 5 -20 21 1 Z" fill="${K.url('s')}"/></g><circle cx="90" cy="88" r="40" fill="#fff"/><path class="${K.cls('tick')}" d="M72 88 l12 12 l25 -27" fill="none" stroke="#2563EB" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>` + T('VERIFIED', { x: 90, y: 164, size: 12, weight: 800, fill: '#1D4ED8', anchor: 'middle', spacing: 2 });
    const css = anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.6, ease: 'ease-in-out' }) + anim(K, 'tick', '0%,100%{transform:scale(1)}45%{transform:scale(1.14)}', { dur: 2.6, ease: 'ease-in-out', origin: '92px 88px' });
    G({ id: 'badge-verified', name: 'Seal — Verified', desc: 'Blue scalloped verification seal with a white disc and bold check mark.', tags: ['verified', 'seal', 'check', 'trust', 'blue'], body, css, defs, w: 180, h: 180 });
  }
  {
    const K = nsk('badge-guarantee'), P = pal('mint');
    const defs = grad(K, 'r', [[0, '#10B981'], [1, '#0F766E']], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#134E4A', opacity: 0.28 });
    const body = `<g filter="${K.url('sh')}"><path d="M36 28 H16 L26 48 L16 68 H36 Z" fill="#065F46"/><path d="M224 28 H244 L234 48 L244 68 H224 Z" fill="#065F46"/><path d="M36 68 v12 l20 -12 z" fill="#064E3B"/><path d="M224 68 v12 l-20 -12 z" fill="#064E3B"/><rect x="36" y="28" width="188" height="40" fill="${K.url('r')}"/><rect x="46" y="36" width="168" height="24" rx="12" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="4 4"/></g><path d="M62 48 l7 7 l13 -14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T('30-DAY GUARANTEE', { x: 140, y: 53, size: 13, weight: 800, fill: '#fff', anchor: 'middle', spacing: 1.4 }) + `<path class="${K.cls('tw')}" d="${sparkle(232, 24, 8, 2.2)}" fill="#FBBF24"/>`;
    const css = anim(K, 'tw', '0%,100%{transform:scale(.6);opacity:.4}50%{transform:scale(1.15);opacity:1}', { dur: 2.2, ease: 'ease-in-out', origin: '232px 24px' });
    G({ id: 'badge-guarantee', name: 'Ribbon — 30-Day Guarantee', desc: 'Emerald folded ribbon with check mark reading “30-DAY GUARANTEE”.', tags: ['guarantee', 'ribbon', 'refund', 'trust', 'green'], body, css, defs, w: 260, h: 96 });
  }
  {
    const K = nsk('badge-launch'), P = pal('sun');
    const defs = grad(K, 'b', [[0, '#F97316'], [1, '#FBBF24']], 'h') + grad(K, 'in', [[0, '#1C1917'], [1, '#374151']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#7C2D12', opacity: 0.3 });
    const rays = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => `<rect x="98" y="6" width="4" height="14" rx="2" fill="${P.primary}" transform="rotate(${a} 100 62)"/>`).join('');
    const body = `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:100px 62px">${rays}<g filter="${K.url('sh')}"><rect x="52" y="34" width="96" height="56" rx="16" fill="${K.url('b')}"/></g></g><rect x="58" y="40" width="84" height="44" rx="11" fill="${K.url('in')}"/>` + T('LAUNCH', { x: 100, y: 59, size: 15, weight: 900, fill: '#FDE047', anchor: 'middle', spacing: 1.8 }) + T('DAY', { x: 100, y: 75, size: 11, weight: 800, fill: '#fff', anchor: 'middle', spacing: 3 });
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 22, ease: 'linear' });
    G({ id: 'badge-launch', name: 'Badge — Launch Day', desc: 'Dark pill with amber-gradient rim and rotating sunburst rays announcing Launch Day.', tags: ['launch', 'badge', 'sunburst', 'amber', 'startup'], body, css, defs, w: 200, h: 124 });
  }
  {
    const K = nsk('badge-trending'), P = pal('coral');
    const body = `<rect x="14" y="22" width="172" height="44" rx="22" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="2.4"/><circle cx="42" cy="44" r="17" fill="#FB7185"/><path class="${K.cls('ar')}" d="M34 50 l8 -8 l5 4 l8 -9 M48 37 h7 v7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + T('TRENDING', { x: 116, y: 49.5, size: 15, weight: 800, fill: '#9F1239', anchor: 'middle', spacing: 1.6 });
    const css = anim(K, 'ar', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 1.8, ease: 'ease-in-out' });
    G({ id: 'badge-trending', name: 'Tag — Trending', desc: 'Soft rose pill with a coral arrow disc and TRENDING label.', tags: ['trending', 'tag', 'rose', 'growth', 'pill'], body, css, defs: '', w: 200, h: 88 });
  }
  {
    const K = nsk('badge-top-rated'), P = pal('sun');
    const defs = grad(K, 'r', [[0, '#F59E0B'], [1, '#EA580C']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#78350F', opacity: 0.3 });
    const stars = [0, 1, 2, 3, 4].map((i) => `<path class="${K.cls('st')}" style="animation-delay:calc(-${i * 0.18}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" d="${star5(58 + i * 21, 66, 8.5, 3.8)}" fill="#fff"/>`).join('');
    const body = `<g filter="${K.url('sh')}"><rect x="26" y="22" width="148" height="84" rx="22" fill="${K.url('r')}"/></g><rect x="32" y="28" width="136" height="72" rx="17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>` + stars + T('TOP RATED', { x: 100, y: 92, size: 12.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2.6 });
    const css = anim(K, 'st', '0%,100%{transform:scale(.82) rotate(0deg);opacity:.6}50%{transform:scale(1.12) rotate(10deg);opacity:1}', { dur: 2.4, ease: 'ease-in-out' });
    G({ id: 'badge-top-rated', name: 'Badge — Top Rated', desc: 'Warm orange rounded badge with five twinkling stars and TOP RATED lettering.', tags: ['top-rated', 'stars', 'rating', 'amber', 'review'], body, css, defs, w: 200, h: 124 });
  }
  {
    const K = nsk('badge-award-2026'), P = pal('grape');
    const defs = grad(K, 'm', [[0, '#FDE047'], [1, '#F59E0B']], 'd') + grad(K, 'c', [[0, '#1E1B4B'], [1, '#312E81']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#1E1B4B', opacity: 0.3 });
    const body = `<g filter="${K.url('sh')}"><path d="M64 12 h72 l-18 24 h-36 Z" fill="#4C1D95"/><circle cx="100" cy="70" r="52" fill="${K.url('m')}"/></g><circle cx="100" cy="70" r="42" fill="${K.url('c')}"/><circle cx="100" cy="70" r="36" fill="none" stroke="#FDE047" stroke-width="1.8" stroke-dasharray="3 4"/>` + `<path d="${star5(100, 60, 15, 6.5)}" fill="#FDE047"/>` + T('2026', { x: 100, y: 90, size: 15, weight: 900, fill: '#fff', anchor: 'middle', spacing: 2 }) + T('AWARD WINNER', { x: 100, y: 106, size: 7.6, weight: 800, fill: '#FDE047', anchor: 'middle', spacing: 1.2 });
    G({ id: 'badge-award-2026', name: 'Medal — Award Winner 2026', desc: 'Gold medal with deep indigo centre, star and “AWARD WINNER 2026” lettering.', tags: ['award', 'medal', '2026', 'gold', 'winner'], body, css: '', defs, w: 200, h: 134 });
  }

  /* ═════════════════════════════ DECOR (+12) ═════════════════════════════ */
  {
    const K = nsk('decor-grid-dots'), P = pal('indigo');
    let dots = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      const hl = (r + c) % 4 === 0;
      dots += `<circle class="${K.cls('d')}" style="animation-delay:calc(-${(((r * 3 + c * 2) % 8) * 0.35).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" cx="${30 + c * 36}" cy="${28 + r * 26}" r="${hl ? 5 : 3.4}" fill="${hl ? P.primary : P.secondary}"/>`;
    }
    const css = anim(K, 'd', '0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.35);opacity:1}', { dur: 3, ease: 'ease-in-out' });
    D({ id: 'grid-dots', name: 'Pattern — Pulsing Dot Grid', desc: 'Animated dot grid with dots gently pulsing in a diagonal wave.', tags: ['pattern', 'dots', 'grid', 'background', 'indigo'], body: `<rect width="340" height="150" rx="20" fill="${P.surface}"/>${dots}`, css, defs: '', w: 340, h: 150 });
  }
  {
    const K = nsk('decor-wave-layers'), P = pal('sky');
    const defs = grad(K, 'a', [[0, '#38BDF8'], [1, '#818CF8']], 'h') + grad(K, 'b', [[0, '#6366F1'], [1, '#C084FC']], 'h');
    const body = `<g class="${K.cls('w1')}"><path d="M0 70 C 90 30 170 100 260 66 C 350 32 430 96 520 62 C 610 30 690 90 780 58 C 850 36 910 70 960 54 V150 H0 Z" fill="${K.url('b')}" opacity=".45"/></g><g class="${K.cls('w2')}"><path d="M0 92 C 100 62 180 116 290 88 C 400 60 480 110 590 84 C 700 58 780 108 890 84 C 925 76 945 84 960 78 V150 H0 Z" fill="${K.url('a')}" opacity=".9"/></g>`;
    const css = anim(K, 'w1', 'to{transform:translateX(-480px)}', { dur: 14, ease: 'linear' }) + anim(K, 'w2', 'to{transform:translateX(-480px)}', { dur: 9, ease: 'linear' });
    D({ id: 'wave-sky', name: 'Wave Divider — Sky Layers', desc: 'Two sky-blue and violet wave layers scrolling at different speeds.', tags: ['wave', 'divider', 'sky', 'layers', 'blue'], body, css, defs, w: 960, h: 150 });
  }
  {
    const K = nsk('decor-orbs-gradient'), P = pal('grape');
    const defs = grad(K, 'o1', [[0, '#F472B6'], [1, '#8B5CF6']], 'd') + grad(K, 'o2', [[0, '#22D3EE'], [1, '#6366F1']], 'd') + grad(K, 'o3', [[0, '#FDE047'], [1, '#FB7185']], 'd');
    const body = `<g class="${K.cls('f1')}"><circle cx="110" cy="120" r="76" fill="${K.url('o1')}" opacity=".9"/><circle cx="96" cy="98" r="26" fill="#fff" opacity=".28"/></g><g class="${K.cls('f2')}"><circle cx="230" cy="84" r="52" fill="${K.url('o2')}" opacity=".9"/><circle cx="218" cy="68" r="16" fill="#fff" opacity=".3"/></g><g class="${K.cls('f3')}"><circle cx="300" cy="170" r="40" fill="${K.url('o3')}" opacity=".95"/><circle cx="290" cy="158" r="12" fill="#fff" opacity=".35"/></g><circle class="${K.cls('tw')}" cx="170" cy="42" r="5" fill="#fff" opacity=".8"/>`;
    const css = anim(K, 'f1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(14px,-12px)}', { dur: 6, ease: 'ease-in-out' }) + anim(K, 'f2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-16px,12px)}', { dur: 7, ease: 'ease-in-out' }) + anim(K, 'f3', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-10px,-14px)}', { dur: 5.4, ease: 'ease-in-out' }) + anim(K, 'tw', '0%,100%{transform:scale(.5);opacity:.3}50%{transform:scale(1.4);opacity:1}', { dur: 2.6, ease: 'ease-in-out', origin: '170px 42px' });
    D({ id: 'orbs-gradient', name: 'Floating Orbs — Gradient Trio', desc: 'Three glossy gradient orbs drifting slowly on a transparent background for hero sections.', tags: ['orbs', 'gradient', 'floating', 'hero', 'purple'], body, css, defs, w: 360, h: 240 });
  }
  {
    const K = nsk('decor-sun-rays'), P = pal('sun');
    const defs = grad(K, 'sun', [[0, '#FDE047'], [1, '#F97316']], 'd');
    let rays = '';
    for (let i = 0; i < 16; i++) rays += `<g class="${K.cls('r')}" style="transform-box:view-box;transform-origin:120px 120px;animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1))"><path d="M120 14 L128 74 H112 Z" fill="${P.primary}" opacity=".8" transform="rotate(${i * 22.5} 120 120)"/></g>`;
    const body = `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:120px 120px">${rays}</g><circle class="${K.cls('pulse')}" cx="120" cy="120" r="52" fill="${K.url('sun')}"/><circle cx="104" cy="108" r="10" fill="#fff" opacity=".35"/>`;
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 24, ease: 'linear' }) + anim(K, 'r', '0%,100%{opacity:.4}50%{opacity:1}', { dur: 2.4, ease: 'ease-in-out' }) + anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.07)}', { dur: 3, ease: 'ease-in-out', origin: '120px 120px' });
    D({ id: 'sun-rays', name: 'Sunburst — Rotating Rays', desc: 'Warm gradient sun with sixteen rotating rays that pulse in sequence.', tags: ['sun', 'rays', 'burst', 'warm', 'summer'], body, css, defs, w: 240, h: 240 });
  }
  {
    const K = nsk('decor-mesh-blob'), P = pal('coral');
    const defs = `<filter id="${K.id('bl')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter>` + grad(K, 'bg', [[0, '#FFF7ED'], [1, '#FFE4E6']], 'd');
    const body = `<rect width="360" height="240" rx="24" fill="${K.url('bg')}"/><g filter="${K.url('bl')}"><circle class="${K.cls('a')}" cx="100" cy="100" r="86" fill="#FDBA74" opacity=".85"/><circle class="${K.cls('b')}" cx="250" cy="140" r="92" fill="#FB7185" opacity=".75"/><circle class="${K.cls('c')}" cx="190" cy="60" r="70" fill="#C084FC" opacity=".7"/></g>`;
    const css = anim(K, 'a', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(34px,-18px)}', { dur: 9, ease: 'ease-in-out' }) + anim(K, 'b', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-30px,-20px)}', { dur: 11, ease: 'ease-in-out' }) + anim(K, 'c', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(18px,26px)}', { dur: 8, ease: 'ease-in-out' });
    D({ id: 'mesh-blob', name: 'Mesh Gradient — Warm Blob', desc: 'Soft drifting mesh gradient of peach, coral and lilac blobs inside a rounded card.', tags: ['mesh', 'gradient', 'blob', 'warm', 'hero'], body, css, defs, w: 360, h: 240 });
  }
  {
    const K = nsk('decor-divider-arrow'), P = pal('mint');
    const defs = grad(K, 'g', [[0, '#34D399', 0], [0.5, '#0EA5E9', 1], [1, '#6366F1', 0]], 'h');
    const body = `<rect x="20" y="30" width="150" height="3" rx="1.5" fill="${K.url('g')}"/><rect x="270" y="30" width="150" height="3" rx="1.5" fill="${K.url('g')}" transform="rotate(180 345 31.5)"/><circle class="${K.cls('p')}" cx="220" cy="31.5" r="22" fill="${P.surface}" stroke="#34D399" stroke-width="2"/><path class="${K.cls('ar')}" d="M212 31.5 h16 M221 24 l8 7.5 l-8 7.5" fill="none" stroke="#0EA5E9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'ar', '0%,100%{transform:translateX(-3px)}50%{transform:translateX(3px)}', { dur: 1.8, ease: 'ease-in-out' }) + anim(K, 'p', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out', origin: '220px 31.5px' });
    D({ id: 'divider-medallion', name: 'Divider — Arrow Medallion', desc: 'Fading teal-to-indigo rules meeting a round arrow medallion for section breaks.', tags: ['divider', 'arrow', 'separator', 'teal', 'line'], body, css, defs, w: 440, h: 62 });
  }
  {
    const K = nsk('decor-pattern-circuit'), P = pal('mint');
    let lines = '', pins = '';
    const paths = ['M20 30 H90 V70 H150 V40 H230 V90 H300', 'M20 110 H70 V80', 'M150 70 V120 H220 V140 H300', 'M40 150 V110 H90', 'M230 40 V20 H280'];
    paths.forEach((d, i) => { lines += `<path class="${K.cls('l')}" style="animation-delay:calc(-${i * 0.5}s * var(--svg-speed, 1))" d="${d}" fill="none" stroke="${i % 2 ? P.accent : P.primary}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 10"/>`; });
    const pts = [[20, 30], [90, 70], [150, 40], [230, 90], [300, 90], [70, 80], [220, 140], [90, 110], [280, 20]];
    pts.forEach(([x, y], i) => { pins += `<circle class="${K.cls('p')}" style="animation-delay:calc(-${i * 0.3}s * var(--svg-speed, 1))" cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${P.ink}" stroke-width="3"/>`; });
    const css = anim(K, 'l', 'to{stroke-dashoffset:-72}', { dur: 2.6, ease: 'linear' }) + anim(K, 'p', '0%,100%{opacity:.5}50%{opacity:1}', { dur: 2.4, ease: 'ease-in-out' });
    D({ id: 'pattern-circuit', name: 'Pattern — Circuit Board', desc: 'Animated circuit traces with marching dashes and glowing teal nodes on white.', tags: ['pattern', 'circuit', 'tech', 'teal', 'board'], body: `<rect width="320" height="160" rx="20" fill="#F0FDFA"/>${lines}${pins}`, css, defs: '', w: 320, h: 160 });
  }
  {
    const K = nsk('decor-pattern-bubbles'), P = pal('candy');
    const cols = ['#F472B6', '#A855F7', '#38BDF8', '#34D399', '#FBBF24'];
    let bub = '';
    for (let i = 0; i < 14; i++) { const x = 22 + ((i * 47) % 300), r = 8 + (i % 4) * 6, c = cols[i % cols.length]; bub += `<circle class="${K.cls('b')}" style="animation-delay:calc(-${((i * 0.37) % 3).toFixed(2)}s * var(--svg-speed, 1))" cx="${x}" cy="${40 + ((i * 53) % 110)}" r="${r}" fill="${c}" opacity=".85"/>`; }
    const css = anim(K, 'b', '0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}', { dur: 3.2, ease: 'ease-in-out' });
    D({ id: 'pattern-bubbles', name: 'Pattern — Candy Bubbles', desc: 'Playful floating pastel bubbles in pink, violet, sky, mint and amber.', tags: ['pattern', 'bubbles', 'candy', 'pastel', 'floating'], body: `<rect width="340" height="190" rx="22" fill="#FFF7FB"/>${bub}`, css, defs: '', w: 340, h: 190 });
  }
  {
    const K = nsk('decor-sparkle-field'), P = pal('indigo');
    let sp = '';
    for (let i = 0; i < 12; i++) { const x = 24 + ((i * 61) % 430), y = 26 + ((i * 43) % 200), r = 6 + (i % 3) * 4; sp += `<g class="${K.cls('s')}" style="animation-delay:calc(-${((i * 0.31) % 2.6).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center"><path d="${sparkle(x, y, r, r * 0.26)}" fill="${['#fff', '#C7D2FE', '#FDE68A', '#F9A8D4'][i % 4]}"/></g>`; }
    const defs = grad(K, 'bg', [[0, '#0F172A'], [0.6, '#1E1B4B'], [1, '#312E81']], 'd') + `<clipPath id="${K.id('c')}"><rect width="480" height="260" rx="24"/></clipPath>`;
    const body = `<g clip-path="${K.url('c')}"><rect width="480" height="260" fill="${K.url('bg')}"/><circle cx="90" cy="210" r="130" fill="#4338CA" opacity=".35"/><circle cx="400" cy="60" r="120" fill="#0E7490" opacity=".3"/>${sp}</g>`;
    D({ id: 'sparkle-field', name: 'Hero Background — Sparkle Field', desc: 'Deep indigo hero panel with drifting glow circles and twelve twinkling multi-colour sparkles.', tags: ['hero', 'background', 'sparkles', 'dark', 'indigo'], body, css: anim(K, 's', '0%,100%{transform:scale(.5) rotate(0deg);opacity:.35}50%{transform:scale(1.15) rotate(20deg);opacity:1}', { dur: 2.8, ease: 'ease-in-out' }), defs, w: 480, h: 260 });
  }
  {
    const K = nsk('decor-blob-morph-2'), P = pal('mint');
    const defs = grad(K, 'g', [[0, '#6EE7B7'], [1, '#38BDF8']], 'd') + softShadow(K, 'sh', { dy: 12, blur: 16, color: '#0F766E', opacity: 0.22 });
    const body = `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:150px 130px"><g filter="${K.url('sh')}"><path d="${blobPath(150, 130, [112, 96, 108, 116, 92, 104])}" fill="${K.url('g')}"/></g></g><path class="${K.cls('hi')}" d="M86 108 C 92 78 122 64 146 62 C 124 74 108 90 102 116 C 100 128 84 122 86 108 Z" fill="#fff" opacity=".38"/><circle class="${K.cls('orb')}" cx="256" cy="60" r="16" fill="#FDE68A"/><circle cx="46" cy="212" r="11" fill="#F9A8D4"/>`;
    const css = anim(K, 'wob', '0%,100%{transform:rotate(-7deg) scale(1)}50%{transform:rotate(7deg) scale(1.05)}', { dur: 7, ease: 'ease-in-out' }) + anim(K, 'orb', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-14px,14px)}', { dur: 4.4, ease: 'ease-in-out' }) + anim(K, 'hi', '0%,100%{opacity:.22}50%{opacity:.5}', { dur: 3.4, ease: 'ease-in-out' });
    D({ id: 'blob-morph-2', name: 'Morphing Blob — Mint Splash', desc: 'Organic mint-to-sky gradient blob that sways like liquid with a floating amber droplet.', tags: ['blob', 'mint', 'gradient', 'organic', 'hero'], body, css, defs, w: 300, h: 260 });
  }

  {
    const K = nsk('decor-aurora-ribbon'), P = pal('grape');
    const defs = grad(K, 'a', [[0, '#22D3EE'], [1, '#6366F1']], 'v') + grad(K, 'b', [[0, '#A855F7'], [1, '#F472B6']], 'v') + grad(K, 'c', [[0, '#34D399'], [1, '#22D3EE']], 'v') + `<filter id="${K.id('bl')}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="18"/></filter>`;
    const body = `<rect width="480" height="220" rx="26" fill="#0B1026"/><g filter="${K.url('bl')}" opacity=".85"><g class="${K.cls('a')}"><path d="M40 190 C 110 120 150 90 200 40" fill="none" stroke="${K.url('a')}" stroke-width="34" stroke-linecap="round"/></g><g class="${K.cls('b')}"><path d="M170 196 C 230 126 250 92 300 44" fill="none" stroke="${K.url('b')}" stroke-width="34" stroke-linecap="round"/></g><g class="${K.cls('c')}"><path d="M300 196 C 360 126 380 92 440 44" fill="none" stroke="${K.url('c')}" stroke-width="34" stroke-linecap="round"/></g></g><path class="${K.cls('a')}" d="M40 190 C 110 120 150 90 200 40" fill="none" stroke="${K.url('a')}" stroke-width="10" stroke-linecap="round"/><path class="${K.cls('b')}" d="M170 196 C 230 126 250 92 300 44" fill="none" stroke="${K.url('b')}" stroke-width="10" stroke-linecap="round"/><path class="${K.cls('c')}" d="M300 196 C 360 126 380 92 440 44" fill="none" stroke="${K.url('c')}" stroke-width="10" stroke-linecap="round"/><path class="${K.cls('tw')}" d="${sparkle(400, 150, 10, 2.6)}" fill="#FDE68A"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(80, 56, 8, 2.2)}" fill="#fff"/>`;
    const css = anim(K, 'a', '0%,100%{transform:translateX(-10px)}50%{transform:translateX(12px)}', { dur: 6, ease: 'ease-in-out' }) + anim(K, 'b', '0%,100%{transform:translateX(10px)}50%{transform:translateX(-12px)}', { dur: 7, ease: 'ease-in-out' }) + anim(K, 'c', '0%,100%{transform:translateX(-8px)}50%{transform:translateX(10px)}', { dur: 5.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    D({ id: 'aurora-ribbon', name: 'Hero Background — Aurora Ribbons', desc: 'Dark rounded hero panel with three glowing aurora ribbons and twin sparkle stars.', tags: ['hero', 'background', 'aurora', 'ribbon', 'dark'], body, css, defs, w: 480, h: 220 });
  }
  {
    const K = nsk('decor-confetti-corners'), P = pal('candy');
    const cols = ['#F472B6', '#FBBF24', '#22D3EE', '#34D399', '#A855F7'];
    const corners = [[0, 0, 1], [300, 0, -1], [0, 300, 1], [300, 300, -1]];
    let bits = '';
    for (let c = 0; c < 4; c++) { for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI / 2 + 0.2, r = 34 + i * 11, x = corners[c][0] + Math.cos(a) * r * corners[c][2], y = corners[c][1] + Math.sin(a) * r; bits += `<rect class="${K.cls('p')}" style="animation-delay:calc(-${((i * 0.23 + c * 0.17) % 2.4).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" x="${n(x - 4)}" y="${n(y - 7)}" width="8" height="14" rx="2.5" fill="${cols[(i + c) % cols.length]}" transform="rotate(${i * 23} ${n(x)} ${n(y)})"/>`; } }
    const css = anim(K, 'p', '0%,100%{transform:translateY(0) rotate(0deg);opacity:.55}50%{transform:translateY(-8px) rotate(30deg);opacity:1}', { dur: 3, ease: 'ease-in-out' });
    D({ id: 'confetti-corners', name: 'Confetti — Corner Bursts', desc: 'Four corner bursts of colourful confetti pieces that twinkle and drift for celebration cards.', tags: ['confetti', 'celebration', 'corners', 'party', 'colorful'], body: bits, css, defs: '', w: 300, h: 300 });
  }

  /* ═════════════════════════════ UI (+10) ═════════════════════════════ */
  {
    const K = nsk('ui-search-bar'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 10, blur: 14, color: '#1E1B4B', opacity: 0.16 });
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="18" width="380" height="52" rx="18" fill="#fff" stroke="${P.secondary}" stroke-width="2.4"/></g><circle cx="52" cy="44" r="9" fill="none" stroke="${P.primary}" stroke-width="3.2"/><path d="M59 51 l7 7" stroke="${P.primary}" stroke-width="3.2" stroke-linecap="round"/>` + T('Search components, icons, mockups…', { x: 80, y: 49, size: 13.5, weight: 500, fill: '#94A3B8' }) + `<rect x="326" y="32" width="30" height="24" rx="7" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.6"/>` + T('⌘K', { x: 341, y: 48, size: 11, weight: 700, fill: P.deep, anchor: 'middle', family: MONO }) + `<circle class="${K.cls('dot')}" cx="374" cy="44" r="6" fill="${P.accent}"/>` + T('Try: “pricing”, “dark hero”, “iPhone”', { x: 22, y: 94, size: 11, weight: 500, fill: '#64748B' });
    const css = anim(K, 'dot', '0%,100%{transform:scale(.7);opacity:.5}50%{transform:scale(1.25);opacity:1}', { dur: 1.8, ease: 'ease-in-out', origin: '374px 44px' });
    U({ id: 'search-bar', name: 'Search Bar — Command Hint', desc: 'Rounded search bar with magnifier, placeholder, ⌘K shortcut chip and helper text.', tags: ['search', 'input', 'command', 'form', 'ui'], body, css, defs, w: 420, h: 112 });
  }
  {
    const K = nsk('ui-notification-banner'), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#78350F', opacity: 0.16 });
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="400" height="104" rx="22" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2.4"/></g><circle cx="62" cy="64" r="22" fill="${P.primary}"/><path class="${K.cls('bell')}" d="M62 50 a11 11 0 0 0 -11 11 c0 6 -2 8 -2 8 h26 s-2 -2 -2 -8 a11 11 0 0 0 -11 -11Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M58 72 a4 4 0 0 0 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` +
      T('New: 150 UI styles are live', { x: 98, y: 56, size: 15, weight: 800, fill: '#78350F' }) + T('Preview every theme, copy its tokens and ship in minutes.', { x: 98, y: 74, size: 11, weight: 500, fill: '#92400E' }) +
      `<rect x="98" y="86" width="86" height="24" rx="12" fill="#D97706"/>` + T('Explore now', { x: 141, y: 102, size: 10.5, weight: 800, fill: '#fff', anchor: 'middle' }) +
      `<circle cx="390" cy="42" r="11" fill="#FDE68A"/><path d="M386 38 l8 8 M394 38 l-8 8" stroke="#92400E" stroke-width="2.4" stroke-linecap="round"/>`;
    const css = anim(K, 'bell', '0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}', { dur: 1.8, ease: 'ease-in-out', origin: '62px 60px' });
    U({ id: 'notification-banner', name: 'Notification Banner — Amber', desc: 'Warm amber alert banner with a ringing bell badge, title, helper copy and CTA pill.', tags: ['notification', 'banner', 'alert', 'amber', 'announcement'], body, css, defs, w: 440, h: 144 });
  }
  {
    const K = nsk('ui-profile-card'), P = pal('grape');
    const defs = grad(K, 'cover', [[0, '#8B5CF6'], [1, '#EC4899']], 'd') + grad(K, 'ava', [[0, '#FDE047'], [1, '#FB923C']], 'd') + softShadow(K, 'sh', { dy: 10, blur: 14, color: '#3B0764', opacity: 0.18 });
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="300" height="320" rx="26" fill="#fff" stroke="#E9D5FF" stroke-width="2"/></g><path d="M20 46 a26 26 0 0 1 26 -26 h248 a26 26 0 0 1 26 26 v60 H20 Z" fill="${K.url('cover')}"/><circle cx="90" cy="108" r="38" fill="#fff" stroke="#fff" stroke-width="5"/><circle cx="90" cy="108" r="32" fill="${K.url('ava')}"/><circle cx="80" cy="102" r="4.5" fill="#7C2D12"/><circle cx="100" cy="102" r="4.5" fill="#7C2D12"/><path d="M80 116 q10 8 20 0" fill="none" stroke="#7C2D12" stroke-width="3.4" stroke-linecap="round"/><circle cx="290" cy="42" r="10" fill="#34D399" stroke="#fff" stroke-width="3"/>` + T('Luna Park', { x: 140, y: 148, size: 19, weight: 800, fill: '#2E1065' }) + T('Product Designer · Seoul', { x: 140, y: 166, size: 11.5, weight: 500, fill: '#7E22CE' }) +
      `<rect x="40" y="192" width="260" height="1.5" fill="#F3E8FF"/>` + T('128', { x: 70, y: 222, size: 18, weight: 800, fill: '#2E1065', anchor: 'middle' }) + T('Posts', { x: 70, y: 238, size: 10.5, weight: 500, fill: '#9333EA', anchor: 'middle' }) + T('8.2k', { x: 150, y: 222, size: 18, weight: 800, fill: '#2E1065', anchor: 'middle' }) + T('Followers', { x: 150, y: 238, size: 10.5, weight: 500, fill: '#9333EA', anchor: 'middle' }) + T('312', { x: 230, y: 222, size: 18, weight: 800, fill: '#2E1065', anchor: 'middle' }) + T('Following', { x: 230, y: 238, size: 10.5, weight: 500, fill: '#9333EA', anchor: 'middle' }) +
      `<rect class="${K.cls('btn')}" style="transform-box:view-box;transform-origin:114px 286px" x="40" y="266" width="148" height="40" rx="20" fill="${K.url('cover')}"/>` + T('Follow', { x: 114, y: 291, size: 13.5, weight: 800, fill: '#fff', anchor: 'middle' }) + `<rect x="200" y="266" width="100" height="40" rx="20" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>` + T('Message', { x: 250, y: 291, size: 13, weight: 700, fill: '#5B21B6', anchor: 'middle' });
    const css = anim(K, 'btn', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.2, ease: 'ease-in-out' });
    U({ id: 'profile-card', name: 'Profile Card — Creator', desc: 'Gradient-cover profile card with avatar, name, stats row and Follow / Message buttons.', tags: ['profile', 'card', 'avatar', 'social', 'creator'], body, css, defs, w: 340, h: 360 });
  }
  {
    const K = nsk('ui-pricing-toggle'), P = pal('mint');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#134E4A', opacity: 0.14 });
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="28" width="320" height="60" rx="30" fill="#fff" stroke="${P.secondary}" stroke-width="2.4"/></g><rect class="${K.cls('knob')}" x="26" y="34" width="150" height="48" rx="24" fill="${P.primary}"/>` + T('Monthly', { x: 101, y: 63, size: 14, weight: 800, fill: '#fff', anchor: 'middle' }) + T('Yearly', { x: 255, y: 63, size: 14, weight: 700, fill: P.ink, anchor: 'middle' }) + `<rect x="292" y="38" width="56" height="22" rx="11" fill="${P.accent}"/>` + T('−20%', { x: 320, y: 53, size: 10.5, weight: 800, fill: '#78350F', anchor: 'middle' });
    const css = anim(K, 'knob', '0%,100%{transform:translateX(0px)}50%{transform:translateX(158px)}', { dur: 3.2, ease: 'ease-in-out' });
    U({ id: 'billing-toggle', name: 'Billing Toggle — Monthly / Yearly', desc: 'Segmented billing toggle with a sliding teal knob and “−20%” savings pill.', tags: ['pricing', 'toggle', 'billing', 'switch', 'saas'], body, css, defs, w: 360, h: 116 });
  }
  {
    const K = nsk('ui-stat-tile'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#1E1B4B', opacity: 0.16 });
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="240" height="136" rx="24" fill="#fff" stroke="${P.secondary}" stroke-width="2"/></g><circle cx="58" cy="58" r="18" fill="${P.surface}"/><path d="M50 62 l6 -7 l5 4 l7 -9" fill="none" stroke="${P.primary}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + T('Monthly revenue', { x: 86, y: 54, size: 12, weight: 600, fill: '#64748B' }) + T('$48,290', { x: 40, y: 112, size: 29, weight: 800, fill: P.ink }) + `<rect x="176" y="88" width="62" height="26" rx="13" fill="#DCFCE7"/>` + T('+12.4%', { x: 207, y: 105, size: 11.5, weight: 800, fill: '#15803D', anchor: 'middle' }) + `<g class="${K.cls('up')}"><path d="M196 142 l12 -10 l9 6 l14 -14 M231 124 h8 v8" fill="none" stroke="${P.primary}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css = anim(K, 'up', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 2, ease: 'ease-in-out' });
    U({ id: 'stat-tile', name: 'Stat Tile — Revenue KPI', desc: 'Compact KPI card with trend icon, big revenue number, growth pill and mini sparkline.', tags: ['stat', 'kpi', 'dashboard', 'revenue', 'card'], body, css, defs, w: 280, h: 176 });
  }
  {
    const K = nsk('ui-chat-message'), P = pal('sky');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#0C4A6E', opacity: 0.14 }) + grad(K, 'ava', [[0, '#38BDF8'], [1, '#6366F1']], 'd');
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="380" height="168" rx="24" fill="#F8FAFC" stroke="${P.secondary}" stroke-width="2"/></g><circle cx="56" cy="62" r="19" fill="${K.url('ava')}"/><circle cx="56" cy="57" r="6" fill="#fff" opacity=".9"/><path d="M43 73 a14 11 0 0 1 26 0" fill="#fff" opacity=".9"/>` + `<rect x="88" y="42" width="206" height="42" rx="16" fill="#fff" stroke="${P.secondary}" stroke-width="1.8"/>` + T('Hey! Did the new theme pack land?', { x: 102, y: 68, size: 12.5, weight: 600, fill: P.ink }) + T('10:24', { x: 306, y: 68, size: 9.5, weight: 600, fill: '#94A3B8' }) +
      `<rect x="128" y="98" width="234" height="40" rx="16" fill="${P.primary}"/>` + T('Yes — 150 styles, all previewable!', { x: 142, y: 123, size: 12, weight: 600, fill: '#fff' }) + `<path d="M332 126 l4 4 l8 -9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<g class="${K.cls('dots')}"><circle cx="106" cy="160" r="4" fill="#94A3B8"/><circle cx="120" cy="160" r="4" fill="#94A3B8"/><circle cx="134" cy="160" r="4" fill="#94A3B8"/></g>`;
    const css = anim(K, 'dots', '0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-4px);opacity:1}', { dur: 1.4, ease: 'ease-in-out' });
    U({ id: 'chat-message', name: 'Chat Thread — Message Bubbles', desc: 'Mini messenger thread with avatar, incoming bubble, outgoing teal reply with read check and typing dots.', tags: ['chat', 'message', 'bubbles', 'messenger', 'support'], body, css, defs, w: 420, h: 208 });
  }
  {
    const K = nsk('ui-calendar-widget'), P = pal('coral');
    const defs = softShadow(K, 'sh', { dy: 10, blur: 14, color: '#881337', opacity: 0.14 });
    let cells = '';
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    days.forEach((d, i) => { cells += T(d, { x: 54 + i * 42, y: 102, size: 10.5, weight: 700, fill: i > 4 ? '#FB7185' : '#94A3B8', anchor: 'middle' }); });
    let n0 = 1;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
      const d = r * 7 + c + 1; if (d > 31) continue;
      const x = 54 + c * 42, y = 136 + r * 34;
      const hl = d === 16, dot = [5, 12, 20, 26].includes(d);
      if (hl) cells += `<circle class="${K.cls('ring')}" cx="${x}" cy="${y}" r="15" fill="${P.primary}"/><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".4"/>`;
      cells += T(String(d), { x, y: y + 4.5, size: 12.5, weight: hl ? 800 : 600, fill: hl ? '#fff' : (c > 4 ? '#FB7185' : P.ink), anchor: 'middle' });
      if (dot && !hl) cells += `<circle cx="${x}" cy="${y + 10}" r="2.2" fill="${P.accent}"/>`;
    }
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="320" height="330" rx="26" fill="#fff" stroke="#FECDD3" stroke-width="2"/></g>` + `<rect x="42" y="40" width="96" height="26" rx="13" fill="#FFE4E6"/>` + T('DECEMBER', { x: 90, y: 57, size: 10.5, weight: 800, fill: '#BE123C', anchor: 'middle', spacing: 1.6 }) + T('2026', { x: 318, y: 58, size: 14, weight: 800, fill: '#881337', anchor: 'end' }) + cells + `<rect x="42" y="300" width="276" height="32" rx="16" fill="#FFF1F2"/><circle cx="62" cy="316" r="5" fill="${P.primary}"/>` + T('Design review · 10:00', { x: 78, y: 320, size: 11, weight: 700, fill: '#9F1239' });
    const css = anim(K, 'ring', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.4, ease: 'ease-in-out', origin: '96px 204px' });
    U({ id: 'calendar-widget', name: 'Calendar Widget — December', desc: 'Rounded monthly calendar card with weekday header, highlighted date, event dots and agenda pill.', tags: ['calendar', 'date', 'schedule', 'widget', 'coral'], body, css, defs, w: 360, h: 330 });
  }
  {
    const K = nsk('ui-rating-card'), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#78350F', opacity: 0.14 });
    const stars = [0, 1, 2, 3, 4].map((i) => `<g class="${K.cls(i < 4 ? 'st' : 'off')}" style="animation-delay:calc(-${i * 0.16}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center"><path d="${star5(150 + i * 34, 88, 13, 5.6)}" fill="${i < 4 ? '#FBBF24' : '#E2E8F0'}"/></g>`).join('');
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="320" height="128" rx="24" fill="#fff" stroke="${P.secondary}" stroke-width="2"/></g>` + T('How was your experience?', { x: 180, y: 58, size: 15.5, weight: 800, fill: P.ink, anchor: 'middle' }) + stars + T('Tap a star to rate — 4.8 average from 2,410 reviews', { x: 180, y: 130, size: 10.5, weight: 600, fill: '#92400E', anchor: 'middle' });
    const css = anim(K, 'st', '0%,100%{transform:scale(1)}50%{transform:scale(1.16)}', { dur: 2.2, ease: 'ease-in-out' }) + anim(K, 'off', '0%,100%{opacity:.7}50%{opacity:1}', { dur: 2.2, ease: 'ease-in-out' });
    U({ id: 'rating-card', name: 'Rating Card — Star Survey', desc: 'White review card asking “How was your experience?” with four glowing amber stars and review count.', tags: ['rating', 'stars', 'review', 'feedback', 'survey'], body, css, defs, w: 360, h: 168 });
  }
  {
    const K = nsk('ui-checkout-summary'), P = pal('mint');
    const defs = softShadow(K, 'sh', { dy: 10, blur: 14, color: '#134E4A', opacity: 0.14 });
    const rows = [['Pro plan · yearly', '$96.00'], ['Extra seats × 2', '$24.00'], ['Tax (8%)', '$9.60']].map(([a, b], i) => T(a, { x: 42, y: 96 + i * 26, size: 12.5, weight: 600, fill: '#475569' }) + T(b, { x: 318, y: 96 + i * 26, size: 12.5, weight: 700, fill: P.ink, anchor: 'end' })).join('');
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="320" height="320" rx="26" fill="#fff" stroke="${P.secondary}" stroke-width="2"/></g>` + T('Order summary', { x: 42, y: 62, size: 17, weight: 800, fill: P.ink }) + `<rect x="246" y="42" width="74" height="26" rx="13" fill="#DCFCE7"/>` + T('SECURE', { x: 283, y: 59, size: 9.5, weight: 800, fill: '#15803D', anchor: 'middle', spacing: 1.4 }) + rows + `<path d="M42 170 H318" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="4 5"/>` + T('Total due today', { x: 42, y: 200, size: 13, weight: 700, fill: '#475569' }) + T('$129.60', { x: 318, y: 202, size: 24, weight: 800, fill: P.deep, anchor: 'end' }) + `<rect x="42" y="222" width="276" height="38" rx="14" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2"/><rect x="54" y="234" width="70" height="14" rx="7" fill="#fff"/>` + T('SAVE20', { x: 89, y: 245, size: 9.5, weight: 800, fill: '#0F766E', anchor: 'middle', family: MONO }) + T('Code applied', { x: 306, y: 246, size: 10.5, weight: 700, fill: '#0F766E', anchor: 'end' }) + `<rect class="${K.cls('pay')}" style="transform-box:view-box;transform-origin:180px 300px" x="42" y="276" width="276" height="46" rx="23" fill="${P.primary}"/>` + T('Pay $129.60', { x: 180, y: 305, size: 15, weight: 800, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'pay', '0%,100%{transform:scale(1)}50%{transform:scale(1.035)}', { dur: 2.4, ease: 'ease-in-out' });
    U({ id: 'checkout-summary', name: 'Checkout Summary — Order Card', desc: 'Teal-accented order summary with line items, promo code row and pulsing Pay button.', tags: ['checkout', 'payment', 'summary', 'order', 'ecommerce'], body, css, defs, w: 360, h: 360 });
  }
  {
    const K = nsk('ui-command-menu'), P = pal('grape');
    const defs = softShadow(K, 'sh', { dy: 12, blur: 16, color: '#3B0764', opacity: 0.2 });
    const items = [['Search components', '⌘ K'], ['Browse 150 UI styles', '⌘ U'], ['Insert iPhone mockup', '⌘ I'], ['Download 3D models', '⌘ 3'], ['Copy theme tokens', '⌘ T']];
    const rows = items.map(([a, b], i) => `<rect class="${K.cls(i === 1 ? 'hi' : 'row')}" x="34" y="${106 + i * 40}" width="372" height="34" rx="10" fill="${i === 1 ? P.surface : 'none'}"/><circle cx="56" cy="${123 + i * 40}" r="5" fill="${i === 1 ? P.primary : '#CBD5E1'}"/>` + T(a, { x: 72, y: `${128 + i * 40}`, size: 12.5, weight: i === 1 ? 700 : 600, fill: i === 1 ? P.ink : '#475569' }) + T(b, { x: 392, y: `${128 + i * 40}`, size: 10.5, weight: 700, fill: '#94A3B8', anchor: 'end', family: MONO })).join('');
    const body = `<g filter="${K.url('sh')}"><rect x="20" y="20" width="400" height="300" rx="24" fill="#fff" stroke="#DDD6FE" stroke-width="2"/></g><rect x="34" y="34" width="372" height="46" rx="14" fill="#F5F3FF"/><circle cx="58" cy="57" r="8" fill="none" stroke="${P.primary}" stroke-width="3"/><path d="M64 63 l6 6" stroke="${P.primary}" stroke-width="3" stroke-linecap="round"/>` + T('Type a command or search…', { x: 82, y: 62, size: 13, weight: 500, fill: '#8B5CF6' }) + `<rect x="342" y="46" width="48" height="22" rx="7" fill="#fff" stroke="#DDD6FE" stroke-width="1.5"/>` + T('esc', { x: 366, y: 61, size: 10, weight: 700, fill: '#6D28D9', anchor: 'middle', family: MONO }) + rows + `<circle class="${K.cls('cur')}" cx="252" cy="163" r="4.5" fill="${P.primary}"/>`;
    const css = anim(K, 'hi', '0%,100%{opacity:1}50%{opacity:.55}', { dur: 2.6, ease: 'ease-in-out' }) + anim(K, 'cur', '0%,100%{opacity:1}50%{opacity:0}', { dur: 1, ease: 'linear' });
    U({ id: 'command-menu', name: 'Command Palette — Quick Actions', desc: 'Floating command menu with search field, shortcut hints, highlighted row and blinking cursor.', tags: ['command', 'menu', 'palette', 'search', 'shortcuts'], body, css, defs, w: 440, h: 340 });
  }

  /* ═════════════════════════════ ILLUSTRATIONS (+4) ═════════════════════════════ */
  {
    const K = nsk('ill-ai-assistant'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#1E1B4B', opacity: 0.18 }) + grad(K, 'r', [[0, '#818CF8'], [1, '#6366F1']], 'd') + grad(K, 'b', [[0, '#C4B5FD'], [1, '#A78BFA']], 'd');
    const body = `<ellipse cx="200" cy="264" rx="130" ry="15" fill="${P.ink}" opacity=".08"/><circle cx="200" cy="150" r="112" fill="${P.secondary}" opacity=".38"/><g class="${K.cls('float')}" style="transform-box:view-box;transform-origin:200px 150px"><g filter="${K.url('sh')}"><rect x="106" y="80" width="150" height="128" rx="34" fill="${K.url('r')}" stroke="${P.ink}" stroke-width="4.5"/></g><rect x="130" y="104" width="102" height="56" rx="20" fill="#0F172A"/><circle class="${K.cls('eye')}" cx="160" cy="132" r="9" fill="#38BDF8"/><circle class="${K.cls('eye')}" cx="202" cy="132" r="9" fill="#38BDF8" style="animation-delay:calc(-.4s * var(--svg-speed, 1))"/><path d="M168 150 q14 9 28 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="140" cy="190" r="6" fill="#fff" opacity=".55"/><circle cx="164" cy="190" r="6" fill="#fff" opacity=".55"/><circle cx="188" cy="190" r="6" fill="#fff" opacity=".55"/><path d="M200 80 V 56" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/><circle class="${K.cls('pulse')}" cx="200" cy="48" r="10" fill="${P.accent}" stroke="${P.ink}" stroke-width="4"/></g>` +
      `<g class="${K.cls('b1')}"><g filter="${K.url('sh')}"><rect x="250" y="108" width="110" height="62" rx="20" fill="#fff" stroke="${P.ink}" stroke-width="4"/></g><path d="M264 150 l-8 20 l24 -18 Z" fill="#fff" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><rect x="266" y="124" width="58" height="8" rx="4" fill="#A5B4FC"/><rect x="266" y="140" width="40" height="8" rx="4" fill="#DDD6FE"/></g>` +
      `<g class="${K.cls('b2')}"><rect x="62" y="150" width="76" height="50" rx="16" fill="${K.url('b')}" stroke="${P.ink}" stroke-width="4"/><path d="${sparkle(100, 175, 13, 3.4)}" fill="#fff"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(66, 82, 13, 3.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(336, 78, 10, 2.6)}" fill="${P.primary}"/>`;
    const css = anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 3.6, ease: 'ease-in-out' }) + anim(K, 'eye', '0%,100%{transform:scaleY(1)}50%{transform:scaleY(.2)}', { dur: 3, ease: 'ease-in-out', origin: 'self' }) + anim(K, 'b1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(6px,-8px)}', { dur: 3.4, ease: 'ease-in-out' }) + anim(K, 'b2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-6px,-6px)}', { dur: 3.8, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    I({ id: 'ai-assistant', name: 'Illustration — AI Assistant', desc: 'Friendly indigo robot with glowing eyes, chat bubbles and sparkles for AI feature sections and onboarding.', tags: ['ai', 'robot', 'assistant', 'chat', 'indigo'], body, css, defs });
  }
  {
    const K = nsk('ill-global-launch'), P = pal('sky');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#0C4A6E', opacity: 0.18 }) + grad(K, 'g', [[0, '#7DD3FC'], [1, '#3B82F6']], 'd') + grad(K, 'r', [[0, '#FB7185'], [1, '#EA580C']], 'd');
    const body = `<ellipse cx="200" cy="264" rx="124" ry="15" fill="${P.ink}" opacity=".08"/><circle class="${K.cls('p')}" cx="200" cy="156" r="100" fill="none" stroke="${P.primary}" stroke-width="3" stroke-dasharray="5 9" opacity=".55"/><g filter="${K.url('sh')}"><circle cx="200" cy="156" r="86" fill="${K.url('g')}" stroke="${P.ink}" stroke-width="4.5"/></g><path d="M132 120 q30 -20 64 2 q30 20 62 0 M126 180 q34 16 70 -5 q34 -20 68 6 M200 70 q-28 40 -2 86 q24 42 -4 84" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M146 176 q22 -14 38 2 q16 14 40 0 q16 -10 30 -2 q-14 20 -36 16 q-22 -4 -38 4 q-20 8 -34 -20Z" fill="#34D399" opacity=".85"/><path d="M168 116 q18 -10 34 2 q12 8 4 16 q-16 6 -32 -2 q-12 -8 -6 -16Z" fill="#34D399" opacity=".85"/>` +
      `<g class="${K.cls('rocket')}" style="transform-box:view-box;transform-origin:200px 156px"><g filter="${K.url('sh')}"><path d="M272 46 c22 8 28 24 22 48 l-20 4 l-4 20 l-24 -20 l-4 -22 l14 -18 c8 -8 10 -12 16 -12Z" fill="${K.url('r')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/></g><circle cx="286" cy="70" r="9" fill="#fff" stroke="${P.ink}" stroke-width="3.4"/><path d="M250 98 l-16 16 M258 104 l10 14" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/><path class="${K.cls('fl')}" d="M246 102 l-26 22 l20 2 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(86, 82, 12, 3.2)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(330, 190, 10, 2.6)}" fill="${P.primary}"/>`;
    const css = anim(K, 'rocket', '0%,100%{transform:translate(0px,0px) rotate(0deg)}50%{transform:translate(-8px,8px) rotate(-6deg)}', { dur: 3.2, ease: 'ease-in-out' }) + anim(K, 'p', 'to{transform:rotate(360deg)}', { dur: 26, ease: 'linear', origin: '200px 156px' }) + anim(K, 'fl', '0%,100%{transform:scale(1)}50%{transform:scale(1.22)}', { dur: 1.2, ease: 'ease-in-out', origin: '232px 116px' }) + twinkleCss(K, 2.4);
    I({ id: 'global-launch', name: 'Illustration — Global Launch', desc: 'Sky-blue globe with green continents and an orbiting rocket for launch, shipping and worldwide sections.', tags: ['globe', 'launch', 'rocket', 'world', 'space'], body, css, defs });
  }
  {
    const K = nsk('ill-data-insights'), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#78350F', opacity: 0.16 }) + grad(K, 'g', [[0, '#FBBF24'], [1, '#F97316']], 'd') + grad(K, 'h', [[0, '#6366F1'], [1, '#8B5CF6']], 'd');
    const bars = [34, 52, 40, 70, 58, 86].map((h, i) => `<rect class="${K.cls('bar')}" style="transform-box:view-box;transform-origin:${120 + i * 30}px 236px;animation-delay:calc(-${(i * 0.2).toFixed(2)}s * var(--svg-speed, 1))" x="${110 + i * 30}" y="${236 - h}" width="18" height="${h}" rx="6" fill="${i === 5 ? K.url('g') : K.url('h')}"/>`).join('');
    const body = `<ellipse cx="200" cy="266" rx="130" ry="14" fill="${P.ink}" opacity=".08"/><g filter="${K.url('sh')}"><rect x="70" y="56" width="260" height="196" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="4"/></g><rect x="70" y="56" width="260" height="38" rx="22" fill="${P.ink}"/><rect x="70" y="74" width="260" height="20" fill="${P.ink}"/><circle cx="92" cy="75" r="5" fill="#FB7185"/><circle cx="108" cy="75" r="5" fill="#FBBF24"/><circle cx="124" cy="75" r="5" fill="#34D399"/>` + T('insights.dashboard', { x: 200, y: 80, size: 11, weight: 600, fill: '#CBD5E1', anchor: 'middle', family: MONO }) + `<path d="M96 236 H304" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round"/>` + bars + `<g class="${K.cls('len')}" style="transform-box:view-box;transform-origin:286px 150px"><circle cx="286" cy="150" r="34" fill="#fff" fill-opacity=".9" stroke="${P.ink}" stroke-width="5"/><circle cx="286" cy="150" r="22" fill="${P.surface}"/><path d="M310 176 l24 24" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/></g><path class="${K.cls('tw')}" d="${sparkle(74, 52, 11, 3)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(338, 68, 9, 2.4)}" fill="#8B5CF6"/>`;
    const css = anim(K, 'bar', '0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}', { dur: 2.4, ease: 'ease-in-out' }) + anim(K, 'len', '0%,100%{transform:translate(0px,0px) rotate(0deg)}50%{transform:translate(-6px,-6px) rotate(-6deg)}', { dur: 3, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    I({ id: 'data-insights', name: 'Illustration — Data Insights', desc: 'Browser dashboard with animated violet-and-amber bars and a floating magnifier for analytics features.', tags: ['analytics', 'data', 'dashboard', 'chart', 'insights'], body, css, defs });
  }
  {
    const K = nsk('ill-mobile-app'), P = pal('coral');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#881337', opacity: 0.18 }) + grad(K, 's', [[0, '#38BDF8'], [1, '#6366F1']], 'd') + grad(K, 'b', [[0, '#FB7185'], [1, '#F97316']], 'd');
    const body = `<ellipse cx="200" cy="264" rx="122" ry="15" fill="${P.ink}" opacity=".08"/><circle cx="200" cy="150" r="108" fill="${P.secondary}" opacity=".38"/><g class="${K.cls('f')}" style="transform-box:view-box;transform-origin:170px 150px"><g filter="${K.url('sh')}"><rect x="114" y="48" width="114" height="204" rx="28" fill="${P.ink}"/></g><rect x="121" y="55" width="100" height="190" rx="22" fill="#fff"/><rect x="154" y="61" width="34" height="8" rx="4" fill="${P.ink}"/><rect x="131" y="80" width="80" height="62" rx="14" fill="${K.url('s')}"/><circle cx="186" cy="102" r="12" fill="#fff" opacity=".3"/><rect x="142" y="124" width="40" height="6" rx="3" fill="#fff" opacity=".8"/><rect x="131" y="152" width="36" height="36" rx="10" fill="#FDE68A"/><rect x="175" y="152" width="36" height="36" rx="10" fill="#BBF7D0"/><rect x="131" y="196" width="80" height="8" rx="4" fill="#E2E8F0"/><rect x="131" y="212" width="54" height="8" rx="4" fill="#E2E8F0"/></g>` +
      `<g class="${K.cls('c1')}"><g filter="${K.url('sh')}"><rect x="226" y="86" width="112" height="56" rx="16" fill="#fff" stroke="${P.ink}" stroke-width="4"/></g><circle cx="250" cy="114" r="12" fill="${K.url('b')}"/><rect x="270" y="104" width="52" height="8" rx="4" fill="#FDA4AF"/><rect x="270" y="118" width="34" height="7" rx="3.5" fill="#E2E8F0"/></g>` +
      `<g class="${K.cls('c2')}"><g filter="${K.url('sh')}"><rect x="236" y="160" width="104" height="50" rx="16" fill="${K.url('b')}" stroke="${P.ink}" stroke-width="4"/></g>` + T('4.9 ★', { x: 288, y: 183, size: 18, weight: 800, fill: '#fff', anchor: 'middle' }) + T('12k reviews', { x: 288, y: 199, size: 9, weight: 600, fill: '#FFE4E6', anchor: 'middle' }) + `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(78, 92, 12, 3.2)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(338, 66, 9, 2.4)}" fill="${P.primary}"/>`;
    const css = anim(K, 'f', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}', { dur: 3.6, ease: 'ease-in-out' }) + anim(K, 'c1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(5px,-7px)}', { dur: 3.2, ease: 'ease-in-out' }) + anim(K, 'c2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(7px,6px)}', { dur: 3.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    I({ id: 'mobile-app', name: 'Illustration — Mobile App', desc: 'Floating smartphone with a colorful app screen and review cards for mobile app landing pages.', tags: ['mobile', 'app', 'phone', 'ios', 'reviews'], body, css, defs });
  }

  /* ═════════════════════════════ CHARACTERS (+4) ═════════════════════════════ */
  const animMascot = (K, shadowY) => anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 3.2, ease: 'ease-in-out' }) + anim(K, 'sh', '0%,100%{transform:scaleX(1);opacity:.14}50%{transform:scaleX(.85);opacity:.1}', { dur: 3.2, ease: 'ease-in-out', origin: `120px ${shadowY}px` }) + anim(K, 'eye', '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}', { dur: 3.8, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
  {
    const K = nsk('char-panda-pixel'), P = pal('mint');
    const defs = grad(K, 'body', [[0, '#FFFFFF'], [1, '#E2E8F0']], 'd') + grad(K, 'hood', [[0, '#6EE7B7'], [1, '#10B981']], 'd');
    const body = `<ellipse cx="120" cy="216" rx="62" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/><g class="${K.cls('bob')}"><circle cx="58" cy="86" r="26" fill="#1F2937"/><circle cx="182" cy="86" r="26" fill="#1F2937"/><path d="M120 60 C 172 60 194 104 190 148 C 186 186 160 204 120 204 C 80 204 54 186 50 148 C 46 104 68 60 120 60 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><path d="M64 132 C 64 88 92 70 120 70 C 148 70 176 88 176 132 C 176 160 154 178 120 178 C 86 178 64 160 64 132 Z" fill="${K.url('hood')}" stroke="${P.ink}" stroke-width="4.5" opacity=".95"/><path d="M58 132 C 44 150 48 186 78 194" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><path d="M182 132 C 196 150 192 186 162 194" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="20" ry="24" fill="#1F2937" transform="rotate(-14 98 126)"/><ellipse cx="142" cy="126" rx="20" ry="24" fill="#1F2937" transform="rotate(14 142 126)"/><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:98px 126px"><circle cx="100" cy="126" r="8" fill="#fff"/><circle cx="101" cy="127" r="4" fill="#111827"/></g><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:142px 126px;animation-delay:calc(-.02s * var(--svg-speed, 1))"><circle cx="140" cy="126" r="8" fill="#fff"/><circle cx="141" cy="127" r="4" fill="#111827"/></g><ellipse cx="120" cy="146" rx="10" ry="7" fill="#1F2937"/><path d="M120 153 c-4 6 -12 6 -15 1 M120 153 c4 6 12 6 15 1" fill="none" stroke="#1F2937" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="76" cy="150" rx="9" ry="5.5" fill="${P.blush}" opacity=".85"/><ellipse cx="164" cy="150" rx="9" ry="5.5" fill="${P.blush}" opacity=".85"/><path d="M100 184 h40 M108 172 v12 M120 170 v14 M132 172 v12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g><path class="${K.cls('tw')}" d="${sparkle(40, 44, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(204, 46, 7, 2)}" fill="${P.primary}"/>`;
    C({ id: 'char-panda-pixel', name: 'Pixel — Mint Hoodie Panda', desc: 'Animated mascot: a round panda in a mint-green hoodie with big blinking eyes and rosy cheeks.', tags: ['panda', 'mint', 'hoodie', 'cute', 'mascot', 'bear'], body, css: animMascot(K, 216), defs });
  }
  {
    const K = nsk('char-koala-cloud'), P = pal('sky');
    const defs = grad(K, 'body', [[0, '#CBD5E1'], [1, '#94A3B8']], 'd') + grad(K, 'ear', [[0, '#E2E8F0'], [1, '#CBD5E1']], 'd');
    const body = `<ellipse cx="120" cy="216" rx="60" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/><g class="${K.cls('bob')}"><circle cx="52" cy="104" r="30" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><circle cx="52" cy="104" r="16" fill="${K.url('ear')}" stroke="${P.ink}" stroke-width="3.5"/><circle cx="188" cy="104" r="30" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><circle cx="188" cy="104" r="16" fill="${K.url('ear')}" stroke="${P.ink}" stroke-width="3.5"/><path d="M120 74 C 170 74 192 110 188 150 C 184 184 158 202 120 202 C 82 202 56 184 52 150 C 48 110 70 74 120 74 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><ellipse cx="120" cy="160" rx="54" ry="40" fill="#F1F5F9" opacity=".75"/><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:92px 126px"><circle cx="92" cy="126" r="9.5" fill="${P.ink}"/><circle cx="95.5" cy="122" r="3.4" fill="#fff"/></g><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:148px 126px;animation-delay:calc(-.02s * var(--svg-speed, 1))"><circle cx="148" cy="126" r="9.5" fill="${P.ink}"/><circle cx="151.5" cy="122" r="3.4" fill="#fff"/></g><ellipse cx="120" cy="146" rx="13" ry="9" fill="#1F2937"/><circle cx="116" cy="143" r="3" fill="#fff" opacity=".45"/><path d="M120 155 v7 M120 162 c-5 5 -12 4 -14 -1 M120 162 c5 5 12 4 14 -1" fill="none" stroke="#1F2937" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="72" cy="150" rx="9" ry="5.5" fill="${P.blush}" opacity=".85"/><ellipse cx="168" cy="150" rx="9" ry="5.5" fill="${P.blush}" opacity=".85"/><g class="${K.cls('cl')}" style="transform-box:view-box;transform-origin:186px 58px"><path d="M162 66 a11 11 0 0 1 6 -21 a15 15 0 0 1 28 -3 a10 10 0 0 1 8 20 Z" fill="#fff" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M170 68 v-8 M182 70 v-12 M194 68 v-8" stroke="#38BDF8" stroke-width="3.4" stroke-linecap="round"/></g></g><path class="${K.cls('tw')}" d="${sparkle(38, 50, 9, 2.4)}" fill="${P.accent}"/>`;
    C({ id: 'char-koala-cloud', name: 'Kumo — Cloud Koala', desc: 'Animated mascot: a sleepy grey koala with fluffy ears and a little rain cloud floating above its head.', tags: ['koala', 'cloud', 'grey', 'rain', 'cute', 'mascot'], body, css: animMascot(K, 216) + anim(K, 'cl', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3, ease: 'ease-in-out' }), defs });
  }
  {
    const K = nsk('char-otter-orbit'), P = pal('coral');
    const defs = grad(K, 'body', [[0, '#FDBA74'], [1, '#F97316']], 'd') + grad(K, 'belly', [[0, '#FFF7ED'], [1, '#FED7AA']], 'd') + grad(K, 'pl', [[0, '#A855F7'], [1, '#6366F1']], 'd');
    const body = `<ellipse cx="120" cy="216" rx="62" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/><g class="${K.cls('bob')}"><path d="M74 196 C 56 208 34 204 26 184 C 46 182 58 172 64 158" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><circle cx="76" cy="82" r="20" fill="${P.primary}" stroke="${P.ink}" stroke-width="4.5"/><circle cx="164" cy="82" r="20" fill="${P.primary}" stroke="${P.ink}" stroke-width="4.5"/><circle cx="76" cy="82" r="9" fill="${P.blush}"/><circle cx="164" cy="82" r="9" fill="${P.blush}"/><path d="M120 68 C 168 68 188 104 184 146 C 180 184 156 202 120 202 C 84 202 60 184 56 146 C 52 104 72 68 120 68 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><ellipse cx="120" cy="158" rx="48" ry="36" fill="${K.url('belly')}" stroke="${P.ink}" stroke-width="3.5"/><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:94px 120px"><circle cx="94" cy="120" r="9.5" fill="${P.ink}"/><circle cx="97.5" cy="116" r="3.4" fill="#fff"/></g><g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:146px 120px;animation-delay:calc(-.02s * var(--svg-speed, 1))"><circle cx="146" cy="120" r="9.5" fill="${P.ink}"/><circle cx="149.5" cy="116" r="3.4" fill="#fff"/></g><ellipse cx="120" cy="138" rx="9" ry="6.5" fill="${P.ink}"/><path d="M120 145 v6 M120 151 c-4 5 -11 4 -13 -1 M120 151 c4 5 11 4 13 -1" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="74" cy="142" rx="8.5" ry="5" fill="${P.blush}" opacity=".85"/><ellipse cx="166" cy="142" rx="8.5" ry="5" fill="${P.blush}" opacity=".85"/><path d="M102 170 h36" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".35"/><g class="${K.cls('orb')}" style="transform-box:view-box;transform-origin:198px 44px"><circle cx="198" cy="44" r="23" fill="${K.url('pl')}" stroke="${P.ink}" stroke-width="4"/><ellipse cx="198" cy="44" rx="36" ry="10" fill="none" stroke="${P.accent}" stroke-width="4" transform="rotate(-22 198 44)"/><circle cx="184" cy="36" r="6" fill="#fff" opacity=".35"/></g></g><path class="${K.cls('tw')}" d="${sparkle(40, 96, 9, 2.4)}" fill="${P.accent}"/>`;
    C({ id: 'char-otter-orbit', name: 'Orbit — Orange Otter', desc: 'Animated mascot: a cheerful orange otter with a cream belly holding a tiny purple ringed planet.', tags: ['otter', 'orange', 'planet', 'space', 'cute', 'mascot'], body, css: animMascot(K, 216) + anim(K, 'orb', '0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-6px) rotate(6deg)}', { dur: 3.4, ease: 'ease-in-out' }), defs });
  }
  {
    const K = nsk('char-tiger-tech'), P = pal('sun');
    const defs = grad(K, 'body', [[0, '#FDBA74'], [1, '#FB923C']], 'd') + grad(K, 'visor', [[0, '#22D3EE'], [1, '#6366F1']], 'h');
    const body = `<ellipse cx="120" cy="216" rx="62" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/><g class="${K.cls('bob')}"><path d="M64 92 L52 42 L96 64 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M176 92 L188 42 L144 64 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M66 78 L61 56 L82 67 Z M174 78 L179 56 L158 67 Z" fill="${P.ink}" opacity=".65"/><path d="M120 64 C 170 64 192 102 188 144 C 184 182 158 202 120 202 C 82 202 56 182 52 144 C 48 102 70 64 120 64 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/><path d="M76 92 q10 -12 22 -2 M164 92 q-10 -12 -22 -2 M104 72 q4 10 0 18 M136 72 q-4 10 0 18" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><rect x="72" y="108" width="96" height="40" rx="18" fill="${K.url('visor')}" stroke="${P.ink}" stroke-width="4.5"/><rect class="${K.cls('shine')}" x="84" y="114" width="26" height="8" rx="4" fill="#fff" opacity=".45"/><circle class="${K.cls('eye')}" cx="100" cy="128" r="7.5" fill="#fff"/><circle class="${K.cls('eye')}" cx="140" cy="128" r="7.5" fill="#fff" style="animation-delay:calc(-.3s * var(--svg-speed, 1))"/><ellipse cx="120" cy="160" rx="22" ry="16" fill="#FFF7ED" stroke="${P.ink}" stroke-width="3.8"/><path d="M112 154 l8 6 l8 -6 M120 160 v8" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 168 c-4 5 -11 4 -13 -1 M120 168 c4 5 11 4 13 -1" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/><path d="M86 180 h68" stroke="${P.ink}" stroke-width="4" stroke-linecap="round" opacity=".3"/><g class="${K.cls('or')}" style="transform-box:view-box;transform-origin:194px 178px"><circle cx="194" cy="178" r="17" fill="#fff" stroke="${P.ink}" stroke-width="4"/><path d="M187 178 a7 7 0 0 1 14 0 M190 178 h8" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/></g></g><path class="${K.cls('tw')}" d="${sparkle(40, 44, 9, 2.4)}" fill="${P.primary}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(204, 46, 7, 2)}" fill="#22D3EE"/>`;
    C({ id: 'char-tiger-tech', name: 'Byte — Tech Tiger', desc: 'Animated mascot: an orange tiger wearing a glowing cyan-violet AR visor and a little tech badge.', tags: ['tiger', 'tech', 'visor', 'orange', 'cute', 'mascot'], body, css: animMascot(K, 216) + anim(K, 'or', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', { dur: 2.6, ease: 'ease-in-out' }) + anim(K, 'shine', '0%,100%{transform:translateX(0px)}50%{transform:translateX(28px)}', { dur: 2.8, ease: 'ease-in-out' }), defs });
  }

  /* ═════════════════════════════ LOGOS (+6) ═════════════════════════════ */
  {
    const K = nsk('logo-gridly'), P = pal('indigo');
    const defs = grad(K, 'a', [[0, '#6366F1'], [1, '#22D3EE']], 'd');
    const cells = [[36, 36, 1], [74, 36, .6], [112, 36, 1], [36, 74, .6], [74, 74, 1], [112, 74, .6], [36, 112, 1], [74, 112, .6], [112, 112, 1]].map(([x, y, o], i) => `<rect class="${K.cls('c')}" style="animation-delay:calc(-${((i % 5) * 0.22).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" x="${x}" y="${y}" width="28" height="28" rx="9" fill="${K.url('a')}" opacity="${o}"/>`).join('');
    const css = anim(K, 'c', '0%,100%{transform:scale(.82)}50%{transform:scale(1)}', { dur: 2.8, ease: 'ease-in-out' });
    Lo({ id: 'logo-gridly', name: 'Logo — Gridly', desc: 'Rounded-square app icon with a 3×3 grid of indigo-cyan tiles gently pulsing in a wave.', tags: ['grid', 'tiles', 'app-icon', 'indigo', 'dashboard'], body: `<rect x="16" y="16" width="128" height="128" rx="34" fill="#EEF2FF"/>${cells}`, css, defs });
  }
  {
    const K = nsk('logo-orbitx'), P = pal('grape');
    const defs = grad(K, 'a', [[0, '#A855F7'], [1, '#EC4899']], 'd') + grad(K, 'b', [[0, '#22D3EE'], [1, '#6366F1']], 'd');
    const body = `<g class="${K.cls('o1')}" style="transform-box:view-box;transform-origin:80px 80px"><ellipse cx="80" cy="80" rx="58" ry="24" fill="none" stroke="${K.url('a')}" stroke-width="9"/></g><g class="${K.cls('o2')}" style="transform-box:view-box;transform-origin:80px 80px"><ellipse cx="80" cy="80" rx="58" ry="24" fill="none" stroke="${K.url('b')}" stroke-width="9" transform="rotate(62 80 80)"/></g><circle cx="80" cy="80" r="13" fill="${P.ink}"/><circle cx="76" cy="76" r="4" fill="#fff" opacity=".55"/>`;
    const css = anim(K, 'o1', 'to{transform:rotate(360deg)}', { dur: 8, ease: 'linear' }) + anim(K, 'o2', 'to{transform:rotate(-360deg)}', { dur: 11, ease: 'linear' });
    Lo({ id: 'logo-orbitx', name: 'Logo — Orbit X', desc: 'Two crossed gradient orbits spinning in opposite directions around a glossy dark core.', tags: ['orbit', 'cross', 'atomic', 'gradient', 'science'], body, css, defs });
  }
  {
    const K = nsk('logo-lambda'), P = pal('mint');
    const defs = grad(K, 'g', [[0, '#34D399'], [1, '#0EA5E9']], 'd');
    const body = `<rect x="16" y="16" width="128" height="128" rx="34" fill="#ECFDF5"/><g class="${K.cls('p')}" style="transform-box:view-box;transform-origin:80px 80px"><path d="M84 28 L122 118 H102 L82 62 L56 118 H38 Z" fill="${K.url('g')}"/><circle cx="116" cy="42" r="10" fill="${P.accent}"/></g>`;
    const css = anim(K, 'p', '0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.06) rotate(-4deg)}', { dur: 3.4, ease: 'ease-in-out' });
    Lo({ id: 'logo-lambda', name: 'Logo — Lambda Mark', desc: 'Mint app icon with a bold teal-blue lambda symbol and an amber dot accent.', tags: ['lambda', 'code', 'developer', 'teal', 'app-icon'], body, css, defs });
  }
  {
    const K = nsk('logo-keyhole'), P = pal('sun');
    const defs = grad(K, 'g', [[0, '#FDE047'], [1, '#F97316']], 'd');
    const body = `<circle class="${K.cls('r')}" cx="80" cy="80" r="60" fill="none" stroke="${K.url('g')}" stroke-width="10" stroke-dasharray="290 87" stroke-linecap="round"/><circle cx="80" cy="80" r="40" fill="#0F172A"/><circle cx="80" cy="72" r="13" fill="${K.url('g')}"/><path d="M73 81 L68 110 H92 L87 81 Z" fill="${K.url('g')}"/>`;
    const css = anim(K, 'r', 'to{transform:rotate(360deg)}', { dur: 10, ease: 'linear', origin: '80px 80px' });
    Lo({ id: 'logo-keyhole', name: 'Logo — Keyhole', desc: 'Dark circle with an amber gradient keyhole and a spinning keyring arc.', tags: ['keyhole', 'security', 'lock', 'amber', 'dark'], body, css, defs });
  }
  {
    const K = nsk('logo-chatter'), P = pal('sky');
    const defs = grad(K, 'a', [[0, '#38BDF8'], [1, '#6366F1']], 'd') + grad(K, 'b', [[0, '#F472B6'], [1, '#FB7185']], 'd');
    const body = `<g class="${K.cls('a')}" style="transform-box:view-box;transform-origin:58px 66px"><path d="M28 42 a22 22 0 0 1 22 -22 h28 a22 22 0 0 1 22 22 v14 a22 22 0 0 1 -22 22 H62 l-14 12 v-13 a22 22 0 0 1 -20 -18 Z" fill="${K.url('a')}"/><circle cx="50" cy="49" r="4.5" fill="#fff"/><circle cx="66" cy="49" r="4.5" fill="#fff"/><circle cx="82" cy="49" r="4.5" fill="#fff"/></g><g class="${K.cls('b')}" style="transform-box:view-box;transform-origin:104px 102px"><path d="M78 88 a18 18 0 0 1 18 -18 h26 a18 18 0 0 1 18 18 v12 a18 18 0 0 1 -18 18 h-8 l-10 14 v-14 h-8 a18 18 0 0 1 -18 -18 Z" fill="${K.url('b')}"/><path d="M106 102 l9 7 l9 -7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css = anim(K, 'a', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-4px,-4px)}', { dur: 3.2, ease: 'ease-in-out' }) + anim(K, 'b', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(4px,4px)}', { dur: 3.2, ease: 'ease-in-out' });
    Lo({ id: 'logo-chatter', name: 'Logo — Chatter', desc: 'Two overlapping chat bubbles — sky-violet with typing dots and pink with a check mark.', tags: ['chat', 'bubbles', 'support', 'messaging', 'gradient'], body, css, defs });
  }
  {
    const K = nsk('logo-stackly'), P = pal('coral');
    const defs = grad(K, 'a', [[0, '#FB7185'], [1, '#F97316']], 'd') + grad(K, 'b', [[0, '#A855F7'], [1, '#6366F1']], 'd') + grad(K, 'c', [[0, '#22D3EE'], [1, '#34D399']], 'd');
    const body = `<g class="${K.cls('l3')}" style="transform-box:view-box;transform-origin:80px 100px"><path d="M80 86 L132 110 L80 134 L28 110 Z" fill="${K.url('c')}"/></g><g class="${K.cls('l2')}" style="transform-box:view-box;transform-origin:80px 78px"><path d="M80 62 L132 86 L80 110 L28 86 Z" fill="${K.url('b')}"/></g><g class="${K.cls('l1')}" style="transform-box:view-box;transform-origin:80px 56px"><path d="M80 38 L132 62 L80 86 L28 62 Z" fill="${K.url('a')}"/><path d="M52 62 L80 75 L108 62" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/></g>`;
    const css = anim(K, 'l1', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 2.8, ease: 'ease-in-out' }) + anim(K, 'l2', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 2.8, ease: 'ease-in-out' }) + anim(K, 'l3', '0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}', { dur: 2.8, ease: 'ease-in-out' });
    Lo({ id: 'logo-stackly', name: 'Logo — Stackly', desc: 'Three stacked isometric layers in coral, violet and teal floating gently apart and together.', tags: ['stack', 'layers', 'isometric', 'gradient', 'saas'], body, css, defs });
  }

  return out;
}
