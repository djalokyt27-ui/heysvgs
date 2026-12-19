# Y2K glossy — UI style brief for AI agents

> Slug: `y2k` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="1"`) · Visual signature: **Bebas Neue / Space Grotesk / Space Mono**, **brutal** buttons, **stripes** surface · Demo product: **bubble.** · HeySVGs v3.5

## What this style is

A shiny early-2000s UI with glossy buttons, chrome highlights, bubblegum pink, and bubbly type.

Tagline: *Chrome, bubblegum, and glossy 3D.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/y2k.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Bebas Neue display type, brutal button treatment, stripes surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Playful, bright, a little flashy. Short lines. Exclamation marks allowed.

## When to use it

Use this style for bubble.-style products: a shiny early-2000s ui with glossy buttons, chrome highlights, bubblegum pink, and bubbly type. It fits y2k glossy brand directions that want chrome, bubblegum, and glossy 3d..

## Typography

- Display: **Bebas Neue** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Space Grotesk** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#F9F0FF` |
| surface | `#FFFFFF` |
| ink | `#1A1030` |
| muted | `#6B5A8A` |
| accent | `#FF4FBF` |
| accent2 | `#4FB3FF` |
| accent3 | `#FFE45E` |

## Shape, border, shadow

- Radius: `24px`
- Border: `2px solid rgba(26,16,48,0.12)`
- Shadow: `0 8px 0 rgba(26,16,48,0.10), 0 18px 40px rgba(255,79,191,0.18)`

## Motion

Bouncy and glossy: 240-360ms cubic-bezier(.34,1.56,.64,1), shine sweeps on hover.

## Design rules (follow these)

- Background is pale lavender (#F9F0FF). Cards are white with glossy highlights and soft pink shadows.
- Primary accent is bubblegum pink (#FF4FBF), secondary is sky blue (#4FB3FF), tertiary is sun yellow (#FFE45E).
- Use 20-28px radius and a 2px border. Add a glossy top highlight on buttons.
- Headlines use Bricolage Grotesque 800 with tight tracking. Body is DM Sans 500.
- Add a shine sweep animation on hover for primary buttons.
- Keep motion bouncy but short. No spinning or flashing beyond the shine.

## Avoid

- Matte flat surfaces
- Sharp 0px corners
- Muted colors
- Long slow eases

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F9F0FF` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#1A1030` |
| `--k-accent` | `#FF4FBF` |
| `--k-accent-2` | `#4FB3FF` |
| `--k-radius` | `24px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/y2k.html`. It ships 8 components, all styled only by `kit.css` tokens:

1. Buttons — primary, secondary, ghost, icon.
2. Input + call to action — labeled field joined with a primary button and helper text.
3. Toggle + checkboxes — a real switch with `aria-checked`, plus native checkboxes.
4. Tabs + panels — three tabs with arrow-key support, panels toggled with `hidden`.
5. Profile card — avatar, status pill, short copy, overlapping avatar stack.
6. Pricing card — big number, feature list with tick bullets, full-width primary button.
7. Alerts + toast — inline success and warning banners, plus a toast trigger.
8. Progress, skeleton + spinner — fill-on-load progress bar, shimmering placeholder lines, spinning loader.

Copy markup from the `<template class="k-snippet">` inside each component card, or use the Copy button.

## Key classes

- Layout: `.st-wrap`, `.st-nav`, `.st-hero`, `.st-section`, `.st-cta`, `.st-footer`
- Components: `.k-btn`, `.k-btn-primary`, `.k-btn-secondary`, `.k-btn-ghost`, `.k-btn-icon`, `.k-input`, `.k-label`, `.k-toggle`, `.k-card`, `.k-pill`, `.k-alert`, `.k-progress`, `.k-skeleton`, `.k-spinner`, `.k-tabs`, `.k-tab`, `.k-panel`, `.k-toast`, `.k-marquee`, `.k-reveal`
- Utilities: `.st-row`, `.st-spread`, `.st-mini`, `.st-inline`

## Replicate this style in your own project

1. Copy `styles/kit.css`, `styles/site.css`, and `styles/kit.js` into your project (or just `kit.css` + `kit.js`).
2. Set the kit tokens on `:root` or `body` to the values in the token table above.
3. Load this style's fonts (Bebas Neue, Space Grotesk, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F9F0FF` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/y2k.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
