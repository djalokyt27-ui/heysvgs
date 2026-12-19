# Claymorphism — UI style brief for AI agents

> Slug: `clay` · Category: **Futurist & 3D** (`futurist`) · Layout design: **Glass & Spatial** (`data-design="futurist" data-variant="1"`) · Visual signature: **Space Grotesk / Manrope / Space Mono**, **pill** buttons, **mesh** surface · Demo product: **bloom** · HeySVGs v3.5

## What this style is

Thick rounded cards that look molded from clay: double inner highlights, a soft colored drop shadow, big angles, and saturated gradients.

Tagline: *Puffy, rounded, candy-colored 3D shapes.*

Category: **Futurist & 3D** — Glass, chrome, iridescent gradients, spatial UI and next-generation surfaces.

Layout design: **Glass & Spatial** — Floating glass panes, gradient orb stage and bento glasscards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/clay.html` and the shared `styles/designs.css` rules for `data-design="futurist"` so the result is not just a recolour. The style's signature (Space Grotesk display type, pill button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Upbeat and plain. Short lines, one idea per sentence.

## When to use it

Use this style for bloom-style products: thick rounded cards that look molded from clay: double inner highlights, a soft colored drop shadow, big angles, and saturated gradients. It fits claymorphism brand directions that want puffy, rounded, candy-colored 3d shapes..

## Typography

- Display: **Space Grotesk** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Manrope** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#E9E6FF` |
| surface | `#FFFFFF` |
| ink | `#241E5C` |
| muted | `#58548A` |
| accent | `#FF6B4A` |
| accent2 | `#F59E0B` |
| accent3 | `#14B8A6` |

## Shape, border, shadow

- Radius: `32px`
- Border: `none`
- Shadow: `0 10px 0 rgba(36,30,92,0.14), 0 24px 50px rgba(36,30,92,0.18)`

## Motion

Springy 240–360ms cubic-bezier(.34,1.56,.64,1); press to scale(.96), release settles at 1.

## Design rules (follow these)

- Use a soft lavender-to-sky canvas with white or pastel cards at 28–36px radius.
- Clay look = a light inner highlight, a soft inner shadow and a coloured drop shadow below.
- Primary buttons are warm coral with a darker bottom lip; on press the lip collapses 2px.
- Keep body text deep indigo on light clay surfaces for 7:1 contrast.

## Avoid

- Harsh 3px black outlines
- Flat square corners
- Grey-on-grey clay tints

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#E9E6FF` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#241E5C` |
| `--k-accent` | `#FF6B4A` |
| `--k-accent-2` | `#F59E0B` |
| `--k-radius` | `32px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/clay.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Space Grotesk, Manrope, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#E9E6FF` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/clay.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
