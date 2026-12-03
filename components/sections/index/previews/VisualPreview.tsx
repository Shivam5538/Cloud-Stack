'use client';

import React, { useRef, useState } from 'react';
import { PreviewProps } from './CodePreview';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function VisualPreview({ hovered }: PreviewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 24, y: 36 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({ x: 24 - ny * 60, y: 36 + nx * 75 });
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setRot({ x: 24, y: 36 })}
      className="flex h-[180px] w-full flex-col items-center justify-center gap-4 rounded-token-md border border-border bg-[#08080a] p-5"
      style={{ perspective: '460px' }}
    >
      <div
        className="relative h-14 w-14 transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: reducedMotion
            ? 'rotateX(24deg) rotateY(36deg)'
            : `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {[
          'translateZ(28px)',
          'rotateY(180deg) translateZ(28px)',
          'rotateY(90deg) translateZ(28px)',
          'rotateY(-90deg) translateZ(28px)',
          'rotateX(90deg) translateZ(28px)',
          'rotateX(-90deg) translateZ(28px)',
        ].map((tf, i) => (
          <div
            key={i}
            className="absolute inset-0 border transition-colors duration-fast"
            style={{
              transform: tf,
              borderColor: hovered
                ? i % 2 === 0
                  ? 'rgba(79,140,255,0.85)'
                  : 'rgba(139,92,246,0.85)'
                : 'rgba(255,255,255,0.32)',
              backgroundColor: hovered
                ? 'rgba(79,140,255,0.06)'
                : 'rgba(255,255,255,0.02)',
            }}
          />
        ))}
      </div>
      <span className="font-mono text-[10px] text-text-secondary">
        Move pointer to rotate wireframe
      </span>
    </div>
  );
}
