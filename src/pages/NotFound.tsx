import { useEffect, useState } from 'react';
import { takeABreak } from '../components/takeABreak';

/** The two 4s are ledges from the stick-man game. The 0 between them has fallen, and his stick is too short. */
export function NotFound() {
  const [path, setPath] = useState('this-page');

  useEffect(() => {
    const read = window.setTimeout(() => {
      let asked = window.location.pathname;
      try { asked = decodeURI(asked); } catch { /* a broken address is shown as it is */ }
      setPath(asked.replace(/^\/|\/$/g, '').slice(0, 40) || 'this-page');
    });
    return () => window.clearTimeout(read);
  }, []);

  return (
    <div className="wrap lost">
      <div className="lost-text">
        <p className="lost-line"><b>$</b> open {path}<br /><span>404: not found</span></p>
        <h1>This page doesn’t exist</h1>
        <p className="lead">The link may be old. My projects are all in one place.</p>
        <p className="actions"><a className="btn btn-main" href="/projects/">See all my projects</a><a className="btn" href="/">Go to the homepage</a></p>
      </div>
      <div className="lost-scene">
        <svg viewBox="0 70 600 330" role="img" aria-label="404. Stick-man stands on the first 4. The 0 has fallen into the gap.">
          <circle cx="540" cy="112" r="30" fill="#ffc94a" stroke="#020709" strokeWidth="4" />
          <g className="lost-zero"><path fillRule="evenodd" d="M247 235h106a14 14 0 0 1 14 14v142a14 14 0 0 1-14 14H247a14 14 0 0 1-14-14V249a14 14 0 0 1 14-14zM281 283v74h38v-74z" fill="#ff5b35" stroke="#020709" strokeWidth="5" /></g>
          <path d="M20 170h58v96h58v-96h58v235h-58v-85H20z" fill="#0b1f24" />
          <path d="M406 170h58v96h58v-96h58v235h-58v-85H406z" fill="#0b1f24" />
          <path d="M426 170h18v9h-18z" fill="#ff5b35" />
          <path className="lost-stick" d="M194 167h118v6H194z" fill="#0b1f24" />
          <g className="lost-man" transform="translate(166 170) scale(2)">
            <g fill="#0b1f24"><rect x="-6" y="-6" width="4" height="6" /><rect x="2" y="-6" width="4" height="6" /><rect x="-9" y="-31" width="18" height="27" rx="5" /></g>
            <circle cx="4.5" cy="-20" r="2.8" fill="#fff" />
            <path d="M-10-28h20v4.5h-20zM-9-26l-9-5 2 8-2 6z" fill="#ff5b35" />
          </g>
        </svg>
        <button type="button" className="lost-play" onClick={takeABreak}>Help me cross</button>
      </div>
    </div>
  );
}
