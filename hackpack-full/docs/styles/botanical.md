# Botanical — UI style brief for AI agents

> Slug: `botanical` · Category: **Nature & Organic** (`nature`) · Layout design: **Organic Nature** (`data-design="nature" data-variant="0"`) · Visual signature: **Fraunces / Libre Franklin / Space Mono**, **organic** buttons, **organic** surface · Demo product: **grove** · HeySVGs v3.5

## What this style is

An organic UI with leaf greens, warm neutrals, rounded shapes, and calm spacing. Feels like a garden notebook.

Tagline: *Warm greens, paper, and quiet nature.*

Category: **Nature & Organic** — Forests, oceans, deserts, gardens and earthy organic palettes.

Layout design: **Organic Nature** — Arched art, wavy dividers, soft overlapping rows and organic card shapes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/botanical.html` and the shared `styles/designs.css` rules for `data-design="nature"` so the result is not just a recolour. The style's signature (Fraunces display type, organic button treatment, organic surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Calm, grounded, encouraging. Plain words. Short lines.

## When to use it

Use this style for grove-style products: an organic ui with leaf greens, warm neutrals, rounded shapes, and calm spacing. feels like a garden notebook. It fits botanical brand directions that want warm greens, paper, and quiet nature..

## Typography

- Display: **Fraunces** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F2F0E6` |
| surface | `#FBF9F2` |
| ink | `#1F2A22` |
| muted | `#6B7A6F` |
| accent | `#3F7A4F` |
| accent2 | `#C97B3C` |
| accent3 | `#8BB8A8` |

## Shape, border, shadow

- Radius: `20px`
- Border: `1px solid rgba(31,42,34,0.12)`
- Shadow: `0 8px 24px rgba(31,42,34,0.08)`

## Motion

Slow and calm: 280-400ms ease-out, gentle fades, small lifts. No bounce.

## Design rules (follow these)

- Background is warm off-white (#F2F0E6). Cards are #FBF9F2 with soft green-tinted shadows.
- Primary accent is forest green (#3F7A4F), secondary is terracotta (#C97B3C), tertiary is sage (#8BB8A8).
- Use 16-24px radius and 1px low-contrast borders. Keep surfaces matte.
- Headlines use Bricolage Grotesque 700 with normal tracking. Body is DM Sans 400.
- Add a faint leaf or vine illustration in section corners at 10-15% opacity.
- Keep motion quiet and slow. No spinning or flashing.

## Avoid

- Neon colors
- Hard 3px borders
- Glass blur
- Sharp 0px corners

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F2F0E6` |
| `--k-surface` | `#FBF9F2` |
| `--k-ink` | `#1F2A22` |
| `--k-accent` | `#3F7A4F` |
| `--k-accent-2` | `#C97B3C` |
| `--k-radius` | `20px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/botanical.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fraunces, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F2F0E6` and card background as `#FBF9F2`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/botanical.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
