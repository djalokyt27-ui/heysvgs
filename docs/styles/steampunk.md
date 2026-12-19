# Steampunk — UI style brief for AI agents

> Slug: `steampunk` · Category: **Craft & Tactile** (`craft`) · Layout design: **Paper & Craft** (`data-design="craft" data-variant="1"`) · Visual signature: **Fraunces / Libre Franklin / JetBrains Mono**, **stamp** buttons, **paper** surface · Demo product: **AETHERWORKS** · HeySVGs v3.5

## What this style is

An industrial-romantic style with aged brass accents, oxblood leather panels, riveted borders and engraved-looking labels on deep charcoal.

Tagline: *Brass gears, dark leather and victorian labels.*

Category: **Craft & Tactile** — Pottery, letterpress, leather, quilt and handmade material warmth.

Layout design: **Paper & Craft** — Paper sheets, washi tape corners, stamp marks and dashed stitched borders. Reuse the structure (navigation, hero composition, component arrangement) from `styles/steampunk.html` and the shared `styles/designs.css` rules for `data-design="craft"` so the result is not just a recolour. The style's signature (Fraunces display type, stamp button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Theatrical but clear, victorian-industrial. Use mono for plate numbers and specifications.

## When to use it

Use this style for aetherworks-style products: an industrial-romantic style with aged brass accents, oxblood leather panels, riveted borders and engraved-looking labels on deep charcoal. It fits steampunk brand directions that want brass gears, dark leather and victorian labels..

## Typography

- Display: **Fraunces** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Libre Franklin** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#1B1512` |
| surface | `#251C17` |
| ink | `#F3E3C3` |
| muted | `#BBA588` |
| accent | `#D4A24C` |
| accent2 | `#9B2C2C` |
| accent3 | `#6E8B74` |

## Shape, border, shadow

- Radius: `8px`
- Border: `1px solid #6B5232`
- Shadow: `0 10px 26px rgba(0,0,0,0.45), inset 0 1px 0 rgba(212,162,76,0.25)`

## Motion

Purposeful 180–260ms ease-out; gear icons rotate slowly and brass borders glow on hover.

## Design rules (follow these)

- Build on dark charcoal and oxblood with brass as the only bright colour.
- Frame cards with 1px brass borders, corner rivets or double rules.
- Headlines are bold Bricolage with wide tracking; labels are uppercase mono 11px.
- Use warm amber glows rather than cold blue ones.
- Keep body copy cream-coloured at 4.5:1 contrast or better.

## Avoid

- Pastel palettes
- Cool neon cyan
- Rounded 24px pillows
- Comic-sans whimsy

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#1B1512` |
| `--k-surface` | `#251C17` |
| `--k-ink` | `#F3E3C3` |
| `--k-accent` | `#D4A24C` |
| `--k-accent-2` | `#9B2C2C` |
| `--k-radius` | `8px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/steampunk.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fraunces, Libre Franklin, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#1B1512` and card background as `#251C17`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/steampunk.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
