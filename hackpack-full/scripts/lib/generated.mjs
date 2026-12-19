// Hackpack — generated additional assets (creatures, animated, illustrations).
// These are produced programmatically to expand the pack while keeping the
// SVG conventions (title/desc added by build.mjs, unique ids, data-layers).

import { P } from './palette.mjs';

const COLORS = [P.accent, P.accent2, P.accent3, P.pink, P.yellow, P.mint, P.lilac, P.sky];
const colorAt = (i) => COLORS[i % COLORS.length];

const MOUTHS = [
  `<path d="M95 150c10 14 20 14 30 0" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>`,
  `<circle cx="110" cy="152" r="12" fill="${P.surface}" stroke="${P.ink}" stroke-width="5"/><path d="M100 152c7 6 14 6 21 0" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>`,
  `<path d="M95 156c12-10 22-10 30 0" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>`,
  `<path d="M100 150h20" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>`,
];

const ACCESSORIES = [
  (c) => `<g id="bow" data-layer="bow"><path d="M110 60c-12-14-30-14-30 4 0 10 12 14 30 14Z" fill="${P.pink}" stroke="${P.ink}" stroke-width="5"/><path d="M110 60c12-14 30-14 30 4 0 10-12 14-30 14Z" fill="${P.pink}" stroke="${P.ink}" stroke-width="5"/><circle cx="110" cy="70" r="6" fill="${P.accent}" stroke="${P.ink}" stroke-width="4"/></g>`,
  (c) => `<g id="hat" data-layer="hat"><path d="M70 78c0-26 20-42 40-42s40 16 40 42Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="6"/><rect x="60" y="74" width="100" height="14" rx="7" fill="${P.accent3}" stroke="${P.ink}" stroke-width="5"/></g>`,
  (c) => `<g id="star" data-layer="star"><path d="M110 52 120 78 148 80 126 98 134 126 110 110 86 126 94 98 72 80 100 78Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/></g>`,
  (c) => `<g id="glasses" data-layer="glasses"><circle cx="88" cy="124" r="16" fill="none" stroke="${P.ink}" stroke-width="5"/><circle cx="132" cy="124" r="16" fill="none" stroke="${P.ink}" stroke-width="5"/><path d="M104 124h12" stroke="${P.ink}" stroke-width="5"/></g>`,
  () => '',
];

function creatureBody(i) {
  const color = colorAt(i);
  const mouth = MOUTHS[i % MOUTHS.length];
  const acc = ACCESSORIES[i % ACCESSORIES.length](color);
  const eyeShape = i % 2 === 0
    ? `<circle cx="88" cy="118" r="11" fill="${P.ink}"/><circle cx="132" cy="118" r="11" fill="${P.ink}"/><circle cx="91" cy="115" r="4" fill="${P.surface}"/><circle cx="135" cy="115" r="4" fill="${P.surface}"/>`
    : `<ellipse cx="88" cy="118" rx="10" ry="13" fill="${P.ink}"/><ellipse cx="132" cy="118" rx="10" ry="13" fill="${P.ink}"/><circle cx="90" cy="114" r="4" fill="${P.surface}"/><circle cx="134" cy="114" r="4" fill="${P.surface}"/>`;
  const bodyShape = i % 3 === 0
    ? `<circle cx="110" cy="132" r="74" fill="${color}" stroke="${P.ink}" stroke-width="6"/>`
    : i % 3 === 1
      ? `<rect x="40" y="62" width="140" height="140" rx="52" fill="${color}" stroke="${P.ink}" stroke-width="6"/>`
      : `<path d="M110 58c40 0 74 30 70 74-4 40-30 68-70 68-40 0-68-28-68-70 0-42 28-72 68-72Z" fill="${color}" stroke="${P.ink}" stroke-width="6"/>`;
  return `
    <g id="body" data-layer="body">${bodyShape}</g>
    <g id="face" data-layer="face">${eyeShape}${mouth}</g>
    <g id="blush" data-layer="blush"><ellipse cx="74" cy="150" rx="13" ry="7" fill="${P.pink}" opacity=".8"/><ellipse cx="146" cy="150" rx="13" ry="7" fill="${P.pink}" opacity=".8"/></g>
    ${acc ? `<g id="accessory" data-layer="accessory">${acc}</g>` : ''}
    <g id="feet" data-layer="feet"><ellipse cx="86" cy="196" rx="16" ry="9" fill="${color}" stroke="${P.ink}" stroke-width="5"/><ellipse cx="134" cy="196" rx="16" ry="9" fill="${color}" stroke="${P.ink}" stroke-width="5"/></g>
  `;
}

export const generatedCreatures = Array.from({ length: 40 }, (_, i) => ({
  slug: `cute-buddy-${String(i + 1).padStart(2, '0')}`,
  name: `Cute buddy ${i + 1}`,
  width: 240,
  height: 240,
  desc: `A generated cute character number ${i + 1} with a round body, bright eyes, blush cheeks, and a friendly expression.`,
  tags: ['cute', 'character', 'buddy', 'generated', 'creature'],
  body: creatureBody(i),
}));

// Animated
function shapeAt(kind, cx, cy, r, fill, stroke = P.ink) {
  const k = kind % 8;
  if (k === 0) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
  if (k === 1) return `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="${Math.max(4, r * 0.28)}" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
  if (k === 2) return `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`;
  if (k === 3) return `<polygon points="${cx},${cy - r} ${cx + r * 0.95},${cy - r * 0.3} ${cx + r * 0.59},${cy + r * 0.81} ${cx - r * 0.59},${cy + r * 0.81} ${cx - r * 0.95},${cy - r * 0.3}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`;
  if (k === 4) return `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${Math.round(r * 0.72)}" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
  if (k === 5) return `<path d="M ${cx - r} ${cy} Q ${cx} ${cy - r * 1.25} ${cx + r} ${cy} Q ${cx} ${cy + r * 1.25} ${cx - r} ${cy} Z" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
  if (k === 6) return `<polygon points="${Array.from({ length: 6 }, (_, j) => {
    const a = (Math.PI / 3) * j - Math.PI / 2;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<path d="M ${cx - r} ${cy - r * 0.5} Q ${cx} ${cy - r * 1.15} ${cx + r} ${cy - r * 0.5} L ${cx + r * 0.82} ${cy + r} Q ${cx} ${cy + r * 0.72} ${cx - r * 0.82} ${cy + r} Z" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
}

function animatedBody(i) {
  const color = colorAt(i);
  const color2 = colorAt(i + 3);
  const color3 = colorAt(i + 5);
  const dur = (1.35 + (i % 7) * 0.22).toFixed(2);
  const dur2 = (dur * (0.72 + (i % 4) * 0.11)).toFixed(2);
  const kind = i % 10;
  const shapeKind = Math.floor(i / 10) % 8;
  const backdrop = `<g id="backdrop" data-layer="backdrop"><rect x="10" y="10" width="180" height="180" rx="44" fill="${color}" opacity=".18"/><rect x="20" y="20" width="160" height="160" rx="34" fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="${2 + (i % 4)} ${6 + (i % 3) * 2}" opacity=".24"/><circle cx="100" cy="100" r="${72 + (i % 4) * 4}" fill="none" stroke="${color2}" stroke-width="1.5" opacity=".18"/></g>`;
  let inner = '';

  if (kind === 0) {
    const count = 3 + (i % 4);
    const orbit = Array.from({ length: count }, (_, j) => {
      const r = 24 + j * 12;
      const size = 9 + (j % 3) * 3;
      const phase = (j * 0.18).toFixed(2);
      return `<g id="orbit-${j}" data-layer="orbit"><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="${(parseFloat(dur) + j * 0.35).toFixed(2)}s" repeatCount="indefinite"/><circle cx="${100 + r}" cy="100" r="${size}" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="3">${j % 2 === 0 ? `<animate attributeName="r" values="${size};${size + 4};${size}" dur="${dur}s" repeatCount="indefinite"/>` : ''}</circle></g>`;
    }).join('');
    inner = `<g id="core" data-layer="core">${shapeAt(shapeKind, 100, 100, 24, color, P.ink)}</g>${orbit}<g id="hub" data-layer="hub"><circle cx="100" cy="100" r="8" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/></g>`;
  } else if (kind === 1) {
    const count = 4 + (i % 3);
    const dots = Array.from({ length: count }, (_, j) => {
      const x = 58 + j * (84 / (count - 1));
      const delay = (j * 0.12).toFixed(2);
      return `<g id="dot-${j}" data-layer="dot"><animateTransform attributeName="transform" type="translate" values="0 0;0 -${18 + (j % 4) * 6};0 0" dur="${dur}s" begin="${delay}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1"/><circle cx="${x}" cy="150" r="${7 + (j % 3) * 2}" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="3"/></g>`;
    }).join('');
    inner = `${dots}<g id="ground" data-layer="ground"><ellipse cx="100" cy="172" rx="72" ry="7" fill="${P.ink}" opacity=".12"><animate attributeName="rx" values="72;58;72" dur="${dur}s" repeatCount="indefinite"/></ellipse></g>`;
  } else if (kind === 2) {
    const rings = Array.from({ length: 3 }, (_, j) => {
      const r = 28 + j * 20;
      const delay = (j * 0.25).toFixed(2);
      return `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${colorAt(i + j)}" stroke-width="${10 - j * 2}" stroke-dasharray="${12 + j * 6} ${18 + j * 8}" stroke-linecap="round" opacity=".85"><animate attributeName="r" values="${r};${r + 16};${r}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;.35;.85" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
    }).join('');
    inner = `<g id="pulse" data-layer="pulse">${rings}</g><g id="center" data-layer="center">${shapeAt(shapeKind, 100, 100, 16, color, P.ink)}</g>`;
  } else if (kind === 3) {
    const bars = Array.from({ length: 5 + (i % 3) }, (_, j) => {
      const x = 42 + j * 20;
      const delay = (j * 0.11).toFixed(2);
      const h = 34 + (j % 4) * 18;
      return `<rect x="${x}" y="${100 - h / 2}" width="12" height="${h}" rx="6" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="3"><animate attributeName="y" values="${100 - h / 2};${100 - (h + 24) / 2};${100 - h / 2}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="height" values="${h};${h + 24};${h}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></rect>`;
    }).join('');
    inner = `<g id="wave" data-layer="wave">${bars}</g><path d="M34 100H166" stroke="${P.ink}" stroke-width="2" stroke-dasharray="4 6" opacity=".22"/>`;
  } else if (kind === 4) {
    const points = shapeKind % 2 === 0
      ? `70,58 130,58 150,100 130,142 70,142 50,100`
      : `78,54 122,54 150,82 150,118 122,146 78,146 50,118 50,82`;
    inner = `<g id="rotor" data-layer="rotor"><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="${dur}s" repeatCount="indefinite"/><polygon points="${points}" fill="${color}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round" opacity=".92"/><circle cx="100" cy="100" r="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/><path d="M92 100h16M100 92v16" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/></g>`;
  } else if (kind === 5) {
    const bubbles = Array.from({ length: 6 + (i % 3) }, (_, j) => {
      const x = 46 + (j * 37) % 108;
      const y = 150 - (j * 23) % 90;
      const r = 5 + (j % 4) * 3;
      const delay = (j * 0.17).toFixed(2);
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="2.5" opacity=".82"><animate attributeName="cy" values="${y};${y - 24 - (j % 3) * 8};${y}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".82;.45;.82" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
    }).join('');
    inner = `<g id="bubbles" data-layer="bubbles">${bubbles}</g><g id="anchor" data-layer="anchor">${shapeAt(shapeKind, 100, 100, 18, color2, P.ink)}</g>`;
  } else if (kind === 6) {
    const length = 58 + (i % 4) * 8;
    inner = `<g id="pendulum" data-layer="pendulum"><line x1="100" y1="34" x2="100" y2="${34 + length}" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="rotate" values="-28 100 34;28 100 34;-28 100 34" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/><circle cx="100" cy="${34 + length}" r="${16 + (i % 3) * 4}" fill="${color}" stroke="${P.ink}" stroke-width="4"/><circle cx="100" cy="${34 + length}" r="5" fill="${P.surface}"/></g></g><g id="pivot" data-layer="pivot"><circle cx="100" cy="34" r="7" fill="${color2}" stroke="${P.ink}" stroke-width="3"/></g>`;
  } else if (kind === 7) {
    const a = `M 52 100 Q 76 ${56 + (i % 4) * 10} 100 100 T 148 100`;
    const b = `M 52 100 Q 76 ${144 - (i % 4) * 10} 100 100 T 148 100`;
    inner = `<g id="morph" data-layer="morph"><path d="${a}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"><animate attributeName="d" values="${a};${b};${a}" dur="${dur}s" repeatCount="indefinite"/></path><path d="${a}" fill="none" stroke="${color2}" stroke-width="4" stroke-linecap="round" opacity=".55"><animate attributeName="d" values="${a};${b};${a}" dur="${dur}s" begin=".12s" repeatCount="indefinite"/></path></g><g id="nodes" data-layer="nodes"><circle cx="52" cy="100" r="7" fill="${color3}" stroke="${P.ink}" stroke-width="3"/><circle cx="100" cy="100" r="7" fill="${color3}" stroke="${P.ink}" stroke-width="3"/><circle cx="148" cy="100" r="7" fill="${color3}" stroke="${P.ink}" stroke-width="3"/></g>`;
  } else if (kind === 8) {
    const blocks = Array.from({ length: 3 + (i % 3) }, (_, j) => {
      const y = 58 + j * 28;
      const delay = (j * 0.14).toFixed(2);
      const fill = colorAt(i + j);
      return `<rect x="42" y="${y}" width="116" height="18" rx="9" fill="${fill}" stroke="${P.ink}" stroke-width="3" opacity=".88"><animate attributeName="x" values="42;62;42" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="width" values="116;76;116" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></rect>`;
    }).join('');
    inner = `<g id="blocks" data-layer="blocks">${blocks}</g><g id="track" data-layer="track"><rect x="34" y="48" width="132" height="124" rx="18" fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="5 7" opacity=".22"/></g>`;
  } else if (shapeKind === 0) {
    const segments = Array.from({ length: 8 }, (_, j) => {
      const angle = j * 45;
      const delay = (j * 0.11).toFixed(2);
      return `<g id="seg-${j}" data-layer="segment" transform="rotate(${angle} 100 100)"><rect x="94" y="34" width="12" height="34" rx="6" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="2.5" opacity=".9"><animate attributeName="opacity" values=".25;1;.25" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></rect></g>`;
    }).join('');
    inner = `<g id="spinner" data-layer="spinner">${segments}</g><circle cx="100" cy="100" r="14" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/><path d="M94 100h12M100 94v12" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>`;
  } else if (shapeKind === 1) {
    const dots = Array.from({ length: 10 }, (_, j) => {
      const angle = j * 36;
      const delay = (j * 0.08).toFixed(2);
      return `<g id="dot-${j}" data-layer="dot" transform="rotate(${angle} 100 100)"><circle cx="100" cy="38" r="7" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="3" opacity=".35"><animate attributeName="opacity" values=".35;1;.35" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="r" values="7;10;7" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle></g>`;
    }).join('');
    inner = `<g id="ring" data-layer="ring"><circle cx="100" cy="100" r="58" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".18"/></g><g id="chase" data-layer="chase">${dots}</g><circle cx="100" cy="100" r="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>`;
  } else if (shapeKind === 2) {
    inner = `<g id="outer" data-layer="outer"><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="${dur}s" repeatCount="indefinite"/><circle cx="100" cy="100" r="58" fill="none" stroke="${color}" stroke-width="10" stroke-dasharray="90 275" stroke-linecap="round"/></g><g id="inner" data-layer="inner"><animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="${dur2}s" repeatCount="indefinite"/><circle cx="100" cy="100" r="34" fill="none" stroke="${color2}" stroke-width="8" stroke-dasharray="55 160" stroke-linecap="round"/></g><circle cx="100" cy="100" r="12" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>`;
  } else if (shapeKind === 3) {
    inner = `<g id="arc" data-layer="arc"><path d="M 42 100 A 58 58 0 1 1 158 100" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="220 120"><animate attributeName="stroke-dashoffset" values="0;-170;0" dur="${dur}s" repeatCount="indefinite"/></path><path d="M 58 100 A 42 42 0 1 1 142 100" fill="none" stroke="${color2}" stroke-width="8" stroke-linecap="round" stroke-dasharray="130 80" opacity=".75"><animate attributeName="stroke-dashoffset" values="0;105;0" dur="${dur2}s" repeatCount="indefinite"/></path></g><circle cx="100" cy="100" r="10" fill="${color3}" stroke="${P.ink}" stroke-width="3"/>`;
  } else if (shapeKind === 4) {
    const arms = Array.from({ length: 6 }, (_, j) => {
      const angle = j * 60;
      const delay = (j * 0.12).toFixed(2);
      return `<g id="arm-${j}" data-layer="arm" transform="rotate(${angle} 100 100)"><rect x="96" y="30" width="8" height="30" rx="4" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="2"><animate attributeName="height" values="30;52;30" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="y" values="30;8;30" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></rect></g>`;
    }).join('');
    inner = `<g id="radial" data-layer="radial">${arms}</g><circle cx="100" cy="100" r="18" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/><circle cx="100" cy="100" r="6" fill="${color}" stroke="${P.ink}" stroke-width="2"/>`;
  } else if (shapeKind === 5) {
    const orbiters = Array.from({ length: 5 }, (_, j) => {
      const radius = 34 + j * 9;
      const delay = (j * 0.16).toFixed(2);
      return `<g id="orbiter-${j}" data-layer="orbiter"><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="${(parseFloat(dur) + j * 0.45).toFixed(2)}s" repeatCount="indefinite"/><circle cx="${100 + radius}" cy="100" r="${6 + (j % 3) * 2}" fill="${colorAt(i + j)}" stroke="${P.ink}" stroke-width="2.5" opacity=".88"><animate attributeName="r" values="${6 + (j % 3) * 2};${9 + (j % 3) * 2};${6 + (j % 3) * 2}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle></g>`;
    }).join('');
    inner = `<g id="orbits" data-layer="orbits">${orbiters}</g><g id="core" data-layer="core">${shapeAt(shapeKind, 100, 100, 16, color, P.ink)}</g>`;
  } else if (shapeKind === 6) {
    inner = `<g id="morph" data-layer="morph"><rect x="72" y="72" width="56" height="56" rx="12" fill="${color}" stroke="${P.ink}" stroke-width="5"><animate attributeName="rx" values="12;28;12" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="width" values="56;76;56" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="height" values="56;76;56" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="x" values="72;62;72" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="y" values="72;62;72" dur="${dur}s" repeatCount="indefinite"/></rect></g><g id="trail" data-layer="trail"><circle cx="100" cy="100" r="4" fill="${color2}" opacity=".5"><animate attributeName="r" values="4;18;4" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0;.5" dur="${dur}s" repeatCount="indefinite"/></circle></g><circle cx="100" cy="100" r="8" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>`;
  } else {
    const arcs = Array.from({ length: 3 }, (_, j) => {
      const r = 58 - j * 14;
      const delay = (j * 0.18).toFixed(2);
      return `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${colorAt(i + j)}" stroke-width="7" stroke-dasharray="${r * 2.2} ${r * 4}" stroke-linecap="round" opacity=".85"><animate attributeName="stroke-dashoffset" values="0;${-r * 3};0" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;.35;.85" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
    }).join('');
    inner = `<g id="arcs" data-layer="arcs">${arcs}</g><g id="center" data-layer="center">${shapeAt(shapeKind, 100, 100, 15, color3, P.ink)}</g>`;
  }

  return `${backdrop}\n      ${inner}`;
}

const MOTION_NAMES = ['Orbit', 'Bounce', 'Pulse', 'Wave', 'Spin', 'Float', 'Pendulum', 'Morph', 'Slide', 'Spinner'];
const SHAPE_NAMES = ['Circle', 'Square', 'Diamond', 'Star', 'Oval', 'Blob', 'Hexagon', 'Droplet'];
export const generatedAnimated = Array.from({ length: 80 }, (_, i) => {
  const kind = i % 10;
  const shapeKind = Math.floor(i / 10) % 8;
  return {
    slug: `gen-motion-${String(i + 1).padStart(2, '0')}`,
    name: `${MOTION_NAMES[kind]} ${SHAPE_NAMES[shapeKind]}`,
    width: 200,
    height: 200,
    desc: `A distinct SMIL motion loop: ${MOTION_NAMES[kind].toLowerCase()} motion with a ${SHAPE_NAMES[shapeKind].toLowerCase()} subject, layered backdrop, and infinite loop without JavaScript.`,
    tags: ['animated', 'motion', 'generated', 'loop', 'smil', MOTION_NAMES[kind].toLowerCase(), SHAPE_NAMES[shapeKind].toLowerCase()],
    body: animatedBody(i),
  };
});

// Illustrations
function illustrationBody(i) {
  const c1 = colorAt(i);
  const c2 = colorAt(i + 3);
  const c3 = colorAt(i + 5);
  return `
    <g id="backdrop" data-layer="backdrop"><rect x="16" y="16" width="288" height="188" rx="26" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/></g>
    <g id="shapes" data-layer="shapes">
      <circle cx="${40 + (i % 6) * 40}" cy="${40 + (i % 4) * 30}" r="${16 + (i % 5) * 4}" fill="${c1}" opacity=".85" stroke="${P.ink}" stroke-width="3"/>
      <rect x="${120 + (i % 3) * 30}" y="${60 + (i % 4) * 20}" width="${50 + (i % 4) * 10}" height="${30 + (i % 3) * 10}" rx="10" fill="${c2}" opacity=".8" stroke="${P.ink}" stroke-width="3"/>
      <path d="M${200 + (i % 4) * 10} ${160} q${20} ${-20 + (i % 3) * 10} ${40} 0 t${40} 0" fill="none" stroke="${c3}" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g id="lines" data-layer="lines">
      <path d="M32 180H288" stroke="${P.ink}" stroke-width="3" stroke-dasharray="6 8" opacity=".4"/>
      <path d="M32 32H120" stroke="${c1}" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g id="accents" data-layer="accents">
      <circle cx="${260 - (i % 5) * 8}" cy="${50 + (i % 3) * 12}" r="6" fill="${c3}" stroke="${P.ink}" stroke-width="2.5"/>
      <circle cx="${260 - (i % 5) * 8 + 18}" cy="${50 + (i % 3) * 12 + 14}" r="4" fill="${c2}" stroke="${P.ink}" stroke-width="2.5"/>
    </g>
  `;
}

export const generatedIllustrations = Array.from({ length: 20 }, (_, i) => ({
  slug: `gen-scene-${String(i + 1).padStart(2, '0')}`,
  name: `Gen scene ${i + 1}`,
  width: 320,
  height: 220,
  desc: `A generated abstract illustration number ${i + 1} with layered shapes, lines, and a calm composition.`,
  tags: ['illustration', 'scene', 'generated', 'abstract', 'shape'],
  body: illustrationBody(i),
}));
