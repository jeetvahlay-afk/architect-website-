import { useEffect } from 'react';
import { useStudio } from '../context/studioContextStore.js';

/**
 * Updates active section id in context as `[data-section]` bands cross viewport center.
 */
export function useActiveSection() {
  const { setActiveSection } = useStudio();

  useEffect(() => {
    const sections = document.querySelectorAll('[data-section]');
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);
}
