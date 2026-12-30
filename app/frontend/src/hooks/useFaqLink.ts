import { useEffect, useRef, useState, type MouseEvent } from 'react';

export function useFaqLink(path: string) {
  const [copied, setCopied] = useState('');
  const [copyError, setCopyError] = useState('');
  const attempt = useRef(0);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(''), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyToClipboard(id: string, event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    const current = ++attempt.current;
    setCopied('');
    setCopyError('');
    try {
      await navigator.clipboard.writeText(window.location.origin + path + '#' + id);
      if (current === attempt.current) setCopied(id);
    } catch {
      if (current === attempt.current) setCopyError(id);
    }
  }

  function resetCopy() {
    attempt.current++;
    setCopied('');
    setCopyError('');
  }

  return { copied, copyError, copyToClipboard, resetCopy };
}
