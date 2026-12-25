import { useEffect } from 'react';

/**
 * Lets every `.reveal` element rise into place the first time it is scrolled to.
 * Nothing is hidden without JavaScript, or for people who ask for less motion.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waiting = [...document.querySelectorAll('.reveal')].filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // Also show what was jumped past, for example with a menu link.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        entry.target.classList.remove('reveal-waiting');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -60px' });
    for (const element of waiting) {
      element.classList.add('reveal-waiting');
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of waiting) element.classList.remove('reveal-waiting');
    };
  }, []);
}
