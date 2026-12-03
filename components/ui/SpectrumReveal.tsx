'use client';

import React, { useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SpectrumRevealProps {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  intensity?: number;
  asBorder?: boolean;
  /** Optional single bold accent hex (e.g. '#4f8cff') to replace multi-color aurora */
  accentColor?: string;
  /** 'spotlight' follows cursor as a circle; 'full' fills the entire card background on hover */
  fillMode?: 'spotlight' | 'full';
}

/**
 * Reveals either a multi-color spectrum, a bold single-accent spotlight,
 * or a full-card bold color background on hover.
 */
export function SpectrumReveal({
  children,
  className = '',
  radius = 280,
  intensity = 0.22,
  asBorder = false,
  accentColor,
  fillMode = 'spotlight',
}: SpectrumRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isFullColor = fillMode === 'full' && Boolean(accentColor);

  const spotlightBg = isFullColor
    ? accentColor!
    : accentColor
      ? `radial-gradient(${radius}px circle at ${coords.x}px ${coords.y}px, ${accentColor}${Math.round(
          intensity * 255
        )
          .toString(16)
          .padStart(2, '0')}, transparent 72%)`
      : `radial-gradient(${radius}px circle at ${coords.x}px ${coords.y}px, rgba(79, 140, 255, ${intensity}), rgba(139, 92, 246, ${intensity * 0.85}) 35%, rgba(34, 211, 238, ${intensity * 0.6}) 65%, rgba(236, 72, 153, ${intensity * 0.45}) 85%, transparent 100%)`;

  const borderBg = isFullColor
    ? 'rgba(255, 255, 255, 0.22)'
    : accentColor
      ? `radial-gradient(${radius * 0.95}px circle at ${coords.x}px ${coords.y}px, ${accentColor}, ${accentColor}55 55%, transparent 100%)`
      : `radial-gradient(${radius * 0.9}px circle at ${coords.x}px ${coords.y}px, #4f8cff, #8b5cf6 40%, #22d3ee 75%, #ec4899 100%)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Spotlight radial layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-base ease-entrance"
        style={{
          opacity: hovered && !reducedMotion ? 1 : 0,
          background: spotlightBg,
        }}
      />

      {/* Optional gradient/accent border mask */}
      {asBorder && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-base ease-entrance"
          style={{
            opacity: hovered && !reducedMotion ? 1 : 0,
            background: borderBg,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
