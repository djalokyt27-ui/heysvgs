// UI cards: profile, pricing, stats, testimonial, product, feature and glass cards.
import { makeSvg, pal, nsk, usedTokens, MONO, shadowFilter } from '../lib/core.mjs';
import { star5, heart, sparkle } from '../lib/shapes.mjs';
import { PAL, anim, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildUiCards() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title: name, desc, tags: [...tags, 'ui', 'card', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ------------------------------ PROFILE CARD ------------------------------ */
  {
    const id = 'ui-card-profile', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'cover', [[0, '#6366F1'], [0.55, '#8B5CF6'], [1, '#EC4899']]) +
      grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 18 }) +
      `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="280" height="204" rx="24"/></clipPath>`;
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="280" height="204" rx="24" fill="#FFFFFF"/></g>` +
      `<g clip-path="${K.url('clip')}"><rect x="10" y="10" width="280" height="86" fill="${K.url('cover')}"/>` +
      `<circle cx="236" cy="24" r="46" fill="#fff" opacity=".12"/><circle cx="196" cy="76" r="34" fill="#fff" opacity=".1"/>` +
      `<path d="${sparkle(252, 42, 8, 2.4)}" fill="#fff" opacity=".7" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/></g>` +
      `<circle cx="58" cy="98" r="37" fill="#fff"/>` +
      `<circle cx="58" cy="98" r="33" fill="${K.url('cover')}"/>` +
      `<path d="M40 92 C44 74 62 68 76 74 C86 78 91 90 90 100 C78 86 62 82 40 92 Z" fill="#3B1E6E" opacity=".85"/>` +
      `<circle cx="48" cy="101" r="2.8" fill="#fff"/><circle cx="68" cy="101" r="2.8" fill="#fff"/>` +
      `<circle cx="48" cy="101" r="1.3" fill="#1E1B4B"/><circle cx="68" cy="101" r="1.3" fill="#1E1B4B"/>` +
      `<path d="M52 109 Q58 114 64 109" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="81" cy="124" r="9.5" fill="#22C55E" stroke="#fff" stroke-width="3"/>` +
      `<rect x="198" y="27" width="78" height="28" rx="14" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".65" stroke-width="1.4"/>` +
      T('+ Follow', { x: 237, y: 45.5, size: 12, weight: 700, fill: '#fff', anchor: 'middle' }) +
      T('Alex Morgan', { x: 104, y: 101, size: 18, weight: 800, fill: P.ink }) +
      T('Product Designer · @alexmorgan', { x: 104, y: 120, size: 11.5, weight: 500, fill: P.ink, opacity: 0.55 }) +
      `<path d="M28 150 H272" stroke="${P.secondary}" stroke-opacity=".55" stroke-width="1.4"/>` +
      [['248', 'Posts', 62], ['12.8K', 'Followers', 140], ['412', 'Following', 224]].map(([v, l, x]) =>
        T(v, { x, y: 177, size: 17, weight: 800, fill: P.ink, anchor: 'middle' }) + T(l, { x, y: 195, size: 11.5, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.5 })
      ).join('');
    const css =
      anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.4}50%{transform:scale(1.1) rotate(45deg);opacity:1}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: 'Profile Card', desc: 'Social profile card with gradient cover, cute avatar, online status and follower stats.', tags: ['profile', 'user', 'social', 'avatar', 'stats'], body, css, defs, w: 300, h: 224 });
  }

  /* ------------------------------ PRICING CARD ------------------------------ */
  {
    const id = 'ui-card-pricing', K = nsk(id), P = pal('indigo');
    const defs =
      grad(K, 'bg', [[0, '#1E1B4B'], [1, '#312E81']], 'd') +
      grad(K, 'glow', [[0, '#8B5CF6', 0.75], [1, '#22D3EE', 0.1]]) +
      grad(K, 'cta', [[0, '#FFFFFF'], [1, '#E0E7FF']]) +
      softShadow(K, 'sh', { dy: 14, blur: 16, color: '#1E1B4B', opacity: 0.35, pad: 16 });
    const feats = ['Unlimited projects', 'Priority support', 'Advanced analytics', 'Custom domains'];
    const body =
      `<g filter="${K.url('sh')}"><rect x="14" y="14" width="272" height="336" rx="26" fill="${K.url('bg')}"/></g>` +
      `<circle cx="252" cy="40" r="72" fill="${K.url('glow')}" class="${K.cls('glow')}" style="transform-box:fill-box;transform-origin:center"/>` +
      `<rect x="34" y="34" width="126" height="26" rx="13" fill="${P.accent}" opacity=".95"/>` +
      T('MOST POPULAR', { x: 97, y: 51.5, size: 10.5, weight: 800, fill: '#1E1B4B', anchor: 'middle', spacing: 0.9 }) +
      `<path d="M44 48 l2.2 5 l5 2.2 l-5 2.2 l-2.2 5 l-2.2 -5 l-5 -2.2 l5 -2.2 z" fill="#fff" opacity=".85"/>` +
      T('Pro Plan', { x: 34, y: 98, size: 20, weight: 700, fill: '#FFFFFF' }) +
      T('For growing teams that ship fast.', { x: 34, y: 118, size: 12.5, weight: 500, fill: '#C7D2FE', opacity: 0.85 }) +
      T('$29', { x: 34, y: 170, size: 48, weight: 800, fill: '#FFFFFF' }) +
      T('/month', { x: 132, y: 170, size: 15, weight: 600, fill: '#A5B4FC' }) +
      `<path d="M34 190 H266" stroke="#fff" stroke-opacity=".12" stroke-width="1.4"/>` +
      feats.map((f, i) => {
        const y = 211 + i * 25;
        return `<circle cx="45" cy="${y}" r="10" fill="${i === 0 ? P.accent : '#22D3EE'}" opacity=".22"/>` +
          `<path d="M40.5 ${y} l3 3 l6 -6" fill="none" stroke="${i === 0 ? P.accent : '#67E8F9'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
          T(f, { x: 64, y: y + 4.5, size: 13.5, weight: 500, fill: '#E0E7FF' });
      }).join('') +
      `<rect x="34" y="308" width="232" height="38" rx="19" fill="${K.url('cta')}"/>` +
      T('Get Pro', { x: 138, y: 332.5, size: 14.5, weight: 800, fill: '#312E81', anchor: 'middle' }) +
      `<path d="M212 327 H226 M221 322 L226 327 L221 332" fill="none" stroke="#312E81" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="${K.cls('arrow')}"/>` +
      `<path d="${sparkle(244, 70, 7, 2.2)}" fill="#FDE68A" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/>`;
    const css =
      anim(K, 'glow', '0%,100%{transform:scale(.9);opacity:.75}50%{transform:scale(1.15);opacity:1}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'arrow', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.5, ease: 'ease-in-out' }) +
      anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.15) rotate(45deg);opacity:1}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Pricing Card — Pro Plan', desc: 'Dark premium pricing card with a glowing gradient, feature checklist and animated call-to-action.', tags: ['pricing', 'plan', 'pro', 'dark', 'gradient', 'subscription'], body, css, defs, w: 300, h: 360 });
  }

  /* ------------------------------- STAT CARD -------------------------------- */
  {
    const id = 'ui-card-stat', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#22C55E', surface: '#F8FAFF', ink: '#1E1B4B' }));
    const defs =
      grad(K, 'area', [[0, P.primary, 0.35], [1, P.primary, 0]], 'v') +
      grad(K, 'line', [[0, P.primary], [1, '#22D3EE']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 20 });
    const pts = [[30, 128], [58, 118], [86, 122], [114, 104], [142, 110], [170, 92], [198, 96], [226, 74], [250, 66]];
    const line = 'M' + pts.map((p) => p.join(' ')).join(' L');
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="260" height="148" rx="22" fill="#FFFFFF"/></g>` +
      T('Monthly Revenue', { x: 28, y: 38, size: 13, weight: 600, fill: P.ink, opacity: 0.6 }) +
      T('$48,290', { x: 28, y: 70, size: 27, weight: 800, fill: P.ink }) +
      `<rect x="186" y="22" width="72" height="26" rx="13" fill="${P.accent}" fill-opacity=".14"/>` +
      `<path d="M198 38 l5 -8 l5 8" fill="none" stroke="${P.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('+24.8%', { x: 212, y: 39.5, size: 11.5, weight: 800, fill: P.accent }) +
      `<path d="${line} L250 142 L30 142 Z" fill="${K.url('area')}"/>` +
      `<path class="${K.cls('draw')}" d="${line}" fill="none" stroke="${K.url('line')}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="300"/>` +
      `<circle class="${K.cls('ping')}" cx="250" cy="66" r="6" fill="${P.primary}" opacity=".4"/>` +
      `<circle cx="250" cy="66" r="5" fill="#fff" stroke="${P.primary}" stroke-width="3"/>`;
    const css =
      anim(K, 'draw', '0%{stroke-dashoffset:300}55%,100%{stroke-dashoffset:0}', { dur: 3, ease: 'ease-out' }) +
      anim(K, 'ping', '0%{transform:scale(1);opacity:.55}100%{transform:scale(2.6);opacity:0}', { dur: 1.8, origin: '250px 66px' });
    add({ id, name: 'Stat Card — Revenue', desc: 'KPI card showing monthly revenue, a rising trend badge and a self-drawing sparkline chart.', tags: ['stat', 'kpi', 'analytics', 'chart', 'sparkline', 'dashboard'], body, css, defs, w: 280, h: 168 });
  }

  /* ----------------------------- TESTIMONIAL CARD ---------------------------- */
  {
    const id = 'ui-card-testimonial', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'av', [[0, '#F472B6'], [1, '#A855F7']]) + softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.14, pad: 18 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="320" height="200" rx="24" fill="#FFFFFF"/></g>` +
      T('“', { x: 26, y: 76, size: 84, weight: 800, fill: P.primary, opacity: 0.16 }) +
      [0, 1, 2, 3, 4].map((i) => `<path d="${star5(34 + i * 24, 42, 10, 4.6)}" fill="${P.accent}" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center;animation-delay:calc(-${(i * 0.2).toFixed(2)}s * var(--svg-speed, 1))"/>`).join('') +
      T('HeySVGs cut our asset production time', { x: 34, y: 82, size: 14.5, weight: 700, fill: P.ink }) +
      T('in half. Every animation is smooth, tiny,', { x: 34, y: 101, size: 14.5, weight: 700, fill: P.ink }) +
      T('and recolours instantly with our brand.', { x: 34, y: 120, size: 14.5, weight: 700, fill: P.ink }) +
      `<circle cx="48" cy="166" r="21" fill="${K.url('av')}"/>` +
      T('MJ', { x: 48, y: 171, size: 14, weight: 800, fill: '#fff', anchor: 'middle' }) +
      `<circle cx="63" cy="181" r="6.5" fill="#22C55E" stroke="#fff" stroke-width="2.4"/>` +
      T('Maya Johnson', { x: 80, y: 163, size: 14, weight: 700, fill: P.ink }) +
      T('Design Lead at Northwind', { x: 80, y: 181, size: 12, weight: 500, fill: P.ink, opacity: 0.55 }) +
      `<rect x="262" y="152" width="58" height="24" rx="12" fill="${P.surface}"/>` +
      T('Verified', { x: 291, y: 168, size: 10.5, weight: 700, fill: P.deep, anchor: 'middle' });
    const css = anim(K, 'tw', '0%,100%{transform:scale(1)}50%{transform:scale(1.22) rotate(-8deg)}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: 'Testimonial Card', desc: 'Customer review card with twinkling five-star rating, quote, author avatar and verified badge.', tags: ['testimonial', 'review', 'quote', 'rating', 'social-proof'], body, css, defs, w: 340, h: 220 });
  }

  /* ------------------------------ PRODUCT CARD ------------------------------ */
  {
    const id = 'ui-card-product', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#F43F5E', surface: '#EEF2FF', ink: '#1E1B4B' }));
    const defs =
      grad(K, 'img', [[0, '#E0E7FF'], [1, '#C7D2FE']]) +
      grad(K, 'hp', [[0, '#6366F1'], [1, '#0F172A']]) +
      grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) +
      softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 20 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="230" height="280" rx="24" fill="#FFFFFF"/></g>` +
      `<rect x="22" y="22" width="206" height="148" rx="18" fill="${K.url('img')}"/>` +
      `<circle cx="125" cy="96" r="52" fill="#fff" opacity=".4"/>` +
      `<g class="${K.cls('float')}">` +
      `<path d="M83 104 C83 60 167 60 167 104" fill="none" stroke="${K.url('hp')}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M86 96 C88 66 162 66 164 96" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3.5" stroke-linecap="round"/>` +
      `<rect x="68" y="92" width="30" height="54" rx="15" fill="${K.url('hp')}"/><rect x="152" y="92" width="30" height="54" rx="15" fill="${K.url('hp')}"/>` +
      `<rect x="75" y="100" width="8" height="26" rx="4" fill="#fff" opacity=".35"/><rect x="159" y="100" width="8" height="26" rx="4" fill="#fff" opacity=".35"/>` +
      `</g>` +
      `<circle cx="204" cy="44" r="15" fill="#fff"/>` +
      `<path d="${heart(204, 44, 8)}" fill="${P.accent}" class="${K.cls('beat')}" style="transform-box:fill-box;transform-origin:center"/>` +
      T('Aurora Headphones', { x: 26, y: 198, size: 16, weight: 700, fill: P.ink }) +
      T('Wireless · Noise cancelling', { x: 26, y: 216, size: 12, weight: 500, fill: P.ink, opacity: 0.55 }) +
      T('$129', { x: 26, y: 250, size: 22, weight: 800, fill: P.ink }) +
      T('$179', { x: 88, y: 250, size: 13, weight: 600, fill: P.ink, opacity: 0.45 }) +
      `<path d="M70 243 L96 243" stroke="${P.accent}" stroke-width="2"/>` +
      `<circle class="${K.cls('ping')}" cx="202" cy="240" r="18" fill="none" stroke="${P.primary}" stroke-width="2.4"/>` +
      `<circle cx="202" cy="240" r="18" fill="${K.url('btn')}"/>` +
      `<path d="M193 240 H211 M202 231 V249" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}', { dur: 3.4, ease: 'ease-in-out', origin: '125px 104px' }) +
      anim(K, 'beat', '0%,100%{transform:scale(1)}50%{transform:scale(1.25)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'ping', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.55);opacity:0}', { dur: 1.9, origin: '202px 240px' });
    add({ id, name: 'Product Card — Headphones', desc: 'E-commerce product card with floating headphones artwork, wishlist heart and a pulsing add-to-cart button.', tags: ['product', 'ecommerce', 'shop', 'store', 'headphones', 'price'], body, css, defs, w: 250, h: 300 });
  }

  /* ------------------------------ FEATURE CARD ------------------------------ */
  {
    const id = 'ui-card-feature', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'ic', [[0, '#6366F1'], [1, '#8B5CF6']], 'd') + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.4, pad: 60 });
    const body =
      `<rect class="${K.cls('float')}" x="12" y="10" width="256" height="180" rx="22" fill="#FFFFFF" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.6"/>` +
      `<g class="${K.cls('float')}">` +
      `<g filter="${K.url('sh')}"><rect x="32" y="30" width="52" height="52" rx="16" fill="${K.url('ic')}"/></g>` +
      `<path d="M64 42 L52 58 H58 L54 71 L68 53 H61 Z" fill="#fff"/>` +
      `</g>` +
      T('Lightning Fast', { x: 32, y: 110, size: 18, weight: 800, fill: P.ink }) +
      T('Every asset is hand-tuned, tiny and', { x: 32, y: 132, size: 13, weight: 500, fill: P.ink, opacity: 0.62 }) +
      T('GPU-accelerated for buttery 60fps.', { x: 32, y: 149, size: 13, weight: 500, fill: P.ink, opacity: 0.62 }) +
      T('Learn more', { x: 32, y: 174, size: 13.5, weight: 700, fill: P.primary }) +
      `<path class="${K.cls('arrow')}" d="M112 169 H126 M121 164 L126 169 L121 174" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle class="${K.cls('orb')}" cx="230" cy="166" r="22" fill="${P.primary}" opacity=".07"/>`;
    const css =
      anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'arrow', '0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}', { dur: 1.5, ease: 'ease-in-out' }) +
      anim(K, 'orb', '0%,100%{transform:scale(.8);opacity:.06}50%{transform:scale(1.25);opacity:.16}', { dur: 3, ease: 'ease-in-out', origin: '230px 172px' });
    add({ id, name: 'Feature Card', desc: 'Floating feature card with gradient bolt icon, description and an animated learn-more arrow.', tags: ['feature', 'benefit', 'landing', 'icon', 'marketing'], body, css, defs, w: 280, h: 190 });
  }

  /* ------------------------------- GLASS CARD ------------------------------- */
  {
    const id = 'ui-card-glass', K = nsk(id), P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#22D3EE', surface: '#EEF2FF', ink: '#FFFFFF' }));
    const defs =
      grad(K, 'bg', [[0, '#4F46E5'], [0.5, '#9333EA'], [1, '#EC4899']]) +
      grad(K, 'glass', [[0, '#FFFFFF', 0.34], [1, '#FFFFFF', 0.08]], 'd') +
      `<clipPath id="${K.id('clip')}"><rect x="10" y="10" width="260" height="160" rx="26"/></clipPath>` +
      softShadow(K, 'sh', { dy: 12, blur: 14, color: '#312E81', opacity: 0.3, pad: 18 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="260" height="160" rx="26" fill="${K.url('bg')}"/></g>` +
      `<g clip-path="${K.url('clip')}">` +
      `<circle class="${K.cls('b1')}" cx="48" cy="150" r="62" fill="#22D3EE" opacity=".55"/>` +
      `<circle class="${K.cls('b2')}" cx="232" cy="26" r="54" fill="#FDE047" opacity=".45"/>` +
      `<rect x="26" y="24" width="228" height="132" rx="20" fill="${K.url('glass')}" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1.6"/>` +
      `<path d="M44 34 H150" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>` +
      `</g>` +
      T('Total Balance', { x: 44, y: 62, size: 12.5, weight: 600, fill: '#fff', opacity: 0.85 }) +
      T('$12,480.50', { x: 44, y: 96, size: 30, weight: 800, fill: '#fff' }) +
      `<rect x="44" y="112" width="112" height="26" rx="13" fill="#fff" fill-opacity=".22"/>` +
      `<path d="M54 125 l4 -5 l4 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('+8.2% this month', { x: 68, y: 129.5, size: 11.5, weight: 700, fill: '#fff' }) +
      `<circle cx="226" cy="136" r="15" fill="#fff" fill-opacity=".9"/>` +
      `<path d="M220 136 H232 M227 131 L232 136 L227 141" fill="none" stroke="#6D28D9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css =
      anim(K, 'b1', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(26px,-16px)}', { dur: 5, ease: 'ease-in-out' }) +
      anim(K, 'b2', '0%,100%{transform:translate(0px,0px)}50%{transform:translate(-22px,18px)}', { dur: 6, ease: 'ease-in-out' });
    add({ id, name: 'Glass Card — Balance', desc: 'Glassmorphism finance card with drifting gradient blobs and a translucent frosted panel.', tags: ['glass', 'glassmorphism', 'blur', 'finance', 'balance', 'gradient'], body, css, defs, w: 280, h: 180 });
  }

  return out;
}
