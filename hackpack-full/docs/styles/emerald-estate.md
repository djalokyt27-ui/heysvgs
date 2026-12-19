# Emerald Estate — UI style brief for AI agents

> Slug: `emerald-estate` · Category: **Luxury & Fashion** (`luxury`) · Layout design: **Lookbook** (`data-design="luxury" data-variant="0"`) · Visual signature: **Playfair Display / Libre Franklin / Space Mono**, **underline** buttons, **paper** surface · Demo product: **EMERALD** · HeySVGs v3.5

## What this style is

Heritage green, brass accents and cream typography. Premium, restrained interfaces for fashion, hospitality and boutique brands where every detail signals craft.

Tagline: *Heritage green, brass accents and cream typography.*

Category: **Luxury & Fashion** — Premium dark palettes, gold accents, fashion and boutique brands.

Layout design: **Lookbook** — Centered wordmark, oversized display type, framed lookbook art and alternating cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/emerald-estate.html` and the shared `styles/designs.css` rules for `data-design="luxury"` so the result is not just a recolour. The style's signature (Playfair Display display type, underline button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Assured, refined, understated. Few words, well chosen.

## When to use it

Use this style for emerald-style products: heritage green, brass accents and cream typography. premium, restrained interfaces for fashion, hospitality and boutique brands where every detail signals craft. It fits emerald estate brand directions that want heritage green, brass accents and cream typography..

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
| bg | `#0B1F1A` |
| surface | `#122B24` |
| ink | `#F1F5E8` |
| muted | `#a3aca2` |
| accent | `#C9A227` |
| accent2 | `#2E8B6E` |
| accent3 | `#E5D3A1` |

## Shape, border, shadow

- Radius: `6px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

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
| `--k-bg` | `#0B1F1A` |
| `--k-surface` | `#122B24` |
| `--k-ink` | `#F1F5E8` |
| `--k-accent` | `#C9A227` |
| `--k-accent-2` | `#2E8B6E` |
| `--k-radius` | `6px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/emerald-estate.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#0B1F1A` and card background as `#122B24`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/emerald-estate.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
