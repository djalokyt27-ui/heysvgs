# Monochrome — UI style brief for AI agents

> Slug: `monochrome` · Category: **Minimal & Calm** (`minimal`) · Layout design: **Minimal Wide** (`data-design="minimal" data-variant="2"`) · Visual signature: **Fraunces / Manrope / JetBrains Mono**, **soft** buttons, **dots** surface · Demo product: **mono** · HeySVGs v3.5

## What this style is

A strict black-and-white UI with strong type and no color.

Tagline: *Black, white, and nothing else.*

Category: **Minimal & Calm** — Quiet whitespace, hairline borders, restrained palettes and Nordic calm.

Layout design: **Minimal Wide** — Oversized type, hairline lists, generous whitespace and restrained art. Reuse the structure (navigation, hero composition, component arrangement) from `styles/monochrome.html` and the shared `styles/designs.css` rules for `data-design="minimal"` so the result is not just a recolour. The style's signature (Fraunces display type, soft button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Dry, precise, confident. Few words, carefully placed.

## When to use it

Use this style for mono-style products: a strict black-and-white ui with strong type and no color. It fits monochrome brand directions that want black, white, and nothing else..

## Typography

- Display: **Fraunces** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#FFFFFF` |
| surface | `#F6F6F6` |
| ink | `#0A0A0A` |
| muted | `#595959` |
| accent | `#111111` |
| accent2 | `#525252` |
| accent3 | `#A3A3A3` |

## Shape, border, shadow

- Radius: `6px`
- Border: `1px solid #E2E2E2`
- Shadow: `0 12px 28px rgba(0,0,0,0.07)`

## Motion

Minimal 150–200ms linear fades and 1px underline reveals.

## Design rules (follow these)

- Use only black, white and grey — no colour accents unless functionally required.
- Let type size and spacing create all hierarchy; keep radii at 4–8px.
- Use thin grey rules and generous margins instead of boxes.
- Invert to black sections only for contrast moments.

## Avoid

- Coloured shadows
- Rounded pill buttons everywhere
- Decorative icons

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFFFFF` |
| `--k-surface` | `#F6F6F6` |
| `--k-ink` | `#0A0A0A` |
| `--k-accent` | `#111111` |
| `--k-accent-2` | `#525252` |
| `--k-radius` | `6px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/monochrome.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fraunces, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFFFFF` and card background as `#F6F6F6`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/monochrome.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
