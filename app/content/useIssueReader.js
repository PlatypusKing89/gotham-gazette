'use client';

import { useEffect } from 'react';

// Native disclosures work before hydration. Enhance only the top-level stories.
// Nested controls (record book, Chaos Index, sources) retain their own state.
export function useIssueReader() {
  useEffect(() => {
    const index = document.querySelector('.reader-index');
    if (!index) return;
    const main = index.closest('main');
    const stories = Array.from(main.querySelectorAll('details.issue-story'));
    const all = document.createElement('button');
    all.type = 'button';
    const expanded = () => stories.every(story => story.open);
    const refresh = () => {
      all.textContent = expanded() ? 'Collapse stories' : 'Open all stories';
    };
    all.onclick = () => {
      const open = !expanded();
      stories.forEach(story => { story.open = open; });
      refresh();
    };
    refresh();
    index.append(all);

    // A reader can return even when the current URL already ends in #sections.
    // Keep the native fragment navigation, including modified link clicks.
    const returns = document.querySelectorAll('a[href="#sections"]');
    function showIndex(event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      stories.forEach(story => { story.open = false; });
      refresh();
      index.focus({ preventScroll: true });
      index.scrollIntoView({ block: 'start' });
    }
    returns.forEach(link => link.addEventListener('click', showIndex));

    const buttons = stories.map(story => {
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = 'Close story';
      close.onclick = () => {
        story.open = false;
        const heading = story.querySelector('summary');
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: 'start' });
      };
      story.querySelector('.story-end').prepend(close);
      story.addEventListener('toggle', refresh);
      return close;
    });

    // Older inbound links point to the original sections or their controls.
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      const story = target?.closest('details.issue-story');
      if (!story) return;
      story.open = true;
      const heading = story.querySelector('summary');
      const destination = target.parentElement === story ? heading : target;
      if (destination.tabIndex < 0) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
      destination.scrollIntoView({ block: 'start' });
    }

    let closed;
    function beforePrint() {
      if (closed) return;
      closed = Array.from(main.querySelectorAll('details:not([open])'));
      closed.forEach(item => { item.open = true; });
    }
    function afterPrint() {
      closed?.forEach(item => { item.open = false; });
      closed = undefined;
    }

    reveal();
    window.addEventListener('hashchange', reveal);
    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('hashchange', reveal);
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
      stories.forEach(story => story.removeEventListener('toggle', refresh));
      returns.forEach(link => link.removeEventListener('click', showIndex));
      buttons.forEach(button => button.remove());
      all.remove();
    };
  }, []);
}
