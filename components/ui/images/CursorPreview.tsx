'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { DARK_BLUR_DATA_URL, ImageAsset } from '@/lib/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface CursorPreviewProps {
  asset: ImageAsset | null;
}

/**
 * Smooth lerped floating image preview that tracks the pointer on desktop
 * when hovering service cards. Disabled on touch devices and reduced motion.
 */
export function CursorPreview({ asset }: CursorPreviewProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -200, y: -200 });
  const current = useRef({ x: -200, y: -200 });
  const rafRef = useRef<number | null>(null);

  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX + 24;
      target.current.y = e.clientY - 80;
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.16;
      current.current.y += (target.current.y - current.current.y) * 0.16;

      if (boxRef.current) {
        boxRef.current.style.transform = `translate3d(${current.current.x.toFixed(1)}px, ${current.current.y.toFixed(1)}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isDesktop, reducedMotion]);

  if (!isDesktop || reducedMotion) return null;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-56 overflow-hidden rounded-token-lg border border-white/20 bg-surface shadow-[0_24px_56px_rgba(0,0,0,0.75)] transition-opacity duration-300 ease-entrance will-change-transform"
      style={{ opacity: asset ? 1 : 0 }}
    >
      {asset && (
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={asset.src}
            alt=""
            fill
            sizes="224px"
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 to-transparent px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-white">
            {asset.label ?? asset.section}
          </div>
        </div>
      )}
    </div>
  );
}
