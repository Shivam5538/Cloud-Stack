'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BuildStepId } from '@/lib/hero-data';

interface PhoneMockupProps {
  stepId: BuildStepId;
  reducedMotion: boolean;
  pushOut: boolean;
}

/**
 * Floating mobile mockup overlapping bottom-right of the browser window.
 * Hidden on small mobile viewports.
 */
export function PhoneMockup({
  stepId,
  reducedMotion,
  pushOut,
}: PhoneMockupProps) {
  const isWireframe = stepId === 'sketch';

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: 0,
        x: pushOut && !reducedMotion ? 10 : 0,
      }}
      transition={{ duration: 0.55, delay: 0.2 }}
      className="hidden sm:flex absolute -bottom-5 -right-3 z-30 h-[172px] w-[96px] flex-col justify-between rounded-token-lg border border-white/15 bg-[#0b0b0e] p-2.5 shadow-[0_20px_45px_rgba(0,0,0,0.8)]"
    >
      {/* Notch */}
      <div className="mx-auto h-1 w-7 rounded-full bg-white/20" />

      {/* Simplified mobile layout */}
      <div className="space-y-2 my-auto">
        <div
          className={`h-2.5 w-full rounded ${
            isWireframe ? 'border border-dashed border-white/25' : 'bg-white/75'
          }`}
        />
        <div
          className={`h-1.5 w-2/3 rounded ${
            isWireframe ? 'border border-dashed border-white/20' : 'bg-white/30'
          }`}
        />
        <div
          className={`h-9 w-full rounded-md ${
            isWireframe
              ? 'border border-dashed border-white/20'
              : 'border border-white/15 bg-surface'
          }`}
        />
      </div>

      {/* Bottom indicator */}
      <div className="mx-auto h-1 w-8 rounded-full bg-white/15" />
    </motion.div>
  );
}
