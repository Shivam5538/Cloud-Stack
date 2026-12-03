'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { OrbitNodeData } from '@/lib/orbit-data';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { StackIcon } from '@/components/sections/stack/StackIcons';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface NodeDetailCardProps {
  node: OrbitNodeData | null;
  onClose: () => void;
}

/**
 * Center-expanded detail card when an orbiting node is clicked.
 * Closes cleanly on Esc or close button click.
 */
export function NodeDetailCard({ node, onClose }: NodeDetailCardProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!node) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [node, onClose]);

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${node.name} details`}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
          transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
          className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-bg/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <SpectrumReveal
              asBorder
              radius={280}
              intensity={0.2}
              className="rounded-token-xl border border-white/20 bg-surface p-6 md:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.8)]"
            >
              <div className="space-y-5">
                {/* Top Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-token-md border border-white/15 bg-raised">
                      <StackIcon iconType={node.iconType} hovered id={`detail-${node.id}`} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-spectrum-cyan">
                        {node.categoryLabel}
                      </span>
                      <h3 className="font-sans text-2xl font-semibold tracking-tight text-white">
                        {node.name}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close detail card"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-xs text-text-secondary hover:border-white/30 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
                  >
                    ✕
                  </button>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-text-primary">
                  {node.description}
                </p>

                {/* Use Case */}
                <div className="rounded-token-md border border-border bg-bg p-4 space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
                    How Cloud Stack uses it
                  </div>
                  <p className="text-xs leading-relaxed text-text-secondary">
                    {node.useCase}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-text-secondary">
                  <span>Press Esc to return to orbit</span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-text-primary hover:underline underline-offset-4"
                  >
                    Return to Orbit →
                  </button>
                </div>
              </div>
            </SpectrumReveal>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
