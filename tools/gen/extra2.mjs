// Extra assets — part 2: more UI panels, illustrations, line icons and mascots.
import { makeSvg, pal, nsk, usedTokens, n, FONT, MONO } from '../lib/core.mjs';
import { sparkle, star5, heart } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

const CHECK = 'M4.5 12.5l5 5L20 6.5';

export function buildExtra2() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category, 'animated'], tokens, animated: !!css.trim(), w, h, svg });
  };
  const U = (o) => add({ category: 'ui', prefix: 'ui-', ...o });
  const I = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const Ic = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const C = (o) => add({ category: 'characters', prefix: 'char-', w: 240, h: 240, ...o });

  /* ───────────────────────────── UI (+6) ───────────────────────────── */
  {
    const K = nsk('ui-quote-card'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#1E1B4B', opacity: 0.16 }) + grad(K, 'ava', [[0, '#818CF8'], [1, '#6366F1']], 'd');
    const stars = Array.from({ length: 5 }, (_, i) => `<path class="${K.cls('st')}" style="animation-delay:calc(-${(0.2 + i * 0.16).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" d="${star5(314 + i * 16, 62, 6.4, 2.8)}" fill="${P.accent}"/>`).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="200" rx="24" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2"/></g>` +
      `<path d="M52 92 C 44 92 40 86 40 78 C 40 64 52 56 66 56 V68 C 58 68 54 72 54 78 H 66 V92 Z M84 92 C 76 92 72 86 72 78 C 72 64 84 56 98 56 V68 C 90 68 86 72 86 78 H 98 V92 Z" fill="${P.primary}" opacity=".22" class="${K.cls('q')}"/>` +
      stars +
      T('“This kit cut our onboarding build from three days to one afternoon. Every component already knows our brand.”', { x: 52, y: 122, size: 13, weight: 600, fill: P.ink, family: FONT, extra: 'x="52"' }).replace('<text x="52" y="122"', '<text x="52" y="122"').replace('>“This kit', '><tspan x="52" dy="0">“This kit').replace('our brand.”</text>', 'our brand.”</tspan></text>') +
      `<circle cx="68" cy="170" r="20" fill="${K.url('ava')}"/><circle cx="68" cy="164" r="7" fill="#fff" opacity=".9"/><path d="M54 182 a15 12 0 0 1 28 0" fill="#fff" opacity=".9"/>` +
      T('Maya Chen', { x: 100, y: 168, size: 13.5, weight: 700, fill: P.ink }) + T('Head of Design, Loopwise', { x: 100, y: 184, size: 11, weight: 500, fill: '#64748B' }) +
      `<rect x="306" y="164" width="52" height="22" rx="11" fill="${P.secondary}" opacity=".6"/>` + T('5.0', { x: 332, y: 179, size: 11.5, weight: 700, fill: P.deep, anchor: 'middle' });
    // two-line quote via tspans
    body.replace(/<text x="52" y="122"[^>]*>.*?<\/text>/, T('“This kit cut our onboarding build from', { x: 52, y: 124, size: 13, weight: 600, fill: P.ink }));
    const quote = T('“This kit cut our onboarding build from', { x: 52, y: 124, size: 13, weight: 600, fill: P.ink }) + T('three days to one afternoon. Every component', { x: 52, y: 142, size: 13, weight: 600, fill: P.ink }) + T('already knows our brand.”', { x: 52, y: 160 - 44, size: 13, weight: 600, fill: P.ink });
    void quote;
    const full =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="200" rx="24" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2"/></g>` +
      `<g class="${K.cls('q')}"><path d="M52 92 C 44 92 40 86 40 78 C 40 64 52 56 66 56 V68 C 58 68 54 72 54 78 H 66 V92 Z M84 92 C 76 92 72 86 72 78 C 72 64 84 56 98 56 V68 C 90 68 86 72 86 78 H 98 V92 Z" fill="${P.primary}" opacity=".22"/></g>` +
      stars +
      T('“This kit cut our onboarding build from', { x: 52, y: 118, size: 13, weight: 600, fill: P.ink }) +
      T('three days to one afternoon. Every component', { x: 52, y: 136, size: 13, weight: 600, fill: P.ink }) +
      T('already knows our brand.”', { x: 52, y: 154, size: 13, weight: 600, fill: P.ink }) +
      `<circle cx="68" cy="178" r="18" fill="${K.url('ava')}"/><circle cx="68" cy="173" r="6.5" fill="#fff" opacity=".9"/><path d="M56 189 a13 10 0 0 1 24 0" fill="#fff" opacity=".9"/>` +
      T('Maya Chen', { x: 96, y: 176, size: 13.5, weight: 700, fill: P.ink }) + T('Head of Design, Loopwise', { x: 96, y: 191, size: 11, weight: 500, fill: '#64748B' }) +
      `<rect x="306" y="166" width="52" height="22" rx="11" fill="${P.secondary}" opacity=".6"/>` + T('5.0', { x: 332, y: 181, size: 11.5, weight: 700, fill: P.deep, anchor: 'middle' });
    const css =
      anim(K, 'st', '0%,100%{transform:scale(.7);opacity:.4}50%{transform:scale(1.15);opacity:1}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'q', '0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.08);opacity:1}', { dur: 3.2, ease: 'ease-in-out', origin: 'self' });
    U({ id: 'ui-quote-card', name: 'Testimonial Card — Quote', desc: 'Rounded quote card with animated quote mark, twinkling five-star row, avatar and rating pill.', tags: ['testimonial', 'quote', 'review', 'stars', 'card', 'social-proof'], body: full, css, defs, w: 400, h: 240 });
  }
  {
    const K = nsk('ui-poll-results'), P = pal('mint');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#134E4A', opacity: 0.16 });
    const opts = [{ l: 'Design system', pct: 62, c: P.primary }, { l: 'Animations', pct: 48, c: '#38BDF8' }, { l: 'Dark mode', pct: 35, c: P.accent }];
    const rows = opts.map((o, i) => {
      const y = 96 + i * 48;
      return `<g class="${K.cls('row')}" style="animation-delay:calc(-${(i * 0.25).toFixed(2)}s * var(--svg-speed, 1))"><rect x="40" y="${y}" width="320" height="34" rx="12" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.8"/>` +
        `<rect class="${K.cls('fill')}" style="animation-delay:calc(-${(i * 0.25).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:44px ${y + 17}px" x="44" y="${y + 4}" width="${n((316 * o.pct) / 100)}" height="26" rx="9" fill="${o.c}" opacity=".85"/>` +
        T(o.l, { x: 56, y: y + 22, size: 12, weight: 700, fill: P.ink }) + T(`${o.pct}%`, { x: 348, y: y + 22, size: 12, weight: 700, fill: o.c, anchor: 'end' }) + `</g>`;
    }).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="230" rx="24" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.4"/></g>` +
      `<rect x="36" y="38" width="120" height="22" rx="11" fill="${P.secondary}"/>` + T('LIVE POLL', { x: 96, y: 53, size: 10, weight: 700, fill: P.deep, anchor: 'middle', spacing: 1.4 }) +
      `<circle class="${K.cls('live')}" cx="356" cy="49" r="5" fill="#EF4444"/>` +
      T('What should we ship next?', { x: 40, y: 84, size: 15.5, weight: 700, fill: P.ink }) + rows +
      T('482 votes · ends in 2 days', { x: 40, y: 232, size: 11, weight: 500, fill: '#64748B' });
    const css =
      anim(K, 'row', '0%,100%{opacity:1}50%{opacity:.86}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'fill', '0%,100%{transform:scaleX(.55)}50%{transform:scaleX(1)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'live', '0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.8)}', { dur: 1.2, ease: 'ease-in-out', origin: '356px 49px' });
    U({ id: 'ui-poll-results', name: 'Poll Card — Live Results', desc: 'Poll card with three animated result bars, percentage labels and a pulsing LIVE dot.', tags: ['poll', 'survey', 'results', 'chart', 'vote', 'card'], body, css, defs, w: 400, h: 270 });
  }
  {
    const K = nsk('ui-file-uploader'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#1E1B4B', opacity: 0.14 }) + grad(K, 'b', [[0, '#6366F1'], [1, '#8B5CF6']], 'h');
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="190" rx="24" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2" stroke-dasharray="9 8"/></g>` +
      `<g class="${K.cls('bob')}" style="transform-box:view-box;transform-origin:200px 80px"><circle cx="200" cy="78" r="34" fill="${P.secondary}" opacity=".5"/><circle cx="200" cy="78" r="24" fill="${P.primary}"/>` +
      `<path d="M200 68 v20 M191 77 l9 -9 l9 9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M188 84 a10 10 0 0 1 2 -19 a13 13 0 0 1 25 4 a8 8 0 0 1 -2 15" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".0"/></g>` +
      T('Drop files to upload', { x: 200, y: 140, size: 15.5, weight: 700, fill: P.ink, anchor: 'middle' }) +
      T('PNG, SVG, GLB or PDF up to 50 MB', { x: 200, y: 158, size: 11, weight: 500, fill: '#64748B', anchor: 'middle', family: FONT }) +
      `<rect x="140" y="172" width="120" height="28" rx="14" fill="${K.url('b')}"/>` + T('Browse files', { x: 200, y: 190, size: 12, weight: 700, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'bob', '0%,100%{transform:translateY(-4px)}50%{transform:translateY(4px)}', { dur: 2.4, ease: 'ease-in-out' });
    U({ id: 'ui-file-uploader', name: 'Uploader — Drop Zone', desc: 'Dashed drop zone with a bobbing upload badge, helper text and gradient “Browse files” button.', tags: ['upload', 'dropzone', 'files', 'form', 'drag-drop'], body, css, defs, w: 400, h: 230 });
  }
  {
    const K = nsk('ui-order-timeline'), P = pal('mint');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#134E4A', opacity: 0.14 });
    const steps = [{ l: 'Order placed', s: '09:12 · Payment confirmed', done: true }, { l: 'Packed in warehouse', s: '10:40 · Aisle B, Bay 4', done: true }, { l: 'Out for delivery', s: '13:05 · Courier: Sam', done: true, live: true }, { l: 'Delivered', s: 'Estimated today, 17:30', done: false }];
    const rows = steps.map((st, i) => {
      const y = 102 + i * 46;
      return `<line x1="56" y1="${y}" x2="56" y2="${y + 46}" stroke="${i < 3 ? P.primary : P.secondary}" stroke-width="2.4" stroke-dasharray="${i < 2 ? '' : '4 5'}" opacity=".7"/>` +
        `<g class="${K.cls(st.live ? 'live' : 'dot')}" style="animation-delay:calc(-${(i * 0.3).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:56px ${y}px"><circle cx="56" cy="${y}" r="13" fill="${st.done ? (st.live ? P.accent : P.primary) : P.surface}" stroke="${st.done ? 'none' : P.primary}" stroke-width="2.4"/>` +
        (st.done ? `<path d="M50 ${y} l4.5 4.5 l8 -9" fill="none" stroke="${st.live ? '#fff' : '#fff'}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="56" cy="${y}" r="4.5" fill="${P.secondary}"/>`) + `</g>` +
        T(st.l, { x: 82, y: y + 1, size: 13, weight: 700, fill: st.done ? P.ink : '#64748B' }) + T(st.s, { x: 82, y: y + 16, size: 10.5, weight: 500, fill: '#64748B' });
    }).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="250" rx="24" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/></g>` +
      `<rect x="36" y="36" width="74" height="22" rx="11" fill="${P.secondary}"/>` + T('#A-2841', { x: 73, y: 51, size: 11, weight: 700, fill: P.deep, anchor: 'middle' }) +
      `<circle class="${K.cls('pulse')}" cx="364" cy="46" r="18" fill="${P.accent}" opacity=".25" style="transform-box:view-box;transform-origin:364px 46px"/>` +
      icon('truck', 352, 36, 20, '') +
      `<g color="${P.deep}">${icon('truck', 353, 37, 18, '')}</g>` + rows;
    const css =
      anim(K, 'live', '0%,100%{transform:scale(1)}50%{transform:scale(1.16)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'pulse', '0%{transform:scale(.7);opacity:.5}100%{transform:scale(1.5);opacity:0}', { dur: 2, ease: 'ease-out' });
    U({ id: 'ui-order-timeline', name: 'Order Timeline — Tracking', desc: 'Vertical delivery tracker with check ticks popping in, a live “out for delivery” step and pulsing truck badge.', tags: ['order', 'timeline', 'tracking', 'shipping', 'steps', 'ecommerce'], body, css, defs, w: 400, h: 290 });
  }
  {
    const K = nsk('ui-goal-progress'), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#78350F', opacity: 0.16 }) + grad(K, 'ring', [[0, '#FBBF24'], [1, '#F97316']], 'd');
    const R = 46, C0 = 2 * Math.PI * R, dash = (C0 * 0.76).toFixed(1);
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="180" rx="24" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2"/></g>` +
      `<circle cx="104" cy="110" r="${R}" fill="none" stroke="${P.secondary}" stroke-width="14" opacity=".5"/>` +
      `<g class="${K.cls('ring')}" style="transform-box:view-box;transform-origin:104px 110px"><circle cx="104" cy="110" r="${R}" fill="none" stroke="${K.url('ring')}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${dash} ${C0.toFixed(1)}" transform="rotate(-90 104 110)"/></g>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:104px 110px">` + T('76%', { x: 104, y: 110, size: 25, weight: 800, fill: P.ink, anchor: 'middle' }) + T('of goal', { x: 104, y: 128, size: 10.5, weight: 600, fill: '#92400E', anchor: 'middle' }) + `</g>` +
      T('Weekly Goal', { x: 178, y: 88, size: 17, weight: 700, fill: P.ink }) +
      T('Ship 12 features this sprint —', { x: 178, y: 106, size: 11.5, weight: 500, fill: '#64748B' }) +
      T('3 to go for a perfect week.', { x: 178, y: 122, size: 11.5, weight: 500, fill: '#64748B' }) +
      `<rect x="178" y="140" width="86" height="28" rx="14" fill="${P.primary}"/>` + T('9 / 12 done', { x: 221, y: 158, size: 11.5, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<path class="${K.cls('tw')}" d="${sparkle(338, 62, 9, 2.4)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'ring', '0%{transform:rotate(-90deg)}100%{transform:rotate(270deg)}', { dur: 2.4, ease: 'ease-in-out', iter: '1', fill: 'both' }).replace('rotate(-90deg)', 'rotate(0deg)').replace('rotate(270deg)', 'rotate(360deg)') +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.2);
    U({ id: 'ui-goal-progress', name: 'Goal Card — Weekly Progress', desc: 'Goal card with an animated circular progress ring at 76%, streak copy and amber CTA pill.', tags: ['goal', 'progress', 'ring', 'chart', 'dashboard', 'amber'], body, css, defs, w: 400, h: 220 });
  }
  {
    const K = nsk('ui-avatar-stack'), P = pal('coral');
    const defs = softShadow(K, 'sh', { dy: 6, blur: 9, color: '#881337', opacity: 0.16 });
    const cols = [['#FB7185', '#FDA4AF'], ['#F59E0B', '#FDE68A'], ['#38BDF8', '#BAE6FD'], ['#8B5CF6', '#DDD6FE'], ['#34D399', '#A7F3D0']];
    const faces = cols.map(([c1, c2], i) => `<g class="${K.cls('bob')}" style="animation-delay:calc(-${(i * 0.22).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${58 + i * 36}px 74px"><circle cx="${58 + i * 36}" cy="74" r="26" fill="${c1}" stroke="#fff" stroke-width="4"/><circle cx="${58 + i * 36}" cy="68" r="9" fill="${c2}"/><path d="M${40 + i * 36} 92 a18 14 0 0 1 36 0" fill="${c2}"/></g>`).join('');
    const body =
      `<g filter="${K.url('sh')}"><rect x="20" y="20" width="360" height="112" rx="26" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/></g>` +
      faces + `<circle cx="246" cy="74" r="26" fill="${P.ink}"/>` + T('+12', { x: 246, y: 80, size: 15, weight: 800, fill: '#fff', anchor: 'middle' }) +
      `<rect x="290" y="56" width="74" height="36" rx="18" fill="${P.secondary}" opacity=".55"/>` + T('4.9 ★', { x: 327, y: 79, size: 14, weight: 800, fill: P.deep, anchor: 'middle' });
    const css = anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 2.8, ease: 'ease-in-out' });
    U({ id: 'ui-avatar-stack', name: 'Avatar Stack — Social Proof', desc: 'Overlapping illustrated user avatars bobbing in sequence with a “+12” bubble and 4.9 star chip.', tags: ['avatar', 'stack', 'users', 'team', 'social-proof', 'rating'], body, css, defs, w: 400, h: 160 });
  }

  /* ───────────────────────────── ILLUSTRATIONS (+4) ───────────────────────────── */
  {
    const K = nsk('ill-payment-success'), P = pal('mint');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#134E4A', opacity: 0.18 }) + grad(K, 'card', [[0, '#0F766E'], [1, '#115E59']], 'd') + grad(K, 'cm', [[0, '#2DD4BF'], [1, '#0EA5E9']], 'd');
    const body =
      `<ellipse cx="200" cy="254" rx="128" ry="16" fill="${P.ink}" opacity=".08"/>` +
      `<circle cx="200" cy="140" r="104" fill="${P.secondary}" opacity=".4"/>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:200px 140px"><circle cx="200" cy="140" r="88" fill="none" stroke="${P.primary}" stroke-width="3" stroke-dasharray="6 10" opacity=".6"/></g>` +
      `<g filter="${K.url('sh')}"><rect x="128" y="76" width="144" height="94" rx="16" fill="${K.url('card')}"/>` +
      `<rect x="144" y="96" width="34" height="24" rx="5" fill="#FBBF24"/><rect x="144" y="140" width="64" height="8" rx="4" fill="#fff" opacity=".5"/><rect x="220" y="140" width="34" height="8" rx="4" fill="#fff" opacity=".5"/></g>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:200px 176px"><circle cx="200" cy="176" r="38" fill="${P.primary}" stroke="#fff" stroke-width="6"/>` +
      `<path class="${K.cls('tick')}" d="M182 176 l12 12 l24 -26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('c1')}"><circle cx="84" cy="92" r="24" fill="#FBBF24" stroke="${P.ink}" stroke-width="4"/><circle cx="84" cy="92" r="14" fill="none" stroke="${P.ink}" stroke-width="3" opacity=".45"/></g>` +
      `<g class="${K.cls('c2')}"><circle cx="318" cy="112" r="19" fill="#FB7185" stroke="${P.ink}" stroke-width="4"/><circle cx="318" cy="112" r="10" fill="none" stroke="${P.ink}" stroke-width="3" opacity=".45"/></g>` +
      `<g class="${K.cls('c3')}"><circle cx="300" cy="216" r="15" fill="#A78BFA" stroke="${P.ink}" stroke-width="4"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(98, 188, 12, 3.2)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(330, 62, 9, 2.4)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'pulse', '0%,100%{transform:rotate(0deg)}100%{transform:rotate(360deg)}', { dur: 24, ease: 'linear' }) +
      anim(K, 'c1', '0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-10px) rotate(8deg)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'c2', '0%,100%{transform:translateY(0) rotate(6deg)}50%{transform:translateY(-8px) rotate(-8deg)}', { dur: 3.8, ease: 'ease-in-out', delay: 0.4 }) +
      anim(K, 'c3', '0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}', { dur: 3, ease: 'ease-in-out', delay: 0.8 }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}45%{transform:scale(1.16)}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' }) + twinkleCss(K, 2.4);
    I({ id: 'ill-payment-success', name: 'Illustration — Payment Success', desc: 'Teal payment card with a popping check badge, floating coins and twinkling sparkles for checkout confirmation states.', tags: ['payment', 'success', 'checkout', 'card', 'coins', 'ecommerce'], body, css, defs });
  }
  {
    const K = nsk('ill-secure-login'), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#1E1B4B', opacity: 0.18 }) + grad(K, 'shg', [[0, '#6366F1'], [1, '#8B5CF6']], 'd') + grad(K, 'scr', [[0, '#EEF2FF'], [1, '#E0E7FF']], 'd');
    const body =
      `<ellipse cx="200" cy="262" rx="120" ry="14" fill="${P.ink}" opacity=".08"/>` +
      `<circle cx="200" cy="150" r="112" fill="${P.secondary}" opacity=".35"/>` +
      `<g filter="${K.url('sh')}"><rect x="96" y="72" width="128" height="168" rx="20" fill="${K.url('scr')}" stroke="${P.ink}" stroke-width="4"/>` +
      `<rect x="112" y="92" width="96" height="34" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="2.4"/>` + `<circle cx="130" cy="109" r="7" fill="${P.primary}"/>` +
      `<circle cx="156" cy="109" r="6" fill="${P.ink}" opacity=".75" class="${K.cls('dot')}"/><circle cx="172" cy="109" r="6" fill="${P.ink}" opacity=".75" class="${K.cls('dot')}"/><circle cx="188" cy="109" r="6" fill="${P.ink}" opacity=".75" class="${K.cls('dot')}"/></g>` +
      `<rect x="112" y="138" width="96" height="8" rx="4" fill="${P.secondary}" opacity=".8"/><rect x="112" y="156" width="66" height="8" rx="4" fill="${P.secondary}" opacity=".6"/>` +
      `<rect class="${K.cls('btn')}" style="transform-box:view-box;transform-origin:160px 206px" x="112" y="188" width="96" height="36" rx="12" fill="${P.primary}"/>` + T('Sign in', { x: 160, y: 211, size: 14, weight: 800, fill: '#fff', anchor: 'middle' }) +
      `<g class="${K.cls('float')}" style="transform-box:view-box;transform-origin:272px 146px"><path d="M272 88 L326 106 V148 C326 182 302 202 272 218 C242 202 218 182 218 148 V106 Z" fill="${K.url('shg')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path class="${K.cls('tick')}" d="M254 150 l13 13 l26 -28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('key')}"><circle cx="66" cy="176" r="15" fill="#FBBF24" stroke="${P.ink}" stroke-width="4"/><circle cx="66" cy="176" r="5" fill="${P.ink}"/><path d="M80 184 l30 18 M98 194 l8 -8 M106 199 l8 -8" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(72, 76, 11, 3)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(346, 62, 8, 2.2)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'btn', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'key', '0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'tick', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' }) +
      anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.25}', { dur: 1.2, ease: 'ease-in-out' }) +
      anim(K, 'scr', '', { dur: 1 }) .replace(/animation:[^;]+;/, '') + twinkleCss(K, 2.4);
    I({ id: 'ill-secure-login', name: 'Illustration — Secure Login', desc: 'Phone login screen with password dots, bobbing shield check, floating key and sparkles for auth and security screens.', tags: ['login', 'security', 'shield', 'password', 'key', 'auth'], body, css, defs });
  }
  {
    const K = nsk('ill-team-collab'), P = pal('sun');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#78350F', opacity: 0.16 }) + grad(K, 'b1', [[0, '#6366F1'], [1, '#8B5CF6']], 'd') + grad(K, 'b2', [[0, '#F472B6'], [1, '#FB7185']], 'd') + grad(K, 'b3', [[0, '#34D399'], [1, '#0EA5E9']], 'd');
    const person = (K2, x, y, c1, c2, cls, d) => `<g class="${K.cls(cls)}" style="animation-delay:calc(-${d}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y - 22}" r="22" fill="${c1}" stroke="${P.ink}" stroke-width="4"/><circle cx="${x - 7}" cy="${y - 26}" r="2.8" fill="${P.ink}"/><circle cx="${x + 7}" cy="${y - 26}" r="2.8" fill="${P.ink}"/><path d="M${x - 8} ${y - 15} q 8 7 16 0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/><path d="M${x - 34} ${y + 50} v -20 a 34 30 0 0 1 68 0 v 20 z" fill="${c2}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>` + (K2 ? `<circle cx="${x}" cy="${y + 30}" r="8" fill="#fff" opacity=".75"/>` : '') + `</g>`;
    const body =
      `<ellipse cx="200" cy="268" rx="140" ry="15" fill="${P.ink}" opacity=".08"/>` +
      `<path d="M44 250 C 40 200 60 176 96 168 M 356 250 C 360 200 340 176 304 168" fill="none" stroke="${P.secondary}" stroke-width="3" stroke-dasharray="5 8" stroke-linecap="round"/>` +
      person(false, 96, 176, '#FBBF24', K.url('b1'), 'p1', 0) +
      person(false, 304, 176, '#FB7185', K.url('b2'), 'p2', 0.35) +
      person(true, 200, 168, '#34D399', K.url('b3'), 'p3', 0.7) +
      `<g class="${K.cls('flag')}" style="transform-box:view-box;transform-origin:200px 88px"><path d="M200 44 V 108" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><path d="M200 46 C 222 36 244 56 268 46 V 84 C 244 94 222 74 200 84 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="200" cy="44" r="6" fill="${P.accent}" stroke="${P.ink}" stroke-width="3"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(52, 72, 11, 3)}" fill="${P.primary}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(346, 86, 10, 2.8)}" fill="${P.accent}"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.4s * var(--svg-speed, 1))" cx="60" cy="130" r="5" fill="#34D399"/>`;
    const css =
      anim(K, 'p1', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'p2', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'p3', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'flag', '0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}', { dur: 2.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    I({ id: 'ill-team-collab', name: 'Illustration — Team Collab', desc: 'Three friendly teammates bobbing together under a waving flag for about pages, team sections and community slides.', tags: ['team', 'collaboration', 'people', 'flag', 'community', 'about'], body, css, defs });
  }
  {
    const K = nsk('ill-newsletter'), P = pal('sky');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: '#0C4A6E', opacity: 0.18 }) + grad(K, 'env', [[0, '#38BDF8'], [1, '#6366F1']], 'd') + grad(K, 'pl', [[0, '#FDE68A'], [1, '#FB923C']], 'd');
    const body =
      `<ellipse cx="200" cy="256" rx="124" ry="15" fill="${P.ink}" opacity=".08"/>` +
      `<circle cx="200" cy="146" r="108" fill="${P.secondary}" opacity=".35"/>` +
      `<g class="${K.cls('float')}" style="transform-box:view-box;transform-origin:200px 150px" filter="${K.url('sh')}">` +
      `<rect x="104" y="104" width="192" height="128" rx="18" fill="${K.url('env')}" stroke="${P.ink}" stroke-width="4"/>` +
      `<path d="M108 112 L200 180 L292 112" fill="#fff" opacity=".28"/><path d="M108 112 L200 180 L292 112" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:200px 180px"><path d="${heart(200, 178, 15)}" fill="#FB7185" stroke="${P.ink}" stroke-width="3.5"/></g></g>` +
      `<g class="${K.cls('p1')}"><path d="M300 78 L358 52 L338 112 L318 92 Z" fill="${K.url('pl')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M300 78 L318 92 L338 112" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('p2')}"><path d="M86 86 L48 70 L62 112 L78 98 Z" fill="#A78BFA" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(64, 170, 11, 3)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(336, 184, 10, 2.8)}" fill="#fff"/>` +
      `<circle class="${K.cls('dot')}" cx="304" cy="146" r="5" fill="#FBBF24"/><circle class="${K.cls('dot')}" style="animation-delay:calc(-.7s * var(--svg-speed, 1))" cx="96" cy="148" r="4" fill="#F472B6"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-8px) rotate(1.5deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.2)}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'p1', '0%,100%{transform:translate(0px,0px) rotate(0deg)}50%{transform:translate(8px,-8px) rotate(8deg)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'p2', '0%,100%{transform:translate(0px,0px) rotate(0deg)}50%{transform:translate(-6px,-6px) rotate(-8deg)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.4;transform:translateY(-5px)}', { dur: 2.2, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    I({ id: 'ill-newsletter', name: 'Illustration — Newsletter', desc: 'Floating mail envelope with a beating heart seal, paper planes, dots and sparkles for newsletter and subscribe blocks.', tags: ['newsletter', 'email', 'subscribe', 'mail', 'paper-plane', 'marketing'], body, css, defs });
  }

  /* ───────────────────────────── ICONS (+14) ───────────────────────────── */
  const ico = (slug, label, tags, paths, motion) => {
    const id = `icon-${slug}`, K = nsk(id), P = pal('indigo');
    const M = {
      pulse: ['0%,100%{transform:scale(1)}50%{transform:scale(1.1)}', 2.4], bob: ['0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-1.8px) rotate(-4deg)}', 2.6],
      nudge: ['0%,100%{transform:translateX(0)}50%{transform:translateX(2.4px)}', 2.2], nudgeUp: ['0%,100%{transform:translateY(0)}50%{transform:translateY(-2.2px)}', 2.2],
      sway: ['0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}', 2.6], twinkle: ['0%,100%{transform:scale(.88) rotate(0deg);opacity:.85}50%{transform:scale(1.1) rotate(8deg);opacity:1}', 2.4],
      wobble: ['0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}', 2.4], drop: ['0%,100%{transform:translateY(-1px)}50%{transform:translateY(1.8px)}', 2.2],
    };
    const [frames, dur] = M[motion] || M.pulse;
    const body = `<g class="${K.cls('m')}" color="${P.ink}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:calc(-${(Math.round(slug.length * 0.37) % 9 * 0.23).toFixed(2)}s * var(--svg-speed, 1))">${paths}</g>`;
    const css = anim(K, 'm', frames, { dur, ease: 'ease-in-out', origin: 'self' });
    Ic({ id, name: `${label} Icon`, desc: `Animated line icon: ${label.toLowerCase()}. Tags: ${tags}.`, tags: [...tags.split(','), 'icon', 'line', motion], body, css, defs: '' });
  };
  ico('infinity', 'Infinity', 'loop,endless,forever,cloud', '<path d="M6.5 9.2c-1.7 0-2.7 1.2-2.7 2.8s1 2.8 2.7 2.8c3.4 0 6.6-5.6 11-5.6 1.7 0 2.7 1.2 2.7 2.8s-1 2.8-2.7 2.8c-4.4 0-7.6-5.6-11-5.6Z"/>', 'pulse');
  ico('magnet', 'Magnet', 'attract,pull,marketing,lead', '<path d="M6 4v9a6 6 0 0 0 12 0V4h-4v9a2 2 0 0 1-4 0V4H6Z"/><path d="M6 8h4M14 8h4"/>', 'bob');
  ico('backpack', 'Backpack', 'bag,travel,school,pack', '<path d="M7 9a5 5 0 0 1 10 0v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2M9 15h6v3H9z"/>', 'bob');
  ico('hourglass', 'Hourglass', 'time,wait,timer,loading', '<path d="M6 3h12M6 21h12M7 3c0 5 5 5.5 5 9s-5 4-5 9M17 3c0 5-5 5.5-5 9s5 4 5 9"/><path d="M10 18h4"/>', 'sway');
  ico('route', 'Route', 'path,map,workflow,journey', '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3.5 3.5 0 0 0 0-7h-6a3.5 3.5 0 0 1 0-7h6.5"/>', 'nudge');
  ico('anchor', 'Anchor', 'sea,stable,port,harbor', '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13H3a9 9 0 0 0 18 0h-2M8 10h8"/>', 'sway');
  ico('megaphone', 'Megaphone', 'announce,marketing,news,launch', '<path d="M4 10v4a1 1 0 0 0 1 1h3l8 4V5L8 9H5a1 1 0 0 0-1 1Z"/><path d="M7 15l1 5h3l-1-4"/><path d="M19 9a4 4 0 0 1 0 6"/>', 'wobble');
  ico('graduation-cap', 'Graduation Cap', 'education,learn,course,academy', '<path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z"/><path d="M6.5 11.8V16c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4.2M21 10v5"/>', 'nudgeUp');
  ico('telescope', 'Telescope', 'discover,search,explore,space', '<path d="M4 13 17 4l3 5L7 18l-3-5Z"/><path d="M9.5 16.2 7 21M13 13.5 18 21M11 9l3 5"/>', 'sway');
  ico('flask', 'Flask', 'lab,science,experiment,test', '<path d="M9 3h6M10 3v6l-5.2 8.6A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.4L14 9V3"/><path d="M7.5 15h9"/><circle cx="11" cy="18" r=".6" fill="currentColor"/>', 'bob');
  ico('coins', 'Coins', 'money,finance,stack,revenue', '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>', 'bob');
  ico('brain', 'Brain', 'ai,think,smart,intelligence', '<path d="M12 5a3 3 0 0 0-5.6-1.4A3 3 0 0 0 4 9a3.2 3.2 0 0 0 .5 5.4A3 3 0 0 0 9 19a3 3 0 0 0 3-2V5Z"/><path d="M12 5a3 3 0 0 1 5.6-1.4A3 3 0 0 1 20 9a3.2 3.2 0 0 1-.5 5.4A3 3 0 0 1 15 19a3 3 0 0 1-3-2"/><path d="M8 9h2M14 9h2M8.5 14h1.5M14 14h1.5"/>', 'pulse');
  ico('plug', 'Plug', 'connect,power,integration,api', '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8Z"/><path d="M12 17v4"/>', 'drop');
  ico('layers-plus', 'Layers Add', 'stack,add,new,design', '<path d="M12 4 3 8.5 12 13l9-4.5L12 4Z"/><path d="M3 12.5 12 17l4-2M21 12.5 14.5 15.7"/><path d="M18 15v6M15 18h6"/>', 'nudge');

  /* ───────────────────────────── CHARACTERS (+4) ───────────────────────────── */
  const blink = (cls, d = 3.6) => `@keyframes ${cls}{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}`;
  {
    const K = nsk('char-owl-astro'), P = pal('indigo'), id = 'char-owl-astro';
    const defs = grad(K, 'body', [[0, '#818CF8'], [1, '#6366F1']], 'd') + grad(K, 'belly', [[0, '#E0E7FF'], [1, '#C7D2FE']], 'd');
    const body =
      `<ellipse cx="120" cy="214" rx="62" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/>` +
      `<g class="${K.cls('bob')}">` +
      `<path d="M58 84 L44 52 L80 66 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/><path d="M182 84 L196 52 L160 66 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/>` +
      `<path d="M120 58 C 176 58 196 104 192 148 C 188 186 160 206 120 206 C 80 206 52 186 48 148 C 44 104 64 58 120 58 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5"/>` +
      `<ellipse cx="120" cy="160" rx="46" ry="36" fill="${K.url('belly')}" stroke="${P.ink}" stroke-width="3.5" opacity=".95"/>` +
      `<path d="${sparkle(104, 154, 9, 2.4)}" fill="${P.accent}"/><circle cx="132" cy="164" r="4" fill="${P.primary}"/><circle cx="122" cy="176" r="3" fill="${P.primary}"/>` +
      `<g class="${K.cls('wingL')}" style="transform-box:view-box;transform-origin:62px 132px"><path d="M56 108 C 30 126 28 168 54 180 C 58 160 60 138 70 118 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('wingR')}" style="transform-box:view-box;transform-origin:178px 132px"><path d="M184 108 C 210 126 212 168 186 180 C 182 160 180 138 170 118 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="4.5" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:96px 110px"><circle cx="96" cy="110" r="24" fill="#fff" stroke="${P.ink}" stroke-width="4.5"/><circle class="${K.cls('pup')}" cx="100" cy="112" r="11" fill="${P.ink}"/><circle cx="104" cy="107" r="3.6" fill="#fff"/></g>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:144px 110px;animation-delay:calc(-.02s * var(--svg-speed, 1))"><circle cx="144" cy="110" r="24" fill="#fff" stroke="${P.ink}" stroke-width="4.5"/><circle class="${K.cls('pup')}" cx="148" cy="112" r="11" fill="${P.ink}"/><circle cx="152" cy="107" r="3.6" fill="#fff"/></g>` +
      `<path d="M120 122 L130 136 L120 144 L110 136 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<ellipse cx="74" cy="138" rx="9" ry="5.5" fill="${P.blush}" opacity=".8"/><ellipse cx="166" cy="138" rx="9" ry="5.5" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M96 196 v12 M112 198 v12 M128 198 v12 M144 196 v12" stroke="${P.accent}" stroke-width="5" stroke-linecap="round"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(42, 44, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(202, 36, 7, 2)}" fill="${P.secondary}"/>`;
    const css =
      anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'sh', '0%,100%{transform:scaleX(1);opacity:.14}50%{transform:scaleX(.84);opacity:.1}', { dur: 3.2, ease: 'ease-in-out', origin: '120px 214px' }) +
      anim(K, 'wingL', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(12deg)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'wingR', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(-12deg)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'pup', '0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'eye', '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}', { dur: 3.8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    void blink;
    C({ id, name: 'Hoot Nova — Indigo Owl', desc: 'Animated mascot: a round indigo owl with big blinking eyes, a sparkling belly, waving wings and a diamond beak.', tags: ['owl', 'bird', 'indigo', 'purple', 'night', 'cute', 'mascot'], body, css, defs });
  }
  {
    const K = nsk('char-fox-ember'), P = pal('sun'), id = 'char-fox-ember';
    const defs = grad(K, 'fur', [[0, '#FDBA74'], [1, '#F97316']], 'd') + grad(K, 'tail', [[0, '#FDBA74'], [1, '#FB923C']], 'h');
    const body =
      `<ellipse cx="120" cy="216" rx="60" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/>` +
      `<g class="${K.cls('bob')}">` +
      `<g class="${K.cls('tailG')}" style="transform-box:view-box;transform-origin:162px 168px"><path d="M150 176 C 200 186 224 150 214 112 C 208 144 184 156 152 152 Z" fill="${K.url('tail')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M214 112 C 208 144 196 154 184 158 C 192 146 204 132 214 112 Z" fill="#FFF7ED"/></g>` +
      `<path d="M120 64 C 170 64 192 100 188 140 C 184 180 158 202 120 202 C 82 202 56 180 52 140 C 48 100 70 64 120 64 Z" fill="${K.url('fur')}" stroke="${P.ink}" stroke-width="5"/>` +
      `<path d="M62 92 L48 44 L92 68 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M178 92 L192 44 L148 68 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M60 82 L53 56 L76 70 Z" fill="${P.ink}" opacity=".55"/><path d="M180 82 L187 56 L164 70 Z" fill="${P.ink}" opacity=".55"/>` +
      `<path d="M120 118 C 148 118 168 140 160 158 C 152 176 136 184 120 184 C 104 184 88 176 80 158 C 72 140 92 118 120 118 Z" fill="#FFF7ED" stroke="${P.ink}" stroke-width="3.5"/>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:92px 112px"><circle cx="92" cy="112" r="9" fill="${P.ink}"/><circle cx="95" cy="108" r="3.2" fill="#fff"/></g>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:148px 112px"><circle cx="148" cy="112" r="9" fill="${P.ink}"/><circle cx="151" cy="108" r="3.2" fill="#fff"/></g>` +
      `<ellipse cx="120" cy="136" rx="9" ry="6.5" fill="${P.ink}"/><path d="M120 142 v8 M120 150 c -5 6 -14 5 -16 -1 M120 150 c 5 6 14 5 16 -1" fill="none" stroke="${P.ink}" stroke-width="3.5" stroke-linecap="round"/>` +
      `<ellipse cx="76" cy="134" rx="10" ry="6" fill="${P.blush}" opacity=".8"/><ellipse cx="164" cy="134" rx="10" ry="6" fill="${P.blush}" opacity=".8"/>` +
      `<ellipse cx="92" cy="202" rx="18" ry="10" fill="${P.ink}"/><ellipse cx="148" cy="202" rx="18" ry="10" fill="${P.ink}"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(40, 140, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(36, 62, 6.5, 2)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'sh', '0%,100%{transform:scaleX(1);opacity:.14}50%{transform:scaleX(.84);opacity:.1}', { dur: 3, ease: 'ease-in-out', origin: '120px 216px' }) +
      anim(K, 'tailG', '0%,100%{transform:rotate(-6deg)}50%{transform:rotate(10deg)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'eye', '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}', { dur: 3.6, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    C({ id, name: 'Ember Fox — Sunset Fox', desc: 'Animated mascot: an orange fox with tall ears, a white muzzle, a swishing bushy tail and blinking eyes.', tags: ['fox', 'ember', 'orange', 'sunset', 'cute', 'animal', 'mascot'], body, css, defs });
  }
  {
    const K = nsk('char-whale-sky'), P = pal('sky'), id = 'char-whale-sky';
    const defs = grad(K, 'body', [[0, '#7DD3FC'], [1, '#38BDF8']], 'd') + grad(K, 'belly', [[0, '#E0F2FE'], [1, '#BAE6FD']], 'd');
    const body =
      `<ellipse cx="120" cy="210" rx="64" ry="11" fill="${P.primary}" opacity=".22" class="${K.cls('sh')}"/>` +
      `<g class="${K.cls('bob')}">` +
      `<path d="M64 136 C 70 92 118 76 158 92 C 188 104 200 128 216 110 C 216 134 204 146 190 142 C 188 164 164 182 128 182 C 92 182 62 166 64 136 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M68 148 C 96 166 150 172 184 148 C 178 168 156 180 126 180 C 98 180 76 168 68 148 Z" fill="${K.url('belly')}" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:100px 128px"><circle cx="100" cy="128" r="8.5" fill="${P.ink}"/><circle cx="103" cy="124.5" r="3" fill="#fff"/></g>` +
      `<path d="M112 148 c 8 8 20 6 24 -2" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>` +
      `<ellipse cx="88" cy="146" rx="9" ry="5.5" fill="${P.blush}" opacity=".85"/>` +
      `<g class="${K.cls('fin')}" style="transform-box:view-box;transform-origin:104px 158px"><path d="M104 156 C 92 170 96 184 114 180 C 112 170 110 162 110 156 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/></g>` +
      `<g class="${K.cls('spout')}" style="transform-box:view-box;transform-origin:134px 80px"><path d="M134 80 C 132 62 120 56 112 46 M134 80 C 134 58 134 46 134 34 M134 80 C 138 62 148 56 156 46" fill="none" stroke="${P.primary}" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="40" r="4.5" fill="${P.primary}"/><circle cx="134" cy="28" r="5.5" fill="${P.primary}"/><circle cx="158" cy="40" r="4.5" fill="${P.primary}"/></g>` +
      `<g class="${K.cls('b1')}"><circle cx="36" cy="96" r="7" fill="none" stroke="${P.secondary}" stroke-width="3"/></g><g class="${K.cls('b2')}" style="animation-delay:calc(-1.4s * var(--svg-speed, 1))"><circle cx="206" cy="72" r="5" fill="none" stroke="${P.accent}" stroke-width="3"/></g>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(34, 50, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(214, 188, 7, 2)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'bob', '0%,100%{transform:translate(0px,0px) rotate(-1.5deg)}50%{transform:translate(0px,-7px) rotate(1.5deg)}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'sh', '0%,100%{transform:scaleX(1);opacity:.22}50%{transform:scaleX(.86);opacity:.15}', { dur: 3.6, ease: 'ease-in-out', origin: '120px 210px' }) +
      anim(K, 'fin', '0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'spout', '0%,100%{transform:scaleY(.7);opacity:.65}50%{transform:scaleY(1.08);opacity:1}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'eye', '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'b1', '0%,100%{transform:translateY(0);opacity:.8}50%{transform:translateY(-10px);opacity:.35}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'b2', '0%,100%{transform:translateY(0);opacity:.8}50%{transform:translateY(-12px);opacity:.35}', { dur: 3.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    C({ id, name: 'Wavy Sky — Blue Whale', desc: 'Animated mascot: a friendly sky-blue whale with a white belly, waving fin, blinking eye and a spouting water fountain.', tags: ['whale', 'ocean', 'blue', 'sky', 'cute', 'sea', 'mascot'], body, css, defs });
  }
  {
    const K = nsk('char-dino-leaf'), P = pal('mint'), id = 'char-dino-leaf';
    const defs = grad(K, 'body', [[0, '#6EE7B7'], [1, '#34D399']], 'd') + grad(K, 'leaf', [[0, '#A3E635'], [1, '#22C55E']], 'd');
    const body =
      `<ellipse cx="120" cy="216" rx="62" ry="10" fill="${P.ink}" opacity=".14" class="${K.cls('sh')}"/>` +
      `<g class="${K.cls('bob')}">` +
      `<g class="${K.cls('tailG')}" style="transform-box:view-box;transform-origin:166px 172px"><path d="M158 170 C 196 178 214 150 208 118 C 198 146 180 152 154 148 Z" fill="${P.primary}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/></g>` +
      `<path d="M96 66 C 104 44 128 44 134 66 C 154 60 176 76 180 98 C 194 108 198 130 190 148 C 200 166 188 196 160 200 H 92 C 56 196 46 160 58 132 C 50 110 66 80 96 66 Z" fill="${K.url('body')}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M62 92 L50 72 L76 80 Z M58 124 L40 112 L58 104 Z M64 160 L44 162 L60 142 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M76 152 C 92 174 132 182 164 158 C 166 184 144 198 112 198 C 86 198 72 178 76 152 Z" fill="#ECFDF5" stroke="${P.ink}" stroke-width="3.5" opacity=".95"/>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:106px 112px"><circle cx="106" cy="112" r="10" fill="${P.ink}"/><circle cx="109.5" cy="108" r="3.5" fill="#fff"/></g>` +
      `<g class="${K.cls('eye')}" style="transform-box:view-box;transform-origin:148px 108px"><circle cx="148" cy="108" r="10" fill="${P.ink}"/><circle cx="151.5" cy="104" r="3.5" fill="#fff"/></g>` +
      `<ellipse cx="90" cy="130" rx="10" ry="6" fill="${P.blush}" opacity=".8"/><ellipse cx="164" cy="124" rx="10" ry="6" fill="${P.blush}" opacity=".8"/>` +
      `<path d="M110 132 c 10 10 24 10 34 0" fill="none" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/>` +
      `<circle cx="120" cy="140" r="4" fill="${P.blush}" opacity=".0"/>` +
      `<g class="${K.cls('sprout')}" style="transform-box:view-box;transform-origin:126px 54px"><path d="M126 54 C 124 44 126 34 130 28" fill="none" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 30 C 142 18 162 20 166 32 C 154 42 136 40 130 30 Z" fill="${K.url('leaf')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M128 44 C 118 32 102 34 98 44 C 108 52 122 52 128 44 Z" fill="${K.url('leaf')}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/></g>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(44, 64, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(202, 52, 7, 2)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'sh', '0%,100%{transform:scaleX(1);opacity:.14}50%{transform:scaleX(.86);opacity:.1}', { dur: 3.2, ease: 'ease-in-out', origin: '120px 216px' }) +
      anim(K, 'tailG', '0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'sprout', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}', { dur: 2.8, ease: 'ease-in-out' }) +
      anim(K, 'eye', '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}', { dur: 3.8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.4);
    C({ id, name: 'Sprout — Mint Dino', desc: 'Animated mascot: a mint-green baby dinosaur with amber back plates, rosy cheeks and a little two-leaf sprout on its head.', tags: ['dino', 'dinosaur', 'mint', 'green', 'leaf', 'sprout', 'cute', 'mascot'], body, css, defs });
  }

  return out;
}
