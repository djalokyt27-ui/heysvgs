# Memphis pop — UI style brief for AI agents

> Slug: `memphis` · Category: **Bold & Graphic** (`bold`) · Layout design: **Bold Poster** (`data-design="bold" data-variant="1"`) · Visual signature: **Archivo Black / Space Grotesk / JetBrains Mono**, **sticker** buttons, **grid** surface · Demo product: **pop.** · HeySVGs v3.5

## What this style is

A playful UI with bold geometric shapes, squiggly lines, and a saturated palette. Feels like an 80s poster.

Tagline: *Bright shapes, squiggles, and bold color.*

Category: **Bold & Graphic** — Color blocking, posters, manifestos, giant type and high-energy brand sites.

Layout design: **Bold Poster** — Poster typography, color blocks, thick rules and asymmetric mosaic cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/memphis.html` and the shared `styles/designs.css` rules for `data-design="bold"` so the result is not just a recolour. The style's signature (Archivo Black display type, sticker button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Loud, fun, direct. Short lines. Exclamation marks allowed.

## When to use it

Use this style for pop.-style products: a playful ui with bold geometric shapes, squiggly lines, and a saturated palette. feels like an 80s poster. It fits memphis pop brand directions that want bright shapes, squiggles, and bold color..

## Typography

- Display: **Archivo Black** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Space Grotesk** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FFF7E6` |
| surface | `#FFFFFF` |
| ink | `#1A1A1A` |
| muted | `#5A5A5A` |
| accent | `#FF5C5C` |
| accent2 | `#4F7CFF` |
| accent3 | `#FFD400` |

## Shape, border, shadow

- Radius: `12px`
- Border: `3px solid #1A1A1A`
- Shadow: `6px 6px 0 #1A1A1A`

## Motion

Snappy and playful: 120-180ms jumps, color swaps, small rotations.

## Design rules (follow these)

- Background is warm cream (#FFF7E6). Cards are white with a 3px black border and a hard shadow.
- Primary accent is red (#FF5C5C), secondary is blue (#4F7CFF), tertiary is yellow (#FFD400).
- Use 12px radius and bold 3px borders. Add squiggly underlines on headings.
- Headlines use Bricolage Grotesque 800 at 48-72px with tight tracking.
- Body is DM Sans 500 at 16px.
- Add geometric shapes (circles, triangles) in section corners at 20-40% opacity.

## Avoid

- Soft shadows
- Muted colors
- Thin 1px borders
- Long smooth eases

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF7E6` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#1A1A1A` |
| `--k-accent` | `#FF5C5C` |
| `--k-accent-2` | `#4F7CFF` |
| `--k-radius` | `12px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/memphis.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Archivo Black, Space Grotesk, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF7E6` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/memphis.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
