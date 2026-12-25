import { useEffect, useState } from 'react';
import { SITE } from '../data/site';

const KEYS: { label: string; id: string; wide?: boolean }[] = [
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack', wide: true },
  { label: 'Experience', id: 'experience', wide: true },
  { label: 'Plugins', id: 'plugins', wide: true },
  { label: 'Contact', id: 'contact' },
];

/** The menu is a row of keyboard keys. The key for the part you're reading stays pressed. */
export function Menu() {
  const [here, setHere] = useState('');

  useEffect(() => {
    if (window.location.pathname !== '/') {
      const start = window.setTimeout(() => { if (window.location.pathname.startsWith('/projects')) setHere('projects'); });
      return () => window.clearTimeout(start);
    }
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.45;
      const passed = KEYS.filter(({ id }) => id !== 'contact' && (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setHere(atEnd ? 'contact' : passed.at(-1)?.id ?? '');
    };
    const start = window.setTimeout(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.clearTimeout(start);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav aria-label="Main">
      {KEYS.map(({ label, id, wide }) => (
        <a key={id} className={wide ? 'key-cap nav-wide' : 'key-cap'} href={id === 'contact' ? '#contact' : `/#${id}`} aria-current={here === id ? 'true' : undefined}>{label}</a>
      ))}
      <a className="key-cap key-resume" href={SITE.resume}>Resume</a>
    </nav>
  );
}
