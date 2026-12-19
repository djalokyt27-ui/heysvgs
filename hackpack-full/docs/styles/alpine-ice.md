# Alpine Ice — UI style brief for AI agents

> Slug: `alpine-ice` · Category: **Nature & Organic** (`nature`) · Layout design: **Organic Nature** (`data-design="nature" data-variant="0"`) · Visual signature: **Libre Baskerville / DM Sans / Space Mono**, **soft** buttons, **mesh** surface · Demo product: **ALPINE** · HeySVGs v3.5

## What this style is

Glacier whites, steel blue and a rescue-orange accent. Organic interfaces drawn from forests, oceans, deserts and gardens with grounded, earthy palettes.

Tagline: *Glacier whites, steel blue and a rescue-orange accent.*

Category: **Nature & Organic** — Forests, oceans, deserts, gardens and earthy organic palettes.

Layout design: **Organic Nature** — Arched art, wavy dividers, soft overlapping rows and organic card shapes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/alpine-ice.html` and the shared `styles/designs.css` rules for `data-design="nature"` so the result is not just a recolour. The style's signature (Libre Baskerville display type, soft button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Grounded, warm, thoughtful. Nature metaphors only when natural.

## When to use it

Use this style for alpine-style products: glacier whites, steel blue and a rescue-orange accent. organic interfaces drawn from forests, oceans, deserts and gardens with grounded, earthy palettes. It fits alpine ice brand directions that want glacier whites, steel blue and a rescue-orange accent..

## Typography

- Display: **Libre Baskerville** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **DM Sans** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#F0F7FC` |
| surface | `#FFFFFF` |
| ink | `#102A43` |
| muted | `#657889` |
| accent | `#2C7A9E` |
| accent2 | `#62B6CB` |
| accent3 | `#D97706` |

## Shape, border, shadow

- Radius: `14px`
- Border: `1px solid #d1dae2`
- Shadow: `0 18px 42px #c3ced733`

## Motion

Gentle 300–500ms ease-in-out; leaves sway, cards drift a few pixels.

## Design rules (follow these)

- Use earthy greens, ocean blues, sand tones and warm off-whites.
- Choose generous radii or soft leaf-like curves for cards and images.
- Use a serif-free display face with a calm body face; keep labels in mono or spaced caps.
- Let one natural accent (terracotta, amber, coral) appear sparingly.

## Avoid

- Neon cyber palettes
- Harsh pure black text on pure white
- Sharp 0px corners everywhere

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F0F7FC` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#102A43` |
| `--k-accent` | `#2C7A9E` |
| `--k-accent-2` | `#62B6CB` |
| `--k-radius` | `14px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/alpine-ice.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Libre Baskerville, DM Sans, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F0F7FC` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/alpine-ice.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
