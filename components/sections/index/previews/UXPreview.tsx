'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PreviewProps } from './CodePreview';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function UXPreview({ hovered, inView }: PreviewProps) {
  const reducedMotion = useReducedMotion();
  const animateProps = !reducedMotion && inView;

  return (
    <div
      aria-hidden="true"
      className="relative w-full rounded-token-md border border-border bg-[#08080a] p-5 space-y-3 overflow-hidden"
    >
      {/* Figma-style grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      {/* Spacing guide header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-text-secondary">
        <span>Frame · 12-Col</span>
        <span style={{ color: hovered ? '#22d3ee' : undefined }}>24px pad</span>
      </div>

      {/* Card building itself */}
      <div className="relative z-10 rounded-lg border border-white/15 bg-surface p-4 space-y-3">
        <motion.div
          animate={animateProps ? { scaleX: [0.3, 1, 1], opacity: [0.3, 1, 1] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.6 }}
          className="h-2.5 w-24 origin-left rounded bg-white/30"
        />
        <motion.div
          animate={animateProps ? { scaleX: [0.2, 1, 1], opacity: [0.2, 1, 1] } : undefined}
          transition={{ duration: 2.2, delay: 0.2, repeat: Infinity, repeatDelay: 0.6 }}
          className="h-2 w-4/5 origin-left rounded bg-white/15"
        />
        <motion.div
          animate={animateProps ? { y: [8, 0, 0], opacity: [0, 1, 1] } : undefined}
          transition={{ duration: 2.2, delay: 0.35, repeat: Infinity, repeatDelay: 0.6 }}
          className="pt-1 flex items-center gap-2"
        >
          <div
            className="h-5 w-16 rounded-full transition-colors duration-fast"
            style={{
              background: hovered
                ? 'linear-gradient(135deg, #4f8cff, #ec4899)'
                : '#ffffff',
            }}
          />
          <div className="h-5 w-14 rounded-full border border-white/20" />
        </motion.div>
      </div>
    </div>
  );
}
