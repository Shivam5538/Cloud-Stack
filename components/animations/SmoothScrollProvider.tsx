'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered } from '@/lib/gsap';
import { SCROLL_SETTINGS } from '@/lib/scroll-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LenisContextValue {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export function useLenisControl() {
  return useContext(LenisContext);
}

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Initializes Lenis smooth scrolling synced directly with GSAP's ticker and ScrollTrigger.
 * Provides stop/start/scrollTo controls for modals, menus, and anchor links.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: SCROLL_SETTINGS.lenisLerp,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after fonts/images settle
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    // Intercept same-page hash links for smooth eased anchor scrolling with navbar offset
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      const hash = href.startsWith('/#') ? href.slice(1) : href;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      e.preventDefault();
      lenis.scrollTo(targetEl as HTMLElement, {
        offset: SCROLL_SETTINGS.navbarOffset,
        duration: 1.0,
      });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const value: LenisContextValue = {
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
    scrollTo: (target) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: typeof target === 'string' ? SCROLL_SETTINGS.navbarOffset : 0,
          duration: 1.0,
        });
      } else if (typeof target === 'string') {
        document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
      } else {
        window.scrollTo({ top: target, behavior: 'auto' });
      }
    },
  };

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
