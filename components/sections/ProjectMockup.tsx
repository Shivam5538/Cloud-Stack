'use client';

import React from 'react';
import { CaseStudy } from '@/lib/data';

interface ProjectMockupProps {
  study: CaseStudy;
  accentColor?: string;
  isHovered?: boolean;
  className?: string;
}

/**
 * Crisp, opaque architectural UI preview for each case study.
 * Zero glassiness or translucent washes—sharp solid dark surfaces with clean geometry.
 */
export function ProjectMockup({
  study,
  accentColor = '#0f3460',
  isHovered = false,
  className = '',
}: ProjectMockupProps) {
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-token-md border transition-colors duration-base ${
        isHovered ? 'border-white/25 bg-[#0a0a0d]' : 'border-border bg-[#0b0b0e]'
      } ${className}`}
    >
      {/* Crisp subtle dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-6">
        {/* Minimal header bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-fast"
              style={{ backgroundColor: isHovered ? '#ffffff' : accentColor }}
            />
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              {study.slug}
            </span>
          </div>
          <span className="font-mono text-[10px] text-text-secondary">
            {study.year}
          </span>
        </div>

        {/* Modern opaque UI composition */}
        <div className="my-auto grid grid-cols-12 gap-3 py-3">
          {study.mockupLayout === 'saas' || study.mockupLayout === 'portal' ? (
            <>
              <div className="col-span-4 space-y-2.5 rounded-lg border border-white/10 bg-[#121216] p-3">
                <div className="h-2 w-12 rounded bg-white/30" />
                <div className="space-y-1.5 pt-1">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-4/5 rounded bg-white/10" />
                  <div className="h-1.5 w-3/5 rounded bg-white/10" />
                </div>
              </div>
              <div className="col-span-8 space-y-2.5 rounded-lg border border-white/10 bg-[#121216] p-3">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-20 rounded bg-white/30" />
                  <div
                    className="h-2 w-8 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded border border-white/10 bg-[#18181d] p-2.5">
                    <div className="h-1.5 w-8 rounded bg-white/20 mb-2" />
                    <div className="h-3 w-12 rounded bg-white/45" />
                  </div>
                  <div className="rounded border border-white/10 bg-[#18181d] p-2.5">
                    <div className="h-1.5 w-8 rounded bg-white/20 mb-2" />
                    <div className="h-3 w-10 rounded bg-white/45" />
                  </div>
                </div>
              </div>
            </>
          ) : study.mockupLayout === 'ecommerce' ? (
            <>
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="col-span-4 rounded-lg border border-white/10 bg-[#121216] p-2.5 flex flex-col justify-between gap-2.5"
                >
                  <div
                    className="h-16 w-full rounded border border-white/10"
                    style={{
                      backgroundColor: item === 1 ? accentColor : '#18181d',
                    }}
                  />
                  <div className="space-y-1">
                    <div className="h-2 w-3/4 rounded bg-white/30" />
                    <div className="h-1.5 w-1/2 rounded bg-white/15" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="col-span-7 flex flex-col justify-center space-y-3">
                <div className="h-2 w-16 rounded-full bg-white/25" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-11/12 rounded bg-white/35" />
                  <div className="h-3.5 w-2/3 rounded bg-white/20" />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <div
                    className="h-5 w-16 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <div className="h-5 w-14 rounded-full border border-white/15 bg-[#16161a]" />
                </div>
              </div>
              <div className="col-span-5 rounded-lg border border-white/10 bg-[#121216] p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-10 rounded bg-white/25" />
                  <div className="h-2 w-2 rounded-full bg-white/30" />
                </div>
                <div className="h-16 rounded border border-white/10 bg-[#18181d]" />
              </div>
            </>
          )}
        </div>

        {/* Bottom outcome strip */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
          <span className="text-text-secondary">{study.client}</span>
          <span className="text-white font-medium">{study.metrics[0]?.value}</span>
        </div>
      </div>
    </div>
  );
}
