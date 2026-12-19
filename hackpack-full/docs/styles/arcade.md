# Retro arcade — UI style brief for AI agents

> Slug: `arcade` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="0"`) · Visual signature: **Press Start 2P / Space Mono / Space Mono**, **bevel** buttons, **scan** surface · Demo product: **PIXELPACK** · HeySVGs v3.5

## What this style is

An arcade cabinet in browser form: deep purple CRT background, chunky stepped shadows, uppercase mono labels, bright yellow and pink, and pixel-perfect corners.

Tagline: *Pixel shadows, CRT glow, 8-bit attitude.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/arcade.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Press Start 2P display type, bevel button treatment, scan surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Loud, playful, game-show. Uppercase for headings and buttons. Short commands.

## When to use it

Use this style for pixelpack-style products: an arcade cabinet in browser form: deep purple crt background, chunky stepped shadows, uppercase mono labels, bright yellow and pink, and pixel-perfect corners. It fits retro arcade brand directions that want pixel shadows, crt glow, 8-bit attitude..

## Typography

- Display: **Press Start 2P** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Space Mono** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#160B2E` |
| surface | `#241046` |
| ink | `#FFF2D6` |
| muted | `#B8A6E0` |
| accent | `#FFE45E` |
| accent2 | `#FF4FA3` |
| accent3 | `#4FF0C0` |

## Shape, border, shadow

- Radius: `0px`
- Border: `3px solid #FFE45E`
- Shadow: `6px 6px 0 #000000`

## Motion

Stepped and snappy: steps(2–4) for jumps, 1s blink for cursors, 120ms color swaps. No long eases.

## Design rules (follow these)

- Background is deep purple (#160B2E). Add a faint CRT scanline overlay and a soft vignette.
- Everything interactive is uppercase JetBrains Mono with letter-spacing 0.06em and zero border-radius.
- Use 3px borders and hard stepped shadows (6px 6px 0 #000) instead of blurred ones.
- Palette: yellow (#FFE45E) primary, hot pink (#FF4FA3) secondary, mint (#4FF0C0) for success.
- Headlines use Bricolage Grotesque 800 in uppercase with a 2px text shadow offset for a pixel feel.
- Add blinking “PRESS START” cues, step-based hover jumps, and a pixel star or coin in each section.

## Avoid

- Rounded 24px cards
- Soft gradients
- Muted low-saturation colors
- Long smooth eases

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#160B2E` |
| `--k-surface` | `#241046` |
| `--k-ink` | `#FFF2D6` |
| `--k-accent` | `#FFE45E` |
| `--k-accent-2` | `#FF4FA3` |
| `--k-radius` | `0px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/arcade.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Press Start 2P, Space Mono, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#160B2E` and card background as `#241046`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/arcade.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
