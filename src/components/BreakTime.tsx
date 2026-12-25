import { useEffect, useRef, useState } from 'react';
import { GameConsole } from './GameConsole';
import { onTakeABreak, takeABreak } from './takeABreak';

const SEEN = 'breakOffered';
const MIN_VISIT = 20_000;
const seen = () => { try { return sessionStorage.getItem(SEEN) === 'yes'; } catch { return true; } };
const markSeen = () => { try { sessionStorage.setItem(SEEN, 'yes'); } catch { /* storage can be turned off */ } };

function GameWindow({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); ref.current?.focus(); }, []);
  return (
    <dialog ref={ref} tabIndex={-1} className="break-window" aria-label="Stick-man game" onClose={onClose} onClick={(event) => { if (event.target === ref.current) ref.current.close(); }}>
      <GameConsole heading="h2" onClose={() => ref.current?.close()} />
    </dialog>
  );
}

/**
 * Stick-man walks in and offers a game, once per visit. He waits until the visitor has
 * reached the last section of the home page, so he never gets between them and the projects.
 */
export function BreakTime() {
  const [invited, setInvited] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [bottom, setBottom] = useState(0);

  useEffect(() => onTakeABreak(() => { markSeen(); setInvited(false); setPlaying(true); }), []);

  useEffect(() => {
    const end = document.getElementById('plugins');
    if (!end || seen()) return;
    let timer = 0;
    const watcher = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (!entry.isIntersecting) return;
      timer = window.setTimeout(() => {
        if (seen()) return;
        markSeen();
        setInvited(true);
        watcher.disconnect();
      }, Math.max(2500, MIN_VISIT - performance.now()));
    }, { rootMargin: '-45% 0px -45% 0px' });
    watcher.observe(end);
    return () => { window.clearTimeout(timer); watcher.disconnect(); };
  }, []);

  // He stands on the bottom of the screen, or on the footer once it scrolls into view.
  useEffect(() => {
    if (!invited) return;
    const stand = () => {
      const footer = document.querySelector('.site-footer');
      setBottom(Math.max(0, footer ? window.innerHeight - footer.getBoundingClientRect().top : 0));
    };
    stand();
    window.addEventListener('scroll', stand, { passive: true });
    window.addEventListener('resize', stand);
    return () => { window.removeEventListener('scroll', stand); window.removeEventListener('resize', stand); };
  }, [invited]);

  return (
    <>
      {invited && (
        <aside className="invite" style={{ bottom }} aria-label="A small game">
          <svg className="invite-man" width="66" height="78" viewBox="-21 -33 33 39" aria-hidden="true">
            <g className="invite-legs" fill="#0b1f24"><rect x="-6" y="-6" width="4" height="6" /><rect x="2" y="-6" width="4" height="6" /></g>
            <rect x="-9" y="-31" width="18" height="27" rx="5" fill="#0b1f24" />
            <circle cx="4.5" cy="-20" r="2.8" fill="#fff" />
            <path d="M-10-28h20v4.5h-20zM-9-26l-9-5 2 8-2 6z" fill="#ff5b35" />
          </svg>
          <div className="invite-card" role="status">
            <b>Take a break?</b>
            <button type="button" className="btn btn-main" onClick={takeABreak}>Play</button>
            <button type="button" className="invite-no" onClick={() => setInvited(false)} aria-label="No thanks"><svg width="13" height="13" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg></button>
          </div>
        </aside>
      )}
      {playing && <GameWindow onClose={() => setPlaying(false)} />}
    </>
  );
}
