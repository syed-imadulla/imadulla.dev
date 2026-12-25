import { useState } from 'react';

export function CopyCommand({ command, label }: { command: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setState('copied');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2000);
  };

  return (
    <div className="copy-command">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label={`Copy the ${label} install command`}>
        <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it' : 'Copy'}</span>
      </button>
    </div>
  );
}
