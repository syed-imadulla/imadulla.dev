import { useEffect, useRef, useState } from 'react';
import { takeABreak } from './takeABreak';

/** Stick-man walks in under the plugins and offers a game. The ground there is kept empty for him, so he never covers anything. */
export function BreakInvite() {
  const ref = useRef<HTMLDivElement>(null);
  const [here, setHere] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHere(true);
      watcher.disconnect();
    }, { threshold: 0.6 });
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={ref} className={here ? 'invite here' : 'invite'}>
      <svg className="invite-man" width="66" height="78" viewBox="-21 -33 33 39" aria-hidden="true">
        <g className="invite-legs" fill="#0b1f24"><rect x="-6" y="-6" width="4" height="9" /><rect x="2" y="-6" width="4" height="9" /></g>
        <rect x="-9" y="-31" width="18" height="27" rx="5" fill="#0b1f24" />
        <circle cx="4.5" cy="-20" r="2.8" fill="#fff" />
        <path d="M-10-28h20v4.5h-20zM-9-26l-9-5 2 8-2 6z" fill="#ff5b35" />
      </svg>
      <div className="invite-card">
        <b>Take a break?</b>
        <button type="button" className="btn btn-main" onClick={takeABreak}>Play</button>
      </div>
    </div>
  );
}
