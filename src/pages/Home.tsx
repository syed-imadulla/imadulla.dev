import { useEffect, useState } from 'react';
import { Boot } from '../components/Boot';
import { CopyCommand } from '../components/CopyCommand';
import { DeveloperAnimation } from '../components/DeveloperAnimation/DeveloperAnimation';
import { StackBench } from '../components/StackBench';
import { Terminal } from '../components/Terminal';
import { allProjects, cts, experience, flova, highlights, plugins, tender, type FeaturedProject } from '../data/projects';
import { SITE } from '../data/site';

function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="card project-card reveal">
      <a className="project-card-image" href={project.page} tabIndex={-1} aria-hidden="true"><img src={project.image} alt="" width={1280} height={800} /></a>
      <div className="project-card-body">
        <h3><a href={project.page}>{project.name}</a></h3>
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

export function Home() {
  const [booting, setBooting] = useState(false);

  // index.html decides whether this visit starts with the boot screen.
  useEffect(() => {
    const start = window.setTimeout(() => { if (document.documentElement.classList.contains('booting')) setBooting(true); });
    return () => window.clearTimeout(start);
  }, []);

  return (
    <>
      {booting && <Boot onClose={() => setBooting(false)} />}

      <section className="hero">
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        <div className="hero-grid">
          <div className="hero-text">
            <p className="hero-hello">Hello, I’m</p>
            <h1>Syed Imadulla</h1>
            <p className="hero-role">Full-stack and AI developer</p>
            <p className="hero-line">I build AI products people can trust, and take them from an idea to a released app. Open to internships and freelance work.</p>
            <div className="actions">
              <a className="btn btn-main" href="#projects">See my projects</a>
              <a className="btn" href={SITE.resume}>Read my resume</a>
            </div>
          </div>
          <div className="hero-drawing"><DeveloperAnimation /></div>
        </div>
        <a className="scroll-cue" href="#projects">Scroll down<svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M9 1v18M2 12l7 7 7-7" /></svg></a>
      </section>

      <section id="projects" className="band band-end screen">
        <div className="wrap">
          <div className="work-head reveal">
            <h2>Projects</h2>
            <p>Three featured ones, all live.</p>
            <a className="btn btn-main" href="/projects/">See all {allProjects.length} projects</a>
          </div>
          <div className="work-cards">
            {[flova, cts, tender].map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </div>
      </section>

      <section id="about" className="screen">
        <div className="wrap about">
        <div className="about-text reveal">
          <h2>About me</h2>
          <p className="about-lead">I’m a Computer Science student at SJCIT, class of 2028, from Karnataka. I like knowing how things work under the hood.</p>
          <p>Most of my projects start at a hackathon or with a real person’s problem. I usually take the idea, the backend and the AI part, and I keep building after the event ends.</p>
          <ul>
            <li><strong>Problem first.</strong> I work out who gets hurt when the software is wrong. Then I choose the tools.</li>
            <li><strong>Code checks the AI.</strong> A model can suggest. Plain code decides about money, safety and facts.</li>
            <li><strong>Ship, then fix.</strong> Most project pages here show something that broke and how I fixed it.</li>
          </ul>
        </div>
        <div className="reveal reveal-late"><Terminal onReplayBoot={() => setBooting(true)} /></div>
        </div>
      </section>

      <section id="stack" className="band band-end screen"><StackBench /></section>

      <section id="experience" className="screen">
        <div className="wrap experience">
        <div className="experience-side reveal">
          <h2>Experience</h2>
          <ul className="numbers">
            {highlights.map((item) => <li key={item.number}><a href={item.href}><strong>{item.number}</strong><span>{item.text}</span></a></li>)}
          </ul>
        </div>
        <ol className="reveal reveal-late">
          {experience.map((item) => (
            <li key={item.title}>
              <span className="when">{item.when}</span>
              <div><h3>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h3><p>{item.text}</p></div>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section id="plugins" className="band screen plugins">
        <div className="wrap">
          <h2>Plugins you can use today</h2>
          <div className="plugin-grid">
            {plugins.map((plugin) => (
              <article key={plugin.name} className="plugin reveal">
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
    </>
  );
}
