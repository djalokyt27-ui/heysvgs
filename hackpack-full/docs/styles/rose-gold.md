# Rose gold — UI style brief for AI agents

> Slug: `rose-gold` · Category: **Luxury & Fashion** (`luxury`) · Layout design: **Lookbook** (`data-design="luxury" data-variant="1"`) · Visual signature: **Playfair Display / Libre Franklin / Space Mono**, **underline** buttons, **paper** surface · Demo product: **rosegold** · HeySVGs v3.5

## What this style is

A rose-gold UI with soft pink and warm gold.

Tagline: *Soft rose and warm gold luxury.*

Category: **Luxury & Fashion** — Premium dark palettes, gold accents, fashion and boutique brands.

Layout design: **Lookbook** — Centered wordmark, oversized display type, framed lookbook art and alternating cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/rose-gold.html` and the shared `styles/designs.css` rules for `data-design="luxury"` so the result is not just a recolour. The style's signature (Playfair Display display type, underline button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Refined, warm, intimate. Precise nouns, gentle confidence.

## When to use it

Use this style for rosegold-style products: a rose-gold ui with soft pink and warm gold. It fits rose gold brand directions that want soft rose and warm gold luxury..

## Typography

- Display: **Playfair Display** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Libre Franklin** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FFF3F0` |
| surface | `#FFFFFF` |
| ink | `#341018` |
| muted | `#7E4A55` |
| accent | `#BE123C` |
| accent2 | `#C08A52` |
| accent3 | `#F472B6` |

## Shape, border, shadow

- Radius: `18px`
- Border: `1px solid #F3D2C8`
- Shadow: `0 16px 36px rgba(190,18,60,0.12)`

## Motion

Elegant 300–400ms ease-out; gold lines draw in and cards float up.

## Design rules (follow these)

- Combine blush and pearl surfaces with wine-red primary actions and champagne-gold details.
- Keep radii moderate (16–20px) and borders hairline.
- Use wide-tracked uppercase labels for section names.
- Never use gold for body text — only for rules, icons and highlights.

## Avoid

- Neon colours
- Harsh black backgrounds
- Chunky brutalist borders

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF3F0` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#341018` |
| `--k-accent` | `#BE123C` |
| `--k-accent-2` | `#C08A52` |
| `--k-radius` | `18px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/rose-gold.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Playfair Display, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF3F0` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/rose-gold.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
