'use client';

import React from 'react';
import {
  ORBIT_FILTERS,
  ORBIT_RINGS,
  OrbitCategoryId,
} from '@/lib/orbit-data';

interface OrbitFiltersProps {
  activeFilter: OrbitCategoryId;
  onSelectFilter: (id: OrbitCategoryId) => void;
  hoveredRing: Exclude<OrbitCategoryId, 'all'> | null;
  onHoverRing: (id: Exclude<OrbitCategoryId, 'all'> | null) => void;
}

/**
 * Category filter pills + interactive ring labels that highlight entire rings.
 */
export function OrbitFilters({
  activeFilter,
  onSelectFilter,
  hoveredRing,
  onHoverRing,
}: OrbitFiltersProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Filter orbiting technologies"
        className="flex flex-wrap items-center gap-2"
      >
        {ORBIT_FILTERS.map((filter) => {
          const isSelected = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => onSelectFilter(filter.id)}
              className={`rounded-pill border px-4 py-1.5 font-mono text-xs transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                isSelected
                  ? 'border-white bg-white text-bg font-medium'
                  : 'border-border bg-surface text-text-secondary hover:border-white/25 hover:text-text-primary'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Ring Labels (desktop) */}
      <div className="hidden lg:flex items-center gap-4">
        {ORBIT_RINGS.map((ring) => {
          const isRingHighlighted = hoveredRing === ring.id || activeFilter === ring.id;
          return (
            <button
              key={ring.id}
              type="button"
              onMouseEnter={() => onHoverRing(ring.id)}
              onMouseLeave={() => onHoverRing(null)}
              onClick={() =>
                onSelectFilter(activeFilter === ring.id ? 'all' : ring.id)
              }
              className={`font-mono text-[11px] transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded px-1.5 py-0.5 ${
                isRingHighlighted
                  ? 'text-spectrum-cyan'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {ring.number} · {ring.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
