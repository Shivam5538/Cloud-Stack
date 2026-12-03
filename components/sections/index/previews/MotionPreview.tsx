'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PreviewProps } from './CodePreview';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function MotionPreview({ hovered, inView }: PreviewProps) {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (reducedMotion || !inView || !dotRef.current) return;
    let rafId: number;
    const start = performance.now();
    const p0 = { x: 16, y: 84 };
    const p1 = { x: 42, y: 16 };
    const p2 = { x: 64, y: 16 };
    const p3 = { x: 184, y: 16 };

    const tick = (now: number) => {
      const t = ((now - start) % 2000) / 2000;
      const u = 1 - t;
      const x = u ** 3 * p0.x + 3 * u ** 2 * t * p1.x + 3 * u * t ** 2 * p2.x + t ** 3 * p3.x;
      const y = u ** 3 * p0.y + 3 * u ** 2 * t * p1.y + 3 * u * t ** 2 * p2.y + t ** 3 * p3.y;

      if (dotRef.current) {
        dotRef.current.setAttribute('cx', x.toFixed(1));
        dotRef.current.setAttribute('cy', y.toFixed(1));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion]);

  return (
    <div aria-hidden="true" className="space-y-4 w-full">
      <div className="rounded-token-md border border-border bg-[#08080a] p-4 flex items-center justify-center">
        <svg width="200" height="96" viewBox="0 0 200 96" fill="none">
          <defs>
            <linearGradient id="idxMotionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f8cff" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <line x1="16" y1="84" x2="42" y2="16" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />
          <line x1="184" y1="16" x2="64" y2="16" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />
          <path
            d="M16 84 C 42 16, 64 16, 184 16"
            stroke={hovered ? 'url(#idxMotionGrad)' : 'rgba(242,242,243,0.6)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle ref={dotRef} cx="16" cy="84" r="4.5" fill={hovered ? '#22d3ee' : '#ffffff'} />
        </svg>
      </div>

      {/* Easing comparison bars */}
      <div className="space-y-2 rounded-token-md border border-border bg-[#08080a] p-3">
        {[
          { label: 'entrance', ease: [0.16, 1, 0.3, 1] as const },
          { label: 'spring', ease: [0.34, 1.56, 0.64, 1] as const },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <span className="w-16 font-mono text-[10px] text-text-secondary">{row.label}</span>
            <div className="flex-1 h-1.5 rounded-full bg-raised overflow-hidden">
              <motion.div
                animate={reducedMotion || !inView ? undefined : { x: ['-100%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: row.ease }}
                className="h-full w-1/2 rounded-full"
                style={{
                  background: hovered
                    ? 'linear-gradient(90deg, #4f8cff, #ec4899)'
                    : 'rgba(255,255,255,0.65)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
