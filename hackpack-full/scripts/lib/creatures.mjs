// Hackpack — 24 cute creature characters on a 240×240 grid.
// Flat vector shapes with ink outlines, named layers, and CSS-variable colors.

import { P } from './palette.mjs';

const INK = P.ink;

const eye = (x, y, r = 7) =>
  `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="${INK}"/><circle cx="${x + r * 0.34}" cy="${y - r * 0.36}" r="${Math.max(1.7, r * 0.32)}" fill="${P.surface}"/></g>`;

const blush = (x, y, rx = 11, ry = 6) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${P.pink}" opacity=".85"/>`;

const smile = (x, y, w = 22, d = 8) =>
  `<path d="M${x - w / 2} ${y}q${w / 2} ${d} ${w} 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;

const spark = (x, y, s, fill = P.yellow, rotate = 0) =>
  `<path d="M0 -${s} L${s * 0.26} -${s * 0.26} L${s} 0 L${s * 0.26} ${s * 0.26} L0 ${s} L-${s * 0.26} ${s * 0.26} L-${s} 0 L-${s * 0.26} -${s * 0.26} Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rotate})"/>`;

const stage = (tint, inner) =>
  `<g id="backdrop" data-layer="backdrop"><circle cx="120" cy="120" r="106" fill="${tint}" opacity=".5"/><circle cx="120" cy="120" r="96" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 11" opacity=".3" transform="rotate(-18 120 120)"/></g>\n      <g id="shadow" data-layer="shadow"><ellipse cx="120" cy="218" rx="66" ry="10" fill="${INK}" opacity=".13"/></g>\n      ${inner}`;

function starPath(cx, cy, outer, inner, points = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

export const creatures = [
  // 1 ── Mochi cat
  {
    slug: 'mochi-cat', name: 'Mochi cat', width: 240, height: 240,
    desc: 'A round lilac cat with pointed ears, whiskers, a swishing tail, and soft blush cheeks.',
    tags: ['cat', 'kitten', 'cute', 'pet', 'character', 'lilac'],
    body: stage(P.lilac, `
      <g id="tail" data-layer="tail" fill="none" stroke-linecap="round">
        <path d="M176 186c28 6 42-12 34-32" stroke="${INK}" stroke-width="24"/>
        <path d="M176 186c28 6 42-12 34-32" stroke="${P.lilac}" stroke-width="14"/>
      </g>
      <g id="ears" data-layer="ears">
        <path d="M68 96 58 46c-1-6 5-9 10-6l34 22Z" fill="${P.lilac}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M172 96l10-50c1-6-5-9-10-6l-34 22Z" fill="${P.lilac}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M70 82 65 58l20 13Z" fill="${P.pink}"/>
        <path d="M170 82l5-24-20 13Z" fill="${P.pink}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 76c36 0 62 26 62 62 0 42-28 68-62 68s-62-26-62-68c0-36 26-62 62-62Z" fill="${P.lilac}" stroke="${INK}" stroke-width="5"/>
        <path d="M86 196c2-8 8-12 14-12s12 4 14 12M126 196c2-8 8-12 14-12s12 4 14 12" fill="${P.surface}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 134, 7.5)}${eye(142, 134, 7.5)}
        ${blush(80, 152)}${blush(160, 152)}
        <path d="M114 147h12l-6 7Z" fill="${P.pink}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M120 154c0 6-5 8-9 7M120 154c0 6 5 8 9 7" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M56 140h18M58 152l17-4M184 140h-18M182 152l-17-4" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 62, 9, P.accent3)}${spark(44, 100, 6, P.sky, 15)}</g>`),
  },

  // 2 ── Pudding dog
  {
    slug: 'pudding-dog', name: 'Pudding dog', width: 240, height: 240,
    desc: 'A golden puppy with long floppy ears, a cream muzzle, and a happy tongue out.',
    tags: ['dog', 'puppy', 'cute', 'pet', 'character', 'gold'],
    body: stage(P.yellow, `
      <g id="ears" data-layer="ears">
        <path d="M74 104C48 100 36 122 40 150c4 24 22 30 32 12 6-12 4-38 2-58Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M166 104c26-4 38 18 34 46-4 24-22 30-32 12-6-12-4-38-2-58Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 72c38 0 64 28 64 64 0 42-28 70-64 70s-64-28-64-70c0-36 26-64 64-64Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
        <path d="M84 198c2-7 9-11 16-10M156 198c-2-7-9-11-16-10" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="muzzle" data-layer="muzzle">
        <ellipse cx="120" cy="160" rx="34" ry="26" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="120" cy="150" rx="10" ry="7.5" fill="${INK}"/>
        <path d="M120 158v8" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M120 166c0 12 14 16 18 6 2-5 0-10-4-12Z" fill="${P.pink}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(96, 128, 7)}${eye(144, 128, 7)}
        ${blush(78, 150, 10, 5.5)}${blush(162, 150, 10, 5.5)}
        <path d="M90 116c4-4 10-4 13 0M137 116c4-4 10-4 13 0" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(194, 70, 8, P.sky)}${spark(44, 108, 6, P.accent3, 12)}</g>`),
  },

  // 3 ── Cloud bunny
  {
    slug: 'cloud-bunny', name: 'Cloud bunny', width: 240, height: 240,
    desc: 'A soft white bunny with two tall pink-lined ears, a fluffy tail, and a tiny smile.',
    tags: ['bunny', 'rabbit', 'cute', 'fluffy', 'character', 'cloud'],
    body: stage(P.sky, `
      <g id="ears" data-layer="ears">
        <ellipse cx="88" cy="66" rx="19" ry="46" fill="${P.surface}" stroke="${INK}" stroke-width="5" transform="rotate(-10 88 66)"/>
        <ellipse cx="152" cy="66" rx="19" ry="46" fill="${P.surface}" stroke="${INK}" stroke-width="5" transform="rotate(10 152 66)"/>
        <ellipse cx="88" cy="68" rx="8" ry="28" fill="${P.pink}" transform="rotate(-10 88 68)"/>
        <ellipse cx="152" cy="68" rx="8" ry="28" fill="${P.pink}" transform="rotate(10 152 68)"/>
      </g>
      <g id="tail" data-layer="tail"><circle cx="188" cy="172" r="17" fill="${P.surface}" stroke="${INK}" stroke-width="5"/></g>
      <g id="body" data-layer="body">
        <path d="M120 88c38 0 64 26 64 60 0 36-28 54-64 54s-64-18-64-54c0-34 26-60 64-60Z" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="100" cy="198" rx="17" ry="10" fill="${P.lilac}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="140" cy="198" rx="17" ry="10" fill="${P.lilac}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 138, 7)}${eye(142, 138, 7)}
        ${blush(79, 154, 11, 6)}${blush(161, 154, 11, 6)}
        <ellipse cx="120" cy="148" rx="6" ry="4.5" fill="${P.pink}" stroke="${INK}" stroke-width="3"/>
        <path d="M120 152.5c0 5-4 7-8 6M120 152.5c0 5 4 7 8 6" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(196, 66, 8, P.accent3)}${spark(42, 128, 6, P.pink)}</g>`),
  },

  // 4 ── Pebble bear
  {
    slug: 'pebble-bear', name: 'Pebble bear', width: 240, height: 240,
    desc: 'A warm orange bear cub with round ears, a honey muzzle, and a big friendly nose.',
    tags: ['bear', 'cub', 'cute', 'woodland', 'character', 'orange'],
    body: stage(P.accent2, `
      <g id="ears" data-layer="ears">
        <circle cx="72" cy="78" r="22" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <circle cx="168" cy="78" r="22" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <circle cx="72" cy="78" r="10" fill="${P.yellow}"/>
        <circle cx="168" cy="78" r="10" fill="${P.yellow}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 72c40 0 66 30 66 68 0 40-28 64-66 64s-66-24-66-64c0-38 26-68 66-68Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="98" cy="196" rx="18" ry="11" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="142" cy="196" rx="18" ry="11" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="muzzle" data-layer="muzzle">
        <ellipse cx="120" cy="162" rx="34" ry="26" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="120" cy="152" rx="11" ry="8" fill="${INK}"/>
        <path d="M120 160v9M120 169c0 6-6 8-10 6M120 169c0 6 6 8 10 6" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(96, 128, 7)}${eye(144, 128, 7)}
        ${blush(76, 148, 10, 5.5)}${blush(164, 148, 10, 5.5)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 70, 8, P.sky)}${spark(42, 112, 6, P.accent3, 14)}</g>`),
  },

  // 5 ── Panda pop
  {
    slug: 'panda-pop', name: 'Panda pop', width: 240, height: 240,
    desc: 'A cheerful panda holding a green bamboo snack, with dark ears, eye patches, and paws.',
    tags: ['panda', 'bamboo', 'cute', 'bear', 'character', 'snack'],
    body: stage(P.mint, `
      <g id="bamboo" data-layer="bamboo">
        <rect x="166" y="88" width="14" height="110" rx="7" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5" transform="rotate(16 173 143)"/>
        <path d="M152 132c12-4 22-2 30 4M148 160c12-4 22-2 30 4" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M182 108c14-10 22-4 24 6-10 4-18 2-24-6ZM184 126c-12-8-20-2-22 8 10 4 18 1 22-8Z" fill="${P.mint}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <g id="ears" data-layer="ears">
        <circle cx="70" cy="76" r="22" fill="${INK}"/>
        <circle cx="170" cy="76" r="22" fill="${INK}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 74c40 0 66 28 66 66 0 40-28 66-66 66s-66-26-66-66c0-38 26-66 66-66Z" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
        <path d="M58 148c-24 10-26 40-8 52 16 10 30-6 28-24" fill="${INK}"/>
        <path d="M178 190c10 2 18 12 14 22-8 4-20 0-24-10" fill="${INK}"/>
      </g>
      <g id="face" data-layer="face">
        <ellipse cx="97" cy="132" rx="17" ry="21" fill="${INK}" transform="rotate(-16 97 132)"/>
        <ellipse cx="143" cy="132" rx="17" ry="21" fill="${INK}" transform="rotate(16 143 132)"/>
        <circle cx="99" cy="131" r="5" fill="${P.surface}"/><circle cx="101" cy="129" r="1.8" fill="${INK}"/>
        <circle cx="141" cy="131" r="5" fill="${P.surface}"/><circle cx="143" cy="129" r="1.8" fill="${INK}"/>
        <ellipse cx="120" cy="152" rx="7" ry="5" fill="${INK}"/>
        <path d="M120 157c0 7-7 9-12 6M120 157c0 7 7 9 12 6" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        ${blush(78, 158, 9, 5)}${blush(162, 158, 9, 5)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(46, 100, 7, P.accent3)}${spark(200, 60, 6, P.pink, 10)}</g>`),
  },

  // 6 ── Bubble frog
  {
    slug: 'bubble-frog', name: 'Bubble frog', width: 240, height: 240,
    desc: 'A wide mint-green frog with eye bumps on top, rosy cheeks, and a big happy grin.',
    tags: ['frog', 'toad', 'cute', 'pond', 'character', 'mint'],
    body: stage(P.mint, `
      <g id="body" data-layer="body">
        <ellipse cx="120" cy="158" rx="82" ry="56" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="120" cy="180" rx="46" ry="26" fill="${P.surface}" opacity=".7"/>
        <path d="M56 198c-4 8 4 14 14 10M184 198c4 8-4 14-14 10" fill="${P.mint}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="eye-bumps" data-layer="eye-bumps">
        <circle cx="76" cy="88" r="27" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <circle cx="164" cy="88" r="27" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <circle cx="76" cy="88" r="16" fill="${P.surface}"/>
        <circle cx="164" cy="88" r="16" fill="${P.surface}"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(78, 90, 7.5)}${eye(162, 90, 7.5)}
        <path d="M80 148c14 20 66 20 80 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M108 162c4 4 8 6 12 6s8-2 12-6" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="92" cy="132" r="2.2" fill="${INK}"/><circle cx="148" cy="132" r="2.2" fill="${INK}"/>
        ${blush(70, 132, 11, 5.5)}${blush(170, 132, 11, 5.5)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(200, 64, 8, P.yellow)}${spark(40, 118, 6, P.pink, 12)}</g>`),
  },

  // 7 ── Sprout dino
  {
    slug: 'sprout-dino', name: 'Sprout dino', width: 240, height: 240,
    desc: 'A mint baby dinosaur with orange back spikes, a cream belly, and a leafy sprout on its head.',
    tags: ['dino', 'dinosaur', 'cute', 'green', 'character', 'sprout'],
    body: stage(P.mint, `
      <g id="tail" data-layer="tail">
        <path d="M164 178c30 4 44 20 40 36-20 2-40-4-52-18" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="spikes" data-layer="spikes" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <path d="M146 70c8-20 24-18 26 2Z"/>
        <path d="M64 112c-22-6-26 10-8 20Z"/>
        <path d="M58 148c-22 2-22 18-2 22Z"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M118 74c36-2 62 24 60 64-2 42-26 66-60 66-36 0-58-26-58-64 0-38 24-64 58-66Z" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="118" cy="170" rx="34" ry="34" fill="${P.yellow}" opacity=".9"/>
        <path d="M90 196c0-6 5-10 11-10s11 4 11 10M126 196c0-6 5-10 11-10s11 4 11 10" fill="${P.mint}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="sprout" data-layer="sprout">
        <path d="M118 74V56" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M118 60c-16-2-22-14-20-22 12 0 20 8 20 22ZM118 60c16-2 22-14 20-22-12 0-20 8-20 22Z" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 128, 7)}${eye(138, 128, 7)}
        ${blush(80, 148, 10, 5.5)}${blush(154, 148, 10, 5.5)}
        <path d="M109 148c6 7 12 7 18 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="108" cy="120" r="1.8" fill="${INK}"/><circle cx="128" cy="120" r="1.8" fill="${INK}"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(48, 92, 7, P.yellow)}${spark(200, 70, 6, P.pink, 10)}</g>`),
  },

  // 8 ── Noodle octopus
  {
    slug: 'noodle-octopus', name: 'Noodle octopus', width: 240, height: 240,
    desc: 'A pink octopus with a round head, six curly arms, and tiny suction dots on each arm.',
    tags: ['octopus', 'sea', 'cute', 'pink', 'character', 'ocean'],
    body: stage(P.pink, `
      <g id="arms" data-layer="arms" fill="none" stroke-linecap="round">
        <path d="M74 166c-26 10-36 34-22 44 12 8 26-2 22-14" stroke="${INK}" stroke-width="26"/><path d="M74 166c-26 10-36 34-22 44 12 8 26-2 22-14" stroke="${P.pink}" stroke-width="16"/>
        <path d="M98 180c-10 22-6 40 8 42 12 2 18-10 10-18" stroke="${INK}" stroke-width="26"/><path d="M98 180c-10 22-6 40 8 42 12 2 18-10 10-18" stroke="${P.pink}" stroke-width="16"/>
        <path d="M122 184c2 20 12 34 24 30 10-4 8-18 0-22" stroke="${INK}" stroke-width="26"/><path d="M122 184c2 20 12 34 24 30 10-4 8-18 0-22" stroke="${P.pink}" stroke-width="16"/>
        <path d="M146 178c14 16 28 26 38 18 8-8 0-20-10-18" stroke="${INK}" stroke-width="26"/><path d="M146 178c14 16 28 26 38 18 8-8 0-20-10-18" stroke="${P.pink}" stroke-width="16"/>
      </g>
      <g id="body" data-layer="body">
        <circle cx="120" cy="116" r="66" fill="${P.pink}" stroke="${INK}" stroke-width="5"/>
        <path d="M64 112c4-30 26-48 54-50" fill="none" stroke="${P.surface}" stroke-width="7" stroke-linecap="round" opacity=".65"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(96, 116, 8)}${eye(144, 116, 8)}
        ${blush(78, 138, 12, 6.5)}${blush(162, 138, 12, 6.5)}
        <path d="M108 140c8 10 16 10 24 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="spots" data-layer="spots" fill="${P.surface}" opacity=".8">
        <circle cx="60" cy="188" r="3.5"/><circle cx="50" cy="200" r="3.5"/><circle cx="102" cy="200" r="3.5"/><circle cx="106" cy="212" r="3.5"/><circle cx="142" cy="202" r="3.5"/><circle cx="172" cy="192" r="3.5"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 62, 8, P.sky)}${spark(42, 96, 6, P.accent3, 14)}</g>`),
  },

  // 9 ── Sunny chick
  {
    slug: 'sunny-chick', name: 'Sunny chick', width: 240, height: 240,
    desc: 'A fluffy yellow chick with a little head tuft, orange beak, tiny wings, and happy feet.',
    tags: ['chick', 'bird', 'yellow', 'cute', 'character', 'spring'],
    body: stage(P.yellow, `
      <g id="tuft" data-layer="tuft" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M112 70c-6-14 2-24 10-26-2 10 2 16 8 20M124 68c2-12 12-16 18-12-6 6-6 12-2 18"/>
      </g>
      <g id="body" data-layer="body">
        <ellipse cx="120" cy="142" rx="64" ry="70" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="120" cy="172" rx="38" ry="30" fill="${P.surface}" opacity=".6"/>
        <path d="M58 146c-18 2-24 18-12 28 10 8 22 2 22-10" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M182 146c18 2 24 18 12 28-10 8-22 2-22-10" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M100 205v8M140 205v8M88 214h24M128 214h24" stroke="${P.accent2}" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 132, 7.5)}${eye(142, 132, 7.5)}
        ${blush(78, 148, 11, 6)}${blush(162, 148, 11, 6)}
        <path d="M120 140 106 150l14 8 14-8Z" fill="${P.accent2}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 80, 8, P.pink)}${spark(42, 104, 6, P.sky, 12)}</g>`),
  },

  // 10 ── Waddle penguin
  {
    slug: 'waddle-penguin', name: 'Waddle penguin', width: 240, height: 240,
    desc: 'A round dark penguin with a white belly, orange beak and feet, and blush on its cheeks.',
    tags: ['penguin', 'winter', 'cute', 'bird', 'character', 'ice'],
    body: stage(P.sky, `
      <g id="flippers" data-layer="flippers">
        <path d="M66 124c-24 12-28 44-12 56 12 8 24-6 26-28" fill="${INK}"/>
        <path d="M174 124c24 12 28 44 12 56-12 8-24-6-26-28" fill="${INK}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 64c40 0 64 32 64 78 0 38-26 60-64 60s-64-22-64-60c0-46 24-78 64-78Z" fill="${INK}"/>
        <ellipse cx="120" cy="156" rx="42" ry="46" fill="${P.surface}"/>
        <ellipse cx="98" cy="208" rx="20" ry="9" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="142" cy="208" rx="20" ry="9" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="face" data-layer="face">
        <circle cx="97" cy="120" r="12" fill="${P.surface}"/>
        <circle cx="143" cy="120" r="12" fill="${P.surface}"/>
        ${eye(99, 121, 6)}${eye(141, 121, 6)}
        <path d="M120 132 106 143l14 9 14-9Z" fill="${P.accent2}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        ${blush(82, 142, 10, 5.5)}${blush(158, 142, 10, 5.5)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 62, 8, P.sky)}${spark(44, 96, 6, P.yellow, 12)}<path d="M176 40h8M180 36v8M58 168h8M62 164v8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`),
  },

  // 11 ── Flutter bee
  {
    slug: 'flutter-bee', name: 'Flutter bee', width: 240, height: 240,
    desc: 'A chubby striped bee with two sky-blue wings, a tiny stinger, and a happy face.',
    tags: ['bee', 'honey', 'wing', 'cute', 'character', 'insect'],
    body: stage(P.yellow, `
      <g id="wings" data-layer="wings">
        <ellipse cx="84" cy="74" rx="34" ry="24" fill="${P.sky}" opacity=".85" stroke="${INK}" stroke-width="4.5" transform="rotate(-28 84 74)"/>
        <ellipse cx="156" cy="74" rx="34" ry="24" fill="${P.sky}" opacity=".85" stroke="${INK}" stroke-width="4.5" transform="rotate(28 156 74)"/>
      </g>
      <g id="stinger" data-layer="stinger"><path d="M184 150l20 6-16 14Z" fill="${INK}"/></g>
      <g id="body" data-layer="body">
        <ellipse cx="114" cy="148" rx="62" ry="52" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
        <path d="M148 100c8 28 8 68-6 92M170 110c4 22 2 52-8 72" fill="none" stroke="${INK}" stroke-width="14"/>
        <ellipse cx="114" cy="190" rx="40" ry="14" fill="${P.surface}" opacity=".45"/>
      </g>
      <g id="antennae" data-layer="antennae" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M92 100c-6-18-2-32 8-38"/><path d="M116 98c2-18 10-28 20-30"/>
        <circle cx="100" cy="62" r="6" fill="${P.pink}"/><circle cx="136" cy="68" r="6" fill="${P.pink}"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(88, 140, 7.5)}${eye(128, 140, 7.5)}
        ${blush(72, 156, 10, 5.5)}${blush(144, 156, 10, 5.5)}
        <path d="M98 160c6 8 14 8 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(44, 116, 7, P.pink)}${spark(200, 92, 6, P.accent3, 10)}</g>`),
  },

  // 12 ── Sleepy owl
  {
    slug: 'sleepy-owl', name: 'Sleepy owl', width: 240, height: 240,
    desc: 'A plumper orange owl with big round eyes, ear tufts, layered belly feathers, and small wings.',
    tags: ['owl', 'bird', 'night', 'cute', 'character', 'wise'],
    body: stage(P.accent2, `
      <g id="tufts" data-layer="tufts">
        <path d="M66 86 54 48c0-6 6-8 10-4l28 26Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M174 86l12-38c0-6-6-8-10-4l-28 26Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 72c42 0 70 30 66 72-4 40-30 64-66 64s-62-24-66-64c-4-42 24-72 66-72Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="120" cy="162" rx="42" ry="42" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <path d="M96 150c6 8 14 8 20 0M124 150c6 8 14 8 20 0M104 170c4 6 10 6 14 0M124 170c4 6 10 6 14 0" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M58 132c-18 4-24 26-10 40 10 10 22 2 24-14" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M182 132c18 4 24 26 10 40-10 10-22 2-24-14" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="face" data-layer="face">
        <circle cx="94" cy="118" r="26" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="146" cy="118" r="26" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
        ${eye(96, 120, 9)}${eye(144, 120, 9)}
        <path d="M120 128 110 138l10 8 10-8Z" fill="${P.yellow}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        ${blush(74, 142, 10, 5.5)}${blush(166, 142, 10, 5.5)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(200, 60, 8, P.accent3)}${spark(40, 100, 6, P.lilac, 12)}</g>`),
  },

  // 13 ── Spike cactus
  {
    slug: 'spike-cactus', name: 'Spike cactus', width: 240, height: 240,
    desc: 'A smiling potted cactus with two arms, tiny spines, a pink flower on top, and a clay pot.',
    tags: ['cactus', 'plant', 'desert', 'cute', 'character', 'flower'],
    body: stage(P.mint, `
      <g id="arms" data-layer="arms">
        <path d="M72 142H54c-10 0-18 8-18 18v6c0 12 10 20 22 20h14" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M168 130h16c10 0 18 8 18 18v2c0 12-10 20-20 20h-14" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g id="body" data-layer="body">
        <rect x="76" y="72" width="88" height="124" rx="44" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <path d="M102 80v100M138 80v100" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" opacity=".35"/>
      </g>
      <g id="pot" data-layer="pot">
        <path d="M68 188h104l-12 28H80Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="62" y="176" width="116" height="20" rx="8" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
      </g>
      <g id="flower" data-layer="flower">
        <circle cx="120" cy="56" r="10" fill="${P.yellow}" stroke="${INK}" stroke-width="4"/>
        <circle cx="120" cy="38" r="10" fill="${P.pink}" stroke="${INK}" stroke-width="4"/>
        <circle cx="102" cy="52" r="10" fill="${P.pink}" stroke="${INK}" stroke-width="4"/>
        <circle cx="138" cy="52" r="10" fill="${P.pink}" stroke="${INK}" stroke-width="4"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(102, 128, 7)}${eye(138, 128, 7)}
        ${blush(84, 146, 10, 5.5)}${blush(156, 146, 10, 5.5)}
        <path d="M108 146c8 8 16 8 24 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="spines" data-layer="spines" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round">
        <path d="M76 100l-8-4M76 120l-8 2M164 102l8-4M164 122l8 2M40 152l-6-2M200 142l6-2"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(196, 70, 7, P.yellow)}${spark(42, 92, 6, P.pink, 12)}</g>`),
  },

  // 14 ── Toast buddy
  {
    slug: 'toast-buddy', name: 'Toast buddy', width: 240, height: 240,
    desc: 'A smiling slice of toast with a golden crust, a melting butter square, and stubby arms.',
    tags: ['toast', 'breakfast', 'food', 'cute', 'character', 'snack'],
    body: stage(P.yellow, `
      <g id="arms" data-layer="arms" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round">
        <path d="M62 140c-18-4-28-16-28-30M178 140c18-4 28-16 28-30"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M66 84c0-22 22-34 54-34s54 12 54 34c14 4 22 16 22 30 0 10-6 18-14 22v46c0 14-12 22-24 22H82c-12 0-24-8-24-22v-46c-8-4-14-12-14-22 0-14 8-26 22-30Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <path d="M74 86c0-16 18-26 46-26s46 10 46 26c12 4 18 14 18 24 0 8-6 14-14 16v44c0 10-8 16-16 16H86c-8 0-16-6-16-16v-44c-8-2-14-8-14-16 0-10 6-20 18-24Z" fill="${P.yellow}"/>
      </g>
      <g id="butter" data-layer="butter">
        <rect x="98" y="64" width="44" height="30" rx="6" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5" transform="rotate(-8 120 79)"/>
        <rect x="106" y="68" width="38" height="26" rx="5" fill="${P.accent3}" stroke="${INK}" stroke-width="4" transform="rotate(-8 125 81)"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(100, 136, 7)}${eye(140, 136, 7)}
        ${blush(82, 152, 10, 5.5)}${blush(158, 152, 10, 5.5)}
        <path d="M108 152c8 8 16 8 24 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="feet" data-layer="feet">
        <ellipse cx="94" cy="206" rx="16" ry="8" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="146" cy="206" rx="16" ry="8" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 74, 8, P.accent3)}${spark(42, 104, 6, P.pink, 12)}</g>`),
  },

  // 15 ── Boba buddy
  {
    slug: 'boba-buddy', name: 'Boba buddy', width: 240, height: 240,
    desc: 'A bubble tea cup with a domed lid, a fat straw, dark pearls at the bottom, and a cute face.',
    tags: ['boba', 'tea', 'drink', 'cute', 'character', 'taiwan'],
    body: stage(P.lilac, `
      <g id="straw" data-layer="straw">
        <path d="M142 30 126 92" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
        <path d="M142 30 126 92" stroke="${P.pink}" stroke-width="11" stroke-linecap="round"/>
      </g>
      <g id="lid" data-layer="lid">
        <path d="M62 86c0-22 26-38 58-38s58 16 58 38Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="56" y="82" width="128" height="18" rx="9" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
      </g>
      <g id="cup" data-layer="cup">
        <path d="M68 100h104l-10 96c-2 12-12 18-24 18H102c-12 0-22-6-24-18Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M74 112h92l-6 58c-14 8-66 10-80 0Z" fill="${P.yellow}" opacity=".75"/>
      </g>
      <g id="pearls" data-layer="pearls" fill="${INK}">
        <circle cx="94" cy="190" r="8"/><circle cx="116" cy="196" r="8"/><circle cx="140" cy="190" r="8"/><circle cx="106" cy="178" r="6.5"/><circle cx="130" cy="178" r="6.5"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 134, 7)}${eye(142, 134, 7)}
        ${blush(80, 150, 10, 5.5)}${blush(160, 150, 10, 5.5)}
        <path d="M108 148c8 8 16 8 24 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 80, 8, P.pink)}${spark(42, 116, 6, P.accent3, 12)}</g>`),
  },

  // 16 ── Mush mallow
  {
    slug: 'mush-mallow', name: 'Mush mallow', width: 240, height: 240,
    desc: 'A friendly mushroom with a big pink spotted cap, a cream stem, and grass tufts at its base.',
    tags: ['mushroom', 'fungi', 'forest', 'cute', 'character', 'pink'],
    body: stage(P.pink, `
      <g id="stem" data-layer="stem">
        <path d="M86 138h68v52c0 14-12 22-24 22h-20c-12 0-24-8-24-22Z" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
        ${eye(102, 164, 7)}${eye(138, 164, 7)}
        ${blush(86, 180, 9, 5)}${blush(154, 180, 9, 5)}
        <path d="M110 180c6 7 14 7 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="cap" data-layer="cap">
        <path d="M32 138c0-46 38-78 88-78s88 32 88 78c0 12-8 20-20 20H52c-12 0-20-8-20-20Z" fill="${P.pink}" stroke="${INK}" stroke-width="5"/>
        <path d="M48 138c10-28 38-46 72-46s62 18 72 46" fill="none" stroke="${P.surface}" stroke-width="6" stroke-linecap="round" opacity=".6"/>
      </g>
      <g id="spots" data-layer="spots" fill="${P.surface}">
        <circle cx="82" cy="102" r="13"/><circle cx="132" cy="80" r="10"/><circle cx="164" cy="112" r="14"/><circle cx="124" cy="124" r="7"/>
      </g>
      <g id="grass" data-layer="grass" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
        <path d="M68 208c-4-10-12-14-20-14M172 208c4-10 12-14 20-14"/>
        <path d="M58 208c0-8 2-14 6-18M182 208c0-8-2-14-6-18" stroke="${P.mint}"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 62, 8, P.yellow)}${spark(42, 96, 6, P.accent3, 12)}</g>`),
  },

  // 17 ── Star sprite
  {
    slug: 'star-sprite', name: 'Star sprite', width: 240, height: 240,
    desc: 'A soft yellow five-point star with a sleepy happy face, star dust, and a gentle glow.',
    tags: ['star', 'sparkle', 'magic', 'cute', 'character', 'dream'],
    body: stage(P.yellow, `
      <g id="glow" data-layer="glow"><circle cx="120" cy="122" r="84" fill="${P.yellow}" opacity=".3"/></g>
      <g id="star" data-layer="star">
        <path d="${starPath(120, 124, 78, 38, 5)}" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="${starPath(120, 124, 56, 27, 5)}" fill="${P.accent3}" opacity=".55"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(101, 120, 7)}${eye(139, 120, 7)}
        ${blush(84, 136, 10, 5.5)}${blush(156, 136, 10, 5.5)}
        <path d="M110 136c6 7 14 7 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="dust" data-layer="dust">
        ${spark(46, 74, 10, P.lilac, -10)}${spark(196, 86, 8, P.pink, 14)}${spark(54, 168, 7, P.sky, 8)}${spark(188, 172, 9, P.yellow)}
        <circle cx="38" cy="122" r="3.5" fill="${P.accent3}"/><circle cx="204" cy="130" r="3" fill="${P.sky}"/>
      </g>`),
  },

  // 18 ── Moon buddy
  {
    slug: 'moon-buddy', name: 'Moon buddy', width: 240, height: 240,
    desc: 'A sleepy crescent moon in a nightcap, with closed eyes, a soft smile, and twinkling stars.',
    tags: ['moon', 'night', 'sleepy', 'cute', 'character', 'dream'],
    body: stage(P.lilac, `
      <g id="nightcap" data-layer="nightcap">
        <path d="M96 56c18-26 60-32 88-14-18 2-34 12-42 26-12-8-30-12-46-12Z" fill="${P.accent}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="186" cy="42" r="10" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="moon" data-layer="moon">
        <path d="M148 52c-50 2-90 40-90 86 0 42 34 68 72 68 30 0 56-14 70-36-44 10-82-18-82-62 0-24 12-44 30-56Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="face" data-layer="face">
        <path d="M80 128c6 8 16 8 22 0M114 128c6 8 16 8 22 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        ${blush(76, 146, 10, 6)}${blush(134, 146, 10, 6)}
        <path d="M104 154c6 6 14 6 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="stars" data-layer="stars">
        ${spark(190, 116, 10, P.yellow, 8)}${spark(166, 170, 7, P.surface, -10)}${spark(206, 156, 5, P.accent3)}
        <circle cx="176" cy="76" r="4" fill="${P.surface}"/><circle cx="206" cy="96" r="3" fill="${P.pink}"/>
      </g>`),
  },

  // 19 ── Axolotl Annie
  {
    slug: 'axolotl-annie', name: 'Axolotl Annie', width: 240, height: 240,
    desc: 'A pink axolotl with feathery gills, wide-set eyes, a curved tail, and a big gentle smile.',
    tags: ['axolotl', 'salamander', 'pink', 'cute', 'character', 'water'],
    body: stage(P.pink, `
      <g id="gills" data-layer="gills">
        <path d="M62 96 28 72M60 116 22 116M64 136 32 160" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
        <path d="M62 96 28 72M60 116 22 116M64 136 32 160" stroke="${P.accent2}" stroke-width="8" stroke-linecap="round"/>
        <path d="M178 96l34-24M180 116l38 0M176 136l32 24" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
        <path d="M178 96l34-24M180 116l38 0M176 136l32 24" stroke="${P.accent2}" stroke-width="8" stroke-linecap="round"/>
      </g>
      <g id="tail" data-layer="tail">
        <path d="M166 170c26 4 38 22 34 40-22 2-40-6-50-24" fill="${P.pink}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M176 178c14 4 22 14 22 26" fill="none" stroke="${P.surface}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      </g>
      <g id="body" data-layer="body">
        <ellipse cx="120" cy="146" rx="80" ry="62" fill="${P.pink}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="120" cy="168" rx="46" ry="34" fill="${P.surface}" opacity=".6"/>
        <ellipse cx="90" cy="200" rx="16" ry="9" fill="${P.pink}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="150" cy="200" rx="16" ry="9" fill="${P.pink}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(88, 128, 8)}${eye(152, 128, 8)}
        ${blush(68, 146, 11, 6)}${blush(172, 146, 11, 6)}
        <path d="M96 154c12 16 36 16 48 0" fill="none" stroke="${INK}" stroke-width="4.8" stroke-linecap="round"/>
        <circle cx="108" cy="122" r="2" fill="${INK}"/><circle cx="132" cy="122" r="2" fill="${INK}"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(196, 66, 8, P.sky)}${spark(44, 176, 6, P.accent3, 12)}</g>`),
  },

  // 20 ── Capy calm
  {
    slug: 'capy-calm', name: 'Capy calm', width: 240, height: 240,
    desc: 'A relaxed capybara loaf with tiny ears, a calm face, and a little yuzu fruit balanced on its head.',
    tags: ['capybara', 'calm', 'loaf', 'cute', 'character', 'yuzu'],
    body: stage(P.accent2, `
      <g id="yuzu" data-layer="yuzu">
        <circle cx="120" cy="58" r="17" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <path d="M120 42c0-8 6-12 12-12-2 8-6 12-12 12Z" fill="${P.mint}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M112 56c4 4 12 4 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g id="ears" data-layer="ears">
        <ellipse cx="76" cy="88" rx="14" ry="12" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="164" cy="88" rx="14" ry="12" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="76" cy="88" rx="6" ry="5" fill="${P.lilac}"/>
        <ellipse cx="164" cy="88" rx="6" ry="5" fill="${P.lilac}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M52 132c0-32 30-52 68-52s68 20 68 52v34c0 22-22 34-68 34s-68-12-68-34Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <path d="M84 204c0-8 7-12 14-12s14 4 14 12M130 204c0-8 7-12 14-12s14 4 14 12" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        <ellipse cx="120" cy="138" rx="42" ry="30" fill="${P.yellow}" opacity=".85"/>
        <ellipse cx="108" cy="112" rx="6" ry="7" fill="${INK}"/><ellipse cx="132" cy="112" rx="6" ry="7" fill="${INK}"/>
        <ellipse cx="120" cy="128" rx="10" ry="7" fill="${INK}"/>
        <path d="M120 135v6M120 141c0 6-6 8-11 6M120 141c0 6 6 8 11 6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        ${blush(78, 134, 11, 6)}${blush(162, 134, 11, 6)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 96, 8, P.accent3)}${spark(42, 112, 6, P.pink, 12)}</g>`),
  },

  // 21 ── Whale wave
  {
    slug: 'whale-wave', name: 'Whale wave', width: 240, height: 240,
    desc: 'A round blue whale with a spouting heart, a raised tail, and a soft smile.',
    tags: ['whale', 'ocean', 'sea', 'cute', 'character', 'blue'],
    body: stage(P.sky, `
      <g id="spout" data-layer="spout">
        <path d="M120 78c-2-22 4-34 18-42-2 14 4 22 14 24-2 12-10 20-22 22" fill="${P.sky}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 76c-12-16-26-20-38-14 8 10 18 16 32 18" fill="${P.sky}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M166 34c8-10 22-8 22 4 0 8-14 16-22 22-8-6-22-14-22-22 0-12 14-14 22-4Z" fill="${P.pink}" stroke="${INK}" stroke-width="4" transform="rotate(12 166 46)"/>
      </g>
      <g id="tail" data-layer="tail">
        <path d="M176 158c20-2 30-20 26-42 16 6 26 2 30-8-2 20-12 34-26 40 12 6 18 16 18 28-14-2-24-6-32-14" fill="${P.sky}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M38 148c0-38 34-66 82-66 44 0 78 26 78 60 0 36-32 58-80 58-46 0-80-18-80-52Z" fill="${P.sky}" stroke="${INK}" stroke-width="5"/>
        <path d="M46 164c14 22 44 34 78 34 30 0 52-10 64-26-24 12-58 16-88 8-20-6-38-12-54-16Z" fill="${P.surface}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M118 176c-8 14-2 28 14 32 6-12 2-24-8-30" fill="${P.sky}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
      <g id="face" data-layer="face">
        <path d="M76 140c6-8 16-8 22 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M66 148c8 14 24 18 40 10" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        ${blush(64, 156, 11, 6)}
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(204, 92, 8, P.yellow)}${spark(40, 92, 7, P.surface, 12)}${spark(196, 196, 6, P.pink)}<circle cx="42" cy="196" r="4" fill="${P.sky}"/><circle cx="60" cy="210" r="3" fill="${P.sky}"/></g>`),
  },

  // 22 ── Little robot
  {
    slug: 'little-robot', name: 'Little robot', width: 240, height: 240,
    desc: 'A friendly mint robot with a visor face, an antenna bulb, waving hand, and a heart on its chest.',
    tags: ['robot', 'bot', 'ai', 'cute', 'character', 'tech'],
    body: stage(P.mint, `
      <g id="antenna" data-layer="antenna">
        <path d="M120 62V40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="120" cy="32" r="11" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
      </g>
      <g id="arm-wave" data-layer="arm-wave">
        <path d="M172 132c20-8 26-28 18-46" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        <path d="M172 132c20-8 26-28 18-46" fill="none" stroke="${P.mint}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="190" cy="84" r="12" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="arm" data-layer="arm">
        <path d="M68 132c-18 8-24 22-20 36" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        <path d="M68 132c-18 8-24 22-20 36" fill="none" stroke="${P.mint}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="48" cy="172" r="12" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="head" data-layer="head">
        <rect x="54" y="60" width="132" height="82" rx="26" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
        <rect x="70" y="80" width="100" height="44" rx="18" fill="${P.ink}"/>
        <circle cx="98" cy="102" r="9" fill="${P.accent3}"/>
        <circle cx="142" cy="102" r="9" fill="${P.accent3}"/>
        <path d="M112 112c5 5 11 5 16 0" fill="none" stroke="${P.accent3}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="54" cy="100" r="9" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="186" cy="100" r="9" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="torso" data-layer="torso">
        <rect x="76" y="142" width="88" height="64" rx="22" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <path d="M120 184c-8-10-24-16-24-28 0-12 16-14 24-2 8-12 24-10 24 2 0 12-16 18-24 28Z" fill="${P.pink}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <rect x="92" y="204" width="22" height="12" rx="5" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
        <rect x="126" y="204" width="22" height="12" rx="5" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(200, 56, 8, P.accent3)}${spark(42, 72, 6, P.pink, 12)}</g>`),
  },

  // 23 ── Ghost pal
  {
    slug: 'ghost-pal', name: 'Ghost pal', width: 240, height: 240,
    desc: 'A friendly little ghost with raised arms, a wavy hem, big sparkly eyes, and a happy open smile.',
    tags: ['ghost', 'spooky', 'halloween', 'cute', 'character', 'friendly'],
    body: stage(P.lilac, `
      <g id="arms" data-layer="arms">
        <path d="M64 132c-22-8-30-28-20-44" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>
        <path d="M64 132c-22-8-30-28-20-44" fill="none" stroke="${P.surface}" stroke-width="14" stroke-linecap="round"/>
        <path d="M176 132c22-8 30-28 20-44" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>
        <path d="M176 132c22-8 30-28 20-44" fill="none" stroke="${P.surface}" stroke-width="14" stroke-linecap="round"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 58c38 0 64 28 64 68v68l-16-12-16 12-16-12-16 12-16-12-16 12-16-12-16 12v-68c0-40 26-68 64-68Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M74 84c8-14 22-22 40-22" fill="none" stroke="${P.lilac}" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 126, 8.5)}${eye(142, 126, 8.5)}
        ${blush(78, 146, 12, 6.5)}${blush(162, 146, 12, 6.5)}
        <path d="M104 148c8 16 24 16 32 0Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M112 156c4 6 12 6 16 0" fill="${P.pink}"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 66, 9, P.accent3)}${spark(42, 92, 6, P.pink, 12)}${spark(196, 190, 6, P.sky)}</g>`),
  },

  // 24 ── Chonk hamster
  {
    slug: 'chonk-hamster', name: 'Chonk hamster', width: 240, height: 240,
    desc: 'A plump golden hamster holding a seed, with full round cheeks, tiny ears, and a happy smile.',
    tags: ['hamster', 'chonk', 'cute', 'pet', 'character', 'gold'],
    body: stage(P.yellow, `
      <g id="ears" data-layer="ears">
        <circle cx="74" cy="84" r="20" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <circle cx="166" cy="84" r="20" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        <circle cx="74" cy="84" r="9" fill="${P.pink}"/>
        <circle cx="166" cy="84" r="9" fill="${P.pink}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M120 78c42 0 72 28 72 68 0 38-28 62-72 62s-72-24-72-62c0-40 30-68 72-68Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="120" cy="170" rx="48" ry="38" fill="${P.surface}" opacity=".85"/>
        <ellipse cx="88" cy="204" rx="18" ry="10" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <ellipse cx="152" cy="204" rx="18" ry="10" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
      </g>
      <g id="cheeks" data-layer="cheeks">
        <circle cx="64" cy="160" r="22" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="176" cy="160" r="22" fill="${P.yellow}" stroke="${INK}" stroke-width="4.5"/>
        ${blush(64, 164, 12, 7)}${blush(176, 164, 12, 7)}
      </g>
      <g id="seed" data-layer="seed">
        <ellipse cx="120" cy="186" rx="16" ry="12" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5"/>
        <path d="M112 184c4-4 12-4 16 0M120 176v20" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        ${eye(98, 128, 8)}${eye(142, 128, 8)}
        <ellipse cx="120" cy="146" rx="8" ry="6" fill="${P.pink}" stroke="${INK}" stroke-width="3.4"/>
        <path d="M120 152c0 7-7 9-12 6M120 152c0 7 7 9 12 6" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(198, 70, 8, P.pink)}${spark(42, 112, 6, P.accent3, 12)}</g>`),
  },
];
