import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { startGame, type Game, type Phase } from './stickMan';

const BEST = 'stickman-high-score';
const readBest = () => { try { return Number(localStorage.getItem(BEST)) || 0; } catch { return 0; } };
const saveBest = (score: number) => { try { localStorage.setItem(BEST, String(score)); } catch { /* storage can be turned off */ } };

/** A one-button console that plays stick-man. */
export function GameConsole({ heading: Heading, onClose }: { heading: 'h1' | 'h2'; onClose?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const game = useRef<Game | null>(null);
  const [phase, setPhase] = useState<Phase>('waiting');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [perfects, setPerfects] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    let latest = 0;
    const running = startGame(canvasRef.current!, {
      onPhase: (next) => {
        setPhase(next);
        if (next === 'stretching') setStarted(true);
        if (next === 'over') {
          const beaten = latest > readBest();
          if (beaten) saveBest(latest);
          setRecord(beaten);
          setBest(readBest());
        }
      },
      onScore: (next) => { latest = next; setScore(next); if (next === 0) { setPerfects(0); setBest(readBest()); } },
      onPerfect: () => setPerfects((count) => count + 1),
    });
    game.current = running;

    const down = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || (event.target as Element).closest('a, input, .console-close')) return;
      event.preventDefault();
      if (!event.repeat) running.press();
    };
    const up = (event: KeyboardEvent) => { if (event.code === 'Space') running.release(); };
    // Stops phones from treating a long hold as "select text" or opening a menu.
    const held = [...consoleRef.current!.querySelectorAll('.console-screen, .console-button')];
    const keep = (event: Event) => { if (event.cancelable) event.preventDefault(); };
    held.forEach((element) => element.addEventListener('touchstart', keep, { passive: false }));
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('pointerup', running.release);
    window.addEventListener('pointercancel', running.release);
    window.addEventListener('blur', running.release);
    return () => {
      running.stop();
      held.forEach((element) => element.removeEventListener('touchstart', keep));
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('pointerup', running.release);
      window.removeEventListener('pointercancel', running.release);
      window.removeEventListener('blur', running.release);
    };
  }, []);

  const press = useCallback((event: PointerEvent) => { if (event.button === 0) game.current?.press(); }, []);
  const over = phase === 'over';

  return (
    <div ref={consoleRef} className="console" onContextMenu={(event) => event.preventDefault()}>
      <div className="console-head">
        <Heading>Take a break</Heading>
        <dl className="console-score">
          <div><dt>Score</dt><dd>{score}</dd></div>
          <div><dt>Best</dt><dd>{Math.max(best, score)}</dd></div>
        </dl>
        {onClose && <button type="button" className="console-close" onClick={onClose} aria-label="Close the game"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="3.4" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg></button>}
      </div>
      <div className="console-face">
        <div className="console-screen" onPointerDown={press}>
          <canvas ref={canvasRef} role="img" aria-label="Stick-man standing on a ledge with a gap in front of him" />
          {!started && <p className="console-note"><b>Help him cross.</b> Hold to grow the stick, let go to drop it.</p>}
          {perfects > 0 && !over && <p key={perfects} className="console-perfect">Perfect, +2</p>}
          <div aria-live="polite">
            {over && <p className="console-note console-over"><b>{record ? `New best: ${score}` : `He fell at ${score}`}</b> Land on the orange mark for double points.</p>}
          </div>
        </div>
        <div className="console-side">
          <button type="button" className="console-button" onPointerDown={press}>{over ? 'Again' : 'Hold'}</button>
          <p>or the space bar</p>
          <span className="console-speaker" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
