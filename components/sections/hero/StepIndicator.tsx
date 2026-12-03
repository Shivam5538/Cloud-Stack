'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BUILD_STEPS } from '@/lib/hero-data';
import { EASINGS } from '@/lib/tokens';

interface StepIndicatorProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  reducedMotion: boolean;
}

/**
 * 5 clickable mono step labels (01 SKETCH -> 05 LIVE) with a hairline progress bar.
 */
export function StepIndicator({
  activeIndex,
  onSelect,
  reducedMotion,
}: StepIndicatorProps) {
  const progress = ((activeIndex + 1) / BUILD_STEPS.length) * 100;

  return (
    <div className="w-full space-y-2.5 pt-2">
      <div
        role="tablist"
        aria-label="Website build sequence"
        className="flex flex-wrap items-center justify-between gap-1.5"
      >
        {BUILD_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => onSelect(idx)}
              className={`rounded-pill px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                isActive
                  ? 'bg-white text-bg font-medium'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {step.num} {step.label}
            </button>
          );
        })}
      </div>

      {/* Hairline progress bar */}
      <div className="h-[1px] w-full overflow-hidden bg-white/10">
        <motion.div
          className="h-full bg-white"
          animate={{ width: `${progress}%` }}
          transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASINGS.entrance }}
        />
      </div>
    </div>
  );
}
