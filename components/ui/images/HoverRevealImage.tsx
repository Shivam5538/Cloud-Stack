'use client';

import React from 'react';
import Image from 'next/image';
import { DARK_BLUR_DATA_URL, ImageAsset } from '@/lib/images';
import { ImageFrame } from './ImageFrame';

interface HoverRevealImageProps {
  asset: ImageAsset;
  sizes?: string;
  aspectClass?: string;
  className?: string;
  hovered?: boolean;
  priority?: boolean;
}

/**
 * Monochrome image at rest that smoothly reveals full color, 1.05x zoom,
 * and a soft spectrum border glow on hover.
 */
export function HoverRevealImage({
  asset,
  sizes = '(max-width: 768px) 100vw, 40vw',
  aspectClass = 'aspect-[16/10]',
  className = '',
  hovered = false,
  priority = false,
}: HoverRevealImageProps) {
  return (
    <ImageFrame
      label={asset.label}
      aspectClass={aspectClass}
      hovered={hovered}
      className={className}
    >
      <div
        className={`relative h-full w-full transition-transform duration-[600ms] ease-entrance ${
          hovered ? 'scale-[1.05]' : 'group-hover:scale-[1.05]'
        }`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={DARK_BLUR_DATA_URL}
          className="object-cover"
        />
      </div>
    </ImageFrame>
  );
}
