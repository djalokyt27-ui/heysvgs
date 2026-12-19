# CarPlay Dash — UI style brief for AI agents

> Slug: `carplay-dash` · Category: **OS & Device** (`os-device`) · Layout design: **Desktop OS Window** (`data-design="os-window" data-variant="1"`) · Visual signature: **Manrope / Manrope / JetBrains Mono**, **pill** buttons, **mesh** surface · Demo product: **CARPLAY** · HeySVGs v3.5

## What this style is

Glanceable dark dashboard tiles with calm blue focus. Native-feeling interface patterns inspired by modern phone, desktop, watch and console operating systems.

Tagline: *Glanceable dark dashboard tiles with calm blue focus.*

Category: **OS & Device** — iPhone, iOS, Android, Material, macOS, Windows, watch, console and car-dashboard inspired interfaces.

Layout design: **Desktop OS Window** — Thin menubar, window-chrome hero panel and desktop-style panel cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/carplay-dash.html` and the shared `styles/designs.css` rules for `data-design="os-window"` so the result is not just a recolour. The style's signature (Manrope display type, pill button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Friendly, concise, direct. Short labels, sentence-case buttons.

## When to use it

Use this style for carplay-style products: glanceable dark dashboard tiles with calm blue focus. native-feeling interface patterns inspired by modern phone, desktop, watch and console operating systems. It fits carplay dash brand directions that want glanceable dark dashboard tiles with calm blue focus..

## Typography

- Display: **Manrope** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#0F141A` |
| surface | `#1A222C` |
| ink | `#F3F6FA` |
| muted | `#a5a9ae` |
| accent | `#2F80ED` |
| accent2 | `#27AE60` |
| accent3 | `#F2994A` |

## Shape, border, shadow

- Radius: `20px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

## Motion

Smooth 200–280ms ease-out; springy sheets and a subtle press scale on controls.

## Design rules (follow these)

- Compose screens from large rounded grouped cards and soft layered surfaces.
- Use one primary action colour per screen and rely on spacing for hierarchy.
- Use 16–22px body text, bold rounded headings and pill-shaped controls.
- Separate grouped content with surface tones and hairline dividers rather than heavy borders.

## Avoid

- Hard neubrutalist offset shadows
- Serif display headlines
- Crowded multi-colour gradients

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0F141A` |
| `--k-surface` | `#1A222C` |
| `--k-ink` | `#F3F6FA` |
| `--k-accent` | `#2F80ED` |
| `--k-accent-2` | `#27AE60` |
| `--k-radius` | `20px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/carplay-dash.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Manrope, Manrope, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#0F141A` and card background as `#1A222C`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/carplay-dash.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
