'use client';

import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FilterBarProps<T extends string> {
  options: readonly T[];
  active: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}

export function FilterBar<T extends string>({
  options,
  active,
  onChange,
  ariaLabel = 'Filter items',
}: FilterBarProps<T>) {
  const prefersReduced = useReducedMotion();
  const groupId = useId();

  return (
    <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const selected = active === opt;
        return (
          <button
            key={opt}
            role="tab"
            aria-selected={selected}
            type="button"
            onClick={() => onChange(opt)}
            className={`relative rounded-pill border px-4 py-1.5 font-mono text-xs transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
              selected
                ? 'border-white text-bg font-medium'
                : 'border-border bg-surface text-text-secondary hover:border-white/25 hover:text-text-primary'
            }`}
          >
            {selected && (
              <motion.span
                layoutId={`filter-pill-${groupId}`}
                transition={prefersReduced ? { duration: 0 } : EASINGS.spring}
                className="absolute inset-0 rounded-pill bg-white"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
