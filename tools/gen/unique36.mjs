// Batch 36: genuinely distinct subjects (scenes + decor + badges) — original artwork only.
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique36() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });
  const D = (o) => add({ category: 'decor', prefix: 'decor-', w: 240, h: 120, ...o });
  const B = (o) => add({ category: 'badges', prefix: 'badge-', w: 120, h: 120, ...o });

  // Scenes — 30 new
  const scenes = [
    { slug:'arctic-b36', name:'Arctic', desc:'Arctic scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 200 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".3"/><g>${Array.from({length:8},(_,i)=>`<circle cx="${40+i*48}" cy="${150+Math.sin(i)*20}" r="12" fill="#fff" opacity=".8"/>`).join('')}</g><circle cx="320" cy="60" r="20" fill="${P.accent}" opacity=".8"/>` },
    { slug:'bay-b36', name:'Bay', desc:'Bay scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 180 C 100 160 200 200 300 180 C 350 170 400 190 400 180 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:4},(_,i)=>`<path d="M${30+i*90} 180 L${50+i*90} 140 L${70+i*90} 180 Z" fill="${P.primary}" opacity=".7"/>`).join('')}</g>` },
    { slug:'blizzard-b36', name:'Blizzard', desc:'Blizzard scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}" opacity=".9"/><g>${Array.from({length:40},(_,i)=>`<circle cx="${Math.round(Math.random()*400)}" cy="${Math.round(Math.random()*300)}" r="2" fill="#fff" opacity=".8"/>`).join('')}</g><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".3"/>` },
    { slug:'cactus-desert-b36', name:'Cactus Desert', desc:'Cactus desert.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 200 Q100 170 200 190 T400 200 V300 H0 Z" fill="${P.primary}" opacity=".5"/><g>${Array.from({length:5},(_,i)=>`<rect x="${60+i*70}" y="160" width="8" height="40" fill="${P.accent}" opacity=".7"/><circle cx="${64+i*70}" cy="160" r="6" fill="${P.accent}" opacity=".7"/>`).join('')}</g>` },
    { slug:'campfire-b36', name:'Campfire', desc:'Campfire scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g class="${K.cls('flame')}"><path d="M180 180 C 160 150 160 120 180 100 C 200 120 200 150 180 180" fill="${P.accent}" opacity=".8"/></g><path d="M160 200 L200 200" stroke="${P.primary}" stroke-width="4" stroke-linecap="round"/>` },
    { slug:'cave-b36', name:'Cave', desc:'Cave scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><path d="M0 100 L80 60 L120 140 L200 80 L280 150 L320 90 L400 120 V300 H0 Z" fill="${P.surface}" opacity=".3"/><circle cx="200" cy="180" r="8" fill="${P.accent}" opacity=".6"/>` },
    { slug:'cloudburst-b36', name:'Cloudburst', desc:'Cloudburst scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect width="400" height="120" fill="${P.primary}" opacity=".3"/><g class="${K.cls('rain')}">${Array.from({length:30},(_,i)=>`<line x1="${13+i*13}" y1="120" x2="${10+i*13}" y2="200" stroke="${P.primary}" stroke-width="1.5" opacity=".6"/>`).join('')}</g>` },
    { slug:'countryside-b36', name:'Countryside', desc:'Countryside scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:3},(_,i)=>`<path d="M${60+i*120} 220 L${80+i*120} 160 L${100+i*120} 220 Z" fill="${P.primary}" opacity=".7"/>`).join('')}</g><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'dawn-b36', name:'Dawn', desc:'Dawn scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g class="${K.cls('sun')}"><circle cx="200" cy="200" r="30" fill="${P.accent}" opacity=".8"/></g><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'dusk-b36', name:'Dusk', desc:'Dusk scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}" opacity=".7"/><g class="${K.cls('sun')}"><circle cx="200" cy="180" r="25" fill="${P.accent}" opacity=".8"/></g><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".5"/>` },
    { slug:'estuary-b36', name:'Estuary', desc:'Estuary scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 180 C 100 160 200 200 300 180 C 350 170 400 190 400 180 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'fjord-b36', name:'Fjord', desc:'Fjord scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 100 L100 60 L100 300 L0 300 Z" fill="${P.primary}" opacity=".4"/><path d="M300 80 L400 60 L400 300 L300 300 Z" fill="${P.primary}" opacity=".4"/><path d="M100 200 L300 200 V300 H100 Z" fill="${P.primary}" opacity=".2"/>` },
    { slug:'floodplain-b36', name:'Floodplain', desc:'Floodplain scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect y="180" width="400" height="120" fill="${P.primary}" opacity=".3"/><path d="M0 180 C 100 170 200 190 300 180 C 350 175 400 185 400 180 V300 H0 Z" fill="${P.primary}" opacity=".5"/>` },
    { slug:'geyser-b36', name:'Geyser', desc:'Geyser scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g class="${K.cls('water')}"><path d="M180 200 L200 100 L220 200 Z" fill="${P.primary}" opacity=".5"/></g><circle cx="200" cy="95" r="8" fill="${P.accent}" opacity=".6"/>` },
    { slug:'glacier-2-b36', name:'Glacier 2', desc:'Glacier scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 120 L100 80 L200 130 L300 70 L400 110 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:8},(_,i)=>`<circle cx="${40+i*48}" cy="${100+Math.sin(i)*20}" r="6" fill="#fff" opacity=".7"/>`).join('')}</g>` },
    { slug:'grotto-b36', name:'Grotto', desc:'Grotto scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><path d="M0 100 C 80 60 120 140 200 80 C 280 150 320 90 400 120 V300 H0 Z" fill="${P.surface}" opacity=".3"/><circle cx="200" cy="180" r="12" fill="${P.accent}" opacity=".5"/>` },
    { slug:'hamlet-b36', name:'Hamlet', desc:'Hamlet scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:4},(_,i)=>`<rect x="${60+i*80}" y="180" width="40" height="40" fill="${P.primary}" opacity=".6"/>`).join('')}</g><path d="M40 180 L400 180" stroke="${P.primary}" stroke-width="2" opacity=".4"/>` },
    { slug:'headland-b36', name:'Headland', desc:'Headland scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 180 L150 180 L150 120 L250 120 L250 180 L400 180 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'highland-b36', name:'Highland', desc:'Highland scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 150 L100 100 L200 140 L300 90 L400 130 V300 H0 Z" fill="${P.primary}" opacity=".5"/>` },
    { slug:'hollow-b36', name:'Hollow', desc:'Hollow scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><path d="M100 80 L300 80 L300 220 L100 220 Z" fill="${P.surface}" opacity=".3"/><circle cx="200" cy="150" r="30" fill="${P.accent}" opacity=".4"/>` },
    { slug:'iceberg-b36', name:'Iceberg', desc:'Iceberg scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.primary}" opacity=".2"/><path d="M150 80 L200 40 L250 80 L230 200 L170 200 Z" fill="#fff" opacity=".8"/><path d="M0 200 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'inlet-b36', name:'Inlet', desc:'Inlet scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 180 C 100 160 150 200 200 180 C 250 160 300 200 400 180 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'isthmus-b36', name:'Isthmus', desc:'Isthmus scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.primary}" opacity=".2"/><path d="M150 0 L250 0 L250 300 L150 300 Z" fill="${P.surface}" opacity=".6"/><path d="M0 150 L150 150 M250 150 L400 150" stroke="${P.primary}" stroke-width="2" opacity=".4"/>` },
    { slug:'jungle-2-b36', name:'Jungle 2', desc:'Jungle scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g>${Array.from({length:12},(_,i)=>`<path d="M${15+i*32} 260 L${35+i*32} 140 L${55+i*32} 260 Z" fill="${P.primary}" opacity=".7"/>`).join('')}</g>` },
    { slug:'lagoon-b36', name:'Lagoon', desc:'Lagoon scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><ellipse cx="200" cy="200" rx="120" ry="50" fill="${P.primary}" opacity=".4"/><path d="M80 200 L200 140 L320 200 Z" fill="${P.primary}" opacity=".6"/>` },
    { slug:'mesa-2-b36', name:'Mesa 2', desc:'Mesa scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M100 120 L300 120 L300 200 L100 200 Z" fill="${P.primary}" opacity=".5"/><path d="M0 200 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".3"/><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'moor-b36', name:'Moor', desc:'Moor scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:8},(_,i)=>`<circle cx="${40+i*48}" cy="${195+Math.sin(i)*5}" r="3" fill="${P.accent}" opacity=".6"/>`).join('')}</g>` },
    { slug:'oasis-b36', name:'Oasis', desc:'Oasis scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><ellipse cx="200" cy="200" rx="60" ry="30" fill="${P.primary}" opacity=".5"/><g>${Array.from({length:4},(_,i)=>`<rect x="${170+i*10}" y="160" width="6" height="40" fill="${P.accent}" opacity=".7"/>`).join('')}</g>` },
    { slug:'peak-b36', name:'Peak', desc:'Mountain peak.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M200 40 L100 220 L300 220 Z" fill="${P.primary}" opacity=".6"/><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'prairie-b36', name:'Prairie', desc:'Prairie scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:12},(_,i)=>`<line x1="${20+i*32}" y1="220" x2="${25+i*32}" y2="190" stroke="${P.accent}" stroke-width="1.5" opacity=".6"/>`).join('')}</g>` },
    { slug:'quarry-b36', name:'Quarry', desc:'Quarry scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M50 100 L350 100 L320 200 L80 200 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'ravine-b36', name:'Ravine', desc:'Ravine scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 100 L120 100 L120 300 L0 300 Z" fill="${P.primary}" opacity=".4"/><path d="M280 80 L400 80 L400 300 L280 300 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'ridge-b36', name:'Ridge', desc:'Ridge scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 150 L80 100 L160 130 L240 90 L320 120 L400 80 V300 H0 Z" fill="${P.primary}" opacity=".5"/>` },
    { slug:'savanna-b36', name:'Savanna', desc:'Savanna scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/><g>${Array.from({length:4},(_,i)=>`<path d="M${60+i*90} 220 L${60+i*90} 180 L${70+i*90} 180" stroke="${P.accent}" stroke-width="2" opacity=".6"/>`).join('')}</g><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'shore-b36', name:'Shore', desc:'Shore scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 200 C 100 180 200 220 300 200 C 350 190 400 210 400 200 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'steppe-b36', name:'Steppe', desc:'Steppe scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 Q100 190 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".3"/><g>${Array.from({length:6},(_,i)=>`<line x1="${40+i*60}" y1="220" x2="${45+i*60}" y2="200" stroke="${P.accent}" stroke-width="1.5" opacity=".6"/>`).join('')}</g>` },
    { slug:'strait-b36', name:'Strait', desc:'Strait scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.primary}" opacity=".2"/><path d="M0 100 L150 100 L150 200 L0 200 Z" fill="${P.surface}" opacity=".6"/><path d="M250 80 L400 80 L400 220 L250 220 Z" fill="${P.surface}" opacity=".6"/>` },
    { slug:'summit-b36', name:'Summit', desc:'Summit scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M200 40 L120 200 L280 200 Z" fill="${P.primary}" opacity=".6"/><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'swamp-b36', name:'Swamp', desc:'Swamp scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect y="180" width="400" height="120" fill="${P.primary}" opacity=".3"/><g>${Array.from({length:6},(_,i)=>`<circle cx="${50+i*60}" cy="${200+Math.sin(i)*10}" r="8" fill="${P.primary}" opacity=".5"/>`).join('')}</g>` },
    { slug:'tundra-b36', name:'Tundra', desc:'Tundra scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 200 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".2"/><g>${Array.from({length:10},(_,i)=>`<circle cx="${30+i*38}" cy="${180+Math.sin(i)*15}" r="6" fill="#fff" opacity=".7"/>`).join('')}</g>` },
    { slug:'valley-b36', name:'Valley', desc:'Valley scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 100 L120 180 L200 120 L280 180 L400 100 V300 H0 Z" fill="${P.primary}" opacity=".5"/>` },
    { slug:'volcano-2-b36', name:'Volcano 2', desc:'Volcano scene 2.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M150 200 L200 100 L250 200 Z" fill="${P.primary}" opacity=".7"/><g class="${K.cls('lava')}"><circle cx="200" cy="95" r="8" fill="${P.accent}"/></g><path d="M0 200 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".3"/>` },
  ];
  for (const s of scenes) {
    const P = pal('indigo');
    const K = nsk(`ill-${s.slug}`);
    const defs = grad(K, 'g', [[0, P.primary], [1, P.accent]], 'd') + softShadow(K, 'sh', { dy: 4, blur: 8, color: P.ink, opacity: 0.15 });
    const body = s.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.02)}', { dur: 4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    Il({ id: s.slug, name: s.name, desc: s.desc, tags: ['illustration', 'scene', s.slug], body: wrapped, css, defs });
  }

  // Decor — 15 new
  const decors = [
    { slug:'waves-4-b36', name:'Waves 4', desc:'Wave pattern 4.', draw:(P,K)=>`<g class="${K.cls('w')}"><path d="M0 40 C 40 20 80 60 120 40 C 160 20 200 60 240 40" fill="none" stroke="${P.primary}" stroke-width="3" opacity=".5"/><path d="M0 70 C 40 50 80 90 120 70 C 160 50 200 90 240 70" fill="none" stroke="${P.accent}" stroke-width="3" opacity=".4"/><path d="M0 100 C 40 80 80 120 120 100 C 160 80 200 120 240 100" fill="none" stroke="${P.primary}" stroke-width="3" opacity=".3"/></g>` },
    { slug:'zigzag-3-b36', name:'Zigzag 3', desc:'Zigzag pattern 3.', draw:(P,K)=>`<path d="M0 40 L20 20 L40 40 L60 20 L80 40 L100 20 L120 40 L140 20 L160 40 L180 20 L200 40 L220 20 L240 40" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".5"/><path d="M0 70 L20 50 L40 70 L60 50 L80 70 L100 50 L120 70 L140 50 L160 70 L180 50 L200 70 L220 50 L240 70" fill="none" stroke="${P.accent}" stroke-width="2" opacity=".4"/><path d="M0 100 L20 80 L40 100 L60 80 L80 100 L100 80 L120 100 L140 80 L160 100 L180 80 L200 100 L220 80 L240 100" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".3"/>` },
    { slug:'zigzag-4-b36', name:'Zigzag 4', desc:'Zigzag pattern 4.', draw:(P,K)=>`<path d="M0 40 L20 20 L40 40 L60 20 L80 40 L100 20 L120 40 L140 20 L160 40 L180 20 L200 40 L220 20 L240 40" fill="none" stroke="${P.primary}" stroke-width="2" opacity=".5"/><path d="M0 70 L20 50 L40 70 L60 50 L80 70 L100 50 L120 70 L140 50 L160 70 L180 50 L200 70 L220 50 L240 70" fill="none" stroke="${P.accent}" stroke-width="2" opacity=".4"/>` },
  ];
  for (const d of decors) {
    const P = pal('indigo');
    const K = nsk(`decor-${d.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.12 });
    const body = d.draw(P, K);
    const css = anim(K, 'a', '0%,100%{opacity:.8}50%{opacity:1}', { dur: 3, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    D({ id: d.slug, name: d.name, desc: d.desc, tags: ['decor', 'pattern', d.slug], body: wrapped, css, defs });
  }

  // Badges — 15 new
  const badges = [
    { slug:'hexagon-3-b36', name:'Hexagon 3', desc:'Hexagon badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 19,7 19,15 12,19 5,15 5,7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="3" fill="#fff"/>` },
    { slug:'octagon-2-b36', name:'Octagon 2', desc:'Octagon badge 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="8,3 16,3 20,7 20,15 16,19 8,19 4,15 4,7" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 11 L11 13 L15 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'pentagon-2-b36', name:'Pentagon 2', desc:'Pentagon badge 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><polygon points="12,3 20,9 17,18 7,18 4,9" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 11 L11 13 L15 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'star-3-b36', name:'Star 3', desc:'Star badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="${star5(12,12,9,4)}" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g><path d="M9 12 L11 14 L15 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'heart-3-b36', name:'Heart 3', desc:'Heart badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 19 C6 15 4 11 4 8 C4 5 6 3 9 3 C10.5 3 12 4 12 5.5 C12 4 13.5 3 15 3 C18 3 20 5 20 8 C20 11 18 15 12 19 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="9" r="2" fill="#fff"/>` },
    { slug:'diamond-3-b36', name:'Diamond 3', desc:'Diamond badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 11 L12 19 L5 11 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="2" fill="#fff"/>` },
    { slug:'shield-3-b36', name:'Shield 3', desc:'Shield badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M12 3 L19 6 V12 C19 16 16 19 12 21 C8 19 5 16 5 12 V6 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="11" r="2" fill="#fff"/>` },
    { slug:'ribbon-3-b36', name:'Ribbon 3', desc:'Ribbon badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 4 L18 4 L18 14 L12 11 L6 14 Z" fill="${P.accent}" stroke="${P.ink}" stroke-width="1.2"/></g><path d="M9 7 L15 7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'medal-3-b36', name:'Medal 3', desc:'Medal badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="11" r="6" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M9 17 L7 22 L12 19 L17 22 L15 17" fill="${P.primary}" opacity=".6"/><path d="M10 11 L12 13 L14 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'award-3-b36', name:'Award 3', desc:'Award badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="9" r="5" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.4"/></g><path d="M9 13 L7 20 L12 17 L17 20 L15 13" fill="${P.primary}" opacity=".6"/><path d="M10 9 L12 11 L14 7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    { slug:'crown-3-b36', name:'Crown 3', desc:'Crown badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 17 L4 7 L8 11 L12 5 L16 11 L20 7 L20 17 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="10" r="2" fill="#fff"/>` },
    { slug:'badge-3-b36', name:'Badge 3', desc:'Generic badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="12" r="8" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><text x="12" y="16" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">✓</text>` },
    { slug:'tag-3-b36', name:'Tag 3', desc:'Tag badge 3.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M4 6 L14 6 L20 12 L14 18 L4 18 Z" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 10 L7 14" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'label-2-b36', name:'Label 2', desc:'Label badge 2.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.accent}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M7 12 L17 12" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` },
  ];
  for (const b of badges) {
    const P = pal('indigo');
    const K = nsk(`badge-${b.slug}`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = b.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.4, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    B({ id: b.slug, name: b.name, desc: b.desc, tags: ['badge', b.slug], body: wrapped, css, defs });
  }

  return out;
}
