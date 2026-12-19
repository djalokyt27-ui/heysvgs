// Media & rich cards: music player, video player, weather, payment card,
// newsletter, review summary, chat thread, browser window, navbar and footer.
import { makeSvg, pal, nsk, usedTokens, MONO, shadowFilter } from '../lib/core.mjs';
import { star5, heart, sparkle } from '../lib/shapes.mjs';
import { PAL, anim, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildUiCards2() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title: name, desc, tags: [...tags, 'ui', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ------------------------------ MUSIC PLAYER ------------------------------- */
  {
    const id = 'ui-player-music', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'bg', [[0, '#1E1B4B'], [1, '#312E81']]) +
      grad(K, 'art', [[0, '#F472B6'], [0.5, '#8B5CF6'], [1, '#22D3EE']]) +
      grad(K, 'bar', [[0, '#22D3EE'], [1, '#F472B6']]) +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#1E1B4B', opacity: 0.3, pad: 14 });
    const eq = [0, 1, 2, 3].map((i) => `<rect class="${K.cls('eq')}" x="${252 + i * 9}" y="28" width="5" height="20" rx="2.5" fill="${P.accent}" style="transform-origin:${254.5 + i * 9}px 48px;animation-delay:calc(-${(i * 0.22).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="300" height="112" rx="26" fill="${K.url('bg')}"/></g>` +
      `<rect x="24" y="24" width="76" height="76" rx="18" fill="${K.url('art')}"/>` +
      `<circle cx="62" cy="62" r="20" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5"/>` +
      `<circle cx="62" cy="62" r="6" fill="#fff"/>` +
      `<path d="M74 52 V70" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>` +
      `<circle cx="70" cy="72" r="5" fill="#fff"/>` +
      `<circle class="${K.cls('ring')}" cx="62" cy="62" r="30" fill="none" stroke="#fff" stroke-width="2"/>` +
      T('Midnight Drive', { x: 114, y: 44, size: 16, weight: 800, fill: '#fff' }) +
      T('Neon Waves', { x: 114, y: 62, size: 12.5, weight: 500, fill: '#C7D2FE', opacity: 0.8 }) +
      eq +
      `<rect x="114" y="80" width="142" height="5" rx="2.5" fill="#fff" opacity=".16"/>` +
      `<rect x="114" y="80" width="98" height="5" rx="2.5" fill="${K.url('bar')}"/>` +
      `<circle cx="212" cy="82.5" r="6" fill="#fff"/>` +
      T('2:14', { x: 114, y: 103, size: 10.5, weight: 600, fill: '#C7D2FE', opacity: 0.75 }) +
      T('4:02', { x: 256, y: 103, size: 10.5, weight: 600, fill: '#C7D2FE', opacity: 0.75, anchor: 'end' }) +
      `<path d="M264 46 l-9 6 l9 6 z" fill="#fff"/><path d="M274 46 l-9 6 l9 6 z" fill="#fff" opacity=".55"/>` +
      `<circle class="${K.cls('ping')}" cx="292" cy="72" r="6" fill="#22C55E" opacity=".4"/>` +
      `<circle cx="292" cy="72" r="4" fill="#22C55E"/>`;
    const css =
      anim(K, 'eq', '0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1.1)}', { dur: 0.9, ease: 'ease-in-out' }) +
      anim(K, 'ring', '0%{transform:scale(.8);opacity:.5}100%{transform:scale(1.25);opacity:0}', { dur: 2.2, origin: '62px 62px' }) +
      anim(K, 'ping', '0%{transform:scale(1);opacity:.5}100%{transform:scale(2.4);opacity:0}', { dur: 1.8, origin: '292px 72px' });
    add({ id, name: 'Music Player', desc: 'Compact dark music player with gradient album art, live equalizer bars, progress bar and glowing play indicator.', tags: ['music', 'player', 'audio', 'media', 'equalizer', 'dark'], body, css, defs, w: 320, h: 132 });
  }

  /* ------------------------------ VIDEO PLAYER ------------------------------- */
  {
    const id = 'ui-card-video', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#22D3EE', surface: '#EEF2FF', ink: '#1E1B4B' }));
    const defs =
      grad(K, 'thumb', [[0, '#312E81'], [0.55, '#6D28D9'], [1, '#DB2777']], 'd') +
      grad(K, 'play', [[0, '#FFFFFF'], [1, '#E0E7FF']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#1E1B4B', opacity: 0.25, pad: 16 }) +
      `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="300" height="180" rx="24"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="300" height="180" rx="24" fill="${K.url('thumb')}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<circle cx="252" cy="48" r="84" fill="#22D3EE" opacity=".22"/>` +
      `<circle cx="56" cy="170" r="70" fill="#F472B6" opacity=".24"/>` +
      `<path d="${sparkle(226, 128, 12, 3)}" fill="#fff" opacity=".5"/><path d="${sparkle(66, 44, 8, 2.4)}" fill="#fff" opacity=".45"/>` +
      `<rect x="10" y="138" width="300" height="52" fill="#0F172A" opacity=".55"/>` +
      `<rect x="24" y="158" width="272" height="4" rx="2" fill="#fff" opacity=".25"/>` +
      `<rect class="${K.cls('prog')}" x="24" y="158" width="112" height="4" rx="2" fill="${P.accent}"/>` +
      `<circle class="${K.cls('prog')}" cx="136" cy="160" r="5.5" fill="#fff"/>` +
      T('Product Demo', { x: 24, y: 182, size: 12, weight: 700, fill: '#fff' }) +
      T('2:34', { x: 296, y: 182, size: 11.5, weight: 600, fill: '#fff', anchor: 'end', opacity: 0.8 }) +
      `</g>` +
      `<circle class="${K.cls('ring')}" cx="160" cy="92" r="32" fill="none" stroke="#fff" stroke-width="2.5"/>` +
      `<circle cx="160" cy="92" r="32" fill="#fff" fill-opacity=".22"/>` +
      `<circle cx="160" cy="92" r="27" fill="${K.url('play')}"/>` +
      `<path class="${K.cls('play')}" d="M153 80 L173 92 L153 104 Z" fill="#4338CA"/>`;
    const css =
      anim(K, 'ring', '0%{transform:scale(1);opacity:.8}100%{transform:scale(1.75);opacity:0}', { dur: 2.2, origin: '160px 92px' }) +
      anim(K, 'play', '0%,100%{transform:translateX(0)}50%{transform:translateX(2.5px)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'prog', '0%{opacity:1}100%{opacity:1}', { dur: 1 });
    add({ id, name: 'Video Player', desc: 'Media card with a pulsing play button, gradient thumbnail and a progress bar.', tags: ['video', 'player', 'media', 'play', 'thumbnail', 'stream'], body, css, defs, w: 320, h: 200 });
  }

  /* ------------------------------ WEATHER CARD ------------------------------- */
  {
    const id = 'ui-card-weather', K = nsk(id), P = pal(PAL({ primary: '#38BDF8', deep: '#0369A1', secondary: '#BAE6FD', accent: '#FDE047', surface: '#E0F2FE', ink: '#FFFFFF' }));
    const defs =
      grad(K, 'sky', [[0, '#2563EB'], [0.6, '#38BDF8'], [1, '#7DD3FC']], 'd') +
      grad(K, 'sun', [[0, '#FEF08A'], [1, '#F59E0B']]) +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#0369A1', opacity: 0.3, pad: 16 }) +
      `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="240" height="200" rx="26"/></clipPath>`;
    const rays = Array.from({ length: 8 }, (_, i) => {
      const a = (i * 45 * Math.PI) / 180;
      return `<line x1="${(196 + Math.cos(a) * 25).toFixed(1)}" y1="${(62 + Math.sin(a) * 25).toFixed(1)}" x2="${(196 + Math.cos(a) * 33).toFixed(1)}" y2="${(62 + Math.sin(a) * 33).toFixed(1)}" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>`;
    }).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="240" height="200" rx="26" fill="${K.url('sky')}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<g class="${K.cls('rays')}">${rays}</g>` +
      `<circle cx="196" cy="62" r="19" fill="${K.url('sun')}"/>` +
      `<g class="${K.cls('cloud')}"><ellipse cx="176" cy="92" rx="34" ry="14" fill="#fff" opacity=".95"/><ellipse cx="158" cy="84" rx="18" ry="15" fill="#fff" opacity=".95"/><ellipse cx="184" cy="82" rx="16" ry="13" fill="#fff" opacity=".95"/></g>` +
      `<ellipse cx="66" cy="186" rx="90" ry="30" fill="#fff" opacity=".12"/>` +
      `</g>` +
      T('San Francisco', { x: 30, y: 44, size: 14, weight: 700, fill: '#fff' }) +
      T('Monday, 16 Dec', { x: 30, y: 61, size: 11.5, weight: 500, fill: '#fff', opacity: 0.8 }) +
      T('72°', { x: 28, y: 126, size: 46, weight: 800, fill: '#fff' }) +
      T('Sunny · Feels like 74°', { x: 30, y: 146, size: 12, weight: 600, fill: '#fff', opacity: 0.9 }) +
      `<rect x="30" y="164" width="92" height="28" rx="14" fill="#fff" fill-opacity=".2"/>` +
      T('H: 76°   L: 58°', { x: 76, y: 182.5, size: 11.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'rays', 'to{transform:rotate(360deg)}', { dur: 16, ease: 'linear', origin: '196px 62px' }) +
      anim(K, 'cloud', '0%,100%{transform:translateX(0)}50%{transform:translateX(-14px)}', { dur: 5, ease: 'ease-in-out' });
    add({ id, name: 'Weather Card', desc: 'Sky-gradient weather widget with rotating sun rays, drifting cloud and current conditions.', tags: ['weather', 'sun', 'cloud', 'forecast', 'widget', 'sky'], body, css, defs, w: 260, h: 220 });
  }

  /* ------------------------------ PAYMENT CARD ------------------------------- */
  {
    const id = 'ui-card-payment', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'card', [[0, '#0F172A'], [0.55, '#312E81'], [1, '#6D28D9']], 'd') +
      grad(K, 'sheen', [[0, '#fff', 0], [0.5, '#fff', 0.4], [1, '#fff', 0]], 'h') +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#1E1B4B', opacity: 0.35, pad: 16 }) +
      `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="300" height="170" rx="22"/></clipPath>`;
    const chip = [0, 1, 2].map((i) => `<path d="M${40 + i * 11} 62 V78 M52 ${62 + i * 5.3} H62 M52 ${72 + i * 5.3} H62" stroke="#92400E" stroke-width="1.6" opacity=".65"/>`).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="300" height="170" rx="22" fill="${K.url('card')}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<circle cx="286" cy="26" r="96" fill="#22D3EE" opacity=".2"/><circle cx="248" cy="182" r="82" fill="#F472B6" opacity=".22"/>` +
      `<circle cx="246" cy="60" r="34" fill="#fff" opacity=".14"/><circle cx="282" cy="60" r="34" fill="#fff" opacity=".14"/>` +
      `<rect x="32" y="32" width="54" height="38" rx="8" fill="#FDE68A"/><rect x="32" y="32" width="54" height="38" rx="8" fill="none" stroke="#B45309" stroke-opacity=".4" stroke-width="1.4"/>` + chip +
      `<path d="M158 44 a12 12 0 0 1 0 14 M166 40 a19 19 0 0 1 0 22 M174 36 a26 26 0 0 1 0 30" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>` +
      T('••••  ••••  ••••  4291', { x: 34, y: 114, size: 19, weight: 600, fill: '#fff', family: MONO, spacing: 1 }) +
      T('ALEX MORGAN', { x: 34, y: 152, size: 12, weight: 700, fill: '#fff', opacity: 0.9, spacing: 1.4 }) +
      T('VALID THRU', { x: 178, y: 136, size: 8.5, weight: 600, fill: '#fff', opacity: 0.55, spacing: 0.8 }) +
      T('09/29', { x: 178, y: 152, size: 13, weight: 700, fill: '#fff', family: MONO }) +
      `<g class="${K.cls('sheen')}"><rect x="-50" y="0" width="60" height="190" fill="${K.url('sheen')}" transform="skewX(-22)"/></g>` +
      `</g>`;
    const css = anim(K, 'sheen', '0%{transform:translateX(0)}55%,100%{transform:translateX(430px)}', { dur: 3.6, ease: 'ease-in-out' });
    add({ id, name: 'Payment Card', desc: 'Premium dark credit card with gold chip, contactless waves and a looping holographic sheen.', tags: ['payment', 'credit-card', 'finance', 'checkout', 'fintech', 'sheen'], body, css, defs, w: 320, h: 190 });
  }

  /* ----------------------------- NEWSLETTER CARD ----------------------------- */
  {
    const id = 'ui-card-newsletter', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 18 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="320" height="190" rx="26" fill="#FFFFFF"/></g>` +
      `<circle cx="46" cy="46" r="20" fill="${P.surface}"/>` +
      `<g transform="translate(34,34) scale(.9)" color="${P.primary}">${icon('mail', 0, 0, 24)}</g>` +
      T('Stay in the loop', { x: 78, y: 44, size: 18, weight: 800, fill: P.ink }) +
      T('Product updates, new assets and design tips.', { x: 78, y: 62, size: 12, weight: 500, fill: P.ink, opacity: 0.55 }) +
      `<rect x="30" y="84" width="280" height="50" rx="25" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.6"/>` +
      `<g transform="translate(44,97) scale(.85)" color="${P.deep}">${icon('mail', 0, 0, 24)}</g>` +
      T('Enter your email', { x: 78, y: 114.5, size: 14, weight: 500, fill: P.ink, opacity: 0.45 }) +
      `<rect class="${K.cls('caret')}" x="194" y="100" width="2" height="18" rx="1" fill="${P.primary}"/>` +
      `<g class="${K.cls('btn')}"><rect x="198" y="89" width="106" height="40" rx="20" fill="${K.url('btn')}"/>` +
      `<circle cx="236" cy="109" r="12" fill="#fff" opacity=".2"/>` +
      `<path d="M232 109 H241 M234 105 L230 109 L234 113" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('Subscribe', { x: 250, y: 114, size: 13, weight: 700, fill: '#fff' }) + `</g>` +
      `<path class="${K.cls('plane')}" d="M36 160 C 50 140 66 150 80 140" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 6"/>` +
      `<path class="${K.cls('plane')}" d="M84 140 l8 -4 l-3 9 l-3 -3 z" fill="${P.accent}"/>` +
      T('Join 12,000+ designers. No spam, ever.', { x: 100, y: 164, size: 12, weight: 500, fill: P.ink, opacity: 0.55 });
    const css =
      anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1.1, ease: 'steps(1,end)' }) +
      anim(K, 'btn', '0%,100%{transform:translateX(0)}50%{transform:translateX(-3px)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'plane', '0%,100%{transform:translate(0px,0px);opacity:1}50%{transform:translate(6px,-5px);opacity:.75}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Newsletter Signup Card', desc: 'Email capture card with icon, focused input and a floating subscribe button.', tags: ['newsletter', 'signup', 'email', 'subscribe', 'marketing'], body, css, defs, w: 340, h: 210 });
  }

  /* --------------------------- REVIEW SUMMARY CARD --------------------------- */
  {
    const id = 'ui-card-reviews', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#E2E8F0', accent: '#F59E0B', surface: '#F8FAFC', ink: '#1E1B4B' }));
    const defs = softShadow(K, 'sh', { dy: 10, blur: 14, color: '#1E1B4B', opacity: 0.14, pad: 20 });
    const rows = [['5', 0.82, '#22C55E'], ['4', 0.12, '#84CC16'], ['3', 0.04, '#F59E0B'], ['2', 0.015, '#FB923C'], ['1', 0.005, '#F43F5E']];
    const bars = rows.map(([n, p, c], i) => {
      const y = 62 + i * 22;
      return T(n, { x: 150, y: y + 9, size: 11.5, weight: 700, fill: P.ink, anchor: 'end', opacity: 0.7 }) +
        `<rect x="158" y="${y}" width="80" height="8" rx="4" fill="${P.secondary}"/>` +
        `<rect class="${K.cls('grow')}" x="158" y="${y}" width="${(80 * p).toFixed(1)}" height="8" rx="4" fill="${c}" style="transform-origin:158px ${y + 4}px;animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1))"/>`;
    }).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="260" height="160" rx="24" fill="#FFFFFF"/></g>` +
      T('4.9', { x: 30, y: 58, size: 34, weight: 800, fill: P.ink }) +
      [0, 1, 2, 3, 4].map((i) => `<path d="${star5(36 + i * 17, 74, 7.4, 3.4)}" fill="${P.accent}"/>`).join('') +
      T('2,481 reviews', { x: 30, y: 100, size: 11.5, weight: 600, fill: P.ink, opacity: 0.55 }) +
      `<rect x="30" y="114" width="84" height="26" rx="13" fill="#22C55E" fill-opacity=".12"/>` +
      `<path d="M41 127 l3.5 3.5 l6.5 -7" fill="none" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('98% recommend', { x: 55, y: 131, size: 10.5, weight: 700, fill: '#15803D' }) +
      T('Based on verified buyers', { x: 30, y: 157, size: 10.5, weight: 500, fill: P.ink, opacity: 0.45 }) +
      `<path d="M132 34 V150" stroke="${P.secondary}" stroke-opacity=".7" stroke-width="1.4"/>` + bars;
    const css = anim(K, 'grow', '0%,100%{transform:scaleX(.35)}50%{transform:scaleX(1)}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: 'Review Summary Card', desc: 'Ratings breakdown card with average score, star row and animated distribution bars.', tags: ['reviews', 'rating', 'summary', 'analytics', 'stars', 'feedback'], body, css, defs, w: 280, h: 180 });
  }

  /* ------------------------------- CHAT THREAD ------------------------------- */
  {
    const id = 'ui-chat-thread', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'me', [[0, P.primary], [1, '#8B5CF6']]) +
      grad(K, 'av', [[0, '#FB7185'], [1, '#F59E0B']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.14, pad: 16 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="300" height="260" rx="26" fill="#FFFFFF"/></g>` +
      `<circle cx="46" cy="44" r="20" fill="${K.url('av')}"/>` +
      `<circle cx="46" cy="38" r="7" fill="#FFE4D6"/><path d="M34 58 Q34 46 46 46 Q58 46 58 58" fill="#FFE4D6"/>` +
      `<circle cx="62" cy="58" r="6" fill="#22C55E" stroke="#fff" stroke-width="2.4"/>` +
      T('Mia Chen', { x: 78, y: 42, size: 14.5, weight: 700, fill: P.ink }) +
      T('Online', { x: 78, y: 58, size: 11.5, weight: 600, fill: '#16A34A' }) +
      `<circle cx="282" cy="44" r="4" fill="${P.ink}" opacity=".3"/><circle cx="270" cy="44" r="4" fill="${P.ink}" opacity=".3"/><circle cx="258" cy="44" r="4" fill="${P.ink}" opacity=".3"/>` +
      `<path d="M24 78 H296" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.4"/>` +
      `<g class="${K.cls('in1')}"><rect x="26" y="94" width="192" height="44" rx="18" fill="${P.surface}" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.4"/>` +
      T('Hey! Did you see the new', { x: 42, y: 112, size: 13, weight: 500, fill: P.ink }) +
      T('HeySVGs character pack?', { x: 42, y: 129, size: 13, weight: 500, fill: P.ink }) + `</g>` +
      `<g class="${K.cls('out1')}"><rect x="86" y="150" width="210" height="44" rx="18" fill="${K.url('me')}"/>` +
      T('Just opened it — those little', { x: 102, y: 168, size: 13, weight: 600, fill: '#fff' }) +
      T('robots are adorable!', { x: 102, y: 185, size: 13, weight: 600, fill: '#fff' }) + `</g>` +
      `<circle cx="280" cy="198" r="9" fill="${P.primary}"/><path d="M276 198 l2.5 2.5 l4 -5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<g class="${K.cls('in2')}"><rect x="26" y="208" width="74" height="42" rx="18" fill="${P.surface}" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.4"/>` +
      [0, 1, 2].map((i) => `<circle class="${K.cls('d')}" cx="${46 + i * 17}" cy="229" r="5" fill="${i === 1 ? P.accent : P.primary}" style="animation-delay:calc(-${(i * 0.18).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('') + `</g>`;
    const css =
      anim(K, 'in1', '0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}', { dur: 3, ease: 'ease-in-out', delay: 0 }) +
      anim(K, 'out1', '0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}', { dur: 3, ease: 'ease-in-out', delay: 0.4 }) +
      anim(K, 'in2', '0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}', { dur: 3, ease: 'ease-in-out', delay: 0.8 }) +
      anim(K, 'd', '0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-5px);opacity:1}', { dur: 1.2, ease: 'ease-in-out' });
    add({ id, name: 'Chat Thread Widget', desc: 'Mini messenger window with a contact header, incoming and outgoing bubbles and a typing indicator.', tags: ['chat', 'messages', 'conversation', 'bubbles', 'support', 'messaging'], body, css, defs, w: 320, h: 280 });
  }

  /* ------------------------------ BROWSER WINDOW ----------------------------- */
  {
    const id = 'ui-window-browser', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'bar', [[0, '#6366F1'], [1, '#8B5CF6']]) +
      grad(K, 'img', [[0, '#FDE68A'], [1, '#FB923C']], 'd') +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.18, pad: 16 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="340" height="160" rx="20" fill="#FFFFFF"/></g>` +
      `<path d="M10 30 a20 20 0 0 1 20 -20 H330 a20 20 0 0 1 20 20 V46 H10 Z" fill="${P.surface}"/>` +
      `<circle cx="32" cy="28" r="5.5" fill="#FB7185"/><circle cx="50" cy="28" r="5.5" fill="#FBBF24"/><circle cx="68" cy="28" r="5.5" fill="#34D399"/>` +
      `<rect x="92" y="18" width="236" height="20" rx="10" fill="#fff" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.3"/>` +
      `<g transform="translate(100,20) scale(.62)" color="${P.primary}">${icon('lock', 0, 0, 24)}</g>` +
      T('heysvgs.design', { x: 118, y: 32.5, size: 11.5, weight: 600, fill: P.ink, opacity: 0.75 }) +
      `<circle class="${K.cls('spin')}" cx="312" cy="28" r="5" fill="none" stroke="${P.primary}" stroke-width="2" stroke-dasharray="18 12" stroke-linecap="round"/>` +
      `<rect x="24" y="58" width="130" height="14" rx="7" fill="${P.ink}" opacity=".85"/>` +
      `<rect x="24" y="80" width="180" height="8" rx="4" fill="${P.ink}" opacity=".18"/>` +
      `<rect x="24" y="94" width="150" height="8" rx="4" fill="${P.ink}" opacity=".18"/>` +
      `<rect x="24" y="116" width="84" height="26" rx="13" fill="${K.url('bar')}"/>` +
      T('Get started', { x: 66, y: 133, size: 11.5, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<rect x="118" y="116" width="72" height="26" rx="13" fill="none" stroke="${P.secondary}" stroke-width="1.6"/>` +
      T('Docs', { x: 154, y: 133, size: 11.5, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.7 }) +
      `<rect x="220" y="54" width="114" height="96" rx="14" fill="${K.url('img')}"/>` +
      `<circle cx="256" cy="84" r="12" fill="#fff" opacity=".85"/><path d="M222 134 L250 104 L268 122 L282 110 L334 150 V136 A10 10 0 0 0 324 126" fill="#fff" opacity=".35"/>` +
      `<path d="M220 140 l36 -34 l20 18 l16 -14 l42 36 v2 a12 12 0 0 1 -12 12 H232 a12 12 0 0 1 -12 -12 Z" fill="#fff" opacity=".35"/>` +
      `<rect x="10" y="150" width="340" height="6" fill="${P.primary}" opacity=".85" class="${K.cls('load')}" style="transform-origin:10px 153px"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 1.6, origin: '312px 28px' }) +
      anim(K, 'load', '0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}', { dur: 3, ease: 'ease-in-out' });
    add({ id, name: 'Browser Window Mockup', desc: 'Stylised browser frame with traffic lights, address bar, skeleton hero and an animated loading bar.', tags: ['browser', 'window', 'mockup', 'web', 'skeleton', 'landing'], body, css, defs, w: 360, h: 180 });
  }

  /* --------------------------------- TOP BAR -------------------------------- */
  {
    const id = 'ui-topbar', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) +
      softShadow(K, 'sh', { dy: 8, blur: 12, color: '#312E81', opacity: 0.12, pad: 14 }) +
      grad(K, 'logo', [[0, '#6366F1'], [1, '#22D3EE']]);
    const links = [['Home', 172, true], ['Features', 250], ['Pricing', 332]];
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="500" height="56" rx="22" fill="#FFFFFF" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.5"/></g>` +
      `<rect x="28" y="24" width="28" height="28" rx="9" fill="${K.url('logo')}"/><path d="${sparkle(42, 38, 7, 2)}" fill="#fff"/>` +
      T('HeySVGs', { x: 64, y: 43.5, size: 15.5, weight: 800, fill: P.ink }) +
      links.map(([t, x, on]) => T(t, { x, y: 43.5, size: 13.5, weight: on ? 700 : 600, fill: on ? P.primary : P.ink, anchor: 'middle', opacity: on ? 1 : 0.65 })).join('') +
      `<rect class="${K.cls('ind')}" x="148" y="54" width="48" height="3.5" rx="1.75" fill="${P.primary}"/>` +
      T('Sign in', { x: 424, y: 43.5, size: 13, weight: 600, fill: P.ink, anchor: 'end', opacity: 0.7 }) +
      `<g class="${K.cls('cta')}"><rect x="434" y="22" width="58" height="32" rx="16" fill="${K.url('btn')}"/>` +
      T('Start', { x: 463, y: 42.5, size: 12.5, weight: 700, fill: '#fff', anchor: 'middle' }) + `</g>`;
    const css =
      anim(K, 'ind', '0%,100%{transform:scaleX(.6);opacity:.6}50%{transform:scaleX(1);opacity:1}', { dur: 2.4, ease: 'ease-in-out', origin: '172px 56px' }) +
      anim(K, 'cta', '0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Navbar — Floating Pill', desc: 'Floating pill navigation bar with gradient logo, links, active underline and a bobbing Start button.', tags: ['navbar', 'header', 'navigation', 'menu', 'bar', 'landing'], body, css, defs, w: 520, h: 76 });
  }

  /* --------------------------------- FOOTER --------------------------------- */
  {
    const id = 'ui-footer', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#22D3EE', surface: '#0F172A', ink: '#E2E8F0' }));
    const defs = grad(K, 'bg', [[0, '#0F172A'], [1, '#1E1B4B']], 'd') + `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="520" height="170" rx="24"/></clipPath>`;
    const cols = [
      ['Product', ['Features', 'Pricing', 'Changelog'], 180],
      ['Resources', ['Docs', 'Tutorials', 'Blog'], 290],
      ['Company', ['About', 'Careers', 'Contact'], 394],
    ];
    const body =
      `<g clip-path="${K.url('clip')}"><rect x="0" y="0" width="520" height="170" fill="${K.url('bg')}"/>` +
      `<circle cx="470" cy="10" r="90" fill="${P.primary}" opacity=".16"/><circle cx="30" cy="170" r="70" fill="${P.accent}" opacity=".1"/></g>` +
      `<rect x="34" y="28" width="28" height="28" rx="9" fill="${P.primary}"/><path d="${sparkle(48, 42, 7, 2)}" fill="#fff"/>` +
      T('HeySVGs', { x: 70, y: 47.5, size: 16, weight: 800, fill: '#fff' }) +
      T('Animated SVG assets for the', { x: 34, y: 78, size: 12, weight: 500, fill: P.ink, opacity: 0.65 }) +
      T('modern web. Free forever.', { x: 34, y: 95, size: 12, weight: 500, fill: P.ink, opacity: 0.65 }) +
      [0, 1, 2, 3].map((i) => `<g class="${K.cls('dot')}" style="animation-delay:calc(-${(i * 0.3).toFixed(2)}s * var(--svg-speed, 1))"><circle cx="${46 + i * 30}" cy="124" r="12" fill="#fff" fill-opacity=".08"/><circle cx="${46 + i * 30}" cy="124" r="4" fill="${i % 2 ? P.accent : P.secondary}"/></g>`).join('') +
      cols.map(([h, items, x]) => T(h, { x, y: 44, size: 12, weight: 700, fill: '#fff', spacing: 0.6 }) + items.map((it, i) => T(it, { x, y: 68 + i * 20, size: 12, weight: 500, fill: P.ink, opacity: 0.65 })).join('')).join('') +
      `<path d="M34 146 H486" stroke="#fff" stroke-opacity=".1" stroke-width="1.4"/>` +
      T('© 2026 HeySVGs. All rights reserved.', { x: 34, y: 161, size: 11, weight: 500, fill: P.ink, opacity: 0.5 }) +
      T('Privacy · Terms · Cookies', { x: 486, y: 161, size: 11, weight: 500, fill: P.ink, opacity: 0.5, anchor: 'end' });
    const css = anim(K, 'dot', '0%,100%{transform:translateY(0);opacity:.6}50%{transform:translateY(-3px);opacity:1}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Footer — Dark', desc: 'Dark rounded site footer with brand mark, link columns, bobbing social dots and a copyright bar.', tags: ['footer', 'bottom', 'links', 'dark', 'site', 'layout'], body, css, defs, w: 520, h: 170 });
  }

  return out;
}
