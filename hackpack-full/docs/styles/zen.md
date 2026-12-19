# Zen Garden — UI style brief for AI agents

> Slug: `zen` · Category: **Minimal & Calm** (`minimal`) · Layout design: **Minimal Wide** (`data-design="minimal" data-variant="1"`) · Visual signature: **Cormorant Garamond / Manrope / JetBrains Mono**, **hairline** buttons, **grid** surface · Demo product: **MA** · HeySVGs v3.5

## What this style is

A meditative Japanese-inspired minimalism: lots of negative space, warm washi neutrals, muted moss green and fine lines that never shout.

Tagline: *Quiet space, sage tones, slow rhythm.*

Category: **Minimal & Calm** — Quiet whitespace, hairline borders, restrained palettes and Nordic calm.

Layout design: **Minimal Wide** — Oversized type, hairline lists, generous whitespace and restrained art. Reuse the structure (navigation, hero composition, component arrangement) from `styles/zen.html` and the shared `styles/designs.css` rules for `data-design="minimal"` so the result is not just a recolour. The style's signature (Cormorant Garamond display type, hairline button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Soft, unhurried, precise. Short lines, plenty of silence.

## When to use it

Use this style for ma-style products: a meditative japanese-inspired minimalism: lots of negative space, warm washi neutrals, muted moss green and fine lines that never shout. It fits zen garden brand directions that want quiet space, sage tones, slow rhythm..

## Typography

- Display: **Cormorant Garamond** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F4F1EA` |
| surface | `#FAF8F2` |
| ink | `#2F332C` |
| muted | `#6E7468` |
| accent | `#5F7F5A` |
| accent2 | `#B08968` |
| accent3 | `#8A9A8B` |

## Shape, border, shadow

- Radius: `10px`
- Border: `1px solid #DDD8CB`
- Shadow: `0 1px 2px rgba(47,51,44,0.05)`

## Motion

Slow 400–600ms ease-in-out fades; elements drift 2px rather than slide.

## Design rules (follow these)

- Leave 25–35% of every viewport empty; whitespace is the main material.
- Use a near-monochrome earthy palette with moss green as the only action colour.
- Separate sections with space or a 1px hairline, never heavy boxes.
- Buttons are quiet: outline or text links, one solid green primary per view.
- Avoid urgency devices such as badges, countdowns and popups.

## Avoid

- Saturated blues and reds
- Heavy shadows
- Dense toolbars
- All-caps shouting

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F4F1EA` |
| `--k-surface` | `#FAF8F2` |
| `--k-ink` | `#2F332C` |
| `--k-accent` | `#5F7F5A` |
| `--k-accent-2` | `#B08968` |
| `--k-radius` | `10px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/zen.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Cormorant Garamond, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F4F1EA` and card background as `#FAF8F2`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/zen.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
