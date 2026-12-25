import { useState } from 'react';
import { allProjects, type Kind } from '../data/projects';

const FILTERS: { label: string; kind: Kind | null }[] = [
  { label: 'All', kind: null },
  { label: 'Apps', kind: 'App' },
  { label: 'Plugins', kind: 'Plugin' },
  { label: 'Experiments', kind: 'Experiment' },
  { label: 'Learning', kind: 'Learning' },
];

export function Projects() {
  const [kind, setKind] = useState<Kind | null>(null);
  const [query, setQuery] = useState('');

  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const shown = allProjects.filter((project) => {
    const text = `${project.name} ${project.summary} ${project.kind} ${project.tech}`.toLowerCase();
    return (!kind || project.kind === kind) && words.every((word) => text.includes(word));
  });

  return (
    <div className="wrap all-projects">
      <h1>Everything I’ve built</h1>
      <p className="lead">Finished, unfinished and just for learning. The label tells you which is which.</p>
      <div className="find-row">
        <label className="find" htmlFor="find"><span>$ find</span>
          <input id="find" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="react, voice, plugin" autoComplete="off" autoCapitalize="none" />
        </label>
        <div className="filters" role="group" aria-label="Filter by type">
          {FILTERS.map((filter) => (
            <button key={filter.label} type="button" aria-pressed={kind === filter.kind} onClick={() => setKind(filter.kind)}>{filter.label}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      {shown.length > 0 ? (
        <ul className="tiles">
          {shown.map((project) => (
            <li key={project.name}>
              <a href={project.href}>
                <strong>{project.name}</strong>
                <span>{project.summary}</span>
                <span className="tile-foot"><span>{project.kind}</span><span className={`status status-${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span></span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="nothing">Nothing matches that. <button type="button" className="btn" onClick={() => { setQuery(''); setKind(null); }}>Show all projects</button></p>
      )}
    </div>
  );
}
