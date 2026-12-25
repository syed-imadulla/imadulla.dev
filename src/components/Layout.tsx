import type { ReactNode } from 'react';
import { SITE } from '../data/site';
import { BackToTop } from './BackToTop';
import { BreakInvite } from './BreakInvite';
import { BreakTime } from './BreakTime';
import { useReveal } from './useReveal';

export function Layout({ children, offerBreak }: { children: ReactNode; offerBreak: boolean }) {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap site-header-row">
          <a className="logo" href="/" aria-label="Syed Imadulla, home"><span className="logo-tilde">~</span>SYED<span>_</span>IMADULLA</a>
          <nav aria-label="Main">
            <a href="/#projects">Projects</a>
            <a href="/#about">About</a>
            <a className="nav-wide" href="/#stack">Stack</a>
            <a className="nav-wide" href="/#experience">Experience</a>
            <a className="nav-wide" href="/#plugins">Plugins</a>
            <a href="#contact">Contact</a>
            <a className="nav-resume" href={SITE.resume}>Resume</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <BackToTop />
      <BreakTime />
      <footer id="contact" className="band site-footer">
        <div className="wrap site-footer-row">
          <h2>Want to build something together?</h2>
          {offerBreak && <BreakInvite />}
          <div className="footer-links">
            <a href={`mailto:${SITE.email}`}>Email me</a>
            <a href={SITE.linkedin}>LinkedIn</a>
            <a href={SITE.github}>GitHub</a>
            <a href={SITE.resume}>Resume</a>
          </div>
        </div>
      </footer>
    </>
  );
}
