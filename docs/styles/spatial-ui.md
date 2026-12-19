# Spatial UI — UI style brief for AI agents

> Slug: `spatial-ui` · Category: **Futurist & 3D** (`futurist`) · Layout design: **Glass & Spatial** (`data-design="futurist" data-variant="1"`) · Visual signature: **Manrope / Manrope / JetBrains Mono**, **glass** buttons, **grid** surface · Demo product: **SPATIAL** · HeySVGs v3.5

## What this style is

Floating spatial cards with soft blue-violet depth. Next-generation interfaces built from glass, chrome, iridescent gradients, soft 3D and spatial layers.

Tagline: *Floating spatial cards with soft blue-violet depth.*

Category: **Futurist & 3D** — Glass, chrome, iridescent gradients, spatial UI and next-generation surfaces.

Layout design: **Glass & Spatial** — Floating glass panes, gradient orb stage and bento glasscards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/spatial-ui.html` and the shared `styles/designs.css` rules for `data-design="futurist"` so the result is not just a recolour. The style's signature (Manrope display type, glass button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Polished, visual, optimistic. Crisp labels, declarative headlines.

## When to use it

Use this style for spatial-style products: floating spatial cards with soft blue-violet depth. next-generation interfaces built from glass, chrome, iridescent gradients, soft 3d and spatial layers. It fits spatial ui brand directions that want floating spatial cards with soft blue-violet depth..

## Typography

- Display: **Manrope** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#EFF3FA` |
| surface | `#FFFFFF` |
| ink | `#0F1A2B` |
| muted | `#646c7a` |
| accent | `#2563EB` |
| accent2 | `#7C3AED` |
| accent3 | `#06B6D4` |

## Shape, border, shadow

- Radius: `28px`
- Border: `1px solid #d0d5dd`
- Shadow: `0 18px 42px #c2c8d133`

## Motion

Fluid 300–450ms cubic-bezier(0.22,1,0.36,1); slow gradient drift and floating cards.

## Design rules (follow these)

- Layer translucent panels, soft inner highlights and 1px light borders.
- Use iridescent or chrome gradients only on primary surfaces and key numbers.
- Round heavily (20–28px) and let shapes overlap slightly.
- Keep text near-black or near-white for contrast over light or dark glass.

## Avoid

- Flat beige backgrounds
- Heavy black shadows
- Sharp 90° corners

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#EFF3FA` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#0F1A2B` |
| `--k-accent` | `#2563EB` |
| `--k-accent-2` | `#7C3AED` |
| `--k-radius` | `28px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/spatial-ui.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Manrope, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#EFF3FA` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/spatial-ui.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
