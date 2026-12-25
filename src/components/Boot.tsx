import { useEffect, useRef, useState } from 'react';

const LINES = [
  { text: 'loading imadulla.dev ...', tone: '' },
  { text: 'identity: SYED IMADULLA', tone: 'name' },
  { text: 'initializing interface...', tone: '' },
  { text: 'boot_sequence: SUCCESS', tone: 'ok' },
];
const STARTS = LINES.map((_, i) => LINES.slice(0, i).reduce((sum, line) => sum + line.text.length, 0));
const TOTAL = LINES.reduce((sum, line) => sum + line.text.length, 0);
const PROMPT = '[visitor@imadulla.dev ~]$';
const FADE = 350;

/** The boot screen: on the first visit, after a hard refresh, and when a visitor asks for it. */
export function Boot({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    if (leaving) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lineBreak = STARTS.includes(typed);
    const wait = typed >= TOTAL ? 420 : typed === 0 ? 300 : lineBreak ? 130 : 17;
    const next = window.setTimeout(() => {
      if (typed >= TOTAL) setLeaving(true);
      else setTyped(reduced ? TOTAL : typed + 1);
    }, wait);
    return () => window.clearTimeout(next);
  }, [typed, leaving]);

  // The page starts its own entrance while the boot screen fades away.
  useEffect(() => {
    if (!leaving) return;
    document.documentElement.classList.remove('booting');
    try { sessionStorage.introComplete = 'true'; } catch { /* storage can be turned off */ }
    const gone = window.setTimeout(() => dialogRef.current?.close(), FADE);
    return () => window.clearTimeout(gone);
  }, [leaving]);

  const done = STARTS.filter((start, i) => typed >= start + LINES[i].text.length).length;
  const current = STARTS.filter((start) => typed >= start).length - 1;

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      className={leaving ? 'boot boot-leaving' : 'boot'}
      aria-label="Boot screen"
      onCancel={(event) => { event.preventDefault(); setLeaving(true); }}
      onClick={() => setLeaving(true)}
      onClose={onClose}
    >
      <div className="boot-window">
        <div className="boot-bar">
          <span className="boot-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="boot-title"><span aria-hidden="true">📁</span> imadulla.dev — bash</span>
          <button type="button">[ SKIP ]</button>
        </div>
        <div className="boot-body">
          {LINES.map(({ text, tone }, i) => (i <= current ? (
            <p key={text} className={tone && `boot-${tone}`}>
              <b>{PROMPT}</b> {text.slice(0, Math.max(0, typed - STARTS[i]))}{i === current && <i className="boot-cursor" />}
            </p>
          ) : null))}
          <div className="boot-progress">
            <span>{typed >= TOTAL ? 'SYSTEM READY' : `LOADING ${done * 25}%`}</span>
            <span className="boot-meter" aria-hidden="true"><i style={{ transform: `scaleX(${typed / TOTAL})` }} /></span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
