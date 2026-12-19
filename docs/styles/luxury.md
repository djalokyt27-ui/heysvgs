# Luxury minimal — UI style brief for AI agents

> Slug: `luxury` · Category: **Luxury & Fashion** (`luxury`) · Layout design: **Lookbook** (`data-design="luxury" data-variant="0"`) · Visual signature: **Cormorant Garamond / Manrope / Space Mono**, **lux** buttons, **none** surface · Demo product: **maison** · HeySVGs v3.5

## What this style is

A high-end UI with black surfaces, gold accents, generous white space, and restrained motion. Feels like a premium brand.

Tagline: *Black, gold, and quiet space.*

Category: **Luxury & Fashion** — Premium dark palettes, gold accents, fashion and boutique brands.

Layout design: **Lookbook** — Centered wordmark, oversized display type, framed lookbook art and alternating cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/luxury.html` and the shared `styles/designs.css` rules for `data-design="luxury"` so the result is not just a recolour. The style's signature (Cormorant Garamond display type, lux button treatment, none surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Quiet, precise, confident. Short sentences. No hype.

## When to use it

Use this style for maison-style products: a high-end ui with black surfaces, gold accents, generous white space, and restrained motion. feels like a premium brand. It fits luxury minimal brand directions that want black, gold, and quiet space..

## Typography

- Display: **Cormorant Garamond** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#0A0A0A` |
| surface | `#141414` |
| ink | `#F5F1E8` |
| muted | `#9A9488` |
| accent | `#C9A227` |
| accent2 | `#F5F1E8` |
| accent3 | `#7A6F5C` |

## Shape, border, shadow

- Radius: `0px`
- Border: `1px solid rgba(201,162,39,0.35)`
- Shadow: `none`

## Motion

Almost none. 160-220ms fades and underlines. No bounce.

## Design rules (follow these)

- Canvas is #0A0A0A. Panels are #141414 with a thin gold border and no shadow.
- Primary accent is gold (#C9A227). Secondary is ivory (#F5F1E8). Avoid bright colors.
- Use 0px radius, hairline borders, and generous spacing (96-140px sections).
- Headlines use Bricolage Grotesque 700 at 48-80px with tight tracking.
- Body is DM Sans 400 at 17px with 1.6 line height.
- Labels are JetBrains Mono uppercase at 11px with wide letter-spacing.

## Avoid

- Bright neon
- Rounded 24px cards
- Drop shadows
- Gradients

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0A0A0A` |
| `--k-surface` | `#141414` |
| `--k-ink` | `#F5F1E8` |
| `--k-accent` | `#C9A227` |
| `--k-accent-2` | `#F5F1E8` |
| `--k-radius` | `0px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/luxury.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Cormorant Garamond, Manrope, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#0A0A0A` and card background as `#141414`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/luxury.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
