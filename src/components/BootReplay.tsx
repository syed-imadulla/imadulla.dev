import { useEffect, useRef, useState } from 'react';

const LINES = ['loading imadulla.dev ...', 'identity: SYED IMADULLA', 'initializing interface...', 'boot_sequence: SUCCESS'];

/** The original boot screen. It only plays when a visitor asks for it. */
export function BootReplay({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState(0);
  const total = LINES.join('').length;

  useEffect(() => { dialogRef.current?.showModal(); }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typed >= total) {
      const done = window.setTimeout(() => dialogRef.current?.close(), 900);
      return () => window.clearTimeout(done);
    }
    const next = window.setTimeout(() => setTyped(reduced ? total : typed + 1), 22);
    return () => window.clearTimeout(next);
  }, [typed, total]);

  const starts = LINES.map((_, i) => LINES.slice(0, i).join('').length);

  return (
    <dialog ref={dialogRef} className="boot" onClose={onClose} aria-label="Boot screen">
      <div className="terminal">
        <div className="terminal-bar">
          <span>imadulla.dev</span>
          <button type="button" onClick={() => dialogRef.current?.close()}>skip</button>
        </div>
        <div className="terminal-body">
          {LINES.map((line, i) => (typed > starts[i] || (i === 0) ? (
            <p key={line}><b>$</b> {line.slice(0, Math.max(0, typed - starts[i]))}</p>
          ) : null))}
        </div>
      </div>
    </dialog>
  );
}
