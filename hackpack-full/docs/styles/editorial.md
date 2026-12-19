# Editorial — UI style brief for AI agents

> Slug: `editorial` · Category: **Editorial & Print** (`editorial`) · Layout design: **Editorial Columns** (`data-design="editorial" data-variant="0"`) · Visual signature: **DM Serif Display / Libre Baskerville / Space Mono**, **editorial** buttons, **paper** surface · Demo product: **Margin** · HeySVGs v3.5

## What this style is

A magazine-style layout: huge tight headlines, hairline rules, serif-free body text at book measure, numbered sections, and lots of white space.

Tagline: *Cream paper, black ink, one red accent.*

Category: **Editorial & Print** — Magazines, newspapers, journals, catalogs and print-inspired layouts.

Layout design: **Editorial Columns** — Masthead header, ruled hero columns, drop cap and hairline component sheets. Reuse the structure (navigation, hero composition, component arrangement) from `styles/editorial.html` and the shared `styles/designs.css` rules for `data-design="editorial"` so the result is not just a recolour. The style's signature (DM Serif Display display type, editorial button treatment, paper surface pattern set as data-type, data-btn and data-pattern on the body) is defined in styles/signatures.css and assets/fonts/pack-fonts.css.

Voice: Measured, observant, first person plural or singular. No hype words.

## When to use it

Use this style for margin-style products: a magazine-style layout: huge tight headlines, hairline rules, serif-free body text at book measure, numbered sections, and lots of white space. It fits editorial brand directions that want cream paper, black ink, one red accent..

## Typography

- Display: **DM Serif Display** (weights 700–800, tight tracking, letter-spacing -0.03em to -0.05em).
- Body: **Libre Baskerville** (weights 400–600, line-height 1.5–1.65).
- Mono / labels: **Space Mono** (weights 500–600).

Shared font files (bundled, offline): `assets/fonts/bricolage-grotesque.woff2`, `assets/fonts/dm-sans.woff2`, `assets/fonts/jetbrains-mono-500.woff2`, `assets/fonts/jetbrains-mono-600.woff2`. Google Fonts links: https://fonts.google.com/specimen/Bricolage+Grotesque, https://fonts.google.com/specimen/DM+Sans, https://fonts.google.com/specimen/JetBrains+Mono. The rest of the 19-family pack is declared in assets/fonts/pack-fonts.css and mapped per style through --k-display, --k-body and --k-mono.

Font stacks:
- Display: `'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif`
- Body: `'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace`

## Color palette

| Role | Value |
| --- | --- |
| bg | `#FAF6EC` |
| surface | `#FFFDF8` |
| ink | `#16130E` |
| muted | `#6B6457` |
| accent | `#C2402A` |
| accent2 | `#1E4D3B` |
| accent3 | `#C9A227` |

## Shape, border, shadow

- Radius: `0px`
- Border: `1.5px solid #16130E`
- Shadow: `none`

## Motion

Almost none. Links underline in 160ms. Sections fade up 8px once on scroll.

## Design rules (follow these)

- Background is warm cream (#FAF6EC). Cards are near-white with a 1.5px ink border and no shadow, or just a top rule.
- Headlines: Bricolage Grotesque 700–800, size 48–88px, line-height 0.98, letter-spacing -0.04em. Keep them tight and large.
- Body copy sits at 62–70 characters per line, 17–18px, line-height 1.6, DM Sans 400.
- Section labels are JetBrains Mono, uppercase, 11px, with a number like 01 / 02 / 03.
- One red accent (#C2402A) for links and primary actions. Deep green (#1E4D3B) is a quiet secondary.
- Use zero radius, hairline rules between sections, and generous vertical spacing (96–140px).

## Avoid

- Drop shadows
- Rounded buttons
- Gradients
- Neon colors

## CSS tokens

Apply these as CSS custom properties on `body` or a root wrapper, then reference them from components.

| Token | Default |
| --- | --- |
| `--k-bg` | `#FAF6EC` |
| `--k-surface` | `#FFFDF8` |
| `--k-ink` | `#16130E` |
| `--k-accent` | `#C2402A` |
| `--k-accent-2` | `#1E4D3B` |
| `--k-radius` | `0px` |

The kit uses `--k-*` tokens mapped from these values in `styles/kit.css`. Override the kit tokens (`--k-bg`, `--k-surface`, `--k-ink`, `--k-accent`, `--k-accent-2`, `--k-radius`) to retheme.

## Component patterns

The live component lab for this style lives at `styles/editorial.html`. It ships 8 components, all styled only by `kit.css` tokens:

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
3. Load this style's fonts (DM Serif Display, Libre Baskerville, Space Mono) from `assets/fonts/` or Google Fonts.
4. Use the component classes above; they read only from tokens, so retheming is one block of CSS.
5. For motion, respect `prefers-reduced-motion`: the kit disables transitions when it is set.
6. Keep the page background as `#FAF6EC` and card background as `#FFFDF8`.

## Accessibility notes

- Focus rings use `--k-accent`. Keep contrast ≥ 4.5:1 for body text.
- All interactive controls in the kit are keyboard operable; tabs support arrow keys.
- Toasts use `role="status"` and `aria-live="polite"`.
- Progress bars expose `role="progressbar"` with `aria-valuenow/min/max`.

## Reference

- Live site: `styles/editorial.html`
- Shared kit: `styles/kit.css`, `styles/kit.js`
- Master guide: `docs/AGENT-UI-GUIDE.md`
- All styles compared: `docs/UI-STYLES.md`
