# Candy — UI style brief for AI agents

> Slug: `candy` · Category: **Playful & Cute** (`playful`) · Layout design: **Playful Stickers** (`data-design="playful" data-variant="0"`) · Visual signature: **Baloo 2 / DM Sans / Space Mono**, **sticker** buttons, **dots** surface · Demo product: **candy** · HeySVGs v3.5

## What this style is

A candy-colored UI with bright accents and round shapes.

Tagline: *Bright pinks, yellows, and round joy.*

Category: **Playful & Cute** — Candy colours, rounded shapes, toys, comics and friendly consumer apps.

Layout design: **Playful Stickers** — Bubble navigation, tilted sticker cards, blob art and bouncy layouts. Reuse the structure (navigation, hero composition, component arrangement) from `styles/candy.html` and the shared `styles/designs.css` rules for `data-design="playful"` so the result is not just a recolour. The style's signature (Baloo 2 display type, sticker button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Sweet, cheerful, sugary. Short upbeat lines.

## When to use it

Use this style for candy-style products: a candy-colored ui with bright accents and round shapes. It fits candy brand directions that want bright pinks, yellows, and round joy..

## Typography

- Display: **Baloo 2** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#FFF0F6` |
| surface | `#FFFFFF` |
| ink | `#471332` |
| muted | `#83456A` |
| accent | `#EC4899` |
| accent2 | `#F59E0B` |
| accent3 | `#38BDF8` |

## Shape, border, shadow

- Radius: `24px`
- Border: `1px solid #FBCFE8`
- Shadow: `0 16px 36px rgba(236,72,153,0.16)`

## Motion

Bouncy 260–360ms cubic-bezier(.34,1.56,.64,1); badges wiggle and sparkle on hover.

## Design rules (follow these)

- Use strawberry pink as the hero colour with vanilla white cards and sprinkle accents.
- Round everything generously (20–28px) and keep buttons plump.
- Keep body text dark berry for contrast; never white text on pale pink.
- Add small lollipop or sprinkle motifs at low density.

## Avoid

- Muted corporate blues
- Sharp corners
- Dense tables

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF0F6` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#471332` |
| `--k-accent` | `#EC4899` |
| `--k-accent-2` | `#F59E0B` |
| `--k-radius` | `24px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/candy.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Baloo 2, DM Sans, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF0F6` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/candy.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
