# Paper craft — UI style brief for AI agents

> Slug: `papercraft` · Category: **Craft & Tactile** (`craft`) · Layout design: **Paper & Craft** (`data-design="craft" data-variant="0"`) · Visual signature: **Fraunces / Libre Franklin / Space Mono**, **stamp** buttons, **paper** surface · Demo product: **fold.** · HeySVGs v3.5

## What this style is

Torn edges, stacked paper sheets, soft drop shadows, and a warm cream palette. Looks like a careful hand-made mockup.

Tagline: *Layered paper, soft shadows, handmade warmth.*

Category: **Craft & Tactile** — Pottery, letterpress, leather, quilt and handmade material warmth.

Layout design: **Paper & Craft** — Paper sheets, washi tape corners, stamp marks and dashed stitched borders. Reuse the structure (navigation, hero composition, component arrangement) from `styles/papercraft.html` and the shared `styles/designs.css` rules for `data-design="craft"` so the result is not just a recolour. The style's signature (Fraunces display type, stamp button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Warm, calm, craft-focused. Short sentences. Plain words.

## When to use it

Use this style for fold.-style products: torn edges, stacked paper sheets, soft drop shadows, and a warm cream palette. looks like a careful hand-made mockup. It fits paper craft brand directions that want layered paper, soft shadows, handmade warmth..

## Typography

- Display: **Fraunces** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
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
| bg | `#F4EFE3` |
| surface | `#FFFFFF` |
| ink | `#2B2418` |
| muted | `#7A6F5C` |
| accent | `#E8743B` |
| accent2 | `#4F8A5B` |
| accent3 | `#D9B34A` |

## Shape, border, shadow

- Radius: `14px`
- Border: `1px solid rgba(43,36,24,0.12)`
- Shadow: `0 1px 0 rgba(43,36,24,0.06), 0 12px 24px rgba(43,36,24,0.10)`

## Motion

Gentle and paper-like: 220-320ms ease-out, 2-4px lifts, soft fades. No bounce.

## Design rules (follow these)

- Background is warm cream (#F4EFE3). Cards are white with a tiny top highlight and a soft layered shadow.
- Use 12-16px radius and 1px low-contrast borders. Keep shadows soft and offset downward.
- Primary accent is burnt orange (#E8743B), secondary is forest green (#4F8A5B), tertiary is honey (#D9B34A).
- Headlines use Bricolage Grotesque 700 with normal tracking. Body is DM Sans 400 at 16-17px.
- Add subtle paper texture with a faint noise overlay at 4-6% opacity.
- Keep motion quiet: small lifts, fades, and gentle rotations. No spinning or flashing.

## Avoid

- Neon colors
- Hard 3px borders
- Glass blur
- Sharp 0px corners

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#F4EFE3` |
| `--k-surface` | `#FFFFFF` |
| `--k-ink` | `#2B2418` |
| `--k-accent` | `#E8743B` |
| `--k-accent-2` | `#4F8A5B` |
| `--k-radius` | `14px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/papercraft.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (Fraunces, Libre Franklin, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#F4EFE3` and card background as `#FFFFFF`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/papercraft.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
