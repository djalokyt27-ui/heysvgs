# Retro 70s — UI style brief for AI agents

> Slug: `retro70s` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="2"`) · Visual signature: **Anton / DM Sans / JetBrains Mono**, **pill** buttons, **dots** surface · Demo product: **sunset** · HeySVGs v3.5

## What this style is

A 1970s-inspired UI with warm orange and brown, rounded shapes, and groovy display type. Feels like a vintage poster.

Tagline: *Warm orange, brown, and groovy type.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/retro70s.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Anton display type, pill button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Warm, relaxed, nostalgic. Short lines. No rush.

## When to use it

Use this style for sunset-style products: a 1970s-inspired ui with warm orange and brown, rounded shapes, and groovy display type. feels like a vintage poster. It fits retro 70s brand directions that want warm orange, brown, and groovy type..

## Typography

- Display: **Anton** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F5E6D3` |
| surface | `#FFF8F0` |
| ink | `#3B2414` |
| muted | `#7A5A3A` |
| accent | `#E86A2A` |
| accent2 | `#7B4B2A` |
| accent3 | `#F2C14E` |

## Shape, border, shadow

- Radius: `24px`
- Border: `2px solid #3B2414`
- Shadow: `0 8px 0 rgba(59,36,20,0.12)`

## Motion

Smooth and warm: 240-360ms ease-in-out, gentle floats, slow color fades.

## Design rules (follow these)

- Background is warm cream (#F5E6D3). Cards are #FFF8F0 with a 2px brown border and a soft shadow.
- Primary accent is burnt orange (#E86A2A), secondary is deep brown (#7B4B2A), tertiary is honey (#F2C14E).
- Use 20-28px radius and 2px borders. Keep shapes rounded and soft.
- Headlines use Bricolage Grotesque 700 at 48-72px with normal tracking.
- Body is DM Sans 400 at 16px with 1.6 line height.
- Add a subtle grain overlay at 4-6% opacity for a vintage feel.

## Avoid

- Neon colors
- Sharp 0px corners
- Hard shadows
- Cold greys

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F5E6D3` |
| `--k-surface` | `#FFF8F0` |
| `--k-ink` | `#3B2414` |
| `--k-accent` | `#E86A2A` |
| `--k-accent-2` | `#7B4B2A` |
| `--k-radius` | `24px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/retro70s.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Anton, DM Sans, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F5E6D3` and card background as `#FFF8F0`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/retro70s.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
