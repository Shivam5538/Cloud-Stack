'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useScrollVelocity } from '@/hooks/useScrollVelocity';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
}

/**
 * Infinite horizontal marquee that subtly skews in response to scroll velocity.
 * Outer wrapper handles velocity skew; inner track handles seamless GSAP loop
 * so transforms never conflict.
 */
export function Marquee({ items, speed = 28, className = '' }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const velocity = useScrollVelocity();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: 0 },
        {
          xPercent: -50,
          repeat: -1,
          duration: speed,
          ease: 'none',
          force3D: true,
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [speed, reducedMotion]);

  const clampedSkew = reducedMotion
    ? 0
    : Math.max(-5, Math.min(5, velocity * 0.14));

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-10 md:gap-16 pr-10 md:pr-16">
      {items.map((item, idx) => (
        <div
          key={`${prefix}-${item}-${idx}`}
          className="flex items-center gap-10 md:gap-16 whitespace-nowrap"
        >
          <span className="font-sans text-sm md:text-base font-medium tracking-tight text-text-secondary hover:text-text-primary transition-colors duration-fast">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-white/20"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-gradient-to-l from-bg to-transparent"
      />

      {/* Outer skew wrapper (isolated from GSAP xPercent transform) */}
      <div
        className="will-change-transform"
        style={{
          transform: `skewX(${clampedSkew.toFixed(2)}deg)`,
          transition: 'transform 150ms ease-out',
        }}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform"
        >
          {renderGroup('a')}
          {renderGroup('b')}
        </div>
      </div>
    </div>
  );
}
