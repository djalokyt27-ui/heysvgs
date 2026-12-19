# Agent UI guide — build interfaces in HeySVGs UI styles

This guide tells an AI agent how to reproduce or extend any of the 150 HeySVGs UI theme labs (12 categories, 14 layout families x 3 variants, 19 bundled fonts, 17 button treatments, 12 surface patterns) — plus the 10 Stitch Studio full-page designs in studio/ — in a new project. It is the master reference; per-style details are in `docs/styles/<slug>.md` and the full index is in `docs/UI-STYLES.md`.

## Stack

- HTML + CSS + a tiny vanilla JS file. No build step, no framework, no dependencies.
- Fonts: 19 bundled OFL families in `assets/fonts/` — Bricolage Grotesque, DM Sans and JetBrains Mono (kit defaults) plus the pack declared in `assets/fonts/pack-fonts.css`. Each style sets `--k-display`, `--k-body` and `--k-mono`.
- Icons: Hackpack's 24×24 stroke icons (`stroke="currentColor"`), recolor with CSS `color`.
- Illustrations/creatures/badges/backgrounds: Hackpack SVGs, retint with `--hp-*` CSS variables.

## Fonts (names to use exactly)

| Name | Use |
| --- | --- |
| Bricolage Grotesque | Display headlines, big numbers, card titles. Weights 700–800, tight tracking. |
| DM Sans | Body copy, buttons, forms. Weights 400–700. |
| JetBrains Mono | Labels, tags, code, terminal styles. Weights 500 and 600. |

Google Fonts URLs:
- Bricolage Grotesque: https://fonts.google.com/specimen/Bricolage+Grotesque
- DM Sans: https://fonts.google.com/specimen/DM+Sans
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono

Local files:
- Bricolage Grotesque: `assets/fonts/bricolage-grotesque.woff2`
- DM Sans: `assets/fonts/dm-sans.woff2`
- JetBrains Mono: `assets/fonts/jetbrains-mono-500.woff2 and jetbrains-mono-600.woff2`

## Token contract

Every style exposes the same six kit tokens. Set them on `:root` or `body` and the whole kit follows.

```css
:root {
  --k-bg: #F5F1E2;
  --k-surface: #FFFFFF;
  --k-ink: #111111;
  --k-accent: #C8FF2E;
  --k-accent-2: #FF6B3D;
  --k-radius: 6px;
}
```

Extended Hackpack color variables (used by SVGs): `--hp-accent`, `--hp-accent-2`, `--hp-accent-3`, `--hp-ink`, `--hp-surface`, `--hp-sky`, `--hp-pink`, `--hp-yellow`, `--hp-mint`, `--hp-lilac`. Map `--hp-*` to the same values as `--k-*` for consistency.

## Component classes (from kit.css)

- Buttons: `.k-btn`, `.k-btn-primary`, `.k-btn-secondary`, `.k-btn-ghost`, `.k-btn-icon`
- Forms: `.k-label`, `.k-input`, `.k-hint`, `.k-check`, `.k-toggle`
- Cards: `.k-card`, `.k-card-head`, `.k-card-title`, `.k-card-sub`, `.k-card-text`, `.k-card-money`
- Pills/badges: `.k-pill`, `.k-pill-accent`, `.k-pill-soft`
- Feedback: `.k-alert`, `.k-alert-ok`, `.k-alert-warn`, `.k-toast`
- Progress/loading: `.k-progress`, `.k-skeleton`, `.k-spinner`
- Tabs: `.k-tabset`, \.k-tabs`, `.k-tab`, `.k-panel`
- Avatars: `.k-avatar`, \.k-avatars`
- Lists: \.k-list`
- Marquee: \.k-marquee`, \.k-marquee-track`, \.k-marquee-half`
- Motion helpers: \.k-reveal`

## JavaScript behavior (kit.js)

kit.js wires up, with no configuration:

- Tabs: `[data-tab-group]` with `.k-tab[data-tab]` and `.k-panel[data-panel]`. Arrow keys move between tabs.
- Toggles: `.k-toggle` with `role="switch"` and `aria-checked`. Optional `data-toggle-label` + `data-on`/`data-off` to update a status text.
- Toasts: any element with `data-toast="message"` shows a toast.
- Copy: `[data-copy-snippet]` copies the HTML inside the sibling `<template class="k-snippet">`.
- Reveals: `.k-reveal` fades/slides in on scroll via IntersectionObserver.

## Motion and accessibility

- Respect `prefers-reduced-motion: reduce` — disable transitions and animations.
- Focus rings use `--k-accent`; keep them visible.
- Toasts use `role="status"` + `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.
- Tabs are keyboard operable.

## Replicate a style in 5 steps

1. Pick a style from `docs/UI-STYLES.md` and read its brief in `docs/styles/<slug>.md`.
2. Copy `styles/kit.css` + `styles/kit.js` (and `styles/site.css` if you want the showcase layout).
3. Set the six `--k-*` tokens to the style's defaults.
4. Load Bricolage Grotesque, DM Sans, JetBrains Mono.
5. Use the component classes; they read only from tokens.

## SVG usage

- Icons: inline the SVG, set CSS `color` (they use `stroke="currentColor"`).
- Illustrations/creatures/badges/backgrounds: inline the SVG, set `--hp-*` variables on a parent.
- Animated SVGs use SMIL and play in `<img>` and inline with no JS. Pause with `svg.pauseAnimations()` for reduced motion.

## Reference

- Style index: `docs/UI-STYLES.md`
- Per-style briefs: `docs/styles/<slug>.md`
- Live demos: `styles/<slug>.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`, `styles/site.css`
