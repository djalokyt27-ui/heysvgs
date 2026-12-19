# Slate — UI style brief for AI agents

> Slug: `slate` · Category: **SaaS & Dashboard** (`saas`) · Layout design: **SaaS Bento** (`data-design="saas" data-variant="0"`) · Visual signature: **Space Grotesk / Manrope / JetBrains Mono**, **soft** buttons, **grid** surface · Demo product: **slate** · HeySVGs v3.5

## What this style is

A slate-grey UI with a single blue accent.

Tagline: *Cool grey, blue accent, calm.*

Category: **SaaS & Dashboard** — Clean product UIs, analytics dashboards, developer tools and B2B platforms.

Layout design: **SaaS Bento** — Bento metric tiles, product panel hero and asymmetric bento component grid. Reuse the structure (navigation, hero composition, component arrangement) from `styles/slate.html` and the shared `styles/designs.css` rules for `data-design="saas"` so the result is not just a recolour. The style's signature (Space Grotesk display type, soft button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Helpful, neutral, efficient. Status, next step, owner.

## When to use it

Use this style for slate-style products: a slate-grey ui with a single blue accent. It fits slate brand directions that want cool grey, blue accent, calm..

## Typography

- Display: **Space Grotesk** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#EEF2F6` |
| surface | `#FFFFFF` |
| ink | `#0F172A` |
| muted | `#556579` |
| accent | `#2563EB` |
| accent2 | `#0F766E` |
| accent3 | `#64748B` |

## Shape, border, shadow

- Radius: `12px`
- Border: `1px solid #D6DEE8`
- Shadow: `0 12px 28px rgba(15,23,42,0.10)`

## Motion

Quick 150–200ms ease-out; rows highlight and drawers slide in.

## Design rules (follow these)

- Use cool grey surfaces with white cards and a single blue primary action.
- Use teal for success, amber for warnings and slate for neutral tags.
- Keep radii 10–14px and shadows subtle.
- Prioritise scannable lists, badges and compact controls.

## Avoid

- Bright candy gradients
- Playful display fonts
- Low-contrast grey labels

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#EEF2F6` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#0F172A` |
| `--k-accent` | `#2563EB` |
| `--k-accent-2` | `#0F766E` |
| `--k-radius` | `12px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/slate.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Space Grotesk, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#EEF2F6` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/slate.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
