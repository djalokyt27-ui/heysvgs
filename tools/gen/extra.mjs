// Extra assets — part 1: more buttons, loaders, badges, logo marks and decor.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5, heart, blobPath } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

function scallop(cx, cy, R, bumps, br) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}"/>`;
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2 + 0.12;
    s += `<circle cx="${n(cx + Math.cos(a) * R)}" cy="${n(cy + Math.sin(a) * R)}" r="${br}"/>`;
  }
  return s;
}
function burstPoints(cx, cy, R, r, points, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * rad)} ${n(cy + Math.sin(a) * rad)}`);
  }
  return `M${pts.join(' L')} Z`;
}

export function buildExtra() {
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
  const Lo = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', ...o });

  /* ───────────────────────────── BUTTONS (+10) ───────────────────────────── */
  const soft = [
    { slug: 'soft-indigo', label: 'Learn More', pal: 'indigo', icon: 'arrow' },
    { slug: 'soft-rose', label: 'Start Free Trial', pal: 'rose', icon: 'spark' },
    { slug: 'soft-mint', label: 'Get Started', pal: 'mint', icon: 'check' },
    { slug: 'soft-amber', label: 'Upgrade Plan', pal: 'sun', icon: 'bolt' },
  ];
  for (const s of soft) {
    const id = s.slug, K = nsk(`btn-${id}`), P = pal(s.pal);
    const icons = {
      arrow: `<g class="${K.cls('ic')}"><path d="M204 44 h14 M212 38 l6 6 l-6 6" fill="none" stroke="${P.primary}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      spark: `<g class="${K.cls('ic')}"><path d="${sparkle(210, 44, 8, 2.2)}" fill="${P.primary}"/></g>`,
      check: `<g class="${K.cls('ic')}"><circle cx="210" cy="44" r="9" fill="${P.primary}"/><path d="M206 44.5 l3 3 l5.5 -6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      bolt: `<g class="${K.cls('ic')}"><path d="M212 34 l-8 11 h6 l-2 9 l9 -12 h-6 z" fill="${P.primary}"/></g>`,
    };
    const body =
      `<rect x="20" y="18" width="240" height="56" rx="28" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2.5"/>` +
      `<circle cx="52" cy="46" r="15" fill="${P.primary}" opacity=".16"/><circle cx="52" cy="46" r="6" fill="${P.primary}"/>` +
      T(s.label, { x: 120, y: 51, size: 17, weight: 700, fill: P.ink, anchor: 'middle' }) +
      icons[s.icon];
    const css = anim(K, 'ic', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.9, ease: 'ease-in-out' });
    B({ id: `btn-${id}`, name: `Soft Button — ${s.label}`, desc: `Soft pastel pill button labelled “${s.label}” with a gently nudging icon.`, tags: ['soft', 'pastel', 'pill', s.pal], body, css, defs: '', family: 'soft button' });
  }
  for (const s of [{ slug: 'indigo', label: 'Generate with AI', pal: 'indigo' }, { slug: 'rose', label: 'Create Magic', pal: 'rose' }]) {
    const id = `magic-${s.slug}`, K = nsk(`btn-${id}`), P = pal(s.pal);
    const defs = grad(K, 'fill', [[0, P.deep], [1, P.primary]], 'h') + grad(K, 'ring', [[0, P.accent], [1, P.primary]], 'h');
    const body =
      `<rect x="20" y="17" width="240" height="56" rx="28" fill="${K.url('fill')}"/>` +
      `<rect x="20" y="17" width="240" height="56" rx="28" fill="none" stroke="${K.url('ring')}" stroke-width="2.4" opacity=".9"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(54, 43, 10, 2.8)}" fill="#fff"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" d="${sparkle(72, 31, 5, 1.5)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.5s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center" d="${sparkle(226, 58, 5.5, 1.6)}" fill="#fff" opacity=".8"/>` +
      T(s.label, { x: 146, y: 51, size: 17, weight: 700, fill: '#fff', anchor: 'middle' });
    const css = twinkleCss(K, 2.2);
    B({ id: `btn-${id}`, name: `Magic Button — ${s.label}`, desc: `Glowing gradient pill button labelled “${s.label}” with twinkling sparkles for AI actions.`, tags: ['magic', 'ai', 'sparkles', 'gradient', s.slug], body, css, defs, family: 'magic button' });
  }
  {
    const K = nsk('btn-slide-arrow'), P = pal('indigo'), id = 'slide-arrow';
    const body =
      `<rect x="20" y="18" width="240" height="56" rx="28" fill="${P.surface}" stroke="${P.primary}" stroke-width="2.5"/>` +
      T('View Details', { x: 112, y: 51, size: 17, weight: 700, fill: P.ink, anchor: 'middle' }) +
      `<g class="${K.cls('sl')}"><circle cx="206" cy="46" r="19" fill="${P.primary}"/><path d="M198 46 h15 M207 40 l6 6 l-6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css = anim(K, 'sl', '0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}', { dur: 1.8, ease: 'ease-in-out' });
    B({ id: `btn-${id}`, name: 'Arrow Button — View Details', desc: 'Outlined indigo pill with an arrow disc that slides back and forth on hover-style loop.', tags: ['arrow', 'slide', 'outline', 'details', 'indigo'], body, css, defs: '', family: 'arrow button' });
  }
  {
    const K = nsk('btn-download-doc'), P = pal('mint'), id = 'download-doc';
    const defs = grad(K, 'fill', [[0, P.deep], [1, P.primary]], 'h');
    const body =
      `<rect x="20" y="17" width="240" height="56" rx="18" fill="${K.url('fill')}"/>` +
      `<g class="${K.cls('dl')}"><path d="M56 34 v18 M48 45 l8 8 l8 -8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 58 h24" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g>` +
      T('Download PDF', { x: 154, y: 51, size: 17, weight: 700, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'dl', '0%,100%{transform:translateY(-1px)}50%{transform:translateY(3px)}', { dur: 1.6, ease: 'ease-in-out' });
    B({ id: `btn-${id}`, name: 'Download Button — PDF', desc: 'Teal gradient rounded button labelled “Download PDF” with a bouncing download arrow.', tags: ['download', 'pdf', 'file', 'teal', 'mint'], body, css, defs, family: 'download button' });
  }
  {
    const K = nsk('btn-play-demo'), P = pal('indigo'), id = 'play-demo';
    const body =
      `<rect x="20" y="17" width="240" height="56" rx="28" fill="${P.deep}"/>` +
      `<circle class="${K.cls('ring')}" cx="60" cy="45" r="16" fill="none" stroke="${P.accent}" stroke-width="2.6" style="transform-box:view-box;transform-origin:60px 45px"/>` +
      `<circle cx="60" cy="45" r="15" fill="${P.accent}"/><path d="M56 38 l11 7 l-11 7 z" fill="${P.deep}"/>` +
      T('Watch Demo', { x: 154, y: 51, size: 17, weight: 700, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'ring', '0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.55);opacity:0}', { dur: 1.8, ease: 'ease-out' });
    B({ id: `btn-${id}`, name: 'Play Button — Watch Demo', desc: 'Dark indigo pill with an amber play disc and expanding pulse ring.', tags: ['play', 'video', 'demo', 'pulse', 'dark'], body, css, defs: '', family: 'play button' });
  }
  {
    const K = nsk('btn-like-heart'), P = pal('rose'), id = 'like-heart';
    const defs = grad(K, 'fill', [[0, '#FB7185'], [1, '#E11D48']], 'h');
    const body =
      `<rect x="20" y="17" width="240" height="56" rx="28" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2.5"/>` +
      `<g class="${K.cls('beat')}"><g filter="${''}"><path d="${heart(64, 45, 13)}" fill="${K.url('fill')}"/></g></g>` +
      T('Like', { x: 124, y: 51, size: 17, weight: 700, fill: P.ink, anchor: 'middle' }) +
      `<rect x="164" y="33" width="76" height="24" rx="12" fill="${P.secondary}" opacity=".5"/>` +
      T('2.4k', { x: 202, y: 50, size: 14, weight: 700, fill: P.deep, anchor: 'middle' });
    const css = anim(K, 'beat', '0%,100%{transform:scale(1)}18%{transform:scale(1.24)}36%{transform:scale(1)}54%{transform:scale(1.14)}72%{transform:scale(1)}', { dur: 1.5, ease: 'ease-in-out', origin: 'self' });
    B({ id: `btn-${id}`, name: 'Like Button — Heart Beat', desc: 'Soft rose like button with a beating heart and a “2.4k” count pill.', tags: ['like', 'heart', 'favorite', 'counter', 'rose'], body, css, defs, family: 'like button' });
  }

  /* ───────────────────────────── LOADERS (+9) ───────────────────────────── */
  {
    const K = nsk('loader-arc-pulse'), P = pal('indigo');
    const body =
      `<circle cx="60" cy="60" r="46" fill="none" stroke="${P.secondary}" stroke-width="2.4" opacity=".35"/>` +
      `<g class="${K.cls('sp')}" style="transform-box:view-box;transform-origin:60px 60px"><circle cx="60" cy="60" r="46" fill="none" stroke="${P.primary}" stroke-width="10" stroke-linecap="round" stroke-dasharray="86 203" stroke-dashoffset="0"/></g>` +
      `<circle class="${K.cls('dot')}" cx="60" cy="60" r="7" fill="${P.accent}"/>`;
    const css =
      anim(K, 'sp', '0%{transform:rotate(0deg) scale(1)}50%{transform:rotate(200deg) scale(.82)}100%{transform:rotate(360deg) scale(1)}', { dur: 1.5, ease: 'ease-in-out' }) +
      anim(K, 'dot', '0%,100%{transform:scale(.7);opacity:.5}50%{transform:scale(1.25);opacity:1}', { dur: 1.5, ease: 'ease-in-out', origin: '60px 60px' });
    L({ id: 'arc-pulse', name: 'Loader — Arc Pulse', desc: 'Bold gradient arc sweeping around a softly pulsing centre dot.', tags: ['spinner', 'arc', 'ring', 'pulse', 'indigo'], body, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-blob-morph'), P = pal('grape');
    const defs = grad(K, 'g', [[0, '#A855F7'], [1, '#22D3EE']], 'd');
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:60px 60px"><g class="${K.cls('morph')}"><rect x="24" y="24" width="72" height="72" rx="22" fill="${K.url('g')}"/><circle cx="48" cy="46" r="9" fill="#fff" opacity=".35"/></g></g>`;
    const css =
      anim(K, 'spin', '0%{transform:rotate(0deg)}100%{transform:rotate(180deg)}', { dur: 2.4, ease: 'ease-in-out', dir: 'alternate' }) +
      anim(K, 'morph', '0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.9)}', { dur: 1.2, ease: 'ease-in-out', origin: '60px 60px' });
    L({ id: 'blob-morph', name: 'Loader — Blob Morph', desc: 'Gradient squircle that squashes and stretches while it rotates like a soft 3D blob.', tags: ['blob', 'morph', 'squircle', 'purple', 'gradient'], body, css, defs, w: 120, h: 120 });
  }
  {
    const K = nsk('loader-flip-card'), P = pal('sun');
    const defs = grad(K, 'f', [[0, '#FBBF24'], [1, '#F97316']], 'd') + grad(K, 'b', [[0, '#FDE047'], [1, '#F59E0B']], 'd');
    const body =
      `<g class="${K.cls('flip')}" style="transform-box:view-box;transform-origin:60px 60px">` +
      `<rect x="28" y="30" width="64" height="60" rx="14" fill="${K.url('f')}"/>` +
      `<rect class="${K.cls('back')}" x="28" y="30" width="64" height="60" rx="14" fill="${K.url('b')}" transform="translate(0,0)"/>` +
      `<path d="M44 60 h32 M44 70 h20" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85" class="${K.cls('back')}"/></g>`;
    const css =
      anim(K, 'flip', '0%,100%{transform:rotateY(0deg)}50%{transform:rotateY(180deg)}', { dur: 2.2, ease: 'ease-in-out' }) +
      anim(K, 'back', '0%,49%{opacity:0}50%,100%{opacity:1}', { dur: 2.2, ease: 'linear' });
    L({ id: 'flip-card', name: 'Loader — Flip Card', desc: 'Amber card flipping in 3D between its letter side and a blank back.', tags: ['flip', 'card', '3d', 'amber', 'yellow'], body, css, defs, w: 120, h: 120 });
  }
  {
    const K = nsk('loader-wave-bars'), P = pal('coral');
    const cols = ['#FB7185', '#FB923C', '#FBBF24', '#34D399', '#38BDF8', '#A855F7'];
    const body = cols.map((c, i) => `<rect class="${K.cls('b')}" style="animation-delay:calc(-${(i * 0.13).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${32 + i * 24}px 78px" x="${22 + i * 24}" y="18" width="14" height="60" rx="7" fill="${c}"/>`).join('');
    const css = anim(K, 'b', '0%,100%{transform:scaleY(.38)}50%{transform:scaleY(1)}', { dur: 1.2, ease: 'ease-in-out' });
    L({ id: 'wave-bars', name: 'Loader — Rainbow Bars', desc: 'Six colorful rounded bars rippling up and down in a smooth wave.', tags: ['bars', 'wave', 'rainbow', 'equalizer', 'colorful'], body, css, defs: '', w: 168, h: 84 });
  }
  {
    const K = nsk('loader-orbit-tri'), P = pal('sky');
    const body =
      `<circle cx="70" cy="70" r="44" fill="none" stroke="${P.secondary}" stroke-width="3" stroke-dasharray="4 8" opacity=".7"/>` +
      `<g class="${K.cls('sp')}" style="transform-box:view-box;transform-origin:70px 70px">` +
      `<g transform="rotate(0 70 70) translate(70 26)"><circle r="9" fill="${P.primary}"/></g>` +
      `<g transform="rotate(120 70 70) translate(70 26)"><circle r="9" fill="${P.accent}"/></g>` +
      `<g transform="rotate(240 70 70) translate(70 26)"><circle r="9" fill="#8B5CF6"/></g></g>` +
      `<circle class="${K.cls('core')}" cx="70" cy="70" r="12" fill="${P.ink}"/>`;
    const css =
      anim(K, 'sp', 'to{transform:rotate(360deg)}', { dur: 2.4, ease: 'linear' }) +
      anim(K, 'core', '0%,100%{transform:scale(1)}50%{transform:scale(.72)}', { dur: 1.2, ease: 'ease-in-out', origin: '70px 70px' });
    L({ id: 'orbit-tri', name: 'Loader — Orbit Trio', desc: 'Three colored planets orbiting a pulsing dark core along a dotted orbit.', tags: ['orbit', 'planets', 'dots', 'space', 'sky'], body, css, defs: '', w: 140, h: 140 });
  }
  {
    const K = nsk('loader-progress-gradient'), P = pal('mint');
    const defs = grad(K, 'bar', [[0, '#2DD4BF'], [0.5, '#38BDF8'], [1, '#818CF8']], 'h') + grad(K, 'shine', [[0, '#fff', 0], [0.5, '#fff', 0.55], [1, '#fff', 0]], 'h') + `<clipPath id="${K.id('clip')}"><rect x="20" y="24" width="220" height="16" rx="8"/></clipPath>`;
    const body =
      `<rect x="20" y="22" width="220" height="20" rx="10" fill="${P.secondary}" opacity=".45"/>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('fill')}" x="20" y="22" width="150" height="20" rx="10" fill="${K.url('bar')}"/>` +
      `<g class="${K.cls('slide')}"><rect x="0" y="22" width="44" height="20" fill="${K.url('shine')}"/></g></g>` +
      T('Uploading…', { x: 20, y: 62, size: 11, weight: 700, fill: P.ink }) + T('68%', { x: 240, y: 62, size: 11, weight: 700, fill: P.primary, anchor: 'end' });
    const css =
      anim(K, 'fill', '0%,100%{transform:scaleX(.62)}50%{transform:scaleX(1)}', { dur: 3.2, ease: 'ease-in-out', origin: '20px 32px' }) +
      anim(K, 'slide', '0%{transform:translateX(0px)}100%{transform:translateX(260px)}', { dur: 1.4, ease: 'linear' });
    L({ id: 'progress-gradient', name: 'Loader — Upload Progress', desc: 'Gradient progress bar with a moving shine sweep and “Uploading… 68%” caption.', tags: ['progress', 'upload', 'bar', 'gradient', 'teal'], body, css, defs, w: 260, h: 76 });
  }
  {
    const K = nsk('loader-dna-helix'), P = pal('grape');
    const dots = [];
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 12, c = i % 2 ? '#A855F7' : '#22D3EE';
      dots.push(`<g class="${K.cls('a')}" style="animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${x}px 64px"><circle cx="${x}" cy="${64 + Math.sin(i * 0.9) * 26}" r="5.5" fill="${c}"/></g>`);
      dots.push(`<g class="${K.cls('b')}" style="animation-delay:calc(-${(i * 0.12).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${x}px 64px"><circle cx="${x}" cy="${64 - Math.sin(i * 0.9) * 26}" r="5.5" fill="${i % 2 ? '#22D3EE' : '#F472B6'}"/></g>`);
    }
    const body = dots.join('');
    const css =
      anim(K, 'a', '0%,100%{transform:translateY(-16px)}50%{transform:translateY(16px)}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'b', '0%,100%{transform:translateY(16px)}50%{transform:translateY(-16px)}', { dur: 1.8, ease: 'ease-in-out' });
    L({ id: 'dna-helix', name: 'Loader — DNA Helix', desc: 'Two counter-moving strands of purple, cyan and pink dots weaving like a double helix.', tags: ['dna', 'helix', 'dots', 'genetic', 'purple'], body, css, defs: '', w: 120, h: 128 });
  }
  {
    const K = nsk('loader-ping-rings'), P = pal('rose');
    const body = [0, 0.6, 1.2].map((d, i) => `<circle class="${K.cls('r')}" style="transform-box:view-box;transform-origin:60px 60px;animation-delay:calc(-${d}s * var(--svg-speed, 1))" cx="60" cy="60" r="18" fill="none" stroke="${i === 1 ? P.accent : P.primary}" stroke-width="5"/>`).join('') +
      `<circle cx="60" cy="60" r="13" fill="${P.primary}"/><circle cx="56" cy="56" r="4" fill="#fff" opacity=".45"/>`;
    const css = anim(K, 'r', '0%{transform:scale(.5);opacity:.95}100%{transform:scale(2.5);opacity:0}', { dur: 1.8, ease: 'ease-out' });
    L({ id: 'ping-rings', name: 'Loader — Ping Rings', desc: 'Three staggered rose and amber signal rings radiating from a glossy core dot.', tags: ['ping', 'radar', 'signal', 'rings', 'rose'], body, css, defs: '', w: 120, h: 120 });
  }
  {
    const K = nsk('loader-skeleton-chat'), P = pal('slate');
    const defs = grad(K, 'sh', [[0, '#fff', 0], [0.5, '#fff', 0.75], [1, '#fff', 0]], 'h') + `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="260" height="96"/></clipPath>`;
    const body =
      `<rect x="0" y="0" width="260" height="96" rx="16" fill="${P.surface}"/>` +
      `<circle cx="34" cy="34" r="18" fill="${P.secondary}"/>` +
      `<rect x="62" y="16" width="104" height="11" rx="5.5" fill="${P.secondary}"/><rect x="62" y="36" width="64" height="9" rx="4.5" fill="${P.secondary}" opacity=".7"/>` +
      `<rect class="${K.cls('b1')}" x="30" y="62" width="150" height="22" rx="11" fill="${P.primary}"/>` +
      `<rect class="${K.cls('b2')}" x="188" y="62" width="58" height="22" rx="11" fill="${P.secondary}"/>` +
      `<g clip-path="${K.url('clip')}"><g class="${K.cls('slide')}"><rect x="-60" y="0" width="50" height="96" fill="${K.url('sh')}" transform="skewX(-18)"/></g></g>`;
    const css =
      anim(K, 'slide', '0%{transform:translateX(0px)}100%{transform:translateX(380px)}', { dur: 1.8, ease: 'linear' }) +
      anim(K, 'b1', '0%,100%{opacity:.75}50%{opacity:1}', { dur: 1.8, ease: 'ease-in-out' }) +
      anim(K, 'b2', '0%,100%{opacity:.6}50%{opacity:.95}', { dur: 1.8, ease: 'ease-in-out' });
    L({ id: 'skeleton-chat', name: 'Loader — Skeleton Chat', desc: 'Chat card skeleton with avatar, message bars and a sweeping shimmer highlight.', tags: ['skeleton', 'shimmer', 'chat', 'placeholder', 'slate'], body, css, defs, w: 260, h: 96 });
  }

  /* ───────────────────────────── BADGES (+10) ───────────────────────────── */
  const ribbon = (K, P, label, { x = 120, w = 160, sub = '' } = {}) => {
    const defs = grad(K, 'band', [[0, P.primary], [1, P.accent]], 'h') + grad(K, 'end', [[0, P.deep], [1, P.deep]], 'v');
    return defs;
  };
  {
    const id = 'ribbon-free-trial', K = nsk(`badge-${id}`), P = pal('mint');
    const defs = grad(K, 'band', [[0, '#2DD4BF'], [1, '#0EA5E9']], 'h') + grad(K, 'end', [[0, '#0F766E'], [1, '#115E59']], 'v');
    const body =
      `<g class="${K.cls('wave')}"><path d="M36 30 H10 L20 49 L10 68 H36 Z" fill="${K.url('end')}"/><path d="M204 30 H230 L220 49 L230 68 H204 Z" fill="${K.url('end')}"/>` +
      `<path d="M36 68 V80 L56 68 Z" fill="#134E4A"/><path d="M204 68 V80 L184 68 Z" fill="#134E4A"/>` +
      `<rect x="36" y="30" width="168" height="38" fill="${K.url('band')}"/>` +
      `<rect x="45" y="38" width="150" height="22" rx="11" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="4 4"/>` +
      T('FREE TRIAL', { x: 120, y: 58, size: 19, weight: 800, fill: '#fff', anchor: 'middle', spacing: 3.5 }) + `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(26, 26, 8, 2.2)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(216, 22, 6.5, 2)}" fill="#A7F3D0"/>`;
    const css = anim(K, 'wave', '0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}', { dur: 3.2, ease: 'ease-in-out', origin: '120px 50px' }) + twinkleCss(K, 2.2);
    G({ id: `badge-${id}`, name: 'Ribbon — Free Trial', desc: 'Teal-to-blue folded ribbon reading “FREE TRIAL” that rocks gently with twinkling sparkles.', tags: ['ribbon', 'free-trial', 'trial', 'teal', 'saas'], body, css, defs, w: 240, h: 92 });
  }
  {
    const id = 'ribbon-featured', K = nsk(`badge-${id}`), P = pal('sun');
    const defs = grad(K, 'band', [[0, '#F59E0B'], [1, '#EA580C']], 'h') + grad(K, 'end', [[0, '#92400E'], [1, '#78350F']], 'v') + softShadow(K, 'sh', { dy: 5, blur: 6, color: '#78350F', opacity: 0.28 });
    const body =
      `<g class="${K.cls('pop')}" style="transform-box:view-box;transform-origin:130px 48px"><g filter="${K.url('sh')}">` +
      `<path d="M40 28 H14 L24 47 L14 66 H40 Z" fill="${K.url('end')}"/><path d="M220 28 H246 L236 47 L246 66 H220 Z" fill="${K.url('end')}"/>` +
      `<path d="M40 66 V78 L60 66 Z" fill="#78350F"/><path d="M220 66 V78 L200 66 Z" fill="#78350F"/>` +
      `<rect x="40" y="28" width="180" height="38" fill="${K.url('band')}"/>` +
      `<path d="${star5(62, 47, 9, 4)}" fill="#fff"/><path d="${star5(198, 47, 9, 4)}" fill="#fff"/>` +
      T('FEATURED', { x: 130, y: 53.5, size: 18, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2.2 }) + `</g></g>`;
    const css = anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.6, ease: 'ease-in-out' });
    G({ id: `badge-${id}`, name: 'Ribbon — Featured', desc: 'Amber-gold ribbon reading “FEATURED” with two white stars and a gentle pop.', tags: ['ribbon', 'featured', 'star', 'gold', 'award'], body, css, defs, w: 260, h: 96 });
  }
  {
    const id = 'starburst-best-value', K = nsk(`badge-${id}`), P = pal('grape');
    const defs = grad(K, 'burst', [[0, '#A855F7'], [1, '#6366F1']], 'd') + grad(K, 'in', [[0, '#FFFFFF'], [1, '#F5F3FF']], 'v') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#3B0764', opacity: 0.3 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:100px 100px"><g filter="${K.url('sh')}"><path d="${burstPoints(100, 100, 88, 73, 16)}" fill="${K.url('burst')}" stroke="${K.url('burst')}" stroke-width="6" stroke-linejoin="round"/></g></g>` +
      `<circle class="${K.cls('pop')}" cx="100" cy="100" r="58" fill="${K.url('in')}" stroke="#8B5CF6" stroke-width="2.4" stroke-dasharray="5 5" style="transform-box:view-box;transform-origin:100px 100px"/>` +
      T('BEST', { x: 100, y: 92, size: 24, weight: 900, fill: '#5B21B6', anchor: 'middle', spacing: 1.5 }) +
      T('VALUE', { x: 100, y: 116, size: 21, weight: 900, fill: P.ink, anchor: 'middle', spacing: 1 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(100, 64, 5.5, 1.6)}" fill="#FBBF24"/>`;
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 26, ease: 'linear' }) + anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'ease-in-out' }) + twinkleCss(K, 2);
    G({ id: `badge-${id}`, name: 'Starburst — Best Value', desc: 'Violet-to-indigo spinning starburst with BEST VALUE lettering on a white disc.', tags: ['starburst', 'best-value', 'value', 'purple', 'pricing'], body, css, defs, w: 200, h: 200 });
  }
  {
    const id = 'starburst-vip', K = nsk(`badge-${id}`), P = pal('sun');
    const defs = grad(K, 'ring', [[0, '#FDE047'], [0.5, '#F59E0B'], [1, '#FDE047']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#020617', opacity: 0.35 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:96px 96px"><g filter="${K.url('sh')}"><path d="${burstPoints(96, 96, 86, 72, 18)}" fill="${K.url('ring')}" stroke="${K.url('ring')}" stroke-width="5" stroke-linejoin="round"/></g></g>` +
      `<circle cx="96" cy="96" r="60" fill="#0F172A"/>` +
      `<circle class="${K.cls('pop')}" cx="96" cy="96" r="53" fill="none" stroke="${K.url('ring')}" stroke-width="2.2" stroke-dasharray="4 5" style="transform-box:view-box;transform-origin:96px 96px"/>` +
      `<path d="M78 88 L73 66 L87 75 L96 60 L105 75 L119 66 L114 88 Z" fill="${K.url('ring')}"/><rect x="78" y="91" width="36" height="5" rx="2.5" fill="${K.url('ring')}"/>` +
      T('VIP', { x: 96, y: 128, size: 28, weight: 900, fill: '#FDE047', anchor: 'middle', spacing: 5 }) +
      `<path class="${K.cls('tw')}" d="${sparkle(152, 40, 7, 2)}" fill="#FDE047"/>`;
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 30, ease: 'linear' }) + anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.2);
    G({ id: `badge-${id}`, name: 'Starburst — VIP', desc: 'Navy disc with a spinning gold starburst rim, crown emblem and VIP lettering.', tags: ['starburst', 'vip', 'crown', 'gold', 'dark', 'premium'], body, css, defs, w: 192, h: 192 });
  }
  {
    const id = 'seal-editor-choice', K = nsk(`badge-${id}`), P = pal('mint');
    const defs = grad(K, 'seal', [[0, '#14B8A6'], [1, '#0E7490']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#134E4A', opacity: 0.3 });
    const body =
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:95px 84px"><g filter="${K.url('sh')}" fill="${K.url('seal')}">${scallop(95, 84, 58, 20, 9)}</g></g>` +
      `<circle cx="95" cy="84" r="44" fill="#ECFEFF"/><circle cx="95" cy="84" r="37" fill="none" stroke="#14B8A6" stroke-width="2.2" stroke-dasharray="4 4"/>` +
      `<g class="${K.cls('tw')}"><path d="${star5(95, 78, 19, 8.5)}" fill="#F59E0B"/></g>` +
      T("EDITOR'S", { x: 95, y: 110, size: 10.5, weight: 800, fill: '#0F766E', anchor: 'middle', spacing: 1.6 }) +
      `<rect x="43" y="150" width="104" height="26" rx="13" fill="#0F766E"/>` + T('CHOICE', { x: 95, y: 167.5, size: 11.5, weight: 800, fill: '#fff', anchor: 'middle', spacing: 2 });
    const css = anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.045)}', { dur: 2.8, ease: 'ease-in-out' }) + twinkleCss(K, 2.2);
    G({ id: `badge-${id}`, name: "Seal — Editor's Choice", desc: 'Teal scalloped seal with a gold star, cream disc and an EDITOR’S CHOICE ribbon.', tags: ['seal', 'editors-choice', 'star', 'teal', 'award', 'review'], body, css, defs, w: 190, h: 190 });
  }
  {
    const id = 'seal-same-day', K = nsk(`badge-${id}`), P = pal('sun');
    const defs = grad(K, 'seal', [[0, '#FB923C'], [1, '#EA580C']], 'd') + softShadow(K, 'sh', { dy: 6, blur: 8, color: '#7C2D12', opacity: 0.3 });
    const body =
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:95px 86px"><circle cx="95" cy="86" r="82" fill="none" stroke="#FDBA74" stroke-width="3.5" stroke-dasharray="7 9" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:95px 86px"><g filter="${K.url('sh')}" fill="${K.url('seal')}">${scallop(95, 86, 56, 16, 9.5)}</g></g>` +
      `<circle cx="95" cy="86" r="43" fill="#FFF7ED"/>` +
      `<path d="M101 60 L82 89 H94 L89 112 L110 82 H97 Z" fill="#F59E0B" stroke="#C2410C" stroke-width="2" stroke-linejoin="round"/>` +
      `<rect x="41" y="152" width="108" height="27" rx="13.5" fill="#7C2D12"/>` + T('SAME-DAY', { x: 95, y: 170, size: 11.5, weight: 800, fill: '#FDBA74', anchor: 'middle', spacing: 1.6 });
    const css = anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 20, ease: 'linear' }) + anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'ease-in-out' });
    G({ id: `badge-${id}`, name: 'Seal — Same-Day Dispatch', desc: 'Orange scalloped seal with a lightning bolt, rotating dashed ring and SAME-DAY label.', tags: ['seal', 'same-day', 'delivery', 'fast', 'shipping', 'orange'], body, css, defs, w: 190, h: 194 });
  }
  {
    const id = 'shield-encrypted', K = nsk(`badge-${id}`), P = pal('indigo');
    const defs = grad(K, 'fill', [[0, '#312E81'], [1, '#0F172A']], 'd') + softShadow(K, 'sh', { dy: 7, blur: 9, color: '#020617', opacity: 0.35 });
    const body =
      `<g class="${K.cls('float')}"><g filter="${K.url('sh')}"><path d="M90 20 L150 40 V94 C150 133 123 158 90 174 C57 158 30 133 30 94 V40 Z" fill="${K.url('fill')}" stroke="#818CF8" stroke-width="3.5" stroke-linejoin="round"/></g>` +
      `<path d="M90 33 L139 49 V94 C139 125 117 146 90 159 C63 146 41 125 41 94 V49 Z" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>` +
      `<circle cx="90" cy="82" r="27" fill="#818CF8" opacity=".2"/>` +
      `<rect x="76" y="76" width="28" height="22" rx="6" fill="#A5B4FC"/><path d="M81 76 V68 a9 9 0 0 1 18 0 V76" fill="none" stroke="#A5B4FC" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="86" r="3.6" fill="#1E1B4B"/>` +
      T('ENCRYPTED', { x: 90, y: 134, size: 11.5, weight: 800, fill: '#E0E7FF', anchor: 'middle', spacing: 1.8 }) + `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(152, 36, 8, 2.2)}" fill="#C7D2FE"/>`;
    const css = anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 3.2, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    G({ id: `badge-${id}`, name: 'Shield — Encrypted', desc: 'Midnight indigo security shield with an indigo padlock and ENCRYPTED caption.', tags: ['shield', 'encrypted', 'security', 'lock', 'privacy', 'dark'], body, css, defs, w: 180, h: 190 });
  }
  for (const s of [
    { slug: 'ai', label: 'AI POWERED', c1: '#6366F1', c2: '#A855F7', c3: '#EC4899', icon: 'spark' },
    { slug: 'open-source', label: 'OPEN SOURCE', c1: '#1E293B', c2: '#0F172A', c3: '#34D399', icon: 'code' },
    { slug: 'coming-soon', label: 'COMING SOON', c1: '#FDE68A', c2: '#FDBA74', c3: '#FB7185', icon: 'hourglass' },
  ]) {
    const id = `sticker-${s.slug}`, K = nsk(`badge-${id}`), dark = s.slug === 'open-source', light = s.slug === 'coming-soon';
    const defs = grad(K, 'pill', [[0, s.c1], [1, s.c2]], 'h') + softShadow(K, 'sh', { dy: 5, blur: 7, color: '#020617', opacity: 0.28 }) + grad(K, 'glint', [[0, '#fff', 0], [0.5, '#fff', 0.45], [1, '#fff', 0]], 'h') + `<clipPath id="${K.id('clip')}"><rect x="12" y="20" width="212" height="52" rx="26"/></clipPath>`;
    const txt = light ? '#7C2D12' : '#fff';
    const icons = {
      spark: `<g class="${K.cls('tw')}"><path d="${sparkle(46, 46, 12, 3.2)}" fill="${dark ? s.c3 : '#FDE047'}"/></g>`,
      code: `<g class="${K.cls('ic')}"><path d="M40 38 l-7 8 l7 8 M52 38 l7 8 l-7 8 M47 36 l-3 20" fill="none" stroke="${s.c3}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      hourglass: `<g class="${K.cls('ic')}"><path d="M38 36 H54 M38 56 H54 M40 36 C40 44 46 45 46 46 C46 47 40 48 40 56 M52 36 C52 44 46 45 46 46 C46 47 52 48 52 56" fill="none" stroke="#B45309" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    };
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="20" width="212" height="52" rx="26" fill="${K.url('pill')}"/></g>` +
      `<g clip-path="${K.url('clip')}"><rect class="${K.cls('shine')}" x="-30" y="14" width="26" height="64" fill="${K.url('glint')}" transform="skewX(-22)"/></g>` +
      (light ? `<rect x="17" y="25" width="202" height="42" rx="21" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>` : '') +
      icons[s.icon] +
      T(s.label, { x: 144, y: 53, size: 15, weight: 800, fill: txt, anchor: 'middle', spacing: 1.6 });
    const css =
      anim(K, 'shine', '0%{transform:translateX(0px) skewX(-22deg)}60%,100%{transform:translateX(330px) skewX(-22deg)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'ic', '0%,100%{transform:rotate(-6deg) scale(1)}50%{transform:rotate(6deg) scale(1.1)}', { dur: 2.2, ease: 'ease-in-out', origin: 'self' }) +
      (s.icon === 'spark' ? twinkleCss(K, 2) : '');
    G({ id: `badge-${id}`, name: `Sticker — ${s.label[0] + s.label.slice(1).toLowerCase()}`, desc: `Glossy pill sticker reading “${s.label}” with an animated icon and a shine sweep.`, tags: ['sticker', s.slug, 'pill', 'label', dark ? 'dark' : light ? 'warm' : 'gradient'], body, css, defs, w: 236, h: 92 });
  }

  /* ───────────────────────────── LOGOS (+8) ───────────────────────────── */
  {
    const id = 'flux', K = nsk(`logo-${id}`), P = pal('ocean');
    const defs = grad(K, 'g', [[0, '#22D3EE'], [1, '#6366F1']], 'd') + grad(K, 'g2', [[0, '#F472B6'], [1, '#8B5CF6']], 'd');
    const body =
      `<g class="${K.cls('a')}" style="transform-box:fill-box;transform-origin:center"><path d="M28 100 C 48 44 76 44 96 80 C 112 108 132 108 148 62" fill="none" stroke="${K.url('g')}" stroke-width="16" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('b')}" style="transform-box:fill-box;transform-origin:center"><path d="M32 62 C 52 108 72 108 88 72 C 104 38 124 44 140 100" fill="none" stroke="${K.url('g2')}" stroke-width="10" stroke-linecap="round" opacity=".85"/></g>`;
    const css = anim(K, 'a', '0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}', { dur: 3.2, ease: 'ease-in-out' }) + anim(K, 'b', '0%,100%{transform:translateX(4px)}50%{transform:translateX(-4px)}', { dur: 3.2, ease: 'ease-in-out' });
    Lo({ id: `logo-${id}`, name: 'Logo — Flux', desc: 'Two interlocking gradient waves drifting past each other in opposite directions.', tags: ['flux', 'waves', 'flow', 'gradient', 'ocean', 'saas'], body, css, defs });
  }
  {
    const id = 'infinity', K = nsk(`logo-${id}`), P = pal('grape');
    const defs = grad(K, 'g', [[0, '#A855F7'], [1, '#22D3EE']], 'h');
    const body =
      `<path class="${K.cls('draw')}" d="M80 80 C 58 48 28 48 24 80 C 20 112 58 112 80 80 C 102 48 140 48 136 80 C 132 112 102 112 80 80 Z" fill="none" stroke="${K.url('g')}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="390"/>` +
      `<circle class="${K.cls('dot')}" cx="80" cy="80" r="9" fill="#fff" stroke="${K.url('g')}" stroke-width="5"/>`;
    const css = anim(K, 'draw', '0%,15%{stroke-dashoffset:0}45%{stroke-dashoffset:390}65%{stroke-dashoffset:390}95%,100%{stroke-dashoffset:0}', { dur: 4, ease: 'ease-in-out' }) + anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(1.3)}', { dur: 2, ease: 'ease-in-out', origin: '80px 80px' });
    Lo({ id: `logo-${id}`, name: 'Logo — Infinity Loop', desc: 'Purple-to-cyan infinity loop that draws itself and flows continuously around a glowing hub.', tags: ['infinity', 'loop', 'endless', 'gradient', 'purple', 'cloud'], body, css, defs });
  }
  {
    const id = 'nova', K = nsk(`logo-${id}`), P = pal('sun');
    const defs = grad(K, 'g', [[0, '#FBBF24'], [0.5, '#F97316'], [1, '#EC4899']], 'd');
    const body =
      `<circle cx="80" cy="80" r="62" fill="none" stroke="${P.secondary}" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round" class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:80px 80px"/>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:80px 80px"><path d="${sparkle(80, 80, 50, 14)}" fill="${K.url('g')}"/><path d="${sparkle(80, 80, 26, 7)}" fill="#fff" opacity=".35"/></g>` +
      `<circle class="${K.cls('orb')}" cx="134" cy="42" r="8" fill="#8B5CF6"/>`;
    const css = anim(K, 'pulse', '0%,100%{transform:rotate(0deg) scale(1)}50%{transform:rotate(45deg) scale(1.07)}', { dur: 4.4, ease: 'ease-in-out' }) + anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 18, ease: 'linear' }) + anim(K, 'orb', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-10px,8px)}', { dur: 3.4, ease: 'ease-in-out' });
    Lo({ id: `logo-${id}`, name: 'Logo — Nova Spark', desc: 'Warm gradient four-point star rotating gently inside a dashed orbit with a drifting violet satellite.', tags: ['nova', 'star', 'spark', 'orbit', 'warm', 'magic'], body, css, defs });
  }
  {
    const id = 'cube', K = nsk(`logo-${id}`), P = pal('indigo');
    const defs = grad(K, 'g', [[0, '#6366F1'], [1, '#22D3EE']], 'd');
    const body =
      `<g class="${K.cls('float')}">` +
      `<path d="M80 22 L128 50 V106 L80 134 L32 106 V50 Z" fill="${K.url('g')}" opacity=".14"/>` +
      `<path d="M80 22 L128 50 V106 L80 134 L32 106 V50 Z" fill="none" stroke="${K.url('g')}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M32 50 L80 78 L128 50 M80 78 V134" fill="none" stroke="${K.url('g')}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<circle class="${K.cls('tw')}" cx="80" cy="78" r="9" fill="#FBBF24"/></g>`;
    const css = anim(K, 'float', '0%,100%{transform:translateY(-4px)}50%{transform:translateY(4px)}', { dur: 3.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.2);
    Lo({ id: `logo-${id}`, name: 'Logo — Iso Cube', desc: 'Isometric gradient wireframe cube floating gently with an amber node at its centre.', tags: ['cube', 'isometric', '3d', 'block', 'indigo', 'developer'], body, css, defs });
  }
  {
    const id = 'pulse-bar', K = nsk(`logo-${id}`), P = pal('coral');
    const defs = grad(K, 'g', [[0, '#FB7185'], [1, '#F59E0B']], 'd');
    const body =
      `<rect x="18" y="18" width="124" height="124" rx="34" fill="#FFF1F2" stroke="#FB7185" stroke-width="4"/>` +
      [0, 1, 2, 3].map((i) => `<rect class="${K.cls('bar')}" style="animation-delay:calc(-${(i * 0.18).toFixed(2)}s * var(--svg-speed, 1));transform-box:view-box;transform-origin:${50 + i * 20}px 110px" x="${42 + i * 20}" y="46" width="16" height="64" rx="8" fill="${K.url('g')}"/>`).join('');
    const css = anim(K, 'bar', '0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}', { dur: 1.6, ease: 'ease-in-out' });
    Lo({ id: `logo-${id}`, name: 'Logo — Pulse Bars', desc: 'Rounded-square app icon with four warm gradient equalizer bars bouncing at staggered phases.', tags: ['pulse', 'bars', 'equalizer', 'audio', 'app-icon', 'coral'], body, css, defs });
  }
  {
    const id = 'flame', K = nsk(`logo-${id}`), P = pal('fire');
    const defs = grad(K, 'g', [[0, '#FDE047'], [0.5, '#F97316'], [1, '#E11D48']], 'd') + grad(K, 'in', [[0, '#FEF3C7'], [1, '#FBBF24']], 'd');
    const body =
      `<circle cx="80" cy="86" r="62" fill="#FFF7ED" stroke="#FDBA74" stroke-width="4"/>` +
      `<g class="${K.cls('flick')}" style="transform-box:view-box;transform-origin:80px 126px">` +
      `<path d="M80 36 C 100 62 120 74 116 98 C 114 116 100 128 80 128 C 60 128 46 116 44 98 C 40 82 54 74 60 58 C 66 68 70 70 74 58 C 78 48 78 42 80 36 Z" fill="${K.url('g')}"/>` +
      `<path d="M80 76 C 92 90 100 96 97 108 C 95 118 88 124 80 124 C 72 124 65 118 63 108 C 61 98 72 92 80 76 Z" fill="${K.url('in')}"/></g>`;
    const css = anim(K, 'flick', '0%,100%{transform:scale(1) rotate(-2.5deg)}50%{transform:scale(1.06,1.03) rotate(2.5deg)}', { dur: 1.4, ease: 'ease-in-out' });
    Lo({ id: `logo-${id}`, name: 'Logo — Flame', desc: 'Warm gradient flame with a glowing inner core flickering inside a cream badge.', tags: ['flame', 'fire', 'hot', 'warm', 'energy', 'badge'], body, css, defs });
  }
  {
    const id = 'vector', K = nsk(`logo-${id}`), P = pal('mint');
    const defs = grad(K, 'g', [[0, '#2DD4BF'], [1, '#3B82F6']], 'h');
    const body =
      `<path d="M26 116 C 46 46 114 46 134 116" fill="none" stroke="${K.url('g')}" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M26 116 L52 56 M134 116 L108 76" fill="none" stroke="${P.secondary}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 4"/>` +
      `<rect x="19" y="109" width="14" height="14" rx="3" fill="#fff" stroke="#0D9488" stroke-width="4"/>` +
      `<rect x="127" y="109" width="14" height="14" rx="3" fill="#fff" stroke="#0D9488" stroke-width="4"/>` +
      `<g class="${K.cls('n1')}"><circle cx="52" cy="56" r="8" fill="#FBBF24" stroke="#0D9488" stroke-width="3.5"/></g>` +
      `<g class="${K.cls('n2')}"><circle cx="108" cy="76" r="8" fill="#F472B6" stroke="#0D9488" stroke-width="3.5"/></g>`;
    const css =
      anim(K, 'n1', '0%,100%{transform:translate(10px,-10px)}50%{transform:translate(-4px,10px)}', { dur: 2.8, ease: 'ease-in-out' }) +
      anim(K, 'n2', '0%,100%{transform:translate(-10px,8px)}50%{transform:translate(6px,-10px)}', { dur: 2.8, ease: 'ease-in-out' });
    Lo({ id: `logo-${id}`, name: 'Logo — Vector Curve', desc: 'Bezier pen-tool curve with animating control handles and two colourful anchor points.', tags: ['vector', 'bezier', 'pen', 'design', 'curve', 'teal'], body, css, defs });
  }
  {
    const id = 'aurora', K = nsk(`logo-${id}`), P = pal('grape');
    const defs = grad(K, 'a', [[0, '#22D3EE'], [1, '#6366F1']], 'v') + grad(K, 'b', [[0, '#A855F7'], [1, '#F472B6']], 'v') + grad(K, 'c', [[0, '#34D399'], [1, '#22D3EE']], 'v');
    const body =
      `<rect x="16" y="16" width="128" height="128" rx="34" fill="#0F0C29"/>` +
      `<g class="${K.cls('a')}"><path d="M46 122 C 46 84 64 70 58 38" fill="none" stroke="${K.url('a')}" stroke-width="14" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('b')}"><path d="M80 122 C 92 86 70 70 82 38" fill="none" stroke="${K.url('b')}" stroke-width="14" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('c')}"><path d="M114 122 C 114 90 96 72 104 38" fill="none" stroke="${K.url('c')}" stroke-width="14" stroke-linecap="round"/></g>`;
    const css =
      anim(K, 'a', '0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.3)}', { dur: 3, ease: 'ease-in-out', origin: '58px 80px' }) +
      anim(K, 'b', '0%,100%{transform:scaleX(1)}50%{transform:scaleX(.74)}', { dur: 3, ease: 'ease-in-out', origin: '80px 80px' }) +
      anim(K, 'c', '0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.3)}', { dur: 3, ease: 'ease-in-out', origin: '102px 80px' });
    Lo({ id: `logo-${id}`, name: 'Logo — Aurora Ribbons', desc: 'Dark rounded-square icon with three glowing gradient ribbons that sway independently.', tags: ['aurora', 'ribbons', 'gradient', 'dark', 'app-icon', 'ai'], body, css, defs });
  }

  /* ───────────────────────────── DECOR (+12) ───────────────────────────── */
  {
    const K = nsk('decor-wave-liquid'), P = pal('ocean');
    const defs = grad(K, 'a', [[0, '#38BDF8'], [1, '#6366F1']], 'h') + grad(K, 'b', [[0, '#818CF8'], [1, '#C084FC']], 'h');
    const body =
      `<g class="${K.cls('w1')}"><path d="M0 62 C 100 22 180 96 300 56 C 420 16 500 90 600 52 C 700 14 780 86 900 50 C 1000 20 1100 80 1200 48 V120 H0 Z" fill="${K.url('b')}" opacity=".45"/></g>` +
      `<g class="${K.cls('w2')}"><path d="M0 78 C 120 46 200 104 320 74 C 440 44 520 100 640 72 C 760 44 840 102 960 74 C 1060 52 1130 92 1200 68 V120 H0 Z" fill="${K.url('a')}" opacity=".85"/></g>` +
      `<circle class="${K.cls('bub')}" cx="140" cy="44" r="5" fill="#fff" opacity=".5"/><circle class="${K.cls('bub')}" style="animation-delay:calc(-1.2s * var(--svg-speed, 1))" cx="420" cy="56" r="3.5" fill="#fff" opacity=".45"/><circle class="${K.cls('bub')}" style="animation-delay:calc(-2s * var(--svg-speed, 1))" cx="520" cy="38" r="4" fill="#fff" opacity=".45"/>`;
    const css =
      anim(K, 'w1', 'to{transform:translateX(-600px)}', { dur: 16, ease: 'linear' }) +
      anim(K, 'w2', 'to{transform:translateX(-600px)}', { dur: 11, ease: 'linear' }) +
      anim(K, 'bub', '0%,100%{transform:translateY(0);opacity:.25}50%{transform:translateY(-9px);opacity:.85}', { dur: 2.8, ease: 'ease-in-out' });
    D({ id: 'decor-wave-liquid', name: 'Wave Divider — Liquid', desc: 'Two organic gradient waves scrolling at different speeds with rising bubbles.', tags: ['wave', 'liquid', 'divider', 'gradient', 'ocean', 'blue'], body, css, defs, w: 600, h: 120 });
  }
  {
    const K = nsk('decor-divider-zigzag'), P = pal('coral');
    const defs = grad(K, 'g', [[0, '#FB7185', 0], [0.25, '#FB7185', 1], [0.75, '#F472B6', 1], [1, '#F472B6', 0]], 'h');
    let d = 'M20 24';
    for (let x = 20; x < 460; x += 20) d += ` L${x + 10} ${(x / 20) % 2 === 0 ? 12 : 36} L${x + 20} 24`;
    const body = `<path d="${d}" fill="none" stroke="${K.url('g')}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 8" class="${K.cls('dash')}"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(240, 24, 10, 2.6)}" fill="${P.accent}"/>`;
    const css = anim(K, 'dash', 'to{stroke-dashoffset:-44}', { dur: 2.2, ease: 'linear' }) + twinkleCss(K, 2.2);
    D({ id: 'decor-divider-zigzag', name: 'Divider — Zigzag Flow', desc: 'Coral-to-pink zigzag rule with marching dashes and a twinkling amber star in the middle.', tags: ['divider', 'zigzag', 'separator', 'coral', 'playful', 'line'], body, css, defs, w: 480, h: 48 });
  }
  {
    const K = nsk('decor-divider-stars'), P = pal('sun');
    const defs = grad(K, 'l', [[0, P.primary, 0], [1, P.primary, 1]], 'h') + grad(K, 'r', [[0, P.primary, 1], [1, P.primary, 0]], 'h');
    const body =
      `<rect x="20" y="22" width="190" height="3" rx="1.5" fill="${K.url('l')}"/><rect x="270" y="22" width="190" height="3" rx="1.5" fill="${K.url('r')}"/>` +
      `<path class="${K.cls('tw')}" d="${star5(240, 24, 13, 5.5)}" fill="${P.primary}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.7s * var(--svg-speed, 1))" d="${star5(218, 24, 6.5, 2.8)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.3s * var(--svg-speed, 1))" d="${star5(262, 24, 6.5, 2.8)}" fill="${P.accent}"/>`;
    const css = twinkleCss(K, 2.4);
    D({ id: 'decor-divider-stars', name: 'Divider — Star Trio', desc: 'Fading golden rules flanking three twinkling stars for section headings and pricing dividers.', tags: ['divider', 'stars', 'separator', 'gold', 'rating', 'ornament'], body, css, defs, w: 480, h: 48 });
  }
  {
    const K = nsk('decor-frame-polaroid'), P = pal('grape');
    const defs = grad(K, 'sky', [[0, '#C4B5FD'], [0.55, '#F0ABFC'], [1, '#FDE68A']], 'd') + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#1E1B4B', opacity: 0.25 });
    const body =
      `<g class="${K.cls('sway')}" style="transform-box:view-box;transform-origin:160px 130px"><g filter="${K.url('sh')}">` +
      `<rect x="38" y="22" width="244" height="204" rx="10" fill="#FFFDF7" stroke="${P.ink}" stroke-width="3"/>` +
      `<rect x="56" y="40" width="208" height="140" rx="6" fill="${K.url('sky')}"/>` +
      `<circle cx="204" cy="74" r="20" fill="#FEF3C7"/><path d="M56 152 L112 104 L152 136 L192 96 L264 152 V174 a6 6 0 0 1 -6 6 H62 a6 6 0 0 1 -6 -6 Z" fill="#8B5CF6" opacity=".85"/>` +
      `<path d="M56 160 L104 132 L150 158 L196 128 L264 164 V174 a6 6 0 0 1 -6 6 H62 a6 6 0 0 1 -6 -6 Z" fill="#6D28D9"/>` +
      `<rect x="86" y="190" width="120" height="9" rx="4.5" fill="#DDD6FE"/><circle cx="224" cy="194" r="8" fill="#FB7185"/>` +
      `</g><rect class="${K.cls('tape')}" x="128" y="8" width="64" height="22" rx="4" fill="#FDE68A" opacity=".9" transform="rotate(-3 160 19)"/></g>`;
    const css = anim(K, 'sway', '0%,100%{transform:rotate(-2.6deg)}50%{transform:rotate(2deg)}', { dur: 4, ease: 'ease-in-out' }) + anim(K, 'tape', '0%,100%{opacity:.75}50%{opacity:1}', { dur: 2.4, ease: 'ease-in-out' });
    D({ id: 'decor-frame-polaroid', name: 'Frame — Polaroid Photo', desc: 'Tilted polaroid photo frame with a gradient landscape, tape strip and gentle sway.', tags: ['frame', 'polaroid', 'photo', 'picture', 'purple', 'card'], body, css, defs, w: 320, h: 250 });
  }
  {
    const K = nsk('decor-frame-ticket'), P = pal('mint');
    const defs = grad(K, 'g', [[0, '#14B8A6'], [1, '#0EA5E9']], 'h') + `<mask id="${K.id('m')}"><rect x="22" y="24" width="316" height="128" rx="16" fill="#fff"/><circle cx="22" cy="88" r="13" fill="#000"/><circle cx="338" cy="88" r="13" fill="#000"/></mask>`;
    const body =
      `<g class="${K.cls('wob')}" style="transform-box:view-box;transform-origin:180px 88px">` +
      `<g mask="${K.url('m')}"><rect x="22" y="24" width="316" height="128" rx="16" fill="#ECFDF5" stroke="${P.ink}" stroke-width="3"/><rect x="22" y="24" width="228" height="128" fill="${K.url('g')}" opacity=".16"/>` +
      `<path d="M250 24 V152" stroke="${P.ink}" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>` +
      `<rect x="40" y="44" width="110" height="12" rx="6" fill="${P.ink}" opacity=".8"/><rect x="40" y="66" width="170" height="8" rx="4" fill="${P.ink}" opacity=".25"/><rect x="40" y="82" width="140" height="8" rx="4" fill="${P.ink}" opacity=".25"/>` +
      `<path class="${K.cls('tw')}" d="${star5(294, 88, 24, 10)}" fill="${P.accent}"/></g>` +
      `<rect class="${K.cls('shine')}" x="40" y="100" width="90" height="22" rx="11" fill="${K.url('g')}"/>` +
      `</g>`;
    const css = anim(K, 'wob', '0%,100%{transform:rotate(-1.8deg)}50%{transform:rotate(1.8deg)}', { dur: 3.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.2) + anim(K, 'shine', '0%,100%{opacity:.65}50%{opacity:1}', { dur: 2.2, ease: 'ease-in-out' });
    D({ id: 'decor-frame-ticket', name: 'Frame — Event Ticket', desc: 'Notched teal ticket frame with a dashed stub, gold star and subtle rocking motion.', tags: ['frame', 'ticket', 'event', 'coupon', 'teal', 'mask'], body, css, defs, w: 360, h: 176 });
  }
  {
    const K = nsk('decor-pattern-hex'), P = pal('mint');
    const hexAt = (cx, cy, r, fill) => `<polygon points="${Array.from({ length: 6 }, (_, i) => `${n(cx + Math.cos((i * Math.PI) / 3) * r)},${n(cy + Math.sin((i * Math.PI) / 3) * r)}`).join(' ')}" fill="${fill}" stroke="${P.primary}" stroke-width="2.4" stroke-linejoin="round"/>`;
    let cells = '';
    const R = 26;
    for (let row = 0; row < 6; row++) for (let col = -1; col < 9; col++) {
      const cx = col * R * 1.732 + (row % 2 ? R * 0.866 : 0) + 8, cy = row * R * 1.5 + 8;
      if (cx < -30 || cx > 360) continue;
      const hl = (row + col) % 5 === 0;
      cells += `<g class="${K.cls('p')}" style="animation-delay:calc(-${(((row * 3 + col) % 7) * 0.35).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center">${hexAt(cx, cy, R - 3, hl ? '#99F6E4' : 'none')}</g>`;
    }
    const body = `<rect width="320" height="200" fill="${P.surface}"/><g class="${K.cls('drift')}">${cells}</g>`;
    const css = anim(K, 'drift', 'to{transform:translate(-45px,-26px)}', { dur: 6, ease: 'linear' }) + anim(K, 'p', '0%,100%{opacity:.35}50%{opacity:1}', { dur: 2.8, ease: 'ease-in-out' });
    D({ id: 'decor-pattern-hex', name: 'Pattern — Honeycomb', desc: 'Seamless drifting outline honeycomb grid in teal, with cells softly lighting up in sequence.', tags: ['pattern', 'hexagon', 'honeycomb', 'teal', 'seamless', 'texture'], body, css, defs: '', w: 320, h: 200 });
  }
  {
    const K = nsk('decor-pattern-terrazzo'), P = pal('sun');
    const shapes = [[30, 30, 0, '#F59E0B'], [92, 54, 1, '#FB7185'], [150, 26, 2, '#6366F1'], [214, 68, 3, '#22C55E'], [280, 34, 0, '#F59E0B'], [60, 116, 2, '#38BDF8'], [128, 140, 0, '#FB7185'], [196, 120, 1, '#F59E0B'], [262, 152, 3, '#A855F7'], [312, 108, 1, '#22C55E'], [34, 186, 3, '#6366F1'], [104, 196, 1, '#F59E0B'], [176, 186, 2, '#FB7185'], [246, 198, 0, '#38BDF8'], [300, 184, 2, '#F59E0B']];
    const one = ([x, y, k, c]) => k === 0 ? `<circle cx="0" cy="0" r="13" fill="${c}"/>` : k === 1 ? `<rect x="-12" y="-8" width="24" height="16" rx="5" fill="${c}" transform="rotate(-24)"/>` : k === 2 ? `<path d="M0 -14 L13 10 H-13 Z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>` : `<path d="M-16 0 Q-8 -12 0 0 T16 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
    const tile = shapes.map((s, i) => `<g transform="translate(${s[0]},${s[1]})"><g class="${K.cls('p')}" style="animation-delay:calc(-${((i % 6) * 0.35).toFixed(2)}s * var(--svg-speed, 1))">${one(s)}</g></g>`).join('');
    const body = `<rect width="320" height="200" fill="#FFF7ED"/><g class="${K.cls('drift')}">${tile}${shapes.map((s) => `<g transform="translate(${s[0] + 320},${s[1]})">${one(s)}</g>`).join('')}</g>`;
    const css = anim(K, 'drift', 'to{transform:translateX(-320px)}', { dur: 9, ease: 'linear' }) + anim(K, 'p', '0%,100%{transform:scale(.86) rotate(0deg)}50%{transform:scale(1.08) rotate(8deg)}', { dur: 3.2, ease: 'ease-in-out', origin: 'self' });
    D({ id: 'decor-pattern-terrazzo', name: 'Pattern — Terrazzo Pop', desc: 'Playful drifting terrazzo chips — circles, pills, triangles and squiggles — on warm cream.', tags: ['pattern', 'terrazzo', 'colorful', 'seamless', 'playful', 'texture'], body, css, defs: '', w: 320, h: 200 });
  }
  {
    const K = nsk('decor-confetti-rain'), P = pal('candy');
    const cols = ['#F472B6', '#A855F7', '#FBBF24', '#22D3EE', '#34D399', '#FB7185'];
    let pieces = '';
    for (let i = 0; i < 22; i++) {
      const x = 14 + ((i * 53) % 272), c = cols[i % cols.length], r = (i * 37) % 90 - 45, kind = i % 4;
      const shape = kind === 0 ? `<rect x="-4.5" y="-7" width="9" height="14" rx="2" fill="${c}"/>` : kind === 1 ? `<circle cx="0" cy="0" r="5" fill="${c}"/>` : kind === 2 ? `<path d="M-8 0 Q-4 -7 0 0 T8 0" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>` : `<path d="M0 -7 L4 0 L0 7 L-4 0 Z" fill="${c}"/>`;
      pieces += `<g transform="translate(${x},-16) rotate(${r})"><g class="${K.cls('f')}" style="animation-delay:calc(-${((i * 0.31) % 3.4).toFixed(2)}s * var(--svg-speed, 1))">${shape}</g></g>`;
    }
    const body = `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:150px 110px"><circle cx="150" cy="110" r="64" fill="${P.accent}" opacity=".1"/></g>${pieces}`;
    const css =
      anim(K, 'f', '0%{transform:translateY(0px) rotate(0deg);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translateY(248px) rotate(300deg);opacity:0}', { dur: 3.4, ease: 'linear' }) +
      anim(K, 'spin', '0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.15);opacity:1}', { dur: 3.4, ease: 'ease-in-out' });
    D({ id: 'decor-confetti-rain', name: 'Confetti — Rain', desc: 'Continuous gentle rain of colorful confetti pieces tumbling down with staggered timing.', tags: ['confetti', 'rain', 'celebration', 'party', 'falling', 'colorful'], body, css, defs: '', w: 300, h: 220 });
  }
  {
    const K = nsk('decor-sparkle-burst'), P = pal('sun');
    const r2 = (v) => Math.round(v * 100) / 100;
    const rings = [0, 0.5, 1, 1.5, 2, 2.5].map((a, i) => { const rad = (a * 60 * Math.PI) / 180; return `<path d="${sparkle(r2(120 + Math.sin(rad) * 78), r2(120 - Math.cos(rad) * 78), 12, 3.2)}" fill="${['#FBBF24', '#FB7185', '#6366F1', '#22D3EE', '#34D399', '#F472B6'][i]}"/>`; }).join('');
    const body = `<g class="${K.cls('rays')}" style="transform-box:view-box;transform-origin:120px 120px">` +
      [0, 45, 90, 135].map((a) => `<rect x="117" y="14" width="6" height="34" rx="3" fill="${P.primary}" opacity=".55" transform="rotate(${a} 120 120)"/>`).join('') + `</g>` +
      `<g class="${K.cls('pulse')}" style="transform-box:view-box;transform-origin:120px 120px"><path d="${sparkle(120, 120, 46, 12)}" fill="${P.primary}"/><path d="${sparkle(120, 120, 24, 6.5)}" fill="#fff" opacity=".5"/></g>` +
      `<g class="${K.cls('orb')}" style="transform-box:view-box;transform-origin:120px 120px">${rings}</g>`;
    const css =
      anim(K, 'pulse', '0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.12) rotate(18deg)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'rays', '0%,100%{transform:rotate(0deg);opacity:.6}50%{transform:rotate(45deg);opacity:1}', { dur: 5, ease: 'ease-in-out' }) +
      anim(K, 'orb', '0%,100%{transform:rotate(0deg) scale(1);opacity:.9}50%{transform:rotate(-30deg) scale(1.1);opacity:1}', { dur: 3.2, ease: 'ease-in-out' });
    D({ id: 'decor-sparkle-burst', name: 'Sparkles — Burst', desc: 'Radiating rainbow sparkles around a pulsing gold star with slowly turning light rays.', tags: ['sparkles', 'burst', 'magic', 'stars', 'celebration', 'shine'], body, css, defs: '', w: 240, h: 240 });
  }
  {
    const K = nsk('decor-doodle-squiggle'), P = pal('grape');
    const body =
      `<path class="${K.cls('d')}" d="M28 44 C 52 18 76 18 100 44 C 124 70 148 70 172 44 C 196 18 220 18 244 44 C 256 57 266 58 274 52" fill="none" stroke="${P.primary}" stroke-width="7" stroke-linecap="round" stroke-dasharray="340"/>` +
      `<path class="${K.cls('d2')}" d="M58 80 C 84 62 108 62 134 80 C 160 98 190 98 216 80 C 228 72 238 70 246 72" fill="none" stroke="${P.accent}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="230"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(278, 28, 9, 2.4)}" fill="${P.accent}"/>`;
    const css =
      anim(K, 'd', '0%{stroke-dashoffset:340}45%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'd2', '0%,30%{stroke-dashoffset:230}65%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}', { dur: 3.4, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.2);
    D({ id: 'decor-doodle-squiggle', name: 'Doodle — Squiggle Trio', desc: 'Two playful hand-drawn squiggle strokes (violet and pink) that draw themselves in sequence.', tags: ['doodle', 'squiggle', 'wave', 'hand-drawn', 'underline', 'purple'], body, css, defs: '', w: 300, h: 110 });
  }
  {
    const K = nsk('decor-hero-constellation'), P = pal('indigo');
    const stars = [[60, 70, 4], [130, 110, 6], [210, 60, 4], [260, 150, 7], [330, 90, 4], [390, 180, 5], [120, 210, 4], [300, 230, 4], [430, 60, 5], [190, 180, 3], [50, 160, 3], [360, 250, 3]];
    const links = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [1, 6], [3, 6], [5, 7], [6, 7], [4, 8], [3, 9], [9, 6], [0, 10], [7, 11]];
    const defs = `<clipPath id="${K.id('clip')}"><rect width="480" height="280" rx="26"/></clipPath>` + grad(K, 'bg', [[0, '#070B1F'], [0.6, '#111235'], [1, '#1E1B4B']], 'd') + grad(K, 'ln', [[0, '#818CF8'], [1, '#22D3EE']], 'h') + `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="42"/></filter>`;
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="480" height="280" fill="${K.url('bg')}"/>` +
      `<g filter="${K.url('blur')}"><circle class="${K.cls('o1')}" cx="110" cy="200" r="90" fill="#4338CA" opacity=".65"/><circle class="${K.cls('o2')}" cx="390" cy="80" r="86" fill="#0E7490" opacity=".55"/></g>` +
      links.map(([a, b], i) => `<line class="${K.cls('ln')}" style="animation-delay:calc(-${((i % 5) * 0.5).toFixed(2)}s * var(--svg-speed, 1))" x1="${stars[a][0]}" y1="${stars[a][1]}" x2="${stars[b][0]}" y2="${stars[b][1]}" stroke="${K.url('ln')}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`).join('') +
      stars.map(([x, y, r], i) => `<g class="${K.cls('s')}" style="animation-delay:calc(-${((i % 6) * 0.42).toFixed(2)}s * var(--svg-speed, 1));transform-box:fill-box;transform-origin:center"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#818CF8" opacity=".2"/></g>`).join('') +
      `<path class="${K.cls('tw')}" d="${sparkle(414, 128, 10, 2.6)}" fill="#FDE68A"/>` +
      `<rect x="0.75" y="0.75" width="478.5" height="278.5" rx="25.5" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/></g>`;
    const css =
      anim(K, 'o1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(60px,-40px)}', { dur: 11, ease: 'ease-in-out' }) +
      anim(K, 'o2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-70px,36px)}', { dur: 13, ease: 'ease-in-out' }) +
      anim(K, 'ln', '0%,100%{opacity:.2}50%{opacity:.9}', { dur: 2.8, ease: 'ease-in-out' }) +
      anim(K, 's', '0%,100%{transform:scale(.7);opacity:.55}50%{transform:scale(1.25);opacity:1}', { dur: 2.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.8);
    D({ id: 'decor-hero-constellation', name: 'Hero Background — Constellation', desc: 'Deep-space hero panel with a slowly twinkling constellation network, drifting nebula glow and sparkles.', tags: ['hero', 'background', 'constellation', 'stars', 'network', 'dark', 'space'], body, css, defs, w: 480, h: 280 });
  }
  {
    const K = nsk('decor-blob-liquid'), P = pal('coral');
    const defs = grad(K, 'g', [[0, '#FDA4AF'], [0.45, '#F472B6'], [1, '#A855F7']], 'd') + grad(K, 'g2', [[0, '#FDE68A'], [1, '#FB7185']], 'd') + softShadow(K, 'sh', { dy: 12, blur: 16, color: '#831843', opacity: 0.25 });
    const body =
      `<g class="${K.cls('rot')}" style="transform-box:view-box;transform-origin:180px 150px"><g filter="${K.url('sh')}"><path d="${blobPath(180, 150, [126, 108, 120, 130, 104, 118])}" fill="${K.url('g')}"/></g></g>` +
      `<path class="${K.cls('hi')}" d="M104 128 C 110 92 142 76 170 74 C 146 86 128 104 122 136 C 120 148 102 144 104 128 Z" fill="#fff" opacity=".4"/>` +
      `<g class="${K.cls('orb')}" style="transform-box:view-box;transform-origin:180px 150px"><circle cx="278" cy="72" r="17" fill="${K.url('g2')}"/><circle cx="72" cy="222" r="12" fill="${K.url('g2')}" opacity=".9"/><circle cx="296" cy="224" r="8" fill="#FDE68A"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(304, 122, 11, 3)}" fill="#fff"/>`;
    const css =
      anim(K, 'rot', '0%,100%{transform:rotate(-9deg) scale(1)}50%{transform:rotate(9deg) scale(1.04)}', { dur: 7, ease: 'ease-in-out' }) +
      anim(K, 'orb', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(180deg)}', { dur: 14, ease: 'ease-in-out' }) +
      anim(K, 'hi', '0%,100%{opacity:.25}50%{opacity:.5}', { dur: 3.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    D({ id: 'decor-blob-liquid', name: 'Morphing Blob — Liquid Coral', desc: 'Large organic coral-pink-violet gradient blob that sways like liquid, with orbiting droplets and a soft highlight.', tags: ['blob', 'liquid', 'gradient', 'coral', 'pink', 'organic', 'hero'], body, css, defs, w: 360, h: 300 });
  }

  return out;
}
