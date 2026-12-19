// Animated empty-state and hero illustrations (400x300 scenes).
import { makeSvg, pal, nsk, usedTokens, MONO } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { PAL, anim, twinkleCss, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildIllustrations() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css, defs, w = 400, h = 300 }) => {
    const full = `ill-${id.replace(/^ill-/, '')}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'illustrations', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'illustrations', file: `illustrations/${full}.svg`, name, title: name, desc, tags: [...tags, 'illustration', 'scene'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ---------------------------------- 404 ----------------------------------- */
  {
    const id = 'ill-404', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'big', [[0, '#8B5CF6'], [1, '#EC4899']], 'v') + grad(K, 'planet', [[0, '#818CF8'], [1, '#6D28D9']]) + softShadow(K, 'sh', { dy: 6, blur: 6, color: '#4C1D95', opacity: 0.22 });
    const body =
      `<circle cx="200" cy="122" r="112" fill="${P.surface}" opacity=".8"/>` +
      `<circle cx="200" cy="122" r="84" fill="none" stroke="${P.secondary}" stroke-width="1.6" stroke-dasharray="3 9" opacity=".7"/>` +
      `<ellipse cx="200" cy="120" rx="150" ry="46" fill="none" stroke="${P.secondary}" stroke-width="2" stroke-dasharray="5 11" opacity=".75"/>` +
      // orbiting planet
      `<g class="${K.cls('orb')}"><circle cx="350" cy="120" r="11" fill="${K.url('planet')}"/>` +
      `<ellipse cx="350" cy="120" rx="18" ry="5.5" fill="none" stroke="${P.accent}" stroke-width="2.2" transform="rotate(-22 350 120)"/></g>` +
      // small moon
      `<g class="${K.cls('float')}"><circle cx="66" cy="74" r="17" fill="${K.url('planet')}"/><circle cx="60" cy="68" r="5" fill="#fff" opacity=".3"/><circle cx="72" cy="80" r="3" fill="#fff" opacity=".25"/></g>` +
      // 404
      `<g class="${K.cls('bob')}">` +
      T('404', { x: 200, y: 169, size: 122, weight: 900, fill: P.deep, anchor: 'middle', opacity: 0.16, extra: 'letter-spacing="-2"' }) +
      T('404', { x: 200, y: 161, size: 122, weight: 900, fill: K.url('big'), anchor: 'middle', extra: 'letter-spacing="-2"' }) +
      `<path d="M120 178 H280" stroke="${P.secondary}" stroke-width="4" stroke-linecap="round" class="${K.cls('line')}"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(92, 134, 11, 3)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(318, 66, 9, 2.6)}" fill="#F472B6"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.6s * var(--svg-speed, 1))" d="${sparkle(300, 186, 7, 2.2)}" fill="#818CF8"/>` +
      T('Page not found', { x: 200, y: 236, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('This page drifted off into space.', { x: 200, y: 257, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 }) +
      `<rect x="146" y="270" width="108" height="28" rx="14" fill="${K.url('big')}"/>` +
      T('Back home', { x: 200, y: 288.5, size: 12.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'orb', 'to{transform:rotate(360deg)}', { dur: 9, ease: 'linear', origin: '200px 120px' }) +
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-8px) rotate(4deg)}', { dur: 4.2, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'line', '0%,100%{transform:scaleX(.6);opacity:.5}50%{transform:scaleX(1);opacity:1}', { dur: 2.8, ease: 'ease-in-out', origin: '200px 178px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: '404 — Lost in Space', desc: 'Playful 404 error scene with gradient numerals, an orbiting planet, a floating moon and twinkling stars.', tags: ['404', 'error', 'not-found', 'empty-state', 'space'], body, css, defs });
  }

  /* -------------------------------- EMPTY BOX -------------------------------- */
  {
    const id = 'ill-empty-box', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'box', [[0, '#FBBF24'], [1, '#F59E0B']], 'v') + grad(K, 'flap', [[0, '#FDE68A'], [1, '#FCD34D']], 'v') + grad(K, 'btn', [[0, '#F59E0B'], [1, '#EA580C']]) + softShadow(K, 'sh', { dy: 8, blur: 8, color: '#78350F', opacity: 0.22 });
    const body =
      `<ellipse cx="200" cy="196" rx="112" ry="14" fill="${P.deep}" opacity=".12"/>` +
      `<circle cx="200" cy="120" r="100" fill="${P.surface}" opacity=".9"/>` +
      // floating placeholders
      `<g class="${K.cls('float')}"><rect x="84" y="42" width="46" height="46" rx="12" fill="#fff" stroke="${P.primary}" stroke-width="2.4" stroke-dasharray="6 6"/><path d="M107 55 v20 M97 65 h20" stroke="${P.primary}" stroke-width="3" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('float')}" style="animation-delay:calc(-1.2s * var(--svg-speed, 1))"><rect x="268" y="50" width="42" height="42" rx="12" fill="#fff" stroke="${P.accent}" stroke-width="2.4" stroke-dasharray="6 6"/><circle cx="289" cy="71" r="8" fill="none" stroke="${P.accent}" stroke-width="3"/></g>` +
      `<circle class="${K.cls('tw')}" cx="326" cy="118" r="5" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" cx="62" cy="104" r="4" fill="${P.primary}"/>` +
      // box
      `<g filter="${K.url('sh')}">` +
      `<path d="M140 112 L102 110 L112 78 L152 96 Z" fill="${K.url('flap')}"/>` +
      `<path d="M260 112 L298 106 L290 74 L250 94 Z" fill="${K.url('flap')}"/>` +
      `<rect x="140" y="108" width="120" height="84" rx="10" fill="${K.url('box')}"/>` +
      `<path d="M140 118 Q140 108 150 108 H250 Q260 108 260 118 V138 H140 Z" fill="${P.deep}" opacity=".22"/>` +
      `<rect x="140" y="112" width="120" height="10" rx="4" fill="#FEF3C7" opacity=".55"/>` +
      `</g>` +
      `<g class="${K.cls('eyes')}" style="transform-box:view-box;transform-origin:200px 156px"><circle cx="182" cy="156" r="5.5" fill="${P.ink}"/><circle cx="218" cy="156" r="5.5" fill="${P.ink}"/><circle cx="184" cy="154" r="1.8" fill="#fff"/><circle cx="220" cy="154" r="1.8" fill="#fff"/></g>` +
      `<path d="M189 172 q11 -9 22 0" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>` +
      `<ellipse cx="168" cy="169" rx="7" ry="4" fill="${P.accent}" opacity=".35"/><ellipse cx="232" cy="169" rx="7" ry="4" fill="${P.accent}" opacity=".35"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(130, 66, 8, 2.4)}" fill="${P.primary}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.4s * var(--svg-speed, 1))" d="${sparkle(274, 128, 6.5, 2)}" fill="${P.primary}"/>` +
      T('Nothing here yet', { x: 200, y: 232, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Add your first item and it will show up right here.', { x: 200, y: 253, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 }) +
      `<rect x="136" y="268" width="128" height="28" rx="14" fill="${K.url('btn')}"/>` +
      `<path d="M163 282 h12 M169 276 v12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` +
      T('Add new item', { x: 186, y: 286.5, size: 12.5, weight: 700, fill: '#fff' });
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-9px) rotate(4deg)}', { dur: 3.6, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'eyes', '0%,42%,50%,92%,100%{transform:scaleY(1)}46%,96%{transform:scaleY(.12)}', { dur: 4.2, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Empty State — Open Box', desc: 'Cute cardboard box with blinking eyes, floating dashed placeholders and an “Add new item” button.', tags: ['empty', 'empty-state', 'box', 'onboarding', 'placeholder', 'no-data'], body, css, defs });
  }

  /* --------------------------------- ROCKET ---------------------------------- */
  {
    const id = 'ill-success-rocket', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'nose', [[0, P.primary], [1, '#8B5CF6']], 'd') + grad(K, 'win', [[0, '#38BDF8'], [1, '#2563EB']], 'd') + grad(K, 'flame', [[0, '#FDE047'], [1, '#F97316']], 'v') + grad(K, 'bg', [[0, '#EEF2FF'], [1, '#E0E7FF']], 'v') + grad(K, 'ok', [[0, '#22C55E'], [1, '#10B981']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 7, color: '#312E81', opacity: 0.28 });
    const cloud = (cx, cy, s, o) => `<g transform="translate(${cx},${cy}) scale(${s})" opacity="${o}"><circle cx="-24" cy="4" r="18" fill="#fff"/><circle cx="0" cy="-6" r="24" fill="#fff"/><circle cx="26" cy="4" r="17" fill="#fff"/><rect x="-42" y="4" width="84" height="20" rx="10" fill="#fff"/></g>`;
    const body =
      `<circle cx="200" cy="114" r="104" fill="${K.url('bg')}"/>` +
      `<circle cx="200" cy="114" r="82" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>` +
      cloud(72, 176, 0.9, 0.95) + cloud(326, 186, 0.78, 0.95) + cloud(200, 196, 0.52, 0.7) +
      // stars
      `<path class="${K.cls('tw')}" d="${sparkle(86, 62, 9, 2.6)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(318, 122, 7, 2.2)}" fill="#F472B6"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.3s * var(--svg-speed, 1))" cx="110" cy="112" r="3.5" fill="#818CF8"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.4s * var(--svg-speed, 1))" cx="300" cy="50" r="4" fill="${P.accent}"/>` +
      // rocket (tilted)
      `<g class="${K.cls('fly')}"><g transform="translate(186,120) rotate(38)">` +
      `<g class="${K.cls('flame')}"><path d="M-17 58 Q-14 96 0 112 Q14 96 17 58 Z" fill="${K.url('flame')}"/><path d="M-9 60 Q-6 84 0 94 Q6 84 9 60 Z" fill="#FEF08A"/></g>` +
      `<path d="M-22 26 Q-50 44 -44 74 Q-30 64 -16 62 Z" fill="#6366F1"/><path d="M22 26 Q50 44 44 74 Q30 64 16 62 Z" fill="#6366F1"/>` +
      `<path d="M0 -66 C 24 -42 30 8 23 58 H-23 C-30 8 -24 -42 0 -66 Z" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="2"/>` +
      `<path d="M0 -66 C 14 -50 21 -30 24 -10 H-24 C-21 -30 -14 -50 0 -66 Z" fill="${K.url('nose')}"/>` +
      `<rect x="-23" y="40" width="46" height="12" fill="#C7D2FE"/><rect x="-23" y="46" width="46" height="6" fill="#A5B4FC"/>` +
      `<circle cx="0" cy="2" r="15" fill="${K.url('win')}"/><circle cx="0" cy="2" r="15" fill="none" stroke="#E0E7FF" stroke-width="5"/><circle cx="-5" cy="-3" r="4" fill="#fff" opacity=".55"/>` +
      `<circle cx="0" cy="30" r="4" fill="#A5B4FC"/>` +
      `</g></g>` +
      // success badge
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:294px 146px"><g filter="${K.url('sh')}"><circle cx="294" cy="146" r="23" fill="${K.url('ok')}"/></g><path d="M283 146 l7.5 7.5 l14 -15" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      // confetti
      [[258, 70, '#FBBF24'], [332, 92, '#F472B6'], [66, 132, '#34D399'], [124, 44, '#818CF8'], [344, 132, '#FBBF24']].map(([x, y, c], i) => `<rect class="${K.cls('cf')}" x="${x - 4}" y="${y - 4}" width="8" height="8" rx="2" fill="${c}" style="animation-delay:calc(-${(i * 0.35).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('') +
      T("You're all set!", { x: 200, y: 236, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Launch complete — your project is live.', { x: 200, y: 257, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'fly', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(4px,-9px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'flame', '0%,100%{transform:scaleY(1) scaleX(1)}50%{transform:scaleY(.72) scaleX(1.12)}', { dur: 0.45, ease: 'ease-in-out', origin: '50% 8%' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'cf', '0%,100%{transform:translateY(0) rotate(0deg);opacity:1}50%{transform:translateY(-7px) rotate(90deg);opacity:.6}', { dur: 2.6, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Success — Rocket Launch', desc: 'Tilted rocket blasting off with a flickering flame, clouds, confetti and a green success badge.', tags: ['success', 'rocket', 'launch', 'complete', 'celebration', 'hero'], body, css, defs });
  }

  /* --------------------------------- SEARCH ---------------------------------- */
  {
    const id = 'ill-search-empty', K = nsk(id), P = pal('sky');
    const defs = grad(K, 'lens', [[0, '#E0F2FE'], [1, '#BAE6FD']], 'd') + grad(K, 'glass', [[0, '#38BDF8'], [1, '#2563EB']], 'd') + softShadow(K, 'sh', { dy: 8, blur: 9, color: '#0C4A6E', opacity: 0.2 });
    const body =
      `<circle cx="190" cy="116" r="104" fill="${P.surface}" opacity=".9"/>` +
      // floating docs
      `<g class="${K.cls('float')}"><g transform="translate(32,58) rotate(-9)"><rect x="0" y="0" width="62" height="78" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="2"/><rect x="12" y="16" width="24" height="8" rx="4" fill="${P.secondary}"/><path d="M12 36 H50 M12 46 H44 M12 56 H38" stroke="${P.secondary}" stroke-width="5" stroke-linecap="round"/></g></g>` +
      `<g class="${K.cls('float')}" style="animation-delay:calc(-1.4s * var(--svg-speed, 1))"><g transform="translate(300,44) rotate(8)"><rect x="0" y="0" width="58" height="72" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="2"/><circle cx="20" cy="24" r="9" fill="${P.secondary}"/><path d="M12 44 H46 M12 54 H38" stroke="${P.secondary}" stroke-width="5" stroke-linecap="round"/></g></g>` +
      // magnifier
      `<g filter="${K.url('sh')}"><circle cx="186" cy="114" r="54" fill="#fff" stroke="${K.url('glass')}" stroke-width="12"/>` +
      `<circle cx="186" cy="114" r="47" fill="${K.url('lens')}"/></g>` +
      `<path d="M232 160 L268 196" stroke="${K.url('glass')}" stroke-width="17" stroke-linecap="round"/>` +
      `<path d="M152 104 A 36 36 0 0 1 178 78" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>` +
      T('?', { x: 186, y: 134, size: 58, weight: 800, fill: P.primary, anchor: 'middle' }) +
      // little dots
      `<circle class="${K.cls('tw')}" cx="100" cy="170" r="6" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" cx="296" cy="140" r="5" fill="${P.primary}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" d="${sparkle(122, 52, 9, 2.6)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))" d="${sparkle(330, 176, 7, 2.2)}" fill="#F472B6"/>` +
      T('No results found', { x: 200, y: 236, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Try another keyword or clear a few filters.', { x: 200, y: 257, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-9px) rotate(3deg)}', { dur: 3.8, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Empty Search Results', desc: 'Magnifying glass with a question mark surrounded by floating document cards and sparkles.', tags: ['search', 'empty', 'no-results', 'magnifier', 'empty-state'], body, css, defs });
  }

  /* --------------------------------- UPLOAD ---------------------------------- */
  {
    const id = 'ill-upload-cloud', K = nsk(id), P = pal('ocean');
    const defs = grad(K, 'cloud', [[0, '#FFFFFF'], [1, '#DBEAFE']], 'v') + grad(K, 'arrow', [[0, '#3B82F6'], [1, '#1D4ED8']], 'd') + grad(K, 'bar', [[0, '#3B82F6'], [1, '#22D3EE']]) + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#1E3A8A', opacity: 0.18 });
    const body =
      `<circle cx="200" cy="124" r="106" fill="${P.surface}" opacity=".9"/>` +
      `<circle cx="200" cy="124" r="82" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>` +
      // rising files
      `<g class="${K.cls('rise')}"><g transform="translate(74,150)"><rect x="0" y="0" width="40" height="50" rx="8" fill="#fff" stroke="${P.secondary}" stroke-width="2.2"/><path d="M10 18 H30 M10 28 H26 M10 38 H22" stroke="${P.secondary}" stroke-width="4" stroke-linecap="round"/></g></g>` +
      `<g class="${K.cls('rise')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))"><g transform="translate(292,142)"><circle cx="21" cy="24" r="21" fill="#fff" stroke="${P.secondary}" stroke-width="2.2"/><path d="M21 15 v18 M14 23 l7 -8 l7 8" fill="none" stroke="${P.primary}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></g>` +
      // cloud
      `<g filter="${K.url('sh')}" fill="${K.url('cloud')}">` +
      `<circle cx="156" cy="112" r="34"/><circle cx="204" cy="94" r="46"/><circle cx="250" cy="114" r="32"/><rect x="124" y="108" width="156" height="46" rx="23"/>` +
      `</g>` +
      `<circle cx="156" cy="112" r="33" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>` +
      // arrow
      `<g class="${K.cls('up')}"><path d="M200 86 V142 M178 108 L200 86 L222 108" fill="none" stroke="${K.url('arrow')}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      // progress
      `<rect x="142" y="176" width="116" height="9" rx="4.5" fill="#DBEAFE"/>` +
      `<rect class="${K.cls('fill')}" x="142" y="176" width="116" height="9" rx="4.5" fill="${K.url('bar')}" style="transform-origin:142px 180.5px"/>` +
      `<path d="${sparkle(104, 64, 9, 2.6)}" class="${K.cls('tw')}" fill="${P.accent}"/>` +
      `<path d="${sparkle(304, 74, 8, 2.4)}" class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" fill="#60A5FA"/>` +
      T('Upload your files', { x: 200, y: 236, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Drag & drop or browse — up to 50 MB per file.', { x: 200, y: 257, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'up', '0%,100%{transform:translateY(3px)}50%{transform:translateY(-7px)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'rise', '0%,100%{transform:translateY(4px);opacity:.5}50%{transform:translateY(-8px);opacity:1}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'fill', '0%{transform:scaleX(.08)}70%,100%{transform:scaleX(1)}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Upload to Cloud', desc: 'Cloud with an upward arrow, rising file icons and an animated progress bar for upload screens.', tags: ['upload', 'cloud', 'files', 'progress', 'dropzone', 'hero'], body, css, defs });
  }

  /* ------------------------------ NO CONNECTION ------------------------------ */
  {
    const id = 'ill-no-connection', K = nsk(id), P = pal('slate');
    const defs = grad(K, 'wifi', [[0, '#64748B'], [1, '#334155']], 'v') + softShadow(K, 'sh', { dy: 8, blur: 9, color: '#0F172A', opacity: 0.2 });
    const body =
      `<circle cx="200" cy="120" r="106" fill="${P.surface}" opacity=".95"/>` +
      `<circle cx="200" cy="120" r="82" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>` +
      // wifi arcs
      `<g class="${K.cls('pulse')}" filter="${K.url('sh')}">` +
      `<path d="M126 112 A 100 100 0 0 1 274 112" fill="none" stroke="${K.url('wifi')}" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M148 138 A 70 70 0 0 1 252 138" fill="none" stroke="#94A3B8" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M170 164 A 40 40 0 0 1 230 164" fill="none" stroke="${P.accent}" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="200" cy="188" r="10" fill="${P.deep}"/></g>` +
      // slash
      `<path d="M146 64 L258 196" stroke="#fff" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M146 64 L258 196" stroke="#EF4444" stroke-width="12" stroke-linecap="round"/>` +
      // alert badge
      `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:296px 72px"><circle cx="296" cy="72" r="22" fill="#EF4444"/><path d="M296 62 V75" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/><circle cx="296" cy="83" r="2.8" fill="#fff"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(100, 72, 9, 2.6)}" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.2s * var(--svg-speed, 1))" cx="306" cy="166" r="5" fill="#94A3B8"/>` +
      T('Connection lost', { x: 200, y: 238, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Check your internet connection and try again.', { x: 200, y: 259, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 }) +
      `<rect x="148" y="272" width="104" height="26" rx="13" fill="${P.ink}"/>` +
      `<path d="M170 286 a6 6 0 1 1 2 4.4 M172 280 v6 h-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('Retry', { x: 212, y: 289.5, size: 12.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.4, ease: 'ease-in-out', origin: '200px 188px' }) +
      anim(K, 'wob', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', { dur: 1.8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'No Connection', desc: 'Crossed-out Wi-Fi symbol with an alert badge and a retry button for offline and network-error states.', tags: ['offline', 'wifi', 'network', 'error', 'connection', 'empty-state'], body, css, defs });
  }

  /* -------------------------------- INBOX ZERO ------------------------------- */
  {
    const id = 'ill-inbox-zero', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'tray', [[0, '#2DD4BF'], [1, '#0D9488']], 'v') + grad(K, 'ok', [[0, '#22C55E'], [1, '#10B981']], 'd') + grad(K, 'card', [[0, '#FFFFFF'], [1, '#ECFDF5']], 'v') + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#134E4A', opacity: 0.2 });
    const body =
      `<circle cx="200" cy="124" r="104" fill="${P.surface}" opacity=".9"/>` +
      `<circle cx="200" cy="124" r="82" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".9"/>` +
      // floating message cards
      `<g class="${K.cls('float')}"><g transform="translate(64,48) rotate(-8)"><rect x="0" y="0" width="62" height="44" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="${P.secondary}"/><path d="M28 13 H50 M28 22 H44 M10 34 H40" stroke="${P.secondary}" stroke-width="4" stroke-linecap="round"/></g></g>` +
      `<g class="${K.cls('float')}" style="animation-delay:calc(-1.3s * var(--svg-speed, 1))"><g transform="translate(286,62) rotate(7)"><rect x="0" y="0" width="56" height="40" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="2"/><path d="M10 13 H46 M10 22 H38 M10 31 H28" stroke="${P.secondary}" stroke-width="4" stroke-linecap="round"/></g></g>` +
      // letter rising out of tray
      `<g class="${K.cls('letter')}"><g transform="translate(146,56) rotate(-4)"><rect x="0" y="0" width="108" height="74" rx="10" fill="${K.url('card')}" stroke="${P.secondary}" stroke-width="2"/>` +
      `<circle cx="26" cy="26" r="12" fill="${K.url('ok')}"/><path d="M20 26 l4.2 4.4 l8 -9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M46 22 H92 M46 32 H82 M16 48 H92 M16 58 H70" stroke="${P.secondary}" stroke-width="5" stroke-linecap="round"/></g></g>` +
      // tray
      `<g filter="${K.url('sh')}">` +
      `<path d="M118 118 H282 V178 A18 18 0 0 1 264 196 H136 A18 18 0 0 1 118 178 Z" fill="${K.url('tray')}"/>` +
      `<path d="M118 138 H162 L174 156 H226 L238 138 H282 V150 H118 Z" fill="#0F766E" opacity=".35"/>` +
      `<path d="M118 138 H162 L174 156 H226 L238 138 H282" fill="none" stroke="#99F6E4" stroke-width="3" stroke-linejoin="round" opacity=".9"/>` +
      `</g>` +
      `<rect x="136" y="166" width="128" height="6" rx="3" fill="#fff" opacity=".22"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(112, 104, 9, 2.6)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(308, 130, 8, 2.4)}" fill="#2DD4BF"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" cx="86" cy="152" r="5" fill="${P.accent}"/>` +
      T('Inbox zero!', { x: 200, y: 236, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('You have cleared every conversation. Enjoy the calm.', { x: 200, y: 257, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(3deg)}', { dur: 3.8, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'letter', '0%,100%{transform:translateY(5px)}50%{transform:translateY(-6px)}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Inbox Zero', desc: 'Teal inbox tray with a checked letter rising out and floating message cards to celebrate an empty inbox.', tags: ['inbox', 'zero', 'empty', 'done', 'messages', 'email'], body, css, defs });
  }

  /* ------------------------------- COMING SOON ------------------------------- */
  {
    const id = 'ill-coming-soon', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'tile', [[0, '#4F46E5'], [1, '#7C3AED']], 'd') + grad(K, 'btn', [[0, '#A855F7'], [1, '#EC4899']]) + softShadow(K, 'sh', { dy: 7, blur: 8, color: '#3B0764', opacity: 0.28 });
    const tiles = [{ x: 49, v: '04', l: 'DAYS' }, { x: 161, v: '12', l: 'HOURS' }, { x: 273, v: '38', l: 'MINUTES' }];
    let body =
      `<circle cx="200" cy="120" r="108" fill="${P.surface}" opacity=".85"/>` +
      `<circle cx="200" cy="120" r="88" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>`;
    tiles.forEach((t, i) => {
      body += `<g class="${K.cls('tile')}" style="animation-delay:calc(-${(i * 0.2).toFixed(1)}s * var(--svg-speed, 1))">` +
        `<g filter="${K.url('sh')}"><rect x="${t.x}" y="62" width="78" height="86" rx="18" fill="${K.url('tile')}"/></g>` +
        `<rect x="${t.x + 6}" y="68" width="66" height="40" rx="12" fill="#fff" opacity=".08"/>` +
        T(t.v, { x: t.x + 39, y: 122, size: 38, weight: 800, fill: '#fff', anchor: 'middle', family: MONO }) +
        T(t.l, { x: t.x + 39, y: 174, size: 10.5, weight: 800, fill: P.deep, anchor: 'middle', spacing: 1.6 }) +
        `</g>`;
    });
    body +=
      `<g class="${K.cls('blink')}"><circle cx="147" cy="96" r="4" fill="${P.primary}"/><circle cx="147" cy="118" r="4" fill="${P.primary}"/></g>` +
      `<g class="${K.cls('blink')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))"><circle cx="259" cy="96" r="4" fill="${P.primary}"/><circle cx="259" cy="118" r="4" fill="${P.primary}"/></g>` +
      `<g class="${K.cls('float')}"><g transform="translate(44,30) rotate(-18)"><g filter="${K.url('sh')}"><path d="M0 0 L26 10 L14 14 L10 26 Z" fill="${P.primary}"/></g></g></g>` +
      `<g class="${K.cls('float')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))"><g transform="translate(326,26) rotate(14)"><g filter="${K.url('sh')}"><path d="M0 0 L26 10 L14 14 L10 26 Z" fill="${P.accent}"/></g></g></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(86, 110, 10, 2.8)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(362, 96, 9, 2.6)}" fill="#F472B6"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.6s * var(--svg-speed, 1))" d="${sparkle(112, 186, 7, 2.2)}" fill="${P.primary}"/>` +
      T('Coming soon', { x: 200, y: 228, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Something new is on its way. Stay tuned!', { x: 200, y: 249, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 }) +
      `<rect x="146" y="262" width="108" height="28" rx="14" fill="${K.url('btn')}"/>` +
      T('Notify me', { x: 200, y: 280.5, size: 12.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'tile', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'blink', '0%,100%{opacity:1}50%{opacity:.2}', { dur: 1, ease: 'ease-in-out' }) +
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-8px) rotate(5deg)}', { dur: 3.6, ease: 'ease-in-out', origin: 'self' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Coming Soon — Countdown', desc: 'Countdown tiles reading 04 : 12 : 38 with blinking separators, paper planes and sparkles.', tags: ['coming-soon', 'countdown', 'timer', 'launch', 'teaser'], body, css, defs });
  }

  /* --------------------------------- ERROR ----------------------------------- */
  {
    const id = 'ill-error-500', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'cloud', [[0, '#E2E8F0'], [1, '#CBD5E1']], 'v') + grad(K, 'warn', [[0, '#FB7185'], [1, '#E11D48']], 'd') + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#7F1D1D', opacity: 0.22 });
    const body =
      `<circle cx="200" cy="122" r="106" fill="${P.surface}" opacity=".9"/>` +
      `<circle cx="200" cy="122" r="82" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>` +
      // cloud puffs
      `<g class="${K.cls('drift')}"><g filter="${K.url('sh')}" fill="${K.url('cloud')}">` +
      `<circle cx="146" cy="104" r="32"/><circle cx="192" cy="82" r="42"/><circle cx="238" cy="102" r="30"/><rect x="114" y="100" width="154" height="42" rx="21"/></g>` +
      `<circle cx="238" cy="102" r="30" fill="#E2E8F0"/><rect x="240" y="100" width="28" height="42" rx="14" fill="#E2E8F0"/></g>` +
      // warning triangle
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:200px 150px"><g filter="${K.url('sh')}"><path d="M200 98 L250 182 H150 Z" fill="${K.url('warn')}" stroke="${K.url('warn')}" stroke-width="16" stroke-linejoin="round"/></g>` +
      `<rect x="195.5" y="128" width="9" height="30" rx="4.5" fill="#fff"/><circle cx="200" cy="169" r="5" fill="#fff"/></g>` +
      // lightning bolts
      `<path class="${K.cls('flash')}" d="M112 142 L92 172 H108 L96 200 L128 164 H111 L124 142 Z" fill="${P.accent}"/>` +
      `<path class="${K.cls('flash')}" style="animation-delay:calc(-.4s * var(--svg-speed, 1))" d="M294 146 L278 170 H290 L280 192 L306 164 H293 L303 146 Z" fill="${P.accent}" opacity=".9"/>` +
      // rain drops
      `<g class="${K.cls('rain')}"><path d="M150 160 l-6 12 M252 158 l-6 12 M168 178 l-6 12 M236 174 l-6 12" stroke="${P.secondary}" stroke-width="4" stroke-linecap="round"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(84, 74, 9, 2.6)}" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="322" cy="88" r="5" fill="${P.primary}"/>` +
      T('Something went wrong', { x: 200, y: 238, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('We hit a snag on our end. Please try again in a moment.', { x: 200, y: 259, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'drift', '0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'flash', '0%,100%{opacity:1}50%{opacity:.35}', { dur: 1.4, ease: 'ease-in-out' }) +
      anim(K, 'rain', '0%{transform:translateY(0);opacity:0}30%{opacity:1}100%{transform:translateY(16px);opacity:0}', { dur: 1.6, ease: 'ease-in' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Error 500 — Storm Cloud', desc: 'Grumpy storm cloud with a pulsing warning triangle, lightning bolts and falling rain.', tags: ['error', '500', 'cloud', 'warning', 'storm', 'empty-state'], body, css, defs });
  }

  /* ------------------------------- MAINTENANCE ------------------------------- */
  {
    const id = 'ill-maintenance', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'gear', [[0, '#FBBF24'], [1, '#F59E0B']], 'd') + grad(K, 'tool', [[0, '#4F46E5'], [1, '#7C3AED']], 'd') + softShadow(K, 'sh', { dy: 7, blur: 8, color: '#78350F', opacity: 0.24 });
    const teeth = Array.from({ length: 8 }, (_, i) => `<rect x="161" y="44" width="18" height="28" rx="6" fill="${K.url('gear')}" transform="rotate(${i * 45} 170 112)"/>`).join('');
    const body =
      `<circle cx="200" cy="122" r="106" fill="${P.surface}" opacity=".9"/>` +
      `<circle cx="200" cy="122" r="84" fill="none" stroke="${P.secondary}" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/>` +
      // warning stripe base
      `<g class="${K.cls('warn')}"><path d="M52 190 H128 L140 176 H64 Z" fill="${P.accent}"/>` +
      `<path d="M72 186 l8 -10 M92 186 l8 -10 M112 186 l8 -10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>` +
      `<rect x="48" y="190" width="84" height="9" rx="4.5" fill="${P.ink}" opacity=".85"/>` +
      `<rect x="58" y="199" width="6" height="12" rx="2" fill="${P.ink}" opacity=".6"/><rect x="116" y="199" width="6" height="12" rx="2" fill="${P.ink}" opacity=".6"/>` +
      // gear
      `<g filter="${K.url('sh')}"><g class="${K.cls('spin')}" style="transform-origin:170px 112px">${teeth}` +
      `<circle cx="170" cy="112" r="52" fill="${K.url('gear')}"/><circle cx="170" cy="112" r="34" fill="#FEF3C7"/><circle cx="170" cy="112" r="17" fill="#F59E0B"/><circle cx="170" cy="112" r="8" fill="${P.surface}"/></g></g>` +
      `<path d="M136 92 A 42 42 0 0 1 160 72" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>` +
      // wrench card
      `<g class="${K.cls('float')}"><g transform="translate(244,132) rotate(10)"><g filter="${K.url('sh')}"><rect x="0" y="0" width="74" height="74" rx="20" fill="${K.url('tool')}"/></g>` +
      `<g transform="translate(13,13) scale(2)" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-4.1a6 6 0 0 1-7.9 8.2l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></g></g></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(258, 84, 10, 2.8)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(312, 186, 8, 2.4)}" fill="${P.primary}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1))" cx="84" cy="70" r="5" fill="${P.primary}"/>` +
      T('Under maintenance', { x: 200, y: 238, size: 22, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T("We're tuning things up. We'll be back online shortly.", { x: 200, y: 259, size: 13, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 10, ease: 'linear' }) +
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}', { dur: 3.4, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'warn', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 3, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    add({ id, name: 'Maintenance — Gear & Wrench', desc: 'Spinning amber gear next to a floating wrench tile with a striped warning barrier for maintenance pages.', tags: ['maintenance', 'gear', 'wrench', 'repair', 'status', 'hero'], body, css, defs });
  }

  return out;
}
