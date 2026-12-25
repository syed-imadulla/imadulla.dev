import { useEffect, useRef, useState } from 'react';
import { GameConsole } from './GameConsole';
import { onTakeABreak } from './takeABreak';

function GameWindow({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); ref.current?.focus(); }, []);
  return (
    <dialog ref={ref} tabIndex={-1} className="break-window" aria-label="Stick-man game" onClose={onClose} onClick={(event) => { if (event.target === ref.current) ref.current.close(); }}>
      <GameConsole heading="h2" onClose={() => ref.current?.close()} />
    </dialog>
  );
}

/** The game window. It opens over the page when anything calls takeABreak(). */
export function BreakTime() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => onTakeABreak(() => setPlaying(true)), []);
  return playing && <GameWindow onClose={() => setPlaying(false)} />;
}
