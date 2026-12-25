import { useEffect, useState } from 'react';

/** The 3D arrow block in the corner. It stays above the footer. */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const [bottom, setBottom] = useState(24);

  useEffect(() => {
    const update = () => {
      setShown(window.scrollY > 500);
      const footer = document.querySelector('.site-footer');
      const covered = footer ? window.innerHeight - footer.getBoundingClientRect().top : 0;
      setBottom(24 + Math.max(0, covered));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <button type="button" className={`to-top${shown ? ' shown' : ''}`} style={{ bottom }} onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top">
      <svg width="40" height="54" viewBox="0 0 40 54" aria-hidden="true" stroke="#0b1f24" strokeWidth="2.5" strokeLinejoin="round">
        <polygon points="2,12 14,2 38,2 26,12" fill="#ff5b35" />
        <polygon points="26,12 38,2 38,42 26,52" fill="#b5320f" />
        <polygon points="2,12 26,12 26,52 2,52" fill="#f6faf7" />
        <path d="M9,28 L14,23 L19,28 M14,23 L14,41" fill="none" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </button>
  );
}
