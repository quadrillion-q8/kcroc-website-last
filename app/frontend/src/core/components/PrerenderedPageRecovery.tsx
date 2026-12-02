import { useLayoutEffect, useRef } from 'react';

// Capture the server's main element before hydration can remove it. Never reuse a
// snapshot for another route, or capture form values entered after hydration.
let initialMain: HTMLElement | null = null;
let initialUrl = '';

export function rememberPrerenderedPage() {
  const main = document.querySelector('main');
  if (main?.querySelector('h1')) {
    initialMain = main.cloneNode(true) as HTMLElement;
    initialUrl = location.pathname + location.search;
  }
}

export function PrerenderedPageRecovery() {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!initialMain || initialUrl !== location.pathname + location.search) return;
    const container = host.current;
    container?.replaceChildren(initialMain.cloneNode(true));
    return () => container?.replaceChildren();
  }, []);
  return <div ref={host} />;
}
