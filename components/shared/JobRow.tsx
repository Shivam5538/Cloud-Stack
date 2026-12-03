'use client';

import React from 'react';
import Link from 'next/link';
import { JobRole } from '@/lib/data/jobs';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

export function JobRow({ job }: { job: JobRole }) {
  return (
    <Link
      href={`/careers/${job.slug}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-xl"
    >
      <SpectrumReveal
        asBorder
        radius={320}
        intensity={0.12}
        className="rounded-token-xl border border-border bg-surface p-6 transition-colors duration-fast hover:border-white/25"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-text-secondary">
              <span className="text-spectrum-cyan">{job.department}</span>
              <span>·</span>
              <span>{job.location}</span>
              <span>·</span>
              <span>{job.type}</span>
            </div>
            <h3 className="font-sans text-xl font-medium text-white group-hover:translate-x-1 transition-transform duration-fast">
              {job.title}
            </h3>
            <p className="text-sm text-text-secondary max-w-2xl">
              {job.summary}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-sm text-text-secondary group-hover:border-white group-hover:bg-white group-hover:text-bg transition-all duration-fast"
          >
            →
          </span>
        </div>
      </SpectrumReveal>
    </Link>
  );
}
