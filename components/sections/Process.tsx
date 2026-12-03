'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/data';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { RevealText } from '@/components/animations/RevealText';
import { EASINGS } from '@/lib/tokens';

const STAGE_META = [
  {
    accent: '#4f8cff',
    duration: 'Week 1',
    outputs: ['Goals & user flows', 'Technical architecture', 'Fixed sprint plan'],
  },
  {
    accent: '#8b5cf6',
    duration: 'Weeks 2–3',
    outputs: ['Design system tokens', 'Figma screen flows', 'Motion prototypes'],
  },
  {
    accent: '#10b981',
    duration: 'Weeks 3–5',
    outputs: ['Next.js + TypeScript', '60fps GSAP & Framer', 'Mobile & A11y QA'],
  },
  {
    accent: '#22d3ee',
    duration: 'Week 6',
    outputs: ['Lighthouse 95+ audit', 'SEO & OpenGraph', 'Zero-downtime launch'],
  },
  {
    accent: '#ffffff',
    duration: 'Ongoing',
    outputs: ['Uptime monitoring', 'Security & updates', 'Priority iterations'],
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (reducedMotion || !isDesktop || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1600',
        pin: true,
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p * 100);
          const idx = Math.min(
            PROCESS_STEPS.length - 1,
            Math.floor(p * PROCESS_STEPS.length)
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktop]);

  const progressPercent =
    isDesktop && !reducedMotion
      ? scrollProgress
      : (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative flex min-h-screen flex-col justify-center py-20 md:py-24 border-t border-border bg-bg"
    >
      <div className="container-main space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-spectrum-violet" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (03) Process
              </span>
            </div>
            <RevealText
              as="h2"
              text="From idea to live launch in 5 steps."
              mode="words"
              className="text-display-section font-semibold text-text-primary max-w-2xl"
            />
          </div>
          <p className="max-w-sm text-sm text-text-secondary leading-relaxed">
            Every project follows a clear, step-by-step pipeline—scroll through each stage before moving on.
          </p>
        </div>

        {/* Connected Horizontal Pipeline Track (Desktop) */}
        <div className="hidden lg:block relative px-6">
          <div className="relative flex items-center justify-between">
            {/* Base track */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-border" />
            {/* Scroll-synced progress fill */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-white transition-[width] duration-75"
              style={{ width: `${progressPercent}%` }}
            />

            {PROCESS_STEPS.map((step, idx) => {
              const isCompleted = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              const meta = STAGE_META[idx];

              return (
                <React.Fragment key={step.step}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Step ${step.step}: ${step.title}`}
                    className="relative z-10 flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-fast"
                    style={{
                      backgroundColor: isCurrent ? '#ffffff' : '#08080a',
                      borderColor: isCompleted ? meta.accent : 'rgba(255,255,255,0.16)',
                      color: isCurrent ? '#08080a' : isCompleted ? '#ffffff' : '#8b8b93',
                    }}
                  >
                    <span className="font-semibold">{step.step}</span>
                    <span className="hidden xl:inline">{step.title}</span>
                  </button>

                  {idx < PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`relative z-10 bg-bg px-1.5 font-mono text-xs transition-colors duration-fast ${
                        idx < activeIndex ? 'text-white' : 'text-text-secondary/40'
                      }`}
                    >
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* 5-Stage Pipeline Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const isCompleted = idx <= activeIndex;
            const meta = STAGE_META[idx];

            return (
              <motion.div
                key={item.step}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: isCurrent ? -6 : 0,
                        opacity: isCompleted ? 1 : 0.45,
                      }
                }
                transition={{ duration: 0.3, ease: EASINGS.entrance }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col justify-between rounded-token-xl border p-5 md:p-6 transition-colors duration-base ${
                  isCurrent
                    ? 'bg-raised'
                    : isCompleted
                      ? 'bg-surface border-white/15'
                      : 'bg-surface/60 border-border'
                }`}
                style={{
                  borderColor: isCurrent ? meta.accent : undefined,
                }}
              >
                {/* Top step & duration */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-semibold transition-colors duration-fast"
                      style={{ color: isCurrent ? meta.accent : '#8b8b93' }}
                    >
                      STEP {item.step}
                    </span>
                    <span className="rounded-pill border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] text-text-secondary">
                      {meta.duration}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans text-xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Outputs checklist */}
                <div className="mt-6 space-y-2 border-t border-border pt-4">
                  {meta.outputs.map((out) => (
                    <div
                      key={out}
                      className="flex items-center gap-2 text-xs text-text-primary/90"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: isCompleted
                            ? meta.accent
                            : 'rgba(255,255,255,0.25)',
                        }}
                      />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
