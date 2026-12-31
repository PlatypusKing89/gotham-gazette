'use client';

import { useEffect } from 'react';

// Keep each visit separate, including different fragments of the same edition.
// Regular navigations and reloads start with the published defaults.
export function useReadingHistory() {
  useEffect(() => {
    const root = document.querySelector('.paper, .page');
    if (!root) return;
    const disclosures = Array.from(root.querySelectorAll('details'));
    const selects = Array.from(root.querySelectorAll('select'));
    const radios = Array.from(root.querySelectorAll('input[type="radio"]'));
    const focusable = () => Array.from(root.querySelectorAll('a[href], button, summary, select, input'));
    // Archive rows can move when another issue goes live.
    const edition = [document.title, ...Array.from(root.querySelectorAll('.issue h3 a'), a => a.href)].join('|');

    let timer;
    let restoring = false;
    function save(active = document.activeElement) {
      const reading = {
        edition,
        url: location.href,
        open: disclosures.map(item => item.open),
        values: selects.map(item => item.value),
        checked: radios.map(item => item.checked),
        focus: focusable().indexOf(active),
        y: window.scrollY,
      };
      history.replaceState({ ...history.state, gazetteReading: reading }, '');
    }

    // An outgoing pagehide can already refer to the next entry in WebKit.
    // Capture the actual link before navigation, even when taps do not focus it.
    function onClick(event) {
      const link = event.target.closest('a[href]');
      if (!link) {
        if (event.target.closest('summary, button')) schedule();
        return;
      }
      if (link.target === '_blank' || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.altKey || event.shiftKey) return;
      if (link.origin === location.origin && link.pathname === location.pathname &&
          link.search === location.search && link.hash) return;
      clearTimeout(timer);
      save(link);
    }

    // Also retain interactions before browser Back/Forward without a link click.
    // One save covers a burst of tabbing or changing several disclosures.
    function schedule() {
      if (restoring) return;
      clearTimeout(timer);
      timer = setTimeout(() => save(), 350);
    }
    function cancelPending() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      restoring = false;
    }

    let frame;
    function restore() {
      const saved = history.state?.gazetteReading;
      if (!saved || saved.url !== location.href || saved.edition !== edition) return;
      if (disclosures.length !== saved.open.length) return;
      restoring = true;
      selects.forEach((item, i) => { item.value = saved.values[i]; });
      radios.forEach((item, i) => { item.checked = saved.checked[i]; });
      disclosures.forEach((item, i) => { item.open = saved.open[i]; });
      frame = requestAnimationFrame(() => {
        focusable()[saved.focus]?.focus({ preventScroll: true });
        window.scrollTo(0, saved.y);
        restoring = false;
      });
    }

    function onShow(event) {
      // Cached documents resume without remounting this component.
      if (event.persisted) restore();
    }
    if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') restore();
    root.addEventListener('click', onClick, true);
    root.addEventListener('change', schedule);
    root.addEventListener('focusin', schedule);
    window.addEventListener('pagehide', cancelPending);
    window.addEventListener('pageshow', onShow);
    return () => {
      cancelPending();
      root.removeEventListener('click', onClick, true);
      root.removeEventListener('change', schedule);
      root.removeEventListener('focusin', schedule);
      window.removeEventListener('pagehide', cancelPending);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);
}

export default function ReadingHistory() {
  useReadingHistory();
  return null;
}
