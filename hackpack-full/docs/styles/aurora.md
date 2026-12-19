# Aurora dark SaaS — UI style brief for AI agents

> Slug: `aurora` · Category: **Dark & Neon** (`dark-tech`) · Layout design: **Terminal / Neon Dark** (`data-design="dark" data-variant="1"`) · Visual signature: **Space Grotesk / Manrope / Space Mono**, **bevel** buttons, **mesh** surface · Demo product: **northstar** · HeySVGs v3.5

## What this style is

The modern developer-tool look: near-black navy, thin translucent borders, a violet-to-cyan glow on key actions, and neat, dense data cards.

Tagline: *Deep navy, glowing gradients, calm density.*

Category: **Dark & Neon** — Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards.

Layout design: **Terminal / Neon Dark** — Terminal chrome, command-line hero and console-style component panes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/aurora.html` and the shared `styles/designs.css` rules for `data-design="dark"` so the result is not just a recolour. The style's signature (Space Grotesk display type, bevel button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Clear, reassuring, specific. Numbers over adjectives.

## When to use it

Use this style for northstar-style products: the modern developer-tool look: near-black navy, thin translucent borders, a violet-to-cyan glow on key actions, and neat, dense data cards. It fits aurora dark saas brand directions that want deep navy, glowing gradients, calm density..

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
| bg | `#070912` |
| surface | `#0E1322` |
| ink | `#E8ECFF` |
| muted | `#8E97B8` |
| accent | `#7C5CFF` |
| accent2 | `#22D3EE` |
| accent3 | `#34D399` |

## Shape, border, shadow

- Radius: `16px`
- Border: `1px solid rgba(255,255,255,0.1)`
- Shadow: `0 20px 50px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.06) inset`

## Motion

Fast and subtle: 150–220ms ease-out, border glow on hover, 12–20s slow aurora drift in the background.

## Design rules (follow these)

- Canvas is #070912. Panels are #0E1322 with a 1px rgba(255,255,255,0.1) border and 14–18px radius.
- Text is #E8ECFF for headings, #A9B1D0 for body, #8E97B8 for labels. Success is mint (#34D399).
- Primary buttons use a violet (#7C5CFF) to cyan (#22D3EE) gradient with a soft violet glow.
- Add one large blurred aurora blob (violet + cyan, opacity 0.2, blur 100px) behind the hero, never behind body copy.
- Use JetBrains Mono for small uppercase labels, metrics, and code. DM Sans for everything else.
- Dense cards work well: header row, big metric, tiny trend pill, subtle sparkline.

## Avoid

- Pure black #000 background
- Neon text on neon background
- Thick white borders
- Busy gradient text on paragraphs

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#070912` |
| `--k-surface` | `#0E1322` |
| `--k-ink` | `#E8ECFF` |
| `--k-accent` | `#7C5CFF` |
| `--k-accent-2` | `#22D3EE` |
| `--k-radius` | `16px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/aurora.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#070912` and card background as `#0E1322`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/aurora.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
