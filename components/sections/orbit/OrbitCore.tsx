'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface OrbitCoreProps {
  glowIntensity: number; // 0 to 1
  anyNodeHovered: boolean;
}

/**
 * Center "Cloud Stack" core made of 3 stacked translucent layers,
 * white by default with a faint breathing glow.
 */
export function OrbitCore({ glowIntensity, anyNodeHovered }: OrbitCoreProps) {
  const reducedMotion = useReducedMotion();
  const baseGlow = 0.14 + glowIntensity * 0.28 + (anyNodeHovered ? 0.14 : 0);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 flex h-24 w-24 items-center justify-center"
    >
      {/* Breathing ambient core glow */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.14, 1], opacity: [baseGlow, baseGlow + 0.12, baseGlow] }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-6 rounded-full blur-2xl"
        style={{
          background: anyNodeHovered
            ? 'radial-gradient(circle, rgba(79,140,255,0.45), rgba(139,92,246,0.28), transparent 70%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.38), rgba(255,255,255,0.08), transparent 70%)',
        }}
      />

      {/* 3 stacked translucent layers */}
      <div className="relative h-14 w-14" style={{ perspective: '400px' }}>
        {[
          { y: -10, opacity: 0.9, border: 'rgba(255,255,255,0.45)' },
          { y: 0, opacity: 0.65, border: 'rgba(255,255,255,0.28)' },
          { y: 10, opacity: 0.4, border: 'rgba(255,255,255,0.16)' },
        ].map((layer, idx) => (
          <div
            key={idx}
            className="absolute inset-0 rounded-xl border bg-white/[0.08] backdrop-blur-sm"
            style={{
              transform: `translateY(${layer.y}px) rotateX(55deg) rotateZ(45deg)`,
              borderColor: layer.border,
              opacity: layer.opacity,
              boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
