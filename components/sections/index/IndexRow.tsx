'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IndexRowData } from '@/lib/index-data';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { ToolTags } from './ToolTags';
import { RenderPreview } from './IndexPreviewPanel';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface IndexRowProps {
  row: IndexRowData;
  isHovered: boolean;
  isAnyHovered: boolean;
  isExpanded: boolean;
  isInCenter: boolean;
  inView: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onToggleExpand: () => void;
  onKeyNavigate: (dir: 'prev' | 'next') => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

/**
 * Full-width 12-column editorial index row with SpectrumReveal spotlight,
 * spring title shift, gradient bottom border, staggered tool tags, and accordion expand.
 */
export function IndexRow({
  row,
  isHovered,
  isAnyHovered,
  isExpanded,
  isInCenter,
  inView,
  onHoverStart,
  onHoverEnd,
  onToggleExpand,
  onKeyNavigate,
  buttonRef,
}: IndexRowProps) {
  const reducedMotion = useReducedMotion();
  const isHighlighted = isHovered || isExpanded || isInCenter;
  const isDimmed = isAnyHovered && !isHovered && !isExpanded;

  return (
    <div
      data-index-row={row.id}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="index-row-item relative transition-opacity duration-fast"
      style={{ opacity: isDimmed ? 0.4 : 1 }}
    >
      {/* Slim vertical scroll-center indicator */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-6 bottom-6 w-[2px] rounded-full transition-opacity duration-base ${
          isInCenter || isHovered ? 'opacity-100 bg-spectrum' : 'opacity-0'
        }`}
      />

      <SpectrumReveal radius={360} intensity={0.12} className="w-full">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isExpanded}
          aria-controls={`index-panel-${row.id}`}
          onClick={onToggleExpand}
          onFocus={onHoverStart}
          onBlur={onHoverEnd}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              onKeyNavigate('next');
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              onKeyNavigate('prev');
            }
          }}
          className="grid w-full grid-cols-12 items-center gap-4 py-6 md:py-8 px-3 md:px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-sm"
        >
          {/* Col 1: Mono number */}
          <div className="col-span-2 md:col-span-1 font-mono text-xs text-text-secondary">
            {row.number}
          </div>

          {/* Col 2–6: Large title + sliding tool tags */}
          <div className="col-span-8 md:col-span-5">
            <motion.h3
              animate={
                reducedMotion
                  ? undefined
                  : { x: isHovered ? 16 : 0 }
              }
              transition={EASINGS.spring}
              className={`font-sans font-medium tracking-[-0.03em] leading-[1.05] transition-colors duration-fast ${
                isHighlighted ? 'text-white' : 'text-text-primary'
              }`}
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)' }}
            >
              {row.title}
            </motion.h3>

            <div className="hidden md:block">
              <ToolTags tools={row.tools} visible={isHovered && !isExpanded} />
            </div>
          </div>

          {/* Col 7–10: One-line description */}
          <div className="hidden md:block md:col-span-4">
            <p className="text-sm leading-relaxed text-text-secondary">
              {row.shortDesc}
            </p>
          </div>

          {/* Col 11–12: Rotating circular arrow button */}
          <div className="col-span-2 flex justify-end">
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-all duration-fast ${
                isExpanded
                  ? 'border-white bg-white text-bg rotate-90'
                  : isHovered
                    ? 'border-white/40 bg-raised text-white rotate-45'
                    : 'border-border bg-surface text-text-secondary'
              }`}
            >
              ↗
            </span>
          </div>
        </button>

        {/* Expandable Accordion Details (full tool list + longer description + mobile preview) */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`index-panel-${row.id}`}
              initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 px-3 md:px-4 pb-8 pt-2">
                <div className="hidden md:block md:col-span-1" />
                <div className="md:col-span-11 space-y-5">
                  <p className="text-sm md:text-base leading-relaxed text-text-secondary max-w-2xl">
                    {row.longDesc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {row.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-pill border border-border bg-raised px-3.5 py-1 font-mono text-xs text-text-primary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Mobile / Tablet inline preview */}
                  <div className="lg:hidden pt-2">
                    <RenderPreview row={row} hovered inView={inView} />
                    <p className="sr-only">{row.previewAlt}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SpectrumReveal>

      {/* Bottom 1px hairline + animated gradient hover border */}
      <div className="index-hairline relative h-[1px] w-full origin-left bg-border">
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-spectrum transition-transform duration-base ease-entrance origin-left ${
            isHovered || isExpanded ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}
