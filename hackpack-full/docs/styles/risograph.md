# Risograph — UI style brief for AI agents

> Slug: `risograph` · Category: **Editorial & Print** (`editorial`) · Layout design: **Editorial Columns** (`data-design="editorial" data-variant="2"`) · Visual signature: **Fraunces / Libre Franklin / Space Mono**, **brutal** buttons, **none** surface · Demo product: **PRESSRUN** · HeySVGs v3.5

## What this style is

Inspired by risograph zines: two spot inks printed slightly off-register on warm stock, grain overlays, halftone dots and chunky hand-set type.

Tagline: *Duotone prints with off-register charm.*

Category: **Editorial & Print** — Magazines, newspapers, journals, catalogs and print-inspired layouts.

Layout design: **Editorial Columns** — Masthead header, ruled hero columns, drop cap and hairline component sheets. Reuse the structure (navigation, hero composition, component arrangement) from `styles/risograph.html` and the shared `styles/designs.css` rules for `data-design="editorial"` so the result is not just a recolour. The style's signature (Fraunces display type, brutal button treatment, none surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Zine-editor energy: direct, witty, print-savvy. Use mono for issue numbers and colophons.

## When to use it

Use this style for pressrun-style products: inspired by risograph zines: two spot inks printed slightly off-register on warm stock, grain overlays, halftone dots and chunky hand-set type. It fits risograph brand directions that want duotone prints with off-register charm..

## Typography

- Display: **Fraunces** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F4EBDD` |
| surface | `#FBF4E8` |
| ink | `#1E1B4B` |
| muted | `#564E73` |
| accent | `#FF4D8D` |
| accent2 | `#2D5BFF` |
| accent3 | `#FFB629` |

## Shape, border, shadow

- Radius: `8px`
- Border: `2px solid #1E1B4B`
- Shadow: `4px 4px 0 #FF4D8D, 8px 8px 0 #2D5BFF`

## Motion

Stepped 140–200ms ease-out; hover shifts elements 2px so the offset colour layers separate.

## Design rules (follow these)

- Print body text in deep indigo ink, never pure black.
- Use pink and blue as overlapping spot inks: offset shadows or duplicate headings with mix-blend-mode: multiply.
- Add a faint grain or halftone texture to large colour fields.
- Keep radii small and borders chunky (2px).
- Let layouts feel slightly rotated or hand-placed, but keep the reading order obvious.

## Avoid

- Smooth corporate gradients
- Glassy blur cards
- Pastel-only palettes
- Hairline grey borders

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F4EBDD` |
| `--k-surface` | `#FBF4E8` |
| `--k-ink` | `#1E1B4B` |
| `--k-accent` | `#FF4D8D` |
| `--k-accent-2` | `#2D5BFF` |
| `--k-radius` | `8px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/risograph.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fraunces, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F4EBDD` and card background as `#FBF4E8`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/risograph.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
