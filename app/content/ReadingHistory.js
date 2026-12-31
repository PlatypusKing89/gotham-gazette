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

    function save() {
      const reading = {
        edition,
        url: location.href,
        open: disclosures.map(item => item.open),
        values: selects.map(item => item.value),
        checked: radios.map(item => item.checked),
        focus: focusable().indexOf(document.activeElement),
        y: window.scrollY,
      };
      history.replaceState({ ...history.state, gazetteReading: reading }, '');
    }

    let frame;
    function restore() {
      const saved = history.state?.gazetteReading;
      if (!saved || saved.url !== location.href || saved.edition !== edition) return;
      if (disclosures.length !== saved.open.length) return;
      selects.forEach((item, i) => { item.value = saved.values[i]; });
      radios.forEach((item, i) => { item.checked = saved.checked[i]; });
      disclosures.forEach((item, i) => { item.open = saved.open[i]; });
      frame = requestAnimationFrame(() => {
        focusable()[saved.focus]?.focus({ preventScroll: true });
        window.scrollTo(0, saved.y);
      });
    }

    function onShow(event) {
      // Cached documents resume without remounting this component.
      if (event.persisted) restore();
    }
    if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') restore();
    window.addEventListener('pagehide', save);
    window.addEventListener('pageshow', onShow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pagehide', save);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);
}

export default function ReadingHistory() {
  useReadingHistory();
  return null;
}
