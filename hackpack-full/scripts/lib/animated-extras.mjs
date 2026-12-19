// Hackpack — extra animated SVGs: loaders/spinners and animated text effects.
// Text effects cover A–Z, 0–9, and common symbols.

import { P } from './palette.mjs';

const COLORS = [P.accent, P.accent2, P.accent3, P.pink, P.yellow, P.mint, P.lilac, P.sky];
const colorAt = (i) => COLORS[i % COLORS.length];

function backdrop(color) {
  return `<g id="backdrop" data-layer="backdrop"><rect x="10" y="10" width="180" height="180" rx="44" fill="${color}" opacity=".22"/><rect x="19" y="19" width="162" height="162" rx="36" fill="none" stroke="${P.ink}" stroke-width="2.5" stroke-dasharray="3 9" opacity=".28"/></g>`;
}

const loaders = [];
const loaderDefs = [
  { name: 'Spinner ring', body: (c) => `${backdrop(c)}
      <g id="ring" data-layer="ring">
        <circle cx="100" cy="100" r="58" fill="none" stroke="${P.surface}" stroke-width="16"/>
        <g><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="1s" repeatCount="indefinite"/>
          <circle cx="100" cy="100" r="58" fill="none" stroke="${P.accent}" stroke-width="16" stroke-linecap="round" stroke-dasharray="90 275"/></g>
        <circle cx="100" cy="100" r="34" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>
      </g>` },
  { name: 'Dots bounce', body: (c) => `${backdrop(c)}
      <g id="dots" data-layer="dots" fill="${P.accent}">
        <circle cx="60" cy="100" r="12"><animate attributeName="cy" values="100;70;100" dur="0.9s" repeatCount="indefinite" begin="0s"/></circle>
        <circle cx="100" cy="100" r="12"><animate attributeName="cy" values="100;70;100" dur="0.9s" repeatCount="indefinite" begin="0.15s"/></circle>
        <circle cx="140" cy="100" r="12"><animate attributeName="cy" values="100;70;100" dur="0.9s" repeatCount="indefinite" begin="0.3s"/></circle>
      </g>` },
  { name: 'Bars wave', body: (c) => `${backdrop(c)}
      <g id="bars" data-layer="bars">
        <rect x="44" y="80" width="14" height="60" rx="7" fill="${P.accent}"><animate attributeName="height" values="60;20;60" dur="1s" repeatCount="indefinite" begin="0s"/><animate attributeName="y" values="80;100;80" dur="1s" repeatCount="indefinite" begin="0s"/></rect>
        <rect x="72" y="80" width="14" height="60" rx="7" fill="${P.accent2}"><animate attributeName="height" values="60;20;60" dur="1s" repeatCount="indefinite" begin="0.1s"/><animate attributeName="y" values="80;100;80" dur="1s" repeatCount="indefinite" begin="0.1s"/></rect>
        <rect x="100" y="80" width="14" height="60" rx="7" fill="${P.accent3}"><animate attributeName="height" values="60;20;60" dur="1s" repeatCount="indefinite" begin="0.2s"/><animate attributeName="y" values="80;100;80" dur="1s" repeatCount="indefinite" begin="0.2s"/></rect>
        <rect x="128" y="80" width="14" height="60" rx="7" fill="${P.pink}"><animate attributeName="height" values="60;20;60" dur="1s" repeatCount="indefinite" begin="0.3s"/><animate attributeName="y" values="80;100;80" dur="1s" repeatCount="indefinite" begin="0.3s"/></rect>
        <rect x="156" y="80" width="14" height="60" rx="7" fill="${P.yellow}"><animate attributeName="height" values="60;20;60" dur="1s" repeatCount="indefinite" begin="0.4s"/><animate attributeName="y" values="80;100;80" dur="1s" repeatCount="indefinite" begin="0.4s"/></rect>
      </g>` },
  { name: 'Pulse circle', body: (c) => `${backdrop(c)}
      <g id="pulse" data-layer="pulse">
        <circle cx="100" cy="100" r="30" fill="${P.accent}" stroke="${P.ink}" stroke-width="5">
          <animate attributeName="r" values="30;58;30" dur="1.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="100" cy="100" r="16" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>
      </g>` },
  { name: 'Orbit loader', body: (c) => `${backdrop(c)}
      <g id="orbit" data-layer="orbit">
        <circle cx="100" cy="100" r="56" fill="none" stroke="${P.ink}" stroke-width="3" stroke-dasharray="4 10" opacity=".4"/>
        <g><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="1.4s" repeatCount="indefinite"/>
          <circle cx="156" cy="100" r="12" fill="${P.accent3}" stroke="${P.ink}" stroke-width="4"/></g>
        <g><animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="2.2s" repeatCount="indefinite"/>
          <circle cx="44" cy="100" r="8" fill="${P.pink}" stroke="${P.ink}" stroke-width="4"/></g>
      </g>` },
  { name: 'Typing cursor', body: (c) => `${backdrop(c)}
      <g id="text" data-layer="text">
        <text x="40" y="130" font-family="'JetBrains Mono', monospace" font-size="48" font-weight="600" fill="${P.ink}">loading</text>
        <rect x="178" y="92" width="6" height="46" fill="${P.accent}">
          <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
        </rect>
      </g>` },
  { name: 'Progress sweep', body: (c) => `${backdrop(c)}
      <g id="track" data-layer="track"><rect x="30" y="92" width="140" height="16" rx="8" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/></g>
      <g id="fill" data-layer="fill">
        <rect x="30" y="92" width="40" height="16" rx="8" fill="${P.accent}">
          <animate attributeName="width" values="0;140;0" dur="2s" repeatCount="indefinite"/>
        </rect>
      </g>` },
  { name: 'Hourglass', body: (c) => `${backdrop(c)}
      <g id="glass" data-layer="glass">
        <path d="M60 46h80M60 154h80" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
        <path d="M66 46c0 34 34 40 34 54s-34 20-34 54M134 46c0 34-34 40-34 54s34 20 34 54" fill="none" stroke="${P.ink}" stroke-width="5"/>
      </g>
      <g id="sand" data-layer="sand">
        <polygon points="74,60 126,60 100,96" fill="${P.yellow}">
          <animate attributeName="points" values="74,60 126,60 100,96;74,60 126,60 100,62;74,60 126,60 100,96" dur="2s" repeatCount="indefinite"/>
        </polygon>
      </g>` },
  { name: 'Spinner dots ring', body: (c) => `${backdrop(c)}
      <g id="dots" data-layer="dots">
        ${Array.from({length:8},(_,k)=>`<circle cx="${100+52*Math.cos(k*Math.PI/4)}" cy="${100+52*Math.sin(k*Math.PI/4)}" r="7" fill="${colorAt(k)}"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" begin="${(k*0.15).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('')}
      </g>` },
  { name: 'Flip square', body: (c) => `${backdrop(c)}
      <g id="square" data-layer="square" transform="translate(100 100)">
        <g><animateTransform attributeName="transform" type="rotate" values="0;180;360" dur="1.8s" repeatCount="indefinite"/>
          <rect x="-40" y="-40" width="80" height="80" rx="12" fill="${P.accent}" stroke="${P.ink}" stroke-width="5"/>
        </g>
      </g>` },
  { name: 'Bouncing ball', body: (c) => `${backdrop(c)}
      <g id="ball" data-layer="ball">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -60;0 0" dur="1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.45;1" keySplines=".3 0 .7 1;.4 0 .6 1"/>
        <circle cx="100" cy="120" r="26" fill="${P.accent2}" stroke="${P.ink}" stroke-width="5"/>
      </g>
      <g id="shadow" data-layer="shadow"><ellipse cx="100" cy="172" rx="24" ry="6" fill="${P.ink}" opacity=".16"><animate attributeName="rx" values="24;14;24" dur="1s" repeatCount="indefinite"/></ellipse></g>` },
  { name: 'Radar sweep', body: (c) => `${backdrop(c)}
      <g id="radar" data-layer="radar">
        <circle cx="100" cy="100" r="60" fill="${P.surface}" stroke="${P.ink}" stroke-width="4"/>
        <g><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="2s" repeatCount="indefinite"/>
          <path d="M100 100 L160 100 A60 60 0 0 0 100 40 Z" fill="${P.accent}" opacity=".55"/></g>
        <circle cx="100" cy="100" r="6" fill="${P.accent2}" stroke="${P.ink}" stroke-width="3"/>
      </g>` },
];

for (let i = 0; i < loaderDefs.length; i++) {
  const d = loaderDefs[i];
  loaders.push({
    slug: `loader-x-${String(i + 1).padStart(2, '0')}`,
    name: d.name,
    width: 200,
    height: 200,
    desc: `An animated ${d.name.toLowerCase()} loader that loops forever without JavaScript.`,
    tags: ['loader', 'spinner', 'animated', 'loading'],
    subcategory: 'Loaders & spinners',
    body: d.body(COLORS[i % COLORS.length]),
  });
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@.,!?+-*/%&=()[]{}<>$'.split('');
const textEffects = chars.map((ch, i) => {
  const color = colorAt(i);
  const safe = ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch === '&' ? '&amp;' : ch;
  const kind = i % 5;
  let anim = '';
  if (kind === 0) anim = `<animateTransform attributeName="transform" type="scale" values="1;1.18;1" dur="1.6s" repeatCount="indefinite" additive="sum"/>`;
  else if (kind === 1) anim = `<animate attributeName="opacity" values="1;.35;1" dur="1.4s" repeatCount="indefinite"/>`;
  else if (kind === 2) anim = `<animateTransform attributeName="transform" type="rotate" values="-8 100 100;8 100 100;-8 100 100" dur="1.8s" repeatCount="indefinite"/>`;
  else if (kind === 3) anim = `<animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur="1.5s" repeatCount="indefinite"/>`;
  else anim = `<animate attributeName="fill" values="${color};${P.accent2};${color}" dur="2s" repeatCount="indefinite"/>`;
  return {
    slug: `text-char-${String(i + 1).padStart(2, '0')}`,
    name: `Animated “${ch}”`,
    width: 200,
    height: 200,
    desc: `An animated text effect for the character “${ch}”, looping forever without JavaScript.`,
    tags: ['text', 'letter', 'character', 'animated', 'typography'],
    subcategory: 'Text effects',
    body: `${backdrop(color)}
      <g id="char" data-layer="char" transform="translate(100 100)">
        ${anim}
        <text x="0" y="46" text-anchor="middle" font-family="'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif" font-size="150" font-weight="800" fill="${color}" stroke="${P.ink}" stroke-width="4" paint-order="stroke">${safe}</text>
      </g>
      <g id="sparkles" data-layer="sparkles">
        <circle cx="40" cy="50" r="5" fill="${P.accent3}"><animate attributeName="opacity" values=".2;1;.2" dur="1.6s" repeatCount="indefinite"/></circle>
        <circle cx="160" cy="150" r="4" fill="${P.pink}"><animate attributeName="opacity" values="1;.2;1" dur="1.8s" repeatCount="indefinite"/></circle>
      </g>`,
  };
});

export const animatedExtras = [...loaders, ...textEffects];
