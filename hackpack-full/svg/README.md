# Hackpack SVG pack

447 editable vector files for hackathon interfaces.

```
icons/           161 stroke icons, 24 × 24, currentColor
illustrations/   32 spot illustrations, 320 × 220
creatures/       64 cute characters, 240 × 240
animated/        174 animated SVGs, 200 × 200, SMIL motion
badges/          8 achievement badges, 160 × 160, editable text
backgrounds/     8 backdrops, 1200 × 800
manifest.json    name, description, tags, dimensions, layers, file path, and byte size for every asset
```

## Editing

- Every file has a `<title>`, a `<desc>`, unique prefixed ids, and `data-layer` groups.
- Colors in illustrations, badges, backgrounds, and creatures come from CSS custom properties with fallbacks: `--hp-accent`, `--hp-accent-2`, `--hp-accent-3`, `--hp-ink`, `--hp-surface`, `--hp-sky`, `--hp-pink`, `--hp-yellow`, `--hp-mint`, `--hp-lilac`.
- Icons use `stroke="currentColor"` and inherit CSS `color`.
- Animated SVGs use SMIL `<animate>` elements and play in `<img>` tags and inline with no JavaScript. Pause with `svg.pauseAnimations()`.
- No embedded bitmaps, no external assets. Plain SVG 1.1-compatible markup.

## Quick use

Inline an illustration or background, then retint it from a parent:

```html
<div class="promo" style="--hp-accent:#1D6BFF; --hp-accent-2:#00B8A9; --hp-accent-3:#C9FF4A;">
  <!-- paste the SVG source here -->
</div>
```

Icons:

```html
<span class="icon" style="color:#6C4DFF">
  <!-- paste svg/icons/rocket.svg here -->
</span>
```

Open an asset in Figma, Illustrator, or Inkscape to edit paths directly. Each scene's outer frame is its own `frame-outline` layer; remove it for a full-bleed background.

See `manifest.json` for descriptions, tags, layers, and the exact file list.
