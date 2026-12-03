'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Soft, fast cross-fade plus a slim slide panel (< 0.8s) for route transitions.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.55, ease: EASINGS.transition }}
        style={{ transformOrigin: 'top' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-transition h-1 bg-spectrum"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASINGS.entrance }}
      >
        {children}
      </motion.div>
    </div>
  );
}
