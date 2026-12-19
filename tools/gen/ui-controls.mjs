// UI atoms & form controls: toggles, checkboxes, radios, sliders, ratings,
// chips, keycaps, avatars, pagination, tabs, breadcrumbs, tooltips, inputs.
import { makeSvg, pal, nsk, usedTokens, FONT } from '../lib/core.mjs';
import { star5, heart, sparkle } from '../lib/shapes.mjs';
import { PAL, anim, T, grad, softShadow, icon, ICON_PATHS } from '../lib/ui-helpers.mjs';

export function buildUiControls() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const title = name;
    const d = desc || `${name} — animated UI component.`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title, desc: d, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title, desc: d, tags: [...tags, 'ui', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ============================== TOGGLES ============================== */
  const toggleStyles = [
    { slug: 'ios', pal: PAL({ primary: '#22C55E', deep: '#15803D', secondary: '#E2E8F0', accent: '#4ADE80', surface: '#F0FDF4', ink: '#0F172A' }) },
    { slug: 'gradient', pal: PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#E2E8F0', accent: '#22D3EE', surface: '#EEF2FF', ink: '#1E1B4B' }) },
    { slug: 'neon', pal: PAL({ primary: '#22D3EE', deep: '#0E7490', secondary: '#475569', accent: '#A5F3FC', surface: '#0B1220', ink: '#0B1220' }) },
    { slug: 'brutal', pal: PAL({ primary: '#FBBF24', deep: '#B45309', secondary: '#CBD5E1', accent: '#FDE047', surface: '#FFFBEB', ink: '#0F172A' }) },
  ];
  for (const st of toggleStyles) {
    for (const on of [true, false]) {
      const id = `ui-toggle-${st.slug}-${on ? 'on' : 'off'}`;
      const K = nsk(id), P = pal(st.pal);
      let defs = '', body = '', css = '';
      const wrapStyle = (x) => (st.slug === 'gradient' ? 'url(#' + K.id('grad') + ')' : st.slug === 'neon' ? P.ink : st.slug === 'brutal' ? P.primary : P.primary);
      if (st.slug === 'gradient') defs += grad(K, 'grad', [[0, P.primary], [1, P.accent]]);
      const track = on ? wrapStyle() : st.slug === 'neon' ? '#1E293B' : st.slug === 'brutal' ? '#FFFFFF' : P.secondary;
      const knobFill = st.slug === 'neon' ? P.accent : st.slug === 'brutal' ? P.ink : '#FFFFFF';
      const kx = on ? 72 : 24;
      if (st.slug === 'brutal') {
        body += `<rect x="8" y="10" width="84" height="36" rx="11" fill="${P.ink}"/>`;
        body += `<rect x="5" y="5" width="84" height="36" rx="11" fill="${track}" stroke="${P.ink}" stroke-width="3"/>`;
        body += `<rect x="${kx - 12}" y="12" width="24" height="22" rx="7" fill="${knobFill}"/>`;
        body += on ? `<path d="${sparkle(84, 14, 5)}" fill="${P.raw.deep}" class="${K.cls('tw')}" style="transform-box:fill-box;transform-origin:center"/>` : '';
        if (on) css += anim(K, 'tw', '0%,100%{transform:scale(.6) rotate(0deg);opacity:.5}50%{transform:scale(1.15) rotate(45deg);opacity:1}', { dur: 2, ease: 'ease-in-out' });
      } else if (st.slug === 'neon') {
        defs += `<filter id="${K.id('glow')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
        body += `<rect x="6" y="8" width="84" height="36" rx="18" fill="#1E293B"/>`;
        body += on
          ? `<rect x="6" y="8" width="84" height="36" rx="18" fill="none" stroke="${P.primary}" stroke-width="2.2" filter="${K.url('glow')}"/>`
          : `<rect x="6" y="8" width="84" height="36" rx="18" fill="none" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="2"/>`;
        if (on) body += `<circle class="${K.cls('halo')}" cx="${kx}" cy="26" r="17" fill="${P.primary}" opacity=".25"/>`;
        body += `<circle cx="${kx}" cy="26" r="13" fill="${knobFill}"/>`;
        if (on) {
          body += `<circle cx="${kx}" cy="26" r="4" fill="${P.ink}" opacity=".4"/>`;
          css += anim(K, 'halo', '0%,100%{transform:scale(.85);opacity:.15}50%{transform:scale(1.25);opacity:.45}', { dur: 1.8, origin: `${kx}px 26px` });
        }
      } else {
        if (on) defs += softShadow(K, 'sh', { dy: 2, blur: 2.5, color: P.deep, opacity: 0.4, pad: 40 });
        body += `<rect x="6" y="8" width="84" height="36" rx="18" fill="${track}"/>`;
        if (on) {
          body += `<circle class="${K.cls('halo')}" cx="${kx}" cy="26" r="15" fill="none" stroke="${P.primary}" stroke-width="2.4"/>`;
          css += anim(K, 'halo', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.5);opacity:0}', { dur: 1.9, origin: `${kx}px 26px` });
        }
        body += `<circle cx="${kx}" cy="26" r="14" fill="${knobFill}"${on ? ` filter="${K.url('sh')}"` : ''}/>`;
        if (on && st.slug !== 'ios') body += `<circle cx="${kx}" cy="26" r="4" fill="${st.slug === 'gradient' ? P.primary : P.primary}"/>`;
        if (on && st.slug === 'ios') body += `<path d="M${kx - 5} 26 l3.5 3.5 l6.5 -7" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      add({
        id, name: `Toggle — ${st.slug === 'ios' ? 'iOS' : st.slug === 'brutal' ? 'Neo-brutal' : st.slug === 'neon' ? 'Neon' : 'Gradient'} (${on ? 'On' : 'Off'})`,
        desc: `Switch control in the ${st.slug} style, ${on ? 'checked with a live indicator' : 'unchecked'}.`,
        tags: ['toggle', 'switch', 'form', st.slug, on ? 'on' : 'off'], body, css, defs, w: 96, h: 52,
      });
    }
  }

  /* ============================== CHECKBOXES ============================== */
  const checks = [
    { slug: 'rounded', label: 'Remember me', colors: { primary: '#6366F1', deep: '#4338CA', secondary: '#CBD5E1', accent: '#22D3EE', surface: '#EEF2FF' } },
    { slug: 'gradient', label: 'Accept terms & privacy', colors: { primary: '#8B5CF6', deep: '#6D28D9', secondary: '#CBD5E1', accent: '#22D3EE', surface: '#F5F3FF' } },
    { slug: 'circle', label: 'Subscribe to newsletter', colors: { primary: '#10B981', deep: '#047857', secondary: '#CBD5E1', accent: '#A7F3D0', surface: '#ECFDF5' } },
    { slug: 'dark', label: 'Enable two-factor auth', colors: { primary: '#22D3EE', deep: '#0E7490', secondary: '#475569', accent: '#A5F3FC', surface: '#E2E8F0', ink: '#0F172A' } },
  ];
  for (const c of checks) {
    for (const on of [true, false]) {
      const id = `ui-checkbox-${c.slug}-${on ? 'on' : 'off'}`;
      const K = nsk(id), P = pal(PAL({ ...c.colors }));
      let defs = '', body = '', css = '';
      const cx = 29, cy = 26;
      body += T(c.label, { x: 54, y: 31.5, size: 15.5, weight: 600, fill: P.ink });
      if (c.slug === 'circle') {
        const fill = on ? P.primary : '#FFFFFF';
        body += `<circle cx="${cx}" cy="${cy}" r="13" fill="${fill}" stroke="${on ? P.deep : P.secondary}" stroke-width="${on ? 2 : 2.5}"/>`;
      } else if (c.slug === 'dark') {
        const fill = on ? P.ink : '#FFFFFF';
        body += `<rect x="16" y="13" width="26" height="26" rx="8" fill="${fill}" stroke="${on ? P.primary : P.secondary}" stroke-width="${on ? 2.5 : 2.5}"/>`;
      } else {
        defs += grad(K, 'grad', [[0, P.primary], [1, P.accent]]);
        const fill = on ? (c.slug === 'gradient' ? K.url('grad') : P.primary) : '#FFFFFF';
        body += `<rect x="16" y="13" width="26" height="26" rx="8" fill="${fill}" stroke="${on ? (c.slug === 'gradient' ? P.deep : P.primary) : P.secondary}" stroke-width="${on ? 2 : 2.5}"/>`;
      }
      if (on) {
        const stroke = c.slug === 'dark' ? P.accent : '#FFFFFF';
        body += `<path class="${K.cls('tick')}" d="M22.5 26.5 l4 4.5 l8.5 -9.5" fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="20"/>`;
        css += anim(K, 'tick', '0%{stroke-dashoffset:20}22%,84%{stroke-dashoffset:0}100%{stroke-dashoffset:0}', { dur: 2.8, ease: 'ease-out' });
      }
      add({
        id, name: `Checkbox — ${c.label} (${on ? 'Checked' : 'Unchecked'})`,
        desc: `Labelled checkbox "${c.label}" in the ${c.slug} style, ${on ? 'checked with an animated tick' : 'unchecked'}.`,
        tags: ['checkbox', 'check', 'form', c.slug, on ? 'checked' : 'unchecked'], body, css, defs, w: 250, h: 52,
      });
    }
  }

  /* ================================ RADIOS ================================ */
  const radios = [
    { slug: 'classic', label: 'Standard shipping', colors: { primary: '#6366F1', deep: '#4338CA', secondary: '#CBD5E1', accent: '#22D3EE', surface: '#EEF2FF', ink: '#1E1B4B' } },
    { slug: 'gradient', label: 'Express shipping', colors: { primary: '#F43F5E', deep: '#BE123C', secondary: '#CBD5E1', accent: '#FB923C', surface: '#FFF1F2', ink: '#4C0519' } },
    { slug: 'dark', label: 'Pickup point', colors: { primary: '#22D3EE', deep: '#0E7490', secondary: '#64748B', accent: '#A5F3FC', surface: '#E2E8F0', ink: '#0F172A' } },
  ];
  for (const r of radios) {
    for (const on of [true, false]) {
      const id = `ui-radio-${r.slug}-${on ? 'on' : 'off'}`;
      const K = nsk(id), P = pal(PAL({ ...r.colors }));
      let defs = '', body = '', css = '';
      if (on) defs += softShadow(K, 'sh', { dy: 2, blur: 3, color: P.primary, opacity: 0.4, pad: 60 });
      const dark = r.slug === 'dark' && on;
      body += `<circle cx="29" cy="26" r="13" fill="${dark ? P.ink : '#FFFFFF'}" stroke="${on ? (dark ? P.accent : P.primary) : P.secondary}" stroke-width="${on ? 3.4 : 2.5}"/>`;
      if (on) body += `<circle class="${K.cls('dot')}" cx="29" cy="26" r="6" fill="${dark ? P.accent : P.primary}"/>`;
      body += T(r.label, { x: 54, y: 31.5, size: 15.5, weight: on ? 700 : 500, fill: on ? P.ink : P.deep, opacity: on ? 1 : 0.75 });
      if (on) css += anim(K, 'dot', '0%,100%{transform:scale(1)}50%{transform:scale(1.18)}', { dur: 2.2, ease: 'ease-in-out', origin: '29px 26px' });
      add({
        id, name: `Radio — ${r.label} (${on ? 'Selected' : 'Unselected'})`,
        desc: `Radio option "${r.label}" in the ${r.slug} style, ${on ? 'selected with a pulsing dot' : 'unselected'}.`,
        tags: ['radio', 'option', 'form', r.slug, on ? 'selected' : 'unselected'], body, css, defs, w: 240, h: 52,
      });
    }
  }

  /* ================================ SLIDERS ================================ */
  const sliderBase = (id, P, K, { pct, dual }) => {
    const x0 = 20, tw = 260, y = 36, th = 10;
    const tx = x0 + tw * pct;
    const cx = Math.min(x0 + tw, Math.max(x0, tx));
    return { tx, cx, x0, tw, y, th };
  };
  const sliders = [
    { slug: 'basic', label: 'Basic Slider', pct: 0.5, colors: { primary: '#6366F1', deep: '#4338CA', accent: '#22D3EE', secondary: '#CBD5E1', surface: '#EEF2FF', ink: '#1E1B4B' }, withLabels: false },
    { slug: 'gradient', label: 'Gradient Slider', pct: 0.72, colors: { primary: '#8B5CF6', deep: '#6D28D9', accent: '#22D3EE', secondary: '#CBD5E1', surface: '#F5F3FF', ink: '#2E1065' }, withLabels: false, gradient: true },
    { slug: 'volume', label: 'Volume Slider', pct: 0.65, value: '65%', colors: { primary: '#6366F1', deep: '#4338CA', accent: '#22D3EE', secondary: '#CBD5E1', surface: '#EEF2FF', ink: '#1E1B4B' }, withLabels: true },
    { slug: 'range', label: 'Price Range Slider', pct: 0.7, min: 0.25, value: '$20 – $75', colors: { primary: '#10B981', deep: '#047857', accent: '#A7F3D0', secondary: '#CBD5E1', surface: '#ECFDF5', ink: '#022C22' }, withLabels: true, dual: true },
    { slug: 'brightness', label: 'Brightness Slider', pct: 0.8, value: '80%', colors: { primary: '#F59E0B', deep: '#B45309', accent: '#FDE047', secondary: '#CBD5E1', surface: '#FFFBEB', ink: '#451A03' }, withLabels: true, gradient: true },
  ];
  for (const s of sliders) {
    const id = `ui-slider-${s.slug}`;
    const K = nsk(id), P = pal(PAL(s.colors));
    const w = 300, h = s.withLabels ? 78 : 64;
    const yBase = s.withLabels ? 48 : 32;
    const y = yBase - 5, x0 = 20, tw = 260, th = 10;
    let defs = softShadow(K, 'sh', { dy: 3, blur: 4, color: P.ink, opacity: 0.22, pad: 80 });
    let body = '', css = '';
    if (s.gradient) defs += grad(K, 'grad', [[0, P.primary], [1, P.accent]]);
    if (s.withLabels) {
      body += T(s.label.replace(' Slider', ''), { x: 20, y: 20, size: 13, weight: 700, fill: P.ink });
      body += T(s.value, { x: 280, y: 20, size: 13, weight: 700, fill: P.deep, anchor: 'end' });
      if (s.slug === 'brightness') {
        body += `<g transform="translate(2,32) scale(.9)" color="${P.deep}">${icon('sun', 0, 0, 22)}</g><g transform="translate(274,32) scale(.9)" color="${P.primary}" opacity=".5">${icon('sun', 0, 0, 22)}</g>`;
      }
    }
    body += `<rect x="${x0}" y="${y}" width="${tw}" height="${th}" rx="5" fill="${P.secondary}"/>`;
    const fillW = s.dual ? tw * (s.pct - s.min) : tw * s.pct;
    const fillX = s.dual ? x0 + tw * s.min : x0;
    body += `<rect x="${fillX}" y="${y}" width="${fillW}" height="${th}" rx="5" fill="${s.gradient ? K.url('grad') : P.primary}"/>`;
    const thumb = (cx, key) => {
      const cy = y + 5;
      return `<circle class="${K.cls('halo' + key)}" cx="${cx}" cy="${cy}" r="13" fill="none" stroke="${P.primary}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="12" fill="#FFFFFF" stroke="${s.gradient ? P.primary : P.deep}" stroke-width="3.5" filter="${K.url('sh')}"/><circle cx="${cx}" cy="${cy}" r="4.2" fill="${s.gradient ? P.accent : P.primary}"/>`;
    };
    if (s.dual) {
      const c1 = x0 + tw * s.min, c2 = x0 + tw * s.pct;
      body += thumb(c1, 'a') + thumb(c2, 'b');
      css += anim(K, 'haloa', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.55);opacity:0}', { dur: 1.9, origin: `${c1}px ${y + 5}px` });
      css += anim(K, 'halob', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.55);opacity:0}', { dur: 1.9, origin: `${c2}px ${y + 5}px`, delay: 0.95 });
    } else {
      const c2 = x0 + tw * s.pct;
      body += thumb(c2, 'a');
      css += anim(K, 'haloa', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.6);opacity:0}', { dur: 1.9, origin: `${c2}px ${y + 5}px` });
    }
    add({
      id, name: s.label, desc: `${s.label} at ${Math.round(s.pct * 100)}% with a pulsing thumb halo.`,
      tags: ['slider', 'range', 'input', 'form', s.slug], body, css, defs, w, h,
    });
  }
  // vertical slider
  {
    const id = 'ui-slider-vertical', K = nsk(id);
    const P = pal(PAL({ primary: '#8B5CF6', deep: '#6D28D9', accent: '#22D3EE', secondary: '#CBD5E1', surface: '#F5F3FF', ink: '#2E1065' }));
    const defs = softShadow(K, 'sh', { dy: 3, blur: 4, color: P.ink, opacity: 0.22, pad: 80 }) + grad(K, 'grad', [[0, P.primary], [1, P.accent]], 'v');
    const x = 35, top = 20, th = 160, pct = 0.6, fillTop = top + th * (1 - pct), cy = fillTop;
    const body =
      `<rect x="${x}" y="${top}" width="10" height="${th}" rx="5" fill="${P.secondary}"/>` +
      `<rect x="${x}" y="${fillTop}" width="10" height="${th * pct}" rx="5" fill="${K.url('grad')}"/>` +
      `<circle class="${K.cls('halo')}" cx="40" cy="${cy}" r="13" fill="none" stroke="${P.primary}" stroke-width="2.4"/>` +
      `<circle cx="40" cy="${cy}" r="12" fill="#fff" stroke="${P.primary}" stroke-width="3.5" filter="${K.url('sh')}"/><circle cx="40" cy="${cy}" r="4.2" fill="${P.accent}"/>` +
      T('80', { x: 40, y: 16, size: 10.5, weight: 700, fill: P.ink, anchor: 'middle', opacity: 0.55 }) +
      T('0', { x: 40, y: 196, size: 10.5, weight: 700, fill: P.ink, anchor: 'middle', opacity: 0.55 });
    const css = anim(K, 'halo', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.6);opacity:0}', { dur: 1.9, origin: `40px ${cy}px` });
    add({ id, name: 'Vertical Slider', desc: 'Vertical gradient slider set to 60% with a pulsing thumb halo.', tags: ['slider', 'vertical', 'input', 'gradient'], body, css, defs, w: 80, h: 200 });
  }

  /* ================================ RATINGS ================================ */
  const ratings = [
    { slug: 'stars-4', name: 'Star Rating 4/5', filled: 4, palette: PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#E2E8F0', accent: '#FBBF24', surface: '#FFFBEB', ink: '#1E1B4B' }) },
    { slug: 'stars-5', name: 'Star Rating 5/5', filled: 5, palette: PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#E2E8F0', accent: '#F59E0B', surface: '#FFFBEB', ink: '#1E1B4B' }) },
  ];
  for (const r of ratings) {
    const id = `ui-rating-${r.slug}`, K = nsk(id), P = pal(r.palette);
    let body = '';
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 42, on = i < r.filled;
      body += `<path d="${star5(x, 28, 17, 8)}" fill="${on ? P.accent : P.secondary}" stroke="${on ? P.raw.deep === '#4338CA' ? 'none' : 'none' : 'none'}" class="${on ? K.cls('tw') : ''}" style="${on ? `transform-box:fill-box;transform-origin:center;animation-delay:calc(-${(i * 0.22).toFixed(2)}s * var(--svg-speed, 1))` : ''}"/>`;
      if (on) body += `<path d="${star5(x - 0.8, 27, 8, 3.8)}" fill="#fff" opacity=".28" style="pointer-events:none"/>`;
    }
    const css = anim(K, 'tw', '0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.14) rotate(-6deg)}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: r.name, desc: `${r.name} with golden twinkling stars.`, tags: ['rating', 'stars', 'review', 'feedback', r.slug], body, css, defs: '', w: 250, h: 56 });
  }
  {
    const id = 'ui-rating-hearts', K = nsk(id);
    const P = pal(PAL({ primary: '#FB7185', deep: '#BE123C', secondary: '#E2E8F0', accent: '#FDA4AF', surface: '#FFF1F2', ink: '#4C0519' }));
    let body = '';
    for (let i = 0; i < 5; i++) {
      const on = i < 4, x = 40 + i * 42;
      body += `<path d="${heart(x, 26, 14)}" fill="${on ? P.primary : P.secondary}" class="${on ? K.cls('beat') : ''}" style="${on ? `transform-box:fill-box;transform-origin:center;animation-delay:calc(-${(i * 0.18).toFixed(2)}s * var(--svg-speed, 1))` : ''}"/>`;
      if (on) body += `<ellipse cx="${x - 5}" cy="20" rx="2.6" ry="3.6" fill="#fff" opacity=".4" transform="rotate(-25 ${x - 5} 20)"/>`;
    }
    const css = anim(K, 'beat', '0%,100%{transform:scale(1)}40%{transform:scale(1.22)}55%{transform:scale(1)}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Heart Rating 4/5', desc: 'Five hearts, four filled, beating in a gentle wave.', tags: ['rating', 'hearts', 'like', 'review'], body, css, defs: '', w: 250, h: 56 });
  }

  /* ================================= CHIPS ================================= */
  {
    const id = 'ui-chips-filter', K = nsk(id);
    const P = pal('indigo');
    const chips = [
      { t: 'All', w: 62, on: true },
      { t: 'Design', w: 84, on: false },
      { t: 'Code', w: 70, on: false },
      { t: 'Motion', w: 86, on: false },
    ];
    let x = 12, body = '';
    for (const c of chips) {
      const textW = c.t.length * 8.2;
      const tx = x + (c.w - textW) / 2;
      body += c.on
        ? `<rect x="${x}" y="8" width="${c.w}" height="32" rx="16" fill="${P.ink}"/><circle class="${K.cls('dot')}" cx="${tx - 9}" cy="24" r="3" fill="${P.accent}"/>` + T(c.t, { x: tx + 4, y: 28.5, size: 13.5, weight: 700, fill: '#fff' })
        : `<rect x="${x}" y="8" width="${c.w}" height="32" rx="16" fill="${P.surface}" stroke="${P.secondary}" stroke-opacity=".7" stroke-width="1.5"/>` + T(c.t, { x: x + c.w / 2, y: 28.5, size: 13.5, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.75 });
      x += c.w + 7;
    }
    const css = anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.35}', { dur: 1.6 });
    add({ id, name: 'Filter Chips Row', desc: 'Row of four filter chips with the "All" chip active.', tags: ['chips', 'filters', 'tags', 'pill', 'row'], body, css, defs: '', w: x + 5, h: 48 });
  }
  {
    const id = 'ui-chips-tags', K = nsk(id);
    const P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#22D3EE', surface: '#EEF2FF', ink: '#1E1B4B' }));
    const tags = ['Design', 'React', 'Animated'];
    let x = 10, body = '';
    for (const t of tags) {
      const tw = t.length * 8 + 38;
      body += `<rect x="${x}" y="9" width="${tw}" height="30" rx="15" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.5"/>` + T(t, { x: x + 13, y: 29, size: 13, weight: 600, fill: P.ink }) +
        `<path d="M${x + tw - 23} 21 l7 7 M${x + tw - 16} 21 l-7 7" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
      x += tw + 7;
    }
    body += `<rect x="${x}" y="9" width="92" height="30" rx="15" fill="none" stroke="${P.primary}" stroke-width="1.8" stroke-dasharray="5 4"/>` + T('+ Add tag', { x: x + 46, y: 29, size: 13, weight: 600, fill: P.primary, anchor: 'middle' });
    add({ id, name: 'Tag Chips with Add Button', desc: 'Three removable tag chips followed by a dashed "+ Add tag" chip.', tags: ['chips', 'tags', 'removable', 'input', 'filter'], body, css: '', defs: '', w: x + 102, h: 48 });
  }

  /* ================================== KBD ================================== */
  const kbd = (id, keys, name) => {
    const K = nsk(id);
    const P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#CBD5E1', accent: '#22D3EE', surface: '#F8FAFC', ink: '#1E1B4B' }));
    const widths = keys.map((k) => Math.max(34, k.length * 9.5 + 22));
    const gap = 7, totalW = widths.reduce((a, b) => a + b, 0) + gap * (keys.length - 1);
    let x = (totalW + 8 - totalW) / 2 + 4, body = '', css = '';
    keys.forEach((k, i) => {
      const w = widths[i], last = i === keys.length - 1;
      const inner =
        `<rect x="0" y="3" width="${w}" height="36" rx="9" fill="${P.secondary}" stroke="${last ? P.primary : P.secondary}" stroke-width="1.5"/>` +
        `<rect x="0" y="0" width="${w}" height="36" rx="9" fill="#fff" stroke="${last ? P.primary : P.secondary}" stroke-width="1.8"/>` +
        T(k, { x: w / 2, y: 23.5, size: 14.5, weight: 700, fill: P.ink, anchor: 'middle' });
      body += last ? `<g transform="translate(${x},8)"><g class="${K.cls('press')}">${inner}</g></g>` : `<g transform="translate(${x},8)">${inner}</g>`;
      x += w + gap;
    });
    if (keys.length > 1) css += anim(K, 'press', '0%,18%,100%{transform:translateY(0px)}30%,55%{transform:translateY(2.5px)}', { dur: 2.6, ease: 'ease-in-out' });
    add({ id, name: `Keycap Shortcut — ${keys.join(' + ')}`, desc: `Keyboard shortcut keycaps for ${keys.join(' + ')} with a press animation.`, tags: ['kbd', 'keyboard', 'shortcut', 'keycap', 'hint'], body, css, defs: '', w: totalW + 16, h: 56 });
  };
  kbd('ui-kbd-ctrl-k', ['Ctrl', 'K'], 'Ctrl + K');
  kbd('ui-kbd-ctrl-enter', ['Ctrl', 'Enter'], 'Ctrl + Enter');

  /* ================================ AVATARS ================================ */
  {
    const id = 'ui-avatar-initials', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#A855F7']]) + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.35, pad: 40 });
    const body =
      `<g filter="${K.url('sh')}"><circle cx="46" cy="44" r="34" fill="${K.url('grad')}"/></g>` +
      `<path d="M20 62 C 24 80 68 80 72 62" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` +
      T('AK', { x: 46, y: 53, size: 25, weight: 800, fill: '#fff', anchor: 'middle', spacing: 0.5 }) +
      `<circle class="${K.cls('ping')}" cx="70" cy="68" r="10" fill="#22C55E" opacity=".5"/>` +
      `<circle cx="70" cy="68" r="9" fill="#22C55E" stroke="#fff" stroke-width="3"/>`;
    const css = anim(K, 'ping', '0%{transform:scale(.8);opacity:.7}100%{transform:scale(1.8);opacity:0}', { dur: 1.8, origin: '70px 68px' });
    add({ id, name: 'Avatar — Initials with Status', desc: 'Gradient initials avatar with a pulsing online status dot.', tags: ['avatar', 'profile', 'user', 'initials', 'status'], body, css, defs, w: 92, h: 92 });
  }
  {
    const id = 'ui-avatar-face', K = nsk(id);
    const P = pal(PAL({ primary: '#FDBA74', deep: '#C2410C', secondary: '#FED7AA', accent: '#6366F1', surface: '#FFF7ED', ink: '#431407', blush: '#FB7185' }));
    const body =
      `<circle cx="46" cy="44" r="34" fill="${P.primary}"/>` +
      `<path d="M13 42 C 12 20 32 8 50 10 C 68 10 82 24 79 44 C 72 30 58 24 44 26 C 32 26 22 32 13 42 Z" fill="${P.ink}"/>` +
      `<g class="${K.cls('eyes')}"><circle cx="35" cy="46" r="3.6" fill="${P.ink}"/><circle cx="57" cy="46" r="3.6" fill="${P.ink}"/><circle cx="34" cy="45" r="1.2" fill="#fff"/><circle cx="56" cy="45" r="1.2" fill="#fff"/></g>` +
      `<circle cx="27" cy="54" r="5" fill="${P.blush}" opacity=".7"/><circle cx="65" cy="54" r="5" fill="${P.blush}" opacity=".7"/>` +
      `<path d="M39 55 Q46 63 53 55" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="70" cy="68" r="9" fill="#22C55E" stroke="#fff" stroke-width="3"/>`;
    const css = anim(K, 'eyes', '0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.1)}', { dur: 4.2, origin: '46px 46px' });
    add({ id, name: 'Avatar — Cute Face', desc: 'Smiling illustrated face avatar with blinking eyes and an online dot.', tags: ['avatar', 'face', 'cute', 'user', 'profile'], body, css, defs: '', w: 92, h: 92 });
  }
  {
    const id = 'ui-avatar-group', K = nsk(id);
    const people = [
      { x: 38, init: 'AM', fill: '#6366F1' },
      { x: 64, init: 'JL', fill: '#F43F5E' },
      { x: 90, init: 'SK', fill: '#0EA5E9' },
      { x: 116, init: 'RT', fill: '#F59E0B' },
    ];
    let body = '';
    people.forEach((p, i) => {
      body += `<g class="${K.cls('pop')}" style="animation-delay:calc(-${(i * 0.3).toFixed(2)}s * var(--svg-speed, 1))"><circle cx="${p.x}" cy="36" r="24" fill="${p.fill}" stroke="#fff" stroke-width="3.5"/>` + T(p.init, { x: p.x, y: 42, size: 15, weight: 800, fill: '#fff', anchor: 'middle' }) + `</g>`;
    });
    body += `<circle cx="142" cy="36" r="24" fill="#0F172A" stroke="#fff" stroke-width="3.5"/>` + T('+9', { x: 142, y: 42, size: 14, weight: 800, fill: '#fff', anchor: 'middle' });
    const css = anim(K, 'pop', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Avatar Group — +9', desc: 'Four overlapping teammate avatars with a "+9" overflow bubble.', tags: ['avatar', 'group', 'team', 'stack', 'users'], body, css, defs: '', w: 180, h: 72 });
  }

  /* =============================== PAGINATION =============================== */
  {
    const id = 'ui-pagination', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 3, blur: 3, color: P.deep, opacity: 0.35, pad: 60 });
    const y = 10, s = 36, r = 10;
    const btn = (x, label, kind = 'idle') => {
      if (kind === 'active') return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="${K.url('grad')}" filter="${K.url('sh')}"/>` + T(label, { x: x + s / 2, y: y + 23.5, size: 14, weight: 700, fill: '#fff', anchor: 'middle' });
      if (kind === 'next') return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="${P.surface}"/>` + `<path d="M${x + 15} ${y + 18} l6 6 l-6 6" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (kind === 'prev') return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="#fff" stroke="${P.secondary}" stroke-opacity=".7" stroke-width="1.6"/>` + `<path d="M${x + 21} ${y + 18} l-6 6 l6 6" fill="none" stroke="${P.ink}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (kind === 'dots') return T('…', { x: x + 13, y: y + 25, size: 18, weight: 800, fill: P.ink, anchor: 'middle', opacity: 0.5 });
      return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="#fff" stroke="${P.secondary}" stroke-opacity=".7" stroke-width="1.6"/>` + T(label, { x: x + s / 2, y: y + 23.5, size: 14, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.8 });
    };
    const body = btn(8, '', 'prev') + btn(50, '1', 'active') + btn(92, '2') + btn(134, '3') + btn(176, '…', 'dots') + btn(202, '12') + btn(244, '', 'next');
    const css = anim(K, 'pulse', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.4, origin: '68px 28px' });
    add({ id, name: 'Pagination', desc: 'Numbered pagination with a gradient active page, ellipsis and next/previous arrows.', tags: ['pagination', 'pages', 'navigation', 'table', 'list'], body, css, defs, w: 288, h: 56 });
  }
  {
    const id = 'ui-pagination-simple', K = nsk(id);
    const P = pal('indigo');
    const body =
      `<rect x="6" y="8" width="268" height="40" rx="20" fill="${P.surface}" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.5"/>` +
      `<g class="${K.cls('left')}"><circle cx="32" cy="28" r="14" fill="#fff" stroke="${P.secondary}" stroke-width="1.5"/><path d="M34 22 l-6 6 l6 6" fill="none" stroke="${P.ink}" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      T('Page 3 of 12', { x: 140, y: 33, size: 13.5, weight: 600, fill: P.ink, anchor: 'middle' }) +
      `<circle cx="248" cy="28" r="14" fill="${P.primary}"/><g class="${K.cls('right')}"><path d="M246 22 l6 6 l-6 6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const css =
      anim(K, 'right', '0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'left', '0%,100%{transform:translateX(0)}50%{transform:translateX(-2px)}', { dur: 1.6, ease: 'ease-in-out' });
    add({ id, name: 'Pagination — Simple', desc: 'Compact "Page 3 of 12" pagination with nudging previous and next buttons.', tags: ['pagination', 'simple', 'compact', 'navigation'], body, css, defs: '', w: 280, h: 56 });
  }

  /* ================================== TABS ================================== */
  {
    const id = 'ui-tabs-underline', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']], 'h');
    const tabs = [{ t: 'Overview', x: 56, on: true }, { t: 'Features', x: 156 }, { t: 'Pricing', x: 238 }, { t: 'FAQ', x: 300 }];
    let body = `<path d="M14 48 H346" stroke="${P.secondary}" stroke-opacity=".7" stroke-width="1.5" stroke-linecap="round"/>`;
    for (const t of tabs) body += T(t.t, { x: t.x, y: 31, size: 15.5, weight: t.on ? 700 : 600, fill: P.ink, anchor: 'middle', opacity: t.on ? 1 : 0.55 });
    body += `<rect class="${K.cls('ind')}" x="20" y="45.5" width="72" height="4" rx="2" fill="${K.url('grad')}"/>`;
    const css = anim(K, 'ind', '0%,100%{opacity:1}50%{opacity:.55}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'Tabs — Underline', desc: 'Four text tabs with a glowing gradient underline below the active "Overview" tab.', tags: ['tabs', 'underline', 'navigation', 'content'], body, css, defs, w: 360, h: 60 });
  }
  {
    const id = 'ui-tabs-pill', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 3, blur: 4, color: P.deep, opacity: 0.4, pad: 50 });
    const body =
      `<rect x="6" y="10" width="340" height="44" rx="22" fill="${P.surface}" stroke="${P.secondary}" stroke-opacity=".55" stroke-width="1.5"/>` +
      `<g filter="${K.url('sh')}"><rect x="10" y="14" width="82" height="36" rx="18" fill="${K.url('grad')}"/></g>` +
      T('Design', { x: 51, y: 37, size: 14, weight: 700, fill: '#fff', anchor: 'middle' }) +
      T('Develop', { x: 140, y: 37, size: 14, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.65 }) +
      T('Launch', { x: 229, y: 37, size: 14, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.65 }) +
      T('Scale', { x: 308, y: 37, size: 14, weight: 600, fill: P.ink, anchor: 'middle', opacity: 0.65 });
    add({ id, name: 'Tabs — Pill', desc: 'Segmented pill tab bar with a gradient active pill.', tags: ['tabs', 'pill', 'segmented', 'navigation'], body, css: '', defs, w: 352, h: 64 });
  }
  {
    const id = 'ui-tabs-icon', K = nsk(id);
    const P = pal(PAL({ primary: '#6366F1', deep: '#4338CA', secondary: '#C7D2FE', accent: '#22D3EE', surface: '#F1F5F9', ink: '#1E1B4B' }));
    const defs = softShadow(K, 'sh', { dy: 3, blur: 4, color: P.deep, opacity: 0.18, pad: 50 });
    const tab = (x, name, ic, active) => {
      let s = '';
      if (active) s += `<rect x="${x}" y="12" width="86" height="48" rx="14" fill="#fff" filter="${K.url('sh')}"/>`;
      s += `<g transform="translate(${x + 31},20) scale(.78)" color="${active ? P.primary : P.ink}" opacity="${active ? 1 : 0.55}">${icon(ic, 0, 0, 24)}</g>`;
      s += T(name, { x: x + 43, y: 54, size: 10.5, weight: active ? 700 : 600, fill: active ? P.primary : P.ink, anchor: 'middle', opacity: active ? 1 : 0.6 });
      return s;
    };
    const body =
      `<rect x="8" y="8" width="364" height="58" rx="20" fill="${P.surface}"/>` +
      tab(16, 'Home', 'home', false) + tab(106, 'Analytics', 'chart', true) + tab(196, 'Messages', 'chat', false) + tab(286, 'Settings', 'gear', false) +
      `<circle class="${K.cls('dot')}" cx="348" cy="24" r="4" fill="${P.accent}"/>`;
    const css = anim(K, 'dot', '0%,100%{opacity:1}50%{opacity:.3}', { dur: 1.6 });
    add({ id, name: 'Tabs — Icon Bar', desc: 'Mobile-style icon tab bar with an elevated active "Analytics" tab.', tags: ['tabs', 'icon', 'mobile', 'navigation', 'bar'], body, css, defs, w: 380, h: 74 });
  }

  /* ============================== BREADCRUMBS ============================== */
  {
    const id = 'ui-breadcrumbs', K = nsk(id);
    const P = pal('indigo');
    const chev = (x) => `<path d="M${x} 16 l5 5 l-5 5" fill="none" stroke="${P.ink}" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    const body =
      `<g transform="translate(10,13) scale(.75)" color="${P.primary}">${icon('home', 0, 0, 24)}</g>` +
      chev(36) + T('Products', { x: 50, y: 26, size: 14, weight: 600, fill: P.primary }) +
      chev(113) + T('Templates', { x: 127, y: 26, size: 14, weight: 600, fill: P.primary }) +
      chev(197) + `<rect x="208" y="9" width="108" height="26" rx="13" fill="${P.surface}"/>` + T('Animated SVG', { x: 262, y: 26.5, size: 13.5, weight: 700, fill: P.ink, anchor: 'middle' });
    add({ id, name: 'Breadcrumbs', desc: 'Breadcrumb trail from Home through Products and Templates to the current Animated SVG page.', tags: ['breadcrumbs', 'navigation', 'path', 'trail'], body, css: '', defs: '', w: 328, h: 44 });
  }

  /* ================================ TOOLTIPS ================================ */
  const tips = [
    { slug: 'dark', name: 'Tooltip — Dark', colors: { primary: '#6366F1', deep: '#4338CA', secondary: '#A5B4FC', accent: '#22D3EE', surface: '#1E293B', ink: '#0F172A' } },
    { slug: 'light', name: 'Tooltip — Light', colors: { primary: '#6366F1', deep: '#4338CA', secondary: '#CBD5E1', accent: '#22D3EE', surface: '#FFFFFF', ink: '#1E1B4B' } },
    { slug: 'gradient', name: 'Tooltip — Gradient', colors: { primary: '#8B5CF6', deep: '#6D28D9', secondary: '#DDD6FE', accent: '#EC4899', surface: '#F5F3FF', ink: '#2E1065' } },
  ];
  for (const tp of tips) {
    const id = `ui-tooltip-${tp.slug}`, K = nsk(id), P = pal(PAL(tp.colors));
    const defs = (tp.slug === 'gradient' ? grad(K, 'grad', [[0, P.primary], [1, P.accent]]) : '') + softShadow(K, 'sh', { dy: 5, blur: 6, color: tp.slug === 'dark' ? P.ink : P.deep, opacity: tp.slug === 'light' ? 0.16 : 0.35, pad: 40 });
    const fill = tp.slug === 'gradient' ? K.url('grad') : tp.slug === 'dark' ? '#0F172A' : '#FFFFFF';
    const textFill = tp.slug === 'light' ? P.ink : '#FFFFFF';
    const stroke = tp.slug === 'light' ? `stroke="${P.secondary}" stroke-width="1.6"` : '';
    const body =
      `<g class="${K.cls('float')}"><g filter="${K.url('sh')}"><rect x="10" y="10" width="180" height="42" rx="12" fill="${fill}" ${stroke}/><path d="M91 51 L100 62 L109 51 Z" fill="${fill}" ${tp.slug === 'light' ? `stroke="${P.secondary}" stroke-width="1.6" stroke-linejoin="round"` : ''}/></g>` +
      (tp.slug === 'gradient' ? `<path d="${sparkle(29, 31, 6)}" fill="#fff" opacity=".85"/>` : '') +
      T('Copied to clipboard!', { x: tp.slug === 'gradient' ? 104 : 100, y: 36, size: 13.5, weight: 600, fill: textFill, anchor: 'middle' }) +
      `</g>`;
    const css = anim(K, 'float', '0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}', { dur: 2.8, ease: 'ease-in-out' });
    add({ id, name: tp.name, desc: `Floating ${tp.slug} tooltip bubble reading "Copied to clipboard!".`, tags: ['tooltip', 'popover', 'hint', 'bubble', tp.slug], body, css, defs, w: 200, h: 84 });
  }

  /* ================================= INPUTS ================================= */
  {
    const id = 'ui-input-email', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 5, blur: 6, color: P.deep, opacity: 0.16, pad: 40 }) + grad(K, 'ring', [[0, P.primary], [1, '#8B5CF6']]);
    const body =
      T('Email address', { x: 16, y: 18, size: 13, weight: 700, fill: P.ink }) +
      `<rect x="12" y="28" width="296" height="46" rx="12" fill="${P.primary}" opacity=".16"/>` +
      `<rect x="12" y="28" width="296" height="46" rx="12" fill="#fff" stroke="${K.url('ring')}" stroke-width="2" filter="${K.url('sh')}"/>` +
      `<g transform="translate(26,41) scale(.8)" color="${P.deep}">${icon('mail', 0, 0, 24)}</g>` +
      T('ava@heysvgs.design', { x: 56, y: 56, size: 14.5, weight: 500, fill: P.ink }) +
      `<rect class="${K.cls('caret')}" x="212" y="41" width="2.2" height="21" rx="1" fill="${P.primary}"/>` +
      `<circle cx="286" cy="51" r="11" fill="${P.surface}"/><path d="M281 51 l3.5 3.5 l6 -7" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css = anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1.1, ease: 'steps(1,end)' });
    add({ id, name: 'Input — Email (Focused)', desc: 'Focused email text field with icon, gradient border glow, check mark and blinking caret.', tags: ['input', 'form', 'text', 'email', 'focus'], body, css, defs, w: 320, h: 84 });
  }
  {
    const id = 'ui-input-error', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 5, blur: 6, color: '#BE123C', opacity: 0.12, pad: 40 });
    const body =
      T('Password', { x: 16, y: 18, size: 13, weight: 700, fill: P.ink }) +
      `<rect x="12" y="28" width="296" height="46" rx="12" fill="#FFF1F2" stroke="#FB7185" stroke-width="2" filter="${K.url('sh')}"/>` +
      `<g transform="translate(26,41) scale(.8)" color="#E11D48">${icon('lock', 0, 0, 24)}</g>` +
      T('••••••••', { x: 58, y: 58, size: 16, weight: 700, fill: P.ink, spacing: 2 }) +
      `<g transform="translate(274,41) scale(.8)" color="#E11D48">${icon('eyeOff', 0, 0, 24)}</g>` +
      `<circle cx="24" cy="89" r="8" fill="#F43F5E"/>` + T('!', { x: 24, y: 93, size: 11.5, weight: 800, fill: '#fff', anchor: 'middle' }) +
      T('Password must be at least 8 characters', { x: 38, y: 93, size: 12, weight: 600, fill: '#BE123C' });
    add({ id, name: 'Input — Password Error', desc: 'Password field in an error state with masked value and a clear validation message.', tags: ['input', 'form', 'password', 'error', 'validation'], body, css: '', defs, w: 320, h: 104 });
  }
  {
    const id = 'ui-input-search', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 6, blur: 8, color: P.deep, opacity: 0.16, pad: 40 });
    const body =
      `<rect x="8" y="18" width="304" height="46" rx="23" fill="#fff" stroke="${P.primary}" stroke-width="2" filter="${K.url('sh')}"/>` +
      `<g transform="translate(24,30) scale(.85)" color="${P.primary}">${icon('search', 0, 0, 24)}</g>` +
      T('animated mascots', { x: 54, y: 46, size: 14.5, weight: 500, fill: P.ink }) +
      `<rect class="${K.cls('caret')}" x="178" y="31" width="2.2" height="21" rx="1" fill="${P.primary}"/>` +
      `<circle cx="282" cy="41" r="12" fill="${P.surface}"/><path d="M278 37 l8 8 M286 37 l-8 8" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
    const css = anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1.1, ease: 'steps(1,end)' });
    add({ id, name: 'Input — Search (Focused)', desc: 'Pill search field with magnifier icon, typed query, blinking caret and clear button.', tags: ['input', 'search', 'form', 'focus', 'pill'], body, css, defs, w: 320, h: 82 });
  }
  {
    const id = 'ui-select-open', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 6, blur: 8, color: P.ink, opacity: 0.12, pad: 30 });
    const opts = ['React', 'Vue', 'Svelte', 'Solid'];
    let optsBody = '';
    opts.forEach((o, i) => {
      const y = 86 + i * 38, sel = i === 0;
      if (sel) optsBody += `<rect x="18" y="${y}" width="244" height="34" rx="9" fill="${P.surface}"/>`;
      optsBody += T(o, { x: 34, y: y + 22, size: 14, weight: sel ? 700 : 500, fill: sel ? P.primary : P.ink, opacity: sel ? 1 : 0.75 });
      if (sel) optsBody += `<path d="M240 ${y + 17} l4 4 l7 -8" fill="none" stroke="${P.primary}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    const body =
      T('Framework', { x: 16, y: 18, size: 13, weight: 700, fill: P.ink }) +
      `<rect x="12" y="28" width="256" height="44" rx="12" fill="#fff" stroke="${P.primary}" stroke-width="2"/>` +
      T('React', { x: 28, y: 55, size: 14.5, weight: 600, fill: P.ink }) +
      `<path d="M244 46 l6 6 l6 -6" fill="none" stroke="${P.primary}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<g filter="${K.url('sh')}"><rect x="12" y="80" width="256" height="168" rx="14" fill="#fff" stroke="${P.secondary}" stroke-opacity=".6" stroke-width="1.5"/></g>` + optsBody;
    add({ id, name: 'Select — Open Dropdown', desc: 'Open select menu showing four framework options with React selected.', tags: ['select', 'dropdown', 'form', 'menu', 'options'], body, css: '', defs, w: 280, h: 260 });
  }
  {
    const id = 'ui-dropzone', K = nsk(id);
    const P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.35, pad: 50 });
    const body =
      `<rect class="${K.cls('dash')}" x="8" y="8" width="304" height="160" rx="18" fill="${P.surface}" stroke="${P.primary}" stroke-width="2" stroke-dasharray="9 8" stroke-linecap="round"/>` +
      `<g filter="${K.url('sh')}"><circle cx="160" cy="60" r="28" fill="${K.url('grad')}"/></g>` +
      `<g class="${K.cls('arrow')}"><path d="M160 73 V49 M150 59 L160 48 L170 59" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      T('Drop files here to upload', { x: 160, y: 116, size: 15, weight: 700, fill: P.ink, anchor: 'middle' }) +
      T('or browse · SVG, PNG, JPG up to 10MB', { x: 160, y: 137, size: 12, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.6 });
    const css =
      anim(K, 'arrow', '0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}', { dur: 1.6, ease: 'ease-in-out' }) +
      anim(K, 'dash', 'to{stroke-dashoffset:-34}', { dur: 2.4, ease: 'linear' });
    add({ id, name: 'File Dropzone', desc: 'Dashed upload dropzone with a bouncing upload arrow and helper text.', tags: ['dropzone', 'upload', 'file', 'drag', 'form'], body, css, defs, w: 320, h: 176 });
  }
  {
    const id = 'ui-otp', K = nsk(id);
    const P = pal('indigo');
    const digits = ['4', '8', '2', null, null, null];
    let boxes = '';
    digits.forEach((d, i) => {
      const x = 14 + i * 48, cx = x + 20, active = i === 3;
      boxes +=
        `<rect x="${x}" y="28" width="40" height="46" rx="10" fill="${d ? '#fff' : active ? '#fff' : P.surface}" stroke="${active ? P.primary : d ? P.deep : P.secondary}" stroke-width="${active ? 2.4 : 1.8}"/>` +
        (active ? `<rect class="${K.cls('caret')}" x="${cx - 1}" y="41" width="2" height="20" rx="1" fill="${P.primary}"/>` : '') +
        (d ? T(d, { x: cx, y: 58, size: 19, weight: 800, fill: P.ink, anchor: 'middle' }) : '');
    });
    const body = T('Verification code', { x: 16, y: 18, size: 13, weight: 700, fill: P.ink }) + boxes +
      T('Code sent to +1 (555) 014-2841', { x: 16, y: 92, size: 11.5, weight: 500, fill: P.ink, opacity: 0.55 });
    const css = anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1.1, ease: 'steps(1,end)' });
    add({ id, name: 'OTP Code Input', desc: 'Six-box one-time passcode input with three digits entered and a blinking caret in the fourth box.', tags: ['otp', 'code', 'verification', 'input', 'form'], body, css, defs: '', w: 310, h: 104 });
  }
  {
    const id = 'ui-quantity', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 3, blur: 4, color: P.deep, opacity: 0.4, pad: 60 });
    const body =
      `<circle cx="28" cy="28" r="17" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.6"/><path d="M21 28 H35" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<rect x="52" y="12" width="56" height="32" rx="10" fill="#fff" stroke="${P.secondary}" stroke-width="1.6"/>` +
      T('1', { x: 80, y: 34, size: 16, weight: 800, fill: P.ink, anchor: 'middle' }) +
      `<g filter="${K.url('sh')}"><circle cx="132" cy="28" r="17" fill="${P.primary}"/></g><circle class="${K.cls('ping')}" cx="132" cy="28" r="17" fill="none" stroke="${P.primary}" stroke-width="2"/>` +
      `<path d="M125 28 H139 M132 21 V35" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
    const css = anim(K, 'ping', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.45);opacity:0}', { dur: 1.9, origin: '132px 28px' });
    add({ id, name: 'Quantity Stepper', desc: 'Compact quantity selector with minus, value and a pulsing plus button.', tags: ['quantity', 'stepper', 'counter', 'input', 'ecommerce'], body, css, defs, w: 160, h: 56 });
  }
  {
    const id = 'ui-datepicker', K = nsk(id);
    const P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 10, color: P.ink, opacity: 0.12, pad: 25 }) + grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']], 'd');
    const xs = [41, 74, 107, 140, 173, 206, 239];
    const wd = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    let body =
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="264" height="296" rx="18" fill="#fff" stroke="${P.secondary}" stroke-opacity=".5" stroke-width="1.5"/></g>` +
      T('December 2026', { x: 140, y: 40, size: 15, weight: 700, fill: P.ink, anchor: 'middle' }) +
      `<circle cx="34" cy="35" r="13" fill="${P.surface}"/><path d="M36 29 l-6 6 l6 6" fill="none" stroke="${P.ink}" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="246" cy="35" r="13" fill="${P.surface}"/><path d="M244 29 l6 6 l-6 6" fill="none" stroke="${P.ink}" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    wd.forEach((d, i) => (body += T(d, { x: xs[i], y: 82, size: 11.5, weight: 700, fill: P.ink, anchor: 'middle', opacity: i >= 5 ? 0.35 : 0.5 })));
    // December 2026 starts on a Tuesday; Monday-first grid.
    const offset = 1;
    for (let day = 1; day <= 31; day++) {
      const idx = day - 1 + offset, col = idx % 7, row = Math.floor(idx / 7);
      const cx = xs[col], cy = 106 + row * 32;
      const selected = day === 16, weekend = col >= 5;
      if (selected) {
        body += `<circle class="${K.cls('ping')}" cx="${cx}" cy="${cy}" r="15" fill="none" stroke="${P.primary}" stroke-width="2.4"/>`;
        body += `<circle cx="${cx}" cy="${cy}" r="15" fill="${K.url('grad')}"/>`;
      }
      body += T(String(day), { x: cx, y: cy + 4.5, size: 12.5, weight: selected ? 800 : weekend ? 500 : 600, fill: selected ? '#fff' : P.ink, anchor: 'middle', opacity: selected ? 1 : weekend ? 0.4 : 0.8 });
    }
    const css = anim(K, 'ping', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.5);opacity:0}', { dur: 2, origin: '107px 170px' });
    add({ id, name: 'Date Picker — December 2026', desc: 'Mini calendar for December 2026 with the 16th selected and a pulsing highlight ring.', tags: ['datepicker', 'calendar', 'date', 'form', 'booking'], body, css, defs, w: 280, h: 312 });
  }

  return out;
}
