// Design DNA for every UI style. Each style gets a layout family + variant so the 150
// style sites are genuinely different designs (structure, navigation, hero, component
// arrangement, card styling) — not just recolours of one template.
import { styleCategoryFor } from './style-categories.mjs';

export const DESIGN_FAMILIES = {
  classic: { name: 'Classic Split', description: 'Balanced split hero with animated art stage and 2-column component cards.' },
  'os-app': { name: 'Mobile OS App', description: 'Floating dock navigation, centered app-style hero and grouped soft cards.' },
  'os-window': { name: 'Desktop OS Window', description: 'Thin menubar, window-chrome hero panel and desktop-style panel cards.' },
  saas: { name: 'SaaS Bento', description: 'Bento metric tiles, product panel hero and asymmetric bento component grid.' },
  editorial: { name: 'Editorial Columns', description: 'Masthead header, ruled hero columns, drop cap and hairline component sheets.' },
  luxury: { name: 'Lookbook', description: 'Centered wordmark, oversized display type, framed lookbook art and alternating cards.' },
  playful: { name: 'Playful Stickers', description: 'Bubble navigation, tilted sticker cards, blob art and bouncy layouts.' },
  dark: { name: 'Terminal / Neon Dark', description: 'Terminal chrome, command-line hero and console-style component panes.' },
  minimal: { name: 'Minimal Wide', description: 'Oversized type, hairline lists, generous whitespace and restrained art.' },
  retro: { name: 'Retro Cabinet', description: 'CRT / arcade frame, marquee strip, block typography and retro cards.' },
  nature: { name: 'Organic Nature', description: 'Arched art, wavy dividers, soft overlapping rows and organic card shapes.' },
  craft: { name: 'Paper & Craft', description: 'Paper sheets, washi tape corners, stamp marks and dashed stitched borders.' },
  bold: { name: 'Bold Poster', description: 'Poster typography, color blocks, thick rules and asymmetric mosaic cards.' },
  futurist: { name: 'Glass & Spatial', description: 'Floating glass panes, gradient orb stage and bento glasscards.' },
};

export const DESIGN_VARIANTS = {
  classic: 3, 'os-app': 3, 'os-window': 3, saas: 3, editorial: 3, luxury: 3, playful: 3, dark: 3, minimal: 3, retro: 3, nature: 3, craft: 3, bold: 3, futurist: 3,
};

// Operating-system styles get hand-picked layout families so each one feels like its platform.
const OS_MAP = {
  'ios-glass': ['os-app', 0], 'ios-classic': ['os-app', 1], 'ios-midnight': ['os-app', 2],
  'iphone-pro': ['luxury', 0], 'iphone-mini': ['playful', 0], 'iphone-se': ['minimal', 1],
  'android-material': ['playful', 1], 'material-dark': ['dark', 1], 'pixel-bubbles': ['os-app', 1],
  'one-ui-soft': ['os-app', 2], 'macos-finder': ['os-window', 0], 'macos-dark': ['os-window', 2],
  'windows-fluent': ['os-window', 1], 'watch-os': ['minimal', 0], 'console-ui': ['dark', 2], 'carplay-dash': ['os-window', 1],
};

const CATEGORY_DESIGNS = {
  saas: { families: ['saas'], variants: 3 },
  editorial: { families: ['editorial'], variants: 3 },
  luxury: { families: ['luxury'], variants: 3 },
  playful: { families: ['playful'], variants: 3 },
  'dark-tech': { families: ['dark'], variants: 3 },
  minimal: { families: ['minimal'], variants: 3 },
  retro: { families: ['retro'], variants: 3 },
  nature: { families: ['nature'], variants: 3 },
  craft: { families: ['craft'], variants: 3 },
  bold: { families: ['bold'], variants: 3 },
  futurist: { families: ['futurist'], variants: 3 },
  'os-device': { families: ['os-app', 'os-window'], variants: 3 },
};

export function designFor(style, allStyles, index) {
  const slug = style.slug;
  let family = 'classic', variant = 0;
  if (OS_MAP[slug]) {
    [family, variant] = OS_MAP[slug];
  } else {
    const cat = styleCategoryFor(style);
    const conf = CATEGORY_DESIGNS[cat] || { families: ['classic'], variants: DESIGN_VARIANTS.classic };
    let ci = 0;
    for (let i = 0; i < index; i++) if (styleCategoryFor(allStyles[i]) === cat) ci++;
    family = conf.families[ci % conf.families.length];
    variant = Math.floor(ci / conf.families.length) % conf.variants;
  }
  const meta = DESIGN_FAMILIES[family] || DESIGN_FAMILIES.classic;
  return { family, variant, label: meta.name, description: meta.description };
}
