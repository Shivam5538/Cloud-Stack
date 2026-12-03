'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  hoverLift = true,
  onClick,
}: GlassCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      onClick={onClick}
      whileHover={
        hoverLift && !prefersReduced
          ? { y: -4, transition: EASINGS.spring }
          : undefined
      }
      className={`relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#101012]/90 backdrop-blur-md transition-colors duration-300 hover:border-white/[0.16] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
