/* Hackpack UI kit behavior — tabs, toggles, toasts, copy buttons, reveals.
   No dependencies. Works on the style websites and the main gallery lab. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Toasts ───────────────────────────────────────────────────────────────
  let toastEl = null;
  let toastTimer = 0;

  function ensureToast() {
    if (toastEl) return toastEl;
    const host = document.querySelector('[data-style]') || document.body;
    toastEl = document.createElement('div');
    toastEl.className = 'k-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    host.appendChild(toastEl);
    return toastEl;
  }

  function toast(message) {
    const el = ensureToast();
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  // ── Clipboard ────────────────────────────────────────────────────────────
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // fall through
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  // ── Clicks: copy, toast buttons, tabs ────────────────────────────────────
  document.addEventListener('click', async (event) => {
    const copyButton = event.target.closest('[data-copy-snippet]');
    if (copyButton) {
      const scope = copyButton.closest('.st-comp, .lab-demo, [data-snippet-scope]') || document;
      const source = scope.querySelector('template.k-snippet, code.k-snippet, script.k-snippet');
      if (!source) return;
      const text = source.tagName === 'TEMPLATE' ? source.innerHTML : source.textContent;
      const ok = await writeClipboard(text.trim());
      if (!ok) {
        toast('Copy is blocked here. Select the code manually.');
        return;
      }
      const label = copyButton.textContent;
      copyButton.textContent = 'Copied!';
      copyButton.classList.add('is-done');
      clearTimeout(copyButton._t);
      copyButton._t = setTimeout(() => {
        copyButton.textContent = label;
        copyButton.classList.remove('is-done');
      }, 1600);
      toast('Snippet copied');
      return;
    }

    const toastButton = event.target.closest('[data-toast]');
    if (toastButton) {
      toast(toastButton.getAttribute('data-toast') || 'Saved');
      return;
    }

    const toggle = event.target.closest('.k-toggle');
    if (toggle) {
      const next = toggle.getAttribute('aria-checked') !== 'true';
      toggle.setAttribute('aria-checked', String(next));
      if (toggle.hasAttribute('data-toggle-label')) {
        const target = document.querySelector(toggle.getAttribute('data-toggle-label'));
        if (target) target.textContent = next ? toggle.dataset.on || 'On' : toggle.dataset.off || 'Off';
      }
      return;
    }

    const tab = event.target.closest('.k-tab');
    if (tab) {
      const tabs = tab.closest('.k-tabs');
      const wrap = tabs ? tabs.parentElement : null;
      if (!tabs || !wrap) return;
      const name = tabs.getAttribute('data-tab-group');
      const allTabs = Array.from(tabs.querySelectorAll('.k-tab'));
      allTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      wrap.querySelectorAll(':scope > .k-panel').forEach((panel) => {
        panel.hidden = name ? panel.dataset.panel !== tab.dataset.tab : true;
      });
      if (!name) {
        const panels = Array.from(wrap.querySelectorAll(':scope > .k-panel'));
        panels.forEach((panel, i) => { panel.hidden = i !== allTabs.indexOf(tab); });
      }
    }
  });

  // ── Keyboard on tabs (left/right) ────────────────────────────────────────
  document.addEventListener('keydown', (event) => {
    const tab = event.target.closest && event.target.closest('.k-tab');
    if (!tab || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
    const tabs = Array.from(tab.closest('.k-tabs').querySelectorAll('.k-tab'));
    event.preventDefault();
    const index = tabs.indexOf(tab);
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });

  // ── Reveal on scroll ─────────────────────────────────────────────────────
  const revealItems = Array.from(document.querySelectorAll('.k-reveal'));
  if (revealItems.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-in'));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      revealItems.forEach((el) => observer.observe(el));
    }
  }
})();
