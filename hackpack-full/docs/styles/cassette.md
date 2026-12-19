# Cassette — UI style brief for AI agents

> Slug: `cassette` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="1"`) · Visual signature: **Anton / DM Sans / JetBrains Mono**, **pill** buttons, **dots** surface · Demo product: **CASSETTE** · HeySVGs v3.5

## What this style is

Analog amber and rust on dark plastic brown. Nostalgic interfaces that revive 8-bit, 70s, 80s, 90s, diner and cassette eras with modern usability.

Tagline: *Analog amber and rust on dark plastic brown.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/cassette.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Anton display type, pill button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Playful, punchy, nostalgic. Uppercase labels, short verbs.

## When to use it

Use this style for cassette-style products: analog amber and rust on dark plastic brown. nostalgic interfaces that revive 8-bit, 70s, 80s, 90s, diner and cassette eras with modern usability. It fits cassette brand directions that want analog amber and rust on dark plastic brown..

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
| bg | `#1E1A17` |
| surface | `#2A2420` |
| ink | `#F5E6C8` |
| muted | `#aca18c` |
| accent | `#F2B134` |
| accent2 | `#E4572E` |
| accent3 | `#4CB963` |

## Shape, border, shadow

- Radius: `8px`
- Border: `1px solid rgba(255,255,255,0.12)`
- Shadow: `0 18px 42px rgba(0,0,0,0.42)`

## Motion

Stepped 100–180ms steps or linear marquee motion; blinking cursors and +1 score pops.

## Design rules (follow these)

- Commit to the era: pick its palette, corner radius, type treatment and texture.
- Use stepped pixel corners or chunky outlines rather than soft blurs.
- Keep body copy readable; let the retro styling live in headings, borders and accents.
- Add one tasteful texture (scanlines, dither dots, paper grain) at low opacity.

## Avoid

- Mixing multiple eras in one screen
- Modern glassmorphism panels
- Illegible pixel body text

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#1E1A17` |
| `--k-surface` | `#2A2420` |
| `--k-ink` | `#F5E6C8` |
| `--k-accent` | `#F2B134` |
| `--k-accent-2` | `#E4572E` |
| `--k-radius` | `8px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/cassette.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#1E1A17` and card background as `#2A2420`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/cassette.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
