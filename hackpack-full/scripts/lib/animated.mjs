// Hackpack — 24 animated SVGs on a 200×200 grid.
// Motion uses SMIL (<animate> and <animateTransform>), so the files animate
// when opened directly, inside <img>, and inline in HTML. No JavaScript.

import { P } from './palette.mjs';

const INK = P.ink;

const eye = (x, y, r = 6.5, list = '') => {
  const highlight = `<circle cx="${x + r * 0.34}" cy="${y - r * 0.36}" r="${Math.max(1.6, r * 0.32)}" fill="${P.surface}"/>`;
  // `list` holds optional SMIL children (e.g. a blink animation); when present
  // the ellipse must be opened and closed with the animations nested inside.
  return list
    ? `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${INK}">${list}</ellipse>${highlight}</g>`
    : `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${INK}"/>${highlight}</g>`;
};

const blush = (x, y, rx = 10, ry = 5.5) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${P.pink}" opacity=".85"/>`;

const spark = (x, y, s, fill = P.yellow, rotate = 0) =>
  `<path d="M0 -${s} L${s * 0.26} -${s * 0.26} L${s} 0 L${s * 0.26} ${s * 0.26} L0 ${s} L-${s * 0.26} ${s * 0.26} L-${s} 0 L-${s * 0.26} -${s * 0.26} Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rotate})"/>`;

const twinkle = (dur = 2.4, begin = '0s', lo = '.25', hi = '1') =>
  `<animate attributeName="opacity" values="${lo};${hi};${lo}" dur="${dur}s" begin="${begin}" repeatCount="indefinite"/>`;

const stage = (tint, inner) =>
  `<g id="backdrop" data-layer="backdrop"><rect x="10" y="10" width="180" height="180" rx="44" fill="${tint}" opacity=".55"/><rect x="19" y="19" width="162" height="162" rx="36" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 9" opacity=".28"/></g>\n      ${inner}`;

const blink = (dur = 4.4, at = '.9') =>
  `<animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;${Number(at) - 0.04};${at};${Number(at) + 0.04};1" dur="${dur}s" repeatCount="indefinite"/>`;

export const animated = [
  // 1 ── Float blob
  {
    slug: 'float-blob', name: 'Float blob', width: 200, height: 200,
    desc: 'A squishy lilac blob bobbing up and down while it blinks and its shadow breathes.',
    tags: ['blob', 'float', 'bob', 'cute', 'loop', 'character'],
    body: stage(P.lilac, `
      <g id="blob" data-layer="blob">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -13;0 0" dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <path d="M100 46c36 0 62 28 58 64-4 36-28 58-60 58-34 0-58-24-58-62 0-38 24-60 60-60Z" fill="${P.lilac}" stroke="${INK}" stroke-width="5"/>
        <path d="M62 86c6-16 20-26 38-28" fill="none" stroke="${P.surface}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
        <g id="face" data-layer="face">
          <g>${eye(84, 112, 7.5, blink(4.2, 0.9))}</g><g>${eye(118, 112, 7.5, blink(4.2, 0.9))}</g>
          ${blush(66, 130, 11, 6)}${blush(136, 130, 11, 6)}
          <path d="M90 128c7 9 14 9 20 0" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
        </g>
        <g id="toes" data-layer="toes"><ellipse cx="84" cy="160" rx="13" ry="8" fill="${P.pink}" stroke="${INK}" stroke-width="4"/><ellipse cx="118" cy="160" rx="13" ry="8" fill="${P.pink}" stroke="${INK}" stroke-width="4"/></g>
      </g>
      <g id="shadow" data-layer="shadow"><ellipse cx="100" cy="174" rx="52" ry="9" fill="${INK}" opacity=".14"><animate attributeName="rx" values="52;40;52" dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/></ellipse></g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 46, 8, P.accent3)}${twinkle(2, '0s', '.3', '1')}${spark(40, 58, 6, P.pink, 12)}${twinkle(2.6, '.4s', '.25', '1')}</g>`),
  },

  // 2 ── Ghost bob
  {
    slug: 'ghost-bob', name: 'Ghost bob', width: 200, height: 200,
    desc: 'A friendly white ghost floating up and down, waving its arms, with twinkling stars around it.',
    tags: ['ghost', 'float', 'bob', 'cute', 'loop', 'spooky'],
    body: stage(P.lilac, `
      <g id="ghost" data-layer="ghost">
        <animateTransform attributeName="transform" type="translate" values="0 4;0 -12;0 4" dur="2.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="arms" data-layer="arms">
          <path d="M56 112c-18-4-26-16-24-28" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
          <path d="M56 112c-18-4-26-16-24-28" fill="none" stroke="${P.surface}" stroke-width="13" stroke-linecap="round"/>
          <g><animateTransform attributeName="transform" type="rotate" values="-6 144 112;10 144 112;-6 144 112" dur="1.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
            <path d="M144 112c18-4 26-16 24-28" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
            <path d="M144 112c18-4 26-16 24-28" fill="none" stroke="${P.surface}" stroke-width="13" stroke-linecap="round"/>
          </g>
        </g>
        <g id="body" data-layer="body">
          <path d="M100 42c34 0 56 24 56 60v60l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10v-60c0-36 22-60 56-60Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M62 68c8-10 20-16 34-16" fill="none" stroke="${P.lilac}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
        </g>
        <g id="face" data-layer="face">
          <g>${eye(82, 104, 8, blink(4.6, 0.86))}</g><g>${eye(118, 104, 8, blink(4.6, 0.86))}</g>
          ${blush(64, 122, 11, 6)}${blush(136, 122, 11, 6)}
          <path d="M88 124c6 13 18 13 24 0Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M94 131c4 5 10 5 14 0" fill="${P.pink}"/>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">
        ${spark(164, 52, 9, P.accent3)}${twinkle(2, '0s', '.2', '1')}
        ${spark(36, 66, 6, P.pink, 12)}${twinkle(2.4, '.5s', '.2', '1')}
        ${spark(168, 150, 6, P.sky)}${twinkle(2.2, '.9s', '.2', '1')}
      </g>`),
  },

  // 3 ── Rocket launch
  {
    slug: 'rocket-launch', name: 'Rocket launch', width: 200, height: 200,
    desc: 'A violet rocket shaking and lifting off with a flickering flame, drifting smoke, and twinkling stars.',
    tags: ['rocket', 'launch', 'space', 'loop', 'startup', 'liftoff'],
    body: stage(P.lilac, `
      <g id="stars" data-layer="stars">
        ${spark(158, 48, 8, P.accent3)}${twinkle(1.8, '0s', '.2', '1')}
        ${spark(42, 80, 6, P.accent2)}${twinkle(2.2, '.4s', '.2', '1')}
        <circle cx="166" cy="112" r="3.5" fill="${P.accent}">${twinkle(1.6, '.2s', '.3', '1')}</circle>
      </g>
      <g id="smoke" data-layer="smoke">
        <circle cx="72" cy="166" r="17" fill="${P.surface}" stroke="${INK}" stroke-width="4"><animate attributeName="opacity" values=".95;.35;.95" dur="1.4s" repeatCount="indefinite"/><animate attributeName="r" values="15;20;15" dur="1.4s" repeatCount="indefinite"/></circle>
        <circle cx="128" cy="168" r="15" fill="${P.surface}" stroke="${INK}" stroke-width="4"><animate attributeName="opacity" values=".35;.95;.35" dur="1.4s" repeatCount="indefinite"/><animate attributeName="r" values="13;18;13" dur="1.4s" repeatCount="indefinite"/></circle>
      </g>
      <g id="rocket" data-layer="rocket">
        <animateTransform attributeName="transform" type="translate" values="0 6;0 -12;0 6" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="flame" data-layer="flame">
          <g transform="translate(100 134)">
            <g>
              <animateTransform attributeName="transform" type="scale" values="1 1;1 1.22;1 .92;1 1" dur=".42s" repeatCount="indefinite"/>
              <path d="M-13 0C-13 18-6 30 0 42 6 30 13 18 13 0Z" fill="${P.accent2}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
              <path d="M-6 2C-6 12-2 20 0 26 2 20 6 12 6 2Z" fill="${P.yellow}"/>
            </g>
          </g>
        </g>
        <g id="fins" data-layer="fins">
          <path d="M74 98c-18 4-28 18-30 36l30-12Z" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M126 98c18 4 28 18 30 36l-30-12Z" fill="${P.accent2}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        </g>
        <g id="body" data-layer="body">
          <path d="M100 34c22 16 32 40 28 70l-28 30-28-30c-4-30 6-54 28-70Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M100 34c10 7 18 17 23 29H77c5-12 13-22 23-29Z" fill="${P.accent}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M74 104c16 7 36 7 52 0l2 10-28 20-28-20Z" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        </g>
        <g id="window" data-layer="window">
          <circle cx="100" cy="84" r="14" fill="${P.sky}" stroke="${INK}" stroke-width="5"/>
          <path d="M92 82a9 9 0 0 1 6-6" fill="none" stroke="${P.surface}" stroke-width="3.5" stroke-linecap="round"/>
        </g>
      </g>`),
  },

  // 4 ── Orbit racer
  {
    slug: 'orbit-racer', name: 'Orbit racer', width: 200, height: 200,
    desc: 'A striped planet spinning in place while a small moon circles it on a dashed orbit.',
    tags: ['orbit', 'planet', 'space', 'spin', 'loop', 'moon'],
    body: stage(P.sky, `
      <g id="orbit" data-layer="orbit">
        <circle cx="100" cy="100" r="72" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 10" opacity=".35"/>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="5s" repeatCount="indefinite"/>
          <circle cx="172" cy="100" r="13" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5"/>
          <circle cx="168" cy="96" r="3.5" fill="${P.surface}" opacity=".8"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="8s" repeatCount="indefinite"/>
          <circle cx="28" cy="100" r="7" fill="${P.pink}" stroke="${INK}" stroke-width="4"/>
        </g>
      </g>
      <g id="planet" data-layer="planet">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 1;1.04 1.04;1 1" dur="3s" additive="sum" repeatCount="indefinite"/>
          <circle cx="100" cy="100" r="46" fill="${P.lilac}" stroke="${INK}" stroke-width="5"/>
        </g>
        <path d="M60 88c22-10 58-10 80 0M56 104c26 10 62 10 88 0M66 122c20 8 48 8 68 0" fill="none" stroke="${P.accent}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
        <g id="face" data-layer="face">
          <g>${eye(84, 96, 6.5, blink(4, 0.88))}</g><g>${eye(116, 96, 6.5, blink(4, 0.88))}</g>
          ${blush(70, 112, 9, 5)}${blush(130, 112, 9, 5)}
          <path d="M90 112c6 8 14 8 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>`),
  },

  // 5 ── Cat blink
  {
    slug: 'cat-blink', name: 'Cat blink', width: 200, height: 200,
    desc: 'A mint cat that blinks its eyes and swishes its striped tail from side to side.',
    tags: ['cat', 'blink', 'tail', 'cute', 'loop', 'pet'],
    body: stage(P.mint, `
      <g id="tail" data-layer="tail" fill="none" stroke-linecap="round">
        <animateTransform attributeName="transform" type="rotate" values="-10 148 150;14 148 150;-10 148 150" dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <path d="M144 152c24 2 34-14 28-32" stroke="${INK}" stroke-width="22"/>
        <path d="M144 152c24 2 34-14 28-32" stroke="${P.mint}" stroke-width="13"/>
      </g>
      <g id="ears" data-layer="ears">
        <path d="M58 88 48 44c-1-6 5-8 10-5l30 20Z" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M142 88l10-44c1-6-5-8-10-5l-30 20Z" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M59 74l-4-20 18 12Z" fill="${P.pink}"/><path d="M141 74l4-20-18 12Z" fill="${P.pink}"/>
      </g>
      <g id="body" data-layer="body">
        <path d="M100 70c34 0 58 26 58 60 0 34-26 54-58 54s-58-20-58-54c0-34 24-60 58-60Z" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
        <path d="M74 160c2-7 7-10 13-10s11 3 13 10M100 160c2-7 7-10 13-10s11 3 13 10" fill="${P.surface}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="face" data-layer="face">
        <g>${eye(82, 118, 8, blink(3.6, 0.9))}</g><g>${eye(118, 118, 8, blink(3.6, 0.9))}</g>
        ${blush(66, 134, 10, 5.5)}${blush(134, 134, 10, 5.5)}
        <path d="M95 130h10l-5 6Z" fill="${P.pink}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M100 136c0 2 1 3 2 4" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M42 124h16M44 134l14-3M158 124h-16M156 134l-14-3" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(164, 50, 8, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(36, 66, 6, P.yellow, 12)}${twinkle(2.4, '.5s', '.2', '1')}</g>`),
  },

  // 6 ── Wave hand
  {
    slug: 'wave-hand', name: 'Wave hand', width: 200, height: 200,
    desc: 'A yellow waving hand that tilts left and right with little motion strokes on both sides.',
    tags: ['wave', 'hand', 'hello', 'hi', 'loop', 'cute'],
    body: stage(P.yellow, `
      <g id="motion" data-layer="motion" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
        <path d="M38 68c-6 10-6 24 0 34"><animate attributeName="opacity" values=".2;.8;.2" dur="1.2s" repeatCount="indefinite"/></path>
        <path d="M54 60c-8 14-8 34 0 48"><animate attributeName="opacity" values=".8;.2;.8" dur="1.2s" repeatCount="indefinite"/></path>
        <path d="M162 68c6 10 6 24 0 34"><animate attributeName="opacity" values=".8;.2;.8" dur="1.2s" repeatCount="indefinite"/></path>
        <path d="M146 60c8 14 8 34 0 48"><animate attributeName="opacity" values=".2;.8;.2" dur="1.2s" repeatCount="indefinite"/></path>
      </g>
      <g id="cuff" data-layer="cuff">
        <rect x="70" y="144" width="60" height="26" rx="10" fill="${P.accent}" stroke="${INK}" stroke-width="5"/>
        <path d="M88 152v10M112 152v10" stroke="${P.accent3}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g id="hand" data-layer="hand">
        <animateTransform attributeName="transform" type="rotate" values="-12 100 150;16 100 150;-12 100 150" dur="1.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="fingers" data-layer="fingers" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
          <rect x="64" y="70" width="17" height="62" rx="8.5" transform="rotate(-12 72 100)"/>
          <rect x="82" y="46" width="17" height="78" rx="8.5"/>
          <rect x="101" y="52" width="17" height="72" rx="8.5"/>
          <rect x="119" y="62" width="17" height="62" rx="8.5" transform="rotate(8 127 100)"/>
        </g>
        <path d="M66 122c-14-4-24-18-22-32 0-6 8-8 12-2l14 18Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M60 112c8 8 20 20 30 30 6 8 20 8 26 0 4-6 4-10 2-16-10-4-28-16-36-30-4-6 2-14 10-10 8 4 22 18 34 24v14c-4 10-16 22-36 22-10 0-20-6-30-18Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="100" cy="126" r="5" fill="${P.pink}" opacity=".8"/>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(166, 48, 8, P.accent2)}${twinkle(2, '0s', '.2', '1')}${spark(34, 56, 6, P.pink, 12)}${twinkle(2.2, '.6s', '.2', '1')}</g>`),
  },

  // 7 ── Typing dots
  {
    slug: 'typing-dots', name: 'Typing dots', width: 200, height: 200,
    desc: 'A chat bubble where three dots bounce one after another to show someone is typing.',
    tags: ['typing', 'chat', 'dots', 'loading', 'message', 'loop'],
    body: stage(P.sky, `
      <g id="bubble" data-layer="bubble">
        <path d="M40 54h120c12 0 20 8 20 20v52c0 12-8 20-20 20H86l-24 22v-22H40c-12 0-20-8-20-20V74c0-12 8-20 20-20Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M36 70c8-10 20-16 36-16" fill="none" stroke="${P.sky}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
      </g>
      <g id="dots" data-layer="dots" fill="${P.accent}">
        <circle cx="68" cy="100" r="11"><animate attributeName="cy" values="100;84;100" dur="1s" begin="0s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/></circle>
        <circle cx="100" cy="100" r="11"><animate attributeName="cy" values="100;84;100" dur="1s" begin=".16s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/></circle>
        <circle cx="132" cy="100" r="11"><animate attributeName="cy" values="100;84;100" dur="1s" begin=".32s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/></circle>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(164, 48, 8, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(36, 158, 6, P.pink, 12)}${twinkle(2.2, '.4s', '.2', '1')}</g>`),
  },

  // 8 ── Loading ring
  {
    slug: 'loading-ring', name: 'Loading ring', width: 200, height: 200,
    desc: 'A violet arc that spins around a pulsing star to show a loading state.',
    tags: ['loading', 'spinner', 'ring', 'progress', 'spin', 'loop'],
    body: stage(P.lilac, `
      <g id="ring" data-layer="ring">
        <circle cx="100" cy="100" r="58" fill="none" stroke="${P.surface}" stroke-width="16"/>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="1.3s" repeatCount="indefinite"/>
          <circle cx="100" cy="100" r="58" fill="none" stroke="${P.accent}" stroke-width="16" stroke-linecap="round" stroke-dasharray="100 265"/>
        </g>
        <circle cx="100" cy="100" r="58" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 10" opacity=".35"/>
      </g>
      <g id="center" data-layer="center">
        <g transform="translate(100 100)">
          <g>
            <animateTransform attributeName="transform" type="scale" values=".88;1.08;.88" dur="1.3s" repeatCount="indefinite"/>
            <path d="M0 -26 7 -7 26 0 7 7 0 26 -7 7 -26 0 -7 -7Z" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          </g>
        </g>
      </g>`),
  },

  // 9 ── Heartbeat
  {
    slug: 'heartbeat', name: 'Heartbeat', width: 200, height: 200,
    desc: 'A pink heart that beats twice in a row while soft rings expand outward from it.',
    tags: ['heart', 'beat', 'pulse', 'like', 'love', 'loop'],
    body: stage(P.pink, `
      <g id="pulse" data-layer="pulse" fill="none" stroke="${P.accent2}" stroke-width="6" stroke-linecap="round">
        <circle cx="100" cy="104" r="52"><animate attributeName="r" values="52;78" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="1.5s" repeatCount="indefinite"/></circle>
        <circle cx="100" cy="104" r="52"><animate attributeName="r" values="52;78" dur="1.5s" begin=".5s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="1.5s" begin=".5s" repeatCount="indefinite"/></circle>
      </g>
      <g id="heart" data-layer="heart">
        <g transform="translate(100 104)">
          <g>
            <animateTransform attributeName="transform" type="scale" values="1;1.14;1;1.08;1" keyTimes="0;.16;.3;.42;1" dur="1.5s" repeatCount="indefinite"/>
            <path d="M0 48C-38 22-66-2-66-28c0-20 15-34 35-34 14 0 24 6 31 17 7-11 17-17 31-17 20 0 35 14 35 34 0 26-28 50-66 76Z" fill="${P.pink}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
            <path d="M-46 -34c4-10 14-16 24-14" fill="none" stroke="${P.surface}" stroke-width="7" stroke-linecap="round" opacity=".8"/>
            <g fill="${INK}"><ellipse cx="-18" cy="-16" rx="6.5" ry="8"/><ellipse cx="18" cy="-16" rx="6.5" ry="8"/></g>
            <circle cx="-15" cy="-20" r="2.4" fill="${P.surface}"/><circle cx="21" cy="-20" r="2.4" fill="${P.surface}"/>
            <path d="M-12 6c8 9 16 9 24 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          </g>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 46, 8, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(38, 52, 6, P.yellow, 12)}${twinkle(2.4, '.5s', '.2', '1')}</g>`),
  },

  // 10 ── Confetti pop
  {
    slug: 'confetti-pop', name: 'Confetti pop', width: 200, height: 200,
    desc: 'Colorful confetti pieces tumble down the frame in a continuous celebration loop.',
    tags: ['confetti', 'party', 'celebrate', 'winner', 'fall', 'loop'],
    body: stage(P.mint, `
      <g id="confetti" data-layer="confetti">
        <g><animateTransform attributeName="transform" type="translate" values="0 -70;0 170" dur="2.6s" begin="0s" repeatCount="indefinite"/><rect x="46" y="2" width="12" height="22" rx="3" fill="${P.accent2}" transform="rotate(18 52 12)"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -110;0 150" dur="3s" begin=".2s" repeatCount="indefinite"/><circle cx="82" cy="8" r="8" fill="${P.accent}"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -60;0 180" dur="2.4s" begin=".5s" repeatCount="indefinite"/><rect x="108" y="0" width="13" height="20" rx="3" fill="${P.yellow}" transform="rotate(-24 114 10)"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -90;0 160" dur="2.8s" begin=".8s" repeatCount="indefinite"/><path d="M138 -6c10 8 22 8 32 0v10c-10 8-22 8-32 0Z" fill="${P.pink}" transform="rotate(14 152 2)"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -80;0 170" dur="3.2s" begin="1.1s" repeatCount="indefinite"/><rect x="160" y="4" width="11" height="20" rx="3" fill="${P.accent3}" transform="rotate(30 165 14)"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -120;0 150" dur="2.5s" begin=".35s" repeatCount="indefinite"/><circle cx="30" cy="2" r="7" fill="${P.pink}"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -70;0 170" dur="2.9s" begin="1.4s" repeatCount="indefinite"/><rect x="126" y="4" width="11" height="18" rx="3" fill="${P.sky}" transform="rotate(-14 131 13)"/></g>
        <g><animateTransform attributeName="transform" type="translate" values="0 -50;0 180" dur="2.2s" begin=".65s" repeatCount="indefinite"/><circle cx="64" cy="6" r="6" fill="${P.yellow}"/></g>
      </g>
      <g id="center" data-layer="center">
        <g transform="translate(100 106)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-10;10;-10" dur="1.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
            <g>
              <animateTransform attributeName="transform" type="scale" values="1;1.08;1" dur="1.4s" repeatCount="indefinite"/>
              <path d="M-30 0H30L0 44Z" fill="${P.accent3}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" transform="rotate(180)"/>
              <path d="M-16 24H16" stroke="${P.accent}" stroke-width="6" stroke-linecap="round"/>
              <path d="M-44 -16 44 -16" stroke="${INK}" stroke-width="5" stroke-linecap="round" transform="rotate(-28)"/>
            </g>
          </g>
        </g>
        <g fill="${P.surface}" stroke="${INK}" stroke-width="4"><circle cx="100" cy="62" r="12" fill="${P.pink}"/></g>
      </g>`),
  },

  // 11 ── Equalizer bars
  {
    slug: 'equalizer-bars', name: 'Equalizer bars', width: 200, height: 200,
    desc: 'Five rounded music bars jumping up and down at different speeds like a live equalizer.',
    tags: ['equalizer', 'music', 'bars', 'audio', 'loop', 'sound'],
    body: stage(P.sky, `
      <g id="bars" data-layer="bars">
        <rect x="36" y="96" width="18" height="64" rx="9" fill="${P.accent}"><animate attributeName="y" values="96;126;76;106;96" dur="1.1s" repeatCount="indefinite"/><animate attributeName="height" values="64;34;84;54;64" dur="1.1s" repeatCount="indefinite"/></rect>
        <rect x="62" y="70" width="18" height="90" rx="9" fill="${P.accent3}" stroke="${INK}" stroke-width="4"><animate attributeName="y" values="70;106;54;88;70" dur=".9s" repeatCount="indefinite"/><animate attributeName="height" values="90;54;106;72;90" dur=".9s" repeatCount="indefinite"/></rect>
        <rect x="88" y="60" width="18" height="100" rx="9" fill="${P.pink}" stroke="${INK}" stroke-width="4"><animate attributeName="y" values="60;100;44;80;60" dur="1.3s" repeatCount="indefinite"/><animate attributeName="height" values="100;60;116;80;100" dur="1.3s" repeatCount="indefinite"/></rect>
        <rect x="114" y="74" width="18" height="86" rx="9" fill="${P.accent2}" stroke="${INK}" stroke-width="4"><animate attributeName="y" values="74;106;58;90;74" dur="1s" repeatCount="indefinite"/><animate attributeName="height" values="86;54;102;70;86" dur="1s" repeatCount="indefinite"/></rect>
        <rect x="140" y="98" width="18" height="62" rx="9" fill="${P.yellow}" stroke="${INK}" stroke-width="4"><animate attributeName="y" values="98;130;78;108;98" dur="1.2s" repeatCount="indefinite"/><animate attributeName="height" values="62;30;82;52;62" dur="1.2s" repeatCount="indefinite"/></rect>
      </g>
      <g id="base" data-layer="base"><path d="M34 164h132" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".3"/></g>
      <g id="notes" data-layer="notes" fill="${P.surface}">
        <path d="M150 52V36l16-4v16" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="1.8s" repeatCount="indefinite"/></path>
        <ellipse cx="146" cy="54" rx="7" ry="5.5" stroke="${INK}" stroke-width="4"><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="1.8s" repeatCount="indefinite"/></ellipse>
        <ellipse cx="162" cy="50" rx="7" ry="5.5" stroke="${INK}" stroke-width="4"><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="1.8s" repeatCount="indefinite"/></ellipse>
      </g>`),
  },

  // 12 ── Wifi pulse
  {
    slug: 'wifi-pulse', name: 'Wifi pulse', width: 200, height: 200,
    desc: 'Three signal arcs ripple outward from a dot to show a strong wireless connection.',
    tags: ['wifi', 'signal', 'network', 'wireless', 'pulse', 'loop'],
    body: stage(P.mint, `
      <g id="waves" data-layer="waves" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round">
        <path d="M46 92a76 76 0 0 1 108 0"><animate attributeName="opacity" values=".25;1;.25" dur="1.8s" begin="0s" repeatCount="indefinite"/></path>
        <path d="M64 114a50 50 0 0 1 72 0" stroke="${P.accent}"><animate attributeName="opacity" values=".25;1;.25" dur="1.8s" begin=".3s" repeatCount="indefinite"/></path>
        <path d="M82 136a25 25 0 0 1 36 0" stroke="${P.accent2}"><animate attributeName="opacity" values=".25;1;.25" dur="1.8s" begin=".6s" repeatCount="indefinite"/></path>
      </g>
      <g id="dot" data-layer="dot">
        <circle cx="100" cy="150" r="12" fill="${P.accent3}" stroke="${INK}" stroke-width="4.5">
          <animate attributeName="r" values="12;15;12" dur="1.8s" repeatCount="indefinite"/>
        </circle>
      </g>
      <g id="faint-arc" data-layer="faint-arc"><path d="M30 72a98 98 0 0 1 140 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 10" opacity=".35"/></g>`),
  },

  // 13 ── Sun spin
  {
    slug: 'sun-spin', name: 'Sun spin', width: 200, height: 200,
    desc: 'A smiling yellow sun whose twelve rays turn slowly around its gently pulsing face.',
    tags: ['sun', 'spin', 'rays', 'summer', 'happy', 'loop'],
    body: stage(P.yellow, `
      <g id="rays" data-layer="rays">
        <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="9s" repeatCount="indefinite"/>
        <g stroke="${INK}" stroke-width="10" stroke-linecap="round">
          <path d="M100 20V34M100 166V180M20 100H34M166 100H180"/>
          <path d="M43 43l10 10M147 147l10 10M157 43l-10 10M53 147l-10 10"/>
        </g>
        <g stroke="${P.accent2}" stroke-width="10" stroke-linecap="round">
          <path d="M77 25l4 12M123 163l-4-12M25 123l12-4M163 77l-12 4"/>
          <path d="M31 79l12 4M157 109l12 4M109 31l5 12M91 157l-5-12"/>
        </g>
      </g>
      <g id="sun" data-layer="sun">
        <g transform="translate(100 100)">
          <g><animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="2.4s" repeatCount="indefinite"/>
            <circle r="52" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
          </g>
        </g>
        <g id="face" data-layer="face">
          <g>${eye(84, 94, 7.5, blink(4.2, 0.88))}</g><g>${eye(116, 94, 7.5, blink(4.2, 0.88))}</g>
          ${blush(68, 112, 10, 5.5)}${blush(132, 112, 10, 5.5)}
          <path d="M86 110c8 11 20 11 28 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        </g>
      </g>`),
  },

  // 14 ── Night drift
  {
    slug: 'night-drift', name: 'Night drift', width: 200, height: 200,
    desc: 'A sleepy crescent moon bobs while a cloud drifts past and stars twinkle in the night sky.',
    tags: ['moon', 'night', 'sleep', 'drift', 'cloud', 'loop'],
    body: stage(P.lilac, `
      <g id="stars" data-layer="stars">
        ${spark(46, 50, 9, P.yellow)}${twinkle(2.2, '0s', '.2', '1')}
        ${spark(158, 42, 7, P.surface)}${twinkle(2.6, '.5s', '.2', '1')}
        <circle cx="140" cy="72" r="3.5" fill="${P.pink}">${twinkle(1.8, '.2s', '.3', '1')}</circle>
        <circle cx="64" cy="86" r="3" fill="${P.accent3}">${twinkle(2, '.8s', '.3', '1')}</circle>
      </g>
      <g id="cloud" data-layer="cloud">
        <animateTransform attributeName="transform" type="translate" values="-110 24;110 24" dur="7s" repeatCount="indefinite"/>
        <path d="M74 142a18 18 0 0 1 2-36 24 24 0 0 1 46 6 16 16 0 0 1-4 30Z" fill="${P.surface}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M58 118c4-6 10-10 18-11" fill="none" stroke="${P.sky}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      </g>
      <g id="moon" data-layer="moon">
        <animateTransform attributeName="transform" type="translate" values="0 -4;0 -12;0 -4" dur="3.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <path d="M118 42c-36 4-62 34-62 68 0 32 26 52 56 52 24 0 44-12 54-30-34 10-62-12-62-46 0-18 6-34 14-44Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <g id="face" data-layer="face">
          <path d="M68 112c5 6 12 6 17 0M96 112c5 6 12 6 17 0" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
          ${blush(64, 126, 9, 5.5)}${blush(114, 126, 9, 5.5)}
          <path d="M86 132c6 5 12 5 18 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g id="cap" data-layer="cap">
          <path d="M118 42c14-22 46-26 68-12-14 2-26 10-32 22-10-6-24-10-36-10Z" fill="${P.accent}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="188" cy="28" r="9" fill="${P.surface}" stroke="${INK}" stroke-width="4"/>
        </g>
      </g>`),
  },

  // 15 ── Coin spin
  {
    slug: 'coin-spin', name: 'Coin spin', width: 200, height: 200,
    desc: 'A gold coin flipping on its vertical axis with a four-point sparkle and pulsing glow.',
    tags: ['coin', 'flip', 'spin', 'money', 'reward', 'loop'],
    body: stage(P.yellow, `
      <g id="glow" data-layer="glow"><circle cx="100" cy="100" r="66" fill="${P.yellow}" opacity=".5"><animate attributeName="opacity" values=".2;.55;.2" dur="2s" repeatCount="indefinite"/></circle></g>
      <g id="coin" data-layer="coin">
        <g transform="translate(100 100)">
          <g>
            <animateTransform attributeName="transform" type="scale" values="1 1;.06 1;1 1" dur="2.4s" repeatCount="indefinite"/>
            <circle r="54" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
            <circle r="42" fill="none" stroke="${INK}" stroke-width="3.2" stroke-dasharray="4 8" opacity=".5"/>
            <path d="M0 -28 8 -8 28 0 8 8 0 28 -8 8 -28 0 -8 -8Z" fill="${P.accent3}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
            <path d="M-38 -22c5-10 14-18 25-21" fill="none" stroke="${P.surface}" stroke-width="6" stroke-linecap="round" opacity=".85"/>
          </g>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">
        ${spark(160, 50, 10, P.accent2)}${twinkle(1.6, '0s', '.2', '1')}
        ${spark(40, 64, 7, P.pink, 12)}${twinkle(2, '.5s', '.2', '1')}
        ${spark(158, 148, 7, P.surface)}${twinkle(1.8, '.9s', '.2', '1')}
      </g>`),
  },

  // 16 ── Bell swing
  {
    slug: 'bell-swing', name: 'Bell swing', width: 200, height: 200,
    desc: 'A round yellow notification bell swinging from side to side with a ringing motion.',
    tags: ['bell', 'ring', 'notification', 'alert', 'swing', 'loop'],
    body: stage(P.yellow, `
      <g id="rings" data-layer="rings" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
        <path d="M38 72c-8 14-8 30 0 44"><animate attributeName="opacity" values=".2;.9;.2" dur="1.1s" repeatCount="indefinite"/></path>
        <path d="M162 72c8 14 8 30 0 44"><animate attributeName="opacity" values=".9;.2;.9" dur="1.1s" repeatCount="indefinite"/></path>
      </g>
      <g id="bell" data-layer="bell">
        <animateTransform attributeName="transform" type="rotate" values="-13 100 40;13 100 40;-13 100 40" dur="1.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="top" data-layer="top">
          <circle cx="100" cy="42" r="11" fill="${P.accent2}" stroke="${INK}" stroke-width="5"/>
        </g>
        <g id="body" data-layer="body">
          <path d="M100 48c-28 0-48 22-48 54 0 18-6 32-16 42-4 4-2 10 4 10h120c6 0 8-6 4-10-10-10-16-24-16-42 0-32-20-54-48-54Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M70 92c4-14 14-24 28-28" fill="none" stroke="${P.surface}" stroke-width="7" stroke-linecap="round" opacity=".8"/>
          <path d="M52 142h96" stroke="${P.accent2}" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g id="clapper" data-layer="clapper">
          <circle cx="100" cy="166" r="13" fill="${P.accent}" stroke="${INK}" stroke-width="5"/>
        </g>
      </g>`),
  },

  // 17 ── Check draw
  {
    slug: 'check-draw', name: 'Check draw', width: 200, height: 200,
    desc: 'A mint badge where a tick mark draws itself inside a slowly rotating dashed ring.',
    tags: ['check', 'done', 'success', 'draw', 'complete', 'loop'],
    body: stage(P.mint, `
      <g id="ring" data-layer="ring">
        <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="7s" repeatCount="indefinite"/>
        <circle cx="100" cy="100" r="70" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="4 11" opacity=".45"/>
      </g>
      <g id="badge" data-layer="badge">
        <circle cx="100" cy="100" r="54" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
        <circle cx="100" cy="100" r="54" fill="${P.accent3}" opacity=".55">
          <animate attributeName="opacity" values=".35;.85;.35" dur="2.6s" repeatCount="indefinite"/>
        </circle>
      </g>
      <g id="tick" data-layer="tick" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M70 102 92 124 132 78" stroke="${P.accent}" stroke-width="22" stroke-dasharray="105" stroke-dashoffset="105">
          <animate attributeName="stroke-dashoffset" values="105;0;0;105" keyTimes="0;.3;.78;1" dur="2.6s" repeatCount="indefinite"/>
        </path>
        <path d="M70 102 92 124 132 78" stroke="${P.accent3}" stroke-width="11" stroke-dasharray="104" stroke-dashoffset="104">
          <animate attributeName="stroke-dashoffset" values="104;0;0;104" keyTimes="0;.3;.78;1" dur="2.6s" repeatCount="indefinite"/>
        </path>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 46, 9, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(38, 60, 6, P.pink, 12)}${twinkle(2.2, '.5s', '.2', '1')}</g>`),
  },

  // 18 ── Trophy glow
  {
    slug: 'trophy-glow', name: 'Trophy glow', width: 200, height: 200,
    desc: 'A golden trophy bouncing gently with rotating sparkles and a glowing halo behind it.',
    tags: ['trophy', 'win', 'winner', 'award', 'gold', 'loop'],
    body: stage(P.yellow, `
      <g id="halo" data-layer="halo">
        <circle cx="100" cy="100" r="72" fill="${P.yellow}" opacity=".45"><animate attributeName="opacity" values=".2;.5;.2" dur="2.2s" repeatCount="indefinite"/></circle>
        <g><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="12s" repeatCount="indefinite"/>
          <circle cx="100" cy="100" r="80" fill="none" stroke="${P.accent2}" stroke-width="3.5" stroke-dasharray="6 12"/></g>
      </g>
      <g id="trophy" data-layer="trophy">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -9;0 0" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="handles" data-layer="handles" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round">
          <path d="M68 70c-24 0-26 34-2 38M132 70c24 0 26 34 2 38"/>
        </g>
        <g id="cup" data-layer="cup">
          <path d="M64 56h72v20c0 26-14 44-36 44S64 102 64 76V56Z" fill="${P.accent3}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M64 66H52c0 22 8 36 24 38M136 66h12c0 22-8 36-24 38" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <path d="M76 64v14c0 18 8 30 22 32" fill="none" stroke="${P.surface}" stroke-width="6" stroke-linecap="round" opacity=".75"/>
        </g>
        <g id="stem" data-layer="stem">
          <path d="M94 120h12v22H94zM74 142h52l8 18H66Z" fill="${P.accent2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <g id="star" data-layer="star">
          <path d="M100 70 109 86 127 89 114 102 117 120 100 112 83 120 86 102 73 89 91 86Z" fill="${P.surface}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">
        ${spark(44, 52, 10, P.accent)}${twinkle(1.8, '0s', '.2', '1')}
        ${spark(158, 48, 8, P.pink, 12)}${twinkle(2.2, '.5s', '.2', '1')}
        ${spark(160, 146, 7, P.sky)}${twinkle(2, '.9s', '.2', '1')}
      </g>`),
  },

  // 19 ── Frog hop
  {
    slug: 'frog-hop', name: 'Frog hop', width: 200, height: 200,
    desc: 'A mint frog hopping in place with squashing cheeks, a landing shadow, and lifting arms.',
    tags: ['frog', 'hop', 'jump', 'cute', 'loop', 'pond'],
    body: stage(P.mint, `
      <g id="shadow" data-layer="shadow"><ellipse cx="100" cy="168" rx="46" ry="9" fill="${INK}" opacity=".16"><animate attributeName="rx" values="46;28;46;46" keyTimes="0;.36;.72;1" dur="1.5s" repeatCount="indefinite"/></ellipse></g>
      <g id="frog" data-layer="frog">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -42;0 0;0 0" keyTimes="0;.36;.72;1" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines=".3 0 .6 1;.4 0 .7 1;0 0 1 1"/>
        <g id="legs" data-layer="legs">
          <path d="M50 140c-14-4-22 4-22 14 0 8 8 14 22 10" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M150 140c14-4 22 4 22 14 0 8-8 14-22 10" fill="${P.mint}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <g id="body" data-layer="body">
          <ellipse cx="100" cy="122" rx="60" ry="44" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
          <ellipse cx="100" cy="102" rx="44" ry="34" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
          <ellipse cx="100" cy="136" rx="32" ry="20" fill="${P.surface}" opacity=".75"/>
          <ellipse cx="86" cy="158" rx="15" ry="7" fill="${P.mint}" stroke="${INK}" stroke-width="4"/>
          <ellipse cx="114" cy="158" rx="15" ry="7" fill="${P.mint}" stroke="${INK}" stroke-width="4"/>
        </g>
        <g id="eyes" data-layer="eyes">
          <circle cx="76" cy="72" r="20" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
          <circle cx="124" cy="72" r="20" fill="${P.surface}" stroke="${INK}" stroke-width="5"/>
          <g>${eye(78, 74, 7, blink(3.6, 0.9))}</g><g>${eye(122, 74, 7, blink(3.6, 0.9))}</g>
          <path d="M64 70a16 16 0 0 1 12-16M112 70a16 16 0 0 1 12-16" fill="none" stroke="${P.mint}" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g id="face" data-layer="face">
          <path d="M76 112c14 18 34 18 48 0" fill="none" stroke="${INK}" stroke-width="4.8" stroke-linecap="round"/>
          ${blush(52, 102, 10, 5.5)}${blush(148, 102, 10, 5.5)}
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 46, 8, P.yellow)}${twinkle(2, '0s', '.2', '1')}${spark(38, 54, 6, P.pink, 12)}${twinkle(2.4, '.5s', '.2', '1')}</g>`),
  },

  // 20 ── Bee buzz
  {
    slug: 'bee-buzz', name: 'Bee buzz', width: 200, height: 200,
    desc: 'A chubby yellow bee zipping side to side with fluttering wings and a wobbling flight path.',
    tags: ['bee', 'buzz', 'fly', 'wings', 'cute', 'loop'],
    body: stage(P.yellow, `
      <g id="dashes" data-layer="dashes" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 12" opacity=".4">
        <path d="M28 92c20-22 42-22 62-4"><animate attributeName="stroke-dashoffset" values="0;-28" dur=".7s" repeatCount="indefinite"/></path>
        <path d="M110 68c26-12 46-4 58 16"><animate attributeName="stroke-dashoffset" values="0;-28" dur=".7s" repeatCount="indefinite"/></path>
      </g>
      <g id="bee" data-layer="bee">
        <animateTransform attributeName="transform" type="translate" values="-24 8;24 -12;-24 8" dur="3s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="wings" data-layer="wings">
          <ellipse cx="104" cy="66" rx="24" ry="17" fill="${P.sky}" opacity=".85" stroke="${INK}" stroke-width="4.5" transform="rotate(-24 104 66)">
            <animate attributeName="ry" values="17;6;17" dur=".26s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="128" cy="70" rx="22" ry="15" fill="${P.sky}" opacity=".85" stroke="${INK}" stroke-width="4.5" transform="rotate(22 128 70)">
            <animate attributeName="ry" values="15;5;15" dur=".26s" begin=".05s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        <g id="stinger" data-layer="stinger"><path d="M144 112l20 4-16 12Z" fill="${INK}"/></g>
        <g id="body" data-layer="body">
          <ellipse cx="96" cy="110" rx="54" ry="44" fill="${P.yellow}" stroke="${INK}" stroke-width="5"/>
          <path d="M122 72c10 22 10 56-2 76M142 82c6 16 4 44-4 60" fill="none" stroke="${INK}" stroke-width="12"/>
        </g>
        <g id="antennae" data-layer="antennae" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round">
          <path d="M76 70c-6-14-2-24 6-28"/><path d="M96 68c2-14 8-22 16-24"/>
          <circle cx="83" cy="40" r="5" fill="${P.pink}"/><circle cx="113" cy="42" r="5" fill="${P.pink}"/>
        </g>
        <g id="face" data-layer="face">
          <g>${eye(74, 104, 7, blink(3.4, 0.86))}</g><g>${eye(108, 104, 7, blink(3.4, 0.86))}</g>
          ${blush(60, 118, 9, 5)}${blush(122, 118, 9, 5)}
          <path d="M82 120c6 8 14 8 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 46, 8, P.pink)}${twinkle(1.8, '0s', '.2', '1')}${spark(34, 132, 6, P.accent3, 12)}${twinkle(2.2, '.6s', '.2', '1')}</g>`),
  },

  // 21 ── UFO hover
  {
    slug: 'ufo-hover', name: 'UFO hover', width: 200, height: 200,
    desc: 'A pastel flying saucer hovering in place with blinking lights and a pulsing tractor beam holding a star.',
    tags: ['ufo', 'space', 'hover', 'alien', 'beam', 'loop'],
    body: stage(P.lilac, `
      <g id="beam" data-layer="beam">
        <path d="M74 112 36 176h128l-38-64Z" fill="${P.accent3}" opacity=".3">
          <animate attributeName="opacity" values=".12;.5;.12" dur="1.8s" repeatCount="indefinite"/>
        </path>
      </g>
      <g id="star" data-layer="star">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur="1.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g transform="translate(100 148)">
          <g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite"/>
            <path d="M0 -22 6 -6 22 0 6 6 0 22 -6 6 -22 0 -6 -6Z" fill="${P.yellow}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
          </g>
        </g>
      </g>
      <g id="ufo" data-layer="ufo">
        <animateTransform attributeName="transform" type="translate" values="0 -6;0 6;0 -6" dur="2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="dome" data-layer="dome">
          <path d="M72 84c0-24 12-38 28-38s28 14 28 38Z" fill="${P.sky}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M86 72c4-10 12-16 22-16" fill="none" stroke="${P.surface}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        </g>
        <g id="saucer" data-layer="saucer">
          <ellipse cx="100" cy="96" rx="66" ry="24" fill="${P.mint}" stroke="${INK}" stroke-width="5"/>
          <path d="M44 102c14 12 34 18 56 18s42-6 56-18" fill="none" stroke="${INK}" stroke-width="4" opacity=".35"/>
          <ellipse cx="100" cy="92" rx="28" ry="8" fill="${P.accent}" opacity=".85"/>
        </g>
        <g id="lights" data-layer="lights">
          <circle cx="58" cy="104" r="6" fill="${P.pink}"><animate attributeName="opacity" values="1;.25;1" dur="1.2s" begin="0s" repeatCount="indefinite"/></circle>
          <circle cx="82" cy="112" r="6" fill="${P.yellow}"><animate attributeName="opacity" values="1;.25;1" dur="1.2s" begin=".2s" repeatCount="indefinite"/></circle>
          <circle cx="118" cy="112" r="6" fill="${P.yellow}"><animate attributeName="opacity" values="1;.25;1" dur="1.2s" begin=".4s" repeatCount="indefinite"/></circle>
          <circle cx="142" cy="104" r="6" fill="${P.pink}"><animate attributeName="opacity" values="1;.25;1" dur="1.2s" begin=".6s" repeatCount="indefinite"/></circle>
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(160, 42, 8, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(38, 58, 6, P.pink, 12)}${twinkle(2.2, '.5s', '.2', '1')}</g>`),
  },

  // 22 ── Sparkle twinkle
  {
    slug: 'sparkle-twinkle', name: 'Sparkle twinkle', width: 200, height: 200,
    desc: 'A cluster of four-point sparkles that twinkle and rotate at different speeds on a soft lilac tile.',
    tags: ['sparkle', 'twinkle', 'magic', 'stars', 'shine', 'loop'],
    body: stage(P.lilac, `
      <g id="big" data-layer="big">
        <g transform="translate(100 100)">
          <g>
            <animateTransform attributeName="transform" type="scale" values=".8;1.08;.8" dur="2.2s" repeatCount="indefinite"/>
            <g><animateTransform attributeName="transform" type="rotate" values="0;18;0" dur="2.2s" repeatCount="indefinite"/>
              <path d="M0 -58 12 -12 58 0 12 12 0 58 -12 12 -58 0 -12 -12Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
              <path d="M0 -34 7 -7 34 0 7 7 0 34 -7 7 -34 0 -7 -7Z" fill="${P.surface}" opacity=".7"/>
            </g>
          </g>
        </g>
      </g>
      <g id="small" data-layer="small">
        <g transform="translate(46 52)"><g><animateTransform attributeName="transform" type="scale" values=".5;1;.5" dur="1.6s" repeatCount="indefinite"/><path d="M0 -18 4 -4 18 0 4 4 0 18 -4 4 -18 0 -4 -4Z" fill="${P.accent}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g></g>
        <g transform="translate(156 58)"><g><animateTransform attributeName="transform" type="scale" values="1;.45;1" dur="1.8s" repeatCount="indefinite"/><path d="M0 -16 4 -4 16 0 4 4 0 16 -4 4 -16 0 -4 -4Z" fill="${P.pink}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g></g>
        <g transform="translate(154 150)"><g><animateTransform attributeName="transform" type="scale" values=".6;1.05;.6" dur="2s" begin=".3s" repeatCount="indefinite"/><path d="M0 -14 3.5 -3.5 14 0 3.5 3.5 0 14 -3.5 3.5 -14 0 -3.5 -3.5Z" fill="${P.accent3}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/></g></g>
        <g transform="translate(42 148)"><g><animateTransform attributeName="transform" type="scale" values="1;.5;1" dur="1.7s" begin=".5s" repeatCount="indefinite"/><path d="M0 -14 3.5 -3.5 14 0 3.5 3.5 0 14 -3.5 3.5 -14 0 -3.5 -3.5Z" fill="${P.sky}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/></g></g>
        <circle cx="140" cy="104" r="4" fill="${P.accent3}">${twinkle(1.4, '0s', '.2', '1')}</circle>
        <circle cx="60" cy="102" r="3.5" fill="${P.surface}">${twinkle(1.6, '.4s', '.2', '1')}</circle>
      </g>`),
  },

  // 23 ── Jelly jiggle
  {
    slug: 'jelly-jiggle', name: 'Jelly jiggle', width: 200, height: 200,
    desc: 'A pink jellyfish with a bobbing bell, wobbling tentacles, and a soft pulsing glow.',
    tags: ['jellyfish', 'ocean', 'sea', 'jiggle', 'cute', 'loop'],
    body: stage(P.sky, `
      <g id="glow" data-layer="glow"><circle cx="100" cy="96" r="56" fill="${P.pink}" opacity=".35"><animate attributeName="opacity" values=".2;.5;.2" dur="2.2s" repeatCount="indefinite"/></circle></g>
      <g id="tentacles" data-layer="tentacles" fill="none" stroke-linecap="round">
        <g><animateTransform attributeName="transform" type="rotate" values="-5 72 116;5 72 116;-5 72 116" dur="1.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/><path d="M72 116c-10 20 6 34-6 56" stroke="${INK}" stroke-width="13"/><path d="M72 116c-10 20 6 34-6 56" stroke="${P.pink}" stroke-width="7"/></g>
        <g><animateTransform attributeName="transform" type="rotate" values="4 88 120;-4 88 120;4 88 120" dur="1.9s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/><path d="M88 120c8 22-4 36 4 54" stroke="${INK}" stroke-width="13"/><path d="M88 120c8 22-4 36 4 54" stroke="${P.pink}" stroke-width="7"/></g>
        <g><animateTransform attributeName="transform" type="rotate" values="-4 112 120;4 112 120;-4 112 120" dur="2.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/><path d="M112 120c-8 22 4 36-4 54" stroke="${INK}" stroke-width="13"/><path d="M112 120c-8 22 4 36-4 54" stroke="${P.pink}" stroke-width="7"/></g>
        <g><animateTransform attributeName="transform" type="rotate" values="5 128 116;-5 128 116;5 128 116" dur="1.7s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/><path d="M128 116c10 20-6 34 6 56" stroke="${INK}" stroke-width="13"/><path d="M128 116c10 20-6 34 6 56" stroke="${P.pink}" stroke-width="7"/></g>
      </g>
      <g id="bell" data-layer="bell">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g transform="translate(100 108)">
          <g>
            <animateTransform attributeName="transform" type="scale" values="1 1;1.06 .94;1 1" dur="2.2s" repeatCount="indefinite"/>
            <path d="M0 -54c-34 0-56 24-56 52 0 10 8 16 20 14 10-2 18 4 24 10 4 4 8 4 12 0 6-6 14-12 24-10 12 2 20-4 20-14 0-28-22-52-44-52Z" fill="${P.pink}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
            <path d="M-34 -34c8-10 20-16 32-16" fill="none" stroke="${P.surface}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
            <circle cx="-18" cy="-6" r="6.5" fill="${INK}"/><circle cx="18" cy="-6" r="6.5" fill="${INK}"/>
            <circle cx="-15.5" cy="-8.5" r="2.3" fill="${P.surface}"/><circle cx="20.5" cy="-8.5" r="2.3" fill="${P.surface}"/>
            <ellipse cx="-30" cy="8" rx="9" ry="5" fill="${P.accent2}" opacity=".7"/><ellipse cx="30" cy="8" rx="9" ry="5" fill="${P.accent2}" opacity=".7"/>
            <path d="M-8 6c5 6 11 6 16 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          </g>
        </g>
      </g>
      <g id="bubbles" data-layer="bubbles" fill="none" stroke="${P.surface}" stroke-width="3.5">
        <circle cx="42" cy="150" r="6"><animate attributeName="cy" values="156;132;156" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".2;.9;.2" dur="2.6s" repeatCount="indefinite"/></circle>
        <circle cx="162" cy="72" r="5"><animate attributeName="cy" values="80;54;80" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".2;.9;.2" dur="2.2s" repeatCount="indefinite"/></circle>
      </g>`),
  },

  // 24 ── Snail stroll
  {
    slug: 'snail-stroll', name: 'Snail stroll', width: 200, height: 200,
    desc: 'A mint snail sliding slowly along a dotted trail while its eye stalks bob and its shell sparkles.',
    tags: ['snail', 'stroll', 'slow', 'cute', 'loop', 'trail'],
    body: stage(P.mint, `
      <g id="trail" data-layer="trail" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 11" opacity=".35">
        <path d="M26 162h60"><animate attributeName="stroke-dashoffset" values="0;-26" dur="1.6s" repeatCount="indefinite"/></path>
      </g>
      <g id="snail" data-layer="snail">
        <animateTransform attributeName="transform" type="translate" values="-10 0;10 0;-10 0" dur="5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
        <g id="foot" data-layer="foot">
          <path d="M36 164c0-12 10-20 24-20h88c10 0 16 8 16 20 0 6-4 8-10 8H48c-8 0-12-4-12-8Z" fill="${P.yellow}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <g id="shell" data-layer="shell">
          <circle cx="94" cy="110" r="44" fill="${P.accent}" stroke="${INK}" stroke-width="5"/>
          <path d="M94 78c18 0 30 14 30 32s-12 32-30 32c-14 0-24-10-24-24 0-10 8-18 18-18 8 0 14 6 14 14 0 4-4 8-8 8" fill="none" stroke="${P.surface}" stroke-width="6" stroke-linecap="round"/>
          <path d="M62 88c8-14 22-22 38-22" fill="none" stroke="${P.lilac}" stroke-width="6" stroke-linecap="round" opacity=".8"/>
          <g fill="${P.accent3}">${spark(118, 70, 7, P.accent3)}${twinkle(2, '0s', '.2', '1')}</g>
        </g>
        <g id="head" data-layer="head">
          <path d="M152 146c2-22 8-36 16-40" fill="none" stroke="${P.yellow}" stroke-width="14" stroke-linecap="round"/>
          <path d="M170 144c0-20 2-34 8-40" fill="none" stroke="${P.yellow}" stroke-width="14" stroke-linecap="round"/>
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-6 160 140;6 160 140;-6 160 140" dur="1.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>
            <path d="M158 108 164 86M172 108l4-20" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
            <circle cx="164" cy="82" r="10" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
            <circle cx="176" cy="84" r="10" fill="${P.surface}" stroke="${INK}" stroke-width="4.5"/>
            <g>${eye(166, 83, 4.5, blink(3.8, 0.88))}</g><g>${eye(178, 85, 4.5, blink(3.8, 0.88))}</g>
          </g>
          <path d="M150 140c6 4 12 4 18 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          ${blush(150, 148, 9, 5)}
        </g>
      </g>
      <g id="sparkles" data-layer="sparkles">${spark(162, 48, 8, P.accent3)}${twinkle(2, '0s', '.2', '1')}${spark(38, 62, 6, P.pink, 12)}${twinkle(2.4, '.5s', '.2', '1')}</g>`),
  },
];
