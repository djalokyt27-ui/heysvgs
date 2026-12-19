# Pixel Arcade — UI style brief for AI agents

> Slug: `pixel` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="1"`) · Visual signature: **Press Start 2P / Space Mono / Space Mono**, **bevel** buttons, **scan** surface · Demo product: **BITFORGE** · HeySVGs v3.5

## What this style is

A love letter to 8-bit consoles: pixel-stepped corners, chunky bitmap-style lettering, scanline overlays and a palette pulled from arcade phosphor screens.

Tagline: *8-bit blocks, CRT greens and button-mashing energy.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/pixel.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Press Start 2P display type, bevel button treatment, scan surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: High-score arcade copy: punchy, playful, ALL-CAPS labels with short verbs.

## When to use it

Use this style for bitforge-style products: a love letter to 8-bit consoles: pixel-stepped corners, chunky bitmap-style lettering, scanline overlays and a palette pulled from arcade phosphor screens. It fits pixel arcade brand directions that want 8-bit blocks, crt greens and button-mashing energy..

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
| bg | `#0B1020` |
| surface | `#121A33` |
| ink | `#E6FFF4` |
| muted | `#8FB8AE` |
| accent | `#3DF08A` |
| accent2 | `#FFD23F` |
| accent3 | `#FF5C8A` |

## Shape, border, shadow

- Radius: `0px`
- Border: `2px solid #3DF08A`
- Shadow: `4px 4px 0 #0A3D2A, 0 0 22px rgba(61,240,138,0.22)`

## Motion

Stepped 100–140ms steps(3) transitions; blinking cursors and +1 score pops.

## Design rules (follow these)

- Use zero radius or notched pixel corners; never soft rounded blobs.
- Pair deep navy with phosphor green and one yellow or pink accent.
- Add hard 4px offset shadows instead of blurry ones.
- Use uppercase mono labels and pixel-style progress bars made of blocks.
- Show 1–2 subtle CRT scanlines, not a heavy overlay.

## Avoid

- Soft gradients
- Rounded 20px cards
- Muted pastel colours
- Serif body copy

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0B1020` |
| `--k-surface` | `#121A33` |
| `--k-ink` | `#E6FFF4` |
| `--k-accent` | `#3DF08A` |
| `--k-accent-2` | `#FFD23F` |
| `--k-radius` | `0px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/pixel.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#0B1020` and card background as `#121A33`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/pixel.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
