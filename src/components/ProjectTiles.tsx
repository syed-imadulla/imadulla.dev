import type { Project } from '../data/projects';

/** Picture tiles that link to each project's own page. */
export function ProjectTiles({ projects, level }: { projects: Project[]; level: 'h2' | 'h3' }) {
  const Heading = level;
  return (
    <ul className="tiles">
      {projects.map(({ name, summary, kind, status, info, result }) => (
        <li key={name}>
          <a href={info.page}>
            <img src={info.image} alt="" width={1280} height={800} loading="lazy" />
            <Heading>{name}</Heading>
            <span className="tile-summary">{summary}</span>
            <strong className="tile-result">{result}</strong>
            <span className="tile-foot"><span>{kind}</span><span className={`status status-${status.toLowerCase().replace(' ', '-')}`}>{status}</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
