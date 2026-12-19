# Obsidian Neon — UI style brief for AI agents

> Slug: `obsidian-neon` · Category: **Dark & Neon** (`dark-tech`) · Layout design: **Terminal / Neon Dark** (`data-design="dark" data-variant="0"`) · Visual signature: **Space Grotesk / Manrope / Space Mono**, **neon** buttons, **grid** surface · Demo product: **OBSIDIAN** · HeySVGs v3.5

## What this style is

Glass-black panels with cyan, violet and pink glow. Dark-mode interfaces for developer tools, neon arcades, security consoles and crypto products.

Tagline: *Glass-black panels with cyan, violet and pink glow.*

Category: **Dark & Neon** — Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards.

Layout design: **Terminal / Neon Dark** — Terminal chrome, command-line hero and console-style component panes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/obsidian-neon.html` and the shared `styles/designs.css` rules for `data-design="dark"` so the result is not just a recolour. The style's signature (Space Grotesk display type, neon button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Technical, direct, quietly confident. Short labels, precise numbers.

## When to use it

Use this style for obsidian-style products: glass-black panels with cyan, violet and pink glow. dark-mode interfaces for developer tools, neon arcades, security consoles and crypto products. It fits obsidian neon brand directions that want glass-black panels with cyan, violet and pink glow..

## Typography

- Display: **Space Grotesk** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Manrope** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#08090D` |
| surface | `#10131A` |
| ink | `#F8FAFC` |
| muted | `#a6a8ab` |
| accent | `#22D3EE` |
| accent2 | `#A855F7` |
| accent3 | `#F472B6` |

## Shape, border, shadow

- Radius: `12px`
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
| `--k-bg` | `#08090D` |
| `--k-surface` | `#10131A` |
| `--k-ink` | `#F8FAFC` |
| `--k-accent` | `#22D3EE` |
| `--k-accent-2` | `#A855F7` |
| `--k-radius` | `12px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/obsidian-neon.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Space Grotesk, Manrope, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#08090D` and card background as `#10131A`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/obsidian-neon.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
