// Hackpack — twelve 320×220 spot illustrations.
// Built from named groups, flat vector shapes, and CSS-variable colours.
// All ids are prefixed per asset at build time, so several illustrations can
// live on the same page without collisions.

import { P, DISPLAY, MONO, FONT_IMPORT } from './palette.mjs';

const frameDefs = `<clipPath id="frame"><rect x="6" y="8" width="308" height="204" rx="26"/></clipPath>`;
const frameOutline = `<rect id="frame-outline" data-layer="frame-outline" x="6" y="8" width="308" height="204" rx="26" fill="none" stroke="${P.ink}" stroke-width="2.5"/>`;

// A tidy four-point sparkle helper for inline decoration.
const spark = (x, y, s, fill, rotate = 0) =>
  `<path d="M0 -${s} L${s * 0.26} -${s * 0.26} L${s} 0 L${s * 0.26} ${s * 0.26} L0 ${s} L-${s * 0.26} ${s * 0.26} L-${s} 0 L-${s * 0.26} -${s * 0.26} Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rotate})"/>`;

export const illustrations = [
  // 1 ─────────────────────────────────────────────────────────────── Launch day
  {
    slug: 'launch-day', name: 'Launch day', width: 320, height: 220,
    desc: 'A violet rocket lifts off through clouds with a ringed planet, a dashed orbit, and bright stars.',
    tags: ['rocket', 'launch', 'startup', 'space', 'ship', 'hero'],
    defs: `${frameDefs}
      <linearGradient id="rocket-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${P.sky}"/><stop offset="1" stop-color="${P.accent}"/>
      </linearGradient>
      <linearGradient id="flame-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${P.yellow}"/><stop offset="1" stop-color="${P.accent2}"/>
      </linearGradient>`,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#EEE9FF"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <circle id="halo" data-layer="halo" cx="162" cy="108" r="94" fill="${P.accent}" opacity=".13"/>
        <circle id="halo-ring" data-layer="halo-ring" cx="162" cy="108" r="76" fill="none" stroke="${P.accent}" stroke-width="2" stroke-dasharray="3 9" opacity=".35"/>
        <g id="planet" data-layer="planet" transform="rotate(-18 64 56)">
          <circle cx="64" cy="56" r="17" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3"/>
          <ellipse cx="64" cy="56" rx="29" ry="8" fill="none" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="58" cy="51" r="3.5" fill="${P.ink}" opacity=".18"/>
        </g>
        <g id="stars" data-layer="stars">
          ${spark(262, 52, 11, P.yellow, 10)}
          ${spark(98, 36, 8, P.accent2, -8)}
          ${spark(278, 138, 7, P.accent, 12)}
          <circle cx="222" cy="34" r="3" fill="${P.accent}"/>
          <circle cx="40" cy="108" r="3.5" fill="${P.accent2}"/>
          <circle cx="34" cy="154" r="2.5" fill="${P.ink}" opacity=".4"/>
          <path d="M284 84v10M279 89h10" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g id="orbit-trail" data-layer="orbit-trail" fill="none" stroke-linecap="round">
          <path d="M78 166 C46 138 72 106 116 112" stroke="${P.accent}" stroke-width="3" stroke-dasharray="2 9"/>
          <path d="M244 150 C270 138 276 118 262 106" stroke="${P.accent2}" stroke-width="3" stroke-dasharray="2 9"/>
        </g>
        <g id="rocket" data-layer="rocket" transform="rotate(16 160 112)">
          <g id="flame" data-layer="flame">
            <path d="M145 137 C145 157 152 171 160 184 C168 171 175 157 175 137 Z" fill="url(#flame-grad)" stroke="${P.ink}" stroke-width="3"/>
            <path d="M154 141 C155 153 158 162 160 168 C163 161 165 152 166 141 Z" fill="${P.surface}"/>
          </g>
          <g id="fins" data-layer="fins">
            <path d="M131 108 C113 113 104 127 102 149 L131 135 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M189 108 C207 113 216 127 218 149 L189 135 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
          </g>
          <g id="body" data-layer="body">
            <path d="M160 40 C184 56 195 84 190 116 L160 141 L130 116 C125 84 136 56 160 40 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M160 40 C171 48 180 59 184 72 H136 C140 59 149 48 160 40 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M131 112 C148 119 172 119 189 112 L190 121 L160 141 L130 121 Z" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2"/>
          </g>
          <g id="window" data-layer="window">
            <circle cx="160" cy="93" r="16" fill="url(#rocket-glass)" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M150 91 a11 11 0 0 1 7-8" fill="none" stroke="${P.surface}" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="160" cy="93" r="16" fill="none" stroke="${P.ink}" stroke-width="3.2"/>
          </g>
          <g id="rivets" data-layer="rivets" fill="${P.ink}">
            <circle cx="140" cy="124" r="2"/><circle cx="180" cy="124" r="2"/>
          </g>
        </g>
        <g id="smoke" data-layer="smoke">
          <circle cx="96" cy="190" r="24" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="130" cy="194" r="30" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="176" cy="198" r="33" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="220" cy="192" r="26" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="250" cy="196" r="20" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M112 176 a16 16 0 0 1 12-8" fill="none" stroke="${P.accent}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
          <path d="M194 178 a18 18 0 0 1 14-7" fill="none" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
        </g>
        <g id="confetti" data-layer="confetti">
          <path d="M36 68 C42 62 48 62 54 68" fill="none" stroke="${P.accent2}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="268" y="168" width="9" height="9" rx="2" fill="${P.mint}" transform="rotate(22 272 172)"/>
          <rect x="54" y="124" width="8" height="14" rx="3" fill="${P.pink}" transform="rotate(-32 58 131)"/>
          <circle cx="286" cy="110" r="4" fill="${P.yellow}"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 2 ─────────────────────────────────────────────────────────────── Ship it
  {
    slug: 'ship-it', name: 'Ship it', width: 320, height: 220,
    desc: 'A code editor window with colored lines, a 98 percent progress card, a green check badge, and a paper plane leaving the frame.',
    tags: ['ship', 'deploy', 'code', 'editor', 'paper plane', 'done', 'launch'],
    defs: `${frameDefs}
      <linearGradient id="plane-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${P.accent2}"/><stop offset="1" stop-color="${P.yellow}"/>
      </linearGradient>`,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#EAF5FF"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background-dots" data-layer="background-dots" fill="${P.accent}" opacity=".16">
          <circle cx="22" cy="26" r="2"/><circle cx="42" cy="26" r="2"/><circle cx="62" cy="26" r="2"/>
          <circle cx="22" cy="46" r="2"/><circle cx="42" cy="46" r="2"/><circle cx="62" cy="46" r="2"/>
          <circle cx="284" cy="176" r="2"/><circle cx="304" cy="176" r="2"/><circle cx="284" cy="196" r="2"/>
        </g>
        <g id="browser" data-layer="browser">
          <rect x="28" y="48" width="220" height="140" rx="15" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M28 63a15 15 0 0 1 15-15h190a15 15 0 0 1 15 15v19H28V63Z" fill="${P.ink}" stroke="${P.ink}" stroke-width="3.2"/>
          <g id="window-dots" data-layer="window-dots">
            <circle cx="45" cy="65" r="3.5" fill="${P.pink}"/><circle cx="57" cy="65" r="3.5" fill="${P.yellow}"/><circle cx="69" cy="65" r="3.5" fill="${P.mint}"/>
          </g>
          <rect x="86" y="59" width="96" height="12" rx="6" fill="${P.surface}" opacity=".16"/>
          <circle cx="96" cy="65" r="2.2" fill="${P.mint}"/>
          <rect x="103" y="63" width="46" height="4" rx="2" fill="${P.surface}" opacity=".55"/>
        </g>
        <g id="sidebar" data-layer="sidebar">
          <rect x="42" y="94" width="46" height="80" rx="9" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.8"/>
          <rect x="51" y="105" width="28" height="6" rx="3" fill="${P.accent3}"/>
          <rect x="51" y="119" width="20" height="5" rx="2.5" fill="${P.surface}" opacity=".85"/>
          <rect x="51" y="131" width="24" height="5" rx="2.5" fill="${P.surface}" opacity=".5"/>
          <rect x="51" y="143" width="16" height="5" rx="2.5" fill="${P.surface}" opacity=".5"/>
          <rect x="51" y="155" width="26" height="5" rx="2.5" fill="${P.surface}" opacity=".5"/>
        </g>
        <g id="code-lines" data-layer="code-lines">
          <rect x="102" y="98" width="44" height="7" rx="3.5" fill="${P.accent}"/>
          <rect x="152" y="98" width="34" height="7" rx="3.5" fill="${P.pink}"/>
          <rect x="110" y="112" width="56" height="7" rx="3.5" fill="${P.accent2}"/>
          <rect x="172" y="112" width="22" height="7" rx="3.5" fill="${P.mint}" stroke="${P.ink}" stroke-width="1.5"/>
          <rect x="110" y="126" width="30" height="7" rx="3.5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.5"/>
          <rect x="146" y="126" width="62" height="7" rx="3.5" fill="${P.sky}"/>
          <rect x="102" y="140" width="26" height="7" rx="3.5" fill="${P.ink}" opacity=".22"/>
          <rect x="110" y="154" width="48" height="7" rx="3.5" fill="${P.mint}"/>
          <rect x="164" y="154" width="18" height="7" rx="3.5" fill="${P.ink}" opacity=".22"/>
          <rect x="102" y="168" width="12" height="7" rx="3.5" fill="${P.ink}" opacity=".22"/>
        </g>
        <g id="plane-trail" data-layer="plane-trail" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 8">
          <path d="M232 48 C212 30 188 32 166 44"/>
        </g>
        <g id="paper-plane" data-layer="paper-plane">
          <path d="M296 18 L232 40 L258 48 L268 70 Z" fill="url(#plane-fill)" stroke="${P.ink}" stroke-width="3"/>
          <path d="M258 48 L296 18" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
          <path d="M258 48 L268 70" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
          <path d="M232 40 L258 48 L247 53 Z" fill="${P.surface}" opacity=".45"/>
        </g>
        <g id="progress-card" data-layer="progress-card" transform="rotate(-6 204 155)">
          <rect x="170" y="132" width="68" height="46" rx="10" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.8"/>
          <text x="204" y="154" text-anchor="middle" font-family="${DISPLAY}" font-size="17" font-weight="800" fill="${P.ink}">98%</text>
          <rect x="180" y="162" width="48" height="6" rx="3" fill="${P.surface}" stroke="${P.ink}" stroke-width="1.8"/>
          <rect x="181.5" y="163.5" width="43" height="3" rx="1.5" fill="${P.ink}"/>
        </g>
        <g id="check-badge" data-layer="check-badge">
          <circle cx="248" cy="170" r="25" fill="${P.mint}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M236 170l8 8 16-17" fill="none" stroke="${P.ink}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g id="sparkles" data-layer="sparkles">
          ${spark(272, 44, 9, P.accent, 14)}
          ${spark(40, 36, 7, P.yellow, -8)}
          <path d="M286 96v8M282 100h8" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="20" cy="152" r="4" fill="${P.pink}"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 3 ─────────────────────────────────────────────────────────────── Dream team
  {
    slug: 'dream-team', name: 'Dream team', width: 320, height: 220,
    desc: 'Three smiling teammates gather around a laptop table while chat bubbles with a heart and sparkles float above them.',
    tags: ['team', 'people', 'collaboration', 'hackathon', 'friends', 'community'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#FFF2E6"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="270" cy="52" r="48" fill="${P.accent3}" opacity=".85"/>
          <circle cx="270" cy="52" r="34" fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="3 8" opacity=".35"/>
          <circle cx="44" cy="44" r="7" fill="${P.sky}"/>
          <circle cx="282" cy="122" r="6" fill="${P.pink}"/>
          <path d="M34 120v12M28 126h12" stroke="${P.accent}" stroke-width="3" stroke-linecap="round"/>
          ${spark(58, 130, 7, P.yellow, 10)}
        </g>
        <g id="left-person" data-layer="left-person">
          <path d="M26 196 C28 162 48 144 76 144 C96 144 112 156 118 178 L114 200 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M62 148 C70 158 80 158 90 148" fill="none" stroke="${P.surface}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
          <circle cx="76" cy="106" r="22" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <circle cx="76" cy="78" r="10" fill="${P.ink}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M54 106 C54 88 64 80 78 80 C92 80 99 90 98 106 C88 98 74 96 62 102 Z" fill="${P.ink}"/>
          <g id="left-face" data-layer="left-face" fill="${P.ink}">
            <circle cx="69" cy="108" r="2.2"/><circle cx="84" cy="108" r="2.2"/>
          </g>
          <path d="M71 116c3 3.5 7 3.5 10 0" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="62" cy="115" r="3.5" fill="${P.pink}" opacity=".75"/>
          <circle cx="91" cy="115" r="3.5" fill="${P.pink}" opacity=".75"/>
        </g>
        <g id="right-person" data-layer="right-person">
          <path d="M202 196 C204 164 224 146 248 146 C270 146 288 160 294 186 L292 200 Z" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M236 150 C244 160 254 160 264 150" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" opacity=".35"/>
          <circle cx="247" cy="108" r="22" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M225 112 C222 86 238 78 254 82 C268 86 274 98 268 118 C264 106 256 100 244 100 C236 100 230 104 225 112 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M224 114 C220 128 222 140 230 146" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
          <g id="right-face" data-layer="right-face" fill="${P.ink}">
            <circle cx="240" cy="110" r="2.2"/><circle cx="255" cy="110" r="2.2"/>
          </g>
          <path d="M242 118c3 3.5 7 3.5 10 0" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="234" cy="117" r="3.5" fill="${P.pink}" opacity=".75"/>
          <circle cx="262" cy="117" r="3.5" fill="${P.pink}" opacity=".75"/>
        </g>
        <g id="center-person" data-layer="center-person">
          <path d="M108 198 C110 158 130 136 160 136 C190 136 210 158 212 198 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M142 138 L160 152 L178 138" fill="none" stroke="${P.surface}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
          <circle cx="160" cy="94" r="26" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M134 96 C132 66 146 58 162 58 C180 58 192 72 186 100 C180 86 170 82 158 82 C148 82 140 86 134 96 Z" fill="${P.ink}"/>
          <g id="center-glasses" data-layer="center-glasses" fill="none" stroke="${P.ink}" stroke-width="2.4">
            <circle cx="150" cy="96" r="7.5" fill="${P.surface}"/><circle cx="170" cy="96" r="7.5" fill="${P.surface}"/>
            <path d="M157.5 96h5"/><path d="M134 94l8 1"/><path d="M186 94l-8 1"/>
          </g>
          <g id="center-eyes" data-layer="center-eyes" fill="${P.ink}">
            <circle cx="150" cy="96" r="2.2"/><circle cx="170" cy="96" r="2.2"/>
          </g>
          <path d="M152 107c4 5 12 5 16 0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="141" cy="106" r="4" fill="${P.pink}" opacity=".8"/>
          <circle cx="179" cy="106" r="4" fill="${P.pink}" opacity=".8"/>
        </g>
        <g id="table" data-layer="table">
          <path d="M28 196 C28 182 86 174 160 174 C234 174 292 182 292 196 L292 214 L28 214 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M46 197 C92 188 228 188 274 197" fill="none" stroke="${P.ink}" stroke-width="2.2" opacity=".25" stroke-linecap="round"/>
        </g>
        <g id="laptop" data-layer="laptop">
          <path d="M126 194 L134 164 H186 L194 194 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M138 170 H182 L186 188 H134 Z" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="M144 177h22M144 182h14" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M116 196 H204" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g id="coffee-cup" data-layer="coffee-cup" transform="rotate(5 238 184)">
          <rect x="226" y="172" width="22" height="22" rx="5" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M248 178h4a6 6 0 0 1 0 12h-4" fill="none" stroke="${P.ink}" stroke-width="3"/>
          <path d="M232 166c-2-3 2-4 0-7M240 166c-2-3 2-4 0-7" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g id="sticky-note" data-layer="sticky-note" transform="rotate(-7 86 182)">
          <rect x="66" y="162" width="44" height="38" rx="5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M74 173h26M74 181h20M74 189h24" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g id="heart-bubble" data-layer="heart-bubble">
          <path d="M48 34h58a16 16 0 0 1 16 16v8a16 16 0 0 1-16 16H70L52 88l4-14h-8A16 16 0 0 1 32 58v-8a16 16 0 0 1 16-16Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M77 66S66 59.5 66 53a5.5 5.5 0 0 1 11-3.3A5.5 5.5 0 0 1 88 53c0 6.5-11 13-11 13Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.4"/>
        </g>
        <g id="sparkle-bubble" data-layer="sparkle-bubble">
          <path d="M222 28h50a16 16 0 0 1 16 16v12a16 16 0 0 1-16 16h-42l-18 14 5-14h-3a16 16 0 0 1-16-16V44a16 16 0 0 1 16-16Z" fill="${P.ink}"/>
          ${spark(247, 50, 14, P.accent3)}
          ${spark(270, 40, 7, P.yellow, 12)}
          <circle cx="272" cy="58" r="3" fill="${P.pink}"/>
        </g>
        <g id="connecting-dots" data-layer="connecting-dots" fill="none" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9">
          <path d="M110 58 C124 70 124 84 114 108"/>
          <path d="M212 62 C204 76 200 88 200 104"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 4 ─────────────────────────────────────────────────────────────── Idea lab
  {
    slug: 'idea-lab', name: 'Idea lab', width: 320, height: 220,
    desc: 'A bright lightbulb shines in the center, surrounded by colorful sticky notes, sparkles, and glowing rays.',
    tags: ['idea', 'brainstorm', 'lightbulb', 'notes', 'creative', 'planning'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#FFF6D8"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="160" cy="98" r="90" fill="${P.yellow}" opacity=".42"/>
          <circle cx="160" cy="98" r="68" fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="3 9" opacity=".25"/>
          <circle cx="160" cy="98" r="50" fill="${P.surface}" opacity=".45"/>
        </g>
        <g id="rays" data-layer="rays" fill="none" stroke="${P.accent2}" stroke-width="4.5" stroke-linecap="round">
          <path d="M160 30V18"/>
          <path d="M102 46 91 35"/><path d="M218 46 229 35"/>
          <path d="M74 98H58"/><path d="M246 98H262"/>
          <path d="M88 142 76 153"/><path d="M232 142 244 153"/>
        </g>
        <g id="sticky-top-left" data-layer="sticky-top-left" transform="rotate(-8 62 62)">
          <rect x="31" y="35" width="62" height="56" rx="5" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.8"/>
          <rect x="50" y="29" width="24" height="11" rx="3" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.2" transform="rotate(3 62 34)"/>
          <path d="M42 56h36M42 65h28M42 74h33" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g id="sticky-top-right" data-layer="sticky-top-right" transform="rotate(7 256 56)">
          <rect x="228" y="31" width="58" height="52" rx="5" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M248 58l5 5 10-12" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M240 72h34" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g id="sticky-bottom-left" data-layer="sticky-bottom-left" transform="rotate(6 56 176)">
          <rect x="27" y="152" width="58" height="46" rx="5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M37 166h24M37 175h34M37 184h18" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g id="sticky-bottom-right" data-layer="sticky-bottom-right" transform="rotate(-7 262 172)">
          <rect x="236" y="148" width="54" height="48" rx="5" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.8"/>
          <circle cx="254" cy="166" r="5" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="M263 166h17M247 178h28M247 186h18" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g id="lightbulb" data-layer="lightbulb">
          <path d="M160 42 C126 42 104 66 104 96 C104 116 116 128 128 138 C134 143 136 150 136 158 H184 C184 150 186 143 192 138 C204 128 216 116 216 96 C216 66 194 42 160 42 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
          <path d="M160 42 C132 42 112 61 106 84 C120 66 139 56 160 56 Z" fill="${P.yellow}" opacity=".7"/>
          <path d="M128 82 C135 67 146 60 160 58" fill="none" stroke="${P.surface}" stroke-width="5" stroke-linecap="round" opacity=".9"/>
          <g id="filament" data-layer="filament" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M146 158 V136 L160 112 L174 136 V158" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="160" cy="132" r="10" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.8"/>
            <path d="M155 132h10M160 127v10" stroke="${P.surface}" stroke-width="2.2"/>
          </g>
          <g id="base" data-layer="base">
            <rect x="136" y="158" width="48" height="20" rx="6" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M138 166h44" stroke="${P.ink}" stroke-width="2.4" opacity=".55"/>
            <path d="M146 178 C148 187 154 191 160 191 C166 191 172 187 174 178 Z" fill="${P.ink}"/>
          </g>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(98, 78, 8, P.accent, 10)}
          ${spark(222, 82, 8, P.accent2, -6)}
          ${spark(160, 20, 7, P.accent, 0)}
          <path d="M90 112v10M85 117h10" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M232 118v10M227 123h10" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M82 190 C90 184 98 184 104 190" fill="none" stroke="${P.accent}" stroke-width="3.4" stroke-linecap="round"/>
          <circle cx="300" cy="28" r="4" fill="${P.accent2}"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 5 ─────────────────────────────────────────────────────────────── Demo day
  {
    slug: 'demo-day', name: 'Demo day', width: 320, height: 220,
    desc: 'A presenter points at a big analytics screen with a bar chart, pie chart, and trend line while the audience watches.',
    tags: ['demo', 'pitch', 'presentation', 'chart', 'audience', 'stage'],
    defs: `${frameDefs}
      <radialGradient id="spot" cx=".5" cy="0" r="1">
        <stop offset="0" stop-color="${P.yellow}" stop-opacity=".55"/><stop offset="1" stop-color="${P.yellow}" stop-opacity="0"/>
      </radialGradient>`,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#EAF4FF"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <path d="M20 8 H140 L212 212 H64 Z" fill="url(#spot)"/>
          <path d="M300 8 H200 L126 212 H256 Z" fill="url(#spot)" opacity=".7"/>
          <circle cx="44" cy="42" r="5" fill="${P.accent}"/>
          <circle cx="38" cy="86" r="3.5" fill="${P.accent2}"/>
          <circle cx="286" cy="94" r="5" fill="${P.pink}"/>
          <path d="M24 66l8-8 8 8" fill="none" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g id="screen" data-layer="screen">
          <rect x="62" y="28" width="190" height="122" rx="14" fill="${P.ink}" stroke="${P.ink}" stroke-width="3.2"/>
          <rect x="73" y="39" width="168" height="100" rx="7" fill="${P.surface}"/>
          <rect x="85" y="50" width="52" height="10" rx="5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2"/>
          <g id="bar-chart" data-layer="bar-chart">
            <path d="M86 125H232" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round" opacity=".3"/>
            <rect x="90" y="93" width="18" height="32" rx="4" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.2"/>
            <rect x="115" y="80" width="18" height="45" rx="4" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.2"/>
            <rect x="140" y="102" width="18" height="23" rx="4" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/>
            <rect x="165" y="68" width="18" height="57" rx="4" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.2"/>
            <path d="M99 86 L124 72 L149 92 L174 60 L196 72" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 7"/>
            <circle cx="99" cy="86" r="4" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
            <circle cx="124" cy="72" r="4" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
            <circle cx="174" cy="60" r="4" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
          </g>
          <g id="pie-chart" data-layer="pie-chart">
            <circle cx="213" cy="80" r="21" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.4"/>
            <path d="M213 80 V59 A21 21 0 0 1 233.5 88 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M213 80 L233.5 88 A21 21 0 0 1 205 100 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
          </g>
          <rect x="188" y="111" width="42" height="6" rx="3" fill="${P.ink}" opacity=".2"/>
          <rect x="188" y="122" width="28" height="6" rx="3" fill="${P.ink}" opacity=".2"/>
        </g>
        <g id="screen-stand" data-layer="screen-stand" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round">
          <path d="M128 150 L112 186"/><path d="M188 150 L204 186"/>
        </g>
        <g id="presenter" data-layer="presenter">
          <path d="M238 190 C238 156 248 136 262 136 C276 136 287 154 287 190 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M252 138 L262 150 L272 138" fill="none" stroke="${P.surface}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
          <circle cx="262" cy="116" r="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M246 118 C244 100 256 94 266 96 C278 98 282 108 277 120 C272 110 262 106 252 110 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.8"/>
          <circle cx="257" cy="116" r="2" fill="${P.ink}"/><circle cx="267" cy="116" r="2" fill="${P.ink}"/>
          <path d="M258 123c3 3 6 3 8 0" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
          <g id="pointing-arm" data-layer="pointing-arm">
            <path d="M245 150 L212 124" fill="none" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/>
            <path d="M245 150 L212 124" fill="none" stroke="${P.accent}" stroke-width="4" stroke-linecap="round"/>
            <path d="M211 122 L176 96" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="210" cy="123" r="6.5" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          </g>
        </g>
        <g id="audience" data-layer="audience">
          <g id="back-row" data-layer="back-row">
            <circle cx="48" cy="176" r="15" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M33 180 C31 160 44 154 54 156 C66 158 68 170 63 180 C58 170 46 168 38 174 Z" fill="${P.ink}"/>
            <circle cx="88" cy="166" r="15" fill="${P.pink}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M73 170 C71 150 84 144 94 146 C106 148 108 160 103 170 C98 160 86 158 78 164 Z" fill="${P.accent}"/>
            <circle cx="130" cy="174" r="15" fill="${P.sky}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M115 178 C113 158 126 152 136 154 C148 156 150 168 145 178 C140 168 128 166 120 172 Z" fill="${P.ink}"/>
          </g>
          <g id="front-row" data-layer="front-row">
            <path d="M18 212 C20 192 32 184 48 184 C64 184 76 192 78 212 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="48" cy="196" r="13" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M36 194 C36 182 44 178 50 179 C60 180 63 188 61 196 C55 190 46 188 40 192 Z" fill="${P.ink}"/>
            <path d="M90 212 C92 194 102 188 116 188 C130 188 140 196 142 212 Z" fill="${P.mint}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="116" cy="198" r="13" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M104 200 C102 186 112 180 120 182 C130 184 132 192 128 202 C122 194 114 192 108 198 Z" fill="${P.accent2}"/>
          </g>
        </g>
        <g id="confetti" data-layer="confetti">
          ${spark(276, 42, 9, P.yellow, 10)}
          ${spark(42, 122, 7, P.accent, -8)}
          <path d="M278 152 C284 146 292 146 298 152" fill="none" stroke="${P.accent2}" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="30" y="144" width="8" height="12" rx="3" fill="${P.mint}" transform="rotate(25 34 150)"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 6 ─────────────────────────────────────────────────────────────── Winner
  {
    slug: 'winner', name: 'Winner', width: 320, height: 220,
    desc: 'A gold trophy with a star sits on a first-place podium while ribbons and confetti fall around it.',
    tags: ['trophy', 'win', 'award', 'first place', 'podium', 'celebrate'],
    defs: `${frameDefs}
      <radialGradient id="burst" cx=".5" cy=".44" r=".6">
        <stop offset="0" stop-color="${P.yellow}" stop-opacity=".75"/><stop offset="1" stop-color="${P.yellow}" stop-opacity="0"/>
      </radialGradient>`,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#EFEAFF"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="160" cy="104" r="102" fill="url(#burst)"/>
          <g id="sun-rays" data-layer="sun-rays" fill="${P.yellow}" opacity=".5">
            <path d="M160 28 L168 98 L160 94 L152 98 Z"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(36 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(72 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(108 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(144 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(180 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(216 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(252 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(288 160 104)"/>
            <path d="M160 28 L168 98 L160 94 L152 98 Z" transform="rotate(324 160 104)"/>
          </g>
          <circle cx="160" cy="104" r="72" fill="none" stroke="${P.accent}" stroke-width="2" stroke-dasharray="3 9" opacity=".35"/>
        </g>
        <g id="streamers" data-layer="streamers" fill="none" stroke-linecap="round">
          <path d="M46 20 C56 42 32 50 44 74 C50 86 42 92 38 98" stroke="${P.accent2}" stroke-width="5"/>
          <path d="M274 22 C264 42 290 52 278 78" stroke="${P.accent}" stroke-width="5"/>
          <path d="M96 18 C104 32 90 38 96 52" stroke="${P.pink}" stroke-width="4.5"/>
          <path d="M228 20 C222 30 234 36 228 48" stroke="${P.mint}" stroke-width="4.5"/>
          <path d="M290 122 C282 132 292 142 284 152" stroke="${P.accent2}" stroke-width="4.5"/>
          <path d="M28 118 C36 128 28 140 36 150" stroke="${P.accent}" stroke-width="4.5"/>
        </g>
        <g id="confetti" data-layer="confetti">
          ${spark(66, 48, 9, P.yellow, 10)}
          ${spark(252, 58, 8, P.accent2, -10)}
          ${spark(42, 168, 7, P.mint, 8)}
          ${spark(282, 172, 8, P.accent3, -6)}
          <rect x="22" y="84" width="9" height="9" rx="2" fill="${P.pink}" transform="rotate(24 26 88)"/>
          <rect x="286" y="100" width="9" height="9" rx="2" fill="${P.sky}" transform="rotate(-18 290 104)"/>
          <circle cx="78" cy="86" r="4.5" fill="${P.sky}"/>
          <circle cx="242" cy="94" r="4.5" fill="${P.pink}"/>
          <circle cx="110" cy="26" r="3.5" fill="${P.ink}"/>
          <circle cx="212" cy="28" r="3.5" fill="${P.ink}"/>
        </g>
        <g id="trophy" data-layer="trophy">
          <g id="handles" data-layer="handles" fill="none" stroke-linecap="round">
            <path d="M121 78 H94 V94 C94 112 104 124 122 128" stroke="${P.ink}" stroke-width="9"/>
            <path d="M121 78 H94 V94 C94 112 104 124 122 128" stroke="${P.yellow}" stroke-width="3.2"/>
            <path d="M199 78 H226 V94 C226 112 216 124 198 128" stroke="${P.ink}" stroke-width="9"/>
            <path d="M199 78 H226 V94 C226 112 216 124 198 128" stroke="${P.yellow}" stroke-width="3.2"/>
          </g>
          <g id="stem-and-base" data-layer="stem-and-base">
            <rect x="149" y="144" width="22" height="24" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.4"/>
            <path d="M128 180 C130 170 140 168 150 168 H170 C180 168 190 170 192 180 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
            <path d="M140 177 H180" stroke="${P.ink}" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>
          </g>
          <g id="cup" data-layer="cup">
            <path d="M116 68 H204 V102 C204 130 186 148 160 148 C134 148 116 130 116 102 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
            <path d="M126 76 V102 C126 120 136 134 152 139 C134 136 122 122 122 102 V76 Z" fill="${P.accent3}" opacity=".8"/>
            <rect x="111" y="60" width="98" height="16" rx="8" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.4"/>
          </g>
          <g id="cup-star" data-layer="cup-star">
            <path d="M160 82 L166 97 L183 98 L169 109 L174 126 L160 116 L146 126 L151 109 L137 98 L154 97 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          </g>
          <g id="shine" data-layer="shine" fill="none" stroke="${P.surface}" stroke-width="3.5" stroke-linecap="round" opacity=".9">
            <path d="M198 82 V96"/><path d="M196 86l8-4"/>
          </g>
        </g>
        <g id="podium" data-layer="podium">
          <g id="second-place" data-layer="second-place">
            <rect x="46" y="186" width="68" height="34" rx="6" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
            <text x="80" y="207" text-anchor="middle" font-family="${DISPLAY}" font-size="17" font-weight="800" fill="${P.ink}">2</text>
          </g>
          <g id="third-place" data-layer="third-place">
            <rect x="206" y="190" width="68" height="30" rx="6" fill="${P.sky}" stroke="${P.ink}" stroke-width="3.2"/>
            <text x="240" y="210" text-anchor="middle" font-family="${DISPLAY}" font-size="15" font-weight="800" fill="${P.ink}">3</text>
          </g>
          <g id="first-place" data-layer="first-place">
            <rect x="112" y="178" width="96" height="42" rx="8" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.4"/>
            <path d="M124 190h72" stroke="${P.accent3}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
            <text x="160" y="207" text-anchor="middle" font-family="${DISPLAY}" font-size="21" font-weight="800" fill="${P.surface}">1</text>
          </g>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 7 ─────────────────────────────────────────────────────────────── Debug mode
  {
    slug: 'debug-mode', name: 'Debug mode', width: 320, height: 220,
    desc: 'A smiling bug sits inside a giant magnifying glass in front of a terminal window, with a warning sign and a fixed label.',
    tags: ['bug', 'debug', 'fix', 'terminal', 'error', 'testing'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#FFECE4"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background-dots" data-layer="background-dots" fill="${P.accent2}" opacity=".22">
          <circle cx="26" cy="30" r="2"/><circle cx="46" cy="30" r="2"/><circle cx="66" cy="30" r="2"/><circle cx="86" cy="30" r="2"/>
          <circle cx="26" cy="50" r="2"/><circle cx="46" cy="50" r="2"/><circle cx="66" cy="50" r="2"/><circle cx="86" cy="50" r="2"/>
          <circle cx="252" cy="184" r="2"/><circle cx="272" cy="184" r="2"/><circle cx="292" cy="184" r="2"/>
          <circle cx="252" cy="200" r="2"/><circle cx="272" cy="200" r="2"/><circle cx="292" cy="200" r="2"/>
        </g>
        <circle cx="186" cy="104" r="78" fill="${P.yellow}" opacity=".32"/>
        <g id="terminal" data-layer="terminal" transform="rotate(-5 108 96)">
          <rect x="30" y="40" width="156" height="110" rx="13" fill="${P.ink}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="46" cy="56" r="3.5" fill="${P.pink}"/><circle cx="58" cy="56" r="3.5" fill="${P.yellow}"/><circle cx="70" cy="56" r="3.5" fill="${P.mint}"/>
          <g id="terminal-lines" data-layer="terminal-lines" stroke-linecap="round">
            <path d="M44 76l8 7-8 7" fill="none" stroke="${P.mint}" stroke-width="3.2" stroke-linejoin="round"/>
            <rect x="60" y="77" width="54" height="7" rx="3.5" fill="${P.surface}" opacity=".9"/>
            <rect x="52" y="94" width="30" height="7" rx="3.5" fill="${P.accent3}"/>
            <rect x="88" y="94" width="50" height="7" rx="3.5" fill="${P.accent2}"/>
            <rect x="52" y="110" width="66" height="7" rx="3.5" fill="${P.sky}"/>
            <rect x="52" y="126" width="26" height="7" rx="3.5" fill="${P.accent}"/>
            <rect x="84" y="124" width="9" height="11" rx="2" fill="${P.surface}"/>
          </g>
        </g>
        <g id="magnifier" data-layer="magnifier">
          <g id="handle" data-layer="handle">
            <path d="M230 146 L274 192" stroke="${P.ink}" stroke-width="16" stroke-linecap="round"/>
            <path d="M230 146 L274 192" stroke="${P.accent2}" stroke-width="8" stroke-linecap="round"/>
          </g>
          <g id="lens" data-layer="lens">
            <circle cx="186" cy="104" r="56" fill="${P.surface}" stroke="${P.ink}" stroke-width="6"/>
            <circle cx="186" cy="104" r="45" fill="${P.sky}" opacity=".28"/>
            <path d="M148 86 A44 44 0 0 1 172 64" fill="none" stroke="${P.surface}" stroke-width="5" stroke-linecap="round" opacity=".9"/>
          </g>
          <g id="bug" data-layer="bug">
            <g id="bug-legs" data-layer="bug-legs" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-linecap="round">
              <path d="M162 100 L146 92"/><path d="M160 112 L142 112"/><path d="M162 124 L146 134"/>
              <path d="M210 100 L226 92"/><path d="M212 112 L230 112"/><path d="M210 124 L226 134"/>
            </g>
            <g id="bug-antennae" data-layer="bug-antennae" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round">
              <path d="M176 84 C171 74 164 74 160 66"/>
              <path d="M196 84 C201 74 208 74 212 66"/>
            </g>
            <circle cx="158" cy="64" r="4.5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.4"/>
            <circle cx="214" cy="64" r="4.5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.4"/>
            <rect x="164" y="84" width="44" height="58" rx="22" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M186 86 V140" stroke="${P.ink}" stroke-width="2.4" opacity=".4"/>
            <circle cx="178" cy="102" r="7" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.4"/>
            <circle cx="196" cy="102" r="7" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.4"/>
            <circle cx="179" cy="103" r="2.6" fill="${P.ink}"/><circle cx="197" cy="103" r="2.6" fill="${P.ink}"/>
            <path d="M179 120 C183 125 190 125 194 120" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </g>
        <g id="warning-sign" data-layer="warning-sign" transform="rotate(8 269 54)">
          <path d="M269 28 L298 80 H240 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M269 46 V62" stroke="${P.ink}" stroke-width="4.4" stroke-linecap="round"/>
          <circle cx="269" cy="71" r="2.8" fill="${P.ink}"/>
        </g>
        <g id="fixed-pill" data-layer="fixed-pill">
          <rect x="30" y="168" width="104" height="32" rx="16" fill="${P.mint}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="48" cy="184" r="9" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2"/>
          <path d="M43.5 184l3.2 3.2 5.8-6.2" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="64" y="189" font-family="${MONO}" font-size="13" font-weight="600" letter-spacing="1" fill="${P.ink}">FIXED</text>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(126, 176, 7, P.accent, 8)}
          ${spark(294, 112, 7, P.accent, -6)}
          <path d="M156 196 C164 190 172 190 178 196" fill="none" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 8 ─────────────────────────────────────────────────────────────── Open source
  {
    slug: 'open-source', name: 'Open source', width: 320, height: 220,
    desc: 'A code window shows a colorful git commit graph with three branches, surrounded by contributor avatars, a pull request pill, and a star counter.',
    tags: ['git', 'open source', 'github', 'branch', 'commit', 'repo', 'contributors'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#E8F8F1"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="270" cy="180" r="64" fill="${P.mint}" opacity=".5"/>
          <circle cx="34" cy="40" r="44" fill="${P.accent3}" opacity=".35"/>
          <g fill="none" stroke="${P.accent}" stroke-width="2.6" stroke-linecap="round" opacity=".45">
            <path d="M34 44v10M29 49h10"/><path d="M292 26v10M287 31h10"/><path d="M286 132l7 7M293 132l-7 7"/>
          </g>
        </g>
        <g id="graph-window" data-layer="graph-window">
          <rect x="40" y="48" width="240" height="148" rx="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M40 64a16 16 0 0 1 16-16h208a16 16 0 0 1 16 16v16H40V64Z" fill="${P.ink}" stroke="${P.ink}" stroke-width="3.2"/>
          <g id="window-dots" data-layer="window-dots">
            <circle cx="58" cy="64" r="3.5" fill="${P.pink}"/><circle cx="70" cy="64" r="3.5" fill="${P.yellow}"/><circle cx="82" cy="64" r="3.5" fill="${P.mint}"/>
          </g>
          <g id="branch-label" data-layer="branch-label">
            <rect x="196" y="55" width="66" height="18" rx="9" fill="${P.accent3}"/>
            <circle cx="207" cy="64" r="3" fill="${P.ink}"/>
            <text x="234" y="68" text-anchor="middle" font-family="${MONO}" font-size="10.5" font-weight="600" fill="${P.ink}">main</text>
          </g>
          <g id="grid-lines" data-layer="grid-lines" stroke="${P.ink}" stroke-width="1.5" opacity=".08">
            <path d="M64 92H256M64 116H256M64 140H256M64 164H256"/>
          </g>
          <g id="branch-lines" data-layer="branch-lines" fill="none" stroke-linecap="round">
            <path d="M72 128 H246" stroke="${P.accent}" stroke-width="6"/>
            <path d="M104 128 C120 128 112 92 132 92 H196 C214 92 206 128 224 128" stroke="${P.accent2}" stroke-width="6"/>
            <path d="M146 128 C148 146 140 160 162 164 H198" stroke="${P.sky}" stroke-width="6"/>
          </g>
          <g id="main-commits" data-layer="main-commits">
            <circle cx="72" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="72" cy="128" r="4" fill="${P.accent}"/>
            <circle cx="104" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="104" cy="128" r="4" fill="${P.accent}"/>
            <circle cx="146" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="146" cy="128" r="4" fill="${P.accent}"/>
            <circle cx="186" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="186" cy="128" r="4" fill="${P.accent}"/>
            <circle cx="224" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="224" cy="128" r="4" fill="${P.accent}"/>
            <circle cx="246" cy="128" r="11" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
            <circle cx="246" cy="128" r="4" fill="${P.accent}"/>
          </g>
          <g id="feature-commits" data-layer="feature-commits">
            <circle cx="134" cy="92" r="10" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="166" cy="92" r="10" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="198" cy="92" r="10" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M160 88l4 4-4 4M172 88l-4 4 4 4" fill="none" stroke="${P.surface}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <g id="hotfix-commits" data-layer="hotfix-commits">
            <circle cx="162" cy="164" r="10" fill="${P.sky}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="198" cy="164" r="10" fill="${P.sky}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M194 160l8 8M202 160l-8 8" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <g id="legend" data-layer="legend" font-family="${MONO}" font-size="9" font-weight="600">
            <circle cx="62" cy="178" r="4.5" fill="${P.accent}"/><text x="71" y="181" fill="${P.ink}" opacity=".6">main</text>
            <circle cx="112" cy="178" r="4.5" fill="${P.accent2}"/><text x="121" y="181" fill="${P.ink}" opacity=".6">feat</text>
            <circle cx="158" cy="178" r="4.5" fill="${P.sky}"/><text x="167" y="181" fill="${P.ink}" opacity=".6">fix</text>
          </g>
        </g>
        <g id="pr-pill" data-layer="pr-pill" transform="rotate(-4 68 44)">
          <rect x="26" y="28" width="84" height="32" rx="16" fill="${P.accent}" stroke="${P.ink}" stroke-width="3"/>
          <g fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-linecap="round">
            <circle cx="44" cy="38" r="3"/><circle cx="44" cy="51" r="3"/><circle cx="58" cy="44" r="3"/>
            <path d="M44 41v7"/><path d="M47 38h5a3 3 0 0 1 3 3v0"/>
          </g>
          <text x="68" y="48.5" font-family="${MONO}" font-size="11.5" font-weight="600" fill="${P.surface}">PR #42</text>
        </g>
        <g id="star-counter" data-layer="star-counter" transform="rotate(5 266 36)">
          <rect x="232" y="20" width="70" height="32" rx="16" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3"/>
          <path d="M247 29l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.7 2.5.9-5.3-3.9-3.7 5.3-.8L247 29Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
          <text x="276" y="41" text-anchor="middle" font-family="${MONO}" font-size="11.5" font-weight="600" fill="${P.ink}">2.4k</text>
        </g>
        <g id="contributors" data-layer="contributors">
          <circle cx="56" cy="154" r="16" fill="${P.accent}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="76" cy="168" r="16" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="52" cy="180" r="16" fill="${P.mint}" stroke="${P.ink}" stroke-width="3"/>
          <g fill="${P.surface}">
            <circle cx="50" cy="152" r="2.4"/><circle cx="62" cy="152" r="2.4"/>
            <circle cx="70" cy="166" r="2.4"/><circle cx="82" cy="166" r="2.4"/>
            <circle cx="46" cy="178" r="2.4"/><circle cx="58" cy="178" r="2.4"/>
          </g>
          <g fill="none" stroke="${P.surface}" stroke-width="2.2" stroke-linecap="round">
            <path d="M52 158c2 2 4 2 6 0"/><path d="M72 172c2 2 4 2 6 0"/><path d="M48 184c2 2 4 2 6 0"/>
          </g>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(292, 76, 8, P.accent2, 8)}
          ${spark(26, 112, 7, P.accent, -6)}
          <circle cx="298" cy="164" r="5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.4"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 9 ─────────────────────────────────────────────────────────────── Design sprint
  {
    slug: 'design-sprint', name: 'Design sprint', width: 320, height: 220,
    desc: 'A tall mobile wireframe stands beside an editable bezier curve, control handles, a color palette card, and typography swatches.',
    tags: ['design', 'wireframe', 'ui', 'figma', 'vector', 'prototype', 'sprint'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#F8EEFF"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="244" cy="120" r="86" fill="${P.lilac}" opacity=".55"/>
          <g fill="${P.accent}" opacity=".2">
            <circle cx="24" cy="28" r="2"/><circle cx="40" cy="28" r="2"/><circle cx="56" cy="28" r="2"/><circle cx="72" cy="28" r="2"/>
            <circle cx="24" cy="44" r="2"/><circle cx="40" cy="44" r="2"/><circle cx="56" cy="44" r="2"/><circle cx="72" cy="44" r="2"/>
            <circle cx="24" cy="60" r="2"/><circle cx="40" cy="60" r="2"/><circle cx="56" cy="60" r="2"/><circle cx="72" cy="60" r="2"/>
          </g>
        </g>
        <g id="phone" data-layer="phone">
          <rect x="54" y="32" width="110" height="170" rx="22" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.5"/>
          <rect x="63" y="51" width="92" height="134" rx="13" fill="#F5F1FF" stroke="${P.ink}" stroke-width="2.4"/>
          <rect x="94" y="40" width="30" height="6" rx="3" fill="${P.ink}"/>
          <g id="wireframe" data-layer="wireframe">
            <rect x="72" y="61" width="42" height="9" rx="4.5" fill="${P.ink}"/>
            <circle cx="142" cy="65.5" r="5.5" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2"/>
            <g id="hero-placeholder" data-layer="hero-placeholder">
              <rect x="72" y="78" width="74" height="42" rx="8" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.4"/>
              <circle cx="90" cy="91" r="6" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2"/>
              <path d="M76 112l16-14 12 10 10-8 18 14" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <rect x="72" y="128" width="52" height="8" rx="4" fill="${P.accent}"/>
            <rect x="72" y="141" width="36" height="6" rx="3" fill="${P.ink}" opacity=".25"/>
            <g id="mini-cards" data-layer="mini-cards">
              <rect x="72" y="154" width="34" height="22" rx="6" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2"/>
              <rect x="112" y="154" width="34" height="22" rx="6" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2"/>
              <path d="M79 163h20M79 168h12M119 163h20M119 168h12" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" opacity=".6"/>
            </g>
          </g>
        </g>
        <g id="type-badge" data-layer="type-badge" transform="rotate(8 266 48)">
          <circle cx="266" cy="48" r="27" fill="${P.pink}" stroke="${P.ink}" stroke-width="3.2"/>
          <text x="266" y="57" text-anchor="middle" font-family="${DISPLAY}" font-size="25" font-weight="800" fill="${P.ink}">Aa</text>
        </g>
        <g id="sticky-note" data-layer="sticky-note" transform="rotate(-9 32 168)">
          <rect x="26" y="148" width="58" height="42" rx="5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M36 161h32M36 169h24M36 177h30" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g id="bezier" data-layer="bezier">
          <g id="handles" data-layer="handles" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round">
            <path d="M181 134 L203 100"/><path d="M232 95 L218 127"/>
          </g>
          <path id="curve" data-layer="curve" d="M180 134 C196 110 210 122 228 94" fill="none" stroke="${P.accent}" stroke-width="5" stroke-linecap="round"/>
          <g id="anchor-points" data-layer="anchor-points">
            <rect x="174" y="129" width="11" height="11" rx="2" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.8"/>
            <rect x="223" y="88" width="11" height="11" rx="2" fill="${P.surface}" stroke="${P.ink}" stroke-width="2.8"/>
          </g>
          <g id="control-points" data-layer="control-points">
            <circle cx="203" cy="100" r="5" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.4"/>
            <circle cx="218" cy="127" r="5" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.4"/>
          </g>
          <g id="pen-cursor" data-layer="pen-cursor">
            <path d="M238 82 L248 104 L239 101 L234 110 Z" fill="${P.ink}" stroke="${P.surface}" stroke-width="2" stroke-linejoin="round"/>
          </g>
        </g>
        <g id="palette-card" data-layer="palette-card" transform="rotate(5 250 168)">
          <rect x="208" y="146" width="86" height="46" rx="13" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <circle cx="226" cy="169" r="9" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.4"/>
          <circle cx="248" cy="169" r="9" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.4"/>
          <circle cx="270" cy="169" r="9" fill="${P.accent3}" stroke="${P.ink}" stroke-width="2.4"/>
          <path d="M217 169l3.2 3.2 5.8-6.2" fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(186, 54, 8, P.accent, 8)}
          ${spark(252, 116, 7, P.accent2, -8)}
          <path d="M198 182v10M193 187h10" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 10 ────────────────────────────────────────────────────────────── Mentor chat
  {
    slug: 'mentor-chat', name: 'Mentor chat', width: 320, height: 220,
    desc: 'Two large speech bubbles trade a question mark and an answer, with a small sparkle bubble and a smiling avatar nearby.',
    tags: ['mentor', 'chat', 'question', 'answer', 'help', 'support', 'messages'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#FFF2DA"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="42" cy="72" r="54" fill="${P.yellow}" opacity=".45"/>
          <circle cx="284" cy="152" r="50" fill="${P.pink}" opacity=".38"/>
          <g fill="none" stroke="${P.ink}" stroke-width="2" stroke-dasharray="3 9" opacity=".25">
            <path d="M18 178 C70 204 256 206 302 176"/>
            <path d="M20 32 C84 12 248 12 300 38"/>
          </g>
        </g>
        <g id="question-bubble" data-layer="question-bubble">
          <path d="M54 40 H176 A24 24 0 0 1 200 64 V108 A24 24 0 0 1 176 132 H104 L64 164 L70 132 H54 A24 24 0 0 1 30 108 V64 A24 24 0 0 1 54 40 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M62 56 C70 50 82 47 96 47" fill="none" stroke="${P.surface}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
          <text x="116" y="109" text-anchor="middle" font-family="${DISPLAY}" font-size="60" font-weight="800" fill="${P.surface}">?</text>
          <g id="small-avatar" data-layer="small-avatar">
            <circle cx="174" cy="112" r="21" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M157 108 C158 94 168 90 176 92 C186 94 190 102 188 112 C182 104 170 102 162 106 Z" fill="${P.ink}"/>
            <circle cx="169" cy="113" r="2.2" fill="${P.ink}"/><circle cx="181" cy="113" r="2.2" fill="${P.ink}"/>
            <path d="M170 120c3 3 6 3 9 0" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
          </g>
        </g>
        <g id="answer-bubble" data-layer="answer-bubble">
          <path d="M174 82 H264 A24 24 0 0 1 288 106 V142 A24 24 0 0 1 264 166 H268 L282 190 L248 166 H174 A24 24 0 0 1 150 142 V106 A24 24 0 0 1 174 82 Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
          <g id="answer-lightbulb" data-layer="answer-lightbulb">
            <circle cx="184" cy="118" r="17" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3"/>
            <path d="M180 133v4a4 4 0 0 0 8 0v-4" fill="${P.ink}"/>
            <path d="M178 118l4-5 4 5-4 6-4-6Z" fill="${P.surface}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
            <path d="M207 108h50M207 120h38M207 132h22" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
            <path d="M207 120h38" stroke="${P.accent}" stroke-width="5" stroke-linecap="round"/>
            <path d="M207 132h22" stroke="${P.accent2}" stroke-width="5" stroke-linecap="round"/>
          </g>
          <path d="M160 100 C166 94 176 91 188 91" fill="none" stroke="${P.accent}" stroke-width="3.6" stroke-linecap="round" opacity=".4"/>
        </g>
        <g id="sparkle-bubble" data-layer="sparkle-bubble">
          <path d="M234 24 H278 A14 14 0 0 1 292 38 V52 A14 14 0 0 1 278 66 H252 L236 78 L241 66 H234 A14 14 0 0 1 220 52 V38 A14 14 0 0 1 234 24 Z" fill="${P.mint}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
          ${spark(251, 45, 11, P.surface, 0)}
          ${spark(272, 45, 7, P.ink, 10)}
        </g>
        <g id="floating-avatar" data-layer="floating-avatar" transform="rotate(-6 66 180)">
          <circle cx="66" cy="180" r="23" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M47 176 C48 160 60 155 70 158 C82 160 86 170 84 180 C76 172 62 168 52 174 Z" fill="${P.ink}"/>
          <circle cx="60" cy="182" r="2.4" fill="${P.surface}"/><circle cx="73" cy="182" r="2.4" fill="${P.surface}"/>
          <path d="M61 189c3 3 6 3 9 0" fill="none" stroke="${P.surface}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(36, 152, 7, P.accent, 10)}
          ${spark(294, 110, 7, P.accent2, -8)}
          <path d="M100 184 C108 178 116 178 122 184" fill="none" stroke="${P.accent}" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M112 192 C120 186 128 186 134 192" fill="none" stroke="${P.accent2}" stroke-width="3.4" stroke-linecap="round"/>
          <circle cx="206" cy="186" r="5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.4"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 11 ────────────────────────────────────────────────────────────── Coffee break
  {
    slug: 'coffee-break', name: 'Coffee break', width: 320, height: 220,
    desc: 'A large orange mug with a lightning bolt, curling steam, a saucer, a cookie, and a tiny take-five pill.',
    tags: ['coffee', 'break', 'mug', 'rest', 'fuel', 'cookie', 'relax'],
    defs: frameDefs,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="#FFF1E3"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="background" data-layer="background">
          <circle cx="48" cy="44" r="56" fill="${P.yellow}" opacity=".62"/>
          <circle cx="286" cy="178" r="58" fill="${P.pink}" opacity=".38"/>
          <g fill="none" stroke="${P.accent2}" stroke-width="2" stroke-dasharray="3 9" opacity=".35">
            <circle cx="160" cy="118" r="94"/>
          </g>
        </g>
        <g id="steam" data-layer="steam" fill="none" stroke-linecap="round">
          <path d="M124 66 C108 48 136 38 124 18" stroke="${P.ink}" stroke-width="4"/>
          <path d="M160 64 C142 44 172 34 158 12" stroke="${P.ink}" stroke-width="4"/>
          <path d="M196 66 C180 48 208 38 196 20" stroke="${P.ink}" stroke-width="4"/>
        </g>
        <g id="take-five-pill" data-layer="take-five-pill" transform="rotate(5 264 50)">
          <rect x="232" y="34" width="66" height="32" rx="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="3"/>
          <text x="265" y="55" text-anchor="middle" font-family="${MONO}" font-size="12" font-weight="600" fill="${P.ink}">take 5</text>
        </g>
        <g id="saucer" data-layer="saucer">
          <ellipse cx="156" cy="196" rx="102" ry="17" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
          <path d="M76 196 C104 205 208 205 236 196" fill="none" stroke="${P.ink}" stroke-width="2.2" opacity=".25" stroke-linecap="round"/>
        </g>
        <g id="mug" data-layer="mug">
          <g id="handle" data-layer="handle" fill="none" stroke-linecap="round">
            <path d="M218 104 H236 C266 104 266 156 236 156 H212" stroke="${P.ink}" stroke-width="16"/>
            <path d="M218 104 H236 C266 104 266 156 236 156 H212" stroke="${P.accent2}" stroke-width="8"/>
          </g>
          <path d="M92 84 H220 L211 178 C210 190 200 199 188 199 H124 C112 199 102 190 101 178 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M101 146 C126 158 186 158 212 146 L210 162 C184 172 128 172 102 162 Z" fill="${P.surface}" opacity=".4"/>
          <ellipse cx="156" cy="84" rx="64" ry="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.4"/>
          <ellipse cx="156" cy="86" rx="51" ry="10.5" fill="${P.ink}"/>
          <path d="M124 86 C134 81 150 81 164 82" fill="none" stroke="${P.accent2}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
          <g id="mug-bolt" data-layer="mug-bolt">
            <circle cx="156" cy="128" r="24" fill="${P.accent3}" stroke="${P.ink}" stroke-width="3.2"/>
            <path d="M160 112 L147 130 H156 L152 145 L168 124 H158 L160 112 Z" fill="${P.ink}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
          </g>
        </g>
        <g id="cookie" data-layer="cookie" transform="rotate(10 272 172)">
          <circle cx="272" cy="172" r="26" fill="${P.yellow}" stroke="${P.ink}" stroke-width="3.4"/>
          <path d="M255 158a20 20 0 0 1 10-7" fill="none" stroke="${P.surface}" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
          <g fill="${P.ink}">
            <circle cx="262" cy="163" r="3.5"/><circle cx="280" cy="162" r="3"/><circle cx="268" cy="180" r="3.5"/><circle cx="285" cy="182" r="3"/><circle cx="256" cy="176" r="2.5"/>
          </g>
        </g>
        <g id="decorations" data-layer="decorations">
          ${spark(66, 94, 8, P.accent, 8)}
          ${spark(256, 100, 8, P.accent2, -8)}
          ${spark(76, 150, 6, P.surface, 6)}
          <path d="M62 182v10M57 187h10" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      </g>
      ${frameOutline}`,
  },

  // 12 ────────────────────────────────────────────────────────────── Night owl
  {
    slug: 'night-owl', name: 'Night owl', width: 320, height: 220,
    desc: 'A wide-eyed purple owl perches on a branch with a mug beside it under a crescent moon and a three AM sky.',
    tags: ['night', 'owl', 'late', 'hack', 'all-nighter', 'moon', 'dark'],
    defs: `${frameDefs}
      <linearGradient id="night-sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#30225F"/><stop offset="1" stop-color="#17122B"/>
      </linearGradient>`,
    body: `
      <rect id="backdrop" data-layer="backdrop" x="6" y="8" width="308" height="204" rx="26" fill="url(#night-sky)"/>
      <g id="scene" data-layer="scene" clip-path="url(#frame)">
        <g id="stars" data-layer="stars">
          <g fill="${P.surface}">
            <circle cx="34" cy="68" r="2" opacity=".8"/><circle cx="58" cy="104" r="1.8" opacity=".6"/><circle cx="90" cy="50" r="2.2" opacity=".8"/>
            <circle cx="130" cy="30" r="1.8" opacity=".55"/><circle cx="176" cy="56" r="2" opacity=".7"/><circle cx="214" cy="24" r="1.6" opacity=".6"/>
            <circle cx="296" cy="54" r="2" opacity=".7"/><circle cx="282" cy="118" r="2.2" opacity=".7"/><circle cx="62" cy="148" r="1.6" opacity=".5"/>
            <circle cx="112" cy="70" r="1.5" opacity=".5"/><circle cx="236" cy="100" r="1.8" opacity=".65"/><circle cx="300" cy="150" r="1.7" opacity=".55"/>
          </g>
          ${spark(102, 88, 7, P.yellow, 8)}
          ${spark(196, 42, 6, P.accent3, -8)}
          ${spark(288, 88, 8, P.pink, 6)}
          <path d="M52 60 C64 56 74 52 86 50" fill="none" stroke="${P.yellow}" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
          ${spark(48, 62, 5, P.yellow, 0)}
        </g>
        <g id="moon" data-layer="moon">
          <path d="M246 22 A42 42 0 1 0 284 94 A33 33 0 1 1 246 22 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="236" cy="52" r="3" fill="${P.yellow}" opacity=".6"/>
        </g>
        <g id="time-pill" data-layer="time-pill" transform="rotate(-4 68 30)">
          <rect x="28" y="18" width="82" height="28" rx="14" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.8"/>
          <circle cx="44" cy="32" r="4" fill="${P.surface}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M44 30v2.5l1.8 1" fill="none" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
          <text x="54" y="36.5" font-family="${MONO}" font-size="11.5" font-weight="600" fill="${P.ink}">3:00 AM</text>
        </g>
        <g id="clouds" data-layer="clouds" fill="${P.surface}" opacity=".1">
          <path d="M20 116 C30 104 44 106 50 114 C58 102 76 104 82 116 C96 112 108 120 108 128 H14 C12 120 16 116 20 116 Z"/>
          <path d="M226 118 C236 106 250 108 256 116 C264 104 282 106 288 118 C300 114 312 122 312 130 H220 C218 122 222 118 226 118 Z"/>
        </g>
        <g id="branch" data-layer="branch" fill="none" stroke-linecap="round">
          <path d="M-4 192 C66 172 148 198 324 156" stroke="${P.ink}" stroke-width="17"/>
          <path d="M-4 188 C66 168 148 194 324 152" stroke="#4A3585" stroke-width="6"/>
          <g id="leaves" data-layer="leaves" fill="${P.accent}" stroke="${P.ink}" stroke-width="2.6">
            <path d="M34 183 C22 170 24 158 36 154 C46 164 46 176 34 183 Z"/>
            <path d="M274 166 C264 152 268 140 282 138 C290 150 288 162 274 166 Z" fill="${P.mint}"/>
            <path d="M298 158 C296 144 306 136 316 138 C316 150 310 158 298 158 Z" fill="${P.accent2}"/>
          </g>
        </g>
        <g id="owl" data-layer="owl">
          <g id="tufts" data-layer="tufts">
            <path d="M128 108 C122 92 120 80 122 70 C134 76 146 86 152 96 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M196 108 C202 92 204 80 202 70 C190 76 178 86 172 96 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
          </g>
          <g id="wings" data-layer="wings">
            <path d="M126 132 C108 142 112 168 138 180 C132 166 130 150 138 140 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M198 132 C216 142 212 168 186 180 C192 166 194 150 186 140 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
          </g>
          <g id="body" data-layer="body">
            <ellipse cx="162" cy="140" rx="42" ry="48" fill="${P.accent}" stroke="${P.ink}" stroke-width="3.4"/>
            <ellipse cx="162" cy="158" rx="25" ry="25" fill="#E9E1FF"/>
            <g id="feathers" data-layer="feathers" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round" opacity=".4">
              <path d="M154 152c2.5 3.5 5.5 3.5 8 0"/><path d="M163 152c2.5 3.5 5.5 3.5 8 0"/>
              <path d="M158 164c2.5 3.5 5.5 3.5 8 0"/>
            </g>
          </g>
          <g id="eyes" data-layer="eyes">
            <circle cx="144" cy="125" r="20" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="180" cy="125" r="20" fill="${P.surface}" stroke="${P.ink}" stroke-width="3.2"/>
            <circle cx="146" cy="126" r="10.5" fill="${P.ink}"/>
            <circle cx="178" cy="126" r="10.5" fill="${P.ink}"/>
            <circle cx="149.5" cy="122" r="3.6" fill="${P.surface}"/>
            <circle cx="181.5" cy="122" r="3.6" fill="${P.surface}"/>
            <circle cx="142" cy="131" r="1.8" fill="${P.surface}"/>
            <circle cx="174" cy="131" r="1.8" fill="${P.surface}"/>
          </g>
          <g id="beak" data-layer="beak">
            <path d="M155 138 H169 L162 150 Z" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
          </g>
          <g id="feet" data-layer="feet" fill="none" stroke="${P.ink}" stroke-width="3.6" stroke-linecap="round">
            <path d="M150 181v9M150 188l-6 5M150 188l6 5"/>
            <path d="M174 181v9M174 188l-6 5M174 188l6 5"/>
          </g>
        </g>
        <g id="branch-mug" data-layer="branch-mug" transform="rotate(-4 228 174)">
          <rect x="216" y="160" width="24" height="24" rx="5" fill="${P.accent2}" stroke="${P.ink}" stroke-width="2.8"/>
          <path d="M240 167h4a7 7 0 0 1 0 14h-4" fill="none" stroke="${P.ink}" stroke-width="3.4"/>
          <path d="M223 153c-2.5-3.5 2.5-4.5 0-8M233 153c-2.5-3.5 2.5-4.5 0-8" fill="none" stroke="${P.surface}" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
        </g>
        <g id="foreground-dots" data-layer="foreground-dots" fill="${P.surface}" opacity=".22">
          <circle cx="20" cy="202" r="2"/><circle cx="40" cy="204" r="1.6"/><circle cx="300" cy="198" r="2"/><circle cx="282" cy="202" r="1.5"/>
        </g>
      </g>
      <rect id="frame-outline" data-layer="frame-outline" x="6" y="8" width="308" height="204" rx="26" fill="none" stroke="#0D0A1A" stroke-width="2.5"/>`,
  },
];
