# Deep Space — UI style brief for AI agents

> Slug: `deep-space` · Category: **Dark & Neon** (`dark-tech`) · Layout design: **Terminal / Neon Dark** (`data-design="dark" data-variant="0"`) · Visual signature: **JetBrains Mono / Space Grotesk / JetBrains Mono**, **neon** buttons, **grid** surface · Demo product: **DEEP** · HeySVGs v3.5

## What this style is

Observatory navy with nebula violet and comet cyan. Dark-mode interfaces for developer tools, neon arcades, security consoles and crypto products.

Tagline: *Observatory navy with nebula violet and comet cyan.*

Category: **Dark & Neon** — Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards.

Layout design: **Terminal / Neon Dark** — Terminal chrome, command-line hero and console-style component panes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/deep-space.html` and the shared `styles/designs.css` rules for `data-design="dark"` so the result is not just a recolour. The style's signature (JetBrains Mono display type, neon button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Technical, direct, quietly confident. Short labels, precise numbers.

## When to use it

Use this style for deep-style products: observatory navy with nebula violet and comet cyan. dark-mode interfaces for developer tools, neon arcades, security consoles and crypto products. It fits deep space brand directions that want observatory navy with nebula violet and comet cyan..

## Typography

- Display: **JetBrains Mono** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Space Grotesk** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#03051A` |
| surface | `#0A0F2E` |
| ink | `#EAF0FF` |
| muted | `#9ba0b1` |
| accent | `#7C6CFF` |
| accent2 | `#2EE6FF` |
| accent3 | `#FF6BD6` |

## Shape, border, shadow

- Radius: `16px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

## Motion

Crisp 140–220ms ease-out; glowing pulses for live status and scanline hints.

## Design rules (follow these)

- Build on layered near-black surfaces (#0A0F1A–#1A2233) instead of pure #000 everywhere.
- Use neon accents sparingly for focus, status and primary CTAs.
- Give code and telemetry a monospace face and tabular numbers.
- Add subtle glow shadows only to active elements, never to all cards.

## Avoid

- Low-contrast grey body text
- White flash backgrounds
- Too many neon hues at once

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#03051A` |
| `--k-surface` | `#0A0F2E` |
| `--k-ink` | `#EAF0FF` |
| `--k-accent` | `#7C6CFF` |
| `--k-accent-2` | `#2EE6FF` |
| `--k-radius` | `16px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/deep-space.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (JetBrains Mono, Space Grotesk, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#03051A` and card background as `#0A0F2E`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/deep-space.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
