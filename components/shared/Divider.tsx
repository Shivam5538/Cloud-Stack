'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface DividerProps {
  className?: string;
  gradient?: boolean;
}

export function Divider({ className = '', gradient = false }: DividerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <motion.div
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: DURATIONS.slow, ease: EASINGS.entrance }}
        style={{ transformOrigin: 'left center' }}
        className={`h-px w-full ${
          gradient
            ? 'bg-gradient-to-r from-[#4f8cff]/50 via-[#8b5cf6]/40 to-transparent'
            : 'bg-white/[0.08]'
        }`}
      />
    </div>
  );
}
