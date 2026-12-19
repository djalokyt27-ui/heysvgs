// Composite widgets: steppers, accordion, modals, sidebar, command palette,
// onboarding checklist, login card, pricing toggle and floating action button.
import { makeSvg, pal, nsk, usedTokens, MONO } from '../lib/core.mjs';
import { star5, heart, sparkle } from '../lib/shapes.mjs';
import { PAL, anim, T, grad, softShadow, icon } from '../lib/ui-helpers.mjs';

export function buildUiWidgets() {
  const out = [];
  const add = ({ id, name, desc, tags, body, css = '', defs = '', w, h }) => {
    const full = id.startsWith('ui-') ? id : `ui-${id}`;
    const tokens = usedTokens(defs + body + css);
    const svg = makeSvg({ id: full, category: 'ui', w, h, title: name, desc, body, css, defs, tokens });
    out.push({ id: full, category: 'ui', file: `ui/${full}.svg`, name, title: name, desc, tags: [...tags, 'ui', 'component'], tokens, animated: !!css.trim(), w, h, svg });
  };

  /* ---------------------------- STEPPER HORIZONTAL --------------------------- */
  {
    const id = 'ui-stepper-horizontal', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + grad(K, 'line', [[0, P.primary], [1, P.accent]]) + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.4, pad: 70 });
    const steps = [
      { x: 50, label: 'Account', sub: 'Done', state: 'done' },
      { x: 150, label: 'Shipping', sub: 'In progress', state: 'active' },
      { x: 250, label: 'Payment', sub: 'Pending', state: 'todo' },
      { x: 350, label: 'Review', sub: 'Pending', state: 'todo' },
    ];
    let body = `<rect x="50" y="33" width="300" height="5" rx="2.5" fill="${P.secondary}" opacity=".5"/>` +
      `<rect class="${K.cls('fill')}" x="50" y="33" width="100" height="5" rx="2.5" fill="${K.url('line')}" style="transform-origin:50px 35.5px"/>`;
    for (const s of steps) {
      if (s.state === 'done') {
        body += `<g filter="${K.url('sh')}"><circle cx="${s.x}" cy="36" r="20" fill="${P.primary}"/></g>` +
          `<path d="M${s.x - 8} 36 l5.5 5.5 l10 -11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (s.state === 'active') {
        body += `<circle class="${K.cls('ring')}" cx="${s.x}" cy="36" r="20" fill="none" stroke="${P.primary}" stroke-width="2.6"/>` +
          `<g filter="${K.url('sh')}"><circle cx="${s.x}" cy="36" r="20" fill="${K.url('grad')}"/></g>` +
          T('2', { x: s.x, y: 42, size: 16, weight: 800, fill: '#fff', anchor: 'middle' });
      } else {
        body += `<circle cx="${s.x}" cy="36" r="20" fill="#fff" stroke="${P.secondary}" stroke-width="2.4"/>`;
        body += T(String(steps.indexOf(s) + 1), { x: s.x, y: 42, size: 15, weight: 700, fill: P.ink, anchor: 'middle', opacity: 0.45 });
      }
      body += T(s.label, { x: s.x, y: 80, size: 13, weight: s.state === 'todo' ? 600 : 700, fill: s.state === 'todo' ? P.ink : P.ink, anchor: 'middle', opacity: s.state === 'todo' ? 0.55 : 1 });
      body += T(s.sub, { x: s.x, y: 96, size: 10.5, weight: 600, fill: s.state === 'active' ? P.primary : s.state === 'done' ? '#16A34A' : P.ink, anchor: 'middle', opacity: s.state === 'todo' ? 0.4 : 0.9 });
    }
    const css =
      anim(K, 'fill', '0%,100%{transform:scaleX(.55)}50%{transform:scaleX(1)}', { dur: 2.6, ease: 'ease-in-out' }) +
      anim(K, 'ring', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.55);opacity:0}', { dur: 1.8, origin: '150px 36px' });
    add({ id, name: 'Stepper — Horizontal Checkout', desc: 'Four-step checkout progress indicator: Account done, Shipping active, Payment and Review pending.', tags: ['stepper', 'steps', 'progress', 'checkout', 'wizard', 'onboarding'], body, css, defs, w: 400, h: 112 });
  }

  /* ----------------------------- STEPPER VERTICAL ---------------------------- */
  {
    const id = 'ui-stepper-vertical', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.4, pad: 70 });
    const steps = [
      { y: 34, t: 'Order placed', s: 'Today, 9:12 AM', st: 'done', ic: 'check' },
      { y: 94, t: 'Packed & labelled', s: 'Today, 11:40 AM', st: 'done', ic: 'check' },
      { y: 154, t: 'In transit', s: 'Out for delivery — arriving today', st: 'active', ic: 'zap' },
      { y: 214, t: 'Delivered', s: 'Estimated 4:00 – 6:00 PM', st: 'todo', ic: 'home' },
    ];
    let body = `<rect x="33" y="34" width="4" height="180" rx="2" fill="${P.secondary}" opacity=".45"/>` +
      `<rect class="${K.cls('fill')}" x="33" y="34" width="4" height="72" rx="2" fill="${K.url('grad')}" style="transform-origin:35px 34px"/>`;
    for (const s of steps) {
      if (s.st === 'done') body += `<circle cx="35" cy="${s.y}" r="16" fill="${P.primary}"/><path d="M${35 - 6} ${s.y} l4.5 4.5 l8 -9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
      else if (s.st === 'active') body += `<circle class="${K.cls('ring')}" cx="35" cy="${s.y}" r="16" fill="none" stroke="${P.primary}" stroke-width="2.4"/><g filter="${K.url('sh')}"><circle cx="35" cy="${s.y}" r="16" fill="${K.url('grad')}"/></g><g transform="translate(25,${s.y - 10}) scale(.84)" color="#fff">${icon('zap', 0, 0, 24)}</g>`;
      else body += `<circle cx="35" cy="${s.y}" r="16" fill="#fff" stroke="${P.secondary}" stroke-width="2.2"/><g transform="translate(25,${s.y - 10}) scale(.84)" color="${P.ink}" opacity=".4">${icon(s.ic, 0, 0, 24)}</g>`;
      if (s.st === 'todo' && s.ic === 'home') body = body.replace(`<path d="M22 20.5 34 9l12 11.5V33h-8v-8h-8v8h-8z"`, `<path d="M22 20.5 34 9l12 11.5V33h-8v-8h-8v8h-8z"`);
      body += T(s.t, { x: 64, y: s.y - 2, size: 14.5, weight: s.st === 'todo' ? 600 : 700, fill: P.ink, opacity: s.st === 'todo' ? 0.55 : 1 }) +
        T(s.s, { x: 64, y: s.y + 15, size: 11.5, weight: 500, fill: s.st === 'active' ? P.primary : P.ink, opacity: s.st === 'active' ? 1 : 0.55 }) +
        (s.st === 'active' ? `<rect x="198" y="${s.y - 12}" width="58" height="24" rx="12" fill="${P.accent}" fill-opacity=".2"/>` + T('Live', { x: 227, y: s.y + 4.5, size: 11, weight: 700, fill: '#B45309', anchor: 'middle' }) : '');
    }
    const css =
      anim(K, 'fill', '0%,100%{transform:scaleY(.75)}50%{transform:scaleY(1)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'ring', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.6);opacity:0}', { dur: 1.8, origin: '35px 154px' });
    add({ id, name: 'Stepper — Order Tracking', desc: 'Vertical package tracking timeline with two completed steps, an active "In transit" step and an upcoming delivery.', tags: ['stepper', 'timeline', 'tracking', 'order', 'vertical', 'progress'], body, css, defs, w: 280, h: 262 });
  }

  /* --------------------------------- ACCORDION ------------------------------- */
  {
    const id = 'ui-accordion', K = nsk(id), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 8, blur: 12, color: '#312E81', opacity: 0.12, pad: 18 }) + grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]);
    const items = [
      { t: 'Can I customise the colours?', open: true },
      { t: 'Do the animations work in <img> tags?' },
      { t: 'Is there a commercial licence?' },
    ];
    let body = `<g filter="${K.url('sh')}"><rect x="10" y="10" width="340" height="240" rx="22" fill="#FFFFFF"/></g>`;
    let y = 22;
    items.forEach((it, i) => {
      const h = it.open ? 122 : 58;
      if (it.open) body += `<rect x="18" y="${y}" width="324" height="${h - 6}" rx="16" fill="${P.surface}"/>`;
      body += T(it.t, { x: 34, y: y + (it.open ? 30 : 35), size: 14, weight: 700, fill: P.ink });
      body += `<circle cx="314" cy="${y + (it.open ? 24 : 29)}" r="12" fill="${it.open ? K.url('grad') : P.surface}"/>`;
      if (it.open) {
        body += `<g class="${K.cls('chev')}" style="transform-box:view-box;transform-origin:314px ${y + 24}px"><path d="M309 ${y + 21} l5 5 l5 -5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        body += T('Yes! Every asset exposes CSS custom properties like', { x: 34, y: y + 56, size: 12.5, weight: 500, fill: P.ink, opacity: 0.65 }) +
          T('--svg-primary and --svg-accent. Override them in your', { x: 34, y: y + 73, size: 12.5, weight: 500, fill: P.ink, opacity: 0.65 }) +
          T('stylesheet when inlining the SVG — no rebuild needed.', { x: 34, y: y + 90, size: 12.5, weight: 500, fill: P.ink, opacity: 0.65 });
      } else {
        body += `<g class="${K.cls('chev')}" style="transform-box:view-box;transform-origin:314px ${y + 29}px;animation-delay:calc(-${(i * 0.4).toFixed(1)}s * var(--svg-speed, 1))"><path d="M309 ${y + 27} l5 5 l5 -5" fill="none" stroke="${P.ink}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      }
      if (i < items.length - 1) body += `<path d="M34 ${y + h - 3} H326" stroke="${P.secondary}" stroke-opacity=".45" stroke-width="1.3"/>`;
      y += h;
    });
    const css = anim(K, 'chev', '0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}', { dur: 2, ease: 'ease-in-out' });
    add({ id, name: 'Accordion — FAQ', desc: 'FAQ accordion with the first item expanded to show an answer and animated chevrons on the closed rows.', tags: ['accordion', 'faq', 'collapse', 'expand', 'toggle', 'questions'], body, css, defs, w: 360, h: 260 });
  }

  /* ------------------------------ MODAL CONFIRM ------------------------------ */
  {
    const id = 'ui-modal-confirm', K = nsk(id), P = pal('indigo');
    const defs = softShadow(K, 'sh', { dy: 14, blur: 18, color: '#1E1B4B', opacity: 0.24, pad: 20 }) + grad(K, 'danger', [[0, '#FB7185'], [1, '#E11D48']]);
    const body =
      `<g filter="${K.url('sh')}"><rect x="14" y="14" width="332" height="212" rx="24" fill="#FFFFFF"/></g>` +
      `<circle class="${K.cls('ring')}" cx="180" cy="62" r="24" fill="none" stroke="#FB7185" stroke-width="2.4"/>` +
      `<g filter="${K.url('sh')}"><circle cx="180" cy="62" r="24" fill="${K.url('danger')}"/></g>` +
      `<g transform="translate(167,49) scale(1.08)" color="#fff">${icon('trash', 0, 0, 24)}</g>` +
      T('Delete project?', { x: 180, y: 112, size: 19, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('This will permanently remove “Aurora Dashboard” and', { x: 180, y: 134, size: 12.5, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.62 }) +
      T('all 24 of its files. This action cannot be undone.', { x: 180, y: 151, size: 12.5, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.62 }) +
      `<rect x="48" y="170" width="134" height="40" rx="20" fill="#FFFFFF" stroke="${P.secondary}" stroke-width="1.8"/>` +
      T('Cancel', { x: 115, y: 195, size: 13.5, weight: 700, fill: P.ink, anchor: 'middle' }) +
      `<rect class="${K.cls('btn')}" x="192" y="170" width="120" height="40" rx="20" fill="#E11D48"/>` +
      T('Delete', { x: 252, y: 195, size: 13.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'ring', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.6);opacity:0}', { dur: 2, origin: '180px 62px' }) +
      anim(K, 'btn', '0%,100%{transform:scale(1)}50%{transform:scale(1.04)}', { dur: 2, ease: 'ease-in-out', origin: '252px 190px' });
    add({ id, name: 'Modal — Delete Confirmation', desc: 'Confirmation dialog asking to delete a project, with a pulsing trash icon and cancel / delete buttons.', tags: ['modal', 'dialog', 'confirm', 'delete', 'danger', 'alert'], body, css, defs, w: 360, h: 240 });
  }

  /* ------------------------------ MODAL SUCCESS ------------------------------ */
  {
    const id = 'ui-modal-success', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'grad', [[0, '#22C55E'], [1, '#10B981']], 'd') + softShadow(K, 'sh', { dy: 14, blur: 18, color: '#064E3B', opacity: 0.24, pad: 20 });
    const confetti = [[64, 44, '#F43F5E', 'sq'], [298, 56, '#FBBF24', 'ci'], [84, 98, '#3B82F6', 'ci'], [288, 108, '#A855F7', 'sq'], [52, 146, '#FBBF24', 'ci'], [310, 154, '#22C55E', 'sq'], [104, 30, '#A855F7', 'sq']];
    const body =
      `<g filter="${K.url('sh')}"><rect x="18" y="18" width="324" height="244" rx="26" fill="#FFFFFF"/></g>` +
      `<circle class="${K.cls('ring')}" cx="180" cy="84" r="38" fill="none" stroke="#22C55E" stroke-width="3"/>` +
      `<circle class="${K.cls('ring2')}" cx="180" cy="84" r="38" fill="none" stroke="#34D399" stroke-width="3"/>` +
      `<g filter="${K.url('sh')}"><circle cx="180" cy="84" r="38" fill="${K.url('grad')}"/></g>` +
      `<path class="${K.cls('tick')}" d="M164 84 l11 11 l21 -24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="52"/>` +
      confetti.map(([x, y, c, k], i) => k === 'sq'
        ? `<rect class="${K.cls('cf')}" x="${x - 4}" y="${y - 4}" width="8" height="8" rx="2" fill="${c}" style="animation-delay:calc(-${(i * 0.3).toFixed(1)}s * var(--svg-speed, 1))"/>`
        : `<circle class="${K.cls('cf')}" cx="${x}" cy="${y}" r="4.5" fill="${c}" style="animation-delay:calc(-${(i * 0.3).toFixed(1)}s * var(--svg-speed, 1))"/>`
      ).join('') +
      T('Payment successful!', { x: 180, y: 156, size: 20, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Your order #HS-20481 is confirmed. A receipt is on its way', { x: 180, y: 180, size: 12.5, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.62 }) +
      T('to your inbox — enjoy the new assets!', { x: 180, y: 197, size: 12.5, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.62 }) +
      `<rect x="88" y="214" width="184" height="36" rx="18" fill="${K.url('grad')}"/>` +
      T('Awesome, thanks!', { x: 180, y: 237, size: 13.5, weight: 700, fill: '#fff', anchor: 'middle' });
    const css =
      anim(K, 'ring', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.9);opacity:0}', { dur: 2.2, origin: '180px 84px' }) +
      anim(K, 'ring2', '0%{transform:scale(1);opacity:.6}100%{transform:scale(2.6);opacity:0}', { dur: 2.2, origin: '180px 84px', delay: 0.7 }) +
      anim(K, 'tick', '0%{stroke-dashoffset:52}28%,100%{stroke-dashoffset:0}', { dur: 2.8, ease: 'ease-out' }) +
      anim(K, 'cf', '0%{transform:translateY(-8px) rotate(0deg);opacity:0}25%{opacity:1}100%{transform:translateY(16px) rotate(180deg);opacity:0}', { dur: 2.4, ease: 'ease-in-out', origin: 'self' });
    add({ id, name: 'Modal — Payment Success', desc: 'Celebration dialog with a gradient check mark, expanding rings, confetti and a confirmation message.', tags: ['modal', 'success', 'payment', 'confetti', 'checkout', 'dialog'], body, css, defs, w: 360, h: 280 });
  }

  /* --------------------------------- SIDEBAR -------------------------------- */
  {
    const id = 'ui-sidebar', K = nsk(id), P = pal(PAL({ primary: '#818CF8', deep: '#4338CA', secondary: '#312E81', accent: '#22D3EE', surface: '#1E1B4B', ink: '#E0E7FF' }));
    const defs = grad(K, 'bg', [[0, '#0F172A'], [1, '#1E1B4B']], 'd') + grad(K, 'active', [[0, '#6366F1'], [1, '#8B5CF6']]) + grad(K, 'logo', [[0, '#818CF8'], [1, '#22D3EE']]) + softShadow(K, 'sh', { dy: 12, blur: 14, color: '#0F172A', opacity: 0.3, pad: 14 });
    const items = [
      { t: 'Dashboard', ic: 'home', active: true, y: 96 },
      { t: 'Analytics', ic: 'chart', y: 142 },
      { t: 'Projects', ic: 'folder', y: 188, badge: '3' },
      { t: 'Messages', ic: 'chat', y: 234, badge: '9+' },
      { t: 'Settings', ic: 'gear', y: 280 },
    ];
    let body =
      `<g filter="${K.url('sh')}"><rect x="8" y="8" width="214" height="364" rx="24" fill="${K.url('bg')}"/></g>` +
      `<rect x="28" y="28" width="34" height="34" rx="11" fill="${K.url('logo')}"/><path d="${sparkle(45, 45, 8, 2.4)}" fill="#fff"/>` +
      T('Acme Studio', { x: 72, y: 44, size: 15, weight: 800, fill: '#fff' }) +
      T('Workspace', { x: 72, y: 59, size: 10.5, weight: 600, fill: '#A5B4FC', opacity: 0.8 }) +
      `<rect x="20" y="88" width="190" height="42" rx="14" fill="${K.url('active')}"/>` +
      `<path class="${K.cls('ind')}" d="M20 100 V118" stroke="#22D3EE" stroke-width="4" stroke-linecap="round"/>`;
    for (const it of items) {
      const col = it.active ? '#fff' : '#A5B4FC';
      if (!it.active) body += `<rect x="20" y="${it.y - 8}" width="190" height="42" rx="14" fill="#fff" fill-opacity="0"/>`;
      body += `<g transform="translate(34,${it.y + 3}) scale(.9)" color="${col}">${icon(it.ic, 0, 0, 24)}</g>` +
        T(it.t, { x: 64, y: it.y + 24, size: 14, weight: it.active ? 700 : 600, fill: col });
      if (it.badge) {
        body += `<circle class="${it.badge === '3' ? K.cls('badge') : ''}" cx="${it.badge === '3' ? 190 : 190}" cy="${it.y + 14}" r="${it.badge === '3' ? 11 : 13}" fill="${it.badge === '3' ? '#F43F5E' : '#22D3EE'}"/>` +
          T(it.badge, { x: 190, y: it.y + 18, size: it.badge === '3' ? 11.5 : 10.5, weight: 800, fill: it.badge === '3' ? '#fff' : '#0F172A', anchor: 'middle' });
      }
    }
    body +=
      `<path d="M28 318 H204" stroke="#fff" stroke-opacity=".1" stroke-width="1.4"/>` +
      `<circle cx="46" cy="344" r="16" fill="${K.url('logo')}"/>` + T('AK', { x: 46, y: 348.5, size: 11.5, weight: 800, fill: '#fff', anchor: 'middle' }) +
      T('Alex Kim', { x: 70, y: 341, size: 12.5, weight: 700, fill: '#fff' }) +
      T('Pro plan', { x: 70, y: 356, size: 10.5, weight: 600, fill: '#A5B4FC', opacity: 0.8 }) +
      `<circle cx="192" cy="344" r="3" fill="#22C55E"/>`;
    const css =
      anim(K, 'badge', '0%,100%{transform:scale(1)}50%{transform:scale(1.18)}', { dur: 1.8, ease: 'ease-in-out', origin: '190px 202px' }) +
      anim(K, 'ind', '0%,100%{opacity:1}50%{opacity:.4}', { dur: 2, ease: 'ease-in-out' });
    add({ id, name: 'Sidebar — Dashboard Navigation', desc: 'Dark rounded app sidebar with logo, active gradient menu item, notification badges and a user footer.', tags: ['sidebar', 'navigation', 'dashboard', 'menu', 'dark', 'app'], body, css, defs, w: 230, h: 380 });
  }

  /* ----------------------------- COMMAND PALETTE ----------------------------- */
  {
    const id = 'ui-command-palette', K = nsk(id), P = pal(PAL({ primary: '#818CF8', deep: '#4338CA', secondary: '#334155', accent: '#22D3EE', surface: '#1E293B', ink: '#F1F5F9' }));
    const defs = grad(K, 'bg', [[0, '#0F172A'], [1, '#111827']], 'd') + grad(K, 'hi', [[0, '#6366F1', 0.9], [1, '#8B5CF6', 0.55]]) + softShadow(K, 'sh', { dy: 14, blur: 18, color: '#020617', opacity: 0.4, pad: 14 });
    const rows = [
      { t: 'Create new project', k: 'Ctrl N', ic: 'plus' },
      { t: 'Invite team member', k: 'Ctrl I', ic: 'user' },
      { t: 'Search documentation', k: 'Ctrl K', ic: 'search' },
      { t: 'Toggle dark mode', k: 'Ctrl D', ic: 'moon' },
      { t: 'Open settings', k: 'Ctrl ,', ic: 'gear' },
    ];
    let body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="400" height="300" rx="22" fill="${K.url('bg')}" stroke="#334155" stroke-width="1.4"/></g>` +
      `<g transform="translate(28,26) scale(1)" color="#94A3B8">${icon('search', 0, 0, 24)}</g>` +
      T('Type a command or search…', { x: 62, y: 44, size: 15, weight: 500, fill: '#94A3B8' }) +
      `<rect class="${K.cls('caret')}" x="272" y="28" width="2" height="20" rx="1" fill="#818CF8"/>` +
      `<rect x="334" y="26" width="56" height="24" rx="8" fill="#334155"/>` + T('ESC', { x: 362, y: 42, size: 10.5, weight: 800, fill: '#CBD5E1', anchor: 'middle', spacing: 0.6 }) +
      `<path d="M10 64 H410" stroke="#334155" stroke-width="1.4"/>` +
      T('SUGGESTIONS', { x: 28, y: 88, size: 10.5, weight: 800, fill: '#64748B', spacing: 1.4 });
    rows.forEach((r, i) => {
      const y = 94 + i * 36;
      body += (i === 1 ? `<rect class="${K.cls('hi')}" x="20" y="${y}" width="380" height="34" rx="12" fill="${K.url('hi')}"/>` : '') +
        `<g transform="translate(32,${y + 5}) scale(.86)" color="${i === 1 ? '#fff' : '#94A3B8'}">${icon(r.ic, 0, 0, 24)}</g>` +
        T(r.t, { x: 66, y: y + 22, size: 13.5, weight: i === 1 ? 700 : 500, fill: i === 1 ? '#fff' : '#CBD5E1' }) +
        `<rect x="332" y="${y + 6}" width="${46 + (r.k.length - 6) * 6}" height="22" rx="7" fill="#0F172A" fill-opacity=".45" stroke="#fff" stroke-opacity=".14" stroke-width="1"/>` +
        T(r.k, { x: 332 + (46 + (r.k.length - 6) * 6) / 2, y: y + 20.5, size: 9.5, weight: 700, fill: i === 1 ? '#fff' : '#94A3B8', anchor: 'middle' });
    });
    body +=
      `<path d="M10 282 H410" stroke="#334155" stroke-width="1.4"/>` +
      `<path d="M34 293 l-5 4.5 l5 4.5 M30 297.5 H40" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('to navigate', { x: 50, y: 301, size: 11, weight: 500, fill: '#64748B' }) +
      T('Enter to select', { x: 142, y: 301, size: 11, weight: 500, fill: '#64748B' }) +
      T('esc to close', { x: 394, y: 301, size: 11, weight: 500, fill: '#64748B', anchor: 'end' }) +
      `<path d="M116 293 v8 M112 297 l4 4 l4 -4" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    const css =
      anim(K, 'hi', '0%,100%{transform:translateY(0)}50%{transform:translateY(36px)}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'caret', '0%,49%{opacity:1}50%,100%{opacity:0}', { dur: 1, ease: 'steps(1,end)' });
    add({ id, name: 'Command Palette', desc: 'Dark command menu (Ctrl+K) with search field, shortcut hints and a highlight gliding down the suggestions.', tags: ['command', 'palette', 'search', 'menu', 'shortcuts', 'dark', 'spotlight'], body, css, defs, w: 420, h: 320 });
  }

  /* --------------------------- ONBOARDING CHECKLIST -------------------------- */
  {
    const id = 'ui-onboarding-checklist', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'grad', [[0, P.primary], [1, '#8B5CF6']]) + grad(K, 'bar', [[0, P.primary], [1, '#22D3EE']]) + softShadow(K, 'sh', { dy: 10, blur: 14, color: '#312E81', opacity: 0.16, pad: 18 });
    const items = [
      { t: 'Create your account', s: 'Done · just now', done: true },
      { t: 'Choose a workspace template', s: 'Done · 2 min ago', done: true },
      { t: 'Invite your teammates', s: '2 of 5 invited', done: false, active: true },
      { t: 'Publish your first project', s: 'Locked until step 3', done: false, locked: true },
    ];
    let body =
      `<g filter="${K.url('sh')}"><rect x="10" y="10" width="300" height="284" rx="24" fill="#FFFFFF"/></g>` +
      T('Set up your workspace', { x: 30, y: 40, size: 17, weight: 800, fill: P.ink }) +
      T('2 of 4 steps complete', { x: 30, y: 58, size: 11.5, weight: 700, fill: P.primary }) +
      T('50%', { x: 290, y: 58, size: 11.5, weight: 700, fill: P.ink, anchor: 'end', opacity: 0.5 }) +
      `<rect x="30" y="66" width="260" height="8" rx="4" fill="${P.secondary}" opacity=".5"/>` +
      `<rect class="${K.cls('bar')}" x="30" y="66" width="130" height="8" rx="4" fill="${K.url('bar')}" style="transform-origin:30px 70px"/>` +
      `<path class="${K.cls('shine')}" d="M30 70 h130" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" stroke-dasharray="18 112"/>`;
    items.forEach((it, i) => {
      const y = 84 + i * 44;
      if (it.active) body += `<rect x="20" y="${y}" width="280" height="42" rx="14" fill="${P.surface}" stroke="${P.primary}" stroke-opacity=".35" stroke-width="1.5"/>`;
      const cx = 42, cy = y + 21;
      if (it.done) {
        body += `<circle cx="${cx}" cy="${cy}" r="13" fill="${P.primary}"/><path class="${K.cls('tick')}" d="M${cx - 5.5} ${cy} l4 4 l7 -8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="18" style="animation-delay:calc(-${(1.3 + i * 0.6).toFixed(1)}s * var(--svg-speed, 1))"/>`;
      } else if (it.active) {
        body += `<circle class="${K.cls('ping')}" cx="${cx}" cy="${cy}" r="13" fill="none" stroke="${P.primary}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="13" fill="#fff" stroke="${P.primary}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="5" fill="${P.primary}"/>`;
      } else {
        body += `<circle cx="${cx}" cy="${cy}" r="13" fill="${P.surface}" stroke="${P.secondary}" stroke-width="2"/>` +
          `<g transform="translate(${cx - 7.5},${cy - 7.5}) scale(.625)" color="${P.ink}" opacity=".4">${icon('lock', 0, 0, 24)}</g>`;
      }
      body += T(it.t, { x: 64, y: y + 19, size: 13.5, weight: it.done ? 600 : 700, fill: P.ink, opacity: it.done ? 0.6 : 1 }) +
        T(it.s, { x: 64, y: y + 34, size: 11, weight: 500, fill: it.active ? P.primary : P.ink, opacity: it.active ? 1 : 0.5 });
      if (it.active) body += `<circle cx="266" cy="${cy}" r="12" fill="${K.url('grad')}"/><path d="M260 ${cy} H271 M266 ${cy - 5} L271 ${cy} L266 ${cy + 5}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="${K.cls('go')}"/>`;
    });
    body += T('Finish setup to unlock your 14-day Pro trial', { x: 30, y: 280, size: 11, weight: 600, fill: P.ink, anchor: 'start', opacity: 0.5 });
    const css =
      anim(K, 'tick', '0%{stroke-dashoffset:18}22%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:18}', { dur: 4.4, ease: 'ease-out' }) +
      anim(K, 'bar', '0%,100%{transform:scaleX(.5)}50%{transform:scaleX(.7)}', { dur: 3, ease: 'ease-in-out' }) +
      anim(K, 'shine', '0%{transform:translateX(0)}60%,100%{transform:translateX(130px)}', { dur: 2.4, ease: 'ease-in-out' }) +
      anim(K, 'ping', '0%{transform:scale(1);opacity:.7}100%{transform:scale(1.65);opacity:0}', { dur: 1.9, origin: '42px 193px' }) +
      anim(K, 'go', '0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}', { dur: 1.5, ease: 'ease-in-out' });
    add({ id, name: 'Onboarding Checklist', desc: 'Getting-started checklist card with progress bar, animated completed ticks, an active step and a locked step.', tags: ['onboarding', 'checklist', 'tasks', 'progress', 'setup', 'getting-started'], body, css, defs, w: 320, h: 304 });
  }

  /* -------------------------------- LOGIN CARD ------------------------------- */
  {
    const id = 'ui-card-login', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'btn', [[0, P.primary], [1, '#8B5CF6']]) + grad(K, 'logo', [[0, '#6366F1'], [1, '#22D3EE']]) + softShadow(K, 'sh', { dy: 12, blur: 16, color: '#312E81', opacity: 0.18, pad: 16 });
    const body =
      `<g filter="${K.url('sh')}"><rect x="12" y="12" width="296" height="336" rx="26" fill="#FFFFFF"/></g>` +
      `<rect x="144" y="30" width="32" height="32" rx="10" fill="${K.url('logo')}"/><path d="${sparkle(160, 46, 7.5, 2.2)}" fill="#fff"/>` +
      T('Welcome back', { x: 160, y: 88, size: 20, weight: 800, fill: P.ink, anchor: 'middle' }) +
      T('Sign in to continue to your dashboard', { x: 160, y: 107, size: 12, weight: 500, fill: P.ink, anchor: 'middle', opacity: 0.55 }) +
      T('Email', { x: 32, y: 136, size: 12, weight: 700, fill: P.ink }) +
      `<rect x="30" y="144" width="260" height="40" rx="12" fill="#fff" stroke="${P.secondary}" stroke-width="1.8"/>` +
      `<g transform="translate(42,153) scale(.86)" color="${P.ink}" opacity=".55">${icon('mail', 0, 0, 24)}</g>` +
      T('alex@studio.co', { x: 72, y: 169, size: 13, weight: 500, fill: P.ink }) +
      T('Password', { x: 32, y: 206, size: 12, weight: 700, fill: P.ink }) +
      T('Forgot password?', { x: 290, y: 206, size: 11.5, weight: 700, fill: P.primary, anchor: 'end' }) +
      `<rect x="30" y="214" width="260" height="40" rx="12" fill="#fff" stroke="${P.primary}" stroke-width="2"/>` +
      `<rect x="30" y="214" width="260" height="40" rx="12" fill="${P.primary}" opacity=".08"/>` +
      `<g transform="translate(42,223) scale(.86)" color="${P.deep}">${icon('lock', 0, 0, 24)}</g>` +
      T('••••••••••', { x: 72, y: 239, size: 15, weight: 700, fill: P.ink, spacing: 1.5 }) +
      `<g transform="translate(258,223) scale(.86)" color="${P.ink}" opacity=".5">${icon('eyeOff', 0, 0, 24)}</g>` +
      `<circle class="${K.cls('pop')}" cx="44" cy="276" r="8" fill="${P.primary}"/><path d="M40.5 276 l2.4 2.5 l4.6 -5.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
      T('Remember me for 30 days', { x: 60, y: 280, size: 12, weight: 500, fill: P.ink, opacity: 0.7 }) +
      `<rect x="30" y="296" width="260" height="42" rx="21" fill="${K.url('btn')}"/>` +
      `<g class="${K.cls('spin')}" style="transform-box:view-box;transform-origin:88px 317px"><circle cx="88" cy="317" r="7" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.6"/><path d="M88 310 A7 7 0 0 1 95 317" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>` +
      T('Signing in…', { x: 166, y: 322, size: 14, weight: 700, fill: '#fff', anchor: 'middle' }) +
      `<circle class="${K.cls('dot')}" cx="230" cy="317" r="2.6" fill="#fff"/><circle class="${K.cls('dot')}" cx="240" cy="317" r="2.6" fill="#fff" style="animation-delay:-.4s"/><circle class="${K.cls('dot')}" cx="250" cy="317" r="2.6" fill="#fff" style="animation-delay:-.8s"/>`;
    const css =
      anim(K, 'spin', 'to{transform:rotate(360deg)}', { dur: 0.9, ease: 'linear', origin: '88px 317px' }) +
      anim(K, 'dot', '0%,100%{opacity:.3}50%{opacity:1}', { dur: 1.1 }) +
      anim(K, 'pop', '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}', { dur: 2.2, ease: 'ease-in-out', origin: '44px 276px' });
    add({ id, name: 'Login Card — Signing In', desc: 'Polished sign-in card with email and password fields, remember-me checkbox and a loading submit button.', tags: ['login', 'signin', 'auth', 'form', 'account', 'loading'], body, css, defs, w: 320, h: 360 });
  }

  /* ------------------------------ PRICING TOGGLE ----------------------------- */
  {
    const id = 'ui-pricing-toggle', K = nsk(id), P = pal('indigo');
    const defs = grad(K, 'knob', [[0, P.primary], [1, '#8B5CF6']]) + softShadow(K, 'sh', { dy: 4, blur: 5, color: P.deep, opacity: 0.4, pad: 60 });
    const body =
      `<rect x="8" y="16" width="164" height="42" rx="21" fill="${P.surface}" stroke="${P.secondary}" stroke-width="1.6"/>` +
      `<rect x="12" y="20" width="78" height="34" rx="17" fill="${K.url('knob')}" class="${K.cls('knob')}"/>` +
      `<text x="52" y="42" text-anchor="middle" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#fff">Monthly</text>` +
      `<text x="130" y="42" text-anchor="middle" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="${P.ink}" opacity=".65">Yearly</text>` +
      `<g class="${K.cls('badge')}"><rect x="182" y="24" width="58" height="26" rx="13" fill="#22C55E"/><path d="${sparkle(194, 37, 5, 1.5)}" fill="#fff"/>` +
      `<text x="218" y="41.5" text-anchor="middle" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="10.5" font-weight="800" fill="#fff">-20%</text></g>`;
    const css =
      anim(K, 'knob', '0%,15%,100%{transform:translateX(0)}45%,65%{transform:translateX(72px)}', { dur: 3.6, ease: 'ease-in-out' }) +
      anim(K, 'badge', '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}', { dur: 2.4, ease: 'ease-in-out', origin: '211px 37px' });
    add({ id, name: 'Pricing Toggle — Monthly / Yearly', desc: 'Segmented billing period switch with a sliding gradient knob and a bouncing “-20%” save badge.', tags: ['pricing', 'toggle', 'billing', 'monthly', 'yearly', 'switch'], body, css, defs, w: 250, h: 74 });
  }

  /* -------------------------------- FAB + MENU ------------------------------- */
  {
    const id = 'ui-fab-menu', K = nsk(id);
    const defs = grad(K, 'fab', [[0, '#6366F1'], [1, '#8B5CF6']], 'd') + grad(K, 'f2', [[0, '#F472B6'], [1, '#FB7185']]) + grad(K, 'f3', [[0, '#22D3EE'], [1, '#3B82F6']]) + softShadow(K, 'sh', { dy: 8, blur: 10, color: '#312E81', opacity: 0.3, pad: 40 });
    const body =
      `<circle class="${K.cls('ring')}" cx="66" cy="66" r="28" fill="none" stroke="#6366F1" stroke-width="2.6"/>` +
      `<g class="${K.cls('mini')}"><g filter="${K.url('sh')}"><circle cx="22" cy="40" r="15" fill="${K.url('f3')}"/></g><g transform="translate(15,33) scale(.58)" color="#fff">${icon('mail', 0, 0, 24)}</g></g>` +
      `<g class="${K.cls('mini2')}"><g filter="${K.url('sh')}"><circle cx="110" cy="40" r="15" fill="${K.url('f2')}"/></g><g transform="translate(103,33) scale(.58)" color="#fff">${icon('heart', 0, 0, 24)}</g></g>` +
      `<g filter="${K.url('sh')}"><circle cx="66" cy="66" r="26" fill="${K.url('fab')}"/></g>` +
      `<circle cx="66" cy="66" r="26" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6"/>` +
      `<g class="${K.cls('plus')}" style="transform-box:view-box;transform-origin:66px 66px"><path d="M56 66 H76 M66 56 V76" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
    const css =
      anim(K, 'plus', '0%,100%{transform:rotate(0deg)}50%{transform:rotate(135deg)}', { dur: 3.2, ease: 'cubic-bezier(.5,0,.2,1)' }) +
      anim(K, 'ring', '0%{transform:scale(1);opacity:.6}100%{transform:scale(1.55);opacity:0}', { dur: 2, origin: '66px 66px' }) +
      anim(K, 'mini', '0%,100%{transform:translate(0px,0px) scale(.7);opacity:.35}45%,65%{transform:translate(-8px,-8px) scale(1);opacity:1}', { dur: 3.2, ease: 'ease-in-out' }) +
      anim(K, 'mini2', '0%,100%{transform:translate(0px,0px) scale(.7);opacity:.35}45%,65%{transform:translate(8px,-8px) scale(1);opacity:1}', { dur: 3.2, ease: 'ease-in-out' });
    add({ id, name: 'Floating Action Button — Speed Dial', desc: 'Gradient FAB that rotates its plus into an X while two mini action buttons fan out.', tags: ['fab', 'floating', 'action', 'speed-dial', 'mobile', 'menu', 'button'], body, css, defs, w: 132, h: 112 });
  }

  return out;
}
