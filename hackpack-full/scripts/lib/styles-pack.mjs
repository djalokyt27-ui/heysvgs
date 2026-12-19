// HeySVGs UI style pack — 102 additional styles (48 → 150), grouped into 12 categories.
// Each row: [slug, name, tagline, bg, surface, ink, accent, accent2, accent3, radius]
const FONTS = { display: 'Bricolage Grotesque', body: 'DM Sans', mono: 'JetBrains Mono' };
const ART = ['rocket-launch', 'orbit-racer', 'sparkle-twinkle', 'gen-motion-23', 'ghost-bob', 'heartbeat', 'ufo-hover', 'typing-dots', 'trophy-glow', 'sun-spin', 'jelly-jiggle', 'bell-swing',
  ...Array.from({ length: 70 }, (_, i) => `gen-motion-${String(i + 1).padStart(2, '0')}`)];
const PALS = ['mochi-cat', 'boba-buddy', 'little-robot', 'panda-pop', 'sleepy-owl', 'capy-calm', 'star-sprite', 'toast-buddy', 'bubble-frog', 'whale-wave', 'cloud-bunny', 'mush-mallow',
  ...Array.from({ length: 28 }, (_, i) => `cute-buddy-${String(i + 1).padStart(2, '0')}`)];
const BADGES = ['demo-day', 'first-commit', 'hacker', 'mentor', 'night-owl', 'shipper', 'team-player', 'winner'];

const META = {
  'os-device': {
    lead: 'Native-feeling interface patterns inspired by modern phone, desktop, watch and console operating systems.',
    rules: ['Compose screens from large rounded grouped cards and soft layered surfaces.', 'Use one primary action colour per screen and rely on spacing for hierarchy.', 'Use 16–22px body text, bold rounded headings and pill-shaped controls.', 'Separate grouped content with surface tones and hairline dividers rather than heavy borders.'],
    avoid: ['Hard neubrutalist offset shadows', 'Serif display headlines', 'Crowded multi-colour gradients'], motion: 'Smooth 200–280ms ease-out; springy sheets and a subtle press scale on controls.', voice: 'Friendly, concise, direct. Short labels, sentence-case buttons.', cta: 'Open the app',
  },
  'saas': {
    lead: 'Product interfaces built for dashboards, developer tools and B2B platforms that need calm clarity at scale.',
    rules: ['Anchor pages on a crisp surface with one saturated product accent.', 'Use 12-column grids, 8px spacing rhythm and compact 12–14px table/data text.', 'Show hierarchy with weight and size, not with many colours.', 'Keep primary buttons filled, secondary buttons outlined or ghost, and always show focus rings.'],
    avoid: ['Decorative illustrations on every card', 'Rainbow gradients', 'Unclear disabled states'], motion: 'Fast 150–220ms ease-out; rows lift subtly and charts animate in.', voice: 'Clear, confident, product-led. Verbs first, no fluff.', cta: 'Start free trial',
  },
  'editorial': {
    lead: 'Print-inspired layouts with strong typographic hierarchy, rules and generous reading measure.',
    rules: ['Use rules, columns and whitespace instead of boxes and drop shadows.', 'Set body text at 16–18px with 1.6 line-height and a 60–72 character measure.', 'Reserve the accent colour for links, labels and section markers.', 'Mix a heavy display headline with small uppercase mono metadata.'],
    avoid: ['Pill-shaped buttons everywhere', 'Neon glows', 'Centered body copy'], motion: 'Minimal 150ms fades and underline reveals; no bouncing.', voice: 'Articulate, economical, slightly witty. Headlines in sentence case.', cta: 'Read the story',
  },
  'luxury': {
    lead: 'Premium, restrained interfaces for fashion, hospitality and boutique brands where every detail signals craft.',
    rules: ['Keep palettes to two neutrals plus one metallic or jewel accent.', 'Use generous whitespace, wide letter-spacing on labels and thin rules.', 'Keep buttons rectangular or only slightly rounded, with understated hover states.', 'Use high-contrast serif-free display type or wide-tracked caps for eyebrow labels.'],
    avoid: ['Playful stickers', 'Bright rainbow gradients', 'Heavy drop shadows'], motion: 'Slow 320–450ms ease-out reveals; gold hairlines draw in and images fade up.', voice: 'Assured, refined, understated. Few words, well chosen.', cta: 'Discover the collection',
  },
  'playful': {
    lead: 'Friendly consumer interfaces built from rounded shapes, candy colours and cheerful micro-motion.',
    rules: ['Use large radii (20–28px), rounded display headings and bouncy icon motion.', 'Limit the palette to two bright accents plus one supporting pastel.', 'Make buttons chunky and easy to tap, with clear pressed states.', 'Keep contrast accessible: dark ink on light pastels, never white on yellow.'],
    avoid: ['Harsh pure black backgrounds', 'Tiny 11px body text', 'Dense enterprise tables'], motion: 'Bouncy 260–380ms cubic-bezier(0.34,1.56,0.64,1); icons wiggle on hover.', voice: 'Warm, upbeat, encouraging. Short sentences with playful verbs.', cta: 'Let’s go',
  },
  'dark-tech': {
    lead: 'Dark-mode interfaces for developer tools, neon arcades, security consoles and crypto products.',
    rules: ['Build on layered near-black surfaces (#0A0F1A–#1A2233) instead of pure #000 everywhere.', 'Use neon accents sparingly for focus, status and primary CTAs.', 'Give code and telemetry a monospace face and tabular numbers.', 'Add subtle glow shadows only to active elements, never to all cards.'],
    avoid: ['Low-contrast grey body text', 'White flash backgrounds', 'Too many neon hues at once'], motion: 'Crisp 140–220ms ease-out; glowing pulses for live status and scanline hints.', voice: 'Technical, direct, quietly confident. Short labels, precise numbers.', cta: 'Launch console',
  },
  'minimal': {
    lead: 'Quiet, spacious interfaces that strip away decoration so content and typography carry the experience.',
    rules: ['Use whitespace as the primary layout material — at least 25% of each viewport stays empty.', 'Use hairlines or spacing instead of cards and shadows.', 'Keep one restrained accent colour for links and primary actions.', 'Use consistent 8px spacing rhythm and one type family for UI with mono only for labels.'],
    avoid: ['Drop shadows', 'Decorative gradients', 'Badges and countdowns everywhere'], motion: 'Slow 300–500ms ease-in-out fades; elements drift 2–4px at most.', voice: 'Calm, precise, unhurried. Say less.', cta: 'Get started',
  },
  'retro': {
    lead: 'Nostalgic interfaces that revive 8-bit, 70s, 80s, 90s, diner and cassette eras with modern usability.',
    rules: ['Commit to the era: pick its palette, corner radius, type treatment and texture.', 'Use stepped pixel corners or chunky outlines rather than soft blurs.', 'Keep body copy readable; let the retro styling live in headings, borders and accents.', 'Add one tasteful texture (scanlines, dither dots, paper grain) at low opacity.'],
    avoid: ['Mixing multiple eras in one screen', 'Modern glassmorphism panels', 'Illegible pixel body text'], motion: 'Stepped 100–180ms steps or linear marquee motion; blinking cursors and +1 score pops.', voice: 'Playful, punchy, nostalgic. Uppercase labels, short verbs.', cta: 'Press start',
  },
  'nature': {
    lead: 'Organic interfaces drawn from forests, oceans, deserts and gardens with grounded, earthy palettes.',
    rules: ['Use earthy greens, ocean blues, sand tones and warm off-whites.', 'Choose generous radii or soft leaf-like curves for cards and images.', 'Use a serif-free display face with a calm body face; keep labels in mono or spaced caps.', 'Let one natural accent (terracotta, amber, coral) appear sparingly.'],
    avoid: ['Neon cyber palettes', 'Harsh pure black text on pure white', 'Sharp 0px corners everywhere'], motion: 'Gentle 300–500ms ease-in-out; leaves sway, cards drift a few pixels.', voice: 'Grounded, warm, thoughtful. Nature metaphors only when natural.', cta: 'Explore outside',
  },
  'craft': {
    lead: 'Tactile, handmade-looking interfaces that celebrate material warmth and print or workshop craft.',
    rules: ['Use warm paper, clay, leather or wood tones with visible texture hints.', 'Give buttons a physical lower lip or stitched border that responds on press.', 'Keep radii modest (8–20px) and shapes slightly irregular where fitting.', 'Use small uppercase mono labels for plate numbers, specs or colophons.'],
    avoid: ['Glassy blur panels', 'Neon gradients', 'Cold pure-white backgrounds'], motion: 'Short mechanical 120–200ms transitions; buttons press down 2px.', voice: 'Crafted, specific, a little poetic. Concrete nouns over hype.', cta: 'See the craft',
  },
  'bold': {
    lead: 'High-energy graphic interfaces built on color blocking, poster typography and unapologetic contrast.',
    rules: ['Use 2–3 vivid colors with hard edges and confident scale contrast.', 'Set giant display headlines (48–96px) with tight tracking.', 'Use solid fills and offset shadows instead of blurs and gradients.', 'Keep reading copy simple and small; let the big shapes lead.'],
    avoid: ['Pastel-only palettes', 'Tiny timid buttons', 'Soft blurred shadows'], motion: 'Snappy 180–260ms ease-out; blocks wipe in and shapes rotate 90° on hover.', voice: 'Declarative, energetic, manifesto-like. Short sentences.', cta: 'Make some noise',
  },
  'futurist': {
    lead: 'Next-generation interfaces built from glass, chrome, iridescent gradients, soft 3D and spatial layers.',
    rules: ['Layer translucent panels, soft inner highlights and 1px light borders.', 'Use iridescent or chrome gradients only on primary surfaces and key numbers.', 'Round heavily (20–28px) and let shapes overlap slightly.', 'Keep text near-black or near-white for contrast over light or dark glass.'],
    avoid: ['Flat beige backgrounds', 'Heavy black shadows', 'Sharp 90° corners'], motion: 'Fluid 300–450ms cubic-bezier(0.22,1,0.36,1); slow gradient drift and floating cards.', voice: 'Polished, visual, optimistic. Crisp labels, declarative headlines.', cta: 'Enter the future',
  },
};

const PACK = {
  'os-device': [
    ['ios-glass', 'iOS Glass', 'Frosted panels, SF blue and rounded rhythm.', '#F2F2F7', '#FFFFFF', '#1C1C1E', '#007AFF', '#34C759', '#FF9500', '22px'],
    ['ios-classic', 'iOS Classic', 'Clean grouped lists and confident blue accents.', '#FFFFFF', '#F2F2F7', '#1C1C1E', '#007AFF', '#5856D6', '#FF3B30', '14px'],
    ['ios-midnight', 'iOS Midnight', 'True-black surfaces with luminous system colours.', '#000000', '#1C1C1E', '#F5F5F7', '#0A84FF', '#5E5CE6', '#30D158', '20px'],
    ['iphone-pro', 'iPhone Pro', 'Titanium dark, warm gold highlights and camera-grade contrast.', '#161618', '#232326', '#F5F5F7', '#D4AF6A', '#A78BFA', '#30D158', '18px'],
    ['iphone-mini', 'iPhone Mini', 'Pocket-sized cards in blush pink with lively accents.', '#FFF1F5', '#FFFFFF', '#3A1D2B', '#FF375F', '#FF9F0A', '#BF5AF2', '24px'],
    ['iphone-se', 'iPhone SE', 'Straightforward classic iOS with compact corners.', '#F7F7F7', '#FFFFFF', '#111111', '#FF3B30', '#007AFF', '#34C759', '10px'],
    ['android-material', 'Android Material', 'Material You tonal surfaces and deep purple accents.', '#FEF7FF', '#FFFFFF', '#1D1B20', '#6750A4', '#7D5260', '#386A20', '24px'],
    ['material-dark', 'Material Dark', 'Dark Material surfaces with soft lavender and coral.', '#141218', '#211F26', '#E6E0E9', '#D0BCFF', '#F2B8B5', '#A8D08D', '24px'],
    ['pixel-bubbles', 'Pixel Bubbles', 'Friendly four-colour Google-inspired bubbles on white.', '#EEF7FF', '#FFFFFF', '#0B1E33', '#1A73E8', '#34A853', '#FBBC04', '26px'],
    ['one-ui-soft', 'One UI Soft', 'Airy lavender-grey cards with bright blue and mint.', '#F4F6FB', '#FFFFFF', '#101828', '#3D5AFE', '#00BFA5', '#FF6D00', '26px'],
    ['macos-finder', 'macOS Finder', 'Desktop window grey, crisp white cards and Apple blue.', '#ECECEE', '#FFFFFF', '#1D1D1F', '#0071E3', '#34C759', '#FF9F0A', '12px'],
    ['macos-dark', 'macOS Dark', 'Dimmed graphite windows with electric blue highlights.', '#1E1E1E', '#2C2C2E', '#F5F5F7', '#0A84FF', '#FF9F0A', '#BF5AF2', '12px'],
    ['windows-fluent', 'Windows Fluent', 'Fluent layers, subtle depth and confident blue.', '#F3F3F3', '#FFFFFF', '#1B1B1B', '#0067C0', '#4CC2FF', '#F7630C', '8px'],
    ['watch-os', 'Watch OS', 'Compact black dials with bold activity rings.', '#000000', '#1C1C1E', '#FFFFFF', '#FA114F', '#30D158', '#64D2FF', '26px'],
    ['console-ui', 'Console UI', 'Midnight gaming dash with electric cyan and magenta.', '#0B0F1A', '#151B2E', '#F8FAFC', '#00C2FF', '#FF3D71', '#7CFF6B', '6px'],
    ['carplay-dash', 'CarPlay Dash', 'Glanceable dark dashboard tiles with calm blue focus.', '#0F141A', '#1A222C', '#F3F6FA', '#2F80ED', '#27AE60', '#F2994A', '20px'],
  ],
  'saas': [
    ['data-dense', 'Data Dense', 'Compact tables, blue accents and clear metrics.', '#F8FAFC', '#FFFFFF', '#0F172A', '#2563EB', '#0EA5E9', '#F59E0B', '10px'],
    ['linear-clean', 'Linear Clean', 'Sharp monochrome surfaces with a soft indigo glow.', '#F7F7F8', '#FFFFFF', '#16161A', '#5E6AD2', '#8B5CF6', '#10B981', '12px'],
    ['stripe-flow', 'Stripe Flow', 'Crisp developer-finance clarity with indigo and cyan.', '#F6F9FC', '#FFFFFF', '#0A2540', '#635BFF', '#00D4FF', '#FF5A1F', '14px'],
    ['notion-calm', 'Notion Calm', 'Paper-quiet documents with restrained ink and red.', '#FFFFFF', '#F7F6F3', '#191919', '#2F3437', '#EB5757', '#2F80ED', '6px'],
    ['dashboard-pro', 'Dashboard Pro', 'Dark slate analytics with sky and violet highlights.', '#111827', '#1F2937', '#F9FAFB', '#38BDF8', '#A78BFA', '#34D399', '12px'],
    ['startup-bright', 'Startup Bright', 'Warm white canvas with violet-orange energy.', '#FFFDF7', '#FFFFFF', '#1A1724', '#6C4DFF', '#FF7A45', '#FBBF24', '18px'],
    ['fintech-trust', 'Fintech Trust', 'Banking-grade blues with mint and gold confirmations.', '#F0F7FF', '#FFFFFF', '#0C2340', '#1565C0', '#00A896', '#F4B400', '14px'],
    ['analytics-grid', 'Analytics Grid', 'Deep navy telemetry with electric mint and periwinkle.', '#0B1220', '#131C2E', '#E6F1FF', '#00E5A8', '#6C8CFF', '#FFB547', '10px'],
    ['helpdesk-cool', 'Helpdesk Cool', 'Friendly support inbox with calm blue and teal.', '#F3F8FF', '#FFFFFF', '#102A43', '#2B6CB0', '#38B2AC', '#ED8936', '16px'],
    ['sales-crm', 'Sales CRM', 'Warm pipeline cards with tangerine and teal.', '#FFF8F1', '#FFFFFF', '#2B1B12', '#E65100', '#00897B', '#5C6BC0', '14px'],
    ['project-board', 'Project Board', 'Trello-like clarity with blue columns and amber flags.', '#F5F7FB', '#FFFFFF', '#172B4D', '#0052CC', '#00A3BF', '#FFAB00', '12px'],
    ['security-ops', 'Security Ops', 'Terminal-green alerts on deep navy monitoring decks.', '#0A0F14', '#111A22', '#E6F5EF', '#2EE6A6', '#FF5C5C', '#5CA8FF', '8px'],
  ],
  'editorial': [
    ['broadsheet', 'Broadsheet', 'Hairline column rules and deep red section markers.', '#F7F3EA', '#FBF8F1', '#141414', '#B91C1C', '#1F2937', '#A16207', '2px'],
    ['fashion-mag', 'Fashion Mag', 'Runway whites, black ink and a bold magenta pull.', '#FAF7F2', '#FFFFFF', '#111111', '#D11A5B', '#111111', '#C7A76C', '0px'],
    ['art-catalog', 'Art Catalog', 'Gallery wall neutrals with primary blue and vermilion.', '#F2EFE9', '#FFFFFF', '#1B1B1B', '#2457D6', '#E4572E', '#1D8A6B', '4px'],
    ['zine-punk', 'Zine Punk', 'Photocopied energy with hot pink and harsh black.', '#FFFDF2', '#FFFFFF', '#0D0D0D', '#FF2D55', '#111111', '#FFD60A', '0px'],
    ['lit-journal', 'Literary Journal', 'Warm paper, sepia ink and forest-green marginalia.', '#F4EFE3', '#FAF6EC', '#2B2118', '#7A3E2B', '#3E5641', '#B08A4F', '2px'],
    ['tech-review', 'Tech Review', 'Crisp review cards with signal orange and link blue.', '#F5F5F7', '#FFFFFF', '#0B0B0F', '#FF4D00', '#1F6FEB', '#6E6E73', '8px'],
    ['cookbook', 'Cookbook', 'Recipe cards in cream, terracotta and fresh herb green.', '#FFF8EE', '#FFFFFF', '#3B2416', '#C2410C', '#15803D', '#D97706', '14px'],
    ['travel-journal', 'Travel Journal', 'Postcard whites with teal oceans and amber stamps.', '#F4FAF7', '#FFFFFF', '#12372A', '#0F766E', '#F59E0B', '#2563EB', '12px'],
  ],
  'luxury': [
    ['noir-gold', 'Noir Gold', 'Black-tie dark surfaces with brushed champagne gold.', '#0B0B0B', '#151515', '#F7EFD9', '#D4AF37', '#B08D57', '#E5C07B', '4px'],
    ['champagne', 'Champagne', 'Soft cream and muted gold for understated elegance.', '#FAF6EE', '#FFFFFF', '#2A2118', '#B08D3F', '#7C5C3A', '#CDB380', '6px'],
    ['velvet-burgundy', 'Velvet Burgundy', 'Deep wine velvet with antique gold details.', '#1B0A10', '#2A1119', '#FCEBEF', '#C9A227', '#9F1239', '#F0ABFC', '10px'],
    ['emerald-estate', 'Emerald Estate', 'Heritage green, brass accents and cream typography.', '#0B1F1A', '#122B24', '#F1F5E8', '#C9A227', '#2E8B6E', '#E5D3A1', '6px'],
    ['pearl-minimal', 'Pearl Minimal', 'Warm pearls, taupe and soft gold details.', '#F7F5F2', '#FFFFFF', '#23201C', '#8C7B6B', '#3F3A34', '#C7A76C', '18px'],
    ['alabaster', 'Alabaster', 'Gallery-white calm with quiet bronze accents.', '#FBFBF9', '#FFFFFF', '#1E1E1E', '#B48A5A', '#2C2C2C', '#D9C7B0', '8px'],
    ['royal-sapphire', 'Royal Sapphire', 'Deep sapphire velvet with regal gold and sky.', '#0A1633', '#12224A', '#F2F6FF', '#E3B341', '#4F8CFF', '#9BB8FF', '8px'],
    ['boutique-rose', 'Boutique Rose', 'Blush storefront with wine-red and gold trim.', '#FFF5F5', '#FFFFFF', '#2D1418', '#B42B4B', '#C9A227', '#7A2E3E', '12px'],
  ],
  'playful': [
    ['gummy-bears', 'Gummy Bears', 'Candy orange, pink and violet in chunky rounded cards.', '#FFF6D6', '#FFFFFF', '#3B2A00', '#FF6B2C', '#FF3D8B', '#6C4DFF', '26px'],
    ['doodle-club', 'Doodle Club', 'Marker-bright accents and hand-drawn friendly shapes.', '#FFFDF5', '#FFFFFF', '#1B1B1B', '#FF5C38', '#2F6BFF', '#FFD23F', '18px'],
    ['bubblegum-pop', 'Bubblegum Pop', 'Bubblegum pink, violet and sky in soft bubbles.', '#FFEFF7', '#FFFFFF', '#451A3E', '#FF4FA3', '#8B5CF6', '#38BDF8', '24px'],
    ['toybox', 'Toybox', 'Primary toy colours on a bright sky canvas.', '#F0F9FF', '#FFFFFF', '#11243B', '#EF4444', '#F59E0B', '#22C55E', '20px'],
    ['sunny-playground', 'Sunny Playground', 'Sunshine yellow with bold red and green play accents.', '#FFFBE6', '#FFFFFF', '#3D2C00', '#F59E0B', '#EF4444', '#10B981', '22px'],
    ['jellybean', 'Jellybean', 'Lilac marshmallow surfaces with jelly-bright buttons.', '#F5F0FF', '#FFFFFF', '#2A1B4A', '#7C3AED', '#F472B6', '#34D399', '28px'],
    ['comic-burst', 'Comic Burst', 'Comic-book panels with yellow bursts and red ink.', '#FFFFFF', '#FFFDF0', '#111111', '#FFD400', '#E60012', '#0066FF', '10px'],
    ['plush-pastel', 'Plush Pastel', 'Soft plushie pinks and lavender with cuddly corners.', '#FDF2F8', '#FFFFFF', '#3D2B3A', '#EC4899', '#A78BFA', '#6EE7B7', '24px'],
  ],
  'dark-tech': [
    ['obsidian-neon', 'Obsidian Neon', 'Glass-black panels with cyan, violet and pink glow.', '#08090D', '#10131A', '#F8FAFC', '#22D3EE', '#A855F7', '#F472B6', '12px'],
    ['matrix-code', 'Matrix Code', 'Phosphor green terminal rain on near-black.', '#030A05', '#06130A', '#D9FFE4', '#22C55E', '#86EFAC', '#FACC15', '6px'],
    ['synth-night', 'Synth Night', 'Sunset magenta and cyan over deep indigo night.', '#120A2B', '#1C1040', '#FDF4FF', '#FF4FD8', '#22D3EE', '#FDE047', '14px'],
    ['quantum-dark', 'Quantum Dark', 'Deep navy lab with phosphor mint and cyan traces.', '#0B1020', '#131A33', '#E6FFF4', '#3DF08A', '#22D3EE', '#A78BFA', '10px'],
    ['midnights-edge', 'Midnight’s Edge', 'Sharp navy panels, periwinkle beams and amber alerts.', '#050A14', '#0D1626', '#EAF2FF', '#5B8CFF', '#FFB020', '#2DD4BF', '12px'],
    ['hacker-green', 'Hacker Green', 'Classic green-on-black shell with mono swagger.', '#060B08', '#0C1410', '#B8FFD0', '#00FF88', '#7CFFB2', '#FFCC00', '4px'],
    ['crypto-dashboard', 'Crypto Dashboard', 'Trading-desk dark with bitcoin orange and signal blue.', '#0D1117', '#161B22', '#E6EDF3', '#F7931A', '#58A6FF', '#3FB950', '12px'],
    ['arcade-neon', 'Arcade Neon', 'Coin-op midnight with hot magenta and cyan tubes.', '#050510', '#0E0E24', '#F7F7FF', '#FF2E88', '#2EF2FF', '#FFE66D', '10px'],
    ['studio-dark', 'Studio Dark', 'Charcoal creative suite with sunset orange and teal.', '#121212', '#1C1C1C', '#F0F0F0', '#FF6B3D', '#FFD166', '#06D6A0', '14px'],
    ['deep-space', 'Deep Space', 'Observatory navy with nebula violet and comet cyan.', '#03051A', '#0A0F2E', '#EAF0FF', '#7C6CFF', '#2EE6FF', '#FF6BD6', '16px'],
  ],
  'minimal': [
    ['quiet-white', 'Quiet White', 'Almost nothing there — just crisp type and space.', '#FFFFFF', '#FAFAFA', '#111111', '#111111', '#555555', '#2563EB', '12px'],
    ['warm-linen', 'Warm Linen', 'Soft linen paper with walnut accents and gentle cards.', '#F7F4EE', '#FFFFFF', '#2A2620', '#8A6F4D', '#2A2620', '#4B6B54', '14px'],
    ['nordic-fog', 'Nordic Fog', 'Cool fog-grey surfaces with steel blue calm.', '#F2F4F5', '#FFFFFF', '#1C252C', '#3B6E8F', '#7C9A92', '#D9B36C', '12px'],
    ['pure-mono', 'Pure Mono', 'Black canvas, white type and one yellow spark.', '#0A0A0A', '#141414', '#FAFAFA', '#FAFAFA', '#A3A3A3', '#FACC15', '8px'],
    ['paper-grid', 'Paper Grid', 'Newsprint white with red rules and ink-black type.', '#FAF9F6', '#FFFFFF', '#151515', '#D7263D', '#1B1B1B', '#2E86AB', '4px'],
    ['soft-ivory', 'Soft Ivory', 'Ivory warmth, sienna accent and lots of air.', '#FBF8F3', '#FFFFFF', '#26221D', '#A0522D', '#6B7280', '#3D7A5A', '16px'],
    ['hairline', 'Hairline', 'One-pixel outlines, monochrome type, orange signal.', '#F8F8F8', '#FFFFFF', '#0F0F0F', '#0F0F0F', '#666666', '#FF5A1F', '2px'],
    ['calm-sage', 'Calm Sage', 'Sage-tinted quietude with clay and moss touches.', '#F3F6F2', '#FFFFFF', '#24302A', '#4F7A5F', '#8A9A5B', '#C97B5A', '16px'],
  ],
  'retro': [
    ['vhs-night', 'VHS Night', 'Tracking lines, synth magenta and analog cyan.', '#140B22', '#201233', '#FFF3FB', '#FF4FD8', '#22D3EE', '#FDE047', '10px'],
    ['diner-50s', 'Diner 50s', 'Cherry red vinyl, mustard yellow and mint chrome.', '#FFF4E0', '#FFFFFF', '#2B1A12', '#E63946', '#F4A261', '#2A9D8F', '20px'],
    ['cassette', 'Cassette', 'Analog amber and rust on dark plastic brown.', '#1E1A17', '#2A2420', '#F5E6C8', '#F2B134', '#E4572E', '#4CB963', '8px'],
    ['pop-art', 'Pop Art', 'Comic dots, electric yellow and hot red blocks.', '#FFF8E7', '#FFFFFF', '#111111', '#FF2D55', '#FFD60A', '#007AFF', '8px'],
    ['eight-bit', 'Eight Bit', 'Chunky pixels, CRT green and arcade yellow.', '#0B1020', '#121A33', '#E6FFF4', '#3DF08A', '#FFD23F', '#FF5C8A', '0px'],
    ['retro-postcard', 'Retro Postcard', 'Sun-faded postcard stock with travel-stamp colours.', '#FDF2E3', '#FFFFFF', '#33221A', '#D95D39', '#2A9D8F', '#E9C46A', '16px'],
    ['neon-80s', 'Neon 80s', 'Roller-rink purple with hot pink and laser cyan.', '#0E0B1F', '#1A1438', '#FFF4FF', '#FF3EA5', '#00E5FF', '#FFE94A', '12px'],
  ],
  'nature': [
    ['forest-mist', 'Forest Mist', 'Soft pine fog with moss green and warm bark.', '#EEF4EF', '#FFFFFF', '#1B2E24', '#2F6B4F', '#7BA05B', '#C98A4B', '16px'],
    ['ocean-breeze', 'Ocean Breeze', 'Sea-glass whites with teal waves and sunny amber.', '#EEF8FB', '#FFFFFF', '#0B2B3A', '#0E7490', '#22B8CF', '#F59E0B', '18px'],
    ['desert-dune', 'Desert Dune', 'Sand, terracotta and cactus sage under a warm sun.', '#FAF3E7', '#FFFFFF', '#33251A', '#C2703D', '#8C5E3C', '#5E8C7A', '16px'],
    ['moss-stone', 'Moss & Stone', 'Earthy olive and stone with rust-red accents.', '#F1F0E8', '#FFFFFF', '#262B22', '#5B6C4B', '#8C7A5B', '#B4532A', '10px'],
    ['rainforest', 'Rainforest', 'Deep canopy dark with emerald leaves and amber light.', '#071B14', '#0D2B20', '#EAFBF2', '#34D399', '#FBBF24', '#60A5FA', '16px'],
    ['sunset-beach', 'Sunset Beach', 'Peach horizon, coral heat and ocean blue.', '#FFF5EC', '#FFFFFF', '#36201A', '#F97316', '#EC4899', '#0EA5E9', '22px'],
    ['alpine-ice', 'Alpine Ice', 'Glacier whites, steel blue and a rescue-orange accent.', '#F0F7FC', '#FFFFFF', '#102A43', '#2C7A9E', '#62B6CB', '#D97706', '14px'],
    ['honey-garden', 'Honey Garden', 'Warm honey, leafy green and playful berry pops.', '#FFFBEB', '#FFFFFF', '#3A2E0B', '#D97706', '#65A30D', '#D946EF', '20px'],
  ],
  'craft': [
    ['pottery-studio', 'Pottery Studio', 'Warm clay, kiln orange and stoneware neutrals.', '#F6EFE6', '#FFFFFF', '#3A2A1E', '#B5562F', '#6B7F5A', '#D8A25E', '20px'],
    ['letterpress', 'Letterpress', 'Cotton paper, deep ink and a single red plate.', '#F5F1E8', '#FFFFFF', '#1D1A16', '#1D1A16', '#B23A2B', '#2F5D50', '6px'],
    ['leather-bound', 'Leather Bound', 'Dark leather, tan stitching and brass corners.', '#211713', '#2E211A', '#F5E7CF', '#D9A05B', '#9B2C2C', '#6E8B74', '10px'],
    ['quilt-patch', 'Quilt Patch', 'Patchwork linen in faded red, blue and mustard.', '#FFF8EC', '#FFFFFF', '#2E2218', '#D95F43', '#3F7C85', '#E1A93B', '22px'],
    ['woodblock', 'Woodblock', 'Carved paper textures with indigo ink and vermilion.', '#F4EEE1', '#FFFFFF', '#1F1B16', '#1F1B16', '#1F5C8B', '#C84B31', '4px'],
  ],
  'bold': [
    ['color-block', 'Color Block', 'Primary red, blue and yellow blocks on warm paper.', '#F2EDE2', '#FFFFFF', '#111111', '#E63946', '#1D4ED8', '#F4B400', '12px'],
    ['poster-bold', 'Poster Bold', 'Huge type, warm paper and red-black poster contrast.', '#FFF7E6', '#FFFFFF', '#111111', '#FF3B30', '#111111', '#FFCC00', '6px'],
    ['high-voltage', 'High Voltage', 'Black canvas with acid lime, hot pink and cyan cables.', '#0B0B0B', '#171717', '#FAFAFA', '#D7FF3F', '#FF4D8D', '#22D3EE', '14px'],
    ['sticker-bomb', 'Sticker Bomb', 'Layered stickers, coral doodles and violet tape.', '#FFFDF5', '#FFFFFF', '#161616', '#FF5C38', '#6C4DFF', '#38D6C4', '18px'],
    ['grid-manifesto', 'Grid Manifesto', 'Strict grid, giant type and a single vermilion shout.', '#FFFFFF', '#F7F7F7', '#0A0A0A', '#FF3B00', '#0A0A0A', '#0057FF', '0px'],
    ['loud-lime', 'Loud Lime', 'Zesty lime, ink black and bright orange blocks.', '#F7FFE5', '#FFFFFF', '#16210A', '#84CC16', '#111827', '#F97316', '16px'],
    ['typo-giant', 'Typo Giant', 'Black stage for oversized white headlines and blue pops.', '#111111', '#1A1A1A', '#FFFFFF', '#3B82F6', '#F43F5E', '#FACC15', '4px'],
  ],
  'futurist': [
    ['liquid-glass', 'Liquid Glass', 'Pearl lilac glass panels with mint and fuchsia refractions.', '#E9E6F7', '#FFFFFF', '#1B1533', '#8B5CF6', '#2DD4BF', '#F0ABFC', '26px'],
    ['chrome-y3k', 'Chrome Y3K', 'Y3K chrome streaks with electric violet and cyan.', '#EDEDF5', '#FFFFFF', '#17172B', '#7C3AED', '#06B6D4', '#F472B6', '24px'],
    ['neural-grid', 'Neural Grid', 'Night-blue machine space with electric blue and plasma pink.', '#070B16', '#0F1729', '#EAF2FF', '#6C8CFF', '#2EE6FF', '#FF6BD6', '14px'],
    ['spatial-ui', 'Spatial UI', 'Floating spatial cards with soft blue-violet depth.', '#EFF3FA', '#FFFFFF', '#0F1A2B', '#2563EB', '#7C3AED', '#06B6D4', '28px'],
    ['hyperlight', 'Hyperlight', 'Ink-dark panels cut by acid lime and neon violet light.', '#0A0A12', '#141422', '#F7F7FF', '#C6FF3D', '#7C5CFF', '#FF6BD6', '18px'],
  ],
};

/* ── colour helpers ─────────────────────────────────────────────────────── */
function hexToRgb(hex) {
  const h = String(hex).replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}
function toHex([r, g, b]) { return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, w) { const A = hexToRgb(a), B = hexToRgb(b); return toHex([A[0] * (1 - w) + B[0] * w, A[1] * (1 - w) + B[1] * w, A[2] * (1 - w) + B[2] * w]); }
function luminance(hex) { const [r, g, b] = hexToRgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function contrast(a, b) { const la = luminance(a), lb = luminance(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); }

const CTA = {
  'os-device': ['Open the app', 'Try it free', 'Get the app', 'Explore screens'],
  'saas': ['Start free trial', 'Open dashboard', 'Book a demo', 'Get started'],
  'editorial': ['Read the issue', 'Read the story', 'Open the catalog', 'Browse articles'],
  'luxury': ['Discover the collection', 'Request an invite', 'Explore the maison', 'View the lookbook'],
  'playful': ['Let’s go', 'Play now', 'Join the fun', 'Try the demo'],
  'dark-tech': ['Launch console', 'Deploy now', 'Enter the grid', 'Start building'],
  'minimal': ['Get started', 'Learn more', 'Begin quietly', 'View the work'],
  'retro': ['Press start', 'Play again', 'Rewind', 'Tune in'],
  'nature': ['Explore outside', 'Plan your trip', 'Get the guide', 'Step outside'],
  'craft': ['See the craft', 'Visit the studio', 'Shop the goods', 'Read the story'],
  'bold': ['Make some noise', 'Start the project', 'See the work', 'Join the club'],
  'futurist': ['Enter the future', 'Try the beta', 'Explore the system', 'Open the portal'],
};

const entries = [];
let i = 0;
for (const [category, rows] of Object.entries(PACK)) {
  const meta = META[category];
  for (const [slug, name, tagline, bg, surface, ink, accent, accent2, accent3, radius] of rows) {
    const dark = luminance(bg) < 0.22;
    const muted = dark ? mix(ink, bg, 0.34) : mix(ink, bg, 0.38);
    const border = dark ? '1px solid rgba(255,255,255,0.12)' : `1px solid ${mix(bg, ink, 0.14)}`;
    const shadow = dark ? '0 18px 42px rgba(0,0,0,0.42)' : `0 18px 42px ${mix(bg, ink, 0.2)}33`;
    const product = name.split(/[\s’']/)[0].replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 9) || 'STUDIO';
    const shortHead = tagline.split(/[,—–]/)[0].replace(/\.$/, '');
    const headline = shortHead.charAt(0).toUpperCase() + shortHead.slice(1) + '.';
    const idx = i++;
    entries.push({
      slug, name, category, tagline,
      description: `${tagline} ${meta.lead}`,
      product,
      headline,
      lede: `${product} is a fictional product built to show ${name} in practice. ${tagline} It is a complete, token-driven demo you can copy into any page.`,
      cta: CTA[category][idx % CTA[category].length],
      heroArt: ART[(idx * 5 + 3) % ART.length],
      heroPal: PALS[(idx * 11 + 4) % PALS.length],
      heroBadge: BADGES[idx % BADGES.length],
      pageBg: bg, cardBg: surface,
      colors: { bg, surface, ink, muted, accent, accent2, accent3 },
      fonts: FONTS,
      radius,
      border, shadow,
      motion: meta.motion, voice: meta.voice,
      rules: meta.rules, avoid: meta.avoid,
      tokens: { '--k-bg': bg, '--k-surface': surface, '--k-ink': ink, '--k-accent': accent, '--k-accent-2': accent2, '--k-radius': radius },
      family: category,
    });
  }
}

export const packStyles = entries;

// Exposed so tests / docs can audit readability of every generated style.
export function auditPackContrast() {
  return entries.map((s) => ({ slug: s.slug, body: +contrast(s.colors.ink, s.colors.bg).toFixed(2), muted: +contrast(s.colors.muted, s.colors.bg).toFixed(2) })).filter((r) => r.body < 4.5 || r.muted < 3);
}
