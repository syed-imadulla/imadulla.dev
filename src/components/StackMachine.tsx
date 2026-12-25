import { useEffect, useRef, useState } from 'react';
import { stack } from '../data/projects';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A small retro computer. Each layer of the stack is a floppy disk that can be loaded into it. */
export function StackMachine() {
  const [loaded, setLoaded] = useState(0);
  const [shown, setShown] = useState(99);
  const slotRef = useRef<HTMLSpanElement>(null);
  const flying = useRef(false);
  const disk = stack[loaded];
  const rows = disk.tools.length + 2;

  // Print the disk's contents one line at a time.
  useEffect(() => {
    if (shown > rows) return;
    const next = window.setTimeout(() => setShown(shown + 1), 75);
    return () => window.clearTimeout(next);
  }, [shown, rows]);

  const load = async (index: number, button: HTMLButtonElement) => {
    if (index === loaded || flying.current) return;
    if (!calm() && slotRef.current) {
      flying.current = true;
      const from = button.getBoundingClientRect();
      const slot = slotRef.current.getBoundingClientRect();
      const x = slot.left + slot.width / 2 - (from.left + from.width / 2);
      const y = slot.top + slot.height / 2 - (from.top + from.height / 2);
      const scale = slot.width / from.width;
      await button.animate([
        { transform: 'none', zIndex: 3 },
        { transform: `translate(${x}px, ${y - 46}px) scale(${scale})`, zIndex: 3, offset: 0.7, easing: 'ease-in' },
        { transform: `translate(${x}px, ${y}px) scale(${scale}, .06)`, zIndex: 3 },
      ], { duration: 560, easing: 'cubic-bezier(.3, .7, .3, 1)' }).finished.catch(() => {});
      flying.current = false;
    }
    setLoaded(index);
    setShown(calm() ? 99 : 0);
  };

  return (
    <div className="machine-row">
      <div className="machine">
        <div className="machine-screen" aria-live="polite">
          <p><b>[visitor@imadulla.dev ~]$</b> load {disk.name.toLowerCase()}.dsk</p>
          {shown > 0 && <p className="machine-job">{disk.job}</p>}
          <ul>
            {disk.tools.map((tool, i) => (shown > i + 1 ? (
              <li key={tool.name}><strong>{tool.name}</strong><span>{tool.usedIn.map((project) => project.name).join(', ')}</span></li>
            ) : null))}
          </ul>
          {shown > disk.tools.length + 1 && <p>READY <i className="machine-cursor" /></p>}
        </div>
        <div className="machine-chin">
          <span className="machine-badge" aria-hidden="true"><i>~</i> SYED<i>_</i>85</span>
          <span ref={slotRef} className={`machine-slot disk-${loaded + 1}`} aria-hidden="true"><i key={loaded} /></span>
          <span className="machine-light" aria-hidden="true" />
        </div>
      </div>

      <div className="disks" role="group" aria-label="Disks">
        {stack.map((item, i) => (
          <button key={item.name} type="button" className={`disk disk-${i + 1}`} aria-pressed={loaded === i} onClick={(event) => load(i, event.currentTarget)} aria-label={`Load ${item.name}: ${item.tools.map((tool) => tool.name).join(', ')}`}>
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
