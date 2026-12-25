import { useState } from 'react';
import { BootReplay } from '../components/BootReplay';
import { CopyCommand } from '../components/CopyCommand';
import { DeveloperAnimation } from '../components/DeveloperAnimation/DeveloperAnimation';
import { ProjectTiles } from '../components/ProjectTiles';
import { Terminal } from '../components/Terminal';
import { allProjects, cts, experience, flova, highlights, plugins, tender, type FeaturedProject } from '../data/projects';
import { SITE } from '../data/site';

function ProjectCard({ project, wide }: { project: FeaturedProject; wide?: boolean }) {
  return (
    <article className={`card project-card${wide ? ' project-card-wide' : ''}`}>
      <img src={project.image} alt={project.imageAlt} width={1280} height={800} loading={wide ? 'eager' : 'lazy'} />
      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p className="question">{project.question}</p>
        <p>{project.summary}</p>
        <dl className="rows">
          {project.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="card-links">
          <a href={project.page}>See the engineering<span className="sr-only"> behind {project.name}</span></a>
          <a href={project.live}>Live<span className="sr-only"> {project.name}</span></a>
          <a href={project.code}>Code<span className="sr-only"> for {project.name}</span></a>
        </p>
      </div>
    </article>
  );
}

const TORN = 'M0 26V14l28-6 31 8 40-11 36 9 52-6 29 10 47-13 38 9 55-4 33 8 49-12 41 10 58-7 30 9 44-11 52 8 39-6 47 10 36-12 60 7 31 6 48-13 42 11 53-6 37 8 45-12 39 9L1280 6V26z';

/** The three products above and the plugins below have their own places on this page. */
const MORE = allProjects.filter((project) => project.kind !== 'Plugin' && ![flova, cts, tender].includes(project.info as FeaturedProject)).slice(0, 6);

export function Home() {
  const [booting, setBooting] = useState(false);

  return (
    <>
      {booting && <BootReplay onClose={() => setBooting(false)} />}

      <section className="wrap hero">
        <div className="hero-frame">
          <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
          <div className="hero-text">
            <h1>Syed<br />Imadulla</h1>
            <p className="hero-role">Full-stack and AI developer, CS class of 2028, Karnataka</p>
            <p className="hero-line">I build AI products people can trust, and take them from an idea to a released app. Open to internships and freelance work.</p>
            <div className="actions">
              <a className="btn btn-main" href="#work">See my projects</a>
              <a className="btn" href={SITE.resume}>Read my resume</a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-drawing"><DeveloperAnimation /></div>
            <Terminal onReplayBoot={() => setBooting(true)} />
          </div>
        </div>
      </section>

      <section className="wrap highlights" aria-label="Highlights">
        <ul>
          {highlights.map((item) => <li key={item.number}><a href={item.href}><strong>{item.number}</strong><span>{item.text}</span></a></li>)}
        </ul>
      </section>

      <section id="work" className="wrap work">
        <h2>Three products, all live</h2>
        <ProjectCard project={flova} wide />
        <div className="work-pair">
          <ProjectCard project={cts} />
          <ProjectCard project={tender} />
        </div>
      </section>

      <section id="more" className="wrap more-projects">
        <h2>More projects</h2>
        <ProjectTiles projects={MORE} level="h3" />
        <a className="btn btn-main" href="/projects/">See all {allProjects.length} projects</a>
      </section>

      <section id="experience" className="wrap experience">
        <h2>Experience</h2>
        <ol>
          {experience.map((item) => (
            <li key={item.title}>
              <span className="when">{item.when}</span>
              <div><h3>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h3><p>{item.text}</p></div>
            </li>
          ))}
          <li>
            <span className="when">Tools</span>
            <p>React, TypeScript, Node.js, Python, PostgreSQL, MongoDB, Docker, GitHub Actions</p>
          </li>
        </ol>
      </section>

      <svg className="torn" aria-hidden="true" viewBox="0 0 1280 26" preserveAspectRatio="none"><path d={TORN} /></svg>
      <section id="plugins" className="plugins">
        <div className="wrap">
          <h2>Plugins you can use today</h2>
          <div className="plugin-grid">
            {plugins.map((plugin) => (
              <article key={plugin.name} className="plugin">
                <div className="plugin-head">
                  <img src={plugin.logo} alt="" width={60} height={60} loading="lazy" />
                  <div><h3><a href={plugin.page}>{plugin.name}</a></h3><p>Version {plugin.version}, MIT licence</p></div>
                </div>
                <p>{plugin.summary}</p>
                <CopyCommand command={plugin.install} label={plugin.name} />
                <p className="plugin-note">{plugin.worksIn}</p>
                <p className="card-links"><a href={plugin.page}>See the engineering<span className="sr-only"> behind {plugin.name}</span></a></p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <svg className="torn torn-flip torn-last" aria-hidden="true" viewBox="0 0 1280 26" preserveAspectRatio="none"><path d={TORN} /></svg>
    </>
  );
}
