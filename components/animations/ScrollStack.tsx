'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}

/**
 * Lightweight GSAP ScrollTrigger wrapper for subtle parallax/entrance on layered blocks.
 */
export function ScrollStack({ children, className = '', yOffset = 32 }: ScrollStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: yOffset, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
