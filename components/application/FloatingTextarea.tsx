'use client';

import React, { useId, useState } from 'react';

interface FloatingTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  rows?: number;
  hint?: string;
}

export function FloatingTextarea({
  label,
  value,
  onChange,
  maxLength = 500,
  rows = 4,
  hint,
}: FloatingTextareaProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const isFloated = focused || value.length > 0;
  const pct = Math.min(1, value.length / maxLength);
  const radius = 10;
  const circ = 2 * Math.PI * radius;

  return (
    <div className="w-full">
      <div className="relative rounded-[14px] p-[1px]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[14px] transition-opacity duration-300 ${
            focused
              ? 'bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee]'
              : 'bg-white/[0.1]'
          }`}
        />
        <div className="relative rounded-[13px] bg-[#0c0c0f] px-4 pb-3 pt-6">
          <textarea
            id={id}
            rows={rows}
            maxLength={maxLength}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full resize-none bg-transparent text-sm text-[#f2f2f3] focus:outline-none"
          />
          <label
            htmlFor={id}
            className={`pointer-events-none absolute left-4 transition-all duration-200 ${
              isFloated
                ? 'top-2 font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]'
                : 'top-4 text-sm text-[#8b8b93]'
            } ${focused ? 'text-[#4f8cff]' : ''}`}
          >
            {label}
          </label>

          {/* Character counter ring */}
          <div className="mt-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-[#8b8b93]">
              {hint ?? 'Optional'}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-[#8b8b93]">
                {value.length}/{maxLength}
              </span>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  fill="none"
                  stroke={pct > 0.9 ? '#ec4899' : '#4f8cff'}
                  strokeWidth="2"
                  strokeDasharray={circ}
                  strokeDashoffset={circ * (1 - pct)}
                  strokeLinecap="round"
                  transform="rotate(-90 12 12)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
