'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ClipImageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Clip-path inset reveal (bottom to top) + inner scale 1.15 -> 1.
 */
export function ClipImage({ children, className = '' }: ClipImageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !outerRef.current || !innerRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        outerRef.current,
        { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        innerRef.current,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
