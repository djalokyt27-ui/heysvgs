# Swiss minimal — UI style brief for AI agents

> Slug: `swiss` · Category: **Minimal & Calm** (`minimal`) · Layout design: **Minimal Wide** (`data-design="minimal" data-variant="0"`) · Visual signature: **Manrope / Manrope / JetBrains Mono**, **underline** buttons, **none** surface · Demo product: **grid.** · HeySVGs v3.5

## What this style is

A clean grid-based UI with strong typography, lots of white space, and a single red accent. Bauhaus-inspired.

Tagline: *Grid, type, and one red accent.*

Category: **Minimal & Calm** — Quiet whitespace, hairline borders, restrained palettes and Nordic calm.

Layout design: **Minimal Wide** — Oversized type, hairline lists, generous whitespace and restrained art. Reuse the structure (navigation, hero composition, component arrangement) from `styles/swiss.html` and the shared `styles/designs.css` rules for `data-design="minimal"` so the result is not just a recolour. The style's signature (Manrope display type, underline button treatment, none surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Clear, direct, no fluff. Short sentences.

## When to use it

Use this style for grid.-style products: a clean grid-based ui with strong typography, lots of white space, and a single red accent. bauhaus-inspired. It fits swiss minimal brand directions that want grid, type, and one red accent..

## Typography

- Display: **Manrope** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Manrope** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FFFFFF` |
| surface | `#F7F7F5` |
| ink | `#111111` |
| muted | `#666666` |
| accent | `#E10600` |
| accent2 | `#111111` |
| accent3 | `#999999` |

## Shape, border, shadow

- Radius: `0px`
- Border: `1px solid #111111`
- Shadow: `none`

## Motion

Almost none. 120-180ms underlines and color swaps.

## Design rules (follow these)

- Canvas is pure white. Panels are #F7F7F5 with a 1px black border and no shadow.
- Primary accent is red (#E10600). Everything else is black, white, or grey.
- Use 0px radius and a strict 12-column grid.
- Headlines use Bricolage Grotesque 700 at 48-72px with tight tracking.
- Body is DM Sans 400 at 16px with 1.6 line height.
- Labels are JetBrains Mono uppercase at 11px with wide letter-spacing.

## Avoid

- Rounded corners
- Drop shadows
- Gradients
- Multiple accent colors

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFFFFF` |
| `--k-surface` | `#F7F7F5` |
| `--k-ink` | `#111111` |
| `--k-accent` | `#E10600` |
| `--k-accent-2` | `#111111` |
| `--k-radius` | `0px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/swiss.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Manrope, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFFFFF` and card background as `#F7F7F5`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/swiss.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
