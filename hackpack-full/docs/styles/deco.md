# Art Deco — UI style brief for AI agents

> Slug: `deco` · Category: **Luxury & Fashion** (`luxury`) · Layout design: **Lookbook** (`data-design="luxury" data-variant="2"`) · Visual signature: **DM Serif Display / Manrope / JetBrains Mono**, **editorial** buttons, **grain** surface · Demo product: **MAISON OR** · HeySVGs v3.5

## What this style is

A glamorous 1920s art-deco style: emerald and onyx fields, gold fan and sunburst motifs, symmetrical frames and high-contrast display typography.

Tagline: *Gold geometry, deep emerald and black-tie elegance.*

Category: **Luxury & Fashion** — Premium dark palettes, gold accents, fashion and boutique brands.

Layout design: **Lookbook** — Centered wordmark, oversized display type, framed lookbook art and alternating cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/deco.html` and the shared `styles/designs.css` rules for `data-design="luxury"` so the result is not just a recolour. The style's signature (DM Serif Display display type, editorial button treatment, grain surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Refined, assured, slightly dramatic. Mono for dates, dress codes and seating notes.

## When to use it

Use this style for maison or-style products: a glamorous 1920s art-deco style: emerald and onyx fields, gold fan and sunburst motifs, symmetrical frames and high-contrast display typography. It fits art deco brand directions that want gold geometry, deep emerald and black-tie elegance..

## Typography

- Display: **DM Serif Display** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#0E1A17` |
| surface | `#132420` |
| ink | `#F7EFD9` |
| muted | `#BFB393` |
| accent | `#D9B45B` |
| accent2 | `#1F6F5C` |
| accent3 | `#F3D9A4` |

## Shape, border, shadow

- Radius: `4px`
- Border: `1px solid #D9B45B`
- Shadow: `0 16px 40px rgba(0,0,0,0.4)`

## Motion

Elegant 300–400ms ease-out reveals; gold lines draw in and sunbursts fade up.

## Design rules (follow these)

- Use deep emerald or onyx backgrounds with champagne ink and brushed gold accents.
- Frame hero sections with symmetrical double rules or stepped fan motifs.
- Headlines are large, wide-tracked Bricolage; body copy stays light and airy.
- Buttons are rectangular with a 1px gold outline and a subtle gold fill on hover.
- Keep layouts centred and symmetrical; avoid casual tilted stickers.

## Avoid

- Neon colours
- Playful rounded blobs
- Asymmetrical collage
- Bright white backgrounds

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0E1A17` |
| `--k-surface` | `#132420` |
| `--k-ink` | `#F7EFD9` |
| `--k-accent` | `#D9B45B` |
| `--k-accent-2` | `#1F6F5C` |
| `--k-radius` | `4px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/deco.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (DM Serif Display, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#0E1A17` and card background as `#132420`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/deco.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
