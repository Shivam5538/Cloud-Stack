'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChipGroupProps {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

export function ChipGroup({ label, options, value, onChange }: ChipGroupProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-2">
      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
        {label}
      </span>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <motion.button
              key={opt}
              type="button"
              role="radio"
              aria-checked={active}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={EASINGS.spring}
              onClick={() => onChange(opt)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                active
                  ? 'border-[#4f8cff]/60 bg-gradient-to-r from-[#4f8cff]/20 to-[#8b5cf6]/20 text-white shadow-[0_0_20px_rgba(79,140,255,0.2)]'
                  : 'border-white/[0.08] bg-[#0c0c0f] text-[#8b8b93] hover:border-white/20 hover:text-[#f2f2f3]'
              }`}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
