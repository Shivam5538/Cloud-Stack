'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SpectrumReveal } from './SpectrumReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  accentColor?: string;
  fillMode?: 'spotlight' | 'full';
}

/**
 * Subtle 3D tilt card paired with SpectrumReveal spotlight/full fill and border.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  accentColor,
  fillMode = 'spotlight',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: reducedMotion || isTouch ? 0 : rotateX,
        rotateY: reducedMotion || isTouch ? 0 : rotateY,
        transformPerspective: 900,
      }}
      className={`h-full ${className}`}
    >
      <SpectrumReveal
        asBorder
        radius={300}
        intensity={accentColor ? 0.2 : 0.14}
        accentColor={accentColor}
        fillMode={fillMode}
        className="h-full rounded-token-lg bg-surface border border-border transition-colors duration-base ease-entrance"
      >
        {children}
      </SpectrumReveal>
    </motion.div>
  );
}
