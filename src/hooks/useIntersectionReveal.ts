import { useEffect, useRef } from 'react';

interface UseIntersectionRevealOptions {
  threshold?: number;
  rootMargin?: string;
  staggerDelay?: number;
}

export function useIntersectionReveal(options: UseIntersectionRevealOptions = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { threshold = 0.15, rootMargin = '0px 0px -50px 0px', staggerDelay = 60 } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = container.querySelectorAll('.reveal');
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.revealDelay || '0', 10);
            setTimeout(() => el.classList.add('revealed'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold, rootMargin }
    );
    revealEls.forEach((el, index) => {
      (el as HTMLElement).dataset.revealDelay = String(Math.min(index * staggerDelay, 500));
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [threshold, rootMargin, staggerDelay]);

  return containerRef;
}
