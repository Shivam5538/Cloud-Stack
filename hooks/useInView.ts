'use client';

import { useEffect, useRef, useState } from 'react';
import { ANIMATION_CONFIG } from '@/lib/animation-config';

interface UseInViewOptions {
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Lightweight IntersectionObserver hook to gate counters, typing animations,
 * marquees, and looping hero/canvas graphics so they only run when visible.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  optionsOrThreshold: number | UseInViewOptions = {}
) {
  const opts =
    typeof optionsOrThreshold === 'number'
      ? { threshold: optionsOrThreshold }
      : optionsOrThreshold;
  const {
    once = false,
    threshold = ANIMATION_CONFIG.inView.threshold,
    rootMargin = ANIMATION_CONFIG.inView.rootMargin,
  } = opts;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}
