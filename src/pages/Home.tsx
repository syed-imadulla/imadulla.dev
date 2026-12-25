import { useState } from 'react';
import { BootReplay } from '../components/BootReplay';
import { CopyCommand } from '../components/CopyCommand';
import { DeveloperAnimation } from '../components/DeveloperAnimation/DeveloperAnimation';
import { PlayBreak } from '../components/PlayBreak';
import { Terminal } from '../components/Terminal';
import { cts, flova, habits, plugins, tender, type FeaturedProject } from '../data/projects';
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
          <a href={project.page}>How it was built<span className="sr-only">: {project.name}</span></a>
          <a href={project.live}>Live<span className="sr-only"> {project.name}</span></a>
          <a href={project.code}>Code<span className="sr-only"> for {project.name}</span></a>
        </p>
      </div>
    </article>
  );
}

const TORN = 'M0 26V14l28-6 31 8 40-11 36 9 52-6 29 10 47-13 38 9 55-4 33 8 49-12 41 10 58-7 30 9 44-11 52 8 39-6 47 10 36-12 60 7 31 6 48-13 42 11 53-6 37 8 45-12 39 9L1280 6V26z';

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
            <p className="hero-role">Full-stack developer, CS class of 2028, Karnataka</p>
            <p className="hero-line">I build working apps and AI tools. Each project shows the problem, what broke and how I fixed it.</p>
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

      <section id="work" className="wrap work">
        <h2>Three problems I worked on</h2>
        <ProjectCard project={flova} wide />
        <div className="work-pair">
          <ProjectCard project={cts} />
          <ProjectCard project={tender} />
        </div>
        <p className="more"><a href="/projects/">See all my projects</a></p>
      </section>

      <section id="habits" className="wrap habits">
        <h2>What I carry into every project</h2>
        <p className="lead">The tools change. These four ideas don’t.</p>
        <ul>
          {habits.map((habit) => (
            <li key={habit.title}>
              <div><h3>{habit.title}</h3><p>{habit.text}</p></div>
              <dl>
                {habit.proof.map(([project, example]) => <div key={project}><dt>{project}</dt><dd>{example}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>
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
                  <div><h3><a href={plugin.href}>{plugin.name}</a></h3><p>Version {plugin.version}, MIT licence</p></div>
                </div>
                <p>{plugin.summary}</p>
                <CopyCommand command={plugin.install} label={plugin.name} />
                <p className="plugin-note">{plugin.worksIn}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <svg className="torn torn-flip" aria-hidden="true" viewBox="0 0 1280 26" preserveAspectRatio="none"><path d={TORN} /></svg>

      <section id="about" className="wrap about">
        <h2>About me</h2>
        <div>
          <p>I’m a Computer Science student at SJC Institute of Technology in Karnataka, graduating in 2028. I like starting from a problem someone really has, then building the whole thing, from the database to the screen.</p>
          <p>Lately that means AI products that have to be right: voice apps, multi-agent systems and search over real documents. I pick the tools to fit the problem.</p>
          <p>I’m open to internships. <a href={`mailto:${SITE.email}`}>Email me</a> if you have one in mind.</p>
        </div>
      </section>

      <PlayBreak />
    </>
  );
}
