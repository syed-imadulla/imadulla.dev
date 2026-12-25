import { useEffect, useRef, useState } from 'react';

const LINES = ['loading imadulla.dev ...', 'identity: SYED IMADULLA', 'initializing interface...', 'boot_sequence: SUCCESS'];
const STARTS = LINES.map((_, i) => LINES.slice(0, i).join('').length);
const TOTAL = LINES.join('').length;

/** The boot screen: on the first visit, after a hard refresh, and when a visitor asks for it. */
export function Boot({ first, onClose }: { first: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState(0);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    if (typed >= TOTAL) {
      const done = window.setTimeout(close, 600);
      return () => window.clearTimeout(done);
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const next = window.setTimeout(() => setTyped(reduced ? TOTAL : typed + 1), 18);
    return () => window.clearTimeout(next);
  }, [typed]);

  const finish = () => {
    document.documentElement.classList.remove('booting');
    try { sessionStorage.introComplete = 'true'; } catch { /* storage can be turned off */ }
    onClose();
  };

  const linesDone = STARTS.filter((start, i) => typed >= start + LINES[i].length).length;

  return (
    <dialog ref={dialogRef} tabIndex={-1} className={first ? 'boot boot-first' : 'boot'} onClose={finish} onClick={close} aria-label="Boot screen">
      <div className="terminal">
        <div className="terminal-bar">
          <span className="boot-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>imadulla.dev, bash</span>
          <button type="button">skip</button>
        </div>
        <div className="terminal-body">
          {LINES.map((line, i) => (typed >= STARTS[i] ? (
            <p key={line}><b>[visitor@imadulla.dev ~]$</b> {line.slice(0, typed - STARTS[i])}</p>
          ) : null))}
          {linesDone > 0 && <p className="boot-loading">{typed >= TOTAL ? 'SYSTEM READY' : `LOADING ${linesDone * 25}%`}</p>}
        </div>
      </div>
    </dialog>
  );
}
