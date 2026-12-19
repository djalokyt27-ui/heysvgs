# Glassmorphism — UI style brief for AI agents

> Slug: `glass` · Category: **Futurist & 3D** (`futurist`) · Layout design: **Glass & Spatial** (`data-design="futurist" data-variant="0"`) · Visual signature: **Manrope / Manrope / JetBrains Mono**, **glass** buttons, **mesh** surface · Demo product: **prism.** · HeySVGs v3.5

## What this style is

Translucent layers with background blur, thin light borders, soft inner highlights, and a deep violet-to-blue gradient behind everything.

Tagline: *Frosted panels floating over deep color.*

Category: **Futurist & 3D** — Glass, chrome, iridescent gradients, spatial UI and next-generation surfaces.

Layout design: **Glass & Spatial** — Floating glass panes, gradient orb stage and bento glasscards. Reuse the structure (navigation, hero composition, component arrangement) from `styles/glass.html` and the shared `styles/designs.css` rules for `data-design="futurist"` so the result is not just a recolour. The style's signature (Manrope display type, glass button treatment, mesh surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Calm and precise. Short sentences. No exclamation marks.

## When to use it

Use this style for prism.-style products: translucent layers with background blur, thin light borders, soft inner highlights, and a deep violet-to-blue gradient behind everything. It fits glassmorphism brand directions that want frosted panels floating over deep color..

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
| bg | `#0B1026` |
| surface | `rgba(255,255,255,0.08)` |
| ink | `#F6F4FF` |
| muted | `#B9B6D6` |
| accent | `#8B7BFF` |
| accent2 | `#4FD8FF` |
| accent3 | `#FF8FD8` |

## Shape, border, shadow

- Radius: `24px`
- Border: `1px solid rgba(255,255,255,0.18)`
- Shadow: `0 24px 70px rgba(2,6,23,0.45)`

## Motion

Slow and glassy: 280–420ms ease-out fades, 6px lifts, soft glow on hover.

## Design rules (follow these)

- Place every panel on a colorful gradient or image. Backdrop blur alone does nothing on flat color.
- Panel fill is white at 6–10% opacity, border is white at 16–20% opacity, plus a 1px inner top highlight.
- Use radius 20–28px. Pills and inputs go fully round.
- Backgrounds are deep indigo with violet, cyan, and magenta light blobs, blurred 70–100px.
- Body text is near-white (#F6F4FF). Secondary text is #B9B6D6 or lower opacity white.
- Primary buttons use a violet-to-cyan gradient with a soft glow; secondary buttons are translucent glass.

## Avoid

- Black text on glass
- Opaque bright cards
- Too many blur layers (hurts low-end phones)
- Heavy borders

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#0B1026` |
| `--k-surface` | `rgba(255,255,255,0.08)` |
| `--k-ink` | `#F6F4FF` |
| `--k-accent` | `#8B7BFF` |
| `--k-accent-2` | `#4FD8FF` |
| `--k-radius` | `24px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/glass.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
6. Keep the page background as `#0B1026` and card background as `linear-gradient(135deg, #1B1446, #0E3B5C)`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/glass.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
