'use client';

import React, { Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IndexRowData } from '@/lib/index-data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const CodePreview = lazy(() => import('./previews/CodePreview'));
const MotionPreview = lazy(() => import('./previews/MotionPreview'));
const UXPreview = lazy(() => import('./previews/UXPreview'));
const InteractionPreview = lazy(() => import('./previews/InteractionPreview'));
const VisualPreview = lazy(() => import('./previews/VisualPreview'));
const DeployPreview = lazy(() => import('./previews/DeployPreview'));

interface IndexPreviewPanelProps {
  activeRow: IndexRowData | null;
  hovered: boolean;
  inView: boolean;
}

export function RenderPreview({
  row,
  hovered,
  inView,
}: {
  row: IndexRowData;
  hovered: boolean;
  inView: boolean;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-[180px] w-full rounded-token-md border border-border bg-[#08080a]" />
      }
    >
      {row.previewType === 'code' && <CodePreview hovered={hovered} inView={inView} />}
      {row.previewType === 'motion' && <MotionPreview hovered={hovered} inView={inView} />}
      {row.previewType === 'ux' && <UXPreview hovered={hovered} inView={inView} />}
      {row.previewType === 'interaction' && (
        <InteractionPreview hovered={hovered} inView={inView} />
      )}
      {row.previewType === 'visual' && <VisualPreview hovered={hovered} inView={inView} />}
      {row.previewType === 'deploy' && <DeployPreview hovered={hovered} inView={inView} />}
    </Suspense>
  );
}

/**
 * Sticky desktop preview panel (rounded 24px, #101012 surface, 1px hairline border)
 * switching previews with a 0.5s eased crossfade + clip-path reveal.
 */
export function IndexPreviewPanel({
  activeRow,
  hovered,
  inView,
}: IndexPreviewPanelProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="rounded-token-xl border border-border bg-surface p-6 md:p-7 min-h-[370px] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
          {activeRow ? `${activeRow.number} · Live Preview` : 'Cloud Stack · Index'}
        </span>
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full transition-colors duration-fast ${
            hovered ? 'bg-spectrum-cyan' : 'bg-white/25'
          }`}
        />
      </div>

      {/* Stage */}
      <div className="relative my-auto py-4">
        <AnimatePresence mode="wait">
          {activeRow ? (
            <motion.div
              key={activeRow.id}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: 'inset(0 0 18% 0)' }
              }
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: 'inset(12% 0 0% 0)' }
              }
              transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
              className="space-y-4"
            >
              <RenderPreview row={activeRow} hovered={hovered} inView={inView} />
              <p className="sr-only">{activeRow.previewAlt}</p>
            </motion.div>
          ) : (
            <motion.div
              key="default-mark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
              className="flex h-[200px] flex-col items-center justify-center gap-4 text-center"
            >
              {/* Calm Cloud Stack 3-layer mark */}
              <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
                aria-hidden="true"
                className="text-white/70"
              >
                <path
                  d="M8 15L22 8L36 15L22 22L8 15Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 22L22 29L36 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.6"
                />
                <path
                  d="M8 29L22 36L36 29"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.3"
                />
              </svg>
              <p className="font-mono text-xs text-text-secondary max-w-[220px]">
                Hover or select any capability row to preview how it moves.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-text-secondary">
        <span>{activeRow ? activeRow.title : '6 Disciplines'}</span>
        <span>{activeRow ? `${activeRow.tools.length} tools` : 'Monochrome + Touch'}</span>
      </div>
    </div>
  );
}
