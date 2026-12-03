'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { SCROLL_SETTINGS } from '@/lib/scroll-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number; // 0.1 to 0.4
  className?: string;
}

/**
 * Scrubbed transform-only parallax wrapper (capped under 80px).
 */
export function Parallax({
  children,
  speed = 0.2,
  className = '',
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (reducedMotion || !isDesktop || !ref.current) return;
    const { gsap } = ensureGsapRegistered();
    const offset = Math.min(SCROLL_SETTINGS.maxParallaxPx, Math.round(speed * 180));

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: -offset },
        {
          y: offset,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, isDesktop, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
