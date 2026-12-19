# Pearl Minimal — UI style brief for AI agents

> Slug: `pearl-minimal` · Category: **Luxury & Fashion** (`luxury`) · Layout design: **Lookbook** (`data-design="luxury" data-variant="1"`) · Visual signature: **DM Serif Display / Manrope / JetBrains Mono**, **editorial** buttons, **grain** surface · Demo product: **PEARL** · HeySVGs v3.5

## What this style is

Warm pearls, taupe and soft gold details. Premium, restrained interfaces for fashion, hospitality and boutique brands where every detail signals craft.

Tagline: *Warm pearls, taupe and soft gold details.*

Category: **Luxury & Fashion** — Premium dark palettes, gold accents, fashion and boutique brands.

Layout design: **Lookbook** — Centered wordmark, oversized display type, framed lookbook art and alternating cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/pearl-minimal.html` and the shared `styles/designs.css` rules for `data-design="luxury"` so the result is not just a recolour. The style's signature (DM Serif Display display type, editorial button treatment, grain surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Assured, refined, understated. Few words, well chosen.

## When to use it

Use this style for pearl-style products: warm pearls, taupe and soft gold details. premium, restrained interfaces for fashion, hospitality and boutique brands where every detail signals craft. It fits pearl minimal brand directions that want warm pearls, taupe and soft gold details..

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
| bg | `#F7F5F2` |
| surface | `#FFFFFF` |
| ink | `#23201C` |
| muted | `#74716d` |
| accent | `#8C7B6B` |
| accent2 | `#3F3A34` |
| accent3 | `#C7A76C` |

## Shape, border, shadow

- Radius: `18px`
- Border: `1px solid #d9d7d4`
- Shadow: `0 18px 42px #cdcac733`

## Motion

Slow 320–450ms ease-out reveals; gold hairlines draw in and images fade up.

## Design rules (follow these)

- Keep palettes to two neutrals plus one metallic or jewel accent.
- Use generous whitespace, wide letter-spacing on labels and thin rules.
- Keep buttons rectangular or only slightly rounded, with understated hover states.
- Use high-contrast serif-free display type or wide-tracked caps for eyebrow labels.

## Avoid

- Playful stickers
- Bright rainbow gradients
- Heavy drop shadows

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F7F5F2` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#23201C` |
| `--k-accent` | `#8C7B6B` |
| `--k-accent-2` | `#3F3A34` |
| `--k-radius` | `18px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/pearl-minimal.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#F7F5F2` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/pearl-minimal.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
