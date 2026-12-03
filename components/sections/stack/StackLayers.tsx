'use client';

import React, { useRef, useState } from 'react';
import { StackLayer } from '@/lib/stack-data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface StackLayersProps {
  layers: StackLayer[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

/**
 * Sticky vertical CSS 3D stack of 5 translucent layers on desktop,
 * collapsing into a clean horizontal swipeable tab bar on mobile.
 */
export function StackLayers({ layers, activeIndex, onSelect }: StackLayersProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 8, ry: -10 });
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !isDesktop || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: 8 - ny * 10, ry: -10 + nx * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 8, ry: -10 });
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      onSelect((idx + 1) % layers.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelect((idx - 1 + layers.length) % layers.length);
    }
  };

  return (
    <>
      {/* Mobile / Tablet horizontal swipeable tab bar */}
      <div
        role="tablist"
        aria-label="Technology stack layers"
        className="flex lg:hidden gap-2 overflow-x-auto pb-2 no-scrollbar"
      >
        {layers.map((layer, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={layer.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`stack-panel-${layer.id}`}
              type="button"
              onClick={() => onSelect(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`shrink-0 rounded-pill border px-4 py-2 font-mono text-xs transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                isActive
                  ? 'border-white bg-white text-bg font-medium'
                  : 'border-border bg-surface text-text-secondary hover:border-white/25 hover:text-text-primary'
              }`}
            >
              {layer.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Desktop 3D Translucent Vertical Stack */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hidden lg:block"
        style={{ perspective: '1200px' }}
      >
        <div
          role="tablist"
          aria-label="Technology stack layers"
          aria-orientation="vertical"
          className="space-y-3 transition-transform duration-300 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: reducedMotion
              ? 'none'
              : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {layers.map((layer, idx) => {
            const isActive = idx === activeIndex;
            const distance = Math.abs(idx - activeIndex);

            return (
              <button
                key={layer.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`stack-panel-${layer.id}`}
                type="button"
                onClick={() => onSelect(idx)}
                onMouseEnter={() => onSelect(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="group relative flex w-full items-center justify-between rounded-token-lg border px-5 py-4 text-left backdrop-blur-md transition-all duration-base ease-entrance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
                style={{
                  backgroundColor: isActive
                    ? 'rgba(22, 22, 26, 0.92)'
                    : 'rgba(16, 16, 18, 0.55)',
                  borderColor: isActive
                    ? 'rgba(255, 255, 255, 0.35)'
                    : 'rgba(255, 255, 255, 0.08)',
                  opacity: isActive ? 1 : Math.max(0.42, 0.85 - distance * 0.14),
                  transform: reducedMotion
                    ? 'none'
                    : isActive
                      ? 'translate3d(18px, 0, 28px) scale(1.02)'
                      : `translate3d(0, 0, ${-distance * 10}px) scale(${1 - distance * 0.015})`,
                  boxShadow: isActive
                    ? '0 20px 45px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.14)'
                    : '0 8px 20px rgba(0, 0, 0, 0.25)',
                }}
              >
                <div className="space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                    {layer.shortLabel}
                  </div>
                  <div
                    className={`font-sans text-lg font-medium tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-text-secondary group-hover:text-text-primary'
                    }`}
                  >
                    {layer.title}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-text-secondary">
                    {layer.tools.length} tools
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-all duration-fast ${
                      isActive ? 'bg-white scale-110' : 'bg-white/20'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
