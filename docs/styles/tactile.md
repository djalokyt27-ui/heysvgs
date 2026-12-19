# Soft Tactile — UI style brief for AI agents

> Slug: `tactile` · Category: **Craft & Tactile** (`craft`) · Layout design: **Paper & Craft** (`data-design="craft" data-variant="0"`) · Visual signature: **Cormorant Garamond / Libre Franklin / Space Mono**, **editorial** buttons, **dots** surface · Demo product: **KNOBS** · HeySVGs v3.5

## What this style is

A skeuomorphic style that borrows the satisfying depth of physical switches, embossed labels and paper cards without becoming a museum piece.

Tagline: *Real-world depth: keys, paper and stitched edges.*

Category: **Craft & Tactile** — Pottery, letterpress, leather, quilt and handmade material warmth.

Layout design: **Paper & Craft** — Paper sheets, washi tape corners, stamp marks and dashed stitched borders. Reuse the structure (navigation, hero composition, component arrangement) from `styles/tactile.html` and the shared `styles/designs.css` rules for `data-design="craft"` so the result is not just a recolour. The style's signature (Cormorant Garamond display type, editorial button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Grounded, precise, quietly confident. Concrete nouns, no hype.

## When to use it

Use this style for knobs-style products: a skeuomorphic style that borrows the satisfying depth of physical switches, embossed labels and paper cards without becoming a museum piece. It fits soft tactile brand directions that want real-world depth: keys, paper and stitched edges..

## Typography

- Display: **Cormorant Garamond** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#EDE7DD` |
| surface | `#F7F2E9` |
| ink | `#2A241D` |
| muted | `#6B6156` |
| accent | `#E2562B` |
| accent2 | `#2F6F5E` |
| accent3 | `#D9A441` |

## Shape, border, shadow

- Radius: `12px`
- Border: `1px solid #D5CCBE`
- Shadow: `0 2px 0 #CFC4B4, 0 10px 22px rgba(42,36,29,0.14), inset 0 1px 0 rgba(255,255,255,0.8)`

## Motion

Short mechanical 120–160ms transitions; buttons travel down 2px and lose their lower lip when pressed.

## Design rules (follow these)

- Give buttons a visible lower lip (a darker bottom border or 0 2px 0 shadow) that collapses on press.
- Use warm paper neutrals with one orange accent and one deep green secondary.
- Recess displays and inputs with an inset top shadow; raise cards with a light top highlight.
- Use small, honest radii (10–14px) and stitched or dashed separators.
- Keep type crisp and readable; tactile effects must never cost contrast.

## Avoid

- Neon gradients
- Flat borderless cards
- Glassmorphism
- Overdone leather textures

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#EDE7DD` |
| `--k-surface` | `#F7F2E9` |
| `--k-ink` | `#2A241D` |
| `--k-accent` | `#E2562B` |
| `--k-accent-2` | `#2F6F5E` |
| `--k-radius` | `12px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/tactile.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Cormorant Garamond, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#EDE7DD` and card background as `#F7F2E9`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/tactile.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
