# Terminal — UI style brief for AI agents

> Slug: `terminal` · Category: **Dark & Neon** (`dark-tech`) · Layout design: **Terminal / Neon Dark** (`data-design="dark" data-variant="0"`) · Visual signature: **JetBrains Mono / JetBrains Mono / JetBrains Mono**, **neon** buttons, **scan** surface · Demo product: **hack@shell** · HeySVGs v3.5

## What this style is

A pitch-black green screen with monospace type, prompt markers, blinking cursors, scanlines, and terse command-driven layouts.

Tagline: *Green phosphor, monospace, command line energy.*

Category: **Dark & Neon** — Dark-mode developer tools, neon arcades, hacker terminals and crypto dashboards.

Layout design: **Terminal / Neon Dark** — Terminal chrome, command-line hero and console-style component panes. Reuse the structure (navigation, hero composition, component arrangement) from `styles/terminal.html` and the shared `styles/designs.css` rules for `data-design="dark"` so the result is not just a recolour. The style's signature (JetBrains Mono display type, neon button treatment, scan surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Terse and technical. Imperative verbs. Lowercase. Show commands and output.

## When to use it

Use this style for hack@shell-style products: a pitch-black green screen with monospace type, prompt markers, blinking cursors, scanlines, and terse command-driven layouts. It fits terminal brand directions that want green phosphor, monospace, command line energy..

## Typography

- Display: **JetBrains Mono** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **JetBrains Mono** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **JetBrains Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#06110B` |
| surface | `#0B1D13` |
| ink | `#B9FFD0` |
| muted | `#6FB88A` |
| accent | `#39FF88` |
| accent2 | `#FFD166` |
| accent3 | `#5CC8FF` |

## Shape, border, shadow

- Radius: `2px`
- Border: `1px solid #1C4A2E`
- Shadow: `0 0 24px rgba(57,255,136,0.12)`

## Motion

Typing, blinking carets (1s steps), instant 80–120ms hover states. No easing curves.

## Design rules (follow these)

- Set every font to JetBrains Mono. Body 14–15px, line-height 1.65.
- Use a near-black green background (#06110B) and phosphor text (#B9FFD0). Bright green (#39FF88) is for primary actions and prompts.
- Prefix headings or key lines with $, >, or #. Add a blinking block cursor after the hero headline.
- Panels are 1px bordered boxes with a tiny uppercase title bar. Radius is 0–2px.
- Add a faint scanline overlay (repeating-linear-gradient, 3–4% opacity) and a subtle green glow on focus.
- Accent two is amber (#FFD166) for warnings; accent three is cyan (#5CC8FF) for links.

## Avoid

- Rounded 20px cards
- Soft pastel fills
- Proportional display fonts
- Drop shadows in color

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#06110B` |
| `--k-surface` | `#0B1D13` |
| `--k-ink` | `#B9FFD0` |
| `--k-accent` | `#39FF88` |
| `--k-accent-2` | `#FFD166` |
| `--k-radius` | `2px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/terminal.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (JetBrains Mono, JetBrains Mono, JetBrains Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#06110B` and card background as `#07160E`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/terminal.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
