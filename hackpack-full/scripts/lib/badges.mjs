// Hackpack — eight 160×160 achievement badges.
// Designed as stickers: transparent background, thick outlines, editable text
// and named groups. Colours come from the shared CSS variables.

import { P, DISPLAY, MONO } from './palette.mjs';

const n = (v) => Number(v.toFixed(1));

function radialPath(cx, cy, outer, inner, points, rotation = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rotation + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function starPath(cx, cy, outer, inner, points = 5, rotation = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rotation + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function polygonPath(cx, cy, r, sides, rotation = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = ((rotation + (i * 360) / sides) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`);
  }
  return `M${pts.join(' L')} Z`;
}

const text = (x, y, value, opts = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${opts.anchor || 'middle'}" font-family="${opts.mono ? MONO : DISPLAY}" font-size="${opts.size || 18}" font-weight="${opts.weight || 800}" letter-spacing="${opts.spacing || 0}" fill="${opts.fill || P.ink}">${value}</text>`;

// Fonts are intentionally not imported here: the site bundles them, and raw
// files fall back to system fonts. Keeps every SVG free of network requests.
const style = '';

export const badges = [
  // 1 ─────────────────────────────────────────────────────────────── Hacker
  {
    slug: 'hacker', name: 'Hacker', width: 160, height: 160,
    desc: 'A lime starburst seal with an orange lightning bolt and bold HACKER lettering.',
    tags: ['hacker', 'participant', 'sticker', 'seal', 'starburst', '24h'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <path id="shadow" data-layer="shadow" d="${radialPath(80, 84, 72, 60, 12, -82)}" fill="${P.ink}" opacity=".9"/>
        <g id="seal" data-layer="seal">
          <path d="${radialPath(80, 78, 72, 60, 12, -82)}" fill="${P.accent3}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="80" cy="78" r="52" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <circle cx="80" cy="78" r="46" fill="none" stroke="${P.ink}" stroke-width="1.8" stroke-dasharray="2 6" opacity=".3"/>
        </g>
        <g id="bolt" data-layer="bolt">
          <path d="M85 31 65 59 H77 L71 79 95 49 H82 L85 31 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <g id="label" data-layer="label">
          ${text(80, 100, 'HACKER', { size: 19.5, spacing: 0.7 })}
          ${text(80, 111, '24H · BUILD · SHIP', { size: 6.4, mono: true, weight: 600, spacing: 0.3, fill: P.ink })}
        </g>
        <g id="divider" data-layer="divider" fill="${P.ink}" opacity=".5">
          <circle cx="72" cy="121" r="1.7"/><circle cx="80" cy="121" r="1.7"/><circle cx="88" cy="121" r="1.7"/>
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(22, 28, 8, 2.5, 4)}" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2"/>
          <path d="${starPath(140, 116, 7, 2.2, 4)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="136" cy="24" r="4.5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="24" cy="134" r="3.5" fill="${P.mint}" stroke="${P.ink}" stroke-width="2"/>
        </g>
      </g>`,
  },

  // 2 ─────────────────────────────────────────────────────────────── Shipper
  {
    slug: 'shipper', name: 'Shipper', width: 160, height: 160,
    desc: 'A sky-blue sticker with a launching orange paper plane and bold SHIPPED lettering.',
    tags: ['shipped', 'ship', 'deploy', 'launch', 'sticker', 'release'],
    body: `${style}
      <g id="badge" data-layer="badge" transform="rotate(-5 80 80)">
        <rect id="shadow" data-layer="shadow" x="18" y="46" width="126" height="92" rx="24" fill="${P.ink}"/>
        <g id="sticker" data-layer="sticker">
          <rect x="16" y="38" width="128" height="92" rx="24" fill="${P.sky}" stroke="${P.ink}" stroke-width="4"/>
          <path d="M30 46 C48 40 68 40 86 40" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
          <path d="M28 118 C30 122 32 124 36 126" fill="none" stroke="${P.accent}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        </g>
        <g id="plane" data-layer="plane">
          <path d="M58 74 C66 67 74 64 84 65" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6"/>
          <path d="M124 48 78 63 92 71 101 88 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M92 71 124 48" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
          <path d="M92 71 101 88" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
          <path d="M78 63 92 71 86 76 Z" fill="${P.surface}" opacity=".5"/>
        </g>
        <g id="label" data-layer="label">
          ${text(80, 108, 'SHIPPED', { size: 25, spacing: 0.4 })}
          ${text(80, 123, 'v1.0.0 · finally live', { size: 7.8, mono: true, weight: 600, spacing: 0.25, fill: P.ink })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(140, 28, 8, 2.5, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="22" cy="24" r="4.5" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="M136 140v9M131.5 144.5h9" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </g>`,
  },

  // 3 ─────────────────────────────────────────────────────────────── First commit
  {
    slug: 'first-commit', name: 'First commit', width: 160, height: 160,
    desc: 'A pink rosette stamp with a git branch icon and FIRST COMMIT lettering.',
    tags: ['first commit', 'git', 'repo', 'stamp', 'rosette', 'milestone'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <path id="shadow" data-layer="shadow" d="${radialPath(80, 83, 73, 65, 20, -80)}" fill="${P.ink}" opacity=".9"/>
        <g id="rosette" data-layer="rosette">
          <path d="${radialPath(80, 78, 73, 65, 20, -80)}" fill="${P.pink}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="80" cy="78" r="55" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
          <circle cx="80" cy="78" r="49" fill="none" stroke="${P.accent}" stroke-width="2" stroke-dasharray="3 5"/>
        </g>
        <g id="git-icon" data-layer="git-icon" transform="translate(10 -4) scale(.85)">
          <path d="M68 53 V76 M94 56 C94 66 88 68 80 69 C72 70 68 73 68 78" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-linecap="round"/>
          <circle cx="68" cy="48" r="6.5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="68" cy="81" r="6.5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="94" cy="52" r="6.5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3"/>
        </g>
        <g id="label" data-layer="label">
          ${text(80, 90.5, 'FIRST', { size: 18, spacing: 1.4 })}
          ${text(80, 106.5, 'COMMIT', { size: 18, spacing: 0.7 })}
          ${text(80, 121.5, 'hello world', { size: 7.6, mono: true, weight: 600, spacing: 0.2, fill: P.ink })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(22, 34, 8, 2.5, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="${starPath(138, 118, 7, 2.2, 4)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="140" cy="30" r="4" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
      </g>`,
  },

  // 4 ─────────────────────────────────────────────────────────────── Demo day
  {
    slug: 'demo-day', name: 'Demo day', width: 160, height: 160,
    desc: 'An orange notched event ticket with DEMO DAY lettering and a yellow star on the stub.',
    tags: ['demo day', 'ticket', 'event', 'presentation', 'sticker', 'pitch'],
    defs: `<mask id="ticket-mask"><rect width="160" height="160" fill="#fff"/><circle cx="10" cy="82" r="11" fill="#000"/><circle cx="150" cy="82" r="11" fill="#000"/></mask>`,
    body: `${style}
      <g id="badge" data-layer="badge" transform="rotate(-4 80 80)">
        <g id="ticket-wrap" data-layer="ticket-wrap" mask="url(#ticket-mask)">
          <rect id="shadow" data-layer="shadow" x="8" y="49" width="144" height="74" rx="16" fill="${P.ink}"/>
          <g id="ticket" data-layer="ticket">
            <rect x="8" y="43" width="144" height="74" rx="16" fill="${P.accent2}" stroke="${P.ink}" stroke-width="4"/>
            <path d="M24 51 C42 47 62 47 82 47" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
          </g>
        </g>
        <g id="stub" data-layer="stub">
          <path d="M112 50 V110" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-dasharray="2 6" stroke-linecap="round"/>
          <path d="${starPath(130, 80, 15, 6.4, 5)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <g id="label" data-layer="label">
          ${text(61, 73, 'DEMO', { size: 25, spacing: 0.6 })}
          ${text(61, 98, 'DAY', { size: 25, spacing: 2.2 })}
          ${text(61, 110, 'press play · ship it', { size: 6.9, mono: true, weight: 600, spacing: 0.1 })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(26, 28, 9, 2.8, 4)}" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="${starPath(138, 30, 7, 2.3, 4)}" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="146" cy="132" r="4.5" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="18" cy="138" r="4" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
      </g>`,
  },

  // 5 ─────────────────────────────────────────────────────────────── Winner
  {
    slug: 'winner', name: 'Winner', width: 160, height: 160,
    desc: 'A gold award rosette with two ribbon tails, a small star, and bold 1ST PLACE text.',
    tags: ['winner', 'first place', 'award', 'rosette', 'prize', 'sticker'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <g id="ribbons" data-layer="ribbons">
          <path d="M55 104 44 148 64 138 78 152 82 108 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M105 104 116 148 96 138 82 152 78 108 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <path id="shadow" data-layer="shadow" d="${radialPath(80, 79, 72, 63, 16, -84)}" fill="${P.ink}" opacity=".9"/>
        <g id="rosette" data-layer="rosette">
          <path d="${radialPath(80, 74, 72, 63, 16, -84)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="80" cy="74" r="45" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.4"/>
          <circle cx="80" cy="74" r="38" fill="none" stroke="${P.ink}" stroke-width="1.8" stroke-dasharray="2 5" opacity=".32"/>
        </g>
        <g id="label" data-layer="label">
          <path d="${starPath(80, 47, 9, 3.8, 5)}" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
          ${text(80, 87, '1ST', { size: 32, spacing: 0.5 })}
          ${text(80, 103, 'PLACE', { size: 11, mono: true, weight: 600, spacing: 2 })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(20, 36, 8, 2.5, 4)}" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="${starPath(142, 42, 8, 2.5, 4)}" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="140" cy="132" r="4.5" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="20" cy="118" r="4" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
      </g>`,
  },

  // 6 ─────────────────────────────────────────────────────────────── Mentor
  {
    slug: 'mentor', name: 'Mentor', width: 160, height: 160,
    desc: 'A violet hexagon badge with a glowing bulb icon and MENTOR lettering.',
    tags: ['mentor', 'guide', 'helper', 'hexagon', 'sticker', 'ask me anything'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <path id="shadow" data-layer="shadow" d="${polygonPath(80, 83, 68, 6, -90)}" fill="${P.ink}"/>
        <g id="hexagon" data-layer="hexagon">
          <path d="${polygonPath(80, 77, 68, 6, -90)}" fill="${P.accent}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>
          <path d="${polygonPath(80, 77, 58, 6, -90)}" fill="none" stroke="${P.surface}" stroke-width="2.4" stroke-dasharray="4 6" opacity=".5"/>
        </g>
        <g id="bulb" data-layer="bulb">
          <circle cx="80" cy="50" r="17" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M75 66 H85 M76.5 71 H83.5" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M80 42 V57 M74 47 L80 53 L86 47" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M63 42 L58 37 M97 42 L102 37 M80 27 V31" stroke="${P.accent3}" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g id="label" data-layer="label">
          ${text(80, 99, 'MENTOR', { size: 23, spacing: 0.8, fill: P.surface })}
          ${text(80, 114, 'ASK ME ANYTHING', { size: 8.4, mono: true, weight: 600, spacing: 0.9, fill: P.accent3 })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(24, 34, 7, 2.4, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="${starPath(138, 118, 7, 2.4, 4)}" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
      </g>`,
  },

  // 7 ─────────────────────────────────────────────────────────────── Team player
  {
    slug: 'team-player', name: 'Team player', width: 160, height: 160,
    desc: 'A mint circle with two smiling teammate avatars and a dark banner that reads TEAM PLAYER.',
    tags: ['team player', 'team', 'collaboration', 'avatar', 'sticker', 'friends'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <circle id="shadow" data-layer="shadow" cx="80" cy="73" r="62" fill="${P.ink}"/>
        <g id="medallion" data-layer="medallion">
          <circle cx="80" cy="67" r="62" fill="${P.mint}" stroke="${P.ink}" stroke-width="4"/>
          <circle cx="80" cy="67" r="54" fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-dasharray="3 6" opacity=".8"/>
        </g>
        <g id="avatars" data-layer="avatars">
          <g id="avatar-left" data-layer="avatar-left">
            <circle cx="61" cy="65" r="25" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.4"/>
            <path d="M37 65 C37 46 49 40 62 41 C75 42 82 52 84 66 C74 57 58 55 45 61 Z" fill="${P.ink}"/>
            <circle cx="54" cy="68" r="2.4" fill="${P.surface}"/><circle cx="68" cy="68" r="2.4" fill="${P.surface}"/>
            <path d="M55 76c3.5 3.6 8 3.6 11.5 0" fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <g id="avatar-right" data-layer="avatar-right">
            <circle cx="101" cy="66" r="25" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.4"/>
            <path d="M77 68 C76 48 88 41 102 42 C116 43 123 54 124 68 C114 59 98 56 85 64 Z" fill="${P.ink}"/>
            <circle cx="94" cy="69" r="2.4" fill="${P.surface}"/><circle cx="108" cy="69" r="2.4" fill="${P.surface}"/>
            <path d="M95 77c3.5 3.6 8 3.6 11.5 0" fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </g>
        <g id="banner" data-layer="banner">
          <rect x="16" y="104" width="128" height="36" rx="12" fill="${P.ink}" stroke="${P.ink}" stroke-width="3.4"/>
          ${text(80, 128.5, 'TEAM PLAYER', { size: 17.5, spacing: 0.25, fill: P.accent3 })}
        </g>
        <g id="sparkles" data-layer="sparkles">
          <path d="${starPath(26, 26, 8, 2.5, 4)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="${starPath(136, 30, 8, 2.5, 4)}" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="M138 142v9M133.5 146.5h9" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </g>`,
  },

  // 8 ─────────────────────────────────────────────────────────────── Night owl
  {
    slug: 'night-owl', name: 'Night owl', width: 160, height: 160,
    desc: 'A dark round badge with a wide-eyed owl face, tiny stars, and lime NIGHT OWL lettering for the 3 AM club.',
    tags: ['night owl', 'late night', 'all-nighter', 'owl', 'sticker', '3am'],
    body: `${style}
      <g id="badge" data-layer="badge">
        <circle id="shadow" data-layer="shadow" cx="80" cy="83" r="70" fill="${P.ink}"/>
        <g id="medallion" data-layer="medallion">
          <circle cx="80" cy="77" r="70" fill="#211A3F" stroke="${P.ink}" stroke-width="4"/>
          <circle cx="80" cy="77" r="61" fill="none" stroke="${P.lilac}" stroke-width="2" stroke-dasharray="3 7" opacity=".55"/>
        </g>
        <g id="stars" data-layer="stars">
          <circle cx="34" cy="44" r="2.4" fill="${P.surface}"/>
          <circle cx="132" cy="40" r="2.2" fill="${P.surface}"/>
          <circle cx="142" cy="92" r="2" fill="${P.yellow}"/>
          <path d="${starPath(126, 24, 6, 2.2, 4)}" fill="${P.yellow}"/>
          <path d="${starPath(30, 94, 6, 2.2, 4)}" fill="${P.accent3}"/>
        </g>
        <g id="owl-face" data-layer="owl-face">
          <g id="tufts" data-layer="tufts">
            <path d="M49 45 C43 36 39 27 39 19 C50 23 60 29 67 37 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M111 45 C117 36 121 27 121 19 C110 23 100 29 93 37 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          </g>
          <circle cx="66" cy="58" r="21" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <circle cx="94" cy="58" r="21" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <circle cx="68" cy="59" r="10.5" fill="${P.ink}"/>
          <circle cx="92" cy="59" r="10.5" fill="${P.ink}"/>
          <circle cx="71.5" cy="55" r="3.6" fill="${P.surface}"/>
          <circle cx="95.5" cy="55" r="3.6" fill="${P.surface}"/>
          <path d="M74 73 H86 L80 84 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
        </g>
        <g id="label" data-layer="label">
          ${text(80, 116, 'NIGHT OWL', { size: 19, spacing: 0.5, fill: P.accent3 })}
          ${text(80, 131, '3 AM CLUB', { size: 9.4, mono: true, weight: 600, spacing: 2.2, fill: P.surface })}
        </g>
      </g>`,
  },
];
