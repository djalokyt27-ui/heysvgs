// Decorative backgrounds, part 1: wave dividers, morphing blobs,
// mesh-gradient panels and seamless animated patterns.
import { makeSvg, pal, nsk, usedTokens } from '../lib/core.mjs';
import { sparkle, blobPath } from '../lib/shapes.mjs';
import { PAL, anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

/** Smooth repeating wave filled to the bottom of the canvas. */
export function wavePath(y, amp, len, width, h) {
  const step = len / 2;
  let d = `M0 ${y} q${len / 4} ${-amp} ${step} 0`;
  for (let x = step; x < width + step; x += step) d += ` t${step} 0`;
  return `${d} V${h} H0 Z`;
}

/** Open wave line. */
function waveLine(y, amp, len, width) {
  const step = len / 2;
  let d = `M0 ${y} q${len / 4} ${-amp} ${step} 0`;
  for (let x = step; x < width + step; x += step) d += ` t${step} 0`;
  return d;
}

export function buildDecor() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('decor-') ? id : `decor-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'decor', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'decor', file: `decor/${full}.svg`, name, title: name, desc, tags: [...tags, 'decor'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ------------------------------ WAVE DIVIDERS ------------------------------ */
  {
    const id = 'decor-wave-layers', K = nsk(id), P = pal('ocean');
    const defs = grad(K, 'a', [[0, '#3B82F6'], [1, '#6366F1']], 'h') + grad(K, 'b', [[0, '#60A5FA'], [1, '#38BDF8']], 'h') + grad(K, 'c', [[0, P.secondary], [1, '#E0F2FE']], 'h');
    const body =
      `<g class="${K.cls('w1')}"><path d="${wavePath(38, 14, 200, 1200, 100)}" fill="${K.url('a')}" opacity=".9"/></g>` +
      `<g class="${K.cls('w2')}"><path d="${wavePath(52, 12, 160, 1200, 100)}" fill="${K.url('b')}" opacity=".85"/></g>` +
      `<g class="${K.cls('w3')}"><path d="${wavePath(68, 10, 120, 1200, 100)}" fill="${K.url('c')}" opacity=".95"/></g>` +
      `<circle class="${K.cls('bub')}" cx="120" cy="46" r="5" fill="#fff" opacity=".55"/>` +
      `<circle class="${K.cls('bub')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" cx="330" cy="34" r="3.5" fill="#fff" opacity=".5"/>` +
      `<circle class="${K.cls('bub')}" style="animation-delay:calc(-2s * var(--svg-speed, 1))" cx="470" cy="50" r="4.5" fill="#fff" opacity=".5"/>`;
    const css =
      anim(K, 'w1', 'to{transform:translateX(-600px)}', { dur: 14, ease: 'linear' }) +
      anim(K, 'w2', 'to{transform:translateX(-600px)}', { dur: 10, ease: 'linear' }) +
      anim(K, 'w3', 'to{transform:translateX(-600px)}', { dur: 7.5, ease: 'linear' }) +
      anim(K, 'bub', '0%,100%{transform:translateY(0);opacity:.25}50%{transform:translateY(-8px);opacity:.8}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: 'Wave Divider — Ocean Layers', desc: 'Three layered blue waves scrolling at different speeds with drifting bubbles for seamless section dividers.', tags: ['wave', 'divider', 'section', 'ocean', 'layered', 'separator'], body, css, defs, w: 600, h: 100 });
  }
  {
    const id = 'decor-wave-gradient', K = nsk(id), P = pal('sky');
    const defs = grad(K, 'front', [[0, '#0EA5E9'], [1, '#6366F1']], 'h') + grad(K, 'back', [[0, '#BAE6FD'], [1, '#A5B4FC']], 'h');
    const body =
      `<g class="${K.cls('w2')}"><path d="${wavePath(40, 15, 200, 1200, 90)}" fill="${K.url('back')}" opacity=".8"/></g>` +
      `<g class="${K.cls('w1')}"><path d="${wavePath(52, 13, 150, 1200, 90)}" fill="${K.url('front')}"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(150, 28, 8, 2.4)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(410, 20, 6.5, 2)}" fill="#fff"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.6s * var(--svg-speed, 1))" cx="290" cy="30" r="3.5" fill="#fff"/>`;
    const css =
      anim(K, 'w1', 'to{transform:translateX(-600px)}', { dur: 9, ease: 'linear' }) +
      anim(K, 'w2', 'to{transform:translateX(-600px)}', { dur: 15, ease: 'linear' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Wave Divider — Gradient', desc: 'Gradient sky-blue wave with a lighter back wave and twinkling sparkles above the crest.', tags: ['wave', 'divider', 'gradient', 'sky', 'separator'], body, css, defs, w: 600, h: 90 });
  }
  {
    const id = 'decor-wave-jagged', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'a', [[0, '#FDA4AF'], [1, '#FB7185']], 'h');
    const jag = (y, amp, len, width, h) => {
      let d = `M0 ${y}`;
      for (let x = 0, up = true; x < width; x += len / 2, up = !up) d += ` L${x + len / 4} ${y + (up ? -amp : 0)} L${x + len / 2} ${y}`;
      return `${d} V${h} H0 Z`;
    };
    const body =
      `<g class="${K.cls('w2')}"><path d="${jag(34, 16, 150, 1200, 80)}" fill="${P.secondary}" opacity=".75"/></g>` +
      `<g class="${K.cls('w1')}"><path d="${jag(50, 14, 100, 1200, 80)}" fill="${K.url('a')}"/></g>` +
      `<g class="${K.cls('w3')}"><path d="${jag(64, 9, 75, 1200, 80)}" fill="#E11D48" opacity=".9"/></g>`;
    const css =
      anim(K, 'w1', 'to{transform:translateX(-600px)}', { dur: 8, ease: 'linear' }) +
      anim(K, 'w2', 'to{transform:translateX(-600px)}', { dur: 13, ease: 'linear' }) +
      anim(K, 'w3', 'to{transform:translateX(-600px)}', { dur: 6, ease: 'linear' });
    add({ id, name: 'Wave Divider — Zigzag', desc: 'Three angular coral zigzag layers scrolling horizontally for bold, playful section breaks.', tags: ['wave', 'zigzag', 'divider', 'coral', 'separator', 'bold'], body, css, defs, w: 600, h: 80 });
  }
  {
    const id = 'decor-wave-lines', K = nsk(id), P = pal('mint');
    const defs = grad(K, 'l1', [[0, '#2DD4BF'], [0.5, '#0EA5E9'], [1, '#2DD4BF']], 'h') + grad(K, 'l2', [[0, '#99F6E4'], [0.5, '#5EEAD4'], [1, '#99F6E4']], 'h');
    const body =
      `<g class="${K.cls('w1')}"><path d="${waveLine(22, 13, 150, 1200)}" fill="none" stroke="${K.url('l1')}" stroke-width="4" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('w2')}"><path d="${waveLine(40, 9, 120, 1200)}" fill="none" stroke="${K.url('l2')}" stroke-width="3" stroke-linecap="round" opacity=".9"/></g>`;
    const css =
      anim(K, 'w1', 'to{transform:translateX(-600px)}', { dur: 10, ease: 'linear' }) +
      anim(K, 'w2', 'to{transform:translateX(-600px)}', { dur: 7, ease: 'linear' });
    add({ id, name: 'Wave Divider — Dotted Lines', desc: 'Two thin teal sine-wave strokes sliding horizontally as a minimal section separator.', tags: ['wave', 'line', 'divider', 'minimal', 'teal', 'separator'], body, css, defs, w: 600, h: 60 });
  }

  /* --------------------------------- BLOBS ---------------------------------- */
  {
    const id = 'decor-blob-gradient', K = nsk(id), P = pal('grape');
    const defs = grad(K, 'blob', [[0, '#A855F7'], [0.55, '#6366F1'], [1, '#22D3EE']], 'd') + grad(K, 'blob2', [[0, '#F0ABFC'], [1, '#A855F7']], 'd');
    const body =
      `<g class="${K.cls('spinRev')}"><path d="${blobPath(180, 140, [118, 100, 112, 96, 120, 102])}" fill="${K.url('blob2')}" opacity=".55"/></g>` +
      `<g class="${K.cls('spin')}"><path d="${blobPath(180, 140, [104, 118, 96, 112, 100, 110])}" fill="${K.url('blob')}"/></g>` +
      `<g class="${K.cls('breath')}"><ellipse cx="148" cy="108" rx="46" ry="28" fill="#fff" opacity=".22" transform="rotate(-28 148 108)"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(298, 62, 11, 3)}" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(70, 214, 8, 2.4)}" fill="#F472B6"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" cx="308" cy="206" r="5" fill="#22D3EE"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 16, ease: 'linear', origin: '180px 140px' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 22, ease: 'linear', origin: '180px 140px' }) +
      anim(K, 'breath', '0%,100%{transform:rotate(-28deg) scale(1);opacity:.2}50%{transform:rotate(-28deg) scale(1.15);opacity:.35}', { dur: 4, ease: 'ease-in-out', origin: '148px 108px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Morphing Blob — Gradient', desc: 'Organic violet-to-cyan gradient blob with a counter-rotating pink underlay, soft highlight and sparkles.', tags: ['blob', 'shape', 'gradient', 'abstract', 'organic', 'background'], body, css, defs, w: 360, h: 280 });
  }
  {
    const id = 'decor-blob-dual', K = nsk(id), P = pal('coral');
    const defs = grad(K, 'a', [[0, '#FB7185'], [1, '#F472B6']], 'd') + grad(K, 'b', [[0, '#FBBF24'], [1, '#FB7185']], 'd');
    const body =
      `<g class="${K.cls('spin')}"><path d="${blobPath(132, 122, [86, 78, 92, 74, 88, 80])}" fill="${K.url('a')}" opacity=".92"/></g>` +
      `<g class="${K.cls('spinRev')}"><path d="${blobPath(232, 124, [82, 90, 72, 86, 78, 84])}" fill="${K.url('b')}" opacity=".88"/></g>` +
      `<circle class="${K.cls('orb')}" cx="182" cy="122" r="26" fill="#fff" opacity=".85"/>` +
      `<circle class="${K.cls('orb2')}" cx="182" cy="122" r="12" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" d="${sparkle(322, 52, 9, 2.6)}" fill="${P.accent}"/>` +
      `<circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="42" cy="190" r="5" fill="#FB7185"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 18, ease: 'linear', origin: '132px 122px' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 20, ease: 'linear', origin: '232px 124px' }) +
      anim(K, 'orb', '0%,100%{transform:scale(1)}50%{transform:scale(1.18)}', { dur: 3, ease: 'ease-in-out', origin: '182px 122px' }) +
      anim(K, 'orb2', '0%,100%{transform:scale(1)}50%{transform:scale(.7)}', { dur: 3, ease: 'ease-in-out', origin: '182px 122px' }) +
      twinkleCss(K, 2.4);
    add({ id, name: 'Morphing Blob — Duo', desc: 'Two overlapping coral and amber blobs slowly rotating in opposite directions with a pulsing core.', tags: ['blob', 'duo', 'coral', 'organic', 'abstract', 'shape'], body, css, defs, w: 360, h: 240 });
  }
  {
    const id = 'decor-blob-rings', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'core', [[0, '#6366F1'], [1, '#8B5CF6']], 'd');
    const body =
      `<g class="${K.cls('spin')}"><path d="${blobPath(150, 150, [118, 104, 116, 108, 120, 108])}" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-dasharray="10 12" opacity=".8"/></g>` +
      `<g class="${K.cls('spinRev')}"><path d="${blobPath(150, 150, [92, 100, 86, 98, 90, 96])}" fill="none" stroke="#8B5CF6" stroke-width="2.4" opacity=".7"/></g>` +
      `<g class="${K.cls('spin')}" style="animation-duration:calc(10s * var(--svg-speed, 1))"><path d="${blobPath(150, 150, [66, 74, 62, 72, 68, 70])}" fill="none" stroke="${P.accent}" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round"/></g>` +
      `<g class="${K.cls('breath')}"><path d="${blobPath(150, 150, [42, 48, 40, 46, 44, 46])}" fill="${K.url('core')}"/></g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(150, 150, 12, 3.2)}" fill="#fff"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 20, ease: 'linear', origin: '150px 150px' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 14, ease: 'linear', origin: '150px 150px' }) +
      anim(K, 'breath', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 3.2, ease: 'ease-in-out', origin: '150px 150px' }) +
      twinkleCss(K, 2);
    add({ id, name: 'Morphing Blob — Orbit Rings', desc: 'Three concentric organic outline rings rotating at different speeds around a glowing gradient core.', tags: ['blob', 'rings', 'orbit', 'outline', 'abstract', 'loader'], body, css, defs, w: 300, h: 300 });
  }
  {
    const id = 'decor-blob-trio', K = nsk(id), P = pal('sun');
    const defs = grad(K, 'a', [[0, '#FBBF24'], [1, '#F97316']], 'd') + grad(K, 'b', [[0, '#FB7185'], [1, '#EC4899']], 'd') + grad(K, 'c', [[0, '#34D399'], [1, '#0EA5E9']], 'd');
    const body =
      `<g class="${K.cls('spin')}"><path d="${blobPath(120, 122, [80, 66, 84, 72, 78, 70])}" fill="${K.url('a')}" opacity=".92"/></g>` +
      `<g class="${K.cls('spinRev')}"><path d="${blobPath(232, 96, [64, 76, 60, 72, 66, 70])}" fill="${K.url('c')}" opacity=".88"/></g>` +
      `<g class="${K.cls('spin')}" style="animation-duration:calc(20s * var(--svg-speed, 1))"><path d="${blobPath(300, 178, [62, 54, 66, 58, 64, 56])}" fill="${K.url('b')}" opacity=".9"/></g>` +
      `<circle class="${K.cls('tw')}" cx="188" cy="46" r="6" fill="${P.accent}"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(44, 60, 10, 2.8)}" fill="#F472B6"/>` +
      `<path class="${K.cls('tw')}" style="animation-delay:calc(-1.5s * var(--svg-speed, 1))" d="${sparkle(360, 70, 8, 2.4)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 16, ease: 'linear', origin: '120px 122px' }) +
      anim(K, 'spinRev', 'to{transform:rotate(-360deg)}', { dur: 13, ease: 'linear', origin: '232px 96px' }) +
      twinkleCss(K, 2.6);
    add({ id, name: 'Morphing Blob — Trio', desc: 'Three colorful organic blobs (amber, blue and pink) slowly tumbling across a wide hero shape with sparkles.', tags: ['blob', 'trio', 'colorful', 'abstract', 'organic', 'hero'], body, css, defs, w: 400, h: 260 });
  }

  /* ------------------------------- MESH GRADIENT ----------------------------- */
  {
    const id = 'decor-mesh-aurora', K = nsk(id), P = pal('indigo');
    const defs = `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="420" height="260" rx="26"/></clipPath>` +
      `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="44"/></filter>` +
      grad(K, 'bg', [[0, '#0B1026'], [1, '#1E1B4B']], 'd');
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="420" height="260" fill="${K.url('bg')}"/>` +
      `<g filter="${K.url('blur')}">` +
      `<circle class="${K.cls('f1')}" cx="96" cy="86" r="92" fill="#6366F1"/>` +
      `<circle class="${K.cls('f2')}" cx="318" cy="72" r="86" fill="#22D3EE"/>` +
      `<circle class="${K.cls('f3')}" cx="236" cy="216" r="96" fill="#C026D3"/>` +
      `<circle class="${K.cls('f4')}" cx="70" cy="226" r="68" fill="#F472B6"/>` +
      `</g>` +
      `<rect width="420" height="260" fill="#0B1026" opacity=".12"/>` +
      `<circle class="${K.cls('tw')}" cx="330" cy="46" r="2.4" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" cx="78" cy="160" r="2" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.7s * var(--svg-speed, 1))" cx="368" cy="190" r="2.2" fill="#fff"/>` +
      `</g>`;
    const css =
      anim(K, 'f1', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(46px,28px) scale(1.16)}', { dur: 9, ease: 'ease-in-out' }) +
      anim(K, 'f2', '0%,100%{transform:translate(0px,0px) scale(1.1)}50%{transform:translate(-52px,34px) scale(.9)}', { dur: 11, ease: 'ease-in-out' }) +
      anim(K, 'f3', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(-48px,-36px) scale(1.18)}', { dur: 10, ease: 'ease-in-out' }) +
      anim(K, 'f4', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(40px,-30px) scale(1.2)}', { dur: 8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.6);
    add({ id, name: 'Mesh Gradient — Aurora', desc: 'Dark rounded panel with drifting blurred indigo, cyan and magenta orbs forming a living aurora mesh gradient.', tags: ['mesh', 'gradient', 'aurora', 'background', 'dark', 'panel'], body, css, defs, w: 420, h: 260 });
  }
  {
    const id = 'decor-mesh-sunset', K = nsk(id), P = pal('sun');
    const defs = `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="420" height="260" rx="26"/></clipPath>` +
      `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="44"/></filter>` +
      grad(K, 'bg', [[0, '#2E1065'], [1, '#7C2D12']], 'd');
    const body =
      `<g clip-path="${K.url('clip')}"><rect width="420" height="260" fill="${K.url('bg')}"/>` +
      `<g filter="${K.url('blur')}">` +
      `<circle class="${K.cls('f1')}" cx="84" cy="204" r="100" fill="#FB923C"/>` +
      `<circle class="${K.cls('f2')}" cx="214" cy="96" r="92" fill="#EC4899"/>` +
      `<circle class="${K.cls('f3')}" cx="352" cy="170" r="88" fill="#8B5CF6"/>` +
      `<circle class="${K.cls('f4')}" cx="326" cy="34" r="60" fill="#FBBF24"/>` +
      `</g>` +
      `<rect width="420" height="260" fill="#2E1065" opacity=".1"/>` +
      `<circle class="${K.cls('tw')}" cx="56" cy="52" r="2.4" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" cx="390" cy="110" r="2" fill="#fff"/>` +
      `</g>`;
    const css =
      anim(K, 'f1', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(64px,-36px) scale(1.14)}', { dur: 9, ease: 'ease-in-out' }) +
      anim(K, 'f2', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(-46px,40px) scale(1.16)}', { dur: 11, ease: 'ease-in-out' }) +
      anim(K, 'f3', '0%,100%{transform:translate(0px,0px) scale(1.1)}50%{transform:translate(-58px,-28px) scale(.9)}', { dur: 10, ease: 'ease-in-out' }) +
      anim(K, 'f4', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(-30px,44px) scale(1.2)}', { dur: 8, ease: 'ease-in-out' }) +
      twinkleCss(K, 2.6);
    add({ id, name: 'Mesh Gradient — Sunset', desc: 'Warm sunset mesh gradient with drifting orange, pink, violet and gold orbs on a rounded panel.', tags: ['mesh', 'gradient', 'sunset', 'warm', 'background', 'panel'], body, css, defs, w: 420, h: 260 });
  }
  {
    {
      const id = 'decor-mesh-ocean', K = nsk(id), P = pal('ocean');
      const defs = `<clipPath id="${K.id('clip')}"><rect x="0" y="0" width="420" height="260" rx="26"/></clipPath>` +
        `<filter id="${K.id('blur')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="44"/></filter>` +
        grad(K, 'bg', [[0, '#0C4A6E'], [1, '#0F766E']], 'd');
      const body =
        `<g clip-path="${K.url('clip')}"><rect width="420" height="260" fill="${K.url('bg')}"/>` +
        `<g filter="${K.url('blur')}">` +
        `<circle class="${K.cls('f1')}" cx="100" cy="70" r="96" fill="#38BDF8"/>` +
        `<circle class="${K.cls('f2')}" cx="320" cy="200" r="104" fill="#2DD4BF"/>` +
        `<circle class="${K.cls('f3')}" cx="290" cy="50" r="76" fill="#6366F1"/>` +
        `<circle class="${K.cls('f4')}" cx="60" cy="226" r="66" fill="#0EA5E9"/>` +
        `</g>` +
        `<rect width="420" height="260" fill="#0C4A6E" opacity=".1"/>` +
        `<circle class="${K.cls('tw')}" cx="200" cy="60" r="2.2" fill="#fff"/><circle class="${K.cls('tw')}" style="animation-delay:calc(-1.4s * var(--svg-speed, 1))" cx="370" cy="90" r="2.4" fill="#fff"/>` +
        `</g>`;
      const css =
        anim(K, 'f1', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(48px,44px) scale(1.16)}', { dur: 10, ease: 'ease-in-out' }) +
        anim(K, 'f2', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(-56px,-40px) scale(1.12)}', { dur: 12, ease: 'ease-in-out' }) +
        anim(K, 'f3', '0%,100%{transform:translate(0px,0px) scale(1.1)}50%{transform:translate(-34px,40px) scale(.86)}', { dur: 9, ease: 'ease-in-out' }) +
        anim(K, 'f4', '0%,100%{transform:translate(0px,0px) scale(1)}50%{transform:translate(44px,-30px) scale(1.2)}', { dur: 8, ease: 'ease-in-out' }) +
        twinkleCss(K, 2.6);
      add({ id, name: 'Mesh Gradient — Ocean', desc: 'Cool ocean mesh gradient with drifting sky-blue, teal and indigo orbs on a rounded panel.', tags: ['mesh', 'gradient', 'ocean', 'cool', 'background', 'panel'], body, css, defs, w: 420, h: 260 });
    }
  }

  /* ------------------------------ ANIMATED PATTERNS -------------------------- */
  {
    const id = 'decor-pattern-dots', K = nsk(id), P = pal('indigo');
    let dots = '';
    for (let x = -32; x <= 352; x += 32) for (let y = 16; y <= 192; y += 32) dots += `<circle cx="${x}" cy="${y}" r="4.5" fill="${P.primary}" opacity=".55"/>`;
    for (let x = -16; x <= 352; x += 32) for (let y = 32; y <= 192; y += 32) dots += `<circle cx="${x}" cy="${y}" r="2" fill="${P.accent}" opacity=".8"/>`;
    const body =
      `<rect width="320" height="200" fill="${P.surface}"/>` +
      `<g class="${K.cls('drift')}">${dots}</g>` +
      `<rect x="0.75" y="0.75" width="318.5" height="198.5" rx="4" fill="none" stroke="${P.primary}" stroke-opacity=".18" stroke-width="1.5"/>`;
    const css = anim(K, 'drift', 'to{transform:translateX(-32px)}', { dur: 2.6, ease: 'linear' });
    add({ id, name: 'Pattern — Polka Dots', desc: 'Seamless drifting polka-dot pattern in indigo with tiny amber accents on a soft surface.', tags: ['pattern', 'dots', 'polka', 'background', 'seamless', 'texture'], body, css, defs: '', w: 320, h: 200 });
  }
  {
    const id = 'decor-pattern-plus', K = nsk(id), P = pal('coral');
    let marks = '';
    for (let x = -40; x <= 360; x += 40) for (let y = -40; y <= 240; y += 40) {
      marks += `<path d="M${x} ${y - 6} v12 M${x - 6} ${y} h12" stroke="${P.primary}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
    }
    const body =
      `<rect width="320" height="200" fill="${P.surface}"/>` +
      `<g class="${K.cls('drift')}">${marks}</g>` +
      `<circle class="${K.cls('hi')}" cx="160" cy="100" r="46" fill="${P.accent}" opacity=".18"/>`;
    const css =
      anim(K, 'drift', 'to{transform:translate(-40px,-40px)}', { dur: 3.2, ease: 'linear' }) +
      anim(K, 'hi', '0%,100%{transform:scale(1);opacity:.14}50%{transform:scale(1.25);opacity:.26}', { dur: 4, ease: 'ease-in-out', origin: '160px 100px' });
    add({ id, name: 'Pattern — Plus Grid', desc: 'Drifting grid of plus signs in coral with a soft pulsing glow in the center.', tags: ['pattern', 'plus', 'grid', 'coral', 'seamless', 'texture'], body, css, defs: '', w: 320, h: 200 });
  }
  {
    const id = 'decor-pattern-stripes', K = nsk(id), P = pal('mint');
    let bars = '';
    for (let x = -72; x <= 400; x += 36) bars += `<rect x="${x}" y="-4" width="18" height="208" fill="${x % 72 === 0 ? P.primary : '#5EEAD4'}" opacity="${x % 72 === 0 ? '.8' : '.65'}"/>`;
    const body =
      `<rect width="320" height="200" fill="${P.surface}"/>` +
      `<g class="${K.cls('drift')}">${bars}</g>` +
      `<rect x="0" y="0" width="320" height="200" fill="none"/>`;
    const css = anim(K, 'drift', 'to{transform:translateX(-36px)}', { dur: 1.8, ease: 'linear' });
    add({ id, name: 'Pattern — Mint Stripes', desc: 'Bold vertical mint and teal stripes sliding sideways as a seamless animated texture.', tags: ['pattern', 'stripes', 'mint', 'seamless', 'texture', 'bold'], body, css, defs: '', w: 320, h: 200 });
  }
  {
    const id = 'decor-pattern-confetti', K = nsk(id), P = pal('sun');
    const tile = [
      [12, 28, -18, 0, '#F59E0B'], [52, 58, 24, 1, '#FB7185'], [28, 96, 40, 2, '#6366F1'], [66, 128, -30, 3, '#22D3EE'],
      [18, 152, 15, 0, '#22C55E'], [58, 182, -12, 1, '#A855F7'], [70, 22, 34, 2, '#F59E0B'], [36, 62, 60, 3, '#FB7185'],
    ];
    let items = '';
    for (const [bx, by, r, kind, c] of tile) {
      const shape = kind === 0 ? `<rect x="-5" y="-5" width="10" height="10" rx="2" fill="${c}"/>` : kind === 1 ? `<circle cx="0" cy="0" r="5" fill="${c}"/>` : kind === 2 ? `<path d="M0 -7 L7 5 H-7 Z" fill="${c}"/>` : `<rect x="-7" y="-3" width="14" height="6" rx="3" fill="${c}"/>`;
      for (let rep = -1; rep < 5; rep++) items += `<g transform="translate(${bx + rep * 80},${by}) rotate(${r})">${shape}</g>`;
    }
    const body = `<rect width="320" height="200" fill="${P.surface}"/><g class="${K.cls('drift')}">${items}</g>`;
    const css = anim(K, 'drift', 'to{transform:translateX(-80px)}', { dur: 5, ease: 'linear' });
    add({ id, name: 'Pattern — Confetti', desc: 'Seamless drifting confetti pattern with colorful squares, circles, triangles and pills on cream.', tags: ['pattern', 'confetti', 'celebration', 'party', 'seamless', 'texture'], body, css, defs: '', w: 320, h: 200 });
  }

  return out;
}
