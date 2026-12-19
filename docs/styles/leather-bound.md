# Leather Bound — UI style brief for AI agents

> Slug: `leather-bound` · Category: **Craft & Tactile** (`craft`) · Layout design: **Paper & Craft** (`data-design="craft" data-variant="1"`) · Visual signature: **Libre Baskerville / Space Grotesk / Space Mono**, **organic** buttons, **grain** surface · Demo product: **LEATHER** · HeySVGs v3.5

## What this style is

Dark leather, tan stitching and brass corners. Tactile, handmade-looking interfaces that celebrate material warmth and print or workshop craft.

Tagline: *Dark leather, tan stitching and brass corners.*

Category: **Craft & Tactile** — Pottery, letterpress, leather, quilt and handmade material warmth.

Layout design: **Paper & Craft** — Paper sheets, washi tape corners, stamp marks and dashed stitched borders. Reuse the structure (navigation, hero composition, component arrangement) from `styles/leather-bound.html` and the shared `styles/designs.css` rules for `data-design="craft"` so the result is not just a recolour. The style's signature (Libre Baskerville display type, organic button treatment, grain surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Crafted, specific, a little poetic. Concrete nouns over hype.

## When to use it

Use this style for leather-style products: dark leather, tan stitching and brass corners. tactile, handmade-looking interfaces that celebrate material warmth and print or workshop craft. It fits leather bound brand directions that want dark leather, tan stitching and brass corners..

## Typography

- Display: **Libre Baskerville** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#211713` |
| surface | `#2E211A` |
| ink | `#F5E7CF` |
| muted | `#ada08f` |
| accent | `#D9A05B` |
| accent2 | `#9B2C2C` |
| accent3 | `#6E8B74` |

## Shape, border, shadow

- Radius: `10px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

## Motion

Short mechanical 120–200ms transitions; buttons press down 2px.

## Design rules (follow these)

- Use warm paper, clay, leather or wood tones with visible texture hints.
- Give buttons a physical lower lip or stitched border that responds on press.
- Keep radii modest (8–20px) and shapes slightly irregular where fitting.
- Use small uppercase mono labels for plate numbers, specs or colophons.

## Avoid

- Glassy blur panels
- Neon gradients
- Cold pure-white backgrounds

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#211713` |
| `--k-surface` | `#2E211A` |
| `--k-ink` | `#F5E7CF` |
| `--k-accent` | `#D9A05B` |
| `--k-accent-2` | `#9B2C2C` |
| `--k-radius` | `10px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/leather-bound.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Libre Baskerville, Space Grotesk, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#211713` and card background as `#2E211A`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/leather-bound.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
