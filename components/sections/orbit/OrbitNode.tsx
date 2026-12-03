'use client';

import React from 'react';
import { OrbitNodeData } from '@/lib/orbit-data';
import { OrbitPoint } from '@/lib/orbit-math';
import { StackIcon } from '@/components/sections/stack/StackIcons';

interface OrbitNodeProps {
  node: OrbitNodeData;
  point: OrbitPoint;
  isHovered: boolean;
  isAnyHovered: boolean;
  isDimmedByFilter: boolean;
  isHighlightedRing: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
  onKeyNavigate: (direction: 'prev' | 'next') => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

/**
 * Orbiting glass chip (icon + name) with 2.5D depth scaling, hover spectrum glow,
 * tooltip description, and glowing connector line to the core.
 */
export function OrbitNode({
  node,
  point,
  isHovered,
  isAnyHovered,
  isDimmedByFilter,
  isHighlightedRing,
  onHoverStart,
  onHoverEnd,
  onSelect,
  onKeyNavigate,
  buttonRef,
}: OrbitNodeProps) {
  const effectiveOpacity = isDimmedByFilter
    ? 0.12
    : isHovered || isHighlightedRing
      ? 1
      : isAnyHovered
        ? point.opacity * 0.45
        : point.opacity;

  const effectiveScale = isHovered
    ? 1.14
    : isHighlightedRing
      ? Math.max(point.scale, 1.02)
      : point.scale;

  const lineLength = Math.hypot(point.x, point.y);
  const lineAngle = (Math.atan2(-point.y, -point.x) * 180) / Math.PI;

  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        transform: `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${effectiveScale.toFixed(3)})`,
        opacity: effectiveOpacity,
        zIndex: isHovered ? 60 : point.zIndex,
        filter: isHovered || isHighlightedRing || point.blur === 0 ? 'none' : `blur(${point.blur.toFixed(2)}px)`,
        pointerEvents: isDimmedByFilter ? 'none' : 'auto',
      }}
    >
      {/* Thin glowing line connecting node to center core on hover */}
      {isHovered && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[1px] origin-left"
          style={{
            width: `${lineLength}px`,
            transform: `rotate(${lineAngle}deg)`,
            background:
              'linear-gradient(90deg, #4f8cff 0%, #8b5cf6 45%, #22d3ee 80%, transparent 100%)',
            opacity: 0.75,
          }}
        />
      )}

      <button
        ref={buttonRef}
        type="button"
        aria-label={`${node.name} (${node.categoryLabel}): ${node.description}`}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            onKeyNavigate('next');
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            onKeyNavigate('prev');
          }
        }}
        className="relative flex items-center gap-2 rounded-pill border px-3 py-1.5 backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
        style={{
          backgroundColor: isHovered ? 'rgba(22, 22, 28, 0.96)' : 'rgba(16, 16, 20, 0.78)',
          borderColor: isHovered
            ? '#4f8cff'
            : isHighlightedRing
              ? 'rgba(79,140,255,0.5)'
              : 'rgba(255,255,255,0.14)',
          boxShadow: isHovered
            ? '0 0 28px rgba(79,140,255,0.35), 0 0 12px rgba(139,92,246,0.28)'
            : '0 6px 18px rgba(0,0,0,0.45)',
        }}
      >
        <span className="flex h-4 w-4 items-center justify-center">
          <StackIcon iconType={node.iconType} hovered={isHovered || isHighlightedRing} id={node.id} />
        </span>
        <span className="font-sans text-xs font-medium text-text-primary whitespace-nowrap">
          {node.name}
        </span>
      </button>

      {/* Hover Tooltip Card */}
      {isHovered && (
        <div
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full mt-2.5 w-56 -translate-x-1/2 rounded-token-md border border-white/15 bg-surface/95 p-3 text-left backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center justify-between gap-2 pb-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-spectrum-cyan">
              {node.categoryLabel}
            </span>
            <span className="font-mono text-[9px] text-text-secondary">Click</span>
          </div>
          <p className="text-[11px] leading-snug text-text-secondary">
            {node.description}
          </p>
        </div>
      )}
    </div>
  );
}
