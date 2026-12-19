# Cookbook — UI style brief for AI agents

> Slug: `cookbook` · Category: **Editorial & Print** (`editorial`) · Layout design: **Editorial Columns** (`data-design="editorial" data-variant="1"`) · Visual signature: **Playfair Display / Libre Franklin / Space Mono**, **editorial** buttons, **paper** surface · Demo product: **COOKBOOK** · HeySVGs v3.5

## What this style is

Recipe cards in cream, terracotta and fresh herb green. Print-inspired layouts with strong typographic hierarchy, rules and generous reading measure.

Tagline: *Recipe cards in cream, terracotta and fresh herb green.*

Category: **Editorial & Print** — Magazines, newspapers, journals, catalogs and print-inspired layouts.

Layout design: **Editorial Columns** — Masthead header, ruled hero columns, drop cap and hairline component sheets. Reuse the structure (navigation, hero composition, component arrangement) from `styles/cookbook.html` and the shared `styles/designs.css` rules for `data-design="editorial"` so the result is not just a recolour. The style's signature (Playfair Display display type, editorial button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Articulate, economical, slightly witty. Headlines in sentence case.

## When to use it

Use this style for cookbook-style products: recipe cards in cream, terracotta and fresh herb green. print-inspired layouts with strong typographic hierarchy, rules and generous reading measure. It fits cookbook brand directions that want recipe cards in cream, terracotta and fresh herb green..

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
| bg | `#FFF8EE` |
| surface | `#FFFFFF` |
| ink | `#3B2416` |
| muted | `#857568` |
| accent | `#C2410C` |
| accent2 | `#15803D` |
| accent3 | `#D97706` |

## Shape, border, shadow

- Radius: `14px`
- Border: `1px solid #e4dad0`
- Shadow: `0 18px 42px #d8cec333`

## Motion

Minimal 150ms fades and underline reveals; no bouncing.

## Design rules (follow these)

- Use rules, columns and whitespace instead of boxes and drop shadows.
- Set body text at 16–18px with 1.6 line-height and a 60–72 character measure.
- Reserve the accent colour for links, labels and section markers.
- Mix a heavy display headline with small uppercase mono metadata.

## Avoid

- Pill-shaped buttons everywhere
- Neon glows
- Centered body copy

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF8EE` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#3B2416` |
| `--k-accent` | `#C2410C` |
| `--k-accent-2` | `#15803D` |
| `--k-radius` | `14px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/cookbook.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#FFF8EE` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/cookbook.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
