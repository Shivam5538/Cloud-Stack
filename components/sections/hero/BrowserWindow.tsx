'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { BuildStepId, LIVE_URL } from '@/lib/hero-data';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import {
  CodeStep,
  DesignStep,
  LiveStep,
  MotionStep,
  WireframeStep,
} from './BuilderSteps';

interface BrowserWindowProps {
  stepId: BuildStepId;
  hovered: boolean;
  paused: boolean;
  reducedMotion: boolean;
  spreadCards: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

/**
 * Floating dark browser window (#101012, 1px hairline border, rounded 20-24px)
 * that morphs smoothly between the 5 self-building steps.
 */
export function BrowserWindow({
  stepId,
  hovered,
  paused,
  reducedMotion,
  spreadCards,
  onHoverStart,
  onHoverEnd,
}: BrowserWindowProps) {
  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative w-full"
    >
      <SpectrumReveal
        asBorder
        radius={320}
        intensity={0.18}
        className="w-full rounded-token-xl border border-white/10 bg-surface shadow-[0_28px_70px_rgba(0,0,0,0.7)]"
      >
        {/* Minimal top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>

          <div className="rounded-pill border border-white/10 bg-[#08080a] px-3 py-0.5 font-mono text-[10px] text-text-secondary">
            {stepId === 'live' ? LIVE_URL : 'localhost:3000'}
          </div>

          <span className="w-8 text-right font-mono text-[9px] text-text-secondary">
            {hovered ? 'PAUSED' : ''}
          </span>
        </div>

        {/* Fixed-height stage to prevent layout shift */}
        <div className="relative h-[200px] sm:h-[225px] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepId}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
              className="h-full w-full"
            >
              {stepId === 'sketch' && (
                <WireframeStep
                  paused={paused}
                  hovered={hovered}
                  reducedMotion={reducedMotion}
                  spreadCards={spreadCards}
                />
              )}
              {stepId === 'design' && (
                <DesignStep
                  paused={paused}
                  hovered={hovered}
                  reducedMotion={reducedMotion}
                  spreadCards={spreadCards}
                />
              )}
              {stepId === 'code' && (
                <CodeStep
                  paused={paused}
                  hovered={hovered}
                  reducedMotion={reducedMotion}
                  spreadCards={spreadCards}
                />
              )}
              {stepId === 'motion' && (
                <MotionStep
                  paused={paused}
                  hovered={hovered}
                  reducedMotion={reducedMotion}
                  spreadCards={spreadCards}
                />
              )}
              {stepId === 'live' && (
                <LiveStep
                  paused={paused}
                  hovered={hovered}
                  reducedMotion={reducedMotion}
                  spreadCards={spreadCards}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </SpectrumReveal>
    </div>
  );
}
