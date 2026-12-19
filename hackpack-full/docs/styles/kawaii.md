# Kawaii pastel — UI style brief for AI agents

> Slug: `kawaii` · Category: **Playful & Cute** (`playful`) · Layout design: **Playful Stickers** (`data-design="playful" data-variant="0"`) · Visual signature: **Baloo 2 / Fredoka / Space Mono**, **orb** buttons, **dots** surface · Demo product: **softly** · HeySVGs v3.5

## What this style is

Bubble-gum pastels, very round corners, squishy shadows, and a friendly creature in every section. Cute without becoming unreadable.

Tagline: *Soft shapes, blush colors, and cute creatures.*

Category: **Playful & Cute** — Candy colours, rounded shapes, toys, comics and friendly consumer apps.

Layout design: **Playful Stickers** — Bubble navigation, tilted sticker cards, blob art and bouncy layouts. Reuse the structure (navigation, hero composition, component arrangement) from `styles/kawaii.html` and the shared `styles/designs.css` rules for `data-design="playful"` so the result is not just a recolour. The style's signature (Baloo 2 display type, orb button treatment, dots surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Warm, encouraging, simple. Say “you” and “we”. Keep exclamation marks rare.

## When to use it

Use this style for softly-style products: bubble-gum pastels, very round corners, squishy shadows, and a friendly creature in every section. cute without becoming unreadable. It fits kawaii pastel brand directions that want soft shapes, blush colors, and cute creatures..

## Typography

- Display: **Baloo 2** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Fredoka** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FFF3F8` |
| surface | `#FFFFFF` |
| ink | `#3B2A44` |
| muted | `#8A7694` |
| accent | `#FF7EB6` |
| accent2 | `#A78BFA` |
| accent3 | `#7DE3C3` |

## Shape, border, shadow

- Radius: `28px`
- Border: `2px solid #FFFFFF`
- Shadow: `0 10px 0 rgba(255,126,182,0.22), 0 18px 40px rgba(167,139,250,0.16)`

## Motion

Gentle and bouncy: 300–500ms cubic-bezier(.34,1.56,.64,1), 4–6px hops, floating creatures.

## Design rules (follow these)

- Background is warm blush (#FFF3F8). Cards are pure white with 20–28px radius and very soft lilac shadows.
- Primary accent is bubblegum pink, secondary is lilac, tertiary is mint. Keep ink plum (#3B2A44), never pure black.
- Buttons are pill-shaped, 2–3px white border, and lift 2px with a soft glow on hover.
- Use Bricolage Grotesque 700 for headings with normal tracking; DM Sans 500 for body.
- Drop a creature SVG beside headings, in empty states, and in the hero. Keep them at 96–180px.
- Motion is playful but short: hover hops, gentle float on illustrations, no spinning or flashing.

## Avoid

- Pure black text
- Sharp 90° corners
- Heavy borders
- Aggressive all-caps

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FFF3F8` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#3B2A44` |
| `--k-accent` | `#FF7EB6` |
| `--k-accent-2` | `#A78BFA` |
| `--k-radius` | `28px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/kawaii.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Baloo 2, Fredoka, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FFF3F8` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/kawaii.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
