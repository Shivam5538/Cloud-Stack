'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StackLayer } from '@/lib/stack-data';
import { ToolTile } from './ToolTile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { EASINGS } from '@/lib/tokens';

interface ToolGridProps {
  layer: StackLayer;
}

/**
 * Fixed-height animated tile grid for the active stack layer.
 * Computes cursor proximity for nearby tiles for a magnetic feel.
 */
export function ToolGrid({ layer }: ToolGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [proximities, setProximities] = useState<Record<string, number>>({});
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !gridRef.current) return;
    const tiles = gridRef.current.querySelectorAll<HTMLElement>('[data-tool-tile]');
    const next: Record<string, number> = {};

    tiles.forEach((tile, idx) => {
      const rect = tile.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const factor = Math.max(0, 1 - dist / 240);
      const tool = layer.tools[idx];
      if (tool) next[tool.id] = Number(factor.toFixed(2));
    });

    setProximities(next);
  };

  const handleMouseLeave = () => {
    setProximities({});
  };

  return (
    <div
      id={`stack-panel-${layer.id}`}
      role="tabpanel"
      aria-live="polite"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={gridRef}
      className="min-h-[460px] rounded-token-xl border border-border bg-bg/60 p-5 md:p-7 flex flex-col justify-between gap-6"
    >
      {/* Active layer header inside panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <span className="font-mono text-xs text-text-secondary">
            {layer.shortLabel}
          </span>
          <p className="text-sm text-text-secondary mt-0.5">{layer.subtitle}</p>
        </div>
        <span className="font-mono text-xs text-text-primary shrink-0">
          {layer.tools.length} capabilities
        </span>
      </div>

      {/* Staggered masked grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={layer.id}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25, ease: EASINGS.entrance }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 md:gap-4 flex-1 content-start"
        >
          {layer.tools.map((tool, idx) => (
            <ToolTile
              key={tool.id}
              tool={tool}
              index={idx}
              proximity={proximities[tool.id] ?? 0}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
