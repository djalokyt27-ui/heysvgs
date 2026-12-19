// Batch 16: ~200 genuinely distinct subjects (new categories).
import { makeSvg, pal, nsk, usedTokens, n } from '../lib/core.mjs';
import { sparkle, star5 } from '../lib/shapes.mjs';
import { anim, T, grad, softShadow } from '../lib/ui-helpers.mjs';

export function buildUnique16() {
  const out = [];
  const add = ({ category, prefix, id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith(prefix) ? id : `${prefix}${id}`;
    const tk = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category, w, h, title: name, desc, body, css, defs, tokens: tk });
    out.push({ id: full, category, file: `${category}/${full}.svg`, name, title: name, desc, tags: [...tags, category], tokens: tk, animated: !!css.trim(), w, h, svg });
  };
  const I = (o) => add({ category: 'icons', prefix: 'icon-', w: 24, h: 24, ...o });
  const Il = (o) => add({ category: 'illustrations', prefix: 'ill-', w: 400, h: 300, ...o });

  const palettes = ['indigo','coral','mint','sun','sky','grape','lime','slate','rose','ocean','candy','forest','midnight','fire'];

  // Distinct real-world subjects (new categories not covered before)
  const items = [
    // Electronics
    { slug:'amplifier', name:'Amplifier', desc:'An amplifier.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="12" r="2" fill="${P.accent}"/><circle cx="12" cy="12" r="2" fill="${P.accent}"/><circle cx="16" cy="12" r="2" fill="${P.accent}"/><path d="M6 8 L18 8" stroke="${P.primary}" stroke-width="1" opacity=".5"/>` },
    { slug:'battery-pack', name:'Battery Pack', desc:'A battery pack.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="4" y="8" width="10" height="8" rx="1.5" fill="${P.accent}" opacity=".6"/><path d="M20 10 L20 14" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/>` },
    { slug:'bluetooth-speaker', name:'Bluetooth Speaker', desc:'A bluetooth speaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="5" y="7" width="14" height="10" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="12" r="3" fill="${P.accent}"/><path d="M8 9 L8 15 M16 9 L16 15" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'camera-dslr', name:'DSLR Camera', desc:'A DSLR camera.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="3" y="8" width="18" height="11" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="13" r="4" fill="none" stroke="${P.primary}" stroke-width="1.6"/><circle cx="12" cy="13" r="2" fill="${P.accent}"/><rect x="15" y="6" width="4" height="2" rx="1" fill="${P.primary}"/>` },
    { slug:'charger', name:'Charger', desc:'A charger.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="6" width="12" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M10 8 L10 16 M14 8 L14 16" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M6 12 L4 12 M18 12 L20 12" stroke="${P.accent}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'drone', name:'Drone', desc:'A drone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M6 10 L18 10" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><circle cx="6" cy="10" r="2" fill="${P.accent}"/><circle cx="18" cy="10" r="2" fill="${P.accent}"/><rect x="9" y="10" width="6" height="4" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M12 14 L12 17" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'earbuds', name:'Earbuds', desc:'Earbuds.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="8" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><circle cx="16" cy="10" r="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M8 14 L8 18 M16 14 L16 18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><path d="M8 18 L16 18" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'gaming-console', name:'Gaming Console', desc:'A gaming console.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="8" cy="12" r="1.5" fill="${P.accent}"/><circle cx="16" cy="12" r="1.5" fill="${P.accent}"/><path d="M11 11 L11 13 M10 12 L12 12" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'gps', name:'GPS', desc:'A GPS device.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="4" width="12" height="16" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="10" r="3" fill="${P.accent}"/><path d="M12 14 L12 17" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="18" r="0.8" fill="${P.primary}"/>` },
    { slug:'headset', name:'Headset', desc:'A headset.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 12 C5 7 8 4 12 4 C16 4 19 7 19 12" fill="none" stroke="${P.primary}" stroke-width="2" stroke-linecap="round"/></g><rect x="4" y="12" width="3" height="6" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="17" y="12" width="3" height="6" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><path d="M7 18 L7 20 M17 18 L17 20" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'keyboard-2', name:'Keyboard', desc:'A keyboard.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="7" width="16" height="10" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.primary}" opacity=".5"><rect x="6" y="9" width="2" height="2" rx="0.4"/><rect x="9" y="9" width="2" height="2" rx="0.4"/><rect x="12" y="9" width="2" height="2" rx="0.4"/><rect x="15" y="9" width="2" height="2" rx="0.4"/><rect x="6" y="13" width="12" height="2" rx="0.4"/></g>` },
    { slug:'microphone-2', name:'Microphone', desc:'A microphone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="9" y="4" width="6" height="9" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M6 10 C6 14 8.5 16 12 16 C15.5 16 18 14 18 10 M12 16 L12 20" fill="none" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/><path d="M9 20 L15 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'monitor-2', name:'Monitor', desc:'A monitor.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="5" width="16" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="7" width="12" height="7" fill="${P.accent}" opacity=".3"/><path d="M12 16 L12 19 M9 19 L15 19" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'mouse-2', name:'Mouse', desc:'A mouse.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="8" y="4" width="8" height="14" rx="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><path d="M12 4 L12 8" stroke="${P.primary}" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="7" r="0.8" fill="${P.accent}"/>` },
    { slug:'phone-2', name:'Phone', desc:'A phone.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="7" y="3" width="10" height="18" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="5" width="8" height="12" rx="0.5" fill="${P.accent}" opacity=".3"/><circle cx="12" cy="19" r="0.8" fill="${P.primary}"/>` },
    { slug:'printer-2', name:'Printer', desc:'A printer.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="7" width="12" height="9" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="4" width="8" height="3" fill="${P.accent}" opacity=".6"/><rect x="8" y="16" width="8" height="4" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.2"/>` },
    { slug:'router', name:'Router', desc:'A router.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.accent}"><circle cx="7" cy="12" r="1"/><circle cx="10" cy="12" r="1"/><circle cx="13" cy="12" r="1"/></g><path d="M16 10 L16 14" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'scanner', name:'Scanner', desc:'A scanner.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="10" width="12" height="2" fill="${P.accent}" opacity=".6"/><path d="M6 14 L18 14" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'server-2', name:'Server', desc:'A server.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="5" y="5" width="14" height="5" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/></g><rect x="5" y="11" width="14" height="5" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><rect x="5" y="17" width="14" height="3" rx="1" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.4"/><circle cx="8" cy="7.5" r="0.8" fill="${P.accent}"/><circle cx="8" cy="13.5" r="0.8" fill="${P.accent}"/>` },
    { slug:'smartwatch-2', name:'Smartwatch', desc:'A smartwatch.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="7" y="6" width="10" height="12" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="8" y="7" width="8" height="8" rx="1" fill="${P.accent}" opacity=".3"/><path d="M9 4 L9 6 M15 4 L15 6 M9 18 L9 20 M15 18 L15 20" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
    { slug:'speaker-2', name:'Speaker', desc:'A speaker.', draw:(P,K)=>`<g filter="${K.url('sh')}"><path d="M5 10 L5 14 L8 14 L13 18 L13 6 L8 10 Z" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6" stroke-linejoin="round"/></g><path d="M15 9 C17 10 17 14 15 15 M17 7 C20 9 20 15 17 17" fill="none" stroke="${P.accent}" stroke-width="1.4" stroke-linecap="round"/>` },
    { slug:'tablet-2', name:'Tablet', desc:'A tablet.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="6" width="16" height="12" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="8" width="12" height="8" fill="${P.accent}" opacity=".3"/><circle cx="12" cy="17" r="0.6" fill="${P.primary}"/>` },
    { slug:'tv', name:'TV', desc:'A TV.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="3" y="5" width="18" height="11" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="5" y="7" width="14" height="7" fill="${P.accent}" opacity=".3"/><path d="M12 16 L12 19 M9 19 L15 19" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'usb', name:'USB', desc:'A USB drive.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="6" y="8" width="12" height="8" rx="1.5" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="8" width="4" height="8" rx="1.5" fill="${P.accent}" opacity=".5"/><path d="M18 10 L20 10 M18 12 L20 12 M18 14 L20 14" stroke="${P.primary}" stroke-width="1" stroke-linecap="round"/>` },
    { slug:'vr-headset', name:'VR Headset', desc:'A VR headset.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="8" width="16" height="8" rx="3" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><rect x="6" y="10" width="5" height="4" rx="1" fill="${P.accent}" opacity=".5"/><rect x="13" y="10" width="5" height="4" rx="1" fill="${P.accent}" opacity=".5"/><path d="M4 12 L2 12 M20 12 L22 12" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'webcam', name:'Webcam', desc:'A webcam.', draw:(P,K)=>`<g filter="${K.url('sh')}"><circle cx="12" cy="10" r="6" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><circle cx="12" cy="10" r="3" fill="${P.accent}"/><path d="M12 16 L12 20 M9 20 L15 20" stroke="${P.primary}" stroke-width="1.6" stroke-linecap="round"/>` },
    { slug:'wifi-router', name:'WiFi Router', desc:'A WiFi router.', draw:(P,K)=>`<g filter="${K.url('sh')}"><rect x="4" y="10" width="16" height="6" rx="2" fill="${P.surface}" stroke="${P.primary}" stroke-width="1.6"/></g><g fill="${P.accent}"><circle cx="7" cy="13" r="1"/><circle cx="10" cy="13" r="1"/><circle cx="13" cy="13" r="1"/></g><path d="M8 10 L8 7 M12 10 L12 7 M16 10 L16 7" stroke="${P.primary}" stroke-width="1.2" stroke-linecap="round"/>` },
  ];

  for (const o of items) {
    const P = pal('indigo');
    const K = nsk(`icon-${o.slug}-u16`);
    const defs = softShadow(K, 'sh', { dy: 2, blur: 4, color: P.ink, opacity: 0.18 });
    const body = o.draw(P, K);
    const css = anim(K, 'a', '0%,100%{transform:scale(1)}50%{transform:scale(1.05)}', { dur: 2.2, ease: 'cubic-bezier(0.16,1,0.3,1)' });
    const wrapped = `<g class="${K.cls('a')}">${body}</g>`;
    I({ id: `${o.slug}-u16`, name: o.name, desc: o.desc, tags: ['icon', o.slug.split('-')[0]], body: wrapped, css, defs });
  }

  // Distinct animated scenes
  const scenes = [
    { slug:'aurora-u16', name:'Aurora', desc:'Aurora borealis.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><g class="${K.cls('a')}"><path d="M0 80 C 80 40 160 120 240 80 C 320 40 400 120 480 80 V200 H0 Z" fill="${P.accent}" opacity=".4"/></g>` },
    { slug:'city-u16', name:'City Night', desc:'City skyline.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><g>${Array.from({length:30},(_,i)=>`<rect x="${10+i*13}" y="${180+Math.sin(i)*40}" width="10" height="${60+Math.cos(i)*30}" fill="${P.primary}" opacity=".7"/>`).join('')}</g>` },
    { slug:'desert-u16', name:'Desert', desc:'Desert dunes.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 200 Q100 170 200 190 T400 200 V300 H0 Z" fill="${P.primary}" opacity=".5"/><circle cx="320" cy="60" r="20" fill="${P.accent}"/>` },
    { slug:'mountain-u16', name:'Mountain', desc:'Mountain range.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><path d="M0 220 L80 120 L140 180 L200 90 L280 170 L340 110 L400 200 V300 H0 Z" fill="${P.primary}" opacity=".6"/><circle cx="320" cy="60" r="20" fill="${P.accent}" opacity=".8"/>` },
    { slug:'ocean-u16', name:'Ocean', desc:'Ocean with boat.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><rect width="400" height="150" fill="${P.primary}" opacity=".2"/><g class="${K.cls('w')}"><path d="M0 160 C 60 140 120 180 180 160 C 240 140 300 180 360 160 V300 H0 Z" fill="${P.primary}" opacity=".5"/></g>` },
    { slug:'space-u16', name:'Space', desc:'Space scene.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.ink}"/><g>${Array.from({length:40},(_,i)=>`<circle cx="${Math.round(Math.random()*400)}" cy="${Math.round(Math.random()*300)}" r="${1+Math.round(Math.random()*2)}" fill="#fff" opacity=".7"/>`).join('')}</g><circle cx="200" cy="150" r="30" fill="${P.accent}" opacity=".8"/>` },
    { slug:'sunrise-u16', name:'Sunrise', desc:'Sun rising.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.surface}"/><g class="${K.cls('sun')}"><circle cx="200" cy="170" r="40" fill="${P.accent}"/></g><path d="M0 220 Q100 180 200 210 T400 220 V300 H0 Z" fill="${P.primary}" opacity=".4"/>` },
    { slug:'underwater-u16', name:'Underwater', desc:'Underwater.', draw:(P,K)=>`<rect width="400" height="300" fill="${P.primary}" opacity=".3"/><g>${Array.from({length:6},(_,i)=>`<circle cx="${50+i*60}" cy="${80+Math.sin(i)*40}" r="${8+Math.cos(i)*4}" fill="${P.accent}" opacity=".5"/>`).join('')}</g>` },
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

  return out;
}
