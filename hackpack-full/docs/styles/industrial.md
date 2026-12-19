# Industrial — UI style brief for AI agents

> Slug: `industrial` · Category: **Craft & Tactile** (`craft`) · Layout design: **Paper & Craft** (`data-design="craft" data-variant="1"`) · Visual signature: **DM Serif Display / Manrope / JetBrains Mono**, **brutal** buttons, **grid** surface · Demo product: **industrial** · HeySVGs v3.5

## What this style is

A utilitarian UI with steel greys and square corners.

Tagline: *Steel grey, bolts, and hard edges.*

Category: **Craft & Tactile** — Pottery, letterpress, leather, quilt and handmade material warmth.

Layout design: **Paper & Craft** — Paper sheets, washi tape corners, stamp marks and dashed stitched borders. Reuse the structure (navigation, hero composition, component arrangement) from `styles/industrial.html` and the shared `styles/designs.css` rules for `data-design="craft"` so the result is not just a recolour. The style's signature (DM Serif Display display type, brutal button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: No-nonsense, practical, confident. Specs, tolerances, timelines.

## When to use it

Use this style for industrial-style products: a utilitarian ui with steel greys and square corners. It fits industrial brand directions that want steel grey, bolts, and hard edges..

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
| bg | `#E8ECF0` |
| surface | `#F7F8FA` |
| ink | `#0F172A` |
| muted | `#4B5A6B` |
| accent | `#B45309` |
| accent2 | `#334155` |
| accent3 | `#0F766E` |

## Shape, border, shadow

- Radius: `4px`
- Border: `2px solid #334155`
- Shadow: `4px 4px 0 #94A3B8`

## Motion

Mechanical 140–200ms ease-out; buttons drop 2px and grooved bars slide.

## Design rules (follow these)

- Build from steel greys and blue-grey shadows with one safety-orange accent.
- Use 2px dark borders, 4px radii and hard short shadows like metal plates.
- Use uppercase mono labels for specs, serials and dimensions.
- Show real numbers and checklists rather than marketing adjectives.

## Avoid

- Soft candy gradients
- Rounded 28px pillows
- Playful stickers

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#E8ECF0` |
| `--k-surface` | `#F7F8FA` |
| `--k-ink` | `#0F172A` |
| `--k-accent` | `#B45309` |
| `--k-accent-2` | `#334155` |
| `--k-radius` | `4px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/industrial.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#E8ECF0` and card background as `#F7F8FA`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/industrial.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
