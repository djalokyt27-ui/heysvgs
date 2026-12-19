# Jellybean — UI style brief for AI agents

> Slug: `jellybean` · Category: **Playful & Cute** (`playful`) · Layout design: **Playful Stickers** (`data-design="playful" data-variant="0"`) · Visual signature: **Fredoka / DM Sans / JetBrains Mono**, **orb** buttons, **confetti** surface · Demo product: **JELLYBEAN** · HeySVGs v3.5

## What this style is

Lilac marshmallow surfaces with jelly-bright buttons. Friendly consumer interfaces built from rounded shapes, candy colours and cheerful micro-motion.

Tagline: *Lilac marshmallow surfaces with jelly-bright buttons.*

Category: **Playful & Cute** — Candy colours, rounded shapes, toys, comics and friendly consumer apps.

Layout design: **Playful Stickers** — Bubble navigation, tilted sticker cards, blob art and bouncy layouts. Reuse the structure (navigation, hero composition, component arrangement) from `styles/jellybean.html` and the shared `styles/designs.css` rules for `data-design="playful"` so the result is not just a recolour. The style's signature (Fredoka display type, orb button treatment, confetti surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Warm, upbeat, encouraging. Short sentences with playful verbs.

## When to use it

Use this style for jellybean-style products: lilac marshmallow surfaces with jelly-bright buttons. friendly consumer interfaces built from rounded shapes, candy colours and cheerful micro-motion. It fits jellybean brand directions that want lilac marshmallow surfaces with jelly-bright buttons..

## Typography

- Display: **Fredoka** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **DM Sans** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#F5F0FF` |
| surface | `#FFFFFF` |
| ink | `#2A1B4A` |
| muted | `#776c8f` |
| accent | `#7C3AED` |
| accent2 | `#F472B6` |
| accent3 | `#34D399` |

## Shape, border, shadow

- Radius: `28px`
- Border: `1px solid #d9d2e6`
- Shadow: `0 18px 42px #ccc5db33`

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
| `--k-bg` | `#F5F0FF` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#2A1B4A` |
| `--k-accent` | `#7C3AED` |
| `--k-accent-2` | `#F472B6` |
| `--k-radius` | `28px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/jellybean.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fredoka, DM Sans, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F5F0FF` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/jellybean.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
