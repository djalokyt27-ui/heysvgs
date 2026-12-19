# Vaporwave — UI style brief for AI agents

> Slug: `vaporwave` · Category: **Retro & Nostalgia** (`retro`) · Layout design: **Retro Cabinet** (`data-design="retro" data-variant="0"`) · Visual signature: **Playfair Display / Libre Franklin / Space Mono**, **bevel** buttons, **grid** surface · Demo product: **NEONWAVE** · HeySVGs v3.5

## What this style is

A nostalgic synthwave aesthetic: deep indigo skies, hot pink and cyan gradients, scanlines and horizon grids that make interfaces feel like a 1986 arcade dream.

Tagline: *Sunset gradients, chrome type, grid horizons.*

Category: **Retro & Nostalgia** — 8-bit, 70s/80s/90s, VHS, diner, cassette and postcard aesthetics.

Layout design: **Retro Cabinet** — CRT / arcade frame, marquee strip, block typography and retro cards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/vaporwave.html` and the shared `styles/designs.css` rules for `data-design="retro"` so the result is not just a recolour. The style's signature (Playfair Display display type, bevel button treatment, grid surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Dreamy, cinematic, a little nostalgic. Uppercase mono labels, evocative headlines.

## When to use it

Use this style for neonwave-style products: a nostalgic synthwave aesthetic: deep indigo skies, hot pink and cyan gradients, scanlines and horizon grids that make interfaces feel like a 1986 arcade dream. It fits vaporwave brand directions that want sunset gradients, chrome type, grid horizons..

## Typography

- Display: **Playfair Display** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#12082B` |
| surface | `#1C0F42` |
| ink | `#FDF4FF` |
| muted | `#C4B5FD` |
| accent | `#FF4FD8` |
| accent2 | `#22D3EE` |
| accent3 | `#FDE047` |

## Shape, border, shadow

- Radius: `14px`
- Border: `1px solid rgba(255,79,216,0.35)`
- Shadow: `0 0 0 1px rgba(34,211,238,0.18), 0 18px 46px rgba(255,79,216,0.22)`

## Motion

Smooth 220–320ms ease-out with neon glows that pulse slowly behind hero elements.

## Design rules (follow these)

- Set backgrounds to deep indigo and layer pink-to-cyan gradients on key surfaces.
- Headlines use Bricolage 800 with a subtle gradient text fill; labels use uppercase mono.
- Accent every primary CTA with a magenta glow and cyan outline.
- Use thin horizon grid lines or scanline overlays at low opacity for atmosphere.
- Keep body text near-white for contrast; never use grey-on-purple body copy.

## Avoid

- Light backgrounds
- Muddy low-contrast gradients
- Rounded 32px+ pill shapes everywhere
- Stock clip-art suns

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#12082B` |
| `--k-surface` | `#1C0F42` |
| `--k-ink` | `#FDF4FF` |
| `--k-accent` | `#FF4FD8` |
| `--k-accent-2` | `#22D3EE` |
| `--k-radius` | `14px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/vaporwave.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Playfair Display, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#12082B` and card background as `#1C0F42`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/vaporwave.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
