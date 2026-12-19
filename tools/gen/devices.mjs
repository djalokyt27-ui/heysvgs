// Device mockups: 12 animated SVG frames (iPhone light/dark/pro, Android, tablet, laptop,
// desktop, browser, smartwatch, TV, foldable, handheld console) for landing pages and app shows.
import { makeSvg, pal, nsk, usedTokens, n, FONT, MONO } from '../lib/core.mjs';
import { sparkle, heart } from '../lib/shapes.mjs';
import { anim, twinkleCss, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildDevices() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('device-') ? id : `device-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'devices', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'devices', file: `devices/${full}.svg`, name, title: name, desc, tags: [...tags, 'device', 'mockup', 'animated'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ── shared phone screen chrome helper ──────────────────────────────── */
  const phoneStatus = (K, { dark = false } = {}) => {
    const c = dark ? '#F8FAFC' : '#0F172A';
    return `<rect x="130" y="38" width="60" height="18" rx="9" fill="#05070D"/>` +
      T('9:41', { x: 54, y: 84, size: 12, weight: 700, fill: c }) +
      `<g fill="${c}" opacity=".85"><rect x="232" y="74" width="4" height="8" rx="1"/><rect x="238" y="71" width="4" height="11" rx="1"/><rect x="244" y="68" width="4" height="14" rx="1"/><rect x="254" y="70" width="18" height="10" rx="3" fill="none" stroke="${c}" stroke-width="1.6"/><rect x="256" y="72.5" width="11" height="5" rx="1.5"/></g>`;
  };

  /* ── 1. iPhone light ─────────────────────────────────────────────────── */
  {
    const K = nsk('device-iphone-light'), P = pal('sky');
    const defs = grad(K, 'frame', [[0, '#3B4252'], [0.5, '#1F2430'], [1, '#0F1218']], 'd') +
      grad(K, 'scr', [[0, '#FFFFFF'], [1, '#EEF5FF']], 'v') +
      grad(K, 'hero', [[0, '#38BDF8'], [1, '#6366F1']], 'd') +
      grad(K, 'bar', [[0, '#22C55E'], [1, '#0EA5E9']], 'v') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#0F172A', opacity: 0.28 });
    const bars = [22, 34, 28, 44, 38, 52];
    const barMarkup = bars.map((h, i) => `<rect class="${K.cls('bar')}" style="transform-box:view-box;transform-origin:${104 + i * 18}px 432px;animation-delay:calc(-${(i * 0.22).toFixed(2)}s * var(--svg-speed, 1))" x="${94 + i * 18}" y="${432 - h}" width="10" height="${h}" rx="5" fill="${K.url('bar')}"/>`).join('');
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="34" y="14" width="252" height="584" rx="46" fill="${K.url('frame')}"/></g>` +
      `<rect x="41" y="21" width="238" height="570" rx="40" fill="#0A0D14"/>` +
      `<rect x="48" y="28" width="224" height="556" rx="34" fill="${K.url('scr')}"/>` +
      phoneStatus(K) +
      T('Good morning,', { x: 64, y: 122, size: 12, weight: 600, fill: '#64748B' }) +
      T('Maya Chen', { x: 64, y: 143, size: 21, weight: 800, fill: '#0F172A' }) +
      `<circle cx="242" cy="128" r="18" fill="${K.url('hero')}"/><circle cx="242" cy="123" r="6" fill="#fff" opacity=".9"/><path d="M230 139 a13 10 0 0 1 24 0" fill="#fff" opacity=".9"/>` +
      `<rect x="64" y="164" width="192" height="128" rx="24" fill="${K.url('hero')}"/>` +
      `<circle cx="228" cy="190" r="34" fill="#fff" opacity=".16"/><circle cx="210" cy="238" r="22" fill="#fff" opacity=".12"/>` +
      T('Total balance', { x: 82, y: 194, size: 11, weight: 600, fill: '#E0F2FE' }) +
      T('$12,480.50', { x: 82, y: 222, size: 24, weight: 800, fill: '#fff' }) +
      `<rect x="82" y="246" width="74" height="26" rx="13" fill="#fff" opacity=".22"/>` + T('+8.2% this month', { x: 119, y: 263, size: 9.5, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<rect x="64" y="308" width="192" height="154" rx="22" fill="#fff" stroke="#E2E8F0" stroke-width="1.5"/>` +
      T('Weekly activity', { x: 80, y: 336, size: 12.5, weight: 700, fill: '#0F172A' }) + T('$2,140', { x: 240, y: 336, size: 12.5, weight: 800, fill: '#0EA5E9', anchor: 'end' }) + barMarkup +
      `<rect x="64" y="478" width="192" height="72" rx="20" fill="#F1F5F9"/>` +
      `<circle cx="92" cy="514" r="16" fill="#F59E0B"/><path d="${sparkle(92, 514, 8, 2.2)}" fill="#fff"/>` +
      T('Send money', { x: 118, y: 510, size: 13, weight: 700, fill: '#0F172A' }) + T('Instant, no fees', { x: 118, y: 526, size: 10.5, weight: 500, fill: '#64748B' }) +
      `<path d="M228 514 h14 M236 508 l6 6 l-6 6" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<rect x="70" y="560" width="180" height="2" rx="1" fill="#CBD5E1"/><rect x="70" y="566" width="52" height="4" rx="2" fill="#0F172A"/><circle cx="140" cy="566" r="10" fill="#38BDF8"/><circle cx="210" cy="566" r="10" fill="#CBD5E1"/>` +
      `<rect x="286" y="140" width="4" height="38" rx="2" fill="#2B313D"/><rect x="286" y="190" width="4" height="56" rx="2" fill="#2B313D"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(304, 96, 10, 2.6)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1.1s * var(--svg-speed, 1))" d="${sparkle(20, 330, 7, 2)}" fill="${P.primary}"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 5, ease: 'ease-in-out' }) +
      anim(K, 'bar', '0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}', { dur: 2.2, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'iphone-light', name: 'iPhone Mockup — Light Finance App', desc: 'Animated light-mode iPhone frame showing a finance app screen with balance card, live bar chart and send-money action.', tags: ['iphone', 'ios', 'phone', 'mobile', 'finance', 'app', 'light'], body, css, defs, w: 320, h: 620 });
  }

  /* ── 2. iPhone dark ──────────────────────────────────────────────────── */
  {
    const K = nsk('device-iphone-dark'), P = pal('grape');
    const defs = grad(K, 'frame', [[0, '#5B6170'], [0.4, '#2A2F3A'], [1, '#11141B']], 'd') +
      grad(K, 'scr', [[0, '#0B1020'], [1, '#17102E']], 'v') +
      grad(K, 'hero', [[0, '#8B5CF6'], [1, '#EC4899']], 'd') +
      grad(K, 'glow', [[0, '#22D3EE', 0.9], [1, '#22D3EE', 0]], 'v') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#020617', opacity: 0.45 });
    const eq = [18, 34, 24, 42, 28, 38, 16].map((h, i) => `<rect class="${K.cls('eq')}" style="transform-box:view-box;transform-origin:${96 + i * 20}px 470px;animation-delay:calc(-${(i * 0.17).toFixed(2)}s * var(--svg-speed, 1))" x="${90 + i * 20}" y="${470 - h}" width="12" height="${h}" rx="6" fill="${i % 2 ? '#22D3EE' : '#F472B6'}"/>`).join('');
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="34" y="14" width="252" height="584" rx="46" fill="${K.url('frame')}"/></g>` +
      `<rect x="41" y="21" width="238" height="570" rx="40" fill="#05070D"/>` +
      `<rect x="48" y="28" width="224" height="556" rx="34" fill="${K.url('scr')}"/>` +
      phoneStatus(K, { dark: true }) +
      T('Now playing', { x: 64, y: 122, size: 11.5, weight: 700, fill: '#A5B4FC' }) +
      T('Midnight Drive', { x: 64, y: 148, size: 23, weight: 800, fill: '#fff' }) +
      T('Neon Coast — Single', { x: 64, y: 167, size: 11.5, weight: 500, fill: '#94A3B8' }) +
      `<rect x="64" y="186" width="192" height="192" rx="30" fill="${K.url('hero')}"/>` +
      `<circle cx="160" cy="282" r="64" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/><circle cx="160" cy="282" r="46" fill="#fff" opacity=".18"/>` +
      `<path d="M148 258 l40 24 l-40 24 z" fill="#fff"/>` +
      `<rect x="64" y="394" width="192" height="86" rx="22" fill="#fff" opacity=".07" stroke="#fff" stroke-opacity=".12" stroke-width="1.2"/>` + eq +
      `<rect x="64" y="450" width="192" height="4" rx="2" fill="#fff" opacity=".18"/><rect x="64" y="450" width="112" height="4" rx="2" fill="#22D3EE"/><circle class="${K.cls('knob')}" cx="176" cy="452" r="6" fill="#fff"/>` +
      `<path d="M160 478 v8" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><path d="M114 478 v8 M206 478 v8" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>` +
      `<circle cx="88" cy="512" r="14" fill="#fff" opacity=".1"/><path d="M94 506 l-12 6 l12 6 z" fill="#fff" opacity=".0"/><path d="M96 512 l-14 -8 v16 z" fill="#fff" opacity=".9"/>` +
      `<circle cx="232" cy="512" r="14" fill="#fff" opacity=".1"/><path d="M224 512 l14 -8 v16 z" fill="#fff" opacity=".9"/>` +
      `<circle class="${K.cls('knob')}" cx="160" cy="512" r="21" fill="#22D3EE"/><path d="M154 504 l16 8 l-16 8 z" fill="#0B1020"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(300, 86, 9, 2.4)}" fill="#F472B6"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(18, 250, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}', { dur: 5.4, ease: 'ease-in-out' }) +
      anim(K, 'eq', '0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'knob', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' }) + twinkleCss(K, 2.4);
    add({ id: 'iphone-dark', name: 'iPhone Mockup — Dark Music Player', desc: 'Dark-mode iPhone frame with a music player UI: gradient album art, play controls, equalizer bars and glowing progress line.', tags: ['iphone', 'ios', 'phone', 'mobile', 'music', 'player', 'dark'], body, css, defs, w: 320, h: 620 });
  }

  /* ── 3. iPhone Pro camera ────────────────────────────────────────────── */
  {
    const K = nsk('device-iphone-pro'), P = pal('sun');
    const defs = grad(K, 'frame', [[0, '#E7D3B0'], [0.45, '#B79262'], [1, '#6B5133']], 'd') +
      grad(K, 'scr', [[0, '#FFF7ED'], [1, '#FFE4E6']], 'v') +
      grad(K, 'p1', [[0, '#FB7185'], [1, '#F59E0B']], 'd') + grad(K, 'p2', [[0, '#34D399'], [1, '#0EA5E9']], 'd') +
      grad(K, 'p3', [[0, '#A855F7'], [1, '#6366F1']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#3B2A17', opacity: 0.35 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="34" y="14" width="252" height="584" rx="46" fill="${K.url('frame')}"/></g>` +
      `<rect x="41" y="21" width="238" height="570" rx="40" fill="#0A0A0C"/>` +
      `<rect x="48" y="28" width="224" height="556" rx="34" fill="${K.url('scr')}"/>` +
      phoneStatus(K) +
      `<rect x="64" y="104" width="96" height="26" rx="13" fill="#0F172A"/>` + T('Camera', { x: 80, y: 121, size: 11, weight: 700, fill: '#fff' }) +
      T('Golden hour', { x: 64, y: 164, size: 24, weight: 800, fill: '#1C1917' }) +
      `<rect x="64" y="180" width="92" height="92" rx="22" fill="${K.url('p1')}"/><circle cx="110" cy="226" r="22" fill="#fff" opacity=".28"/><path d="M70 262 l30 -28 l20 18 l14 -12 l24 24 v4 a20 20 0 0 1 -20 20 H84 a20 20 0 0 1 -14 -26 Z" fill="#7C2D12" opacity=".45"/>` +
      `<rect x="164" y="180" width="92" height="92" rx="22" fill="${K.url('p2')}"/><circle class="${K.cls('orb')}" cx="210" cy="214" r="18" fill="#fff" opacity=".55"/><path d="M166 258 l26 -22 l18 14 l16 -12 l28 24 v2 a22 22 0 0 1 -22 22 H186 a22 22 0 0 1 -20 -28 Z" fill="#064E3B" opacity=".45"/>` +
      `<rect x="64" y="284" width="192" height="112" rx="24" fill="${K.url('p3')}"/>` +
      `<circle cx="242" cy="310" r="30" fill="#fff" opacity=".14"/><circle cx="90" cy="372" r="20" fill="#fff" opacity=".12"/>` +
      T('4K · 60 fps', { x: 84, y: 322, size: 12, weight: 800, fill: '#fff' }) + T('ProRes ready', { x: 84, y: 341, size: 10.5, weight: 500, fill: '#E9D5FF' }) +
      `<rect x="84" y="352" width="84" height="26" rx="13" fill="#fff" opacity=".92"/>` + T('Open camera', { x: 126, y: 369, size: 10, weight: 800, fill: '#4C1D95', anchor: 'middle' }) +
      `<rect x="64" y="410" width="192" height="70" rx="22" fill="#fff" stroke="#F1DCC0" stroke-width="1.5"/>` +
      `<circle cx="90" cy="445" r="15" fill="#F59E0B"/><path d="M84 445 a6 6 0 0 0 12 0 v-7 h-12 z" fill="#fff"/><rect x="82" y="434" width="16" height="3" rx="1.5" fill="#fff"/>` +
      T('Photo library', { x: 116, y: 441, size: 13, weight: 700, fill: '#1C1917' }) + T('2,480 memories', { x: 116, y: 457, size: 10.5, weight: 500, fill: '#78716C' }) +
      `<circle cx="232" cy="445" r="15" fill="#F1F5F9"/><path d="M228 445 h8 M232 441 v8" stroke="#1C1917" stroke-width="2" stroke-linecap="round"/>` +
      `<circle class="${K.cls('shutter')}" cx="160" cy="536" r="28" fill="none" stroke="#1C1917" stroke-width="4"/><circle cx="160" cy="536" r="20" fill="#1C1917"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(300, 96, 9, 2.4)}" fill="${P.primary}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1.2s * var(--svg-speed, 1))" d="${sparkle(18, 290, 7, 2)}" fill="#F472B6"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5.2, ease: 'ease-in-out' }) +
      anim(K, 'orb', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-10px,10px)}', { dur: 3.4, ease: 'ease-in-out' }) +
      anim(K, 'shutter', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.2, ease: 'ease-in-out', origin: '160px 536px' }) + twinkleCss(K, 2.4);
    add({ id: 'iphone-pro', name: 'iPhone Mockup — Pro Camera App', desc: 'Titanium-gold iPhone frame with a warm photo-app UI, gradient photo tiles, feature card and animated shutter button.', tags: ['iphone', 'ios', 'phone', 'mobile', 'camera', 'photo', 'gold'], body, css, defs, w: 320, h: 620 });
  }

  /* ── 4. Android phone ────────────────────────────────────────────────── */
  {
    const K = nsk('device-android'), P = pal('mint');
    const defs = grad(K, 'frame', [[0, '#334155'], [1, '#0F172A']], 'd') +
      grad(K, 'scr', [[0, '#ECFDF5'], [0.55, '#E0F2FE'], [1, '#EDE9FE']], 'd') +
      grad(K, 'g1', [[0, '#34D399'], [1, '#0EA5E9']], 'd') + grad(K, 'g2', [[0, '#FB7185'], [1, '#F59E0B']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#0F172A', opacity: 0.32 });
    const apps = [['#34D399', '#0EA5E9'], ['#FB7185', '#F59E0B'], ['#8B5CF6', '#EC4899'], ['#38BDF8', '#22D3EE']];
    const appIcons = apps.map(([a, b], i) => `<rect x="${80 + i * 46}" y="352" width="34" height="34" rx="11" fill="${a}"/><rect x="${80 + i * 46}" y="352" width="34" height="34" rx="11" fill="${b}" opacity=".45"/>`).join('');
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="34" y="14" width="252" height="584" rx="42" fill="${K.url('frame')}"/></g>` +
      `<rect x="41" y="21" width="238" height="570" rx="36" fill="#070B14"/>` +
      `<rect x="48" y="28" width="224" height="556" rx="30" fill="${K.url('scr')}"/>` +
      `<circle cx="160" cy="54" r="6" fill="#0F172A"/>` +
      T('10:08', { x: 64, y: 138, size: 42, weight: 800, fill: '#0F172A' }) +
      T('Tuesday, 16 December', { x: 66, y: 160, size: 11.5, weight: 600, fill: '#475569' }) +
      `<circle class="${K.cls('sun')}" cx="226" cy="120" r="20" fill="#FBBF24"/><g stroke="#FBBF24" stroke-width="3" stroke-linecap="round"><path d="M226 88 v-6 M226 158 v-6 M194 120 h-6 M264 120 h-6"/></g>` +
      `<rect x="64" y="186" width="192" height="108" rx="28" fill="${K.url('g1')}"/>` +
      `<circle cx="228" cy="212" r="30" fill="#fff" opacity=".16"/>` +
      T('Focus mode', { x: 84, y: 220, size: 12, weight: 700, fill: '#ECFEFF' }) + T('Deep work · 45 min', { x: 84, y: 248, size: 17, weight: 800, fill: '#fff' }) +
      `<rect x="84" y="260" width="76" height="22" rx="11" fill="#fff" opacity=".9"/>` + T('Start timer', { x: 122, y: 275, size: 9.5, weight: 800, fill: '#065F46', anchor: 'middle' }) +
      `<rect x="64" y="308" width="192" height="108" rx="28" fill="#fff" stroke="#E2E8F0" stroke-width="1.5"/>` + appIcons +
      T('Your apps', { x: 80, y: 336, size: 11.5, weight: 700, fill: '#0F172A' }) + T('Edit', { x: 240, y: 336, size: 11, weight: 700, fill: '#0EA5E9', anchor: 'end' }) +
      `<rect x="64" y="430" width="92" height="92" rx="24" fill="${K.url('g2')}"/>` +
      `<circle cx="110" cy="476" r="24" fill="#fff" opacity=".22"/><path d="M96 484 a15 15 0 0 1 28 0" fill="#fff" opacity=".85"/><circle cx="110" cy="466" r="7" fill="#fff" opacity=".9"/>` +
      `<rect x="164" y="430" width="92" height="92" rx="24" fill="#0F172A"/><rect x="182" y="450" width="56" height="8" rx="4" fill="#fff" opacity=".9"/><rect x="182" y="466" width="38" height="7" rx="3.5" fill="#fff" opacity=".45"/><rect x="182" y="488" width="30" height="14" rx="7" fill="#34D399"/>` +
      `<rect x="64" y="536" width="192" height="34" rx="17" fill="#fff" opacity=".86"/><circle cx="86" cy="553" r="9" fill="#0EA5E9"/><rect x="102" y="548" width="90" height="10" rx="5" fill="#CBD5E1"/><circle cx="236" cy="553" r="9" fill="#CBD5E1"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(304, 78, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(18, 220, 7, 2)}" fill="#FB7185"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 5.6, ease: 'ease-in-out' }) +
      anim(K, 'sun', 'to{transform:rotate(360deg)}', { dur: 18, ease: 'linear', origin: '226px 120px' }) + twinkleCss(K, 2.6);
    add({ id: 'android', name: 'Android Phone Mockup — Material Widgets', desc: 'Punch-hole Android phone frame with pastel Material-style widgets: big clock, focus card, app icons and pill search bar.', tags: ['android', 'pixel', 'phone', 'mobile', 'material', 'widgets', 'pastel'], body, css, defs, w: 320, h: 620 });
  }

  /* ── 5. Browser window (light) ───────────────────────────────────────── */
  {
    const K = nsk('device-browser'), P = pal('indigo');
    const defs = grad(K, 'page', [[0, '#FFFFFF'], [1, '#F5F3FF']], 'v') + grad(K, 'hero', [[0, '#6366F1'], [1, '#A855F7']], 'd') +
      grad(K, 'c1', [[0, '#FDE68A'], [1, '#FCA5A5']], 'd') + grad(K, 'c2', [[0, '#A7F3D0'], [1, '#7DD3FC']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 18, color: '#1E1B4B', opacity: 0.24 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="20" y="30" width="480" height="300" rx="22" fill="${K.url('page')}" stroke="#1E1B4B" stroke-width="3"/></g>` +
      `<path d="M20 52 a22 22 0 0 1 22 -22 h436 a22 22 0 0 1 22 22 v22 H20 Z" fill="#EEF2FF"/>` +
      `<path d="M20 74 H500" stroke="#C7D2FE" stroke-width="2"/>` +
      `<circle cx="46" cy="52" r="6" fill="#FB7185"/><circle cx="66" cy="52" r="6" fill="#FBBF24"/><circle cx="86" cy="52" r="6" fill="#34D399"/>` +
      `<rect x="140" y="40" width="204" height="24" rx="12" fill="#fff" stroke="#C7D2FE" stroke-width="1.5"/><rect x="154" y="48" width="9" height="8" rx="2.5" fill="none" stroke="#6366F1" stroke-width="1.8"/><path d="M156 51 a3.5 3.5 0 0 1 5 -2.4" fill="none" stroke="#6366F1" stroke-width="1.6" stroke-linecap="round"/>` + T('yourproduct.design', { x: 172, y: 56, size: 9.5, weight: 600, fill: '#475569', family: MONO }) +
      `<circle cx="466" cy="52" r="8" fill="#C7D2FE"/><circle cx="484" cy="52" r="8" fill="#C7D2FE"/>` +
      `<circle cx="56" cy="104" r="11" fill="${K.url('hero')}"/><rect x="74" y="99" width="52" height="9" rx="4.5" fill="#1E1B4B"/>` +
      `<rect x="300" y="99" width="34" height="8" rx="4" fill="#C7D2FE"/><rect x="344" y="99" width="34" height="8" rx="4" fill="#C7D2FE"/><rect x="388" y="99" width="34" height="8" rx="4" fill="#C7D2FE"/><rect x="432" y="91" width="44" height="24" rx="12" fill="#1E1B4B"/>` +
      `<rect x="46" y="134" width="200" height="16" rx="8" fill="#1E1B4B"/><rect x="46" y="158" width="290" height="30" rx="10" fill="${K.url('hero')}"/>` +
      `<rect x="46" y="200" width="212" height="8" rx="4" fill="#C7D2FE"/><rect x="46" y="216" width="160" height="8" rx="4" fill="#C7D2FE"/>` +
      `<rect class="${K.cls('btn')}" style="transform-box:view-box;transform-origin:92px 250px" x="46" y="236" width="92" height="30" rx="15" fill="#6366F1"/>` + T('Get started', { x: 92, y: 255, size: 11, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<rect x="148" y="236" width="80" height="30" rx="15" fill="none" stroke="#C7D2FE" stroke-width="2"/>` + T('Live demo', { x: 188, y: 255, size: 11, weight: 700, fill: '#4338CA', anchor: 'middle' }) +
      `<rect x="298" y="132" width="182" height="124" rx="16" fill="${K.url('c1')}"/><circle cx="446" cy="160" r="18" fill="#fff" opacity=".5"/><path d="M298 232 l48 -42 l34 28 l30 -22 l50 40 v6 a12 12 0 0 1 -12 14 H310 a12 12 0 0 1 -12 -14 Z" fill="#B45309" opacity=".5"/>` +
      `<rect x="298" y="268" width="86" height="40" rx="12" fill="${K.url('c2')}"/><rect x="394" y="268" width="86" height="40" rx="12" fill="#EEF2FF"/><circle cx="318" cy="288" r="9" fill="#fff" opacity=".7"/><circle cx="414" cy="288" r="9" fill="#6366F1" opacity=".5"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(300, 22, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(494, 344, 8, 2.2)}" fill="#A855F7"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5.4, ease: 'ease-in-out' }) +
      anim(K, 'btn', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'browser', name: 'Browser Window Mockup — Landing Page', desc: 'Animated browser window with traffic lights, URL bar and a mini SaaS landing page: nav, gradient headline, CTA buttons and image tiles.', tags: ['browser', 'window', 'web', 'landing', 'saas', 'desktop', 'mockup'], body, css, defs, w: 520, h: 360 });
  }

  /* ── 6. Laptop ───────────────────────────────────────────────────────── */
  {
    const K = nsk('device-laptop'), P = pal('grape');
    const defs = grad(K, 'lid', [[0, '#F8FAFC'], [1, '#CBD5E1']], 'd') + grad(K, 'base', [[0, '#E2E8F0'], [1, '#94A3B8']], 'v') +
      grad(K, 'scr', [[0, '#0F0C29'], [0.5, '#302B63'], [1, '#24243E']], 'd') + grad(K, 'card', [[0, '#8B5CF6'], [1, '#EC4899']], 'd') +
      grad(K, 'card2', [[0, '#22D3EE'], [1, '#6366F1']], 'd') + softShadow(K, 'sh', { dy: 14, blur: 18, color: '#0F172A', opacity: 0.3 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="74" y="26" width="412" height="260" rx="18" fill="${K.url('lid')}"/></g>` +
      `<rect x="84" y="36" width="392" height="240" rx="12" fill="#0B1020"/><rect x="90" y="42" width="380" height="228" rx="8" fill="${K.url('scr')}"/>` +
      `<rect x="104" y="56" width="52" height="28" rx="10" fill="#fff" opacity=".1"/><rect x="112" y="65" width="18" height="10" rx="4" fill="#A78BFA"/><rect x="134" y="65" width="14" height="10" rx="4" fill="#F472B6"/>` +
      `<rect x="300" y="64" width="34" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="344" y="64" width="34" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="388" y="64" width="34" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="432" y="56" width="34" height="24" rx="12" fill="#22D3EE"/>` +
      T('Build faster', { x: 104, y: 124, size: 24, weight: 800, fill: '#fff' }) +
      T('with your AI copilot.', { x: 104, y: 150, size: 19, weight: 800, fill: '#F0ABFC' }) +
      `<rect x="104" y="172" width="150" height="7" rx="3.5" fill="#fff" opacity=".25"/><rect x="104" y="186" width="112" height="7" rx="3.5" fill="#fff" opacity=".18"/>` +
      `<rect class="${K.cls('btn')}" style="transform-box:view-box;transform-origin:140px 214px" x="104" y="200" width="72" height="26" rx="13" fill="#A78BFA"/>` + T('Try free', { x: 140, y: 217, size: 10.5, weight: 800, fill: '#1E1B4B', anchor: 'middle' }) +
      `<rect x="286" y="112" width="170" height="128" rx="16" fill="${K.url('card')}"/>` +
      `<rect x="300" y="128" width="84" height="42" rx="10" fill="#fff" opacity=".2"/><rect x="310" y="138" width="44" height="7" rx="3.5" fill="#fff" opacity=".85"/><rect x="310" y="151" width="28" height="6" rx="3" fill="#fff" opacity=".55"/>` +
      `<rect x="300" y="182" width="142" height="44" rx="10" fill="${K.url('card2')}"/><path d="M316 204 l10 8 l20 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="358" y="196" width="68" height="7" rx="3.5" fill="#fff" opacity=".85"/><rect x="358" y="209" width="44" height="6" rx="3" fill="#fff" opacity=".55"/>` +
      `<rect x="26" y="286" width="508" height="22" rx="10" fill="${K.url('base')}"/>` +
      `<rect x="206" y="286" width="148" height="10" rx="5" fill="#94A3B8" opacity=".7"/>` +
      `<rect x="26" y="302" width="508" height="10" rx="5" fill="#64748B" opacity=".55"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(512, 30, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(44, 110, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', { dur: 5.6, ease: 'ease-in-out' }) +
      anim(K, 'btn', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.2, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'laptop', name: 'Laptop Mockup — SaaS Hero', desc: 'Animated silver laptop with a dark gradient SaaS hero screen: navigation, violet headline, CTA and floating feature cards.', tags: ['laptop', 'macbook', 'computer', 'desktop', 'saas', 'hero', 'mockup'], body, css, defs, w: 560, h: 380 });
  }

  /* ── 7. Desktop monitor (dashboard) ──────────────────────────────────── */
  {
    const K = nsk('device-desktop'), P = pal('mint');
    const defs = grad(K, 'frame', [[0, '#1F2937'], [1, '#0B1220']], 'd') + grad(K, 'scr', [[0, '#F8FAFC'], [1, '#EEF2FF']], 'v') +
      grad(K, 'bar', [[0, '#2DD4BF'], [1, '#3B82F6']], 'v') + grad(K, 'hero', [[0, '#0F766E'], [1, '#0F172A']], 'd') +
      softShadow(K, 'sh', { dy: 12, blur: 16, color: '#0F172A', opacity: 0.3 });
    const bars = [34, 52, 42, 66, 48, 74, 58].map((h, i) => `<rect class="${K.cls('bar')}" style="transform-box:view-box;transform-origin:${254 + i * 36}px 266px;animation-delay:calc(-${(i * 0.18).toFixed(2)}s * var(--svg-speed, 1))" x="${240 + i * 36}" y="${266 - h}" width="20" height="${h}" rx="6" fill="${i === 5 ? '#F59E0B' : K.url('bar')}"/>`).join('');
    const body =
      `<g class="${K.cls('float')}">` +
      `<rect x="264" y="300" width="32" height="42" fill="#334155"/><rect x="204" y="338" width="152" height="16" rx="8" fill="#1F2937"/>` +
      `<g filter="${K.url('sh')}"><rect x="40" y="26" width="480" height="282" rx="20" fill="${K.url('frame')}"/></g>` +
      `<rect x="50" y="36" width="460" height="256" rx="12" fill="${K.url('scr')}"/>` +
      `<rect x="50" y="36" width="92" height="256" rx="12" fill="#0F172A"/><rect x="130" y="36" width="12" height="256" fill="#0F172A"/>` +
      `<circle cx="76" cy="68" r="12" fill="#2DD4BF"/><rect x="94" y="63" width="34" height="9" rx="4.5" fill="#fff" opacity=".85"/>` +
      [0, 1, 2, 3, 4].map((i) => `<rect x="66" y="${104 + i * 28}" width="${i === 0 ? 62 : 48}" height="9" rx="4.5" fill="${i === 0 ? '#2DD4BF' : '#fff'}" opacity="${i === 0 ? 1 : 0.28}"/>`).join('') +
      `<rect x="158" y="54" width="96" height="14" rx="7" fill="#0F172A"/><rect x="420" y="50" width="74" height="24" rx="12" fill="#0F766E"/>` + T('Export', { x: 457, y: 66, size: 10, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<rect x="158" y="86" width="104" height="58" rx="12" fill="#fff" stroke="#E2E8F0" stroke-width="1.5"/><rect x="172" y="98" width="34" height="7" rx="3.5" fill="#94A3B8"/><rect x="172" y="112" width="58" height="16" rx="6" fill="#0F172A"/>` +
      `<rect x="272" y="86" width="104" height="58" rx="12" fill="${K.url('hero')}"/><rect x="286" y="98" width="34" height="7" rx="3.5" fill="#99F6E4"/><rect x="286" y="112" width="58" height="16" rx="6" fill="#fff"/>` +
      `<rect x="386" y="86" width="108" height="58" rx="12" fill="#fff" stroke="#E2E8F0" stroke-width="1.5"/><rect x="400" y="98" width="34" height="7" rx="3.5" fill="#94A3B8"/><rect x="400" y="112" width="44" height="16" rx="6" fill="#0F766E"/>` +
      `<rect x="158" y="158" width="336" height="118" rx="14" fill="#fff" stroke="#E2E8F0" stroke-width="1.5"/><rect x="174" y="172" width="70" height="9" rx="4.5" fill="#0F172A"/>` + bars +
      `<path d="M166 266 H478" stroke="#E2E8F0" stroke-width="1.5"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(522, 26, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(22, 180, 7, 2)}" fill="#2DD4BF"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5.4, ease: 'ease-in-out' }) +
      anim(K, 'bar', '0%,100%{transform:scaleY(.5)}50%{transform:scaleY(1)}', { dur: 2.4, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'desktop', name: 'Desktop Monitor Mockup — Analytics Dashboard', desc: 'Animated desktop monitor showing a SaaS analytics dashboard with dark sidebar, stat cards and bouncing chart bars.', tags: ['desktop', 'monitor', 'dashboard', 'analytics', 'saas', 'screen', 'mockup'], body, css, defs, w: 560, h: 400 });
  }

  /* ── 8. Tablet ───────────────────────────────────────────────────────── */
  {
    const K = nsk('device-tablet'), P = pal('coral');
    const defs = grad(K, 'frame', [[0, '#475569'], [1, '#1E293B']], 'd') + grad(K, 'scr', [[0, '#FFF7ED'], [1, '#FFE4E6']], 'v') +
      grad(K, 'c1', [[0, '#FB7185'], [1, '#F97316']], 'd') + grad(K, 'c2', [[0, '#38BDF8'], [1, '#6366F1']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#1E293B', opacity: 0.3 });
    const bars = [22, 36, 28, 46, 34, 54, 40, 60, 48].map((h, i) => `<rect class="${K.cls('bar')}" style="transform-box:view-box;transform-origin:${252 + i * 18}px 472px;animation-delay:calc(-${(i * 0.14).toFixed(2)}s * var(--svg-speed, 1))" x="${245 + i * 18}" y="${472 - h}" width="9" height="${h}" rx="4.5" fill="${i % 3 === 0 ? '#FB7185' : '#FDBA74'}"/>`).join('');
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="30" y="14" width="380" height="512" rx="34" fill="${K.url('frame')}"/></g>` +
      `<rect x="38" y="22" width="364" height="496" rx="28" fill="#0B1020"/>` +
      `<rect x="48" y="32" width="344" height="476" rx="20" fill="${K.url('scr')}"/>` +
      `<circle cx="220" cy="44" r="3.5" fill="#334155"/>` +
      `<rect x="68" y="62" width="90" height="10" rx="5" fill="#9A3412" opacity=".55"/><rect x="68" y="84" width="180" height="22" rx="8" fill="#1C1917"/>` +
      `<circle cx="352" cy="82" r="18" fill="${K.url('c1')}"/><circle cx="352" cy="77" r="6" fill="#fff" opacity=".9"/><path d="M340 93 a13 10 0 0 1 24 0" fill="#fff" opacity=".9"/>` +
      `<rect x="68" y="126" width="150" height="132" rx="22" fill="${K.url('c1')}"/>` +
      `<circle cx="190" cy="156" r="34" fill="#fff" opacity=".2"/><circle cx="104" cy="232" r="26" fill="#fff" opacity=".16"/>` +
      T('Design kit', { x: 86, y: 164, size: 12, weight: 700, fill: '#FFF7ED' }) + T('120 files', { x: 86, y: 194, size: 24, weight: 800, fill: '#fff' }) +
      `<rect x="86" y="212" width="80" height="24" rx="12" fill="#fff" opacity=".9"/>` + T('Open library', { x: 126, y: 228, size: 9.5, weight: 800, fill: '#9A3412', anchor: 'middle' }) +
      `<rect x="232" y="126" width="140" height="132" rx="22" fill="${K.url('c2')}"/>` +
      `<circle cx="348" cy="156" r="30" fill="#fff" opacity=".18"/><path class="${K.cls('wave')}" d="M244 206 C 262 176 276 230 294 200 C 312 170 328 226 346 196 C 354 182 360 190 362 196" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      T('Activity', { x: 248, y: 150, size: 11.5, weight: 700, fill: '#E0F2FE' }) +
      `<rect x="68" y="278" width="304" height="224" rx="22" fill="#fff" stroke="#FED7AA" stroke-width="1.5"/>` +
      T('Weekly sales', { x: 88, y: 308, size: 14, weight: 800, fill: '#1C1917' }) + T('$18.4k', { x: 352, y: 308, size: 14, weight: 800, fill: '#EA580C', anchor: 'end' }) + bars +
      T('Mon', { x: 248, y: 486, size: 9, weight: 600, fill: '#94A3B8' }) + T('Sun', { x: 396, y: 486, size: 9, weight: 600, fill: '#94A3B8', anchor: 'end' }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(430, 70, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-1s * var(--svg-speed, 1))" d="${sparkle(20, 300, 7, 2)}" fill="#38BDF8"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5.6, ease: 'ease-in-out' }) +
      anim(K, 'bar', '0%,100%{transform:scaleY(.5)}50%{transform:scaleY(1)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'wave', '0%,100%{transform:translateX(-5px)}50%{transform:translateX(5px)}', { dur: 2.8, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'tablet', name: 'Tablet Mockup — Design Dashboard', desc: 'Animated tablet frame with a warm dashboard UI: greeting header, gradient cards, line chart and bar chart.', tags: ['tablet', 'ipad', 'touch', 'dashboard', 'design', 'mockup'], body, css, defs, w: 440, h: 540 });
  }

  /* ── 9. Smartwatch ───────────────────────────────────────────────────── */
  {
    const K = nsk('device-smartwatch'), P = pal('rose');
    const defs = grad(K, 'strap', [[0, '#FB7185'], [1, '#BE123C']], 'd') + grad(K, 'frame', [[0, '#F8FAFC'], [1, '#94A3B8']], 'd') +
      grad(K, 'scr', [[0, '#0F172A'], [1, '#111827']], 'd') + grad(K, 'ring1', [[0, '#FB7185'], [1, '#F59E0B']], 'd') + grad(K, 'ring2', [[0, '#22D3EE'], [1, '#6366F1']], 'd') +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#7F1D1D', opacity: 0.3 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<rect x="104" y="20" width="92" height="120" rx="28" fill="${K.url('strap')}"/><rect x="104" y="200" width="92" height="120" rx="28" fill="${K.url('strap')}"/>` +
      `<g filter="${K.url('sh')}"><rect x="66" y="80" width="168" height="196" rx="48" fill="${K.url('frame')}"/></g>` +
      `<rect x="74" y="88" width="152" height="180" rx="40" fill="#05070D"/><rect x="80" y="94" width="140" height="168" rx="34" fill="${K.url('scr')}"/>` +
      `<rect x="228" y="140" width="10" height="34" rx="5" fill="#CBD5E1"/>` +
      T('Move', { x: 100, y: 122, size: 10.5, weight: 700, fill: '#FDA4AF' }) +
      `<circle cx="150" cy="182" r="40" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="10"/><circle cx="150" cy="182" r="40" fill="none" stroke="${K.url('ring1')}" stroke-width="10" stroke-linecap="round" stroke-dasharray="190 252" transform="rotate(-90 150 182)"/>` +
      `<circle cx="150" cy="182" r="26" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="8"/><circle cx="150" cy="182" r="26" fill="none" stroke="${K.url('ring2')}" stroke-width="8" stroke-linecap="round" stroke-dasharray="120 164" transform="rotate(-90 150 182)"/>` +
      `<g class="${K.cls('beat')}" style="transform-box:view-box;transform-origin:150px 182px"><path d="${heart(150, 182, 12)}" fill="#FB7185"/></g>` +
      T('420', { x: 150, y: 244, size: 20, weight: 800, fill: '#fff', anchor: 'middle' }) + T('kcal · 72 bpm', { x: 150, y: 260, size: 9, weight: 600, fill: '#94A3B8', anchor: 'middle' }) +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(256, 70, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(40, 230, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 4.8, ease: 'ease-in-out' }) +
      anim(K, 'beat', '0%,100%{transform:scale(1)}18%{transform:scale(1.24)}36%{transform:scale(1)}54%{transform:scale(1.14)}72%{transform:scale(1)}', { dur: 1.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.4);
    add({ id: 'smartwatch', name: 'Smartwatch Mockup — Fitness Rings', desc: 'Animated smartwatch with coral strap, dark face, two activity rings and a beating heart with calorie readout.', tags: ['watch', 'smartwatch', 'wearable', 'fitness', 'health', 'rings', 'mockup'], body, css, defs, w: 300, h: 340 });
  }

  /* ── 10. TV / Streaming ──────────────────────────────────────────────── */
  {
    const K = nsk('device-tv'), P = pal('grape');
    const defs = grad(K, 'frame', [[0, '#1F2937'], [1, '#030712']], 'd') + grad(K, 'scr', [[0, '#0F0C29'], [0.55, '#302B63'], [1, '#24243E']], 'd') +
      grad(K, 't1', [[0, '#F472B6'], [1, '#8B5CF6']], 'd') + grad(K, 't2', [[0, '#22D3EE'], [1, '#3B82F6']], 'd') + grad(K, 't3', [[0, '#FBBF24'], [1, '#F97316']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#020617', opacity: 0.4 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<rect x="248" y="304" width="24" height="24" fill="#1F2937"/><rect x="190" y="326" width="140" height="12" rx="6" fill="#111827"/>` +
      `<g filter="${K.url('sh')}"><rect x="36" y="26" width="448" height="282" rx="20" fill="${K.url('frame')}" stroke="#334155" stroke-width="2"/></g>` +
      `<rect x="46" y="36" width="428" height="262" rx="11" fill="${K.url('scr')}"/>` +
      `<rect x="64" y="56" width="76" height="24" rx="12" fill="#fff" opacity=".12"/><circle cx="80" cy="68" r="5" fill="#F472B6"/><rect x="92" y="64" width="36" height="8" rx="4" fill="#fff" opacity=".8"/>` +
      `<rect x="352" y="60" width="42" height="9" rx="4.5" fill="#fff" opacity=".25"/><rect x="402" y="60" width="42" height="9" rx="4.5" fill="#fff" opacity=".25"/>` +
      `<rect x="64" y="98" width="230" height="150" rx="18" fill="${K.url('t1')}"/>` +
      `<circle class="${K.cls('play')}" cx="132" cy="173" r="30" fill="#fff" opacity=".92"/><path d="M122 158 l28 15 l-28 15 z" fill="#6D28D9"/>` +
      `<circle cx="262" cy="130" r="34" fill="#fff" opacity=".14"/>` +
      T('Featured film', { x: 174, y: 146, size: 11, weight: 700, fill: '#FBCFE8' }) + T('Neon Skyline', { x: 174, y: 170, size: 19, weight: 800, fill: '#fff' }) +
      `<rect x="178" y="188" width="96" height="24" rx="12" fill="#fff" opacity=".2"/>` + T('Sci-fi · 2h 14m', { x: 226, y: 204, size: 9.5, weight: 600, fill: '#fff', anchor: 'middle' }) +
      `<rect x="304" y="98" width="152" height="70" rx="14" fill="${K.url('t2')}"/><rect x="304" y="178" width="152" height="70" rx="14" fill="${K.url('t3')}"/>` +
      `<circle cx="330" cy="122" r="12" fill="#fff" opacity=".3"/><rect x="350" y="112" width="76" height="9" rx="4.5" fill="#fff" opacity=".85"/><rect x="350" y="128" width="52" height="7" rx="3.5" fill="#fff" opacity=".55"/>` +
      `<circle cx="330" cy="202" r="12" fill="#fff" opacity=".3"/><rect x="350" y="192" width="76" height="9" rx="4.5" fill="#fff" opacity=".85"/><rect x="350" y="208" width="52" height="7" rx="3.5" fill="#fff" opacity=".55"/>` +
      `<rect x="64" y="260" width="80" height="24" rx="12" fill="#fff" opacity=".14"/><rect x="154" y="260" width="80" height="24" rx="12" fill="#fff" opacity=".14"/><rect x="244" y="260" width="80" height="24" rx="12" fill="#fff" opacity=".14"/><rect x="334" y="260" width="80" height="24" rx="12" fill="#F472B6"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(504, 38, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.9s * var(--svg-speed, 1))" d="${sparkle(18, 220, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}', { dur: 5.4, ease: 'ease-in-out' }) +
      anim(K, 'play', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.2, ease: 'ease-in-out', origin: '132px 173px' }) + twinkleCss(K, 2.6);
    add({ id: 'tv', name: 'Smart TV Mockup — Streaming App', desc: 'Animated smart-TV screen with a streaming UI: featured film poster, play button, thumbnail tiles and category pills.', tags: ['tv', 'television', 'streaming', 'video', 'screen', 'entertainment', 'mockup'], body, css, defs, w: 520, h: 350 });
  }

  /* ── 11. Foldable ────────────────────────────────────────────────────── */
  {
    const K = nsk('device-fold', {});
    const P = pal('mint');
    const defs = grad(K, 'frame', [[0, '#475569'], [1, '#0F172A']], 'd') + grad(K, 'scr', [[0, '#ECFDF5'], [1, '#E0F2FE']], 'd') +
      grad(K, 'c1', [[0, '#34D399'], [1, '#0EA5E9']], 'd') + grad(K, 'c2', [[0, '#8B5CF6'], [1, '#EC4899']], 'd') +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#0F172A', opacity: 0.32 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="36" y="30" width="388" height="340" rx="30" fill="${K.url('frame')}"/></g>` +
      `<rect x="44" y="38" width="372" height="324" rx="24" fill="#070B14"/>` +
      `<path d="M56 50 h162 a8 8 0 0 1 8 8 v276 a8 8 0 0 1 -8 8 H56 a12 12 0 0 1 -12 -12 V62 a12 12 0 0 1 12 -12 Z" fill="${K.url('scr')}"/>` +
      `<path d="M244 50 h160 a12 12 0 0 1 12 12 v276 a12 12 0 0 1 -12 12 H244 a8 8 0 0 1 -8 -8 V58 a8 8 0 0 1 8 -8 Z" fill="${K.url('scr')}"/>` +
      `<rect x="233" y="42" width="6" height="316" rx="3" fill="#020617" opacity=".5"/>` +
      `<rect x="64" y="68" width="62" height="18" rx="9" fill="#0F172A"/><rect x="76" y="74" width="38" height="6" rx="3" fill="#A7F3D0"/>` +
      `<rect x="64" y="102" width="106" height="18" rx="6" fill="#0F172A"/><rect x="64" y="128" width="76" height="18" rx="6" fill="#10B981"/>` +
      `<rect x="64" y="162" width="130" height="96" rx="16" fill="${K.url('c1')}"/><circle cx="168" cy="188" r="24" fill="#fff" opacity=".2"/><rect x="78" y="228" width="60" height="8" rx="4" fill="#fff" opacity=".85"/>` +
      `<rect x="64" y="270" width="130" height="62" rx="16" fill="#fff" stroke="#A7F3D0" stroke-width="1.5"/><rect x="76" y="282" width="56" height="7" rx="3.5" fill="#94A3B8"/><rect x="76" y="296" width="90" height="12" rx="5" fill="#0F172A"/><rect x="76" y="314" width="46" height="8" rx="4" fill="#10B981"/>` +
      `<rect x="260" y="68" width="140" height="18" rx="6" fill="#0F172A"/><rect x="260" y="94" width="88" height="10" rx="5" fill="#94A3B8"/>` +
      `<rect x="260" y="118" width="140" height="80" rx="16" fill="${K.url('c2')}"/><circle class="${K.cls('orb')}" cx="366" cy="146" r="22" fill="#fff" opacity=".25"/><rect x="274" y="172" width="70" height="8" rx="4" fill="#fff" opacity=".85"/>` +
      `<rect x="260" y="210" width="64" height="64" rx="14" fill="#FDE68A"/><circle cx="292" cy="242" r="16" fill="#fff" opacity=".55"/>` +
      `<rect x="336" y="210" width="64" height="64" rx="14" fill="#BBF7D0"/><path d="M354 250 l10 -20 l10 20 z" fill="#065F46" opacity=".6"/><circle cx="384" cy="228" r="6" fill="#F59E0B"/>` +
      `<rect x="260" y="290" width="140" height="42" rx="14" fill="#0F172A"/><rect x="274" y="304" width="60" height="13" rx="6.5" fill="#A7F3D0"/><circle cx="382" cy="311" r="12" fill="#34D399"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(438, 40, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(20, 180, 7, 2)}" fill="#8B5CF6"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5.4, ease: 'ease-in-out' }) +
      anim(K, 'orb', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-14px,10px)}', { dur: 3.6, ease: 'ease-in-out' }) + twinkleCss(K, 2.6);
    add({ id: 'foldable', name: 'Foldable Phone Mockup — Split Apps', desc: 'Animated foldable phone opened flat, with two app panes side by side: task list and widgets with gradient tiles.', tags: ['foldable', 'phone', 'dual-screen', 'android', 'split', 'mobile', 'mockup'], body, css, defs, w: 460, h: 400 });
  }

  /* ── 12. Handheld console ────────────────────────────────────────────── */
  {
    const K = nsk('device-handheld'), P = pal('candy');
    const defs = grad(K, 'left', [[0, '#38BDF8'], [1, '#2563EB']], 'd') + grad(K, 'right', [[0, '#FB7185'], [1, '#E11D48']], 'd') +
      grad(K, 'body', [[0, '#1F2937'], [1, '#0B1020']], 'd') + grad(K, 'scr', [[0, '#22D3EE'], [0.5, '#6366F1'], [1, '#EC4899']], 'd') +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#0F172A', opacity: 0.34 });
    const body =
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="112" y="22" width="236" height="224" rx="26" fill="${K.url('body')}"/></g>` +
      `<path d="M112 48 a26 26 0 0 1 26 -26 h22 v198 h-22 a26 26 0 0 1 -26 -26 Z" fill="${K.url('left')}"/>` +
      `<path d="M348 48 a26 26 0 0 0 -26 -26 h-22 v198 h22 a26 26 0 0 0 26 -26 Z" fill="${K.url('right')}"/>` +
      `<rect x="160" y="44" width="140" height="180" rx="10" fill="#05070D"/><rect x="166" y="50" width="128" height="168" rx="6" fill="${K.url('scr')}"/>` +
      `<circle cx="196" cy="84" r="10" fill="#fff" opacity=".85"/><rect x="212" y="78" width="44" height="6" rx="3" fill="#fff" opacity=".8"/><rect x="212" y="90" width="28" height="5" rx="2.5" fill="#fff" opacity=".5"/>` +
      `<path d="M216 132 l24 14 l-24 14 z" fill="#fff"/>` +
      `<rect x="178" y="176" width="46" height="10" rx="5" fill="#fff" opacity=".3"/><rect x="178" y="192" width="76" height="10" rx="5" fill="#fff" opacity=".3"/><rect x="178" y="204" width="56" height="7" rx="3.5" fill="#fff" opacity=".22"/>` +
      `<g fill="#0B1220"><rect x="134" y="74" width="10" height="34" rx="3"/><rect x="122" y="86" width="34" height="10" rx="3"/></g>` +
      `<circle cx="144" cy="144" r="14" fill="#0F172A"/><circle cx="146" cy="142" r="6" fill="#93C5FD"/>` +
      `<circle cx="148" cy="194" r="8" fill="#FDE047"/><circle cx="130" cy="210" r="8" fill="#A7F3D0"/>` +
      `<circle cx="312" cy="76" r="10" fill="#FDE047"/><circle cx="334" cy="60" r="10" fill="#34D399"/><circle cx="334" cy="98" r="10" fill="#22D3EE"/><circle cx="356" cy="80" r="10" fill="#F472B6"/>` +
      `<circle cx="312" cy="150" r="14" fill="#0F172A"/><circle cx="314" cy="148" r="6" fill="#FDA4AF"/>` +
      `<circle cx="334" cy="204" r="9" fill="#FDE047"/><circle cx="356" cy="186" r="9" fill="#A7F3D0"/>` +
      `<rect x="192" y="232" width="76" height="10" rx="5" fill="#334155"/>` +
      `</g>` +
      `<path class="${K.cls('tw')}" d="${sparkle(428, 40, 9, 2.4)}" fill="${P.accent}"/><path class="${K.cls('tw')}" style="animation-delay:calc(-.8s * var(--svg-speed, 1))" d="${sparkle(34, 180, 7, 2)}" fill="#22D3EE"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}', { dur: 5, ease: 'ease-in-out' }) +
      anim(K, 'tw', '0%,100%{transform:scale(.6);opacity:.5}50%{transform:scale(1.12);opacity:1}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' });
    add({ id: 'handheld', name: 'Handheld Console Mockup — Arcade', desc: 'Animated handheld game console with blue and coral joy-pads, D-pad, buttons and a colorful arcade screen.', tags: ['console', 'handheld', 'game', 'nintendo', 'switch', 'gaming', 'mockup'], body, css, defs, w: 460, h: 280 });
  }

  return out;
}
