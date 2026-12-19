# iOS Midnight — UI style brief for AI agents

> Slug: `ios-midnight` · Category: **OS & Device** (`os-device`) · Layout design: **Mobile OS App** (`data-design="os-app" data-variant="2"`) · Visual signature: **Bricolage Grotesque / DM Sans / JetBrains Mono**, **soft** buttons, **none** surface · Demo product: **IOS** · HeySVGs v3.5

## What this style is

True-black surfaces with luminous system colours. Native-feeling interface patterns inspired by modern phone, desktop, watch and console operating systems.

Tagline: *True-black surfaces with luminous system colours.*

Category: **OS & Device** — iPhone, iOS, Android, Material, macOS, Windows, watch, console and car-dashboard inspired interfaces.

Layout design: **Mobile OS App** — Floating dock navigation, centered app-style hero and grouped soft cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/ios-midnight.html` and the shared `styles/designs.css` rules for `data-design="os-app"` so the result is not just a recolour. The style's signature (Bricolage Grotesque display type, soft button treatment, none surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Friendly, concise, direct. Short labels, sentence-case buttons.

## When to use it

Use this style for ios-style products: true-black surfaces with luminous system colours. native-feeling interface patterns inspired by modern phone, desktop, watch and console operating systems. It fits ios midnight brand directions that want true-black surfaces with luminous system colours..

## Typography

- Display: **Bricolage Grotesque** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **DM Sans** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#000000` |
| surface | `#1C1C1E` |
| ink | `#F5F5F7` |
| muted | `#a2a2a3` |
| accent | `#0A84FF` |
| accent2 | `#5E5CE6` |
| accent3 | `#30D158` |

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
| `--k-bg` | `#000000` |
| `--k-surface` | `#1C1C1E` |
| `--k-ink` | `#F5F5F7` |
| `--k-accent` | `#0A84FF` |
| `--k-accent-2` | `#5E5CE6` |
| `--k-radius` | `20px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/ios-midnight.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Bricolage Grotesque, DM Sans, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#000000` and card background as `#1C1C1E`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/ios-midnight.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
