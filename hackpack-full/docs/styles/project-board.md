# Project Board — UI style brief for AI agents

> Slug: `project-board` · Category: **SaaS & Dashboard** (`saas`) · Layout design: **SaaS Bento** (`data-design="saas" data-variant="0"`) · Visual signature: **Libre Franklin / Libre Franklin / JetBrains Mono**, **solid** buttons, **mesh** surface · Demo product: **PROJECT** · HeySVGs v3.5

## What this style is

Trello-like clarity with blue columns and amber flags. Product interfaces built for dashboards, developer tools and B2B platforms that need calm clarity at scale.

Tagline: *Trello-like clarity with blue columns and amber flags.*

Category: **SaaS & Dashboard** — Clean product UIs, analytics dashboards, developer tools and B2B platforms.

Layout design: **SaaS Bento** — Bento metric tiles, product panel hero and asymmetric bento component grid. Reuse the structure (navigation, hero composition, component arrangement) from `styles/project-board.html` and the shared `styles/designs.css` rules for `data-design="saas"` so the result is not just a recolour. The style's signature (Libre Franklin display type, solid button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Clear, confident, product-led. Verbs first, no fluff.

## When to use it

Use this style for project-style products: trello-like clarity with blue columns and amber flags. product interfaces built for dashboards, developer tools and b2b platforms that need calm clarity at scale. It fits project board brand directions that want trello-like clarity with blue columns and amber flags..

## Typography

- Display: **Libre Franklin** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F5F7FB` |
| surface | `#FFFFFF` |
| ink | `#172B4D` |
| muted | `#6b798f` |
| accent | `#0052CC` |
| accent2 | `#00A3BF` |
| accent3 | `#FFAB00` |

## Shape, border, shadow

- Radius: `12px`
- Border: `1px solid #d6dae3`
- Shadow: `0 18px 42px #c9ced833`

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
| `--k-bg` | `#F5F7FB` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#172B4D` |
| `--k-accent` | `#0052CC` |
| `--k-accent-2` | `#00A3BF` |
| `--k-radius` | `12px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/project-board.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Libre Franklin, Libre Franklin, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F5F7FB` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/project-board.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
