import { useState, useEffect, useRef, useCallback } from 'react';

const SECTIONS = ['gioi-thieu', 'du-an', 'tong-ket'] as const;
export type SectionId = (typeof SECTIONS)[number];

const HEADER_OFFSET = 96;
const SCROLL_LOCK_DURATION = 1100;

function getHeaderOffset() {
  const header = document.querySelector('header');
  if (!header) return HEADER_OFFSET;
  const rect = header.getBoundingClientRect();
  return Math.ceil(rect.height + 24);
}

function getSectionTop(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) return null;
  const offset = getHeaderOffset();
  return Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
}

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>('gioi-thieu');
  
  const isProgrammaticScrollRef = useRef(false);
  const programmaticScrollTargetRef = useRef<SectionId | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastClickTimeRef = useRef(0);
  
  // Need a ref for synchronous access in scroll handler
  const activeSectionRef = useRef<SectionId>('gioi-thieu');

  const scrollToSection = useCallback((id: SectionId) => {
    const section = document.getElementById(id);
    if (!section) return;

    const now = Date.now();
    if (now - lastClickTimeRef.current < 180 && programmaticScrollTargetRef.current === id) {
      return;
    }
    lastClickTimeRef.current = now;

    const top = getSectionTop(id);
    if (top === null) return;

    isProgrammaticScrollRef.current = true;
    programmaticScrollTargetRef.current = id;

    setActiveSection(id);
    activeSectionRef.current = id;

    if (window.location.hash !== `#${id}`) {
      history.pushState({ section: id, source: 'nav-click' }, '', `#${id}`);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });

    clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      programmaticScrollTargetRef.current = null;

      // Correction pass
      const finalTop = getSectionTop(id);
      if (finalTop !== null && Math.abs(window.scrollY - finalTop) > 6) {
        window.scrollTo({ top: finalTop, behavior: 'auto' });
      }

      setActiveSection(id);
      activeSectionRef.current = id;
    }, prefersReducedMotion ? 0 : SCROLL_LOCK_DURATION);
  }, []);

  useEffect(() => {
    let ticking = false;

    function getCurrentSection(): SectionId {
      const offset = getHeaderOffset();
      const checkLine = window.scrollY + window.innerHeight * 0.38;
      let current: SectionId = SECTIONS[0];

      for (const id of SECTIONS) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.offsetTop - offset;
        if (checkLine >= top) {
          current = id;
        }
      }
      return current;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        if (isProgrammaticScrollRef.current) {
          if (programmaticScrollTargetRef.current) {
            setActiveSection(programmaticScrollTargetRef.current);
            activeSectionRef.current = programmaticScrollTargetRef.current;
          }
          ticking = false;
          return;
        }

        const current = getCurrentSection();
        if (current !== activeSectionRef.current) {
          activeSectionRef.current = current;
          setActiveSection(current);
          history.replaceState({ section: current, source: 'manual-scroll' }, '', `#${current}`);
        }
        ticking = false;
      });
    }

    // Initial check
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle popstate for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const sectionId = window.location.hash.replace('#', '') as SectionId;
      if (!sectionId || !SECTIONS.includes(sectionId)) return;

      const top = getSectionTop(sectionId);
      if (top === null) return;

      isProgrammaticScrollRef.current = true;
      programmaticScrollTargetRef.current = sectionId;
      
      setActiveSection(sectionId);
      activeSectionRef.current = sectionId;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        programmaticScrollTargetRef.current = null;
      }, prefersReducedMotion ? 0 : SCROLL_LOCK_DURATION);
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Initial load hash handling
  useEffect(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const hash = window.location.hash.replace('#', '') as SectionId;
        if (hash && SECTIONS.includes(hash)) {
          scrollToSection(hash);
        }
      });
    });
  }, [scrollToSection]);

  return { activeSection, scrollToSection, sections: SECTIONS } as const;
}
