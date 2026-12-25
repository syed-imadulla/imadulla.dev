import { lazy, Suspense, useState } from 'react';

const StickManGame = lazy(() => import('./StickManGame'));

/** The game loads only when someone asks for it. */
export function PlayBreak() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="play" className="wrap play">
      <div>
        <h1>Take a break</h1>
        <p>Stretch the stick, cross the gap. Land in the red zone for double score.</p>
        {!playing && <button type="button" className="btn" onClick={() => setPlaying(true)}>Play stick-man</button>}
      </div>
      {playing && <div className="play-game"><Suspense fallback={<p>Loading the game.</p>}><StickManGame /></Suspense></div>}
    </section>
  );
}
