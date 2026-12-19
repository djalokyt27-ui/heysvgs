// Quality pass over the original 48 Hackpack styles: replaces placeholder copy on the 20
// late Hackpack entries with real design guidance, varies radii/accents/hero art, and
// repairs the low-contrast `clay` palette. Called once from styles.mjs.
const ART = ['rocket-launch', 'orbit-racer', 'sparkle-twinkle', 'ghost-bob', 'heartbeat', 'ufo-hover', 'typing-dots', 'trophy-glow', 'sun-spin', 'jelly-jiggle', 'bell-swing', 'float-blob',
  ...Array.from({ length: 66 }, (_, i) => `gen-motion-${String(i + 1).padStart(2, '0')}`)];
const PALS = ['mochi-cat', 'boba-buddy', 'little-robot', 'panda-pop', 'sleepy-owl', 'capy-calm', 'star-sprite', 'toast-buddy', 'bubble-frog', 'whale-wave', 'cloud-bunny', 'chonk-hamster',
  ...Array.from({ length: 24 }, (_, i) => `cute-buddy-${String(i + 1).padStart(2, '0')}`)];
const BADGES = ['demo-day', 'first-commit', 'hacker', 'mentor', 'night-owl', 'shipper', 'team-player', 'winner'];

const UPGRADES = {
  clay: {
    headline: 'Big, squishy, friendly software.',
    lede: 'A team mood board with sticky notes that physically squish when you drop them. Bright, playful and impossible to take too seriously.',
    cta: 'Try the board',
    colors: { bg: '#E9E6FF', surface: '#FFFFFF', ink: '#241E5C', muted: '#58548A', accent: '#FF6B4A', accent2: '#F59E0B', accent3: '#14B8A6' },
    radius: '32px', border: 'none', shadow: '0 10px 0 rgba(36,30,92,0.14), 0 24px 50px rgba(36,30,92,0.18)',
    motion: 'Springy 240–360ms cubic-bezier(.34,1.56,.64,1); press to scale(.96), release settles at 1.',
    voice: 'Upbeat and plain. Short lines, one idea per sentence.',
    rules: ['Use a soft lavender-to-sky canvas with white or pastel cards at 28–36px radius.', 'Clay look = a light inner highlight, a soft inner shadow and a coloured drop shadow below.', 'Primary buttons are warm coral with a darker bottom lip; on press the lip collapses 2px.', 'Keep body text deep indigo on light clay surfaces for 7:1 contrast.'],
    avoid: ['Harsh 3px black outlines', 'Flat square corners', 'Grey-on-grey clay tints'],
    heroArt: 'wave-hand', heroPal: 'chonk-hamster', heroBadge: 'winner',
  },
  frost: {
    headline: 'Cold clarity, warm usability.', lede: 'A weather-and-planning dashboard wrapped in icy whites and crisp blue data. Everything reads at a glance, even at minus ten.', cta: 'See the forecast',
    colors: { bg: '#F2F7FD', surface: '#FFFFFF', ink: '#0F172A', muted: '#5B6B82', accent: '#2563EB', accent2: '#06B6D4', accent3: '#6366F1' }, radius: '16px',
    border: '1px solid #DCE8F5', shadow: '0 14px 34px rgba(37,99,235,0.10)', motion: 'Crisp 160–220ms ease-out; frosted panels fade up 4px and charts draw in.', voice: 'Cool, precise, reassuring. Short labels, clear numbers.',
    rules: ['Use icy whites, pale blue tints and one confident cobalt accent.', 'Wrap content in white cards with 16px radius, hairline blue borders and soft blue shadows.', 'Use frosted translucent overlays for toolbars and filters.', 'Keep metrics in tabular mono and temperatures in large bold display type.'],
    avoid: ['Warm beige backgrounds', 'Heavy black borders', 'Neon overload'], heroArt: 'gen-motion-01', heroPal: 'cloud-bunny', heroBadge: 'night-owl',
  },
  midnight: {
    headline: 'Quiet focus after dark.', lede: 'A late-night reader and notes app in deep navy, with silver text and calm blue highlights that never glare.', cta: 'Start reading',
    colors: { bg: '#0A0F1F', surface: '#121A33', ink: '#F8FAFC', muted: '#A7B4CC', accent: '#60A5FA', accent2: '#818CF8', accent3: '#34D399' }, radius: '16px',
    border: '1px solid rgba(148,163,184,0.18)', shadow: '0 18px 44px rgba(0,0,0,0.45)', motion: 'Smooth 220–300ms ease-out; panels glow softly on focus.', voice: 'Calm, low-volume, focused. Short sentences, no exclamation marks.',
    rules: ['Layer three navy tones: page, card and raised control.', 'Use silver-white text for headings and blue-periwinkle for links and active states.', 'Keep borders hairline and low-opacity to avoid visual noise.', 'Add a soft blue glow only to the primary action.'],
    avoid: ['Pure black backgrounds', 'Harsh white cards', 'Warm sunset gradients'], heroArt: 'gen-motion-02', heroPal: 'moon-buddy', heroBadge: 'night-owl',
  },
  'sunset-glow': {
    headline: 'Golden hour, all day.', lede: 'A travel journal that glows like a late beach evening: peach cards, warm orange CTAs and a hint of pink.', cta: 'Plan a getaway',
    colors: { bg: '#FFF1E6', surface: '#FFFFFF', ink: '#2B1608', muted: '#7C4A2D', accent: '#EA580C', accent2: '#F59E0B', accent3: '#EC4899' }, radius: '22px',
    border: '1px solid #FCD9BF', shadow: '0 16px 36px rgba(234,88,12,0.14)', motion: 'Warm 260–360ms ease-out; cards rise like the sun on hover.', voice: 'Warm, inviting, nostalgic. Sensory words, short lines.',
    rules: ['Blend peach, apricot and soft pink with white cards.', 'Use 20–24px radii and orange gradient CTAs with dark ink text on light fills.', 'Add subtle sun-circle motifs and warm shadows instead of grey ones.', 'Keep body copy deep brown-black for contrast.'],
    avoid: ['Cold blue-grey backgrounds', 'Neon purple', 'Sharp 0px corners'], heroArt: 'gen-motion-03', heroPal: 'sunny-chick', heroBadge: 'demo-day',
  },
  forest: {
    headline: 'Grow calm, ship steady.', lede: 'A nature retreat and planning brand set in pine, moss and cream, with generous cards and grounded green calls to action.', cta: 'Explore the trail',
    colors: { bg: '#ECF3EC', surface: '#FFFFFF', ink: '#13251A', muted: '#4E6455', accent: '#15803D', accent2: '#65A30D', accent3: '#CA8A04' }, radius: '18px',
    border: '1px solid #CFE0D2', shadow: '0 14px 32px rgba(19,37,26,0.10)', motion: 'Gentle 280–400ms ease-in-out; leaves and cards drift 3px.', voice: 'Grounded, calm, encouraging. Simple words, steady rhythm.',
    rules: ['Use layered greens (pine, moss, sage) with warm cream surfaces.', 'Choose 16–20px radii and soft leaf-like blobs behind key sections.', 'Use forest green for primary actions and ochre for small highlights.', 'Keep labels spaced uppercase mono and body copy relaxed.'],
    avoid: ['Neon greens', 'Harsh pure white + black contrast everywhere', 'Glassy blur panels'], heroArt: 'gen-motion-04', heroPal: 'sprout-dino', heroBadge: 'team-player',
  },
  'coral-reef': {
    headline: 'Bright, deep and alive.', lede: 'A snorkel-tour booking site splashed with coral, aqua and sunny yellow on clean white.', cta: 'Book a dive',
    colors: { bg: '#FFF0EC', surface: '#FFFFFF', ink: '#2B1216', muted: '#7A4A50', accent: '#E11D48', accent2: '#0EA5E9', accent3: '#F59E0B' }, radius: '22px',
    border: '1px solid #FBD0C6', shadow: '0 16px 36px rgba(225,29,72,0.12)', motion: 'Playful 240–340ms ease-out; coral buttons pop and bubbles rise on hover.', voice: 'Sunny, vivid, playful. Vivid verbs and short captions.',
    rules: ['Pair coral red with turquoise aqua and small sunny yellow accents.', 'Use 20–24px radii, pill buttons and rounded image masks.', 'Add playful bubble or wave shapes as low-opacity background decor.', 'Use white cards with warm coral borders on a pale coral page.'],
    avoid: ['Muted grey palettes', 'Cold corporate blues only', 'Heavy offset black shadows'], heroArt: 'gen-motion-05', heroPal: 'whale-wave', heroBadge: 'shipper',
  },
  'lavender-dream': {
    headline: 'Soft edges, clear ideas.', lede: 'A dreamy journaling app with lavender mist, frosted cards and violet-to-sky gradients that stay readable.', cta: 'Open your journal',
    colors: { bg: '#F5F0FF', surface: '#FFFFFF', ink: '#261447', muted: '#64548A', accent: '#7C3AED', accent2: '#D946EF', accent3: '#38BDF8' }, radius: '24px',
    border: '1px solid #E2D7FA', shadow: '0 18px 40px rgba(124,58,237,0.12)', motion: 'Dreamy 300–420ms ease-in-out; cards float and gradient orbs drift slowly.', voice: 'Gentle, imaginative, reassuring. Soft verbs, short lines.',
    rules: ['Use lavender-tinted whites with violet, fuchsia and sky accents.', 'Round cards to 22–26px and use frosted translucent panels for overlays.', 'Keep headings deep plum for strong contrast and body copy violet-grey.', 'Use one soft glow behind the hero and keep the rest calm.'],
    avoid: ['Harsh black backgrounds', 'Sharp corners', 'Cluttered gradients'], heroArt: 'gen-motion-06', heroPal: 'moon-buddy', heroBadge: 'team-player',
  },
  monochrome: {
    headline: 'Nothing extra. Everything clear.', lede: 'A portfolio for a typographer: white space, black type, one grey tone and work that speaks for itself.', cta: 'View selected work',
    colors: { bg: '#FFFFFF', surface: '#F6F6F6', ink: '#0A0A0A', muted: '#595959', accent: '#111111', accent2: '#525252', accent3: '#A3A3A3' }, radius: '6px',
    border: '1px solid #E2E2E2', shadow: '0 12px 28px rgba(0,0,0,0.07)', motion: 'Minimal 150–200ms linear fades and 1px underline reveals.', voice: 'Dry, precise, confident. Few words, carefully placed.',
    rules: ['Use only black, white and grey — no colour accents unless functionally required.', 'Let type size and spacing create all hierarchy; keep radii at 4–8px.', 'Use thin grey rules and generous margins instead of boxes.', 'Invert to black sections only for contrast moments.'],
    avoid: ['Coloured shadows', 'Rounded pill buttons everywhere', 'Decorative icons'], heroArt: 'gen-motion-07', heroPal: 'ghost-pal', heroBadge: 'winner',
  },
  'high-contrast': {
    headline: 'Black. White. Zero doubt.', lede: 'An accessible event guide built to WCAG AAA: pure black and white, thick focus rings and one vivid blue action colour.', cta: 'See the schedule',
    colors: { bg: '#FFFFFF', surface: '#F7F7F7', ink: '#0A0A0A', muted: '#3F3F46', accent: '#0033CC', accent2: '#C2001B', accent3: '#0A0A0A' }, radius: '4px',
    border: '2px solid #0A0A0A', shadow: '4px 4px 0 #0A0A0A', motion: 'Instant 100ms linear state changes; skip decorative motion.', voice: 'Direct, unambiguous, helpful. Plain words, active voice.',
    rules: ['Every text pair must reach at least 7:1 contrast.', 'Use 2–3px black borders, 4px radii and hard 4px offset shadows for focus.', 'Reserve blue for links/primary actions and red only for errors.', 'Never remove visible focus outlines or rely on colour alone.'],
    avoid: ['Pastel text on pastel backgrounds', 'Subtle grey-on-grey borders', 'Low-contrast placeholder text'], heroArt: 'gen-motion-08', heroPal: 'waddle-penguin', heroBadge: 'hacker',
  },
  'pastel-pop': {
    headline: 'Soft colours, loud ideas.', lede: 'A creative-agency site that pairs cotton-candy pastels with punchy pink buttons and crisp dark plum type.', cta: 'See our work',
    colors: { bg: '#FFF6FB', surface: '#FFFFFF', ink: '#3B1240', muted: '#75527C', accent: '#EC4899', accent2: '#8B5CF6', accent3: '#22D3EE' }, radius: '20px',
    border: '1px solid #FBD5EA', shadow: '0 16px 36px rgba(236,72,153,0.13)', motion: 'Bouncy 240–340ms ease-out; chips pop 6% and stickers wiggle.', voice: 'Bright, witty, energetic. Short headlines, playful labels.',
    rules: ['Use pale pink, mint and lilac surfaces with one punchy magenta accent.', 'Round cards 18–24px and keep buttons pill-shaped and chunky.', 'Set type in deep plum, never light grey on pastel.', 'Add small sticker-like pills or sparkles sparingly.'],
    avoid: ['Muddy desaturated pastels', 'Tiny 11px body text', 'Heavy black outlines'], heroArt: 'gen-motion-09', heroPal: 'mochi-cat', heroBadge: 'team-player',
  },
  industrial: {
    headline: 'Built to last. Made to ship.', lede: 'A fabrication studio storefront in steel greys and warm workshop light, with safety-orange accents and bolted-on edges.', cta: 'Request a quote',
    colors: { bg: '#E8ECF0', surface: '#F7F8FA', ink: '#0F172A', muted: '#4B5A6B', accent: '#B45309', accent2: '#334155', accent3: '#0F766E' }, radius: '4px',
    border: '2px solid #334155', shadow: '4px 4px 0 #94A3B8', motion: 'Mechanical 140–200ms ease-out; buttons drop 2px and grooved bars slide.', voice: 'No-nonsense, practical, confident. Specs, tolerances, timelines.',
    rules: ['Build from steel greys and blue-grey shadows with one safety-orange accent.', 'Use 2px dark borders, 4px radii and hard short shadows like metal plates.', 'Use uppercase mono labels for specs, serials and dimensions.', 'Show real numbers and checklists rather than marketing adjectives.'],
    avoid: ['Soft candy gradients', 'Rounded 28px pillows', 'Playful stickers'], heroArt: 'gen-motion-10', heroPal: 'little-robot', heroBadge: 'shipper',
  },
  blueprint: {
    headline: 'Drawn to spec.', lede: 'An architecture studio site laid out like a technical drawing: fine blue lines, measured grids and precise annotations.', cta: 'View the drawings',
    colors: { bg: '#F0F6FF', surface: '#FFFFFF', ink: '#0B2A5B', muted: '#456690', accent: '#2563EB', accent2: '#0EA5E9', accent3: '#F97316' }, radius: '4px',
    border: '1.5px solid #93C5FD', shadow: '0 10px 26px rgba(37,99,235,0.10)', motion: 'Measured 180–240ms linear; blue lines draw in like a plotter.', voice: 'Precise, technical, quietly ambitious. Measurements and verbs.',
    rules: ['Use a faint blue grid background and crisp blue-ink lines.', 'Set headings in deep navy, labels in uppercase blue mono with dimensions.', 'Keep radii 2–6px and borders thin and blue; use orange only for callouts.', 'Use schematic diagrams, dashed guides and numbered annotations.'],
    avoid: ['Warm beige paper', 'Heavy black shadows', 'Playful mascots in the hero'], heroArt: 'gen-motion-11', heroPal: 'little-robot', heroBadge: 'mentor',
  },
  chalkboard: {
    headline: 'Lessons that stick.', lede: 'A small coding school styled like a green chalkboard: soft chalk-white type, pastel chalk accents and dashed hand-drawn rules.', cta: 'Browse courses',
    colors: { bg: '#1F3B2C', surface: '#274A36', ink: '#F8FAF0', muted: '#BDD3C2', accent: '#F5E6A8', accent2: '#FCA5A5', accent3: '#93C5FD' }, radius: '10px',
    border: '1px dashed rgba(248,250,240,0.32)', shadow: '0 14px 30px rgba(0,0,0,0.30)', motion: 'Hand-drawn 220–300ms ease-out; underlines sketch in, cards wipe like erasers.', voice: 'Warm teacher energy: encouraging, clear, a little dry.',
    rules: ['Use deep chalkboard green with chalk-white text and pastel chalk highlights.', 'Use dashed borders, sketch-like underlines and slightly rounded 8–12px corners.', 'Keep headings warm off-white and highlight keywords in chalk yellow or pink.', 'Use playful tutor mascots and hand-written-style annotations.'],
    avoid: ['Pure black backgrounds', 'Neon gradients', 'Glossy glass cards'], heroArt: 'gen-motion-12', heroPal: 'sleepy-owl', heroBadge: 'mentor',
  },
  candy: {
    headline: 'Sweet, simple, joyful.', lede: 'A candy-shop loyalty app in strawberry pinks, vanilla whites and sprinkle-coloured accents.', cta: 'Collect a treat',
    colors: { bg: '#FFF0F6', surface: '#FFFFFF', ink: '#471332', muted: '#83456A', accent: '#EC4899', accent2: '#F59E0B', accent3: '#38BDF8' }, radius: '24px',
    border: '1px solid #FBCFE8', shadow: '0 16px 36px rgba(236,72,153,0.16)', motion: 'Bouncy 260–360ms cubic-bezier(.34,1.56,.64,1); badges wiggle and sparkle on hover.', voice: 'Sweet, cheerful, sugary. Short upbeat lines.',
    rules: ['Use strawberry pink as the hero colour with vanilla white cards and sprinkle accents.', 'Round everything generously (20–28px) and keep buttons plump.', 'Keep body text dark berry for contrast; never white text on pale pink.', 'Add small lollipop or sprinkle motifs at low density.'],
    avoid: ['Muted corporate blues', 'Sharp corners', 'Dense tables'], heroArt: 'gen-motion-13', heroPal: 'boba-buddy', heroBadge: 'winner',
  },
  cosmic: {
    headline: 'Built for the long orbit.', lede: 'An indie telescope shop with deep-space backgrounds, violet nebula glows and crisp starlight typography.', cta: 'Shop telescopes',
    colors: { bg: '#0B0A1F', surface: '#15133A', ink: '#F5F3FF', muted: '#B4AEDB', accent: '#A78BFA', accent2: '#22D3EE', accent3: '#F472B6' }, radius: '18px',
    border: '1px solid rgba(167,139,250,0.25)', shadow: '0 20px 48px rgba(0,0,0,0.5)', motion: 'Floating 300–450ms ease-in-out; stars twinkle and cards hover weightlessly.', voice: 'Wonder-filled, nerdy, precise. Awe without hype.',
    rules: ['Use deep indigo-black backgrounds with violet and cyan glows.', 'Keep text near-white and avoid pure blue-on-blue body copy.', 'Use rounded galaxy cards with faint star fields and gradient borders.', 'Highlight one hero element with a strong nebula gradient.'],
    avoid: ['Light grey backgrounds', 'Earth-toned palettes', 'Flat purple without contrast'], heroArt: 'gen-motion-14', heroPal: 'star-sprite', heroBadge: 'night-owl',
  },
  desert: {
    headline: 'Warm, grounded, unhurried.', lede: 'A slow-travel boutique hotel in canyon terracotta, sand and cactus green, with room to breathe.', cta: 'Book a casita',
    colors: { bg: '#F7EFE2', surface: '#FFFBF5', ink: '#33200F', muted: '#735A45', accent: '#C2410C', accent2: '#D97706', accent3: '#0F766E' }, radius: '20px',
    border: '1px solid #E7D3B8', shadow: '0 16px 36px rgba(120,72,30,0.14)', motion: 'Slow 320–420ms ease-in-out; dunes and cards drift 3px.', voice: 'Warm, earthy, unhurried. Sensory and specific.',
    rules: ['Use sand, adobe and cream with terracotta primary actions.', 'Round cards 18–22px and use warm brown shadows, never grey.', 'Keep type deep espresso for contrast and pair with spaced mono labels.', 'Add simple sun and dune silhouettes as low-contrast decor.'],
    avoid: ['Cool neon palettes', 'Glassy tech panels', 'Cold pure-white backgrounds'], heroArt: 'gen-motion-15', heroPal: 'spike-cactus', heroBadge: 'mentor',
  },
  'ocean-depths': {
    headline: 'Calm below the surface.', lede: 'A deep-sea documentary hub with layered navy water, bioluminescent cyan and a single sunny highlight.', cta: 'Dive in',
    colors: { bg: '#071A2B', surface: '#0E2A44', ink: '#E6F6FF', muted: '#9DC3DA', accent: '#38BDF8', accent2: '#2DD4BF', accent3: '#FBBF24' }, radius: '18px',
    border: '1px solid rgba(56,189,248,0.22)', shadow: '0 18px 44px rgba(0,10,25,0.5)', motion: 'Fluid 300–450ms ease-in-out; bubbles rise and light rays shimmer slowly.', voice: 'Atmospheric, curious, calm. Precise facts, vivid imagery.',
    rules: ['Layer deep navy, ocean blue and teal surfaces from back to front.', 'Use cyan for primary actions and amber for tiny highlights.', 'Keep text pale aqua-white and charts bright cyan.', 'Use 18px radii, translucent panels and soft blue glows.'],
    avoid: ['Warm orange backgrounds', 'Harsh white cards', 'Playful candy fonts'], heroArt: 'gen-motion-16', heroPal: 'whale-wave', heroBadge: 'shipper',
  },
  'mint-fresh': {
    headline: 'Fresh, crisp, ready.', lede: 'A personal-finance app in cool mint and crisp white, with one juicy green CTA and plenty of clean air.', cta: 'Open your wallet',
    colors: { bg: '#EAFBF4', surface: '#FFFFFF', ink: '#0C2B22', muted: '#4E756A', accent: '#0D9488', accent2: '#22C55E', accent3: '#F59E0B' }, radius: '18px',
    border: '1px solid #BDEFDE', shadow: '0 14px 32px rgba(13,148,136,0.12)', motion: 'Fresh 180–260ms ease-out; progress bars fill and mint chips pop.', voice: 'Clean, optimistic, practical. Clear verbs, friendly tone.',
    rules: ['Use mint-tinted whites, teal-green accents and white cards.', 'Keep radii 16–20px and shadows soft and green-tinted.', 'Use tabular numbers for balances and bold display figures.', 'Keep body copy deep green-black for contrast.'],
    avoid: ['Heavy dark backgrounds', 'Warm red palettes', 'Busy textures'], heroArt: 'gen-motion-17', heroPal: 'mush-mallow', heroBadge: 'shipper',
  },
  'rose-gold': {
    headline: 'Soft rose, quiet gold.', lede: 'A jewellery atelier with blush surfaces, brushed-gold details and refined wine-red calls to action.', cta: 'View the collection',
    colors: { bg: '#FFF3F0', surface: '#FFFFFF', ink: '#341018', muted: '#7E4A55', accent: '#BE123C', accent2: '#C08A52', accent3: '#F472B6' }, radius: '18px',
    border: '1px solid #F3D2C8', shadow: '0 16px 36px rgba(190,18,60,0.12)', motion: 'Elegant 300–400ms ease-out; gold lines draw in and cards float up.', voice: 'Refined, warm, intimate. Precise nouns, gentle confidence.',
    rules: ['Combine blush and pearl surfaces with wine-red primary actions and champagne-gold details.', 'Keep radii moderate (16–20px) and borders hairline.', 'Use wide-tracked uppercase labels for section names.', 'Never use gold for body text — only for rules, icons and highlights.'],
    avoid: ['Neon colours', 'Harsh black backgrounds', 'Chunky brutalist borders'], heroArt: 'gen-motion-18', heroPal: 'boba-buddy', heroBadge: 'winner',
  },
  slate: {
    headline: 'Calm tools for busy teams.', lede: 'A clean project tracker in cool slate greys with one confident blue action and teal status accents.', cta: 'Open workspace',
    colors: { bg: '#EEF2F6', surface: '#FFFFFF', ink: '#0F172A', muted: '#556579', accent: '#2563EB', accent2: '#0F766E', accent3: '#64748B' }, radius: '12px',
    border: '1px solid #D6DEE8', shadow: '0 12px 28px rgba(15,23,42,0.10)', motion: 'Quick 150–200ms ease-out; rows highlight and drawers slide in.', voice: 'Helpful, neutral, efficient. Status, next step, owner.',
    rules: ['Use cool grey surfaces with white cards and a single blue primary action.', 'Use teal for success, amber for warnings and slate for neutral tags.', 'Keep radii 10–14px and shadows subtle.', 'Prioritise scannable lists, badges and compact controls.'],
    avoid: ['Bright candy gradients', 'Playful display fonts', 'Low-contrast grey labels'], heroArt: 'gen-motion-19', heroPal: 'little-robot', heroBadge: 'team-player',
  },
  'vibrant-neon': {
    headline: 'Plug in. Light it up.', lede: 'A late-night music-events app on near-black, lit by cyan and violet neon with pink highlights.', cta: 'Get tickets',
    colors: { bg: '#0A0A0F', surface: '#14141F', ink: '#F8FAFC', muted: '#A4A7BD', accent: '#22D3EE', accent2: '#A855F7', accent3: '#F472B6' }, radius: '16px',
    border: '1px solid rgba(34,211,238,0.28)', shadow: '0 0 0 1px rgba(168,85,247,0.16), 0 18px 42px rgba(34,211,238,0.16)', motion: 'Electric 180–260ms ease-out; glows pulse on play buttons and focus rings.', voice: 'Bold, nocturnal, energetic. Short lines, uppercase mono tags.',
    rules: ['Use near-black surfaces and reserve neon colours for accents and active states.', 'Pair cyan as primary with violet secondary and pink for alerts or highlights.', 'Keep body text light slate and never grey-on-black below 4.5:1.', 'Limit glow effects to primary CTAs and live indicators.'],
    avoid: ['White backgrounds', 'Multiple glowing outlines on every card', 'Muted pastel tones'],
    heroArt: 'gen-motion-20', heroPal: 'little-robot', heroBadge: 'night-owl',
  },
};

export function polishStyles(styles) {
  let k = 0;
  for (const style of styles) {
    const up = UPGRADES[style.slug];
    if (!up) continue;
    Object.assign(style, up);
    const c = style.colors;
    style.pageBg = c.bg;
    style.cardBg = c.surface;
    style.tokens = { '--k-bg': c.bg, '--k-surface': c.surface, '--k-ink': c.ink, '--k-accent': c.accent, '--k-accent-2': c.accent2, '--k-radius': style.radius };
    if (!up.heroArt) style.heroArt = ART[(50 + k * 5) % ART.length];
    if (!up.heroPal) style.heroPal = PALS[(40 + k * 7) % PALS.length];
    if (!up.heroBadge) style.heroBadge = BADGES[(20 + k) % BADGES.length];
    k++;
  }
}
