'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { StackTool } from '@/lib/stack-data';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { StackIcon } from './StackIcons';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface ToolTileProps {
  tool: StackTool;
  index: number;
  proximity: number; // 0 (far) to 1 (cursor right over/near)
}

/**
 * Rounded 20px tile: monochrome at rest, multi-color gradient spotlight + border,
 * 3D tilt, animated SVG icon, and sliding description on hover.
 */
export function ToolTile({ tool, index, proximity }: ToolTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const proximityScale = reducedMotion || isTouch ? 1 : 1 + proximity * 0.025;

  return (
    <motion.div
      ref={ref}
      data-tool-tile
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, scale: proximityScale }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{
        duration: 0.6,
        delay: reducedMotion ? 0 : index * 0.05,
        ease: EASINGS.entrance,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: reducedMotion || isTouch ? 0 : rotateX,
        rotateY: reducedMotion || isTouch ? 0 : rotateY,
        transformPerspective: 800,
      }}
      className="h-full will-change-transform"
    >
      <SpectrumReveal
        asBorder
        radius={240}
        intensity={0.18}
        className="h-full min-h-[176px] rounded-token-lg border border-border bg-surface transition-colors duration-fast"
      >
        <div className="flex h-full flex-col justify-between p-5">
          {/* Category tag */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              {tool.category}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full transition-opacity duration-fast"
              style={{
                background: tool.gradient,
                opacity: hovered ? 1 : 0.2 + proximity * 0.4,
              }}
            />
          </div>

          {/* Centered Icon & Name */}
          <div className="my-auto flex flex-col items-center justify-center gap-2.5 py-2 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-token-md border border-border bg-raised">
              <StackIcon iconType={tool.iconType} hovered={hovered} id={tool.id} />
            </div>
            <div className="font-sans text-sm font-medium tracking-tight text-text-primary">
              {tool.name}
            </div>
          </div>

          {/* Description slides up on hover */}
          <div className="overflow-hidden min-h-[34px] flex items-end justify-center text-center">
            <motion.p
              initial={false}
              animate={{
                y: hovered ? 0 : 10,
                opacity: hovered ? 1 : 0,
              }}
              transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
              className="text-[11px] leading-snug text-text-secondary line-clamp-2"
            >
              {tool.description}
            </motion.p>
          </div>
        </div>
      </SpectrumReveal>
    </motion.div>
  );
}
