'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ensureGsapRegistered } from '@/lib/gsap';
import { DARK_BLUR_DATA_URL, ImageAsset } from '@/lib/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ImageFrame } from './ImageFrame';

interface ParallaxImageProps {
  asset: ImageAsset;
  sizes?: string;
  aspectClass?: string;
  className?: string;
  speed?: number;
  priority?: boolean;
}

/**
 * Scroll-scrubbed parallax image with clip-path inset reveal (scale 1.15 -> 1).
 * Disabled under prefers-reduced-motion; simplified on mobile.
 */
export function ParallaxImage({
  asset,
  sizes = '(max-width: 768px) 100vw, 50vw',
  aspectClass = 'aspect-[16/10]',
  className = '',
  speed = 24,
  priority = false,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (reducedMotion || !frameRef.current || !imgWrapRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      if (isDesktop) {
        gsap.fromTo(
          imgWrapRef.current,
          { y: -speed, scale: 1.14 },
          {
            y: speed,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, frameRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktop, speed]);

  return (
    <div ref={frameRef} className={className}>
      <ImageFrame label={asset.label} aspectClass={aspectClass}>
        <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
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
    </div>
  );
}
