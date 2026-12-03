'use client';

import React, { useState } from 'react';
import { TiltCard } from '@/components/ui/TiltCard';

export const HOVER_ACCENTS = [
  '#1e3a8a', // Dark Blue
  '#065f46', // Dark Emerald Green
  '#5b21b6', // Deep Violet
  '#155e75', // Dark Teal
  '#92400e', // Dark Amber
  '#9d174d', // Dark Rose
  '#166534', // Dark Green
  '#3730a3', // Deep Indigo
] as const;

interface AccentHoverCardProps {
  index: number;
  children: React.ReactNode;
  className?: string;
}

export function AccentHoverCard({
  index,
  children,
  className = '',
}: AccentHoverCardProps) {
  const [hovered, setHovered] = useState(false);
  const accentColor = HOVER_ACCENTS[index % HOVER_ACCENTS.length];

  return (
    <TiltCard
      maxTilt={5}
      className={`group relative overflow-hidden rounded-token-xl border border-border bg-surface transition-all duration-300 hover:border-white/25 ${className}`}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          backgroundColor: hovered ? accentColor : undefined,
        }}
        className="h-full w-full p-6 transition-colors duration-300"
      >
        {children}
      </div>
    </TiltCard>
  );
}
