// Feedback & banner components: alerts, toasts, cookie banner, announcement
// bar, promo banner, upload card, notification centre and social sign-in buttons.
import { makeSvg, pal, nsk, usedTokens, MONO } from '../lib/core.mjs';
import { star5, heart, sparkle } from '../lib/shapes.mjs';
import { PAL, anim, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildUiFeedback() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title: name, desc, tags: [...tags, 'ui', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* --------------------------------- ALERTS --------------------------------- */
  const alerts = [
    { slug: 'success', title: 'Payment successful', msg: 'Your receipt was sent to ava@studio.co.', color: '#22C55E', deep: '#15803D', surface: '#F0FDF4', border: '#BBF7D0', ink: '#052E16', ic: 'check' },
    { slug: 'error', title: 'Something went wrong', msg: 'We could not save your changes. Try again.', color: '#F43F5E', deep: '#BE123C', surface: '#FFF1F2', border: '#FECDD3', ink: '#4C0519', ic: 'x' },
    { slug: 'warning', title: 'Storage almost full', msg: 'You have used 92% of your 10 GB plan.', color: '#F59E0B', deep: '#B45309', surface: '#FFFBEB', border: '#FDE68A', ink: '#451A03', ic: 'alert' },
    { slug: 'info', title: 'New update available', msg: 'Version 2.4 ships with 40 new assets.', color: '#3B82F6', deep: '#1D4ED8', surface: '#EFF6FF', border: '#BFDBFE', ink: '#172554', ic: 'info' },
  ];
  for (const a of alerts) {
    const id = `ui-alert-${a.slug}`, K = nsk(id);
    const name = `Alert — ${a.slug[0].toUpperCase() + a.slug.slice(1)}`;
    const glyph = a.ic === 'alert'
      ? `<path d="M42 31 L53 50 H31 Z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><path d="M42 39 V44.5 M42 47.5 V48" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`
      : `<g transform="translate(32,32) scale(.84)" color="#fff">${icon(a.ic, 0, 0, 24)}</g>`;
    const body =
      `<rect x="8" y="8" width="344" height="76" rx="18" fill="${a.surface}" stroke="${a.border}" stroke-width="1.8"/>` +
      `<circle class="${K.cls('ping')}" cx="42" cy="42" r="17" fill="none" stroke="${a.color}" stroke-width="2.4"/>` +
      `<circle cx="42" cy="42" r="17" fill="${a.color}"/>` + glyph +
      T(a.title, { x: 70, y: 38, size: 15, weight: 800, fill: a.ink }) +
      T(a.msg, { x: 70, y: 57, size: 12.5, weight: 500, fill: a.ink, opacity: 0.72 }) +
      `<circle cx="326" cy="34" r="13" fill="${a.ink}" fill-opacity=".06"/>` +
      `<path d="M322 30 l8 8 M330 30 l-8 8" stroke="${a.ink}" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/>` +
      `<rect x="8" y="64" width="4" height="20" rx="2" fill="${a.color}"/>`;
    const css = anim(K, 'ping', '0%{transform:scale(1);opacity:.55}100%{transform:scale(1.7);opacity:0}', { dur: 2, origin: '42px 42px' });
    add({ id, name, desc: `${name} notification bar reading "${a.title}" with a pulsing status icon.`, tags: ['alert', 'notification', 'banner', a.slug, 'feedback', 'message'], body, css, defs: '', w: 360, h: 92 });
  }

  /* ----------------------------- TOAST NOTIFICATION -------------------------- */
  {
    const id = 'ui-toast-message', K = nsk(id);
    const defs =
      grad(K, 'app', [[0, '#6366F1'], [1, '#8B5CF6']]) +
      softShadow(K, 'sh', { dy: 10, blur: 12, color: '#0F172A', opacity: 0.28, pad: 20 });
    const body =
      `<g class="${K.cls('slide')}">` +
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="324" height="72" rx="20" fill="#0F172A"/></g>` +
      `<rect x="20" y="20" width="48" height="48" rx="14" fill="${K.url('app')}"/>` +
      `<g class="${K.cls('bell')}" transform="translate(34,32) scale(.84)" color="#fff">${icon('bell', 0, 0, 24)}</g>` +
      `<circle cx="60" cy="22" r="6.5" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>` +
      T('Mia Chen', { x: 82, y: 32, size: 13.5, weight: 700, fill: '#fff' }) +
      T('now', { x: 316, y: 32, size: 11, weight: 500, fill: '#94A3B8', anchor: 'end' }) +
      T('Hey! Are we still on for lunch today?', { x: 82, y: 52, size: 13, weight: 500, fill: '#E2E8F0' }) +
      T('Message · Tap to reply', { x: 82, y: 68, size: 11, weight: 600, fill: '#818CF8' }) +
      `</g>`;
    const css =
      anim(K, 'slide', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'bell', '0%,60%,100%{transform:rotate(0deg)}66%{transform:rotate(16deg)}72%{transform:rotate(-14deg)}78%{transform:rotate(10deg)}84%{transform:rotate(-6deg)}', { dur: 2.6, ease: 'ease-in-out', origin: '48px 36px' });
    add({ id, name: 'Toast — Push Notification', desc: 'Dark push-notification toast with app icon, ringing bell, message preview and timestamp.', tags: ['toast', 'notification', 'push', 'message', 'dark', 'mobile'], body, css, defs, w: 340, h: 88 });
  }

  /* -------------------------------- TOAST SAVED ------------------------------ */
  {
    const id = 'ui-toast-saved', K = nsk(id);
    const body =
      `<rect x="8" y="8" width="264" height="44" rx="22" fill="#0F172A"/>` +
      `<circle class="${K.cls('pop')}" cx="34" cy="30" r="12" fill="#22C55E"/>` +
      `<path class="${K.cls('tick')}" d="M28.5 30 l4 4 l7.5 -8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="18"/>` +
      T('Changes saved', { x: 56, y: 35, size: 14, weight: 600, fill: '#fff' }) +
      T('Undo', { x: 234, y: 35, size: 13, weight: 700, fill: '#A5B4FC', anchor: 'middle' }) +
      `<path d="M244 20 V40" stroke="#334155" stroke-width="1.6"/>`;
    const css =
      anim(K, 'tick', '0%{stroke-dashoffset:18}25%,100%{stroke-dashoffset:0}', { dur: 2.4, ease: 'ease-out' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}8%{transform:scale(1.18)}18%{transform:scale(1)}', { dur: 2.4, ease: 'ease-in-out', origin: '34px 30px' });
    add({ id, name: 'Toast — Changes Saved', desc: 'Slim dark snackbar reading "Changes saved" with a popping check and an Undo action.', tags: ['toast', 'snackbar', 'saved', 'success', 'undo', 'dark'], body, css, defs: '', w: 280, h: 60 });
  }

  /* -------------------------------- UPLOAD CARD ------------------------------ */
  {
    const id = 'ui-toast-upload', K = nsk(id);
    const defs = grad(K, 'bar', [[0, '#6366F1'], [1, '#22D3EE']]) + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#312E81', opacity: 0.16, pad: 18 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="314" height="76" rx="18" fill="#FFFFFF"/></g>` +
      `<rect x="22" y="22" width="48" height="48" rx="14" fill="#EEF2FF"/>` +
      `<path d="M46 32 V56 M36 42 L46 31 L56 42" fill="none" stroke="#4F46E5" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="${K.cls('bob')}"/>` +
      T('design-system.fig', { x: 82, y: 36, size: 14, weight: 700, fill: '#1E1B4B' }) +
      T('12.4 MB of 16 MB', { x: 82, y: 53, size: 11.5, weight: 500, fill: '#1E1B4B', opacity: 0.55 }) +
      T('76%', { x: 306, y: 36, size: 12.5, weight: 800, fill: '#4F46E5', anchor: 'end' }) +
      `<rect x="82" y="62" width="194" height="7" rx="3.5" fill="#E0E7FF"/>` +
      `<rect x="82" y="62" width="148" height="7" rx="3.5" fill="${K.url('bar')}"/>` +
      `<circle cx="296" cy="65.5" r="11" fill="#EEF2FF"/><path d="M292 62 V69 M300 62 V69" stroke="#4F46E5" stroke-width="2.2" stroke-linecap="round"/>`;
    const css = anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 1.8, ease: 'ease-in-out' });
    add({ id, name: 'Upload Progress Card', desc: 'File upload widget showing filename, size, percentage and a gradient progress bar.', tags: ['upload', 'file', 'progress', 'toast', 'storage', 'form'], body, css, defs, w: 330, h: 92 });
  }

  /* ------------------------------- COOKIE BANNER ----------------------------- */
  {
    const id = 'ui-cookie-banner', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 12, blur: 14, color: '#312E81', opacity: 0.2, pad: 16 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="424" height="134" rx="24" fill="#FFFFFF"/></g>` +
      `<g class="${K.cls('bob')}"><circle cx="56" cy="56" r="25" fill="#FBBF24"/>` +
      `<circle cx="56" cy="56" r="25" fill="none" stroke="#B45309" stroke-width="2.4" stroke-opacity=".35"/>` +
      `<circle cx="47" cy="46" r="3.6" fill="#92400E"/><circle cx="64" cy="52" r="3" fill="#92400E"/><circle cx="54" cy="66" r="3.4" fill="#92400E"/><circle cx="67" cy="67" r="2.2" fill="#92400E"/>` +
      `<path d="M60 31 a25 25 0 0 1 21 25 a10 10 0 0 1 -14 -9 a10 10 0 0 1 -7 -16 z" fill="#FFFFFF" opacity=".35"/></g>` +
      T('We value your privacy', { x: 94, y: 42, size: 16.5, weight: 800, fill: P.ink }) +
      T('We use cookies to improve your browsing experience,', { x: 94, y: 62, size: 12, weight: 500, fill: P.ink, opacity: 0.62 }) +
      T('serve personalised content and analyse our traffic.', { x: 94, y: 78, size: 12, weight: 500, fill: P.ink, opacity: 0.62 }) +
      `<rect x="30" y="98" width="118" height="34" rx="17" fill="${K.url('btn')}"/>` +
      T('Accept all', { x: 89, y: 119.5, size: 13, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<rect x="156" y="98" width="106" height="34" rx="17" fill="#fff" stroke="${P.primary}" stroke-width="1.8"/>` +
      T('Customise', { x: 209, y: 119.5, size: 13, weight: 700, fill: P.primary, anchor: 'middle' }) +
      T('Reject', { x: 368, y: 119.5, size: 13, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.6 }) +
      `<path d="M402 26 l9 9 M411 26 l-9 9" stroke="${P.ink}" stroke-opacity=".4" stroke-width="2.2" stroke-linecap="round"/>`;
    const css = anim(K, 'bob', '0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}', { dur: 3.2, ease: 'ease-in-out', origin: '56px 56px' });
    add({ id, name: 'Cookie Consent Banner', desc: 'Friendly cookie banner with bouncing cookie mascot, privacy copy and accept, customise and reject actions.', tags: ['cookie', 'consent', 'gdpr', 'banner', 'privacy', 'popup'], body, css, defs, w: 440, h: 150 });
  }

  /* ------------------------------ ANNOUNCEMENT BAR --------------------------- */
  {
    const id = 'ui-announcement-bar', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'bg', [[0, '#4F46E5'], [0.5, '#7C3AED'], [1, '#DB2777']], 'h') +
      grad(K, 'sheen', [[0, '#fff', 0], [0.5, '#fff', 0.35], [1, '#fff', 0]], 'h') +
      `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="540" height="56" rx="18"/></clipPath>`;
    const body =
      `<g clip-path="${K.url('clip')}"><rect x="0" y="0" width="540" height="56" fill="${K.url('bg')}"/>` +
      `<circle cx="30" cy="56" r="44" fill="#fff" opacity=".08"/><circle cx="500" cy="0" r="60" fill="#fff" opacity=".08"/>` +
      `<g class="${K.cls('sheen')}"><rect x="-50" y="-10" width="60" height="80" fill="${K.url('sheen')}" transform="skewX(-24)"/></g></g>` +
      `<rect x="20" y="16" width="76" height="24" rx="12" fill="#FDE047"/>` +
      T('NEW', { x: 58, y: 32.5, size: 11, weight: 800, fill: '#422006', anchor: 'middle', spacing: 1 }) +
      T('HeySVGs 2.0 is here:', { x: 110, y: 32.5, size: 14, weight: 700, fill: '#fff' }) +
      T('500+ new animated assets.', { x: 264, y: 32.5, size: 14, weight: 700, fill: '#FDE68A' }) +
      `<path d="${sparkle(462, 28, 6, 1.8)}" fill="#FDE68A" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/>` +
      `<rect x="482" y="15" width="38" height="26" rx="13" fill="#fff"/>` +
      `<path d="M496 28 H506 M502 24 L506 28 L502 32" fill="none" stroke="#4338CA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="${K.cls('arrow')}"/>`;
    const css =
      anim(K, 'sheen', '0%{transform:translateX(0)}60%,100%{transform:translateX(640px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.15) rotate(45deg);opacity:1}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'arrow', '0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}', { dur: 1.5, ease: 'ease-in-out' });
    add({ id, name: 'Announcement Bar', desc: 'Gradient announcement strip with a NEW pill, looping sheen and an arrow button.', tags: ['announcement', 'bar', 'banner', 'gradient', 'promo', 'header'], body, css, defs, w: 540, h: 56 });
  }

  /* -------------------------------- PROMO BANNER ----------------------------- */
  {
    const id = 'ui-banner-promo', K = nsk(id), P = pal(PAL({ primary: '#F97316', deep: '#C2410C', secondary: '#FED7AA', accent: '#FDE047', surface: '#FFF7ED', ink: '#FFFFFF' }));
    const defs = grad(K, 'bg', [[0, '#F43F5E'], [0.55, '#F97316'], [1, '#F59E0B']], 'd') + softShadow(K, 'sh', { dy: 12, blur: 14, color: '#9A3412', opacity: 0.28, pad: 16 }) + `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="400" height="160" rx="26"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="400" height="160" rx="26" fill="${K.url('bg')}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<circle cx="340" cy="30" r="90" fill="#FDE047" opacity=".28"/><circle cx="60" cy="180" r="70" fill="#BE123C" opacity=".3"/>` +
      `<circle cx="352" cy="96" r="54" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" stroke-dasharray="4 8" stroke-linecap="round" class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:352px 96px"/>` +
      `<g class="${K.cls('gift')}"><rect x="318" y="82" width="68" height="52" rx="8" fill="#fff"/><rect x="314" y="68" width="76" height="20" rx="7" fill="#FDE047"/>` +
      `<rect x="346" y="68" width="12" height="66" fill="#F43F5E"/><path d="M352 68 C 336 46 320 62 340 68 M352 68 C 368 46 384 62 364 68" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>` +
      `</g>` +
      T('SUMMER SALE', { x: 34, y: 46, size: 12, weight: 800, fill: '#fff', opacity: 0.9, spacing: 2 }) +
      T('50% OFF', { x: 32, y: 92, size: 44, weight: 800, fill: '#fff' }) +
      T('Everything must go — ends Sunday midnight.', { x: 34, y: 114, size: 12.5, weight: 600, fill: '#fff', opacity: 0.92 }) +
      [['02', 'HRS', 34], ['14', 'MIN', 82], ['36', 'SEC', 130]].map(([v, l, x]) =>
        `<rect x="${x}" y="124" width="40" height="32" rx="9" fill="#0F172A" fill-opacity=".78"/>` +
        T(v, { x: x + 20, y: 141, size: 14, weight: 800, fill: '#fff', anchor: 'middle', family: MONO }) +
        T(l, { x: x + 20, y: 151, size: 6.5, weight: 700, fill: '#FDE68A', anchor: 'middle', spacing: 0.8 })
      ).join('') +
      `<circle class="${K.cls('blink')}" cx="81" cy="136" r="1.8" fill="#FDE047"/><circle class="${K.cls('blink')}" cx="81" cy="146" r="1.8" fill="#FDE047" style="animation-delay:-.5s"/><circle class="${K.cls('blink')}" cx="129" cy="136" r="1.8" fill="#FDE047" style="animation-delay:-.25s"/><circle class="${K.cls('blink')}" cx="129" cy="146" r="1.8" fill="#FDE047" style="animation-delay:-.75s"/>` +
      `<rect x="190" y="124" width="92" height="32" rx="16" fill="#fff"/>` +
      T('Shop now', { x: 229, y: 144.5, size: 12.5, weight: 800, fill: '#BE123C', anchor: 'middle' }) +
      `<path d="M262 140 H272 M268 136 L272 140 L268 144" fill="none" stroke="#BE123C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${sparkle(46, 24, 6, 1.8)}" fill="#FDE047" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/>`;
    const css =
      anim(K, 'gift', '0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}', { dur: 2.6, ease: 'ease-in-out', origin: '352px 108px' }) +
      anim(K, 'blink', '0%,49%{opacity:1}50%,100%{opacity:.2}', { dur: 1, ease: 'steps(1,end)' }) +
      anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.2) rotate(45deg);opacity:1}', { dur: 2, ease: 'ease-in-out' }) +
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 14, ease: 'linear', origin: '352px 96px' });
    add({ id, name: 'Promo Banner — Summer Sale', desc: 'Vibrant sale banner with 50% OFF headline, countdown timer chips, floating gift and shop button.', tags: ['promo', 'sale', 'banner', 'discount', 'commerce', 'countdown'], body, css, defs, w: 420, h: 180 });
  }

  /* -------------------------------- ALERT BANNER ----------------------------- */
  {
    const id = 'ui-alert-banner', K = nsk(id);
    const body =
      `<rect x="6" y="6" width="488" height="52" rx="16" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>` +
      `<g class="${K.cls('wig')}"><path d="M34 21 L46 43 H22 Z" fill="#F59E0B" stroke="#F59E0B" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M34 29 V36 M34 39.5 V40.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></g>` +
      T('Your free trial ends in 3 days.', { x: 60, y: 28.5, size: 13.5, weight: 700, fill: '#451A03' }) +
      T('Add a payment method to keep your Pro features.', { x: 60, y: 45, size: 12, weight: 500, fill: '#78350F', opacity: 0.75 }) +
      `<rect x="360" y="17" width="96" height="30" rx="15" fill="#B45309"/>` +
      T('Upgrade now', { x: 408, y: 36.5, size: 12, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<path d="M470 25 l9 9 M479 25 l-9 9" stroke="#78350F" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>`;
    const css = anim(K, 'wig', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(8deg)}', { dur: 1.4, ease: 'ease-in-out', origin: '34px 43px' });
    add({ id, name: 'Alert Banner — Trial Ending', desc: 'Amber warning banner about an expiring trial with a wiggling alert icon and upgrade button.', tags: ['banner', 'warning', 'trial', 'upsell', 'notice', 'inline'], body, css, defs: '', w: 500, h: 64 });
  }

  /* -------------------------- NOTIFICATION CENTRE ---------------------------- */
  {
    const id = 'ui-notification-center', K = nsk(id), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 16 }) + grad(K, 'a1', [[0, '#6366F1'], [1, '#8B5CF6']]) + grad(K, 'a2', [[0, '#22C55E'], [1, '#14B8A6']]) + grad(K, 'a3', [[0, '#F43F5E'], [1, '#FB923C']]);
    const rows = [
      { y: 78, g: 'a1', t: 'Maya mentioned you', s: '“Love the new card design!”', ic: 'chat', unread: true },
      { y: 142, g: 'a2', t: 'Payment received', s: '$249.00 from Acme Inc.', ic: 'credit', unread: true },
      { y: 206, g: 'a3', t: 'New follower', s: 'Jordan started following you', ic: 'user', unread: false },
    ];
    const items = rows.map((r, i) =>
      (r.unread ? `<rect x="18" y="${r.y - 4}" width="264" height="58" rx="16" fill="${P.surface}"/>` : '') +
      `<circle cx="44" cy="${r.y + 24}" r="18" fill="${K.url(r.g)}"/>` +
      `<g transform="translate(33,${r.y + 13}) scale(.9)" color="#fff">${icon(r.ic, 0, 0, 24)}</g>` +
      T(r.t, { x: 72, y: r.y + 18, size: 13.5, weight: 700, fill: P.ink }) +
      T(r.s, { x: 72, y: r.y + 35, size: 11.5, weight: 500, fill: P.ink, opacity: 0.6 }) +
      T('2m', { x: 268, y: r.y + 18, size: 10.5, weight: 600, fill: P.ink, anchor: 'end', opacity: 0.45 }) +
      (r.unread ? `<circle class="${K.cls('dot')}" cx="268" cy="${r.y + 32}" r="4" fill="${P.primary}" style="animation-delay:calc(-${(i * 0.5).toFixed(1)}s * var(--svg-speed, 1))"/>` : '')
    ).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="284" height="256" rx="24" fill="#FFFFFF"/></g>` +
      T('Notifications', { x: 26, y: 42, size: 17, weight: 800, fill: P.ink }) +
      `<rect x="178" y="24" width="58" height="24" rx="12" fill="${P.primary}" fill-opacity=".12"/>` + T('2 new', { x: 207, y: 40, size: 11, weight: 700, fill: P.primary, anchor: 'middle' }) +
      `<circle cx="262" cy="36" r="13" fill="${P.surface}"/><path d="M257 36 l3.2 3.2 l5.8 -6.4" fill="none" stroke="${P.primary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M22 58 H278" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.4"/>` + items;
    const css = anim(K, 'dot', '0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:.5}', { dur: 1.8, ease: 'ease-in-out', origin: 'self' });
    add({ id, name: 'Notification Centre Panel', desc: 'Dropdown-style notification panel listing three activity rows with unread highlights and pulsing dots.', tags: ['notifications', 'panel', 'inbox', 'activity', 'dropdown', 'menu'], body, css, defs, w: 300, h: 272 });
  }

  /* ------------------------------ SOCIAL BUTTONS ----------------------------- */
  const socials = [
    { slug: 'google', label: 'Continue with Google', name: 'Google', bg: '#FFFFFF', border: '#CBD5E1', ink: '#1F2937' },
    { slug: 'github', label: 'Continue with GitHub', name: 'GitHub', bg: '#0F172A', border: '#0F172A', ink: '#FFFFFF' },
    { slug: 'apple', label: 'Sign in with Apple', name: 'Apple', bg: '#000000', border: '#000000', ink: '#FFFFFF' },
  ];
  for (const s of socials) {
    const id = `ui-social-${s.slug}`, K = nsk(id);
    const defs = softShadow(K, 'sh', { dy: 6, blur: 8, color: '#0F172A', opacity: s.slug === 'google' ? 0.12 : 0.3, pad: 30 });
    let glyph = '';
    if (s.slug === 'google') {
      glyph =
        `<path d="M60 28.2 c-4.2 0 -7.9 1.5 -10.8 4.4 l4.9 4.9 c1.6 -1.6 3.6 -2.6 5.9 -2.6 c3.1 0 5.4 1.3 6.7 3.3 l4.5 -3.5 c-2.6 -4 -6.8 -6.5 -11.2 -6.5 z" fill="#EA4335"/>` +
        `<path d="M49.2 32.6 a11.8 11.8 0 0 0 0 8.8 l4.9 -3.6 a5 5 0 0 1 0 -1.6 z" fill="#FBBC05"/>` +
        `<path d="M60 45.8 c4.5 0 8.7 -2.4 11.1 -6.5 l-5.2 -3.6 c-1.3 2 -3.5 3.4 -5.9 3.4 c-2.3 0 -4.3 -1 -5.9 -2.6 l-4.9 3.6 c2.9 2.9 6.6 5.7 10.8 5.7 z" fill="#34A853"/>` +
        `<path d="M60 25.6 c3.6 0 6.9 1.3 9.4 3.8 l4.4 -4.4 c-3.8 -3.6 -8.5 -5.4 -13.8 -5.4 c-6 0 -11.3 2.8 -14.6 7.3 l4.9 3.9 c1.5 -3 4.9 -5.2 9.7 -5.2 z" fill="#4285F4" transform="translate(0,2) scale(1)"/>`;
      // simpler robust G: coloured arcs built from strokes
      glyph =
        `<path d="M71 47.2 A13.5 13.5 0 1 1 73.5 38.5 H60.5" fill="none" stroke="#4285F4" stroke-width="4.6" stroke-linecap="round"/>` +
        `<path d="M73.5 38.5 H60.5" fill="none" stroke="#4285F4" stroke-width="4.6" stroke-linecap="round"/>` +
        `<path d="M73.5 38.5 A13.5 13.5 0 0 1 67.5 49.5" fill="none" stroke="#34A853" stroke-width="4.6" stroke-linecap="round"/>` +
        `<path d="M73.5 38.5 A13.5 13.5 0 0 0 71.2 31.6" fill="none" stroke="#EA4335" stroke-width="4.6" stroke-linecap="round"/>`;
    } else if (s.slug === 'github') {
      glyph = `<path d="M60 24 a16 16 0 0 0 -5.1 31.2 c.8 .1 1.1 -.3 1.1 -.8 v-2.8 c-4.5 1 -5.4 -2.1 -5.4 -2.1 c-.7 -1.9 -1.8 -2.4 -1.8 -2.4 c-1.5 -1 .1 -1 .1 -1 c1.6 .1 2.5 1.7 2.5 1.7 c1.5 2.5 3.8 1.8 4.8 1.4 c.1 -1.1 .6 -1.8 1 -2.2 c-3.6 -.4 -7.3 -1.8 -7.3 -7.9 c0 -1.8 .6 -3.2 1.7 -4.3 c-.2 -.4 -.7 -2.1 .2 -4.3 c0 0 1.3 -.4 4.4 1.6 a15 15 0 0 1 8 0 c3.1 -2 4.4 -1.6 4.4 -1.6 c.9 2.2 .4 3.9 .2 4.3 c1.1 1.1 1.7 2.5 1.7 4.3 c0 6.1 -3.8 7.5 -7.4 7.9 c.6 .5 1.1 1.5 1.1 3 v4.5 c0 .5 .3 .9 1.1 .8 a16 16 0 0 0 -5.2 -31.2 z" fill="#fff"/>`;
    } else {
      glyph = `<path d="M66.5 36.5 c-1.8 0 -3.1 -1 -3.1 -3.1 c0 -2.2 1.5 -3.4 3.3 -3.4 c1.6 0 2.9 1 2.9 2.5 c0 .6 -.2 1.1 -.6 1.6 c-.4 .6 -.9 1.1 -1.6 1.6 c.8 .3 1.7 .8 1.9 1.8 c.3 1.2 -.5 2.2 -1.9 3 c-1.6 1 -3.7 1.4 -5.6 1.4 c-3.4 0 -5.6 -1.7 -5.6 -4.3 c0 -2 1.3 -3.6 3.5 -4.6 c-.7 -.6 -1 -1.3 -1 -2.2 c0 -1.9 1.6 -3.3 3.7 -3.3 c1.4 0 2.5 .7 2.5 1.9 c0 .8 -.5 1.5 -1.5 2.1 c-.6 .4 -1.2 .7 -1.8 1 c1.8 .2 3.2 .9 3.9 2.1 z" fill="#fff"/>`;
      // cleaner Apple silhouette using standard path
      glyph = `<path d="M69.6 44.1 c0 -3 2.4 -4.4 2.5 -4.5 c-1.4 -2 -3.5 -2.3 -4.2 -2.3 c-1.8 -.2 -3.5 1.1 -4.4 1.1 c-.9 0 -2.3 -1.1 -3.8 -1 c-1.9 0 -3.7 1.1 -4.7 2.9 c-2 3.5 -.5 8.6 1.4 11.5 c1 1.4 2.1 2.9 3.6 2.9 c1.4 -.1 2 -.9 3.7 -.9 c1.7 0 2.2 .9 3.7 .9 c1.5 0 2.5 -1.4 3.4 -2.8 c1.1 -1.6 1.5 -3.1 1.5 -3.2 c0 0 -2.7 -1.1 -2.7 -4.6 z M66.7 35.3 c.8 -1 1.3 -2.3 1.2 -3.6 c-1.2 0 -2.6 .8 -3.5 1.8 c-.7 .9 -1.4 2.3 -1.2 3.6 c1.3 .1 2.7 -.7 3.5 -1.8 z" fill="${s.slug === 'apple' ? '#fff' : '#000'}"/>`;
    }
    const body =
      `<g filter="${K.url('sh')}"><rect x="6" y="6" width="268" height="42" rx="21" fill="${s.bg}" stroke="${s.border}" stroke-width="1.6"/></g>` +
      `<g class="${K.cls('ic')}"><circle cx="36" cy="27" r="15" fill="${s.slug === 'google' ? '#fff' : s.slug === 'github' ? '#fff' : '#fff'}" fill-opacity="${s.slug === 'google' ? 1 : 0.12}"/>` +
      (s.slug === 'google' ? `<g transform="translate(-3.8,-4.2) scale(.66)">${glyph}</g>` : s.slug === 'github' ? `<g transform="translate(-5.25,-0.5) scale(.6875)">${glyph}</g>` : `<g transform="translate(-13.6,-8.6) scale(.8)">${glyph}</g>`) + `</g>` +
      T(s.label, { x: 150, y: 32, size: 14, weight: 600, fill: s.ink, anchor: 'middle' }) +
      `<g class="${K.cls('nudge')}"><path d="M238 27 H250 M245 22 l5 5 l-5 5" fill="none" stroke="${s.ink}" stroke-opacity=".65" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css = anim(K, 'nudge', '0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}', { dur: 1.8, ease: 'ease-in-out' }) + anim(K, 'ic', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.4, ease: 'ease-in-out', origin: '36px 27px' });
    add({ id, name: `Social Button — ${s.name}`, desc: `OAuth sign-in button reading "${s.label}" with the ${s.name} logo and a nudging arrow.`, tags: ['social', 'oauth', 'login', 'signin', s.slug, 'button'], body, css, defs, w: 280, h: 54 });
  }

  return out;
}
