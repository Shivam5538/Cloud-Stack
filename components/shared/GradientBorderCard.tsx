'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface GradientBorderCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export function GradientBorderCard({
  children,
  className = '',
  innerClassName = '',
}: GradientBorderCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={
        prefersReduced ? undefined : { y: -4, transition: EASINGS.spring }
      }
      className={`group relative rounded-[20px] p-[1px] ${className}`}
    >
      {/* Monochrome border at rest */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[20px] bg-white/[0.08] transition-opacity duration-500 group-hover:opacity-0"
      />
      {/* Spectrum gradient border on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-[#4f8cff]/60 via-[#8b5cf6]/50 to-[#22d3ee]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        className={`relative h-full w-full rounded-[19px] bg-[#101012] ${innerClassName}`}
      >
        {children}
      </div>
    </motion.div>
  );
}
