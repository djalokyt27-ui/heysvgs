# Tech Review — UI style brief for AI agents

> Slug: `tech-review` · Category: **Editorial & Print** (`editorial`) · Layout design: **Editorial Columns** (`data-design="editorial" data-variant="0"`) · Visual signature: **Libre Baskerville / Space Grotesk / Space Mono**, **lux** buttons, **rules** surface · Demo product: **TECH** · HeySVGs v3.5

## What this style is

Crisp review cards with signal orange and link blue. Print-inspired layouts with strong typographic hierarchy, rules and generous reading measure.

Tagline: *Crisp review cards with signal orange and link blue.*

Category: **Editorial & Print** — Magazines, newspapers, journals, catalogs and print-inspired layouts.

Layout design: **Editorial Columns** — Masthead header, ruled hero columns, drop cap and hairline component sheets. Reuse the structure (navigation, hero composition, component arrangement) from `styles/tech-review.html` and the shared `styles/designs.css` rules for `data-design="editorial"` so the result is not just a recolour. The style's signature (Libre Baskerville display type, lux button treatment, rules surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Articulate, economical, slightly witty. Headlines in sentence case.

## When to use it

Use this style for tech-style products: crisp review cards with signal orange and link blue. print-inspired layouts with strong typographic hierarchy, rules and generous reading measure. It fits tech review brand directions that want crisp review cards with signal orange and link blue..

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
| bg | `#F5F5F7` |
| surface | `#FFFFFF` |
| ink | `#0B0B0F` |
| muted | `#646467` |
| accent | `#FF4D00` |
| accent2 | `#1F6FEB` |
| accent3 | `#6E6E73` |

## Shape, border, shadow

- Radius: `8px`
- Border: `1px solid #d4d4d7`
- Shadow: `0 18px 42px #c6c6c933`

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
| `--k-bg` | `#F5F5F7` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#0B0B0F` |
| `--k-accent` | `#FF4D00` |
| `--k-accent-2` | `#1F6FEB` |
| `--k-radius` | `8px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/tech-review.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#F5F5F7` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/tech-review.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
