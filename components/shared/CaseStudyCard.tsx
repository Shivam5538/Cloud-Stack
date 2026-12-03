'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { EnrichedProject } from '@/lib/data/projects';
import { DeviceMockup } from '@/components/ui/images/DeviceMockup';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { IMAGES } from '@/lib/images';

export function CaseStudyCard({ project }: { project: EnrichedProject }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-xl"
    >
      <SpectrumReveal
        asBorder
        radius={340}
        intensity={0.14}
        className="flex h-full flex-col justify-between rounded-token-xl border border-border bg-surface p-6 transition-transform duration-fast hover:-translate-y-1"
      >
        <div className="space-y-5">
          <DeviceMockup
            desktopAsset={project.image}
            mobileAsset={IMAGES.heroMobile}
            hovered={hovered}
          />

          <div className="flex items-center justify-between font-mono text-xs text-text-secondary pt-2">
            <span>{project.type}</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-sans text-2xl font-medium tracking-tight text-white">
              {project.title}
            </h3>
            <span className="text-sm text-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all">
              →
            </span>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">
            {project.result}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-pill border border-border bg-raised px-2.5 py-0.5 font-mono text-[10px] text-text-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      </SpectrumReveal>
    </Link>
  );
}
