import { useEffect, useState } from 'react';
import { Boot } from '../components/Boot';
import { BreakInvite } from '../components/BreakInvite';
import { Cartridge } from '../components/Cartridge';
import { DeveloperAnimation } from '../components/DeveloperAnimation/DeveloperAnimation';
import { StackMachine } from '../components/StackMachine';
import { Terminal } from '../components/Terminal';
import { allProjects, cts, experience, flova, plugins, tender, type FeaturedProject } from '../data/projects';
import { SITE } from '../data/site';

function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="project-card reveal">
      <a className="project-card-image" href={project.page} tabIndex={-1} aria-hidden="true"><img src={project.image} alt="" width={1280} height={800} /></a>
      <h3><a href={project.page}>{project.name}</a></h3>
      <p>{project.summary}</p>
      <p className="proof">{project.proof}</p>
      <p className="card-links">
        <a href={project.page}>See the engineering<span className="sr-only"> behind {project.name}</span></a>
        <a href={project.live}>Live<span className="sr-only"> {project.name}</span></a>
        <a href={project.code}>Code<span className="sr-only"> for {project.name}</span></a>
      </p>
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
            <p className="hero-line">I build AI apps and take them from an idea to real users. About 63 teams used one at a live event. I’m open to internships and freelance work.</p>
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
            <a href="/projects/">See all {allProjects.length} projects</a>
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
            <li><strong>I start with the problem.</strong> I ask who gets hurt if the software is wrong, and only then pick the tools.</li>
            <li><strong>I don’t let AI decide alone.</strong> It can suggest, but plain code has the last word on money, safety and facts.</li>
            <li><strong>I show what broke.</strong> Most project pages here include something that went wrong and how I fixed it.</li>
          </ul>
        </div>
        <div className="reveal reveal-late"><Terminal onReplayBoot={() => setBooting(true)} /></div>
        </div>
      </section>

      <section id="stack" className="band band-end screen">
        <div className="wrap">
          <div className="stack-head reveal">
            <h2>What I build with</h2>
            <p>Put a disk in to see what’s on it.</p>
          </div>
          <div className="reveal reveal-late"><StackMachine /></div>
        </div>
      </section>

      <section id="experience" className="screen">
        <div className="wrap">
          <div className="stack-head reveal">
            <h2>Experience</h2>
            <p>What I’ve done alongside my B.E. in Computer Science at SJCIT, 2024 to 2028.</p>
          </div>
          <ol className="passes reveal">
            {experience.map((item) => (
              <li key={item.event}>
                <a className="pass" href={item.href}>
                  <span className="pass-role">{item.role}</span>
                  <h3>{item.event}</h3>
                  <span className="pass-text">{item.text}</span>
                  <strong>{item.result}</strong>
                  <span className="pass-when">{item.when}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="plugins" className="band screen plugins">
        <div className="wrap">
          <div className="stack-head reveal">
            <h2>Plugins you can use today</h2>
            <p>Copy one line to add it to your AI assistant.</p>
          </div>
          <div className="carts">
            {plugins.map((plugin) => <div key={plugin.name} className="reveal"><Cartridge plugin={plugin} /></div>)}
          </div>
        </div>
        <BreakInvite />
      </section>
    </>
  );
}
