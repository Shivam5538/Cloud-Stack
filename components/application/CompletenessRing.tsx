'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

export function CompletenessRing({ percent }: { percent: number }) {
  const radius = 18;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - percent / 100);

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative h-11 w-11">
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <defs>
            <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f8cff" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="3"
          />
          <motion.circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="url(#ring-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circ}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
            transform="rotate(-90 22 22)"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-[#f2f2f3]">
          {percent}%
        </span>
      </div>
      <div className="hidden sm:block">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          Profile
        </p>
        <p className="text-xs font-medium text-[#f2f2f3]">Completeness</p>
      </div>
    </div>
  );
}
