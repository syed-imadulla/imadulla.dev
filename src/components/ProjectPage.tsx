import type { ReactNode } from 'react';
import type { FeaturedProject } from '../data/projects';

/** Shared pieces of a "how it was built" page. */

export function ProjectTop({ project, intro, liveLabel }: { project: FeaturedProject; intro: string; liveLabel: string }) {
  return (
    <>
      <p className="back"><a href="/projects/">Back to all projects</a></p>
      <div className="project-top">
        <div>
          <h1>{project.name}</h1>
          <p className="lead">{intro}</p>
        </div>
        <div className="actions">
          <a className="btn btn-main" href={project.live}>{liveLabel}</a>
          <a className="btn" href={project.code}>See the code</a>
        </div>
      </div>
    </>
  );
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="facts card">
      {items.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="step">
      <h3>{title}</h3>
      <div className="step-body">{children}</div>
    </section>
  );
}

export interface WorkflowItem { title: string; text: string; sample: ReactNode }

/** Numbered because the order matters: each row is one stage of the real pipeline. */
export function Workflow({ items }: { items: WorkflowItem[] }) {
  return (
    <ol className="workflow">
      {items.map((item, i) => (
        <li key={item.title}>
          <span className="workflow-no" aria-hidden="true">{i + 1}</span>
          <div className="workflow-text"><h4>{item.title}</h4><p>{item.text}</p></div>
          <div className="workflow-sample">{item.sample}</div>
        </li>
      ))}
    </ol>
  );
}

export function Flow({ items, joiner = 'then' }: { items: { title: string; text: string; tone?: 'dark' | 'yellow' }[]; joiner?: 'then' | 'plus' }) {
  return (
    <ul className={`flow flow-${joiner}`}>
      {items.map((item) => (
        <li key={item.title} className={item.tone ? `tone-${item.tone}` : undefined}>
          <strong>{item.title}</strong><span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export function NextProblem({ project }: { project: FeaturedProject }) {
  return (
    <a className="next-problem" href={project.page}>
      <span><span className="next-label">Next problem</span><span className="next-question">{project.question}</span></span>
      <span className="next-button">Read {project.name}</span>
    </a>
  );
}

export interface Teammate { name: string; role: string; work: ReactNode }

/** Everyone gets the same space, in the order given. */
export function Team({ people }: { people: Teammate[] }) {
  return (
    <ul className={`team team-${people.length}`}>
      {people.map((person) => (
        <li key={person.name} className="card">
          <h4>{person.name}</h4>
          <p className="team-role">{person.role}</p>
          <p>{person.work}</p>
        </li>
      ))}
    </ul>
  );
}

/** What each system is for, before what it is called. */
export function Systems({ items }: { items: { job: string; how: string; name: string }[] }) {
  return (
    <dl className="systems">
      {items.map((item) => (
        <div key={item.job}><dt>{item.job}</dt><dd>{item.how}</dd><dd className="system-name">{item.name}</dd></div>
      ))}
    </dl>
  );
}

export interface Deed { what: string; how: string; result: string }

/** The lead section of a project page: what I did, how I did it, and what came of it. */
export function MyWork({ role, items }: { role: string; items: Deed[] }) {
  return (
    <section className="my-work">
      <div className="my-work-head"><h2>What I did</h2><p>{role}</p></div>
      <ol>
        {items.map((item) => (
          <li key={item.what}>
            <h3>{item.what}</h3>
            <p>{item.how}</p>
            <p className="result">{item.result}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
