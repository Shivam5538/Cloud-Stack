'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Tracks smoothed scroll velocity in pixels per frame for subtle kinetic effects.
 */
export function useScrollVelocity(): number {
  const [velocity, setVelocity] = useState(0);
  const lastY = useRef(0);
  const lastTime = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    lastY.current = window.scrollY;
    lastTime.current = performance.now();

    const update = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(now - lastTime.current, 16);
      const rawVel = ((y - lastY.current) / dt) * 16;

      setVelocity((prev) => prev * 0.85 + rawVel * 0.15);

      lastY.current = y;
      lastTime.current = now;
      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return velocity;
}
