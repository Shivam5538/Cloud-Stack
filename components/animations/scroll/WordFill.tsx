'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface WordFillProps {
  text: string;
  className?: string;
}

/**
 * Scrubbed word-by-word opacity fill (20% -> 100%) driven by scroll.
 */
export function WordFill({ text, className = '' }: WordFillProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            end: 'bottom 52%',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          ref={(el) => {
            if (el) wordsRef.current[idx] = el;
          }}
          className="inline-block mr-[0.26em]"
          style={{ opacity: reducedMotion ? 1 : 0.2 }}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
