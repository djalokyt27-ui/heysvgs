# HeySVGs UI styles — comparison and index

HeySVGs ships 150 token-driven UI theme labs across 12 categories (OS & Device, SaaS, Editorial, Luxury, Playful, Dark & Neon, Minimal, Retro, Nature, Craft, Bold, Futurist). Each lab is a standalone website in `styles/<slug>.html` with a live component lab and preview, plus an agent brief in `docs/styles/<slug>.md`.

## Stitch Studio — 10 full-page designs

Alongside the token labs, studio/<slug>/index.html holds 10 complete landing pages designed in Google Stitch and converted to self-contained static sites (compiled Tailwind CSS, local fonts and images, no runtime CDN): 01 Broadsheet (broadsheet · Editorial & Print), 02 Obsidian Neon (obsidian-neon · Dark & Neon), 03 Noir Gold (noir-gold · Luxury & Fashion), 04 Gummy Bears (gummy-bears · Playful & Cute), 05 Liquid Glass (liquid-glass · Futurist & 3D), 06 Kiln & Clay (pottery-studio · Craft & Tactile), 07 Color Block (color-block · Bold & Graphic), 08 Atelier Blanc (quiet-white · Minimal & Calm), 09 Eight Bit Arcade (eight-bit · Retro & Nostalgia), 10 Forest Mist (forest-mist · Nature & Organic). Catalog: studio/studio.json and the top-level studio array in /api. Live pages: /studio/<slug>/index.html. On the main site they appear inside the UI styles section (#styles, featured block #studio) with the same category filters and live-preview popup.

## How the styles are built

- Shared tokens and components live in `styles/kit.css`.
- Shared showcase layout lives in `styles/site.css`, layout families (14 × 3 variants) in `styles/designs.css`, and per-style typography, button treatments and surface patterns in `styles/signatures.css`.
- Shared behavior (tabs, toggles, toasts, copy, reveals) lives in `styles/kit.js`.
- Each style page sets its tokens on `body[data-style]` plus `data-design`/`data-variant` (layout), `data-type` (typeface personality), `data-btn` (button treatment) and `data-pattern` (surface).
- All 19 font families are bundled in `assets/fonts/` (kit.css + pack-fonts.css) so everything works offline.

Additional self-hosted OFL families in assets/fonts/pack-fonts.css (mapped per style to --k-display, --k-body or --k-mono): Manrope, Space Grotesk, Libre Franklin, Playfair Display, Cormorant Garamond, Fraunces, DM Serif Display, Libre Baskerville, Anton, Archivo Black, Bebas Neue, Orbitron, Baloo 2, Fredoka, Press Start 2P, Space Mono.

## Font families used across all styles

| Font | Role | Weights | License | Local file |
| --- | --- | --- | --- | --- |
| Bricolage Grotesque | Display headlines, big numbers, card titles. Weights 700–800 sit tight (letter-spacing -0.03em to -0.05em). | 400–800 (variable) | SIL Open Font License 1.1 | `assets/fonts/bricolage-grotesque.woff2` | [specimen](https://fonts.google.com/specimen/Bricolage+Grotesque) |
| DM Sans | Body copy, buttons, forms. Weights 400–700. | 400–700 (variable) | SIL Open Font License 1.1 | `assets/fonts/dm-sans.woff2` | [specimen](https://fonts.google.com/specimen/DM+Sans) |
| JetBrains Mono | Labels, tags, code, terminal styles. Weights 500 and 600. | 500, 600 | SIL Open Font License 1.1 | `assets/fonts/jetbrains-mono-500.woff2 and jetbrains-mono-600.woff2` | [specimen](https://fonts.google.com/specimen/JetBrains+Mono) |

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Layout designs (not just colours)

Every style has a distinct **layout design** (`data-design` + `data-variant` on the body, 14 families × 3 structural variants), rendered with the shared `styles/designs.css`. Families: Classic Split, Mobile OS App (os-app), Desktop OS Window (os-window), SaaS Bento (saas), Editorial Columns (editorial), Lookbook (luxury), Playful Stickers (playful), Terminal / Neon Dark (dark), Minimal Wide (minimal), Retro Cabinet (retro), Organic Nature (nature), Paper & Craft (craft), Bold Poster (bold), Glass & Spatial (futurist).

On top of the layout, each style has its own **visual signature**: a typography pairing (19 bundled fonts via `--k-display`, `--k-body`, `--k-mono`), a **button treatment** (`data-btn`: solid, pill, soft, brutal, sticker, orb, lux, editorial, underline, hairline, neon, bevel, glitch, glass, organic, stamp, block) and a **page-surface pattern** (`data-pattern`: grid, dots, paper, grain, scan, stripes, rules, mesh, aurora, glow, organic, confetti), rendered by `styles/signatures.css` and `assets/fonts/pack-fonts.css`.

## Categories

| Category | ID | Styles | What it covers | Examples |
| --- | --- | ---: | --- | --- |
| OS & Device | `os-device` | 16 | iPhone, iOS, Android, Material, macOS, Windows, watch, console and car-dashboard inspired interfaces. | iOS Glass, iOS Classic, iOS Midnight, iPhone Pro, iPhone Mini, iPhone SE, … |
| SaaS & Dashboard | `saas` | 14 | Clean product UIs, analytics dashboards, developer tools and B2B platforms. | Slate, Bento Box, Data Dense, Linear Clean, Stripe Flow, Notion Calm, … |
| Editorial & Print | `editorial` | 12 | Magazines, newspapers, journals, catalogs and print-inspired layouts. | Editorial, Chalkboard, Risograph, Newspaper, Broadsheet, Fashion Mag, … |
| Luxury & Fashion | `luxury` | 11 | Premium dark palettes, gold accents, fashion and boutique brands. | Luxury minimal, Rose gold, Art Deco, Noir Gold, Champagne, Velvet Burgundy, … |
| Playful & Cute | `playful` | 12 | Candy colours, rounded shapes, toys, comics and friendly consumer apps. | Kawaii pastel, Lavender dream, Pastel pop, Candy, Gummy Bears, Doodle Club, … |
| Dark & Neon | `dark-tech` | 16 | Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards. | Terminal, Aurora dark SaaS, Cyberpunk neon, Midnight blue, Cosmic, Vibrant neon, … |
| Minimal & Calm | `minimal` | 13 | Quiet whitespace, hairline borders, restrained palettes and Nordic calm. | Swiss minimal, Frost minimal, Monochrome, Mint fresh, Zen Garden, Quiet White, … |
| Retro & Nostalgia | `retro` | 12 | 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics. | Retro arcade, Y2K glossy, Retro 70s, Vaporwave, Pixel Arcade, VHS Night, … |
| Nature & Organic | `nature` | 14 | Forests, oceans, deserts, gardens and earthy organic palettes. | Botanical, Sunset glow, Forest green, Coral reef, Desert, Ocean depths, … |
| Craft & Tactile | `craft` | 10 | Pottery, letterpress, leather, quilt and handmade material warmth. | Paper craft, Industrial, Blueprint, Soft Tactile, Steampunk, Pottery Studio, … |
| Bold & Graphic | `bold` | 11 | Color blocking, posters, manifestos, giant type and high-energy brand sites. | Neo-brutalist, Memphis pop, High contrast, Bauhaus, Color Block, Poster Bold, … |
| Futurist & 3D | `futurist` | 9 | Glass, chrome, iridescent gradients, spatial UI and next-generation surfaces. | Glassmorphism, Claymorphism, Claymorphism, Holo Chrome, Liquid Glass, Chrome Y3K, … |

## The 150 styles

| # | Style | Slug | Category | Layout design | Signature (type · buttons · surface) | Tagline |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | [Neo-brutalist](styles/neobrutalist.md) · [live ↗](../styles/neobrutalist.html) | `neobrutalist` | Bold & Graphic | Bold Poster (v1) | Archivo Black · brutal · grid | Chunky borders, hard shadows, loud color. |
| 02 | [Glassmorphism](styles/glass.md) · [live ↗](../styles/glass.html) | `glass` | Futurist & 3D | Glass & Spatial (v1) | Manrope · glass · mesh | Frosted panels floating over deep color. |
| 03 | [Terminal](styles/terminal.md) · [live ↗](../styles/terminal.html) | `terminal` | Dark & Neon | Terminal / Neon Dark (v1) | JetBrains Mono · neon · scan | Green phosphor, monospace, command line energy. |
| 04 | [Kawaii pastel](styles/kawaii.md) · [live ↗](../styles/kawaii.html) | `kawaii` | Playful & Cute | Playful Stickers (v1) | Baloo 2 · orb · dots | Soft shapes, blush colors, and cute creatures. |
| 05 | [Editorial](styles/editorial.md) · [live ↗](../styles/editorial.html) | `editorial` | Editorial & Print | Editorial Columns (v1) | DM Serif Display · editorial · paper | Cream paper, black ink, one red accent. |
| 06 | [Claymorphism](styles/clay.md) · [live ↗](../styles/clay.html) | `clay` | Futurist & 3D | Glass & Spatial (v2) | Space Grotesk · pill · mesh | Puffy, rounded, candy-colored 3D shapes. |
| 07 | [Aurora dark SaaS](styles/aurora.md) · [live ↗](../styles/aurora.html) | `aurora` | Dark & Neon | Terminal / Neon Dark (v2) | Space Grotesk · bevel · mesh | Deep navy, glowing gradients, calm density. |
| 08 | [Retro arcade](styles/arcade.md) · [live ↗](../styles/arcade.html) | `arcade` | Retro & Nostalgia | Retro Cabinet (v1) | Press Start 2P · bevel · scan | Pixel shadows, CRT glow, 8-bit attitude. |
| 09 | [Paper craft](styles/papercraft.md) · [live ↗](../styles/papercraft.html) | `papercraft` | Craft & Tactile | Paper & Craft (v1) | Fraunces · stamp · paper | Layered paper, soft shadows, handmade warmth. |
| 10 | [Cyberpunk neon](styles/cyberpunk.md) · [live ↗](../styles/cyberpunk.html) | `cyberpunk` | Dark & Neon | Terminal / Neon Dark (v3) | Orbitron · glitch · scan | Black chrome, magenta, and electric cyan. |
| 11 | [Botanical](styles/botanical.md) · [live ↗](../styles/botanical.html) | `botanical` | Nature & Organic | Organic Nature (v1) | Fraunces · organic · organic | Warm greens, paper, and quiet nature. |
| 12 | [Luxury minimal](styles/luxury.md) · [live ↗](../styles/luxury.html) | `luxury` | Luxury & Fashion | Lookbook (v1) | Cormorant Garamond · lux · none | Black, gold, and quiet space. |
| 13 | [Y2K glossy](styles/y2k.md) · [live ↗](../styles/y2k.html) | `y2k` | Retro & Nostalgia | Retro Cabinet (v2) | Bebas Neue · brutal · stripes | Chrome, bubblegum, and glossy 3D. |
| 14 | [Swiss minimal](styles/swiss.md) · [live ↗](../styles/swiss.html) | `swiss` | Minimal & Calm | Minimal Wide (v1) | Manrope · underline · none | Grid, type, and one red accent. |
| 15 | [Memphis pop](styles/memphis.md) · [live ↗](../styles/memphis.html) | `memphis` | Bold & Graphic | Bold Poster (v2) | Archivo Black · sticker · grid | Bright shapes, squiggles, and bold color. |
| 16 | [Retro 70s](styles/retro70s.md) · [live ↗](../styles/retro70s.html) | `retro70s` | Retro & Nostalgia | Retro Cabinet (v3) | Anton · pill · dots | Warm orange, brown, and groovy type. |
| 17 | [Frost minimal](styles/frost.md) · [live ↗](../styles/frost.html) | `frost` | Minimal & Calm | Minimal Wide (v2) | Libre Baskerville · editorial · rules | Crisp white, ice blue, and sharp clarity. |
| 18 | [Midnight blue](styles/midnight.md) · [live ↗](../styles/midnight.html) | `midnight` | Dark & Neon | Terminal / Neon Dark (v1) | Space Mono · neon · grid | Deep navy, silver text, quiet focus. |
| 19 | [Sunset glow](styles/sunset-glow.md) · [live ↗](../styles/sunset-glow.html) | `sunset-glow` | Nature & Organic | Organic Nature (v2) | Cormorant Garamond · pill · dots | Warm orange sky, soft peach cards. |
| 20 | [Forest green](styles/forest.md) · [live ↗](../styles/forest.html) | `forest` | Nature & Organic | Organic Nature (v3) | Libre Baskerville · soft · mesh | Deep greens, paper cream, natural calm. |
| 21 | [Coral reef](styles/coral-reef.md) · [live ↗](../styles/coral-reef.html) | `coral-reef` | Nature & Organic | Organic Nature (v1) | Playfair Display · organic · none | Bright coral, aqua, and playful depth. |
| 22 | [Lavender dream](styles/lavender-dream.md) · [live ↗](../styles/lavender-dream.html) | `lavender-dream` | Playful & Cute | Playful Stickers (v2) | Fredoka · pill · confetti | Soft lavender, violet, and dreamy blur. |
| 23 | [Monochrome](styles/monochrome.md) · [live ↗](../styles/monochrome.html) | `monochrome` | Minimal & Calm | Minimal Wide (v3) | Fraunces · soft · dots | Black, white, and nothing else. |
| 24 | [High contrast](styles/high-contrast.md) · [live ↗](../styles/high-contrast.html) | `high-contrast` | Bold & Graphic | Bold Poster (v3) | Bebas Neue · solid · dots | Maximum contrast for clarity. |
| 25 | [Pastel pop](styles/pastel-pop.md) · [live ↗](../styles/pastel-pop.html) | `pastel-pop` | Playful & Cute | Playful Stickers (v3) | Bricolage Grotesque · sticker · stripes | Soft pastels with punchy accents. |
| 26 | [Industrial](styles/industrial.md) · [live ↗](../styles/industrial.html) | `industrial` | Craft & Tactile | Paper & Craft (v2) | DM Serif Display · brutal · grid | Steel grey, bolts, and hard edges. |
| 27 | [Blueprint](styles/blueprint.md) · [live ↗](../styles/blueprint.html) | `blueprint` | Craft & Tactile | Paper & Craft (v3) | Libre Baskerville · organic · grain | Blue lines on white, technical grid. |
| 28 | [Chalkboard](styles/chalkboard.md) · [live ↗](../styles/chalkboard.html) | `chalkboard` | Editorial & Print | Editorial Columns (v2) | DM Serif Display · underline · grid | Dark green board, chalk white text. |
| 29 | [Candy](styles/candy.md) · [live ↗](../styles/candy.html) | `candy` | Playful & Cute | Playful Stickers (v1) | Baloo 2 · sticker · dots | Bright pinks, yellows, and round joy. |
| 30 | [Cosmic](styles/cosmic.md) · [live ↗](../styles/cosmic.html) | `cosmic` | Dark & Neon | Terminal / Neon Dark (v2) | Manrope · glitch · dots | Deep space, stars, and purple glow. |
| 31 | [Desert](styles/desert.md) · [live ↗](../styles/desert.html) | `desert` | Nature & Organic | Organic Nature (v2) | Fraunces · orb · grain | Sand, terracotta, and warm sun. |
| 32 | [Ocean depths](styles/ocean-depths.md) · [live ↗](../styles/ocean-depths.html) | `ocean-depths` | Nature & Organic | Organic Nature (v3) | Fraunces · organic · organic | Deep blue sea and teal light. |
| 33 | [Mint fresh](styles/mint-fresh.md) · [live ↗](../styles/mint-fresh.html) | `mint-fresh` | Minimal & Calm | Minimal Wide (v1) | Space Grotesk · underline · none | Cool mint, white, and crisp type. |
| 34 | [Rose gold](styles/rose-gold.md) · [live ↗](../styles/rose-gold.html) | `rose-gold` | Luxury & Fashion | Lookbook (v2) | Playfair Display · underline · paper | Soft rose and warm gold luxury. |
| 35 | [Slate](styles/slate.md) · [live ↗](../styles/slate.html) | `slate` | SaaS & Dashboard | SaaS Bento (v1) | Space Grotesk · soft · grid | Cool grey, blue accent, calm. |
| 36 | [Vibrant neon](styles/vibrant-neon.md) · [live ↗](../styles/vibrant-neon.html) | `vibrant-neon` | Dark & Neon | Terminal / Neon Dark (v3) | JetBrains Mono · neon · grid | Black base with neon pops. |
| 37 | [Bento Box](styles/bento.md) · [live ↗](../styles/bento.html) | `bento` | SaaS & Dashboard | SaaS Bento (v2) | Manrope · pill · dots | Modular tiles, tidy gaps, one vivid accent. |
| 38 | [Claymorphism](styles/claymorphism.md) · [live ↗](../styles/claymorphism.html) | `claymorphism` | Futurist & 3D | Glass & Spatial (v3) | Manrope · glass · grid | Puffy 3D clay shapes in soft pastels. |
| 39 | [Vaporwave](styles/vaporwave.md) · [live ↗](../styles/vaporwave.html) | `vaporwave` | Retro & Nostalgia | Retro Cabinet (v1) | Playfair Display · bevel · grid | Sunset gradients, chrome type, grid horizons. |
| 40 | [Soft Tactile](styles/tactile.md) · [live ↗](../styles/tactile.html) | `tactile` | Craft & Tactile | Paper & Craft (v1) | Cormorant Garamond · editorial · dots | Real-world depth: keys, paper and stitched edges. |
| 41 | [Risograph](styles/risograph.md) · [live ↗](../styles/risograph.html) | `risograph` | Editorial & Print | Editorial Columns (v3) | Fraunces · brutal · none | Duotone prints with off-register charm. |
| 42 | [Newspaper](styles/newspaper.md) · [live ↗](../styles/newspaper.html) | `newspaper` | Editorial & Print | Editorial Columns (v1) | Playfair Display · editorial · rules | Broadsheet rules, serif headlines, ink on newsprint. |
| 43 | [Zen Garden](styles/zen.md) · [live ↗](../styles/zen.html) | `zen` | Minimal & Calm | Minimal Wide (v2) | Cormorant Garamond · hairline · grid | Quiet space, sage tones, slow rhythm. |
| 44 | [Holo Chrome](styles/holo.md) · [live ↗](../styles/holo.html) | `holo` | Futurist & 3D | Glass & Spatial (v1) | Archivo Black · neon · glow | Iridescent chrome and liquid glass gradients. |
| 45 | [Steampunk](styles/steampunk.md) · [live ↗](../styles/steampunk.html) | `steampunk` | Craft & Tactile | Paper & Craft (v2) | Fraunces · stamp · paper | Brass gears, dark leather and victorian labels. |
| 46 | [Pixel Arcade](styles/pixel.md) · [live ↗](../styles/pixel.html) | `pixel` | Retro & Nostalgia | Retro Cabinet (v2) | Press Start 2P · bevel · scan | 8-bit blocks, CRT greens and button-mashing energy. |
| 47 | [Bauhaus](styles/bauhaus.md) · [live ↗](../styles/bauhaus.html) | `bauhaus` | Bold & Graphic | Bold Poster (v1) | Bricolage Grotesque · brutal · stripes | Primary colours, circles and triangles doing the work. |
| 48 | [Art Deco](styles/deco.md) · [live ↗](../styles/deco.html) | `deco` | Luxury & Fashion | Lookbook (v3) | DM Serif Display · editorial · grain | Gold geometry, deep emerald and black-tie elegance. |
| 49 | [iOS Glass](styles/ios-glass.md) · [live ↗](../styles/ios-glass.html) | `ios-glass` | OS & Device | Mobile OS App (v1) | Manrope · glass · mesh | Frosted panels, SF blue and rounded rhythm. |
| 50 | [iOS Classic](styles/ios-classic.md) · [live ↗](../styles/ios-classic.html) | `ios-classic` | OS & Device | Mobile OS App (v2) | Space Grotesk · glass · dots | Clean grouped lists and confident blue accents. |
| 51 | [iOS Midnight](styles/ios-midnight.md) · [live ↗](../styles/ios-midnight.html) | `ios-midnight` | OS & Device | Mobile OS App (v3) | Bricolage Grotesque · soft · none | True-black surfaces with luminous system colours. |
| 52 | [iPhone Pro](styles/iphone-pro.md) · [live ↗](../styles/iphone-pro.html) | `iphone-pro` | OS & Device | Lookbook (v1) | Libre Franklin · pill · grid | Titanium dark, warm gold highlights and camera-grade contrast. |
| 53 | [iPhone Mini](styles/iphone-mini.md) · [live ↗](../styles/iphone-mini.html) | `iphone-mini` | OS & Device | Playful Stickers (v1) | Manrope · soft · dots | Pocket-sized cards in blush pink with lively accents. |
| 54 | [iPhone SE](styles/iphone-se.md) · [live ↗](../styles/iphone-se.html) | `iphone-se` | OS & Device | Minimal Wide (v2) | Manrope · pill · mesh | Straightforward classic iOS with compact corners. |
| 55 | [Android Material](styles/android-material.md) · [live ↗](../styles/android-material.html) | `android-material` | OS & Device | Playful Stickers (v2) | Space Grotesk · glass · dots | Material You tonal surfaces and deep purple accents. |
| 56 | [Material Dark](styles/material-dark.md) · [live ↗](../styles/material-dark.html) | `material-dark` | OS & Device | Terminal / Neon Dark (v2) | Bricolage Grotesque · soft · none | Dark Material surfaces with soft lavender and coral. |
| 57 | [Pixel Bubbles](styles/pixel-bubbles.md) · [live ↗](../styles/pixel-bubbles.html) | `pixel-bubbles` | OS & Device | Mobile OS App (v2) | Libre Franklin · pill · grid | Friendly four-colour Google-inspired bubbles on white. |
| 58 | [One UI Soft](styles/one-ui-soft.md) · [live ↗](../styles/one-ui-soft.html) | `one-ui-soft` | OS & Device | Mobile OS App (v3) | Manrope · soft · dots | Airy lavender-grey cards with bright blue and mint. |
| 59 | [macOS Finder](styles/macos-finder.md) · [live ↗](../styles/macos-finder.html) | `macos-finder` | OS & Device | Desktop OS Window (v1) | Manrope · soft · grid | Desktop window grey, crisp white cards and Apple blue. |
| 60 | [macOS Dark](styles/macos-dark.md) · [live ↗](../styles/macos-dark.html) | `macos-dark` | OS & Device | Desktop OS Window (v3) | Space Grotesk · glass · dots | Dimmed graphite windows with electric blue highlights. |
| 61 | [Windows Fluent](styles/windows-fluent.md) · [live ↗](../styles/windows-fluent.html) | `windows-fluent` | OS & Device | Desktop OS Window (v2) | Bricolage Grotesque · soft · none | Fluent layers, subtle depth and confident blue. |
| 62 | [Watch OS](styles/watch-os.md) · [live ↗](../styles/watch-os.html) | `watch-os` | OS & Device | Minimal Wide (v1) | Libre Franklin · pill · grid | Compact black dials with bold activity rings. |
| 63 | [Console UI](styles/console-ui.md) · [live ↗](../styles/console-ui.html) | `console-ui` | OS & Device | Terminal / Neon Dark (v3) | Manrope · soft · dots | Midnight gaming dash with electric cyan and magenta. |
| 64 | [CarPlay Dash](styles/carplay-dash.md) · [live ↗](../styles/carplay-dash.html) | `carplay-dash` | OS & Device | Desktop OS Window (v2) | Manrope · pill · mesh | Glanceable dark dashboard tiles with calm blue focus. |
| 65 | [Data Dense](styles/data-dense.md) · [live ↗](../styles/data-dense.html) | `data-dense` | SaaS & Dashboard | SaaS Bento (v3) | Libre Franklin · solid · mesh | Compact tables, blue accents and clear metrics. |
| 66 | [Linear Clean](styles/linear-clean.md) · [live ↗](../styles/linear-clean.html) | `linear-clean` | SaaS & Dashboard | SaaS Bento (v1) | Space Grotesk · soft · grid | Sharp monochrome surfaces with a soft indigo glow. |
| 67 | [Stripe Flow](styles/stripe-flow.md) · [live ↗](../styles/stripe-flow.html) | `stripe-flow` | SaaS & Dashboard | SaaS Bento (v2) | Space Grotesk · pill · none | Crisp developer-finance clarity with indigo and cyan. |
| 68 | [Notion Calm](styles/notion-calm.md) · [live ↗](../styles/notion-calm.html) | `notion-calm` | SaaS & Dashboard | SaaS Bento (v3) | Space Grotesk · soft · grid | Paper-quiet documents with restrained ink and red. |
| 69 | [Dashboard Pro](styles/dashboard-pro.md) · [live ↗](../styles/dashboard-pro.html) | `dashboard-pro` | SaaS & Dashboard | SaaS Bento (v1) | Manrope · pill · dots | Dark slate analytics with sky and violet highlights. |
| 70 | [Startup Bright](styles/startup-bright.md) · [live ↗](../styles/startup-bright.html) | `startup-bright` | SaaS & Dashboard | SaaS Bento (v2) | Libre Franklin · solid · mesh | Warm white canvas with violet-orange energy. |
| 71 | [Fintech Trust](styles/fintech-trust.md) · [live ↗](../styles/fintech-trust.html) | `fintech-trust` | SaaS & Dashboard | SaaS Bento (v3) | Bricolage Grotesque · soft · grid | Banking-grade blues with mint and gold confirmations. |
| 72 | [Analytics Grid](styles/analytics-grid.md) · [live ↗](../styles/analytics-grid.html) | `analytics-grid` | SaaS & Dashboard | SaaS Bento (v1) | Space Grotesk · pill · none | Deep navy telemetry with electric mint and periwinkle. |
| 73 | [Helpdesk Cool](styles/helpdesk-cool.md) · [live ↗](../styles/helpdesk-cool.html) | `helpdesk-cool` | SaaS & Dashboard | SaaS Bento (v2) | Space Grotesk · soft · grid | Friendly support inbox with calm blue and teal. |
| 74 | [Sales CRM](styles/sales-crm.md) · [live ↗](../styles/sales-crm.html) | `sales-crm` | SaaS & Dashboard | SaaS Bento (v3) | Manrope · pill · dots | Warm pipeline cards with tangerine and teal. |
| 75 | [Project Board](styles/project-board.md) · [live ↗](../styles/project-board.html) | `project-board` | SaaS & Dashboard | SaaS Bento (v1) | Libre Franklin · solid · mesh | Trello-like clarity with blue columns and amber flags. |
| 76 | [Security Ops](styles/security-ops.md) · [live ↗](../styles/security-ops.html) | `security-ops` | SaaS & Dashboard | SaaS Bento (v2) | Bricolage Grotesque · soft · grid | Terminal-green alerts on deep navy monitoring decks. |
| 77 | [Broadsheet](styles/broadsheet.md) · [live ↗](../styles/broadsheet.html) | `broadsheet` | Editorial & Print | Editorial Columns (v2) | Playfair Display · editorial · paper | Hairline column rules and deep red section markers. |
| 78 | [Fashion Mag](styles/fashion-mag.md) · [live ↗](../styles/fashion-mag.html) | `fashion-mag` | Editorial & Print | Editorial Columns (v3) | Playfair Display · editorial · paper | Runway whites, black ink and a bold magenta pull. |
| 79 | [Art Catalog](styles/art-catalog.md) · [live ↗](../styles/art-catalog.html) | `art-catalog` | Editorial & Print | Editorial Columns (v1) | DM Serif Display · underline · grid | Gallery wall neutrals with primary blue and vermilion. |
| 80 | [Zine Punk](styles/zine-punk.md) · [live ↗](../styles/zine-punk.html) | `zine-punk` | Editorial & Print | Editorial Columns (v2) | Fraunces · brutal · none | Photocopied energy with hot pink and harsh black. |
| 81 | [Literary Journal](styles/lit-journal.md) · [live ↗](../styles/lit-journal.html) | `lit-journal` | Editorial & Print | Editorial Columns (v3) | Cormorant Garamond · editorial · paper | Warm paper, sepia ink and forest-green marginalia. |
| 82 | [Tech Review](styles/tech-review.md) · [live ↗](../styles/tech-review.html) | `tech-review` | Editorial & Print | Editorial Columns (v1) | Libre Baskerville · lux · rules | Crisp review cards with signal orange and link blue. |
| 83 | [Cookbook](styles/cookbook.md) · [live ↗](../styles/cookbook.html) | `cookbook` | Editorial & Print | Editorial Columns (v2) | Playfair Display · editorial · paper | Recipe cards in cream, terracotta and fresh herb green. |
| 84 | [Travel Journal](styles/travel-journal.md) · [live ↗](../styles/travel-journal.html) | `travel-journal` | Editorial & Print | Editorial Columns (v3) | DM Serif Display · underline · grid | Postcard whites with teal oceans and amber stamps. |
| 85 | [Noir Gold](styles/noir-gold.md) · [live ↗](../styles/noir-gold.html) | `noir-gold` | Luxury & Fashion | Lookbook (v1) | Cormorant Garamond · lux · grain | Black-tie dark surfaces with brushed champagne gold. |
| 86 | [Champagne](styles/champagne.md) · [live ↗](../styles/champagne.html) | `champagne` | Luxury & Fashion | Lookbook (v2) | Fraunces · lux · grain | Soft cream and muted gold for understated elegance. |
| 87 | [Velvet Burgundy](styles/velvet-burgundy.md) · [live ↗](../styles/velvet-burgundy.html) | `velvet-burgundy` | Luxury & Fashion | Lookbook (v3) | Cormorant Garamond · lux · none | Deep wine velvet with antique gold details. |
| 88 | [Emerald Estate](styles/emerald-estate.md) · [live ↗](../styles/emerald-estate.html) | `emerald-estate` | Luxury & Fashion | Lookbook (v1) | Playfair Display · underline · paper | Heritage green, brass accents and cream typography. |
| 89 | [Pearl Minimal](styles/pearl-minimal.md) · [live ↗](../styles/pearl-minimal.html) | `pearl-minimal` | Luxury & Fashion | Lookbook (v2) | DM Serif Display · editorial · grain | Warm pearls, taupe and soft gold details. |
| 90 | [Alabaster](styles/alabaster.md) · [live ↗](../styles/alabaster.html) | `alabaster` | Luxury & Fashion | Lookbook (v3) | Libre Baskerville · lux · none | Gallery-white calm with quiet bronze accents. |
| 91 | [Royal Sapphire](styles/royal-sapphire.md) · [live ↗](../styles/royal-sapphire.html) | `royal-sapphire` | Luxury & Fashion | Lookbook (v1) | Fraunces · lux · grain | Deep sapphire velvet with regal gold and sky. |
| 92 | [Boutique Rose](styles/boutique-rose.md) · [live ↗](../styles/boutique-rose.html) | `boutique-rose` | Luxury & Fashion | Lookbook (v2) | Cormorant Garamond · lux · none | Blush storefront with wine-red and gold trim. |
| 93 | [Gummy Bears](styles/gummy-bears.md) · [live ↗](../styles/gummy-bears.html) | `gummy-bears` | Playful & Cute | Playful Stickers (v2) | Baloo 2 · sticker · confetti | Candy orange, pink and violet in chunky rounded cards. |
| 94 | [Doodle Club](styles/doodle-club.md) · [live ↗](../styles/doodle-club.html) | `doodle-club` | Playful & Cute | Playful Stickers (v3) | Baloo 2 · sticker · dots | Marker-bright accents and hand-drawn friendly shapes. |
| 95 | [Bubblegum Pop](styles/bubblegum-pop.md) · [live ↗](../styles/bubblegum-pop.html) | `bubblegum-pop` | Playful & Cute | Playful Stickers (v1) | Fredoka · pill · confetti | Bubblegum pink, violet and sky in soft bubbles. |
| 96 | [Toybox](styles/toybox.md) · [live ↗](../styles/toybox.html) | `toybox` | Playful & Cute | Playful Stickers (v2) | Bricolage Grotesque · sticker · stripes | Primary toy colours on a bright sky canvas. |
| 97 | [Sunny Playground](styles/sunny-playground.md) · [live ↗](../styles/sunny-playground.html) | `sunny-playground` | Playful & Cute | Playful Stickers (v3) | Baloo 2 · sticker · dots | Sunshine yellow with bold red and green play accents. |
| 98 | [Jellybean](styles/jellybean.md) · [live ↗](../styles/jellybean.html) | `jellybean` | Playful & Cute | Playful Stickers (v1) | Fredoka · orb · confetti | Lilac marshmallow surfaces with jelly-bright buttons. |
| 99 | [Comic Burst](styles/comic-burst.md) · [live ↗](../styles/comic-burst.html) | `comic-burst` | Playful & Cute | Playful Stickers (v2) | Baloo 2 · sticker · dots | Comic-book panels with yellow bursts and red ink. |
| 100 | [Plush Pastel](styles/plush-pastel.md) · [live ↗](../styles/plush-pastel.html) | `plush-pastel` | Playful & Cute | Playful Stickers (v3) | Fredoka · pill · confetti | Soft plushie pinks and lavender with cuddly corners. |
| 101 | [Obsidian Neon](styles/obsidian-neon.md) · [live ↗](../styles/obsidian-neon.html) | `obsidian-neon` | Dark & Neon | Terminal / Neon Dark (v1) | Space Grotesk · neon · grid | Glass-black panels with cyan, violet and pink glow. |
| 102 | [Matrix Code](styles/matrix-code.md) · [live ↗](../styles/matrix-code.html) | `matrix-code` | Dark & Neon | Terminal / Neon Dark (v2) | Orbitron · brutal · scan | Phosphor green terminal rain on near-black. |
| 103 | [Synth Night](styles/synth-night.md) · [live ↗](../styles/synth-night.html) | `synth-night` | Dark & Neon | Terminal / Neon Dark (v3) | Space Mono · neon · grid | Sunset magenta and cyan over deep indigo night. |
| 104 | [Quantum Dark](styles/quantum-dark.md) · [live ↗](../styles/quantum-dark.html) | `quantum-dark` | Dark & Neon | Terminal / Neon Dark (v1) | Manrope · glitch · dots | Deep navy lab with phosphor mint and cyan traces. |
| 105 | [Midnight’s Edge](styles/midnights-edge.md) · [live ↗](../styles/midnights-edge.html) | `midnights-edge` | Dark & Neon | Terminal / Neon Dark (v2) | JetBrains Mono · neon · grid | Sharp navy panels, periwinkle beams and amber alerts. |
| 106 | [Hacker Green](styles/hacker-green.md) · [live ↗](../styles/hacker-green.html) | `hacker-green` | Dark & Neon | Terminal / Neon Dark (v3) | Space Grotesk · bevel · mesh | Classic green-on-black shell with mono swagger. |
| 107 | [Crypto Dashboard](styles/crypto-dashboard.md) · [live ↗](../styles/crypto-dashboard.html) | `crypto-dashboard` | Dark & Neon | Terminal / Neon Dark (v1) | Orbitron · brutal · scan | Trading-desk dark with bitcoin orange and signal blue. |
| 108 | [Arcade Neon](styles/arcade-neon.md) · [live ↗](../styles/arcade-neon.html) | `arcade-neon` | Dark & Neon | Terminal / Neon Dark (v2) | Space Mono · neon · grid | Coin-op midnight with hot magenta and cyan tubes. |
| 109 | [Studio Dark](styles/studio-dark.md) · [live ↗](../styles/studio-dark.html) | `studio-dark` | Dark & Neon | Terminal / Neon Dark (v3) | Manrope · glitch · dots | Charcoal creative suite with sunset orange and teal. |
| 110 | [Deep Space](styles/deep-space.md) · [live ↗](../styles/deep-space.html) | `deep-space` | Dark & Neon | Terminal / Neon Dark (v1) | JetBrains Mono · neon · grid | Observatory navy with nebula violet and comet cyan. |
| 111 | [Quiet White](styles/quiet-white.md) · [live ↗](../styles/quiet-white.html) | `quiet-white` | Minimal & Calm | Minimal Wide (v3) | Manrope · underline · none | Almost nothing there — just crisp type and space. |
| 112 | [Warm Linen](styles/warm-linen.md) · [live ↗](../styles/warm-linen.html) | `warm-linen` | Minimal & Calm | Minimal Wide (v1) | Libre Baskerville · editorial · rules | Soft linen paper with walnut accents and gentle cards. |
| 113 | [Nordic Fog](styles/nordic-fog.md) · [live ↗](../styles/nordic-fog.html) | `nordic-fog` | Minimal & Calm | Minimal Wide (v2) | Fraunces · soft · dots | Cool fog-grey surfaces with steel blue calm. |
| 114 | [Pure Mono](styles/pure-mono.md) · [live ↗](../styles/pure-mono.html) | `pure-mono` | Minimal & Calm | Minimal Wide (v3) | Space Grotesk · underline · none | Black canvas, white type and one yellow spark. |
| 115 | [Paper Grid](styles/paper-grid.md) · [live ↗](../styles/paper-grid.html) | `paper-grid` | Minimal & Calm | Minimal Wide (v1) | Cormorant Garamond · hairline · grid | Newsprint white with red rules and ink-black type. |
| 116 | [Soft Ivory](styles/soft-ivory.md) · [live ↗](../styles/soft-ivory.html) | `soft-ivory` | Minimal & Calm | Minimal Wide (v2) | Manrope · underline · none | Ivory warmth, sienna accent and lots of air. |
| 117 | [Hairline](styles/hairline.md) · [live ↗](../styles/hairline.html) | `hairline` | Minimal & Calm | Minimal Wide (v3) | Libre Baskerville · editorial · rules | One-pixel outlines, monochrome type, orange signal. |
| 118 | [Calm Sage](styles/calm-sage.md) · [live ↗](../styles/calm-sage.html) | `calm-sage` | Minimal & Calm | Minimal Wide (v1) | Fraunces · soft · dots | Sage-tinted quietude with clay and moss touches. |
| 119 | [VHS Night](styles/vhs-night.md) · [live ↗](../styles/vhs-night.html) | `vhs-night` | Retro & Nostalgia | Retro Cabinet (v3) | Press Start 2P · bevel · scan | Tracking lines, synth magenta and analog cyan. |
| 120 | [Diner 50s](styles/diner-50s.md) · [live ↗](../styles/diner-50s.html) | `diner-50s` | Retro & Nostalgia | Retro Cabinet (v1) | Bebas Neue · brutal · stripes | Cherry red vinyl, mustard yellow and mint chrome. |
| 121 | [Cassette](styles/cassette.md) · [live ↗](../styles/cassette.html) | `cassette` | Retro & Nostalgia | Retro Cabinet (v2) | Anton · pill · dots | Analog amber and rust on dark plastic brown. |
| 122 | [Pop Art](styles/pop-art.md) · [live ↗](../styles/pop-art.html) | `pop-art` | Retro & Nostalgia | Retro Cabinet (v3) | Playfair Display · bevel · grid | Comic dots, electric yellow and hot red blocks. |
| 123 | [Eight Bit](styles/eight-bit.md) · [live ↗](../styles/eight-bit.html) | `eight-bit` | Retro & Nostalgia | Retro Cabinet (v1) | Press Start 2P · bevel · scan | Chunky pixels, CRT green and arcade yellow. |
| 124 | [Retro Postcard](styles/retro-postcard.md) · [live ↗](../styles/retro-postcard.html) | `retro-postcard` | Retro & Nostalgia | Retro Cabinet (v2) | Press Start 2P · bevel · scan | Sun-faded postcard stock with travel-stamp colours. |
| 125 | [Neon 80s](styles/neon-80s.md) · [live ↗](../styles/neon-80s.html) | `neon-80s` | Retro & Nostalgia | Retro Cabinet (v3) | Bebas Neue · brutal · stripes | Roller-rink purple with hot pink and laser cyan. |
| 126 | [Forest Mist](styles/forest-mist.md) · [live ↗](../styles/forest-mist.html) | `forest-mist` | Nature & Organic | Organic Nature (v1) | Fraunces · organic · organic | Soft pine fog with moss green and warm bark. |
| 127 | [Ocean Breeze](styles/ocean-breeze.md) · [live ↗](../styles/ocean-breeze.html) | `ocean-breeze` | Nature & Organic | Organic Nature (v2) | Libre Baskerville · soft · mesh | Sea-glass whites with teal waves and sunny amber. |
| 128 | [Desert Dune](styles/desert-dune.md) · [live ↗](../styles/desert-dune.html) | `desert-dune` | Nature & Organic | Organic Nature (v3) | Playfair Display · organic · none | Sand, terracotta and cactus sage under a warm sun. |
| 129 | [Moss & Stone](styles/moss-stone.md) · [live ↗](../styles/moss-stone.html) | `moss-stone` | Nature & Organic | Organic Nature (v1) | Fraunces · orb · grain | Earthy olive and stone with rust-red accents. |
| 130 | [Rainforest](styles/rainforest.md) · [live ↗](../styles/rainforest.html) | `rainforest` | Nature & Organic | Organic Nature (v2) | Fraunces · organic · organic | Deep canopy dark with emerald leaves and amber light. |
| 131 | [Sunset Beach](styles/sunset-beach.md) · [live ↗](../styles/sunset-beach.html) | `sunset-beach` | Nature & Organic | Organic Nature (v3) | Cormorant Garamond · pill · dots | Peach horizon, coral heat and ocean blue. |
| 132 | [Alpine Ice](styles/alpine-ice.md) · [live ↗](../styles/alpine-ice.html) | `alpine-ice` | Nature & Organic | Organic Nature (v1) | Libre Baskerville · soft · mesh | Glacier whites, steel blue and a rescue-orange accent. |
| 133 | [Honey Garden](styles/honey-garden.md) · [live ↗](../styles/honey-garden.html) | `honey-garden` | Nature & Organic | Organic Nature (v2) | Playfair Display · organic · none | Warm honey, leafy green and playful berry pops. |
| 134 | [Pottery Studio](styles/pottery-studio.md) · [live ↗](../styles/pottery-studio.html) | `pottery-studio` | Craft & Tactile | Paper & Craft (v3) | Fraunces · stamp · paper | Warm clay, kiln orange and stoneware neutrals. |
| 135 | [Letterpress](styles/letterpress.md) · [live ↗](../styles/letterpress.html) | `letterpress` | Craft & Tactile | Paper & Craft (v1) | DM Serif Display · brutal · grid | Cotton paper, deep ink and a single red plate. |
| 136 | [Leather Bound](styles/leather-bound.md) · [live ↗](../styles/leather-bound.html) | `leather-bound` | Craft & Tactile | Paper & Craft (v2) | Libre Baskerville · organic · grain | Dark leather, tan stitching and brass corners. |
| 137 | [Quilt Patch](styles/quilt-patch.md) · [live ↗](../styles/quilt-patch.html) | `quilt-patch` | Craft & Tactile | Paper & Craft (v3) | Cormorant Garamond · editorial · dots | Patchwork linen in faded red, blue and mustard. |
| 138 | [Woodblock](styles/woodblock.md) · [live ↗](../styles/woodblock.html) | `woodblock` | Craft & Tactile | Paper & Craft (v1) | Fraunces · stamp · paper | Carved paper textures with indigo ink and vermilion. |
| 139 | [Color Block](styles/color-block.md) · [live ↗](../styles/color-block.html) | `color-block` | Bold & Graphic | Bold Poster (v2) | Anton · brutal · stripes | Primary red, blue and yellow blocks on warm paper. |
| 140 | [Poster Bold](styles/poster-bold.md) · [live ↗](../styles/poster-bold.html) | `poster-bold` | Bold & Graphic | Bold Poster (v3) | Anton · brutal · stripes | Huge type, warm paper and red-black poster contrast. |
| 141 | [High Voltage](styles/high-voltage.md) · [live ↗](../styles/high-voltage.html) | `high-voltage` | Bold & Graphic | Bold Poster (v1) | Archivo Black · sticker · grid | Black canvas with acid lime, hot pink and cyan cables. |
| 142 | [Sticker Bomb](styles/sticker-bomb.md) · [live ↗](../styles/sticker-bomb.html) | `sticker-bomb` | Bold & Graphic | Bold Poster (v2) | Bebas Neue · solid · dots | Layered stickers, coral doodles and violet tape. |
| 143 | [Grid Manifesto](styles/grid-manifesto.md) · [live ↗](../styles/grid-manifesto.html) | `grid-manifesto` | Bold & Graphic | Bold Poster (v3) | Bricolage Grotesque · brutal · stripes | Strict grid, giant type and a single vermilion shout. |
| 144 | [Loud Lime](styles/loud-lime.md) · [live ↗](../styles/loud-lime.html) | `loud-lime` | Bold & Graphic | Bold Poster (v1) | Anton · block · confetti | Zesty lime, ink black and bright orange blocks. |
| 145 | [Typo Giant](styles/typo-giant.md) · [live ↗](../styles/typo-giant.html) | `typo-giant` | Bold & Graphic | Bold Poster (v2) | Anton · brutal · stripes | Black stage for oversized white headlines and blue pops. |
| 146 | [Liquid Glass](styles/liquid-glass.md) · [live ↗](../styles/liquid-glass.html) | `liquid-glass` | Futurist & 3D | Glass & Spatial (v2) | Space Grotesk · glass · aurora | Pearl lilac glass panels with mint and fuchsia refractions. |
| 147 | [Chrome Y3K](styles/chrome-y3k.md) · [live ↗](../styles/chrome-y3k.html) | `chrome-y3k` | Futurist & 3D | Glass & Spatial (v3) | Orbitron · glass · aurora | Y3K chrome streaks with electric violet and cyan. |
| 148 | [Neural Grid](styles/neural-grid.md) · [live ↗](../styles/neural-grid.html) | `neural-grid` | Futurist & 3D | Glass & Spatial (v1) | Space Grotesk · pill · mesh | Night-blue machine space with electric blue and plasma pink. |
| 149 | [Spatial UI](styles/spatial-ui.md) · [live ↗](../styles/spatial-ui.html) | `spatial-ui` | Futurist & 3D | Glass & Spatial (v2) | Manrope · glass · grid | Floating spatial cards with soft blue-violet depth. |
| 150 | [Hyperlight](styles/hyperlight.md) · [live ↗](../styles/hyperlight.html) | `hyperlight` | Futurist & 3D | Glass & Spatial (v3) | Archivo Black · neon · glow | Ink-dark panels cut by acid lime and neon violet light. |

## Quick picker

- iPhone / iOS feel: **iOS Glass**, **iOS Midnight**, **iPhone Pro**, **iPhone Mini**.
- Android / Material: **Android Material**, **Material Dark**, **Pixel Bubbles**, **One UI Soft**.
- Desktop OS: **macOS Finder**, **macOS Dark**, **Windows Fluent**, **Console UI**.
- Loud and punchy: **Neo-brutalist**, **Color Block**, **Poster Bold**, **High Voltage**.
- Soft and cute: **Kawaii pastel**, **Gummy Bears**, **Plush Pastel**, **Bubblegum Pop**.
- Dark and dense: **Obsidian Neon**, **Terminal**, **Quantum Dark**, **Crypto Dashboard**.
- Quiet and editorial: **Editorial**, **Broadsheet**, **Fashion Mag**, **Quiet White**.
- Nature and calm: **Forest Mist**, **Ocean Breeze**, **Zen Garden**, **Calm Sage**.
- Futurist: **Liquid Glass**, **Chrome Y3K**, **Holo Chrome**, **Spatial UI**.

## Component lab

Every style page ships the same 8 components, restyled by tokens:

1. Buttons
2. Input + call to action
3. Toggle + checkboxes
4. Tabs + panels
5. Profile card
6. Pricing card
7. Alerts + toast
8. Progress, skeleton + spinner

## Files

- Style sites: `styles/<slug>.html` (150 files)
- Shared kit: `styles/kit.css`, `styles/kit.js`, `styles/site.css`
- Per-style briefs: `docs/styles/<slug>.md`
- Master agent guide: `docs/AGENT-UI-GUIDE.md`
