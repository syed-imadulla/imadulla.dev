import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { stack } from '../data/projects';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A small retro computer. Each layer of the stack is a floppy disk that can be put in and taken out. */
export function StackMachine() {
  const [loaded, setLoaded] = useState<number | null>(0);
  const [shown, setShown] = useState(99);
  const slotRef = useRef<HTMLSpanElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const moving = useRef(false);
  const disk = loaded === null ? null : stack[loaded];
  const rows = (disk ? disk.tools.length : 0) + 2;

  // Print the screen one line at a time.
  useEffect(() => {
    if (shown > rows) return;
    const next = window.setTimeout(() => setShown(shown + 1), 75);
    return () => window.clearTimeout(next);
  }, [shown, rows]);

  /** Where a disk has to be, seen from its place on the desk, to sit in front of the slot and inside it. */
  const route = (button: Element) => {
    const from = button.getBoundingClientRect();
    const slot = slotRef.current!.getBoundingClientRect();
    const x = slot.left + slot.width / 2 - (from.left + from.width / 2);
    const y = slot.top + slot.height / 2 - (from.top + from.height / 2);
    const scale = slot.width / from.width;
    return {
      front: { transform: `translate(${x}px, ${y - 46}px) scale(${scale})`, zIndex: 3 },
      inside: { transform: `translate(${x}px, ${y}px) scale(${scale}, .06)`, zIndex: 3 },
    };
  };

  const takeOut = async () => {
    if (loaded === null) return;
    const button = deskRef.current!.children[loaded];
    flushSync(() => { setLoaded(null); setShown(calm() ? 99 : 0); });
    if (calm()) return;
    const { front, inside } = route(button);
    await button.animate([inside, { ...front, offset: 0.3, easing: 'ease-out' }, { zIndex: 3 }], { duration: 560, easing: 'ease-out' }).finished.catch(() => {});
  };

  const putIn = async (index: number) => {
    if (!calm()) {
      const button = deskRef.current!.children[index];
      const { front, inside } = route(button);
      await button.animate([{ zIndex: 3 }, { ...front, offset: 0.7, easing: 'ease-in' }, inside], { duration: 560, easing: 'cubic-bezier(.3, .7, .3, 1)' }).finished.catch(() => {});
    }
    setLoaded(index);
    setShown(calm() ? 99 : 0);
  };

  /** Pressing the disk that is in the machine takes it out. Pressing another one swaps them. */
  const press = async (index: number | null) => {
    if (moving.current) return;
    moving.current = true;
    const swap = index !== null && index !== loaded;
    const out = takeOut();
    if (swap) await putIn(index);
    await out;
    moving.current = false;
  };

  return (
    <div className="machine-row">
      <div className="machine">
        <div className="machine-screen" aria-live="polite">
          {disk ? (
            <>
              <p><b>[visitor@imadulla.dev ~]$</b> load {disk.name.toLowerCase()}.dsk</p>
              {shown > 0 && <p className="machine-job">{disk.job}</p>}
              <ul>
                {disk.tools.map((tool, i) => (shown > i + 1 ? (
                  <li key={tool.name}><strong>{tool.name}</strong><span>{tool.usedIn.map((project) => project.name).join(', ')}</span></li>
                ) : null))}
              </ul>
              {shown > disk.tools.length + 1 && <p>READY <i className="machine-cursor" /></p>}
            </>
          ) : (
            <>
              <p><b>[visitor@imadulla.dev ~]$</b> eject</p>
              {shown > 0 && <p className="machine-job">The drive is empty.</p>}
              {shown > 1 && <p>Pick any disk and put it in. <i className="machine-cursor" /></p>}
            </>
          )}
        </div>
        <div className="machine-chin">
          <span className="machine-badge" aria-hidden="true"><i>~</i>SYED<i>_</i>IMADULLA</span>
          <span ref={slotRef} className={`machine-slot${loaded === null ? '' : ` disk-${loaded + 1}`}`} aria-hidden="true">{loaded !== null && <i key={loaded} />}</span>
          <button type="button" className="machine-eject" disabled={loaded === null} onClick={() => press(null)}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M7 1l6 7H1zM1 10.5h12V13H1z" /></svg>Eject
          </button>
        </div>
      </div>

      <div className="disks" role="group" aria-label="Disks" ref={deskRef}>
        {stack.map((item, i) => (
          <button key={item.name} type="button" className={`disk disk-${i + 1}`} aria-pressed={loaded === i} onClick={() => press(i)} aria-label={`${item.name} disk: ${item.tools.map((tool) => tool.name).join(', ')}`} title={loaded === i ? 'Take this disk out' : undefined}>
            <svg viewBox="0 0 170 174" aria-hidden="true">
              <path className="disk-body" d="M8 3H147L167 23V165Q167 171 161 171H8Q3 171 3 165V9Q3 3 8 3z" />
              <path className="disk-metal" d="M44 3H126V46Q126 50 122 50H48Q44 50 44 46z" />
              <path className="disk-hole" d="M98 11H115V42H98z" />
              <path className="disk-label" d="M18 68Q18 63 23 63H147Q152 63 152 68V171H18z" />
              <text className="disk-name" x="28" y="93">{item.name}</text>
              {item.label.map((line, n) => <g key={line}><path className="disk-line" d={`M28 ${120 + n * 21}H142`} /><text x="28" y={115 + n * 21}>{line}</text></g>)}
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
