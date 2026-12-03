'use client';

import React from 'react';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

interface ImageFrameProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
  aspectClass?: string;
  hovered?: boolean;
  /** Keep monochrome at rest and reveal color on hover/active */
  colorOnHover?: boolean;
}

/**
 * Consistent dark image container: 1px hairline border, 16-24px radius,
 * subtle dark gradient scrim, optional glass label chip, and spectrum glow.
 */
export function ImageFrame({
  children,
  label,
  className = '',
  aspectClass = 'aspect-[16/10]',
  hovered = false,
  colorOnHover = true,
}: ImageFrameProps) {
  return (
    <SpectrumReveal
      asBorder
      radius={320}
      intensity={0.18}
      className={`group relative overflow-hidden rounded-token-xl border border-border bg-surface shadow-[0_16px_44px_rgba(0,0,0,0.45)] ${aspectClass} ${className}`}
    >
      {/* Image content with grayscale -> color transition */}
      <div
        className={`relative h-full w-full transition-[filter] duration-[600ms] ease-entrance ${
          colorOnHover
            ? hovered
              ? 'grayscale-0 contrast-100'
              : 'grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100'
            : ''
        }`}
      >
        {children}
      </div>

      {/* Subtle dark gradient scrim for AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/75 via-transparent to-bg/20"
      />

      {/* Optional mono corner glass label */}
      {label && (
        <span className="pointer-events-none absolute left-3.5 top-3.5 z-20 rounded-pill border border-white/15 bg-bg/75 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-text-primary backdrop-blur-md">
          {label}
        </span>
      )}
    </SpectrumReveal>
  );
}
