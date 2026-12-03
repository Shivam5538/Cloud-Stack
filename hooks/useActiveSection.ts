'use client';

import { useEffect, useState } from 'react';
import { SCROLL_SECTIONS, ScrollSectionConfig } from '@/lib/scroll-config';

/**
 * Tracks the currently active section based on viewport center.
 */
export function useActiveSection(): {
  activeSection: ScrollSectionConfig;
  activeIndex: number;
} {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const mid = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;

      SCROLL_SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          bestIdx = idx;
          bestDist = 0;
        } else {
          const dist = Math.min(Math.abs(rect.top - mid), Math.abs(rect.bottom - mid));
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        }
      });

      setActiveIndex(bestIdx);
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

  return {
    activeSection: SCROLL_SECTIONS[activeIndex] ?? SCROLL_SECTIONS[0],
    activeIndex,
  };
}
