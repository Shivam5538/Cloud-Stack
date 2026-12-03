'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

/**
 * Staggered card grid reveal: children rise 40px with opacity and 0.96->1 scale,
 * triggered once at 85% viewport.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const items = ref.current ? Array.from(ref.current.children) : [];
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
