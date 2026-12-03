'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * 1px top progress line (white with soft spectrum glow at tip).
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[1.5px] bg-transparent"
    >
      <div
        className="relative h-full bg-white origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      >
        <span
          className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-8 rounded-full blur-sm"
          style={{
            background: 'linear-gradient(90deg, #4f8cff, #22d3ee, #ec4899)',
          }}
        />
      </div>
    </div>
  );
}
