'use client';

import React, { useState } from 'react';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import {
  InteractionDemo,
  MotionDemo,
  ThreeDDemo,
  UiUxDemo,
} from './CraftDemos';

const CRAFT_CARDS = [
  { id: 'motion', label: '01 · Motion', caption: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  { id: 'interaction', label: '02 · Interaction', caption: 'Magnetic spring physics' },
  { id: 'uiux', label: '03 · UI/UX States', caption: 'Default → Hover → Focus → Success' },
  { id: '3d', label: '04 · Graphic / 3D', caption: 'Cursor-reactive spatial mesh' },
] as const;

/**
 * Compact "Craft in motion" strip of 4 live interactive demos.
 */
export function CraftStrip() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="space-y-5 pt-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
          Craft in Motion — Interactive Demos
        </span>
        <span className="font-mono text-[11px] text-text-secondary hidden sm:inline">
          Hover or interact with each tile
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CRAFT_CARDS.map((card) => {
          const isHovered = hoveredId === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <SpectrumReveal
                asBorder
                radius={220}
                intensity={0.16}
                className="rounded-token-lg border border-border bg-surface p-5"
              >
                <div className="flex flex-col justify-between gap-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                    {card.label}
                  </div>

                  {card.id === 'motion' && <MotionDemo hovered={isHovered} />}
                  {card.id === 'interaction' && <InteractionDemo hovered={isHovered} />}
                  {card.id === 'uiux' && <UiUxDemo hovered={isHovered} />}
                  {card.id === '3d' && <ThreeDDemo hovered={isHovered} />}

                  <div className="border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
                    {card.caption}
                  </div>
                </div>
              </SpectrumReveal>
            </div>
          );
        })}
      </div>
    </div>
  );
}
