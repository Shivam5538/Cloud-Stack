'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface HiringStep {
  step: string;
  title: string;
  desc: string;
}

export function HiringProcess({ steps }: { steps: readonly HiringStep[] }) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="relative">
      {/* Desktop drawing connector line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-6 hidden h-[2px] overflow-hidden bg-white/[0.06] lg:block"
      >
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: DURATIONS.slow, ease: EASINGS.entrance }}
          style={{ transformOrigin: 'left center' }}
          className="h-full w-full bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee]"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.div
              key={item.step}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: DURATIONS.base,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: EASINGS.entrance,
              }}
              whileHover={
                prefersReduced ? undefined : { y: -4, transition: EASINGS.spring }
              }
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              tabIndex={0}
              className={`group relative rounded-token-xl border p-5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f8cff] ${
                isActive
                  ? 'border-[#4f8cff]/50 bg-[#141418] shadow-[0_12px_36px_rgba(79,140,255,0.12)]'
                  : 'border-border bg-surface hover:border-white/20'
              }`}
            >
              {/* Step Node */}
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs transition-all duration-300 ${
                    isActive
                      ? 'border-[#22d3ee] bg-[#22d3ee]/15 text-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.4)]'
                      : 'border-white/15 bg-[#08080a] text-[#8b8b93] group-hover:border-white/30 group-hover:text-white'
                  }`}
                >
                  {item.step}
                </span>

                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                    isActive ? 'bg-[#22d3ee]' : 'bg-white/10'
                  }`}
                />
              </div>

              <h3 className="font-sans text-base font-medium text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
