'use client';

import { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { ANIMATION_CONFIG, isScrollDebugEnabled } from '@/lib/animation-config';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface UseRevealOptions {
  preset?: 'text' | 'card' | 'image' | 'counter' | 'tall' | 'footer';
  y?: number;
  duration?: number;
  delay?: number;
}

/**
 * Central GSAP ScrollTrigger reveal hook with Strict Mode-safe gsap.context cleanup.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  preset = 'text',
  y = 24,
  duration = DURATIONS.base,
  delay = 0,
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const { gsap } = ensureGsapRegistered();
    const startMap = {
      text: ANIMATION_CONFIG.scrollTrigger.textStart,
      card: ANIMATION_CONFIG.scrollTrigger.cardStart,
      image: ANIMATION_CONFIG.scrollTrigger.imageStart,
      counter: ANIMATION_CONFIG.scrollTrigger.counterStart,
      tall: ANIMATION_CONFIG.scrollTrigger.tallStart,
      footer: ANIMATION_CONFIG.scrollTrigger.footerStart,
    };

    const debug = isScrollDebugEnabled();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: EASINGS.gsapEntrance,
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: startMap[preset],
            once: ANIMATION_CONFIG.scrollTrigger.once,
            fastScrollEnd: ANIMATION_CONFIG.scrollTrigger.fastScrollEnd,
            markers: debug,
            onEnter: () => {
              if (debug) console.log(`[useReveal:${preset}] triggered`, el);
            },
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [preset, y, duration, delay, reducedMotion]);

  return ref;
}
