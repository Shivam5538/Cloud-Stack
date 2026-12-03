'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenisControl } from '@/components/animations/SmoothScrollProvider';
import { EASINGS } from '@/lib/tokens';

/**
 * Floating "Back to top" button appearing after the hero,
 * with a circular SVG scroll-progress ring.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const { scrollTo } = useLenisControl();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > window.innerHeight * 0.75);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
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

  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - progress * circ;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => scrollTo(0)}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25, ease: EASINGS.entrance }}
          className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-surface/90 text-text-primary backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            className="absolute inset-0 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <circle
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeDasharray={circ}
              strokeDashoffset={offset}
            />
          </svg>
          <span aria-hidden="true" className="relative z-10 text-xs">
            ↑
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
