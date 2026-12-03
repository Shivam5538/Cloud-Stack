'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Magnetic } from '@/components/ui/Magnetic';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EASINGS } from '@/lib/tokens';

/**
 * 1. Motion Demo: Easing curve editor where a dot travels along a Bezier curve in a loop.
 * Monochrome at rest, spectrum color on hover.
 */
export function MotionDemo({ hovered }: { hovered: boolean }) {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (reducedMotion || !dotRef.current) return;
    let frameId: number;
    const start = performance.now();

    // Cubic-bezier(0.16, 1, 0.3, 1) visual path coordinates from (16, 68) to (164, 16)
    const p0 = { x: 16, y: 68 };
    const p1 = { x: 40, y: 16 };
    const p2 = { x: 60, y: 16 };
    const p3 = { x: 164, y: 16 };

    const tick = (now: number) => {
      const t = ((now - start) % 2200) / 2200;
      const u = 1 - t;
      const x =
        u * u * u * p0.x +
        3 * u * u * t * p1.x +
        3 * u * t * t * p2.x +
        t * t * t * p3.x;
      const y =
        u * u * u * p0.y +
        3 * u * u * t * p1.y +
        3 * u * t * t * p2.y +
        t * t * t * p3.y;

      if (dotRef.current) {
        dotRef.current.setAttribute('cx', x.toFixed(1));
        dotRef.current.setAttribute('cy', y.toFixed(1));
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  return (
    <div className="flex h-24 items-center justify-center">
      <svg width="180" height="84" viewBox="0 0 180 84" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="craftCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f8cff" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {/* Handles */}
        <line x1="16" y1="68" x2="40" y2="16" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />
        <line x1="164" y1="16" x2="60" y2="16" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />
        {/* Curve */}
        <path
          d="M16 68 C 40 16, 60 16, 164 16"
          stroke={hovered ? 'url(#craftCurveGrad)' : 'rgba(242,242,243,0.55)'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Traveling dot */}
        <circle
          ref={dotRef}
          cx="16"
          cy="68"
          r="4.5"
          fill={hovered ? '#22d3ee' : '#ffffff'}
        />
      </svg>
    </div>
  );
}

/**
 * 2. Interaction Demo: Live playable magnetic button.
 */
export function InteractionDemo({ hovered }: { hovered: boolean }) {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex h-24 items-center justify-center">
      <Magnetic strength={0.4}>
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          className="relative overflow-hidden rounded-pill border px-5 py-2 font-mono text-xs transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
          style={{
            borderColor: hovered ? 'rgba(79,140,255,0.75)' : 'rgba(255,255,255,0.2)',
            background: hovered
              ? 'linear-gradient(135deg, rgba(79,140,255,0.2), rgba(139,92,246,0.2))'
              : '#16161a',
            color: '#f2f2f3',
          }}
        >
          {clicks > 0 ? `Pulled ×${clicks}` : 'Pull Me'}
        </button>
      </Magnetic>
    </div>
  );
}

/**
 * 3. UI/UX Demo: Mini component cycling cleanly through UI states.
 */
const UI_STATES = ['default', 'hover', 'focus', 'active', 'success'] as const;

export function UiUxDemo({ hovered }: { hovered: boolean }) {
  const [idx, setIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % UI_STATES.length);
    }, 1150);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const state = UI_STATES[idx];

  const borderStyle =
    state === 'focus'
      ? 'rgba(79, 140, 255, 0.9)'
      : state === 'success'
        ? 'rgba(34, 211, 238, 0.85)'
        : state === 'hover'
          ? 'rgba(255, 255, 255, 0.45)'
          : 'rgba(255, 255, 255, 0.14)';

  return (
    <div className="flex h-24 flex-col items-center justify-center gap-2">
      <motion.div
        animate={{
          scale: state === 'active' ? 0.94 : 1,
        }}
        transition={EASINGS.spring}
        className="flex w-36 items-center justify-between rounded-token-sm border bg-[#16161a] px-3.5 py-2 transition-colors duration-fast"
        style={{
          borderColor: hovered ? borderStyle : 'rgba(255,255,255,0.2)',
          boxShadow:
            hovered && state === 'focus'
              ? '0 0 0 3px rgba(79,140,255,0.2)'
              : 'none',
        }}
      >
        <span className="font-mono text-[11px] uppercase text-text-primary">
          {state}
        </span>
        <span
          className="h-2 w-2 rounded-full transition-colors"
          style={{
            backgroundColor:
              hovered && state === 'success'
                ? '#22d3ee'
                : hovered && state === 'focus'
                  ? '#4f8cff'
                  : 'rgba(255,255,255,0.45)',
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * 4. Graphic / 3D Demo: Cursor-reactive rotating wireframe prism (CSS 3D, zero heavy overhead).
 */
export function ThreeDDemo({ hovered }: { hovered: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 25, y: 35 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({ x: 25 - ny * 55, y: 35 + nx * 70 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setRot({ x: 25, y: 35 })}
      className="flex h-24 items-center justify-center"
      style={{ perspective: '400px' }}
    >
      <div
        className="relative h-11 w-11 transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: reducedMotion
            ? 'rotateX(25deg) rotateY(35deg)'
            : `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {[
          'translateZ(22px)',
          'rotateY(180deg) translateZ(22px)',
          'rotateY(90deg) translateZ(22px)',
          'rotateY(-90deg) translateZ(22px)',
          'rotateX(90deg) translateZ(22px)',
          'rotateX(-90deg) translateZ(22px)',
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
                : 'rgba(255,255,255,0.28)',
              backgroundColor: hovered
                ? 'rgba(79,140,255,0.06)'
                : 'rgba(255,255,255,0.02)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
