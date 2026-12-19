# Doodle Club — UI style brief for AI agents

> Slug: `doodle-club` · Category: **Playful & Cute** (`playful`) · Layout design: **Playful Stickers** (`data-design="playful" data-variant="2"`) · Visual signature: **Baloo 2 / Fredoka / Space Mono**, **sticker** buttons, **dots** surface · Demo product: **DOODLE** · HeySVGs v3.5

## What this style is

Marker-bright accents and hand-drawn friendly shapes. Friendly consumer interfaces built from rounded shapes, candy colours and cheerful micro-motion.

Tagline: *Marker-bright accents and hand-drawn friendly shapes.*

Category: **Playful & Cute** — Candy colours, rounded shapes, toys, comics and friendly consumer apps.

Layout design: **Playful Stickers** — Bubble navigation, tilted sticker cards, blob art and bouncy layouts. Reuse the structure (navigation, hero composition, component arrangement) from `styles/doodle-club.html` and the shared `styles/designs.css` rules for `data-design="playful"` so the result is not just a recolour. The style's signature (Baloo 2 display type, sticker button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Warm, upbeat, encouraging. Short sentences with playful verbs.

## When to use it

Use this style for doodle-style products: marker-bright accents and hand-drawn friendly shapes. friendly consumer interfaces built from rounded shapes, candy colours and cheerful micro-motion. It fits doodle club brand directions that want marker-bright accents and hand-drawn friendly shapes..

## Typography

- Display: **Baloo 2** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Fredoka** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FFFDF5` |
| surface | `#FFFFFF` |
| ink | `#1B1B1B` |
| muted | `#72716e` |
| accent | `#FF5C38` |
| accent2 | `#2F6BFF` |
| accent3 | `#FFD23F` |

## Shape, border, shadow

- Radius: `18px`
- Border: `1px solid #dfddd6`
- Shadow: `0 18px 42px #d1d0c933`

## Motion

Bouncy 260–380ms cubic-bezier(0.34,1.56,0.64,1); icons wiggle on hover.

## Design rules (follow these)

- Use large radii (20–28px), rounded display headings and bouncy icon motion.
- Limit the palette to two bright accents plus one supporting pastel.
- Make buttons chunky and easy to tap, with clear pressed states.
- Keep contrast accessible: dark ink on light pastels, never white on yellow.

## Avoid

- Harsh pure black backgrounds
- Tiny 11px body text
- Dense enterprise tables

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFFDF5` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#1B1B1B` |
| `--k-accent` | `#FF5C38` |
| `--k-accent-2` | `#2F6BFF` |
| `--k-radius` | `18px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/doodle-club.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Baloo 2, Fredoka, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFFDF5` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/doodle-club.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
