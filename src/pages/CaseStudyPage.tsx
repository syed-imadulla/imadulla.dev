import type { CaseStudy } from '../data/caseStudies';

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { project, bug, wouldChange, next } = study;
  return (
    <div className="wrap case">
      <p className="back"><a href="/projects/">Back to all projects</a></p>

      <div className="case-top">
        <div>
          <h1>{project.name}</h1>
          <p className="lead">{study.intro}</p>
          <div className="actions">
            {project.live && <a className="btn btn-main" href={project.live}>{study.liveLabel}</a>}
            <a className={project.live ? 'btn' : 'btn btn-main'} href={project.code}>See the code</a>
          </div>
        </div>
        <img src={project.image} alt={project.imageAlt} width={1280} height={800} />
      </div>

      <dl className="case-facts">
        {study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      <section className="case-row">
        <h2>The problem</h2>
        <p className="case-problem">{study.problem}</p>
      </section>

      <section>
        <h2>How it works</h2>
        <ol className="pipeline">
          {study.flow.map((node) => (
            <li key={node.name} className={node.key ? 'key' : undefined}><strong>{node.name}</strong><span>{node.detail}</span></li>
          ))}
        </ol>
        <p className="fails"><strong>If something fails:</strong> {study.whenItFails}</p>
      </section>

      <section>
        <h2>Three decisions</h2>
        <ul className="decisions">
          {study.decisions.map((decision) => (
            <li key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.why}</p>
              <dl>
                <div><dt>Instead of</dt><dd>{decision.instead}</dd></div>
                <div><dt>The downside</dt><dd>{decision.cost}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      {bug && (
        <section className="case-row">
          <h2>What broke</h2>
          <div className="bug">
            <h3>{bug.title}</h3>
            <dl className="trace">
              <div><dt>input</dt><dd>{bug.input}</dd></div>
              <div><dt>before</dt><dd className="bad">{bug.before}</dd></div>
              <div><dt>after</dt><dd className="good">{bug.after}</dd></div>
            </dl>
            <p><strong>Cause:</strong> {bug.cause}</p>
            <p><strong>Fix:</strong> {bug.fix}</p>
          </div>
        </section>
      )}

      {wouldChange && (
        <section className="case-row">
          <h2>What I’d change now</h2>
          <div className="bug">
            {wouldChange.map(([title, detail]) => <p key={title}><strong>{title}:</strong> {detail}</p>)}
          </div>
        </section>
      )}

      <section className="case-row">
        <h2>How it was tested</h2>
        <div className="bug">
          <p>{study.tested}</p>
          <p><strong>What’s still weak:</strong> {study.limit}</p>
        </div>
      </section>

      <section className="case-row">
        <h2>Who built it</h2>
        <dl className="credits">
          {study.people.map(([name, work]) => <div key={name}><dt>{name}</dt><dd>{work}</dd></div>)}
        </dl>
      </section>

      <a className="next-problem" href={next.page}>
        <span><span className="next-label">Next problem</span><span className="next-question">{next.question}</span></span>
        <span className="next-button">Read {next.name}</span>
      </a>
    </div>
  );
}
