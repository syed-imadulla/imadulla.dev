import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/site';

const KEYS: { label: string; id: string }[] = [
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack' },
  { label: 'Experience', id: 'experience' },
  { label: 'Plugins', id: 'plugins' },
  { label: 'Contact', id: 'contact' },
];

/** The menu is a row of keyboard keys, or a hamburger key on small screens. The key for the part you're reading stays pressed. */
export function Menu() {
  const [here, setHere] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  // The small-screen menu closes on Escape, or when something outside it is touched.
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <nav ref={ref} aria-label="Main">
      <button ref={buttonRef} type="button" className="key-cap menu-button" aria-expanded={open} aria-controls="menu-keys" aria-label="Menu" onClick={() => setOpen(!open)}>
        <svg width="22" height="18" viewBox="0 0 22 18" stroke="currentColor" strokeWidth="3" aria-hidden="true">{open ? <path d="M4 2l14 14M18 2L4 16" /> : <path d="M1 2h20M1 9h20M1 16h20" />}</svg>
      </button>
      <div id="menu-keys" className={open ? 'menu-keys open' : 'menu-keys'} onClick={() => setOpen(false)}>
        {KEYS.map(({ label, id }) => (
          <a key={id} className="key-cap" href={id === 'contact' ? '#contact' : `/#${id}`} aria-current={here === id ? 'true' : undefined}>{label}</a>
        ))}
        <a className="key-cap key-resume" href={SITE.resume}>Resume</a>
      </div>
    </nav>
  );
}
