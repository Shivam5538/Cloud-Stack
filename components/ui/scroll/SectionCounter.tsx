'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { SCROLL_SECTIONS } from '@/lib/scroll-config';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EASINGS } from '@/lib/tokens';

/**
 * Fixed bottom-left mono section counter with vertical roll transition.
 */
export function SectionCounter() {
  const pathname = usePathname();
  const { activeSection } = useActiveSection();
  const reducedMotion = useReducedMotion();
  const total = String(SCROLL_SECTIONS.length - 1).padStart(2, '0');

  if (pathname !== '/') return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-5 z-30 hidden md:flex items-center gap-2 rounded-pill border border-border bg-bg/80 px-3.5 py-1.5 backdrop-blur-md font-mono text-[10px] uppercase tracking-widest text-text-secondary"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={activeSection.id}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASINGS.entrance }}
          className="text-text-primary tabular-nums"
        >
          {activeSection.number} / {total} · {activeSection.label}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
