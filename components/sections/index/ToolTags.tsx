'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface ToolTagsProps {
  tools: string[];
  visible: boolean;
}

/**
 * Small mono tool tags below each index title that stagger in on hover.
 */
export function ToolTags({ tools, visible }: ToolTagsProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className="flex flex-wrap gap-1.5 pt-2">
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-pill border border-border bg-raised px-2.5 py-0.5 font-mono text-[10px] text-text-secondary"
          >
            {tool}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex flex-wrap gap-1.5 pt-2 overflow-hidden"
      aria-hidden={!visible}
    >
      {tools.map((tool, idx) => (
        <motion.span
          key={tool}
          initial={false}
          animate={{
            opacity: visible ? 1 : 0,
            y: visible ? 0 : 8,
          }}
          transition={{
            duration: DURATIONS.fast,
            delay: visible ? idx * 0.04 : 0,
            ease: EASINGS.entrance,
          }}
          className="rounded-pill border border-white/15 bg-raised px-2.5 py-0.5 font-mono text-[10px] text-text-primary will-change-transform"
        >
          {tool}
        </motion.span>
      ))}
    </div>
  );
}
