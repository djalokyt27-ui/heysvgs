// Builds all character mascot items.
import { makeSvg, pal, nsk, TOKEN_KEYS } from '../lib/core.mjs';
import { CHARACTERS_A } from './characters-a.mjs';
import { CHARACTERS_B } from './characters-b.mjs';

export function buildCharacters() {
  const items = [];
  for (const arch of [...CHARACTERS_A, ...CHARACTERS_B]) {
    for (const variant of arch.variants) {
      const id = `char-${arch.slug}-${variant.name}`;
      const P = pal(variant.pal, variant.colors || {});
      const K = nsk(id);
      const { body, css } = arch.draw(P, K, variant.opts || {});
      const title = `${arch.name} — ${variant.label}`;
      const desc = `Animated mascot: ${arch.desc}.`;
      const svg = makeSvg({
        id, category: 'characters', w: 240, h: 240, title, desc, body, css, tokens: TOKEN_KEYS,
      });
      items.push({
        id, category: 'characters', file: `characters/${id}.svg`,
        name: `${arch.name} ${variant.label}`, title, desc,
        tags: [...arch.tags, variant.name, 'animated', 'character'],
        tokens: [...TOKEN_KEYS], animated: true, w: 240, h: 240, svg,
      });
    }
  }
  return items;
}
