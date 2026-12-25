import type { ReactNode } from 'react';
import { SITE } from '../data/site';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap site-header-row">
          <a className="logo" href="/">SYED <span>_</span> IMADULLA</a>
          <nav aria-label="Main">
            <a href="/projects/">Projects</a>
            <a href="/#experience">Experience</a>
            <a className="nav-wide" href="/#plugins">Plugins</a>
            <a href="#contact">Contact</a>
            <a className="nav-resume" href={SITE.resume}>Resume</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer id="contact" className="site-footer">
        <div className="wrap site-footer-row">
          <h2>Want to build something together?</h2>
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
