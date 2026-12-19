# Warm Linen — UI style brief for AI agents

> Slug: `warm-linen` · Category: **Minimal & Calm** (`minimal`) · Layout design: **Minimal Wide** (`data-design="minimal" data-variant="0"`) · Visual signature: **Libre Baskerville / Libre Franklin / Space Mono**, **editorial** buttons, **rules** surface · Demo product: **WARM** · HeySVGs v3.5

## What this style is

Soft linen paper with walnut accents and gentle cards. Quiet, spacious interfaces that strip away decoration so content and typography carry the experience.

Tagline: *Soft linen paper with walnut accents and gentle cards.*

Category: **Minimal & Calm** — Quiet whitespace, hairline borders, restrained palettes and Nordic calm.

Layout design: **Minimal Wide** — Oversized type, hairline lists, generous whitespace and restrained art. Reuse the structure (navigation, hero composition, component arrangement) from `styles/warm-linen.html` and the shared `styles/designs.css` rules for `data-design="minimal"` so the result is not just a recolour. The style's signature (Libre Baskerville display type, editorial button treatment, rules surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Calm, precise, unhurried. Say less.

## When to use it

Use this style for warm-style products: soft linen paper with walnut accents and gentle cards. quiet, spacious interfaces that strip away decoration so content and typography carry the experience. It fits warm linen brand directions that want soft linen paper with walnut accents and gentle cards..

## Typography

- Display: **Libre Baskerville** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F7F4EE` |
| surface | `#FFFFFF` |
| ink | `#2A2620` |
| muted | `#78746e` |
| accent | `#8A6F4D` |
| accent2 | `#2A2620` |
| accent3 | `#4B6B54` |

## Shape, border, shadow

- Radius: `14px`
- Border: `1px solid #dad7d1`
- Shadow: `0 18px 42px #cecbc533`

## Motion

Slow 300–500ms ease-in-out fades; elements drift 2–4px at most.

## Design rules (follow these)

- Use whitespace as the primary layout material — at least 25% of each viewport stays empty.
- Use hairlines or spacing instead of cards and shadows.
- Keep one restrained accent colour for links and primary actions.
- Use consistent 8px spacing rhythm and one type family for UI with mono only for labels.

## Avoid

- Drop shadows
- Decorative gradients
- Badges and countdowns everywhere

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F7F4EE` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#2A2620` |
| `--k-accent` | `#8A6F4D` |
| `--k-accent-2` | `#2A2620` |
| `--k-radius` | `14px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/warm-linen.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Libre Baskerville, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F7F4EE` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/warm-linen.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
