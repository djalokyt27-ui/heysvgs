# Pastel pop — UI style brief for AI agents

> Slug: `pastel-pop` · Category: **Playful & Cute** (`playful`) · Layout design: **Playful Stickers** (`data-design="playful" data-variant="2"`) · Visual signature: **Bricolage Grotesque / Fredoka / Space Mono**, **sticker** buttons, **stripes** surface · Demo product: **pastelpop** · HeySVGs v3.5

## What this style is

A pastel UI with soft backgrounds and bright accent buttons.

Tagline: *Soft pastels with punchy accents.*

Category: **Playful & Cute** — Candy colours, rounded shapes, toys, comics and friendly consumer apps.

Layout design: **Playful Stickers** — Bubble navigation, tilted sticker cards, blob art and bouncy layouts. Reuse the structure (navigation, hero composition, component arrangement) from `styles/pastel-pop.html` and the shared `styles/designs.css` rules for `data-design="playful"` so the result is not just a recolour. The style's signature (Bricolage Grotesque display type, sticker button treatment, stripes surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Bright, witty, energetic. Short headlines, playful labels.

## When to use it

Use this style for pastelpop-style products: a pastel ui with soft backgrounds and bright accent buttons. It fits pastel pop brand directions that want soft pastels with punchy accents..

## Typography

- Display: **Bricolage Grotesque** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#FFF6FB` |
| surface | `#FFFFFF` |
| ink | `#3B1240` |
| muted | `#75527C` |
| accent | `#EC4899` |
| accent2 | `#8B5CF6` |
| accent3 | `#22D3EE` |

## Shape, border, shadow

- Radius: `20px`
- Border: `1px solid #FBD5EA`
- Shadow: `0 16px 36px rgba(236,72,153,0.13)`

## Motion

Bouncy 240–340ms ease-out; chips pop 6% and stickers wiggle.

## Design rules (follow these)

- Use pale pink, mint and lilac surfaces with one punchy magenta accent.
- Round cards 18–24px and keep buttons pill-shaped and chunky.
- Set type in deep plum, never light grey on pastel.
- Add small sticker-like pills or sparkles sparingly.

## Avoid

- Muddy desaturated pastels
- Tiny 11px body text
- Heavy black outlines

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF6FB` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#3B1240` |
| `--k-accent` | `#EC4899` |
| `--k-accent-2` | `#8B5CF6` |
| `--k-radius` | `20px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/pastel-pop.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Bricolage Grotesque, Fredoka, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF6FB` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/pastel-pop.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
