'use client';

import React from 'react';
import Image from 'next/image';
import { DARK_BLUR_DATA_URL, ImageAsset } from '@/lib/images';

interface AvatarRingProps {
  asset: ImageAsset;
  active?: boolean;
  size?: number;
}

/**
 * Testimonial avatar with a thin spectrum gradient ring that lights up when active.
 */
export function AvatarRing({ asset, active = false, size = 44 }: AvatarRingProps) {
  return (
    <div
      className="relative shrink-0 rounded-full p-[1.5px] transition-all duration-[600ms] ease-entrance"
      style={{
        width: size,
        height: size,
        background: active
          ? 'linear-gradient(135deg, #4f8cff, #8b5cf6, #22d3ee, #ec4899)'
          : 'rgba(255, 255, 255, 0.16)',
      }}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-full bg-raised transition-[filter] duration-[600ms] ease-entrance ${
          active ? 'grayscale-0' : 'grayscale contrast-110'
        }`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={`${size}px`}
          placeholder="blur"
          blurDataURL={DARK_BLUR_DATA_URL}
          className="object-cover"
        />
      </div>
    </div>
  );
}
