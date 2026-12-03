'use client';

import React from 'react';
import { STEP_META } from '@/lib/application-data';

const STEP_COLORS = [
  '#4f8cff', // 01 Basics: Blue
  '#8b5cf6', // 02 Role: Violet
  '#22d3ee', // 03 Experience: Cyan
  '#ec4899', // 04 Portfolio: Magenta
  '#4f8cff', // 05 Review: Blue
];

export function FormBackground({ step }: { step: number }) {
  const color = STEP_COLORS[step] ?? '#4f8cff';
  const meta = STEP_META[step] ?? STEP_META[0];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
    >
      {/* Shifting pre-blurred glow */}
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-[0.12] blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: color }}
      />
      <div
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-[0.08] blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: color }}
      />

      {/* Faint architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating mono coordinates */}
      <div className="absolute bottom-4 right-5 hidden font-mono text-[10px] uppercase tracking-widest text-[#8b8b93]/40 sm:block">
        STEP {meta.number} / 05 · {meta.est}
      </div>
    </div>
  );
}
