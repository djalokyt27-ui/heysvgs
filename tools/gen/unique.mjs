// Unique, meaningful SVGs — real objects, brand marks (with attribution),
// animated scenes and UI icons. Each is a distinct subject; colour is a token
// (--svg-* / --hp-*) so one file covers all colour variants.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5, heart } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const Lg = (o) => add({ category: 'logos', prefix: 'logo-', w: 160, h: 160, ...o });
  const B = (o) => add({ category: 'buttons', prefix: 'btn-', w: 280, h: 88, ...o });
  const Dc = (o) => add({ category: 'decor', prefix: 'decor-', ...o });

  const palettes = ['indigo','coral','mint','sun','sky','grape','lime','slate','rose','ocean','candy','forest','midnight','fire'];

  // ---- Real-world object icons (each a distinct subject) ----
  const objects = [
    { slug: 'coffee-mug', name: 'Coffee Mug', desc: 'A steaming coffee mug — morning ritual.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M6 8 H18 V17 C18 19 16 20 14 20 H8 C6 20 6 19 6 17 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M18 10 H20 C22 10 22 14 20 14 H18" fill="none" stroke="${P.primary}" stroke-width="1.6"/><g class="${K.cls('steam')}"><path d="M9 6 Q10 3 9 1" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><path d="M12 6 Q13 3 12 1" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/><path d="M15 6 Q16 3 15 1" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/></g>` },
    { slug: 'teapot', name: 'Teapot', desc: 'A classic teapot with a curved spout.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M8 10 C8 6 12 5 14 5 C18 5 20 8 20 11 C20 14 18 16 14 16 L8 16 C6 16 5 14 5 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M20 11 L23 9" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M8 5 L10 3" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="11" cy="10" r="1.2" fill="${P.accent}"/>` },
    { slug: 'bicycle', name: 'Bicycle', desc: 'A simple bicycle silhouette.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="7" cy="17" r="5" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="17" r="5" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 17 L12 9 L17 17 M12 9 L14 5 M10 5 L14 5" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="9" r="1.2" fill="${P.accent}"/>` },
    { slug: 'guitar', name: 'Guitar', desc: 'An acoustic guitar.', draw: (P,K) => `<g filter="${K.url('sh')}"><ellipse cx="12" cy="15" rx="7" ry="8" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/><rect x="11" y="3" width="2" height="9" fill="${P.primary}"/></g><circle cx="12" cy="15" r="2.5" fill="none" stroke="${P.accent}" stroke-width="1.2"/><path d="M10 7 L14 7" stroke="${P.accent}" stroke-width="1" stroke-linecap="round"/>` },
    { slug: 'camera-vintage', name: 'Camera', desc: 'A vintage camera.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="14" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="12" cy="14" r="1.8" fill="${P.accent}"/><rect x="15" y="6" width="3" height="2" rx="1" fill="${P.primary}"/>` },
    { slug: 'headphones-ovr', name: 'Headphones', desc: 'Over-ear headphones.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M5 12 C5 7 8 4 12 4 C16 4 19 7 19 12" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="4" y="12" width="3" height="6" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="17" y="12" width="3" height="6" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug: 'smartphone-device', name: 'Smartphone', desc: 'A smartphone with a notch.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="7" y="3" width="10" height="18" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="5" width="8" height="12" rx="1" fill="${P.accent}" opacity=".3"/><circle cx="12" cy="19" r="0.8" fill="${P.primary}"/>` },
    { slug: 'laptop-open', name: 'Laptop', desc: 'An open laptop.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="10" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M2 17 L22 17 L20 19 L4 19 Z" fill="${P.primary}"/><rect x="6" y="7" width="12" height="8" rx="0.5" fill="${P.accent}" opacity=".3"/>` },
    { slug: 'book', name: 'Book', desc: 'An open book.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M12 6 C8 6 5 7 4 8 L4 19 C5 18 8 17 12 17 C16 17 19 18 20 19 L20 8 C19 7 16 6 12 6 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 6 L12 17" stroke="${P.primary}" stroke-width="1.2"/><path d="M6 10 L10 10 M6 13 L10 13 M14 10 L18 10 M14 13 L18 13" stroke="${P.accent}" stroke-width="1" stroke-linecap="round"/>` },
    { slug: 'pencil', name: 'Pencil', desc: 'A pencil.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M4 20 L6 16 L16 6 L18 8 L8 18 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M16 6 L18 4 L20 6 L18 8 Z" fill="${P.accent}"/><path d="M4 20 L6 18" stroke="${P.primary}" stroke-width="1.4"/>` },
    { slug: 'scissors-tool', name: 'Scissors', desc: 'A pair of scissors.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="7" cy="17" r="3" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="17" r="3" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 15 L12 10 M15 15 L12 10 M12 10 L12 4" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug: 'ruler', name: 'Ruler', desc: 'A ruler.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 8 L6 11 M8 8 L8 10 M10 8 L10 11 M12 8 L12 10 M14 8 L14 11 M16 8 L16 10 M18 8 L18 11" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug: 'compass-draft', name: 'Compass', desc: 'A drafting compass.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M12 4 L12 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="6" r="2" fill="${P.accent}"/></g><path d="M12 8 L8 18 M12 8 L16 18" fill="none" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug: 'paintbrush-art', name: 'Paintbrush', desc: 'A paintbrush.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="10" y="4" width="4" height="10" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M10 14 L12 20 L14 14 Z" fill="${P.accent}"/><path d="M11 4 L11 2 M13 4 L13 2" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug: 'palette-color', name: 'Palette', desc: 'An artist palette.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M4 12 C4 7 8 4 12 4 C17 4 20 7 20 12 C20 16 17 19 13 19 C11 19 10 18 9 17 C8 16 6 16 5 17 C4 18 4 16 4 12 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="7" cy="9" r="1.6" fill="${P.accent}"/><circle cx="11" cy="7" r="1.6" fill="${P.primary}"/><circle cx="15" cy="8" r="1.6" fill="${P.grape?P.accent:P.accent}"/><circle cx="17" cy="12" r="1.6" fill="${P.ink}"/>` },
    { slug: 'trophy-cup', name: 'Trophy', desc: 'A trophy cup.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M7 6 H17 V11 C17 14 14 16 12 16 C10 16 7 14 7 11 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 8 H4 C3 8 3 11 4 11 H7 M17 8 H20 C21 8 21 11 20 11 H17" fill="none" stroke="${P.primary}" stroke-width="1.4"/><rect x="10" y="16" width="4" height="3" fill="${P.primary}"/><rect x="7" y="19" width="10" height="2" rx="1" fill="${P.accent}"/>` },
    { slug: 'medal', name: 'Medal', desc: 'A medal with a ribbon.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 18 L7 22 L12 20 L17 22 L15 18" fill="${P.primary}"/><path d="${star5(12,12,4,1.8)}" fill="#fff"/>` },
    { slug: 'gift-box', name: 'Gift Box', desc: 'A wrapped gift box.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="5" y="9" width="14" height="12" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="5" y="9" width="14" height="3" fill="${P.accent}"/><path d="M12 9 L12 21" stroke="${P.accent}" stroke-width="1.4"/><path d="M9 6 C9 4 11 4 12 6 C13 4 15 4 15 6" fill="none" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug: 'balloon', name: 'Balloon', desc: 'A balloon on a string.', draw: (P,K) => `<g filter="${K.url('sh')}"><ellipse cx="12" cy="9" rx="6" ry="7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M12 16 L12 21" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/><path d="M10 16 L14 16" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug: 'cake', name: 'Cake', desc: 'A slice of cake.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M5 14 L5 19 C5 20 6 20 7 20 L17 20 C18 20 19 20 19 19 L19 14 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M5 14 L19 14" stroke="${P.accent}" stroke-width="2"/><path d="M9 14 L9 10 M12 14 L12 9 M15 14 L15 10" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="9" r="1" fill="${P.accent}"/><circle cx="12" cy="8" r="1" fill="${P.accent}"/><circle cx="15" cy="9" r="1" fill="${P.accent}"/>` },
  ];

  for (const o of objects) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.06)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: o.slug, name: o.name, desc: o.desc, tags: ['icon', 'object', o.slug], body: wrapped, css, defs });
  }

  // ---- Brand marks (attributed) ----
  const brands = [
    { slug: 'instagram', name: 'Instagram (proprietary mark)', desc: 'Instagram-style camera glyph — Instagram, Inc. trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="3.5" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="17" cy="7" r="0.9" fill="${P.primary}"/>` },
    { slug: 'google', name: 'Google (proprietary mark)', desc: 'Google-style four-colour G — Google LLC trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-dasharray="25 25"/></g><path d="M12 12 L20 12" stroke="${P.accent}" stroke-width="2.4" stroke-linecap="round"/>` },
    { slug: 'github', name: 'GitHub (proprietary mark)', desc: 'GitHub-style octocat silhouette — GitHub, Inc. trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M12 4 C7.6 4 4 7.6 4 12 C4 15.5 6.3 18.5 9.4 19.6 C9.8 19.7 10 19.4 10 19.2 L10 17.8 C7.8 18.3 7.3 16.7 7.3 16.7 C7 15.8 6.5 15.6 6.5 15.6 C5.8 15.1 6.5 15.1 6.5 15.1 C7.3 15.2 7.7 15.9 7.7 15.9 C8.4 17.1 9.5 16.8 10 16.6 C10.1 16 10.3 15.6 10.6 15.4 C8.8 15.2 6.9 14.5 6.9 11.3 C6.9 10.4 7.2 9.7 7.7 9.1 C7.6 8.9 7.3 8 7.8 6.7 C7.8 6.7 8.5 6.5 10 7.5 C10.6 7.3 11.3 7.2 12 7.2 C12.7 7.2 13.4 7.3 14 7.5 C15.5 6.5 16.2 6.7 16.2 6.7 C16.7 8 16.4 8.9 16.3 9.1 C16.8 9.7 17.1 10.4 17.1 11.3 C17.1 14.5 15.2 15.2 13.4 15.4 C13.7 15.7 14 16.2 14 17 L14 19.2 C14 19.4 14.2 19.7 14.6 19.6 C17.7 18.5 20 15.5 20 12 C20 7.6 16.4 4 12 4 Z" fill="${P.primary}"/></g>` },
    { slug: 'youtube', name: 'YouTube (proprietary mark)', desc: 'YouTube-style play button — Google LLC trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="7" width="16" height="10" rx="2.5" fill="${P.deep}"/></g><path d="M10 9.5 L10 14.5 L15 12 Z" fill="#fff"/>` },
    { slug: 'twitter', name: 'X / Twitter (proprietary mark)', desc: 'X/Twitter-style mark — X Corp trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M5 4 L11 11 L5 20 M13 4 L19 20 M13 11 L19 4" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/></g>` },
    { slug: 'facebook', name: 'Facebook (proprietary mark)', desc: 'Facebook-style F — Meta Platforms trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M13 4 C11 4 9 5 9 8 L9 10 L7 10 L7 13 L9 13 L9 20 L13 20 L13 13 L16 13 L16 10 L13 10 L13 8.5 C13 7.5 13.5 7 14.5 7 L16 7 L16 4 Z" fill="${P.primary}"/></g>` },
    { slug: 'linkedin', name: 'LinkedIn (proprietary mark)', desc: 'LinkedIn-style in — LinkedIn Corp trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="4" y="4" width="16" height="16" rx="2" fill="${P.primary}"/></g><rect x="7" y="9" width="2" height="7" fill="#fff"/><circle cx="8" cy="7" r="1" fill="#fff"/><path d="M11 9 L11 16 M11 12 C11 10.5 12 9.5 13.5 9.5 C15 9.5 15.5 10.5 15.5 12 L15.5 16" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug: 'dribbble', name: 'Dribbble (proprietary mark)', desc: 'Dribbble-style ball — Dribbble trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="none" stroke="${P.primary}" stroke-width="1.8"/></g><path d="M6 9 C10 11 14 11 18 9 M7 13 C11 15 15 15 19 13 M8 17 C12 19 16 19 20 17" fill="none" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug: 'slack', name: 'Slack (proprietary mark)', desc: 'Slack-style hash — Slack Technologies trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M9 4 L9 8 M15 4 L15 8 M9 16 L9 20 M15 16 L15 20 M4 9 L8 9 M16 9 L20 9 M4 15 L8 15 M16 15 L20 15" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="9" cy="9" r="2" fill="${P.accent}"/><circle cx="15" cy="9" r="2" fill="${P.accent}"/><circle cx="9" cy="15" r="2" fill="${P.accent}"/><circle cx="15" cy="15" r="2" fill="${P.accent}"/>` },
    { slug: 'spotify', name: 'Spotify (proprietary mark)', desc: 'Spotify-style sound waves — Spotify trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.primary}"/></g><path d="M6 9 C10 10 14 10 18 9 M7 12 C10.5 13 13.5 13 17 12 M8 15 C11 15.5 13 15.5 16 15" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug: 'discord', name: 'Discord (proprietary mark)', desc: 'Discord-style controller — Discord trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M5 8 C5 6 7 5 9 5 L15 5 C17 5 19 6 19 8 L19 14 C19 16 17 17 15 17 L13 17 L12 19 L11 17 L9 17 C7 17 5 16 5 14 Z" fill="${P.primary}"/></g><circle cx="9" cy="11" r="1.4" fill="#fff"/><circle cx="15" cy="11" r="1.4" fill="#fff"/>` },
    { slug: 'twitch', name: 'Twitch (proprietary mark)', desc: 'Twitch-style glitch — Twitch trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M5 4 L5 16 L9 16 L9 19 L12 16 L17 16 L19 14 L19 4 Z" fill="${P.primary}"/></g><rect x="9" y="7" width="2" height="5" fill="#fff"/><rect x="13" y="7" width="2" height="5" fill="#fff"/>` },
    { slug: 'figma', name: 'Figma (proprietary mark)', desc: 'Figma-style four-shape logo — Figma trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="8" y="4" width="4" height="4" rx="2" fill="${P.primary}"/><rect x="12" y="4" width="4" height="4" rx="2" fill="${P.accent}"/><rect x="8" y="8" width="4" height="4" rx="2" fill="${P.primary}" opacity=".7"/><circle cx="14" cy="10" r="2" fill="${P.accent}"/><rect x="8" y="12" width="4" height="4" rx="2" fill="${P.primary}" opacity=".5"/></g>` },
    { slug: 'notion', name: 'Notion (proprietary mark)', desc: 'Notion-style N — Notion Labs trademark; used for reference only.', draw: (P,K) => `<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 20 L6 20 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M8 7 L8 17 L16 7 L16 17" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
  ];

  for (const b of brands) {
    const P = pal('indigo');
    const K = nsk(`logo-${b.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.6, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    Lg({ id: b.slug, name: b.name, desc: b.desc, tags: ['logo', 'brand', b.slug, 'proprietary'], body: wrapped, css, defs });
  }

  // ---- Animated scenes (illustrations) ----
  const scenes = [
    { slug: 'sunrise', name: 'Sunrise', desc: 'Sun rising over hills with birds.', draw: (P,K) => `<rect width="400" height="300" fill="${P.surface}"/><g class="${K.cls('sun')}"><circle cx="200" cy="170" r="40" fill="${P.accent}"/></g><path d="M0 220 Q100 180 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/><path d="M0 240 Q100 210 200 230 T400 240 V300 H0 Z" fill="${P.primary}" opacity=".6"/>` },
    { slug: 'rainy-day', name: 'Rainy Day', desc: 'Rain falling on a window.', draw: (P,K) => `<rect width="400" height="300" fill="${P.ink}" opacity=".85"/><g class="${K.cls('rain')}">${Array.from({length:20},(_,i)=>`<line x1="${20+i*19}" y1="0" x2="${14+i*19}" y2="20" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join('')}</g><rect x="60" y="60" width="280" height="180" rx="8" fill="${P.surface}" opacity=".15"/>` },
    { slug: 'city-night', name: 'City Night', desc: 'City skyline at night with glowing windows.', draw: (P,K) => `<rect width="400" height="300" fill="${P.ink}"/><g class="${K.cls('tw')}">${Array.from({length:30},(_,i)=>`<rect x="${10+i*13}" y="${180+Math.sin(i)*40}" width="10" height="${60+Math.cos(i)*30}" fill="${P.primary}" opacity=".7"/>`).join('')}</g><g>${Array.from({length:20},(_,i)=>`<rect x="${12+i*13}" y="${185+Math.sin(i)*40}" width="3" height="3" fill="${P.accent}"/>`).join('')}</g>` },
    { slug: 'forest', name: 'Forest', desc: 'A forest of pine trees.', draw: (P,K) => `<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:8},(_,i)=>`<path d="M${30+i*48} 260 L${50+i*48} 180 L${70+i*48} 260 Z" fill="${P.primary}" opacity=".8"/><rect x="${48+i*48}" y="260" width="4" height="20" fill="${P.ink}"/>`).join('')}</g><circle cx="340" cy="60" r="24" fill="${P.accent}" opacity=".8"/>` },
    { slug: 'ocean', name: 'Ocean', desc: 'Ocean waves with a sailboat.', draw: (P,K) => `<rect width="400" height="300" fill="${P.sky?P.surface:P.surface}"/><rect width="400" height="150" fill="${P.primary}" opacity=".2"/><g class="${K.cls('w')}"><path d="M0 160 C 60 140 120 180 180 160 C 240 140 300 180 360 160 C 380 155 400 160 400 160 V300 H0 Z" fill="${P.primary}" opacity=".5"/></g><path d="M190 130 L200 100 L210 130 Z" fill="#fff" stroke="${P.ink}" stroke-width="1.5"/><rect x="198" y="130" width="4" height="20" fill="${P.ink}"/>` },
  ];

  for (const s of scenes) {
    const P = pal('indigo');
    const K = nsk(`ill-${s.slug}`);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 4, blur: 8, color: P.ink, opacity: 0.15 });
    const body = s.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.02)}', { dur: 4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    Il({ id: s.slug, name: s.name, desc: s.desc, tags: ['illustration', 'scene', s.slug], body: wrapped, css, defs, w: 400, h: 300 });
  }

  // ---- Animated UI buttons (single file, color via token) ----
  const btnSubjects = [
    { slug: 'animated-download', name: 'Animated Download', desc: 'Download button with a bouncing arrow.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="20" y="18" width="240" height="52" rx="14" fill="${P.primary}"/></g><g class="${K.cls('a')}"><path d="M140 30 L140 52 M132 44 L140 52 L148 44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><text x="100" y="52" font-family="system-ui" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Download</text>` },
    { slug: 'animated-like', name: 'Animated Like', desc: 'Like button with a beating heart.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="20" y="18" width="240" height="52" rx="26" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2"/></g><g class="${K.cls('a')}"><path d="${heart(64,44,12)}" fill="${P.primary}"/></g><text x="130" y="52" font-family="system-ui" font-size="15" font-weight="700" fill="${P.ink}" text-anchor="middle">Like</text>` },
    { slug: 'animated-send', name: 'Animated Send', desc: 'Send button with a flying plane.', draw: (P,K) => `<g filter="${K.url('sh')}"><rect x="20" y="18" width="240" height="52" rx="14" fill="${P.primary}"/></g><g class="${K.cls('a')}"><path d="M200 34 L220 44 L200 54 L206 44 Z" fill="#fff"/></g><text x="110" y="52" font-family="system-ui" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Send</text>` },
  ];
  for (const b of btnSubjects) {
    const P = pal('indigo');
    const K = nsk(`btn-${b.slug}`);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'h') + softShadow(K, 'sh', { dy: 3, blur: 6, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.15)}', { dur: 1.6, ease: 'cubic-bezier(0.16,1,0.3,1)', origin: 'center' });
    B({ id: b.slug, name: b.name, desc: b.desc, tags: ['button', 'animated', b.slug], body, css, defs, w: 280, h: 88 });
  }

  // ---- Decorative (unique, not color variants) ----
  const decors = [
    { slug: 'coffee-steam', name: 'Coffee Steam', desc: 'Rising coffee steam lines.', draw: (P,K) => `<g class="${K.cls('a')}">${Array.from({length:5},(_,i)=>`<path d="M${60+i*60} 120 Q${60+i*60+8} 90 ${60+i*60} 60" fill="none" stroke="${P.accent}" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>` },
    { slug: 'sparkle-burst-unique', name: 'Sparkle Burst', desc: 'A burst of sparkles.', draw: (P,K) => `<g class="${K.cls('a')}"><path d="${sparkle(160,100,16,4)}" fill="${P.accent}"/><path d="${sparkle(160,100,10,4)}" fill="${P.primary}" transform="rotate(22.5 160 100)"/></g>` },
  ];
  for (const d of decors) {
    const P = pal('grape');
    const K = nsk(`decor-${d.slug}`);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd');
    const body = d.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.1);opacity:1}', { dur: 2.8, ease: 'cubic-bezier(0.16,1,0.3,1)', origin: 'center' });
    Dc({ id: d.slug, name: d.name, desc: d.desc, tags: ['decor', d.slug], body, css, defs, w: 320, h: 200 });
  }

  return out;
}
