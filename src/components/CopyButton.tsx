'use client';

import { useState } from 'react';

export function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState('Copy address');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
    } catch {
      setLabel('Copy failed, please select the address');
    }
    setTimeout(() => setLabel('Copy address'), 2500);
  }

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
