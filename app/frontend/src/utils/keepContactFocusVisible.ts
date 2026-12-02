import type { FocusEvent } from 'react';

export function keepContactFocusVisible(event: FocusEvent<HTMLFormElement>) {
  const field = event.target;
  if (!field.matches(':focus-visible')) return;

  requestAnimationFrame(() => {
    if (document.activeElement !== field) return;
    const toolbar = document.querySelector('.kcroc-mobile-sticky-cta');
    const bounds = toolbar?.getBoundingClientRect();
    if (!bounds?.height) return;

    const overlap = field.getBoundingClientRect().bottom + 8 - bounds.top;
    if (overlap > 0) window.scrollBy({ top: overlap, behavior: 'instant' });
  });
}
