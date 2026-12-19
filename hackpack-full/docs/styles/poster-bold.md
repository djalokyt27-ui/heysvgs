# Poster Bold — UI style brief for AI agents

> Slug: `poster-bold` · Category: **Bold & Graphic** (`bold`) · Layout design: **Bold Poster** (`data-design="bold" data-variant="2"`) · Visual signature: **Anton / Space Grotesk / Space Mono**, **brutal** buttons, **stripes** surface · Demo product: **POSTER** · HeySVGs v3.5

## What this style is

Huge type, warm paper and red-black poster contrast. High-energy graphic interfaces built on color blocking, poster typography and unapologetic contrast.

Tagline: *Huge type, warm paper and red-black poster contrast.*

Category: **Bold & Graphic** — Color blocking, posters, manifestos, giant type and high-energy brand sites.

Layout design: **Bold Poster** — Poster typography, color blocks, thick rules and asymmetric mosaic cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/poster-bold.html` and the shared `styles/designs.css` rules for `data-design="bold"` so the result is not just a recolour. The style's signature (Anton display type, brutal button treatment, stripes surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Declarative, energetic, manifesto-like. Short sentences.

## When to use it

Use this style for poster-style products: huge type, warm paper and red-black poster contrast. high-energy graphic interfaces built on color blocking, poster typography and unapologetic contrast. It fits poster bold brand directions that want huge type, warm paper and red-black poster contrast..

## Typography

- Display: **Anton** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Space Grotesk** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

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
| ink | `#111111` |
| muted | `#6b6862` |
| accent | `#FF3B30` |
| accent2 | `#111111` |
| accent3 | `#FFCC00` |

## Shape, border, shadow

- Radius: `6px`
- Border: `1px solid #ded7c8`
- Shadow: `0 18px 42px #cfc9bb33`

## Motion

Snappy 180–260ms ease-out; blocks wipe in and shapes rotate 90° on hover.

## Design rules (follow these)

- Use 2–3 vivid colors with hard edges and confident scale contrast.
- Set giant display headlines (48–96px) with tight tracking.
- Use solid fills and offset shadows instead of blurs and gradients.
- Keep reading copy simple and small; let the big shapes lead.

## Avoid

- Pastel-only palettes
- Tiny timid buttons
- Soft blurred shadows

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF7E6` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#111111` |
| `--k-accent` | `#FF3B30` |
| `--k-accent-2` | `#111111` |
| `--k-radius` | `6px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/poster-bold.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Anton, Space Grotesk, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF7E6` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/poster-bold.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
