'use client';

import React, { useEffect, useRef, useState } from 'react';
import { INDEX_ROWS, IndexRowData } from '@/lib/index-data';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useInView } from '@/hooks/useInView';
import { useScrollVelocity } from '@/hooks/useScrollVelocity';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RevealText } from '@/components/animations/RevealText';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { RenderPreview } from './index/IndexPreviewPanel';

function MotionCard({
  row,
  inView,
}: {
  row: IndexRowData;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-[330px] sm:w-[400px] shrink-0"
    >
      <SpectrumReveal
        asBorder
        radius={280}
        intensity={0.18}
        className="h-full rounded-token-xl border border-border bg-surface p-5 md:p-6 flex flex-col justify-between gap-5"
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] text-text-secondary">
              /{row.number}
            </span>
            <h3 className="font-sans text-lg font-semibold tracking-tight text-white">
              {row.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className={`mt-1 h-2 w-2 rounded-full transition-colors duration-fast ${
              hovered ? 'bg-spectrum-cyan' : 'bg-white/25'
            }`}
          />
        </div>

        {/* Live Motion Graphic */}
        <div>
          <RenderPreview row={row} hovered={hovered} inView={inView} />
          <p className="sr-only">{row.previewAlt}</p>
        </div>

        {/* Tools Strip */}
        <div className="flex flex-wrap gap-1.5 border-t border-border pt-3.5">
          {row.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="rounded-pill border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] text-text-secondary"
            >
              {tool}
            </span>
          ))}
        </div>
      </SpectrumReveal>
    </div>
  );
}

function KineticRibbon({
  rows,
  direction = 'left',
  duration = 36,
  inView,
  reducedMotion,
}: {
  rows: IndexRowData[];
  direction?: 'left' | 'right';
  duration?: number;
  inView: boolean;
  reducedMotion: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const velocity = useScrollVelocity();

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.fromTo(
        trackRef.current,
        { xPercent: direction === 'left' ? 0 : -50 },
        {
          xPercent: direction === 'left' ? -50 : 0,
          repeat: -1,
          duration,
          ease: 'none',
          force3D: true,
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [direction, duration, reducedMotion]);

  useEffect(() => {
    if (!tweenRef.current) return;
    if (inView) {
      tweenRef.current.play();
    } else {
      tweenRef.current.pause();
    }
  }, [inView]);

  const skew = reducedMotion
    ? 0
    : Math.max(-3.5, Math.min(3.5, velocity * (direction === 'left' ? 0.1 : -0.1)));

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-stretch gap-5 pr-5">
      {rows.map((row) => (
        <MotionCard key={`${prefix}-${row.id}`} row={row} inView={inView} />
      ))}
    </div>
  );

  if (reducedMotion) {
    return (
      <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-5">
        {rows.map((row) => (
          <MotionCard key={row.id} row={row} inView={inView} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => {
        if (inView) tweenRef.current?.play();
      }}
    >
      {/* Left/Right edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 md:w-28 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 md:w-28 bg-gradient-to-l from-bg to-transparent"
      />

      {/* Outer velocity skew wrapper */}
      <div
        className="will-change-transform"
        style={{
          transform: `skewX(${skew.toFixed(2)}deg)`,
          transition: 'transform 160ms ease-out',
        }}
      >
        <div ref={trackRef} className="flex w-max items-stretch will-change-transform">
          {renderGroup('a')}
          {renderGroup('b')}
        </div>
      </div>
    </div>
  );
}

/**
 * (04) — STACK & CRAFT ("Kinetic Motion Graphics Showcase")
 * Dual counter-moving ribbons of live animated motion graphics—zero tabs,
 * immediately alive, pauses on hover for direct interaction.
 */
export function StackIndexSection() {
  const { ref: sectionRef, inView } = useInView(0.05);
  const reducedMotion = useReducedMotion();

  const topRow = INDEX_ROWS.slice(0, 3);
  const bottomRow = INDEX_ROWS.slice(3, 6);

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="stack"
      className="py-24 md:py-32 border-t border-border bg-bg overflow-hidden"
    >
      <div className="container-main space-y-6 mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-text-secondary block">
          (04) — STACK &amp; CRAFT
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <RevealText
            as="h2"
            text="Everything we use to make the web move."
            mode="lines"
            className="text-display-section font-semibold text-text-primary max-w-2xl"
          />
          <p className="max-w-sm text-sm md:text-base text-text-secondary leading-relaxed">
            Six live craft engines in continuous motion—hover any module to pause and interact.
          </p>
        </div>
      </div>

      {/* Dual Counter-Moving Motion Graphics Ribbons */}
      <div className="space-y-6">
        <KineticRibbon
          rows={topRow}
          direction="left"
          duration={34}
          inView={inView}
          reducedMotion={reducedMotion}
        />
        <KineticRibbon
          rows={bottomRow}
          direction="right"
          duration={38}
          inView={inView}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  );
}

/** Alias export for existing page imports */
export { StackIndexSection as TechStack };
