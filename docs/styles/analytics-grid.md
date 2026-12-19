# Analytics Grid — UI style brief for AI agents

> Slug: `analytics-grid` · Category: **SaaS & Dashboard** (`saas`) · Layout design: **SaaS Bento** (`data-design="saas" data-variant="0"`) · Visual signature: **Space Grotesk / Libre Franklin / JetBrains Mono**, **pill** buttons, **none** surface · Demo product: **ANALYTICS** · HeySVGs v3.5

## What this style is

Deep navy telemetry with electric mint and periwinkle. Product interfaces built for dashboards, developer tools and B2B platforms that need calm clarity at scale.

Tagline: *Deep navy telemetry with electric mint and periwinkle.*

Category: **SaaS & Dashboard** — Clean product UIs, analytics dashboards, developer tools and B2B platforms.

Layout design: **SaaS Bento** — Bento metric tiles, product panel hero and asymmetric bento component grid. Reuse the structure (navigation, hero composition, component arrangement) from `styles/analytics-grid.html` and the shared `styles/designs.css` rules for `data-design="saas"` so the result is not just a recolour. The style's signature (Space Grotesk display type, pill button treatment, none surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Clear, confident, product-led. Verbs first, no fluff.

## When to use it

Use this style for analytics-style products: deep navy telemetry with electric mint and periwinkle. product interfaces built for dashboards, developer tools and b2b platforms that need calm clarity at scale. It fits analytics grid brand directions that want deep navy telemetry with electric mint and periwinkle..

## Typography

- Display: **Space Grotesk** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#0B1220` |
| surface | `#131C2E` |
| ink | `#E6F1FF` |
| muted | `#9ca5b3` |
| accent | `#00E5A8` |
| accent2 | `#6C8CFF` |
| accent3 | `#FFB547` |

## Shape, border, shadow

- Radius: `10px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

## Motion

Fast 150–220ms ease-out; rows lift subtly and charts animate in.

## Design rules (follow these)

- Anchor pages on a crisp surface with one saturated product accent.
- Use 12-column grids, 8px spacing rhythm and compact 12–14px table/data text.
- Show hierarchy with weight and size, not with many colours.
- Keep primary buttons filled, secondary buttons outlined or ghost, and always show focus rings.

## Avoid

- Decorative illustrations on every card
- Rainbow gradients
- Unclear disabled states

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0B1220` |
| `--k-surface` | `#131C2E` |
| `--k-ink` | `#E6F1FF` |
| `--k-accent` | `#00E5A8` |
| `--k-accent-2` | `#6C8CFF` |
| `--k-radius` | `10px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/analytics-grid.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Space Grotesk, Libre Franklin, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#0B1220` and card background as `#131C2E`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/analytics-grid.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
