import { useEffect, useRef, useState, type FormEvent } from 'react';
import { allProjects, cts, tender } from '../data/projects';
import { SITE } from '../data/site';
import { takeABreak } from './takeABreak';

/** "flova", "tender-saathi" and so on, taken from each project's address. */
const PAGES: Record<string, string> = Object.fromEntries(allProjects.map(({ info }) => [info.page.split('/')[2], info.page]));
const NAMES = Object.keys(PAGES).join('  ');
PAGES.cts = cts.page;
PAGES.tender = tender.page;

interface Line { command: string; output: string }

/** Returns the text to print, or null when the command leaves the page. */
function run(raw: string, replayBoot: () => void): string | null {
  const [command = '', argument = ''] = raw.toLowerCase().split(/\s+/);
  const go = (url: string) => { window.location.href = url; return null; };

  switch (command) {
    case 'help': return 'ls, open <project>, about, stack, projects, plugins, resume, contact, play, boot, clear';
    case 'ls': return NAMES;
    case 'open':
    case 'cd':
      if (PAGES[argument]) return go(PAGES[argument]);
      return argument ? `No project called "${argument}". Try: ls` : 'Which one? Try: open flova';
    case 'about': return go('/#about');
    case 'stack': return go('/#stack');
    case 'projects': return go('/projects/');
    case 'plugins': return go('/#plugins');
    case 'resume': return go(SITE.resume);
    case 'contact': return SITE.email;
    case 'play': takeABreak(); return 'Good luck.';
    case 'boot': replayBoot(); return 'Booting again.';
    case 'whoami': return 'A visitor. Welcome.';
    default: return `I don't know "${command}". Try: help`;
  }
}

export function Terminal({ onReplayBoot }: { onReplayBoot: () => void }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const command = value.trim();
    setValue('');
    if (!command) return;
    if (command.toLowerCase() === 'clear') { setLines([]); return; }
    const output = run(command, onReplayBoot);
    if (output !== null) setLines((old) => [...old.slice(-20), { command, output }]);
  };

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span>visitor@imadulla.dev</span>
        <button type="button" onClick={onReplayBoot}>replay boot</button>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        <p><b>$</b> ls</p>
        <ul>
          <li><a href="/projects/flova/">flova</a><span>live</span></li>
          <li><a href="/projects/chaos-to-solution/">cts</a><span>live</span></li>
          <li><a href="/projects/tender-saathi/">tender-saathi</a><span>live</span></li>
          <li><button type="button" onClick={takeABreak}>play</button><span>a small game</span></li>
        </ul>
        <div aria-live="polite">
          {lines.map((line, i) => (
            <div key={i}><p><b>$</b> {line.command}</p><p className="terminal-output">{line.output}</p></div>
          ))}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="terminal-input"><b aria-hidden="true">$</b><span className="sr-only">Type a command</span></label>
          <input id="terminal-input" value={value} onChange={(e) => setValue(e.target.value)} placeholder="try: play, or help" autoComplete="off" autoCapitalize="none" spellCheck={false} />
        </form>
      </div>
    </div>
  );
}
