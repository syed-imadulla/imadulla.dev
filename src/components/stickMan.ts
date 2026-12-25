/** The stick-man game itself: rules and drawing. The console around it lives in GameConsole.tsx. */

export type Phase = 'waiting' | 'stretching' | 'turning' | 'walking' | 'moving' | 'falling' | 'over';
export interface Game { press: () => void; release: () => void; stop: () => void }
interface Events { onPhase: (phase: Phase) => void; onScore: (score: number) => void; onPerfect: () => void }
interface Platform { x: number; w: number }
interface Stick { x: number; length: number; angle: number }

const VIEW = 300;     // height of the drawn world, whatever the screen size
const GROUND = 215;   // top of the platforms
const PERFECT = 12;   // width of the bonus mark
const EDGE = 11;      // how far from the edge he stops
const INK = '#0b1f24';
const CORAL = '#ff5b35';

export function startGame(canvas: HTMLCanvasElement, { onPhase, onScore, onPerfect }: Events): Game {
  const ctx = canvas.getContext('2d')!;
  let phase: Phase = 'waiting';
  let platforms: Platform[] = [];
  let sticks: Stick[] = [];
  let x = 0, y = 0, camera = 0, score = 0, frame = 0, last = 0, overAt = 0;
  let width = 500, scale = 1;

  const setPhase = (next: Phase) => { phase = next; onPhase(next); };
  const stick = () => sticks[sticks.length - 1];
  const home = () => Math.max(60, width * 0.24);

  const addPlatform = () => {
    const end = platforms[platforms.length - 1];
    platforms.push({ x: end.x + end.w + 40 + Math.random() * 130, w: 26 + Math.random() * 66 });
  };

  const reset = () => {
    platforms = [{ x: 0, w: 60 }, { x: 125, w: 70 }];
    while (platforms.length < 6) addPlatform();
    sticks = [{ x: 60, length: 0, angle: 0 }];
    x = 60 - EDGE; y = 0; camera = 0; score = 0;
    onScore(0);
    setPhase('waiting');
  };

  const landing = () => {
    const tip = stick().x + stick().length;
    return platforms.find((p) => p.x > stick().x && p.x <= tip && tip <= p.x + p.w);
  };

  const step = (ms: number) => {
    const current = stick();
    if (phase === 'stretching') current.length = Math.min(current.length + ms / 4, 330);
    if (phase === 'turning') {
      current.angle = Math.min(90, current.angle + ms / 3.4);
      if (current.angle === 90) {
        const hit = landing();
        if (hit) {
          const perfect = Math.abs(current.x + current.length - hit.x - hit.w / 2) <= PERFECT / 2;
          score += perfect ? 2 : 1;
          onScore(score);
          if (perfect) onPerfect();
          addPlatform();
        }
        setPhase('walking');
      }
    }
    if (phase === 'walking') {
      const hit = landing();
      const goal = hit ? hit.x + hit.w - EDGE : current.x + current.length + 9;
      x = Math.min(goal, x + ms / 4);
      if (x === goal) setPhase(hit ? 'moving' : 'falling');
    }
    if (phase === 'moving') {
      const hit = landing()!;
      const goal = hit.x + hit.w - 60;
      camera = Math.min(goal, camera + ms / 2.4);
      if (camera >= goal) {
        sticks = [...sticks.slice(-2), { x: hit.x + hit.w, length: 0, angle: 0 }];
        platforms = platforms.filter((p) => p.x + p.w > camera - 400);
        setPhase('waiting');
      }
    }
    if (phase === 'falling') {
      current.angle = Math.min(180, current.angle + ms / 4);
      y += ms / 2.4;
      if (y > VIEW - GROUND + 40) { overAt = performance.now(); setPhase('over'); }
    }
  };

  const hills = (base: number, height: number, stretch: number, speed: number, color: string) => {
    ctx.beginPath();
    ctx.moveTo(0, VIEW);
    for (let i = 0; i <= width + 4; i += 4) {
      const at = (i + camera * speed) * stretch;
      ctx.lineTo(i, base - (Math.sin(at) + Math.sin(at * 0.43 + 1)) * height);
    }
    ctx.lineTo(width + 4, VIEW);
    ctx.fillStyle = color;
    ctx.fill();
  };

  const drawMan = () => {
    const walking = phase === 'walking';
    const stride = walking ? Math.sin(x / 3.2) * 4 : 0;
    ctx.save();
    ctx.translate(x - 6, GROUND + y - (walking ? Math.abs(stride) / 4 : 0));
    ctx.fillStyle = INK;
    ctx.fillRect(-6 + stride, -6, 4, 6);
    ctx.fillRect(2 - stride, -6, 4, 6);
    ctx.beginPath(); ctx.roundRect(-9, -31, 18, 27, 5); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(4.5, -20, 2.8, 0, 7); ctx.fill();
    ctx.fillStyle = CORAL;
    ctx.fillRect(-10, -28, 20, 4.5);
    ctx.beginPath(); ctx.moveTo(-9, -26); ctx.lineTo(-18, -31); ctx.lineTo(-16, -23); ctx.lineTo(-18, -17); ctx.fill();
    ctx.restore();
  };

  const draw = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = '#dcebe4';
    ctx.fillRect(0, 0, width, VIEW);
    ctx.fillStyle = '#ffc94a';
    ctx.beginPath(); ctx.arc(width * 0.78, 70, 27, 0, 7); ctx.fill();
    hills(196, 17, 0.013, 0.12, '#b4d0c8');
    hills(232, 13, 0.021, 0.25, '#7fa9a1');
    ctx.translate(home() - 60 - camera, 0);
    platforms.forEach((p) => {
      ctx.fillStyle = INK;
      ctx.fillRect(p.x, GROUND, p.w, VIEW - GROUND);
      if (p.x > stick().x) { ctx.fillStyle = CORAL; ctx.fillRect(p.x + p.w / 2 - PERFECT / 2, GROUND, PERFECT, 6); }
    });
    sticks.forEach((s) => {
      ctx.save();
      ctx.translate(s.x, GROUND);
      ctx.rotate((s.angle * Math.PI) / 180);
      ctx.fillStyle = INK;
      ctx.fillRect(-3, -s.length, 3, s.length);
      ctx.restore();
    });
    drawMan();
  };

  const loop = (now: number) => {
    // A hidden tab pauses the clock, so a long gap counts as one frame.
    step(Math.min(40, now - (last || now)));
    last = now;
    draw();
    frame = requestAnimationFrame(loop);
  };

  const size = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    const dense = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(box.width * dense);
    canvas.height = Math.round(box.height * dense);
    scale = canvas.height / VIEW;
    width = canvas.width / scale;
    draw();
  });

  reset();
  size.observe(canvas);
  frame = requestAnimationFrame(loop);

  return {
    press: () => {
      if (phase === 'waiting') setPhase('stretching');
      else if (phase === 'over' && performance.now() - overAt > 300) reset();
    },
    release: () => { if (phase === 'stretching') setPhase('turning'); },
    stop: () => { cancelAnimationFrame(frame); size.disconnect(); },
  };
}
