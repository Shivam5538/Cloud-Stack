'use client';

import React from 'react';
import { OrbitRingConfig } from '@/lib/orbit-data';

interface OrbitRingProps {
  ring: OrbitRingConfig;
  radius: number;
  verticalFlatten: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  scaleProgress: number; // 0 to 1 for scroll expansion
}

/**
 * 1px hairline elliptical orbit ring with faint tick marks and mono coordinates.
 */
export function OrbitRing({
  ring,
  radius,
  verticalFlatten,
  isHighlighted,
  isDimmed,
  scaleProgress,
}: OrbitRingProps) {
  const width = radius * 2;
  const height = radius * 2 * verticalFlatten;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-base"
      style={{
        width,
        height,
        opacity: isDimmed ? 0.25 : 1,
        transform: `translate(-50%, -50%) scale(${scaleProgress})`,
      }}
    >
      {/* Elliptical hairline SVG */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="overflow-visible"
      >
        <ellipse
          cx={radius}
          cy={height / 2}
          rx={radius - 1}
          ry={height / 2 - 1}
          stroke={isHighlighted ? 'rgba(79, 140, 255, 0.45)' : 'rgba(255, 255, 255, 0.08)'}
          strokeWidth="1"
          strokeDasharray={isHighlighted ? 'none' : '4 6'}
        />

        {/* Faint cardinal tick marks */}
        {[
          { x: radius, y: 0 },
          { x: width, y: height / 2 },
          { x: radius, y: height },
          { x: 0, y: height / 2 },
        ].map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r="1.5"
            fill={isHighlighted ? '#4f8cff' : 'rgba(255,255,255,0.22)'}
          />
        ))}
      </svg>

      {/* Tiny mono coordinate label */}
      <span
        className={`absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest transition-colors duration-fast ${
          isHighlighted ? 'text-spectrum-cyan' : 'text-text-secondary/50'
        }`}
      >
        {ring.coordLabel}
      </span>
    </div>
  );
}
