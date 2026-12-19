// Hackpack — eight 1200×800 editable backgrounds / backdrops.
// Each file is built from layers (base, pattern, shapes, accents) and uses
// CSS custom properties so a whole scene can be retinted in one line.

import { P, MONO } from './palette.mjs';

const n = (v) => Number(v.toFixed(1));

function starPath(cx, cy, outer, inner, points = 5, rotation = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rotation + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`);
  }
  return `M${pts.join(' L')} Z`;
}

// No remote font imports inside SVGs. The site supplies fonts via CSS.
const style = '';

export const backgrounds = [
  // 1 ─────────────────────────────────────────────────────────────── Grid paper
  {
    slug: 'grid-paper', name: 'Grid paper', width: 1200, height: 800,
    desc: 'A warm off-white sheet with fine and bold grid lines, soft color washes, crop marks, and a few geometric accents at the edges.',
    tags: ['grid', 'paper', 'light', 'wireframe', 'background', 'clean', 'notes'],
    defs: `
      <pattern id="grid-minor" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="${P.ink}" stroke-width="1" opacity=".08"/>
      </pattern>
      <pattern id="grid-major" width="200" height="200" patternUnits="userSpaceOnUse">
        <path d="M200 0H0V200" fill="none" stroke="${P.ink}" stroke-width="1.6" opacity=".13"/>
      </pattern>
      <radialGradient id="wash-one" cx=".14" cy=".12" r=".7">
        <stop offset="0" stop-color="${P.accent}" stop-opacity=".2"/><stop offset="1" stop-color="${P.accent}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="wash-two" cx=".9" cy=".94" r=".62">
        <stop offset="0" stop-color="${P.yellow}" stop-opacity=".42"/><stop offset="1" stop-color="${P.yellow}" stop-opacity="0"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="${P.surface}"/>
        <rect width="1200" height="800" fill="url(#wash-one)"/>
        <rect width="1200" height="800" fill="url(#wash-two)"/>
      </g>
      <g id="grid" data-layer="grid">
        <rect width="1200" height="800" fill="url(#grid-minor)"/>
        <rect width="1200" height="800" fill="url(#grid-major)"/>
        <path d="M200 0V80M300 0V40M500 0V80M700 0V40M900 0V80M1100 0V40" stroke="${P.ink}" stroke-width="2" opacity=".18"/>
        <path d="M0 200H80M0 400H40M0 600H80M1200 200H1120M1200 400H1160M1200 600H1120" stroke="${P.ink}" stroke-width="2" opacity=".18"/>
      </g>
      <g id="shapes" data-layer="shapes">
        <circle cx="1040" cy="118" r="210" fill="${P.accent}" opacity=".07"/>
        <circle cx="1040" cy="118" r="190" fill="none" stroke="${P.accent}" stroke-width="3" opacity=".55"/>
        <circle cx="1040" cy="118" r="132" fill="none" stroke="${P.accent}" stroke-width="2.5" stroke-dasharray="4 14" opacity=".55"/>
        <rect x="1010" y="596" width="150" height="140" rx="30" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3" transform="rotate(-12 1085 666)"/>
        <path d="${starPath(1068, 664, 30, 12, 5, -100)}" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round" transform="rotate(-12 1085 666)"/>
        <circle cx="106" cy="646" r="108" fill="${P.accent2}" opacity=".9"/>
        <circle cx="106" cy="646" r="138" fill="none" stroke="${P.ink}" stroke-width="2.5" stroke-dasharray="3 12" opacity=".45"/>
        <path d="M42 742 C62 720 42 692 68 672 C84 660 104 668 108 682" fill="none" stroke="${P.surface}" stroke-width="8" stroke-linecap="round"/>
        <path d="M64 26 H146 V74 H96 V108" fill="none" stroke="${P.pink}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g id="marks" data-layer="marks" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round">
        <path d="M40 70V40H70M1130 40H1160V70M40 730V760H70M1130 760H1160V730" opacity=".6"/>
        <g opacity=".4">
          <path d="M600 372V388M592 380H608"/>
          <path d="M400 220V232M394 226H406"/>
          <path d="M820 580V592M814 586H826"/>
        </g>
        <circle cx="200" cy="400" r="7" fill="${P.surface}"/>
        <path d="M200 388V412M188 400H212" opacity=".55"/>
        <circle cx="1000" cy="400" r="7" fill="${P.surface}"/>
        <path d="M1000 388V412M988 400H1012" opacity=".55"/>
      </g>
      <g id="accents" data-layer="accents">
        <path d="M760 90l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4 12-24Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="820" cy="716" r="12" fill="${P.accent}"/>
        <circle cx="862" cy="700" r="6" fill="${P.accent}"/>
        <circle cx="350" cy="132" r="9" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.6"/>
      </g>`,
  },

  // 2 ─────────────────────────────────────────────────────────────── Halftone dots
  {
    slug: 'halftone-dots', name: 'Halftone dots', width: 1200, height: 800,
    desc: 'A soft lilac backdrop where a violet dot screen fades toward the center, framed by a peach blob, a yellow disc, and a pink ring.',
    tags: ['dots', 'halftone', 'pattern', 'light', 'pop', 'background', 'soft'],
    defs: `
      <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="3.7" fill="${P.accent}"/>
      </pattern>
      <radialGradient id="fade" cx=".5" cy=".48" r=".72">
        <stop offset=".18" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".56" stop-color="#fff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#fff" stop-opacity="1"/>
      </radialGradient>
      <mask id="dots-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800">
        <rect width="1200" height="800" fill="url(#fade)"/>
      </mask>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="#F5F1FF"/>
      </g>
      <g id="large-shapes" data-layer="large-shapes">
        <path d="M870 -40 C1010 20 1170 40 1240 160 C1280 250 1230 380 1110 410 C990 440 900 360 860 250 C820 140 800 20 870 -40 Z" fill="${P.accent2}" opacity=".92"/>
        <path d="M930 28 C1020 60 1130 100 1150 190" fill="none" stroke="${P.surface}" stroke-width="10" stroke-linecap="round" opacity=".45"/>
        <circle cx="96" cy="678" r="170" fill="${P.yellow}"/>
        <circle cx="96" cy="678" r="120" fill="none" stroke="${P.surface}" stroke-width="10" opacity=".55"/>
        <circle cx="1006" cy="660" r="104" fill="none" stroke="${P.pink}" stroke-width="26"/>
        <circle cx="1006" cy="660" r="60" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.5"/>
        <path d="M1006 628l9 18 20 3-15 14 4 20-18-10-18 10 4-20-15-14 20-3 9-18Z" fill="${P.surface}"/>
      </g>
      <g id="halftone" data-layer="halftone" mask="url(#dots-mask)">
        <rect width="1200" height="800" fill="url(#dots)"/>
      </g>
      <g id="accents" data-layer="accents">
        <rect x="80" y="96" width="196" height="128" rx="28" fill="${P.surface}" stroke="${P.ink}" stroke-width="4" transform="rotate(-8 178 160)"/>
        <rect x="110" y="124" width="78" height="16" rx="8" fill="${P.accent}" transform="rotate(-8 178 160)"/>
        <rect x="110" y="152" width="122" height="12" rx="6" fill="${P.ink}" opacity=".2" transform="rotate(-8 178 160)"/>
        <rect x="110" y="176" width="92" height="12" rx="6" fill="${P.ink}" opacity=".2" transform="rotate(-8 178 160)"/>
        <path d="M372 118 C398 78 440 82 438 118 C436 148 392 148 400 186 C406 214 454 210 476 178" fill="none" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/>
        <path d="${starPath(378, 640, 42, 17, 4)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="${starPath(820, 104, 30, 12, 4)}" fill="${P.accent3}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M700 704v40M680 724h40" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="1058" cy="110" r="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>
      </g>`,
  },

  // 3 ─────────────────────────────────────────────────────────────── Aurora mesh
  {
    slug: 'aurora-mesh', name: 'Aurora mesh', width: 1200, height: 800,
    desc: 'A deep space gradient with blurred violet, orange, lime, and pink light blooms, fine orbit rings, small stars, and film grain.',
    tags: ['dark', 'gradient', 'aurora', 'mesh', 'glow', 'hero', 'ai', 'space'],
    defs: `
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0C091A"/><stop offset=".5" stop-color="#17102E"/><stop offset="1" stop-color="#0F0B1E"/>
      </linearGradient>
      <filter id="blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="62"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <radialGradient id="vignette" cx=".5" cy=".5" r=".75">
        <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="url(#sky)"/>
      </g>
      <g id="light-blooms" data-layer="light-blooms" filter="url(#blur)">
        <ellipse cx="280" cy="170" rx="330" ry="210" fill="${P.accent}" opacity=".78"/>
        <ellipse cx="930" cy="210" rx="310" ry="200" fill="${P.accent2}" opacity=".62"/>
        <ellipse cx="600" cy="690" rx="420" ry="180" fill="${P.accent3}" opacity=".42"/>
        <ellipse cx="1010" cy="640" rx="240" ry="170" fill="${P.pink}" opacity=".55"/>
        <ellipse cx="110" cy="660" rx="220" ry="150" fill="${P.sky}" opacity=".35"/>
      </g>
      <g id="orbits" data-layer="orbits" fill="none">
        <circle cx="600" cy="400" r="188" stroke="${P.surface}" stroke-width="1.6" opacity=".2"/>
        <circle cx="600" cy="400" r="268" stroke="${P.surface}" stroke-width="1.6" stroke-dasharray="4 14" opacity=".28"/>
        <circle cx="600" cy="400" r="350" stroke="${P.surface}" stroke-width="1.4" opacity=".14"/>
        <circle cx="600" cy="400" r="440" stroke="${P.surface}" stroke-width="1.6" stroke-dasharray="2 18" opacity=".18"/>
        <path d="M600 212 C720 212 788 300 788 400" stroke="${P.accent3}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
        <path d="M600 588 C480 588 412 500 412 400" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      </g>
      <g id="stars" data-layer="stars">
        <g fill="${P.surface}">
          <circle cx="92" cy="82" r="2.6" opacity=".9"/><circle cx="176" cy="148" r="1.8" opacity=".6"/><circle cx="236" cy="60" r="2" opacity=".7"/>
          <circle cx="420" cy="106" r="2.2" opacity=".8"/><circle cx="520" cy="48" r="1.6" opacity=".5"/><circle cx="690" cy="98" r="2.4" opacity=".85"/>
          <circle cx="792" cy="58" r="1.8" opacity=".6"/><circle cx="1010" cy="92" r="2.6" opacity=".9"/><circle cx="1104" cy="164" r="2" opacity=".6"/>
          <circle cx="1150" cy="70" r="1.6" opacity=".5"/><circle cx="1148" cy="386" r="2" opacity=".55"/><circle cx="54" cy="420" r="2.2" opacity=".6"/>
          <circle cx="86" cy="742" r="2" opacity=".6"/><circle cx="1140" cy="748" r="2.4" opacity=".7"/><circle cx="392" cy="744" r="1.8" opacity=".5"/>
        </g>
        <path d="${starPath(148, 286, 12, 3.8, 4)}" fill="${P.accent3}" opacity=".85"/>
        <path d="${starPath(1064, 300, 10, 3.2, 4)}" fill="${P.yellow}" opacity=".85"/>
        <path d="${starPath(912, 110, 8, 2.6, 4)}" fill="${P.surface}" opacity=".8"/>
      </g>
      <g id="horizon" data-layer="horizon">
        <path d="M0 590 C220 548 360 610 600 590 C840 570 980 520 1200 566" fill="none" stroke="${P.surface}" stroke-width="1.6" opacity=".22"/>
      </g>
      <g id="grain-layer" data-layer="grain-layer">
        <rect width="1200" height="800" filter="url(#grain)" opacity=".16"/>
        <rect width="1200" height="800" fill="url(#vignette)"/>
      </g>`,
  },

  // 4 ─────────────────────────────────────────────────────────────── Circuit board
  {
    slug: 'circuit-board', name: 'Circuit board', width: 1200, height: 800,
    desc: 'A dark indigo circuit board with glowing lime traces, a large processor chip, solder pads, and a plus-mark grid.',
    tags: ['circuit', 'tech', 'chip', 'hardware', 'dark', 'hack', 'background', 'ai'],
    defs: `
      <linearGradient id="board" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#201547"/><stop offset="1" stop-color="#120D2C"/>
      </linearGradient>
      <pattern id="plus-grid" width="64" height="64" patternUnits="userSpaceOnUse">
        <path d="M32 27V37M27 32H37" stroke="${P.surface}" stroke-width="1.6" opacity=".14"/>
      </pattern>
      <radialGradient id="pad-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="${P.accent3}" stop-opacity=".55"/><stop offset="1" stop-color="${P.accent3}" stop-opacity="0"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="url(#board)"/>
        <rect width="1200" height="800" fill="url(#plus-grid)"/>
        <circle cx="140" cy="120" r="280" fill="${P.accent}" opacity=".22"/>
        <circle cx="1080" cy="700" r="300" fill="${P.accent2}" opacity=".12"/>
      </g>
      <g id="traces" data-layer="traces" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g id="traces-left" data-layer="traces-left">
          <path d="M-20 120 H150 L216 186 H358 L408 136 H520" stroke="${P.accent3}" stroke-width="4.5"/>
          <path d="M64 -20 V64 L126 126 H282 L332 76 H452" stroke="${P.surface}" stroke-width="3" opacity=".3"/>
          <path d="M-20 314 H92 L166 388 V510 L206 550 H320" stroke="${P.surface}" stroke-width="3" opacity=".28"/>
          <path d="M44 470 H148 L220 542 V642 H356 L392 606" stroke="${P.accent}" stroke-width="4.5" opacity=".9"/>
          <path d="M240 820 V716 L300 656 H430" stroke="${P.accent2}" stroke-width="4" opacity=".8"/>
          <path d="M560 60 H660 L720 120 V176" stroke="${P.accent3}" stroke-width="3.2" opacity=".8"/>
          <path d="M0 688 H68 L122 742 H228" stroke="${P.surface}" stroke-width="3" opacity=".25"/>
        </g>
        <g id="traces-right" data-layer="traces-right">
          <path d="M880 300 H796 L750 254 V158 H622" stroke="${P.accent3}" stroke-width="4.5"/>
          <path d="M880 380 H752 L704 428 V560 L668 596 H580" stroke="${P.surface}" stroke-width="3" opacity=".28"/>
          <path d="M1140 320 H1220" stroke="${P.accent3}" stroke-width="4.5"/>
          <path d="M1140 400 H1184 L1220 436" stroke="${P.surface}" stroke-width="3" opacity=".3"/>
          <path d="M1140 460 H1192 V560 L1152 600 H1060" stroke="${P.accent2}" stroke-width="4" opacity=".85"/>
          <path d="M980 520 V604 L928 656 H814" stroke="${P.surface}" stroke-width="3" opacity=".28"/>
          <path d="M1030 520 V674 L982 722 H902" stroke="${P.accent3}" stroke-width="4" opacity=".85"/>
          <path d="M700 176 H738 L784 222 V270" stroke="${P.accent2}" stroke-width="3.6" opacity=".8"/>
          <path d="M1110 190 H1220" stroke="${P.surface}" stroke-width="3" opacity=".25"/>
        </g>
      </g>
      <g id="components" data-layer="components">
        <g id="small-chip" data-layer="small-chip">
          <rect x="66" y="522" width="104" height="82" rx="12" fill="#2B1D5A" stroke="${P.accent2}" stroke-width="3"/>
          <rect x="84" y="540" width="68" height="46" rx="6" fill="none" stroke="${P.accent2}" stroke-width="2" opacity=".5"/>
          <path d="M96 593h44" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
          <g stroke="${P.accent2}" stroke-width="3" stroke-linecap="round">
            <path d="M70 610v24M90 610v24M110 610v24M130 610v24M150 610v24"/>
            <path d="M170 544h24M170 564h24M170 584h24"/>
          </g>
        </g>
        <g id="processor" data-layer="processor">
          <rect x="928" y="278" width="184" height="184" rx="24" fill="#2B1D5A" stroke="${P.accent3}" stroke-width="4"/>
          <rect x="952" y="302" width="136" height="136" rx="14" fill="#1B123F" stroke="${P.accent3}" stroke-width="2" opacity=".85"/>
          <path d="M1020 332 L982 388 H1008 L996 434 L1044 374 H1014 L1020 332 Z" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.5" stroke-linejoin="round"/>
          <g fill="${P.accent3}">
            <circle cx="944" cy="302" r="4"/><circle cx="1080" cy="302" r="4"/><circle cx="944" cy="438" r="4"/><circle cx="1080" cy="438" r="4"/>
          </g>
        </g>
      </g>
      <g id="pins" data-layer="pins" fill="none" stroke="${P.accent3}" stroke-width="3.4" stroke-linecap="round">
        <path d="M928 320 H888M928 360 H872M928 400 H888M928 440 H872"/>
        <path d="M1112 320 H1152M1112 360 H1168M1112 400 H1152M1112 440 H1168"/>
        <path d="M972 278 V238M1002 278 V222M1032 278 V238M1062 278 V222M1092 278 V238"/>
        <path d="M972 462 V502M1002 462 V518M1032 462 V502M1062 462 V518M1092 462 V502"/>
      </g>
      <g id="nodes" data-layer="nodes">
        <g fill="${P.accent3}">
          <circle cx="520" cy="136" r="7"/><circle cx="320" cy="550" r="7"/><circle cx="880" cy="320" r="8"/>
          <circle cx="880" cy="400" r="8"/><circle cx="880" cy="440" r="8"/><circle cx="1152" cy="320" r="7"/>
          <circle cx="1152" cy="400" r="7"/><circle cx="1060" cy="600" r="7"/><circle cx="430" cy="656" r="6"/>
          <circle cx="392" cy="606" r="6"/><circle cx="580" cy="596" r="6"/><circle cx="814" cy="656" r="6"/>
          <circle cx="720" cy="176" r="6"/><circle cx="784" cy="270" r="6"/><circle cx="452" cy="76" r="6" fill="${P.accent2}"/>
        </g>
        <g fill="${P.accent2}">
          <circle cx="356" cy="642" r="6"/><circle cx="902" cy="722" r="6"/><circle cx="1110" cy="190" r="6"/>
        </g>
        <g opacity=".45" fill="url(#pad-glow)">
          <circle cx="880" cy="320" r="26"/><circle cx="880" cy="400" r="26"/><circle cx="880" cy="440" r="26"/>
          <circle cx="1152" cy="320" r="24"/><circle cx="320" cy="550" r="24"/><circle cx="520" cy="136" r="24"/>
        </g>
      </g>
      <g id="accents" data-layer="accents" fill="none" stroke-linecap="round">
        <circle cx="152" cy="648" r="98" stroke="${P.accent3}" stroke-width="3" opacity=".55"/>
        <circle cx="152" cy="648" r="76" stroke="${P.accent3}" stroke-width="3" stroke-dasharray="3 12" opacity=".7"/>
        <circle cx="152" cy="648" r="20" fill="${P.accent}" stroke="${P.accent3}" stroke-width="3"/>
        <path d="M1070 108 H1140 V178" stroke="${P.accent3}" stroke-width="4"/>
        <path d="M600 700v28M586 714h28" stroke="${P.accent3}" stroke-width="4.5"/>
        <path d="M740 640v20M730 650h20" stroke="${P.surface}" stroke-width="3.5" opacity=".5"/>
        <circle cx="666" cy="252" r="9" stroke="${P.accent2}" stroke-width="3"/>
      </g>`,
  },

  // 5 ─────────────────────────────────────────────────────────────── Spotlight
  {
    slug: 'spotlight', name: 'Spotlight', width: 1200, height: 800,
    desc: 'A dark stage lit by crossing color beams, concentric orbit rings, a glowing center pad, and scattered stars.',
    tags: ['dark', 'spotlight', 'stage', 'beam', 'hero', 'launch', 'demo', 'event'],
    defs: `
      <linearGradient id="beam-left" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${P.accent}" stop-opacity=".62"/><stop offset="1" stop-color="${P.accent}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="beam-right" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${P.accent2}" stop-opacity=".6"/><stop offset="1" stop-color="${P.accent2}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="beam-fine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${P.accent3}" stop-opacity=".5"/><stop offset="1" stop-color="${P.accent3}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="pad" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="${P.accent}" stop-opacity=".65"/><stop offset="1" stop-color="${P.accent}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="top-glow" cx=".5" cy="0" r=".9">
        <stop offset="0" stop-color="${P.accent}" stop-opacity=".35"/><stop offset="1" stop-color="${P.accent}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="star-dust" width="72" height="72" patternUnits="userSpaceOnUse">
        <circle cx="16" cy="20" r="1.6" fill="${P.surface}" opacity=".35"/>
        <circle cx="54" cy="48" r="1.2" fill="${P.surface}" opacity=".28"/>
        <circle cx="34" cy="64" r="1" fill="${P.surface}" opacity=".2"/>
      </pattern>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="#120F1D"/>
        <rect width="1200" height="800" fill="url(#star-dust)"/>
        <rect width="1200" height="800" fill="url(#top-glow)"/>
      </g>
      <g id="beams" data-layer="beams">
        <path d="M80 0 H300 L690 700 H520 Z" fill="url(#beam-left)"/>
        <path d="M1120 0 H900 L510 700 H680 Z" fill="url(#beam-right)"/>
        <path d="M470 0 H530 L640 700 H560 Z" fill="url(#beam-fine)" opacity=".7"/>
        <path d="M610 0 H650 L610 700 H586 Z" fill="url(#beam-fine)" opacity=".45"/>
        <path d="M0 40 H120 L560 700 H470 Z" fill="url(#beam-left)" opacity=".45"/>
        <path d="M1200 40 H1080 L640 700 H730 Z" fill="url(#beam-right)" opacity=".45"/>
      </g>
      <g id="stage-glow" data-layer="stage-glow">
        <ellipse cx="600" cy="650" rx="330" ry="86" fill="url(#pad)"/>
        <ellipse cx="600" cy="650" rx="250" ry="36" fill="${P.accent}" opacity=".45"/>
        <ellipse cx="600" cy="650" rx="250" ry="36" fill="none" stroke="${P.surface}" stroke-width="2" opacity=".35"/>
        <ellipse cx="600" cy="650" rx="330" ry="56" fill="none" stroke="${P.accent3}" stroke-width="2.5" stroke-dasharray="4 16" opacity=".6"/>
      </g>
      <g id="rings" data-layer="rings" fill="none">
        <circle cx="600" cy="650" r="190" stroke="${P.surface}" stroke-width="1.6" opacity=".14"/>
        <circle cx="600" cy="650" r="286" stroke="${P.surface}" stroke-width="1.8" opacity=".16"/>
        <circle cx="600" cy="650" r="392" stroke="${P.accent3}" stroke-width="2" stroke-dasharray="4 18" opacity=".3"/>
        <circle cx="600" cy="650" r="510" stroke="${P.surface}" stroke-width="1.8" opacity=".13"/>
        <circle cx="600" cy="650" r="640" stroke="${P.surface}" stroke-width="1.8" opacity=".1"/>
        <path d="M600 460 C748 460 852 560 890 710" stroke="${P.accent3}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
        <path d="M600 840 C452 840 348 740 310 590" stroke="${P.accent2}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      </g>
      <g id="accents" data-layer="accents">
        <circle cx="1050" cy="128" r="92" fill="none" stroke="${P.yellow}" stroke-width="2.5" opacity=".65"/>
        <circle cx="1050" cy="128" r="64" fill="${P.yellow}" opacity=".14"/>
        <circle cx="1050" cy="128" r="9" fill="${P.yellow}"/>
        <circle cx="128" cy="132" r="56" fill="none" stroke="${P.pink}" stroke-width="2.5" stroke-dasharray="4 12" opacity=".65"/>
        <circle cx="128" cy="132" r="20" fill="${P.pink}" opacity=".8"/>
        <g fill="none" stroke="${P.accent3}" stroke-width="3.4" stroke-linecap="round" opacity=".85">
          <path d="M186 248v34M169 265h34"/>
          <path d="M978 356v26M965 369h26"/>
        </g>
        <g fill="${P.surface}">
          <circle cx="336" cy="152" r="2.8" opacity=".85"/><circle cx="860" cy="206" r="2.6" opacity=".75"/>
          <circle cx="920" cy="88" r="2" opacity=".6"/><circle cx="284" cy="350" r="2" opacity=".55"/>
          <circle cx="1090" cy="300" r="2.2" opacity=".6"/><circle cx="712" cy="316" r="2.4" opacity=".55"/>
        </g>
        <path d="${starPath(230, 196, 12, 4, 4)}" fill="${P.yellow}"/>
        <path d="${starPath(950, 246, 10, 3.2, 4)}" fill="${P.pink}"/>
      </g>`,
  },

  // 6 ─────────────────────────────────────────────────────────────── Confetti
  {
    slug: 'confetti-edge', name: 'Confetti edge', width: 1200, height: 800,
    desc: 'A bright off-white party backdrop with confetti, stars, ribbons, and rings scattered around the edges, leaving the center open.',
    tags: ['confetti', 'celebration', 'party', 'demo day', 'light', 'background', 'fun'],
    defs: `
      <radialGradient id="wash-a" cx=".08" cy=".06" r=".62">
        <stop offset="0" stop-color="${P.yellow}" stop-opacity=".55"/><stop offset="1" stop-color="${P.yellow}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="wash-b" cx=".94" cy=".95" r=".6">
        <stop offset="0" stop-color="${P.accent}" stop-opacity=".25"/><stop offset="1" stop-color="${P.accent}" stop-opacity="0"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="${P.surface}"/>
        <rect width="1200" height="800" fill="url(#wash-a)"/>
        <rect width="1200" height="800" fill="url(#wash-b)"/>
      </g>
      <g id="corner-arcs" data-layer="corner-arcs" fill="none" stroke-linecap="round">
        <path d="M-30 300 C40 250 116 232 160 160 C196 102 206 40 190 -20" stroke="${P.accent}" stroke-width="5" stroke-dasharray="4 16" opacity=".65"/>
        <path d="M1200 430 C1140 460 1100 520 1084 600 C1070 668 1090 740 1140 810" stroke="${P.accent2}" stroke-width="5" stroke-dasharray="4 16" opacity=".65"/>
        <path d="M560 -20 C600 40 680 68 760 52 C820 40 870 10 890 -20" stroke="${P.ink}" stroke-width="3" opacity=".2"/>
      </g>
      <g id="top-confetti" data-layer="top-confetti">
        <circle cx="78" cy="94" r="17" fill="${P.accent}"/>
        <circle cx="78" cy="94" r="7" fill="${P.surface}" opacity=".55"/>
        <rect x="136" y="44" width="22" height="40" rx="7" fill="${P.yellow}" transform="rotate(24 147 64)"/>
        <path d="M196 122 C210 94 236 98 238 120 C240 140 212 148 228 172" fill="none" stroke="${P.accent2}" stroke-width="8" stroke-linecap="round"/>
        <path d="${starPath(318, 66, 25, 10, 5, -80)}" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="386" cy="124" r="13" fill="none" stroke="${P.pink}" stroke-width="8"/>
        <rect x="438" y="42" width="34" height="16" rx="8" fill="${P.sky}" transform="rotate(-22 455 50)"/>
        <path d="M520 86 C540 56 566 62 560 88 C556 108 590 106 604 84" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
        <path d="${starPath(664, 42, 19, 8, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="748" cy="104" r="11" fill="${P.accent2}"/>
        <rect x="792" y="42" width="42" height="16" rx="8" fill="${P.accent}" transform="rotate(28 813 50)"/>
        <path d="M890 62 l24 38 -20 6 z" fill="${P.mint}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round" transform="rotate(16 902 84)"/>
        <circle cx="974" cy="114" r="15" fill="none" stroke="${P.accent3}" stroke-width="7"/>
        <path d="M1020 44 C1038 70 1062 66 1062 46 C1062 30 1080 30 1090 48" fill="none" stroke="${P.pink}" stroke-width="8" stroke-linecap="round"/>
        <path d="${starPath(1122, 136, 17, 7, 5)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="56" cy="206" r="9" fill="${P.pink}"/>
        <rect x="270" y="176" width="18" height="18" rx="5" fill="${P.ink}" transform="rotate(32 279 185)"/>
        <path d="M704 156 l30 10 -14 26 z" fill="${P.sky}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round" transform="rotate(-12 719 172)"/>
        <circle cx="1084" cy="226" r="9" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3"/>
        <path d="M1168 196v26M1155 209h26" stroke="${P.accent}" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g id="bottom-confetti" data-layer="bottom-confetti">
        <path d="${starPath(112, 676, 29, 12, 5, -96)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M196 744 C208 720 236 720 236 744 C236 760 210 766 202 742" fill="none" stroke="${P.accent2}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="286" cy="690" r="14" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2"/>
        <circle cx="286" cy="690" r="5" fill="${P.surface}" opacity=".7"/>
        <rect x="340" y="722" width="44" height="18" rx="9" fill="${P.pink}" transform="rotate(-18 362 731)"/>
        <path d="${starPath(448, 760, 17, 7, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="532" cy="708" r="12" fill="none" stroke="${P.accent}" stroke-width="7"/>
        <path d="M586 760 C596 732 624 736 620 758 C616 780 650 778 662 752" fill="none" stroke="${P.accent3}" stroke-width="8" stroke-linecap="round"/>
        <rect x="706" y="744" width="36" height="16" rx="8" fill="${P.accent2}" transform="rotate(18 724 752)"/>
        <path d="${starPath(806, 730, 22, 9, 4)}" fill="${P.pink}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="892" cy="750" r="13" fill="${P.accent}"/>
        <path d="M948 730 l30 26 -30 26 z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round" transform="rotate(-10 963 756)"/>
        <circle cx="1044" cy="696" r="16" fill="none" stroke="${P.sky}" stroke-width="8"/>
        <path d="${starPath(1118, 752, 19, 8, 5, -76)}" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="1160" cy="674" r="8" fill="${P.accent2}"/>
        <path d="M420 654v22M409 665h22" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="792" cy="678" r="8" fill="${P.mint}"/>
      </g>
      <g id="side-confetti" data-layer="side-confetti">
        <circle cx="58" cy="404" r="14" fill="none" stroke="${P.accent}" stroke-width="7"/>
        <path d="M48 478 C62 462 78 464 86 478 C94 492 108 490 116 474" fill="none" stroke="${P.yellow}" stroke-width="8" stroke-linecap="round"/>
        <path d="${starPath(64, 566, 15, 6.4, 5)}" fill="${P.mint}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="${starPath(1144, 344, 20, 8.4, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="1140" cy="474" r="10" fill="${P.accent}"/>
        <path d="M1120 538 C1132 522 1152 524 1158 540 C1164 556 1176 558 1186 544" fill="none" stroke="${P.pink}" stroke-width="8" stroke-linecap="round"/>
        <rect x="1136" y="578" width="18" height="34" rx="6" fill="${P.accent2}" transform="rotate(26 1145 595)"/>
      </g>`,
  },

  // 7 ─────────────────────────────────────────────────────────────── Blueprint
  {
    slug: 'blueprint', name: 'Blueprint', width: 1200, height: 800,
    desc: 'A cobalt engineering blueprint with a measurement grid, an orbit diagram, dimensions, registration marks, and a technical title block.',
    tags: ['blueprint', 'grid', 'technical', 'diagram', 'measure', 'dark', 'background', 'engineering'],
    defs: `
      <pattern id="bp-minor" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="${P.surface}" stroke-width="1" opacity=".11"/>
      </pattern>
      <pattern id="bp-major" width="200" height="200" patternUnits="userSpaceOnUse">
        <path d="M200 0H0V200" fill="none" stroke="${P.surface}" stroke-width="1.8" opacity=".19"/>
      </pattern>
      <radialGradient id="bp-wash" cx=".12" cy=".1" r=".8">
        <stop offset="0" stop-color="${P.accent3}" stop-opacity=".2"/><stop offset="1" stop-color="${P.accent3}" stop-opacity="0"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="#16378A"/>
        <rect width="1200" height="800" fill="url(#bp-wash)"/>
      </g>
      <g id="grid" data-layer="grid">
        <rect width="1200" height="800" fill="url(#bp-minor)"/>
        <rect width="1200" height="800" fill="url(#bp-major)"/>
      </g>
      <g id="construction" data-layer="construction" fill="none">
        <circle cx="160" cy="120" r="232" fill="${P.accent3}" opacity=".1"/>
        <circle cx="160" cy="120" r="232" stroke="${P.accent3}" stroke-width="2.5" opacity=".55"/>
        <circle cx="160" cy="120" r="160" stroke="${P.surface}" stroke-width="2" stroke-dasharray="5 12" opacity=".4"/>
        <path d="M160 -112 V352 M-72 120 H392" stroke="${P.surface}" stroke-width="1.6" opacity=".28"/>
        <rect x="844" y="566" width="250" height="120" rx="12" fill="${P.accent}" opacity=".35" stroke="${P.surface}" stroke-width="2.5" transform="rotate(-12 969 626)"/>
        <circle cx="1072" cy="128" r="74" stroke="${P.accent3}" stroke-width="2.5" opacity=".65"/>
        <path d="M1072 54V202M998 128H1146" stroke="${P.surface}" stroke-width="1.6" opacity=".35"/>
      </g>
      <g id="diagram" data-layer="diagram" fill="none">
        <g id="axes" data-layer="axes" stroke="${P.surface}" stroke-width="1.8" opacity=".55">
          <path d="M646 120 V706" stroke-dasharray="10 10"/>
          <path d="M322 404 H1018" stroke-dasharray="10 10"/>
        </g>
        <g id="main-orbits" data-layer="main-orbits">
          <circle cx="660" cy="404" r="192" stroke="${P.surface}" stroke-width="3" opacity=".85"/>
          <circle cx="660" cy="404" r="146" stroke="${P.accent3}" stroke-width="3" stroke-dasharray="8 12" opacity=".9"/>
          <circle cx="660" cy="404" r="94" fill="${P.accent}" opacity=".38" stroke="${P.surface}" stroke-width="2.6"/>
          <path d="M468 404 C500 302 600 248 692 256" stroke="${P.accent3}" stroke-width="6" stroke-linecap="round"/>
          <path d="M852 404 C820 506 720 560 628 552" stroke="${P.accent2}" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g id="nodes" data-layer="nodes">
          <rect x="632" y="376" width="56" height="56" rx="12" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M666 386 L646 410 H660 L654 430 L678 402 H662 Z" fill="${P.ink}"/>
          <circle cx="486" cy="358" r="16" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="800" cy="300" r="13" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="820" cy="514" r="13" fill="${P.pink}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="546" cy="536" r="10" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M660 386 V376 M660 432 V444 M632 404 H618 M688 404 H702" stroke="${P.ink}" stroke-width="2.6"/>
        </g>
        <g id="dimensions" data-layer="dimensions" stroke="${P.surface}" stroke-width="2.2" stroke-linecap="round">
          <path d="M468 172 H852" opacity=".7"/>
          <path d="M468 158 V186 M852 158 V186" opacity=".7"/>
          <path d="M468 164 L480 180 M468 180 L480 164 M852 164 L840 180 M852 180 L840 164" opacity=".7"/>
          <path d="M1032 222 V586" opacity=".7"/>
          <path d="M1018 222 H1046 M1018 586 H1046" opacity=".7"/>
          <path d="M1024 232 L1040 212 M1040 232 L1024 212 M1024 596 L1040 576 M1040 596 L1024 576" opacity=".7"/>
          <path d="M330 676 H420" stroke="${P.accent3}"/>
          <circle cx="330" cy="676" r="5" fill="${P.accent3}" stroke="none"/>
          <circle cx="420" cy="676" r="5" fill="${P.accent3}" stroke="none"/>
        </g>
      </g>
      <g id="labels" data-layer="labels">
        <text x="660" y="152" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="600" letter-spacing="2" fill="${P.surface}" opacity=".85">R 380 / ORBIT 01</text>
        <text x="1054" y="404" text-anchor="middle" font-family="${MONO}" font-size="15" font-weight="600" letter-spacing="2" fill="${P.surface}" opacity=".85" transform="rotate(90 1054 404)">R 192</text>
        <text x="446" y="668" text-anchor="end" font-family="${MONO}" font-size="15" font-weight="600" letter-spacing="2" fill="${P.accent3}">HACKPACK</text>
        <text x="72" y="730" font-family="${MONO}" font-size="15" font-weight="600" letter-spacing="3" fill="${P.surface}" opacity=".78">BLUEPRINT / 01 — BUILD SOMETHING PEOPLE LOVE</text>
        <text x="72" y="756" font-family="${MONO}" font-size="12" font-weight="500" letter-spacing="2" fill="${P.surface}" opacity=".5">GRID 40 · SCALE 1:1 · EDITABLE VECTOR · 1200 × 800</text>
        <g id="title-block" data-layer="title-block">
          <rect x="876" y="672" width="256" height="76" fill="none" stroke="${P.surface}" stroke-width="2" opacity=".6"/>
          <path d="M876 698 H1132 M964 698 V748" stroke="${P.surface}" stroke-width="1.6" opacity=".45"/>
          <text x="914" y="690" text-anchor="middle" font-family="${MONO}" font-size="13" font-weight="600" letter-spacing="2" fill="${P.surface}" opacity=".85">SHEET 01</text>
          <text x="1048" y="690" text-anchor="middle" font-family="${MONO}" font-size="13" font-weight="600" letter-spacing="2" fill="${P.accent3}">REV 2.0</text>
          <text x="920" y="726" text-anchor="middle" font-family="${MONO}" font-size="14" font-weight="600" letter-spacing="2" fill="${P.surface}" opacity=".85">SVG</text>
          <text x="1048" y="720" text-anchor="middle" font-family="${MONO}" font-size="10.5" font-weight="500" letter-spacing="1" fill="${P.surface}" opacity=".6">DRAWN FOR</text>
          <text x="1048" y="737" text-anchor="middle" font-family="${MONO}" font-size="11.5" font-weight="600" letter-spacing="1.2" fill="${P.surface}" opacity=".88">HACKERS</text>
        </g>
      </g>
      <g id="registration" data-layer="registration" fill="none" stroke="${P.accent3}" stroke-width="2.6" stroke-linecap="round" opacity=".85">
        <path d="M36 72V36H72M1128 36H1164V72M36 728V764H72M1128 764H1164V728"/>
        <circle cx="60" cy="60" r="7"/><circle cx="1140" cy="60" r="7"/><circle cx="60" cy="740" r="7"/><circle cx="1140" cy="740" r="7"/>
        <path d="M60 60H80M60 60V80M1140 740H1120M1140 740V720" stroke="${P.surface}" opacity=".6"/>
      </g>`,
  },

  // 8 ─────────────────────────────────────────────────────────────── Sunset waves
  {
    slug: 'sunset-waves', name: 'Sunset waves', width: 1200, height: 800,
    desc: 'A warm sunset gradient with a large sun, tiny birds, a paper boat, and five layered waves rolling in cream, orange, pink, violet, and ink.',
    tags: ['sunset', 'waves', 'summer', 'sun', 'gradient', 'warm', 'background', 'launch'],
    defs: `
      <linearGradient id="sunset-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FFE9BE"/>
        <stop offset=".42" stop-color="#FFC07C"/>
        <stop offset=".76" stop-color="${P.accent2}"/>
        <stop offset="1" stop-color="${P.accent2}"/>
      </linearGradient>
      <radialGradient id="sun-glow" cx=".5" cy=".5" r=".5">
        <stop offset=".45" stop-color="${P.surface}" stop-opacity=".7"/><stop offset="1" stop-color="${P.surface}" stop-opacity="0"/>
      </radialGradient>`,
    body: `${style}
      <g id="base" data-layer="base">
        <rect width="1200" height="800" fill="url(#sunset-sky)"/>
      </g>
      <g id="sun" data-layer="sun">
        <circle cx="600" cy="330" r="270" fill="url(#sun-glow)" opacity=".7"/>
        <circle cx="600" cy="330" r="186" fill="none" stroke="${P.surface}" stroke-width="2.5" stroke-dasharray="4 16" opacity=".65"/>
        <circle cx="600" cy="330" r="146" fill="${P.surface}" opacity=".92"/>
        <circle cx="600" cy="330" r="116" fill="none" stroke="${P.yellow}" stroke-width="3" opacity=".7"/>
      </g>
      <g id="sky-details" data-layer="sky-details">
        <g fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round" opacity=".7">
          <path d="M172 176 C184 164 196 164 208 176 C220 164 232 164 244 176"/>
          <path d="M884 134 C894 124 904 124 914 134 C924 124 934 124 944 134"/>
          <path d="M256 270 C264 262 272 262 280 270 C288 262 296 262 304 270"/>
        </g>
        <g fill="${P.ink}" opacity=".4">
          <circle cx="78" cy="92" r="4"/><circle cx="356" cy="64" r="3"/><circle cx="1042" cy="84" r="4"/><circle cx="1128" cy="196" r="3"/>
          <circle cx="764" cy="66" r="3"/><circle cx="434" cy="184" r="2.6"/><circle cx="1006" cy="258" r="2.6"/><circle cx="82" cy="302" r="3"/>
        </g>
        <path d="${starPath(1086, 122, 16, 6.6, 4)}" fill="${P.surface}" opacity=".85"/>
        <path d="${starPath(122, 224, 12, 5, 4)}" fill="${P.surface}" opacity=".8"/>
        <path d="${starPath(806, 196, 10, 4.2, 4)}" fill="${P.ink}" opacity=".45"/>
      </g>
      <g id="waves" data-layer="waves">
        <g id="wave-one" data-layer="wave-one">
          <path d="M0 498 C140 432 252 464 376 506 C500 548 592 470 718 470 C842 470 936 538 1054 520 C1122 508 1170 484 1200 490 V800 H0 Z" fill="#FFD08A"/>
          <path d="M0 498 C140 432 252 464 376 506 C430 525 478 525 524 506" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        </g>
        <g id="wave-two" data-layer="wave-two">
          <path d="M0 562 C122 522 240 500 360 550 C482 600 600 530 722 530 C862 530 962 600 1082 570 C1142 555 1180 542 1200 546 V800 H0 Z" fill="${P.accent2}"/>
          <path d="M28 556 C136 524 242 512 348 548" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
        </g>
        <g id="boat" data-layer="boat">
          <path d="M842 552 H906 L892 570 H858 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M874 552 V520 L896 546 Z" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M874 552 V528 L858 546 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M830 574 C838 578 846 578 854 574 M898 576 C906 580 916 580 924 576" fill="none" stroke="${P.surface}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        </g>
        <g id="wave-three" data-layer="wave-three">
          <path d="M0 622 C140 582 262 590 390 632 C520 674 622 592 762 602 C902 612 1000 670 1110 642 C1150 630 1180 622 1200 626 V800 H0 Z" fill="${P.pink}"/>
          <path d="M0 622 C120 588 230 588 344 618" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
        </g>
        <g id="wave-four" data-layer="wave-four">
          <path d="M0 692 C122 652 252 650 382 692 C522 736 652 660 792 672 C912 684 1032 732 1142 712 C1162 708 1184 704 1200 706 V800 H0 Z" fill="${P.accent}"/>
          <path d="M0 692 C110 660 220 656 332 680" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".4"/>
        </g>
        <g id="wave-five" data-layer="wave-five">
          <path d="M0 750 C180 712 342 742 522 762 C702 782 862 722 1032 744 C1112 754 1172 762 1200 754 V800 H0 Z" fill="${P.ink}"/>
          <path d="M0 750 C150 720 290 734 432 754" fill="none" stroke="${P.accent2}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        </g>
      </g>
      <g id="spray" data-layer="spray">
        <g fill="${P.surface}">
          <circle cx="504" cy="620" r="5" opacity=".8"/><circle cx="526" cy="608" r="3" opacity=".65"/><circle cx="1022" cy="630" r="5" opacity=".8"/>
          <circle cx="1046" cy="644" r="3" opacity=".6"/><circle cx="248" cy="690" r="4" opacity=".6"/><circle cx="764" cy="732" r="4" opacity=".5"/>
        </g>
        <g fill="${P.yellow}">
          <circle cx="370" cy="704" r="7"/><circle cx="340" cy="696" r="4"/><circle cx="940" cy="710" r="6"/><circle cx="974" cy="698" r="3.5"/>
        </g>
      </g>`,
  },
];
