// Extra UI components: diff viewer, JSON viewer, segmented control, mobile
// bottom sheet, voice recorder and multiplayer cursors.
import { makeSvg, nsk, usedTokens, MONO } from '../lib/core.mjs';
import { anim, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildUiExtra() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title: name, desc, tags: [...tags, 'ui', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ------------------------------- DIFF VIEW -------------------------------- */
  {
    const id = 'ui-diff-view', K = nsk(id);
    const rows = [
      ['ctx', 18, 'import { cn } from "@/lib/utils";'],
      ['ctx', 19, ''],
      ['rm', 20, '  variant = "primary",'],
      ['add', 20, '  variant = "primary",'],
      ['add', 21, '  size = "md",'],
      ['ctx', 22, '  className,'],
      ['rm', 23, '  ...props'],
      ['add', 23, '  ...props'],
      ['add', 24, '  "aria-pressed": pressed,'],
    ];
    const colors = { ctx: '#E2E8F0', add: '#4ADE80', rm: '#F87171' };
    const bgs = { add: 'rgba(34,197,94,.12)', rm: 'rgba(244,63,94,.12)' };
    const lines = rows.map(([kind, num, code], i) => {
      const y = 82 + i * 19;
      const bg = bgs[kind] ? `<rect x="48" y="${y - 13}" width="396" height="19" fill="${bgs[kind]}"/>` : '';
      const sign = kind === 'add' ? '+' : kind === 'rm' ? '-' : ' ';
      return bg +
        T(String(num), { x: 38, y, size: 10, weight: 500, fill: '#475569', anchor: 'end', family: MONO }) +
        T(sign + code, { x: 58, y, size: 10.5, weight: 500, fill: colors[kind], family: MONO });
    }).join('');
    const body =
      `<rect x="8" y="8" width="444" height="248" rx="16" fill="#0F172A"/>` +
      `<path d="M8 24a16 16 0 0 1 16-16h412a16 16 0 0 1 16 16v28H8Z" fill="#111C34"/>` +
      `<circle cx="30" cy="30" r="5" fill="#F43F5E"/><circle cx="46" cy="30" r="5" fill="#FBBF24"/><circle cx="62" cy="30" r="5" fill="#22C55E"/>` +
      T('button.tsx', { x: 84, y: 34, size: 12, weight: 600, fill: '#E2E8F0', family: MONO }) +
      T('+12', { x: 388, y: 34, size: 11.5, weight: 700, fill: '#4ADE80', family: MONO }) +
      T('-4', { x: 424, y: 34, size: 11.5, weight: 700, fill: '#F87171', family: MONO }) +
      lines +
      `<rect class="${K.cls('caret')}" x="228" y="223" width="6" height="12" rx="1" fill="#4ADE80"/>`;
    const css = anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1.1, ease: 'steps(1)' });
    add({ id, name: 'Diff View', desc: 'Dark code diff panel with file header, added/removed line highlights and a blinking caret.', tags: ['diff', 'code', 'developer', 'git', 'dark'], body, css, w: 460, h: 264 });
  }

  /* ------------------------------- JSON VIEWER ------------------------------ */
  {
    const id = 'ui-json-viewer', K = nsk(id);
    const key = (t, x, y) => T(t, { x, y, size: 11, weight: 600, fill: '#93C5FD', family: MONO });
    const str = (t, x, y) => T(t, { x, y, size: 11, weight: 500, fill: '#A7F3D0', family: MONO });
    const num = (t, x, y) => T(t, { x, y, size: 11, weight: 500, fill: '#FCA5A5', family: MONO });
    const bool = (t, x, y) => T(t, { x, y, size: 11, weight: 500, fill: '#F0ABFC', family: MONO });
    const muted = (t, x, y) => T(t, { x, y, size: 11, weight: 500, fill: '#64748B', family: MONO });
    const rows =
      key('"id"', 40, 84) + muted(':', 68, 84) + str('"cus_9f2a"', 76, 84) +
      key('"plan"', 40, 104) + muted(':', 82, 104) + str('"pro"', 90, 104) +
      key('"seats"', 40, 124) + muted(':', 82, 124) + num('24', 90, 124) +
      key('"active"', 40, 144) + muted(':', 90, 144) + bool('true', 98, 144) +
      key('"trial_ends"', 40, 164) + muted(':', 124, 164) + muted('null', 132, 164) +
      key('"tags"', 40, 184) + muted(':', 80, 184) + str('["design", "team"]', 88, 184) +
      `<g class="${K.cls('tw')}">` +
      `<path d="M42 197 L47 202 L42 207" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      key('"meta"', 54, 205) + muted('{ … }', 92, 205) +
      `</g>` +
      muted('{', 24, 64) + muted('}', 24, 224);
    const body =
      `<rect x="8" y="8" width="404" height="228" rx="16" fill="#0B1020"/>` +
      `<path d="M8 24a16 16 0 0 1 16-16h372a16 16 0 0 1 16 16v26H8Z" fill="#101833"/>` +
      T('response.json', { x: 30, y: 32, size: 11.5, weight: 600, fill: '#CBD5E1', family: MONO }) +
      `<g transform="translate(374,18)" color="#64748B">${icon('code', 0, 0, 14)}</g>` +
      `<path d="M28 60 V226" stroke="#1E293B" stroke-width="1"/>` +
      rows;
    const css = anim(K, 'tw', '0%,100%{opacity:1}50%{opacity:.45}', { dur: 2.4, ease: 'ease-in-out' });
    add({ id, name: 'JSON Viewer', desc: 'Dark JSON tree panel with coloured keys, strings, numbers and booleans plus a blinking collapse toggle.', tags: ['json', 'code', 'developer', 'tree', 'dark'], body, css, w: 420, h: 244 });
  }

  /* ----------------------------- SEGMENTED CONTROL --------------------------- */
  {
    const id = 'ui-segment-control', K = nsk(id);
    const segs = ['Day', 'Week', 'Month', 'Year'];
    const labels = segs.map((s, i) => T(s, { x: 54 + i * 88, y: 39, size: 12.5, weight: i === 0 ? 700 : 600, fill: i === 0 ? '#FFFFFF' : '#64748B', anchor: 'middle' })).join('');
    const body =
      `<rect x="8" y="10" width="364" height="44" rx="22" fill="#EEF2FF" stroke="#E0E7FF" stroke-width="1.5"/>` +
      `<rect class="${K.cls('glow')}" x="12" y="14" width="84" height="36" rx="18" fill="#4F46E5" opacity=".35"/>` +
      `<rect x="12" y="14" width="84" height="36" rx="18" fill="#4F46E5"/>` +
      labels;
    const css = anim(K, 'glow', '0%,100%{opacity:.25}50%{opacity:.55}', { dur: 3, ease: 'ease-in-out' });
    add({ id, name: 'Segmented Control', desc: 'Pill segmented control with four options and a softly pulsing active segment.', tags: ['segmented', 'tabs', 'control', 'filter', 'form'], body, css, w: 380, h: 64 });
  }

  /* ------------------------------- BOTTOM SHEET ------------------------------ */
  {
    const id = 'ui-bottom-sheet', K = nsk(id);
    const rows = [
      { ic: 'send', label: 'Copy link', note: 'heysvgs.dev/s/9f2a', color: '#4F46E5', bg: '#EEF2FF' },
      { ic: 'download', label: 'Download SVG', note: 'vector, 4 KB', color: '#0EA5E9', bg: '#E0F2FE' },
      { ic: 'image', label: 'Save as image', note: 'PNG · 2× retina', color: '#10B981', bg: '#D1FAE5' },
      { ic: 'trash', label: 'Delete design', note: 'cannot be undone', color: '#F43F5E', bg: '#FFE4E6' },
    ];
    const list = rows.map((r, i) => {
      const y = 116 + i * 52;
      return `<circle cx="46" cy="${y}" r="17" fill="${r.bg}"/>` +
        `<g transform="translate(37,${y - 9})" color="${r.color}">${icon(r.ic, 0, 0, 18)}</g>` +
        T(r.label, { x: 76, y: y + 5, size: 13, weight: 700, fill: r.label.startsWith('Delete') ? '#E11D48' : '#0F172A' }) +
        T(r.note, { x: 336, y: y + 5, size: 10.5, weight: 500, fill: '#94A3B8', anchor: 'end' }) +
        (i < rows.length - 1 ? `<path d="M76 ${y + 26} H336" stroke="#F1F5F9" stroke-width="1.5"/>` : '');
    }).join('');
    const body =
      `<rect x="8" y="8" width="364" height="18" rx="9" fill="#0F172A" opacity=".05"/>` +
      `<g class="${K.cls('up')}">` +
      `<rect x="8" y="18" width="364" height="342" rx="26" fill="#FFFFFF"/>` +
      `<rect x="174" y="32" width="32" height="4.5" rx="2.25" fill="#E2E8F0"/>` +
      T('Share this design', { x: 36, y: 70, size: 16, weight: 800, fill: '#0F172A' }) +
      T('Anyone with the link can view it.', { x: 36, y: 90, size: 11.5, weight: 500, fill: '#94A3B8' }) +
      list +
      `<rect x="28" y="318" width="324" height="42" rx="21" fill="#F1F5F9"/>` +
      T('Cancel', { x: 190, y: 344, size: 12.5, weight: 700, fill: '#475569', anchor: 'middle' }) +
      `</g>`;
    const css = anim(K, 'up', '0%{transform:translateY(30px);opacity:0}100%{transform:translateY(0);opacity:1}', { dur: 0.5, ease: 'cubic-bezier(.2,0,0,1)', iter: '1', fill: 'both' });
    add({ id, name: 'Bottom Sheet', desc: 'Mobile share sheet with grabber, four icon actions (copy, download, save, delete) and a cancel button that slides up on load.', tags: ['bottom-sheet', 'mobile', 'actions', 'share', 'modal'], body, css, w: 380, h: 370 });
  }

  /* ------------------------------ VOICE RECORDER ----------------------------- */
  {
    const id = 'ui-voice-recorder', K = nsk(id);
    const heights = [10, 18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 15, 23, 11, 19, 26];
    const bars = heights.map((hb, i) => {
      const g = i % 3;
      return `<rect class="${K.cls('bar' + g)}" x="${92 + i * 9}" y="${46 - hb / 2}" width="4" height="${hb}" rx="2" fill="#A5B4FC" style="transform-origin:${92 + i * 9 + 2}px 46px"/>`;
    }).join('');
    const body =
      `<rect x="8" y="16" width="344" height="60" rx="30" fill="#111827"/>` +
      `<circle class="${K.cls('ring')}" cx="44" cy="46" r="18" fill="none" stroke="#F43F5E" stroke-width="2"/>` +
      `<circle cx="44" cy="46" r="18" fill="#F43F5E"/>` +
      `<g transform="translate(35,37)" color="#FFFFFF">${icon('mic', 0, 0, 18)}</g>` +
      bars +
      T('00:42', { x: 258, y: 51, size: 13, weight: 700, fill: '#E5E7EB', family: MONO }) +
      `<circle cx="316" cy="46" r="16" fill="#F43F5E"/>` +
      `<rect x="310" y="40" width="12" height="12" rx="3" fill="#FFFFFF"/>`;
    const css =
      anim(K, 'ring', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.55);opacity:0}', { dur: 1.6, origin: '44px 46px' }) +
      anim(K, 'bar0', '0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}', { dur: 0.9, ease: 'ease-in-out' }) +
      anim(K, 'bar1', '0%,100%{transform:scaleY(1)}50%{transform:scaleY(.4)}', { dur: 1.1, ease: 'ease-in-out', delay: 0.15 }) +
      anim(K, 'bar2', '0%,100%{transform:scaleY(.6)}50%{transform:scaleY(1.1)}', { dur: 0.8, ease: 'ease-in-out', delay: 0.3 });
    add({ id, name: 'Voice Recorder', desc: 'Dark voice-recording pill with a pulsing mic orb, animated waveform bars, timer and a stop button.', tags: ['voice', 'recorder', 'audio', 'mic', 'player', 'dark'], body, css, w: 360, h: 92 });
  }

  /* ------------------------------ LIVE CURSORS ------------------------------- */
  {
    const id = 'ui-live-cursors', K = nsk(id);
    const dots = Array.from({ length: 56 }, (_, i) => {
      const x = 32 + (i % 14) * 28, y = 36 + Math.floor(i / 14) * 48;
      return `<circle cx="${x}" cy="${y}" r="1.4" fill="#E2E8F0"/>`;
    }).join('');
    const cursor = (x, y, color, name) =>
      `<g class="${K.cls(name.toLowerCase())}">` +
      `<path d="M${x} ${y} l14 11 -6.8 1.2 3.4 7.4 -4 1.8 -3.4 -7.5 -4.6 5.2 Z" fill="${color}" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<rect x="${x + 14}" y="${y + 14}" width="${name.length * 7.4 + 16}" height="22" rx="11" fill="${color}"/>` +
      T(name, { x: x + 22, y: y + 29, size: 10.5, weight: 700, fill: '#FFFFFF' }) +
      `</g>`;
    const body =
      `<rect x="8" y="8" width="424" height="244" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>` +
      dots +
      `<rect x="210" y="150" width="130" height="70" rx="10" fill="#EEF2FF" stroke="#818CF8" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      cursor(120, 92, '#6366F1', 'Mia') +
      cursor(300, 168, '#EC4899', 'Dev');
    const css =
      anim(K, 'mia', '0%,100%{transform:translate(0,0)}50%{transform:translate(6px,-5px)}', { dur: 4, ease: 'ease-in-out' }) +
      anim(K, 'dev', '0%,100%{transform:translate(0,0)}50%{transform:translate(-7px,6px)}', { dur: 5, ease: 'ease-in-out', delay: 0.6 });
    add({ id, name: 'Live Cursors', desc: 'Collaborative canvas with two floating named cursors and a dashed selection box on a dotted grid.', tags: ['collaboration', 'cursor', 'live', 'multiplayer', 'canvas'], body, css, w: 440, h: 260 });
  }

  return out;
}
