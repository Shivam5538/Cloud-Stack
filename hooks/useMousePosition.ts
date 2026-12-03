'use client';

import { useEffect, useState } from 'react';

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMousePosition(): MousePosition {
  const [pos, setPos] = useState<MousePosition>({
    x: -100,
    y: -100,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      setPos({
        x: clientX,
        y: clientY,
        normalizedX: (clientX / w - 0.5) * 2,
        normalizedY: (clientY / h - 0.5) * 2,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return pos;
}
