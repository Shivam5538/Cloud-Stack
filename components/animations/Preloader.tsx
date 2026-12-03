'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSiteReady } from '@/hooks/useSiteReady';

/**
 * Minimal < 2s preloader:
 * - SVG logo mark draws in with path animation
 * - Thin progress line + 0 to 100 counter
 * - Clean horizontal split reveal into the hero
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const { setPreloaderDone } = useSiteReady();
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      setPreloaderDone();
      return;
    }

    // Skip repeat preloader during client-side navigation within the same session
    if (typeof window !== 'undefined' && sessionStorage.getItem('cs_preloaded') === '1') {
      setDone(true);
      setPreloaderDone();
      return;
    }

    const start = performance.now();
    const duration = 1350; // < 2s total
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic for counter feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem('cs_preloaded', '1');
          setDone(true);
          setPreloaderDone();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-label="Loading Cloud Stack"
          role="status"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EASINGS.transition } }}
          className="fixed inset-0 z-preloader flex flex-col items-center justify-center bg-bg px-6"
        >
          {/* Split curtain top & bottom */}
          <motion.div
            exit={{ y: '-100%' }}
            transition={{ duration: 0.65, ease: EASINGS.transition }}
            className="absolute inset-x-0 top-0 h-1/2 bg-bg"
          />
          <motion.div
            exit={{ y: '100%' }}
            transition={{ duration: 0.65, ease: EASINGS.transition }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-bg"
          />

          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASINGS.entrance }}
            className="relative z-10 flex w-full max-w-xs flex-col items-center gap-6"
          >
            {/* Minimal Cloud Stack layered mark */}
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <motion.path
                d="M10 18L26 10L42 18L26 26L10 18Z"
                stroke="#f2f2f3"
                strokeWidth="1.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: EASINGS.entrance }}
              />
              <motion.path
                d="M10 26L26 34L42 26"
                stroke="#f2f2f3"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EASINGS.entrance }}
              />
              <motion.path
                d="M10 34L26 42L42 34"
                stroke="#f2f2f3"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.4 }}
                transition={{ duration: 0.65, delay: 0.3, ease: EASINGS.entrance }}
              />
            </svg>

            {/* Thin progress line + counter */}
            <div className="w-full space-y-2.5">
              <div className="h-[1px] w-full overflow-hidden bg-white/10">
                <div
                  className="h-full bg-white transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                <span>Cloud Stack</span>
                <span className="tabular-nums text-text-primary">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
