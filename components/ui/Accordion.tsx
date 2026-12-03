'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

export interface AccordionEntry {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionEntry[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-sm"
            >
              <span
                className={`font-sans text-base md:text-lg font-medium tracking-tight transition-colors duration-fast ${
                  isOpen
                    ? 'text-white'
                    : 'text-text-primary group-hover:text-white'
                }`}
              >
                {item.question}
              </span>

              <span
                aria-hidden="true"
                className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-fast ${
                  isOpen
                    ? 'border-white/30 bg-raised text-white'
                    : 'border-border bg-surface text-text-secondary group-hover:border-white/25 group-hover:text-white'
                }`}
              >
                <span className="block h-[1.5px] w-3 bg-current" />
                <motion.span
                  animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                  transition={EASINGS.spring}
                  className="absolute block h-3 w-[1.5px] bg-current"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-12 text-sm md:text-base leading-relaxed text-text-secondary">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
