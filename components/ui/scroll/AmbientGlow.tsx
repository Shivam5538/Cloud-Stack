'use client';

import React from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Global fixed pre-blurred background glow layer that subtly shifts hue
 * between sections while keeping opacity under 0.12 so the site stays monochrome.
 */
export function AmbientGlow() {
  const { activeSection } = useActiveSection();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -top-48 left-1/2 h-[640px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.09] blur-[150px] transition-colors duration-[1200ms] ease-out"
        style={{
          background: `radial-gradient(circle, ${activeSection.glowColor} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
