'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { SectionTransitionMode } from '@/lib/scroll-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface SectionStackProps {
  children: React.ReactNode;
  mode?: SectionTransitionMode;
  className?: string;
}

/**
 * Applies subtle section-to-section transition:
 * - 'stack': gently scales down & dims outgoing section on desktop
 * - 'fade': subtle entrance rise
 * - 'none': untouched
 */
export function SectionStack({
  children,
  mode = 'fade',
  className = '',
}: SectionStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (reducedMotion || mode === 'none' || !ref.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (mode === 'stack' && isDesktop) {
        gsap.to(ref.current, {
          scale: 0.96,
          opacity: 0.68,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: ref.current,
            start: 'bottom 85%',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [mode, reducedMotion, isDesktop]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
