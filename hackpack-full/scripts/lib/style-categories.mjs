// UI style categories — used by the style-site builder, docs builder and the main site.
export const STYLE_CATEGORIES = [
  { id: 'os-device', name: 'OS & Device', short: 'OS & Device', description: 'iPhone, iOS, Android, Material, macOS, Windows, watch, console and car-dashboard inspired interfaces.' },
  { id: 'saas', name: 'SaaS & Dashboard', short: 'SaaS', description: 'Clean product UIs, analytics dashboards, developer tools and B2B platforms.' },
  { id: 'editorial', name: 'Editorial & Print', short: 'Editorial', description: 'Magazines, newspapers, journals, catalogs and print-inspired layouts.' },
  { id: 'luxury', name: 'Luxury & Fashion', short: 'Luxury', description: 'Premium dark palettes, gold accents, fashion and boutique brands.' },
  { id: 'playful', name: 'Playful & Cute', short: 'Playful', description: 'Candy colours, rounded shapes, toys, comics and friendly consumer apps.' },
  { id: 'dark-tech', name: 'Dark & Neon', short: 'Dark & Neon', description: 'Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards.' },
  { id: 'minimal', name: 'Minimal & Calm', short: 'Minimal', description: 'Quiet whitespace, hairline borders, restrained palettes and Nordic calm.' },
  { id: 'retro', name: 'Retro & Nostalgia', short: 'Retro', description: '8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.' },
  { id: 'nature', name: 'Nature & Organic', short: 'Nature', description: 'Forests, oceans, deserts, gardens and earthy organic palettes.' },
  { id: 'craft', name: 'Craft & Tactile', short: 'Craft', description: 'Pottery, letterpress, leather, quilt and handmade material warmth.' },
  { id: 'bold', name: 'Bold & Graphic', short: 'Bold', description: 'Color blocking, posters, manifestos, giant type and high-energy brand sites.' },
  { id: 'futurist', name: 'Futurist & 3D', short: 'Futurist', description: 'Glass, chrome, iridescent gradients, spatial UI and next-generation surfaces.' },
];

export const STYLE_CATEGORY_BY_SLUG = {
  // original 36 Hackpack styles
  neobrutalist: 'bold', glass: 'futurist', terminal: 'dark-tech', kawaii: 'playful', editorial: 'editorial', clay: 'futurist',
  aurora: 'dark-tech', arcade: 'retro', papercraft: 'craft', cyberpunk: 'dark-tech', botanical: 'nature', luxury: 'luxury',
  y2k: 'retro', swiss: 'minimal', memphis: 'bold', retro70s: 'retro', frost: 'minimal', midnight: 'dark-tech',
  'sunset-glow': 'nature', forest: 'nature', 'coral-reef': 'nature', 'lavender-dream': 'playful', monochrome: 'minimal',
  'high-contrast': 'bold', 'pastel-pop': 'playful', industrial: 'craft', blueprint: 'craft', chalkboard: 'editorial',
  candy: 'playful', cosmic: 'dark-tech', desert: 'nature', 'ocean-depths': 'nature', 'mint-fresh': 'minimal',
  'rose-gold': 'luxury', slate: 'saas', 'vibrant-neon': 'dark-tech',
  // 12 HeySVGs extension themes
  bento: 'saas', claymorphism: 'futurist', vaporwave: 'retro', tactile: 'craft', risograph: 'editorial', newspaper: 'editorial',
  zen: 'minimal', holo: 'futurist', steampunk: 'craft', pixel: 'retro', bauhaus: 'bold', deco: 'luxury',
};

export function styleCategoryFor(style) {
  const explicit = typeof style === 'object' && style ? style.category : null;
  const slug = typeof style === 'object' && style ? style.slug : style;
  return explicit || STYLE_CATEGORY_BY_SLUG[slug] || 'minimal';
}

export function styleCategoryName(id) {
  const c = STYLE_CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}
