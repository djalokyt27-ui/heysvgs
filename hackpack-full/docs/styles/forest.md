# Forest green — UI style brief for AI agents

> Slug: `forest` · Category: **Nature & Organic** (`nature`) · Layout design: **Organic Nature** (`data-design="nature" data-variant="2"`) · Visual signature: **Libre Baskerville / DM Sans / Space Mono**, **soft** buttons, **mesh** surface · Demo product: **forest** · HeySVGs v3.5

## What this style is

A nature-inspired UI with forest greens and cream paper.

Tagline: *Deep greens, paper cream, natural calm.*

Category: **Nature & Organic** — Forests, oceans, deserts, gardens and earthy organic palettes.

Layout design: **Organic Nature** — Arched art, wavy dividers, soft overlapping rows and organic card shapes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/forest.html` and the shared `styles/designs.css` rules for `data-design="nature"` so the result is not just a recolour. The style's signature (Libre Baskerville display type, soft button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Grounded, calm, encouraging. Simple words, steady rhythm.

## When to use it

Use this style for forest-style products: a nature-inspired ui with forest greens and cream paper. It fits forest green brand directions that want deep greens, paper cream, natural calm..

## Typography

- Display: **Libre Baskerville** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **DM Sans** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#ECF3EC` |
| surface | `#FFFFFF` |
| ink | `#13251A` |
| muted | `#4E6455` |
| accent | `#15803D` |
| accent2 | `#65A30D` |
| accent3 | `#CA8A04` |

## Shape, border, shadow

- Radius: `18px`
- Border: `1px solid #CFE0D2`
- Shadow: `0 14px 32px rgba(19,37,26,0.10)`

## Motion

Gentle 280–400ms ease-in-out; leaves and cards drift 3px.

## Design rules (follow these)

- Use layered greens (pine, moss, sage) with warm cream surfaces.
- Choose 16–20px radii and soft leaf-like blobs behind key sections.
- Use forest green for primary actions and ochre for small highlights.
- Keep labels spaced uppercase mono and body copy relaxed.

## Avoid

- Neon greens
- Harsh pure white + black contrast everywhere
- Glassy blur panels

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#ECF3EC` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#13251A` |
| `--k-accent` | `#15803D` |
| `--k-accent-2` | `#65A30D` |
| `--k-radius` | `18px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/forest.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Libre Baskerville, DM Sans, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#ECF3EC` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/forest.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
