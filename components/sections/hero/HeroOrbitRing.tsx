'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface HeroOrbitRingProps {
  paused: boolean;
  reducedMotion: boolean;
}

/**
 * Large faint dashed orbit ring, crosshair axes, and breathing blue core glow
 * behind "The Living Stack".
 */
export function HeroOrbitRing({ paused, reducedMotion }: HeroOrbitRingProps) {
  const shouldAnimate = !paused && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {/* Faint blue core glow */}
      <motion.div
        animate={
          shouldAnimate
            ? { scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }
            : undefined
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-72 w-72 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(79,140,255,0.45) 0%, rgba(139,92,246,0.2) 55%, transparent 75%)',
        }}
      />

      {/* Crosshair axes */}
      <div className="absolute inset-x-4 h-[1px] bg-white/[0.06]" />
      <div className="absolute inset-y-4 w-[1px] bg-white/[0.06]" />

      {/* Large slowly rotating dashed orbit ring */}
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
        className="h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
        style={{
          animation: reducedMotion ? undefined : 'heroOrbitSpin 60s linear infinite',
          animationPlayState: shouldAnimate ? 'running' : 'paused',
        }}
      >
        <circle
          cx="220"
          cy="220"
          r="208"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle
          cx="220"
          cy="220"
          r="152"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      </svg>

      <style jsx>{`
        @keyframes heroOrbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
