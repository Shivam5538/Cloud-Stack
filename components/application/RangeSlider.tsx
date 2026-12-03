'use client';

import React from 'react';

interface RangeSliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (val: number) => string;
}

export function RangeSlider({
  label,
  min,
  max,
  value,
  onChange,
  formatValue = (v) => String(v),
}: RangeSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          {label}
        </span>
        <span className="rounded-full border border-[#4f8cff]/30 bg-[#4f8cff]/10 px-2.5 py-0.5 font-mono text-xs text-[#f2f2f3]">
          {formatValue(value)}
        </span>
      </div>

      <div className="relative flex h-6 items-center">
        <div className="h-1.5 w-full rounded-full bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4f8cff] to-[#8b5cf6]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing opacity-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-[#4f8cff] shadow-[0_0_12px_rgba(79,140,255,0.6)]"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}
