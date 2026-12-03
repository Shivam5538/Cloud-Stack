'use client';

import React from 'react';
import Image from 'next/image';
import { DARK_BLUR_DATA_URL, ImageAsset } from '@/lib/images';

interface DeviceMockupProps {
  desktopAsset: ImageAsset;
  mobileAsset?: ImageAsset;
  hovered?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Layered desktop + optional mobile device mockup frame using next/image.
 * Grayscale at rest, smooth spectrum color reveal on hover.
 */
export function DeviceMockup({
  desktopAsset,
  mobileAsset,
  hovered = false,
  priority = false,
  className = '',
}: DeviceMockupProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Desktop Frame */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-token-lg border bg-[#0b0b0e] shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-[600ms] ease-entrance ${
          hovered ? 'border-white/25' : 'border-border'
        }`}
      >
        {/* Subtle browser header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#101014] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          {desktopAsset.label && (
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-secondary">
              {desktopAsset.label}
            </span>
          )}
        </div>

        <div
          className={`relative h-[calc(100%-29px)] w-full overflow-hidden transition-[filter,transform] duration-[600ms] ease-entrance ${
            hovered ? 'grayscale-0 scale-[1.03]' : 'grayscale contrast-110'
          }`}
        >
          <Image
            src={desktopAsset.src}
            alt={desktopAsset.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            className="object-cover"
          />
        </div>
      </div>

      {/* Optional Overlapping Mobile Device */}
      {mobileAsset && (
        <div
          className={`hidden sm:block absolute -bottom-4 -right-3 z-20 w-[26%] min-w-[92px] max-w-[138px] aspect-[9/16] overflow-hidden rounded-token-md border bg-[#08080a] p-1 shadow-[0_20px_40px_rgba(0,0,0,0.75)] transition-all duration-[600ms] ease-entrance ${
            hovered ? 'border-spectrum-cyan/60 -translate-y-1.5' : 'border-white/15'
          }`}
        >
          <div
            className={`relative h-full w-full overflow-hidden rounded-[10px] transition-[filter] duration-[600ms] ease-entrance ${
              hovered ? 'grayscale-0' : 'grayscale contrast-110'
            }`}
          >
            <Image
              src={mobileAsset.src}
              alt={mobileAsset.alt}
              fill
              sizes="140px"
              priority={priority}
              placeholder="blur"
              blurDataURL={DARK_BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
