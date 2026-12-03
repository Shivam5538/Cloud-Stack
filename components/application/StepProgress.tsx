'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STEP_META } from '@/lib/application-data';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface StepProgressProps {
  currentStep: number;
  maxVisitedStep: number;
  onStepClick: (step: number) => void;
}

export function StepProgress({
  currentStep,
  maxVisitedStep,
  onStepClick,
}: StepProgressProps) {
  const progressPct = (currentStep / (STEP_META.length - 1)) * 100;

  return (
    <div className="relative mb-8">
      {/* Track */}
      <div className="relative mx-4 h-[2px] bg-white/[0.08]">
        <motion.div
          className="h-full bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee]"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
        />
      </div>

      {/* Nodes */}
      <div className="-mt-[13px] flex items-start justify-between">
        {STEP_META.map((s, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;
          const isClickable = idx <= maxVisitedStep && idx !== currentStep;

          return (
            <button
              key={s.number}
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick(idx)}
              className={`group flex flex-col items-center gap-2 focus:outline-none ${
                isClickable ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`relative flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] transition-all ${
                  isCompleted
                    ? 'border-[#4f8cff] bg-[#4f8cff] text-white'
                    : isActive
                    ? 'border-[#4f8cff] bg-[#101012] text-white shadow-[0_0_16px_rgba(79,140,255,0.5)]'
                    : 'border-white/15 bg-[#101012] text-[#8b8b93]'
                }`}
              >
                {isCompleted ? '✓' : s.number}
              </span>
              <span
                className={`hidden font-mono text-[10px] uppercase tracking-wider sm:block ${
                  isActive
                    ? 'text-[#f2f2f3]'
                    : isCompleted
                    ? 'text-[#8b8b93] group-hover:text-[#f2f2f3]'
                    : 'text-[#8b8b93]/60'
                }`}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
