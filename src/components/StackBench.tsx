import { useState } from 'react';
import { stack } from '../data/projects';
import * as projects from '../data/projects';

const PICKS = [projects.flova, projects.cts, projects.tender, projects.praroha, projects.saveit, projects.gitsync, projects.pebloTv];

/** The tools as blocks. Picking a project lights up what it runs on. */
export function StackBench() {
  const [picked, setPicked] = useState<(typeof PICKS)[number] | null>(null);
  const uses = (tool: { usedIn: projects.ProjectInfo[] }) => picked !== null && tool.usedIn.includes(picked);
  const count = stack.flatMap((group) => group.tools).filter(uses).length;

  return (
    <div className="wrap bench">
      <div className="bench-head reveal">
        <h2>What I build with</h2>
        <p aria-live="polite">
          {picked ? <>{picked.name} runs on {count} of these. <a href={picked.page}>See how it was built</a></> : 'Pick a project to see what it runs on.'}
        </p>
      </div>
      <div className="bench-picks reveal" role="group" aria-label="Projects">
        {PICKS.map((project) => (
          <button key={project.name} type="button" aria-pressed={picked === project} onClick={() => setPicked(picked === project ? null : project)}>{project.name}</button>
        ))}
      </div>
      <div className={picked ? 'bench-blocks reveal picking' : 'bench-blocks reveal'}>
        {stack.map((group) => (
          <section key={group.name} className={`block block-${group.name.toLowerCase()}`}>
            <h3>{group.name}</h3>
            <p>{group.job}</p>
            <ul>
              {group.tools.map((tool) => <li key={tool.name} className={uses(tool) ? 'lit' : undefined}>{tool.name}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
