# Bento Box — UI style brief for AI agents

> Slug: `bento` · Category: **SaaS & Dashboard** (`saas`) · Layout design: **SaaS Bento** (`data-design="saas" data-variant="1"`) · Visual signature: **Manrope / Manrope / Space Mono**, **pill** buttons, **dots** surface · Demo product: **TILEKIT** · HeySVGs v3.5

## What this style is

A dashboard-native look built from rounded tiles with generous inner padding, hairline borders and a single vivid accent tile that anchors every grid.

Tagline: *Modular tiles, tidy gaps, one vivid accent.*

Category: **SaaS & Dashboard** — Clean product UIs, analytics dashboards, developer tools and B2B platforms.

Layout design: **SaaS Bento** — Bento metric tiles, product panel hero and asymmetric bento component grid. Reuse the structure (navigation, hero composition, component arrangement) from `styles/bento.html` and the shared `styles/designs.css` rules for `data-design="saas"` so the result is not just a recolour. The style's signature (Manrope display type, pill button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Calm, tidy, specific. Short tile titles, one line of helper copy.

## When to use it

Use this style for tilekit-style products: a dashboard-native look built from rounded tiles with generous inner padding, hairline borders and a single vivid accent tile that anchors every grid. It fits bento box brand directions that want modular tiles, tidy gaps, one vivid accent..

## Typography

- Display: **Manrope** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Manrope** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#F6F5F2` |
| surface | `#FFFFFF` |
| ink | `#18181B` |
| muted | `#5B5B66` |
| accent | `#FF5C38` |
| accent2 | `#18181B` |
| accent3 | `#2F6BFF` |

## Shape, border, shadow

- Radius: `22px`
- Border: `1px solid #E7E4DC`
- Shadow: `0 1px 0 #E7E4DC, 0 12px 28px rgba(24,24,27,0.06)`

## Motion

Quick 180–240ms ease-out. Cards lift 2px on hover; the accent tile gently breathes.

## Design rules (follow these)

- Compose pages from 12-column grids of rounded tiles with 16–20px gaps.
- Use white tiles on a warm grey canvas and reserve the accent for exactly one tile per view.
- Titles are bold Bricolage at 18–28px; metadata sits in 11px uppercase mono.
- Icons live in 36px rounded squares with a pale tint of the tile colour.
- Keep shadows whisper-soft; borders do most of the separation.

## Avoid

- More than one accent tile per grid
- Heavy drop shadows
- Dense full-width tables
- Sharp 0px corners

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F6F5F2` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#18181B` |
| `--k-accent` | `#FF5C38` |
| `--k-accent-2` | `#2F6BFF` |
| `--k-radius` | `22px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/bento.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Manrope, Manrope, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F6F5F2` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/bento.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
