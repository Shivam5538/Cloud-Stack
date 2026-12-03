'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ensureGsapRegistered } from '@/lib/gsap';
import { ABOUT_FACTS, MANIFESTO_TEXT } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const PRINCIPLES = [
  {
    code: '01',
    title: 'Architecture',
    headline: 'Clean systems from the first commit.',
    detail:
      'Modular TypeScript, strict design tokens, and zero-bloat Next.js App Router structure built for teams to scale.',
    metric: '0.00 CLS',
  },
  {
    code: '02',
    title: 'Motion',
    headline: 'Fluidity you feel, never notice.',
    detail:
      'GPU-composited GSAP timelines and spring physics calibrated to 60fps—smooth on desktop, restrained on mobile.',
    metric: '60 FPS',
  },
  {
    code: '03',
    title: 'Speed',
    headline: 'Sub-second loads as a baseline.',
    detail:
      'Edge-cached routes, lazy-loaded 3D layers, and lean bundles so every interaction responds without hesitation.',
    metric: '< 0.8s LCP',
  },
  {
    code: '04',
    title: 'Longevity',
    headline: 'Built to outlast visual trends.',
    detail:
      'Timeless monochrome hierarchy paired with intentional color-on-touch accents that age gracefully.',
    metric: '99 Score',
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const words = MANIFESTO_TEXT.split(' ');
  const activePrinciple = PRINCIPLES[activeIndex];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current,
        { opacity: 0.22, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.035,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'center 45%',
            scrub: 0.45,
          },
        }
      );

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 65%',
              scrub: 0.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-36 border-b border-border overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-main relative z-10 space-y-16">
        {/* Top Header + Principle Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-spectrum-blue" />
            <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
              (00) Manifesto
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Engineering principles"
            className="flex flex-wrap items-center gap-2"
          >
            {PRINCIPLES.map((item, idx) => {
              const selected = activeIndex === idx;
              return (
                <button
                  key={item.code}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative rounded-pill border px-4 py-1.5 font-mono text-xs transition-all duration-fast ${
                    selected
                      ? 'border-white/30 bg-white text-bg font-medium'
                      : 'border-border bg-surface text-text-secondary hover:border-white/20 hover:text-text-primary'
                  }`}
                >
                  <span className="mr-1.5 opacity-60">{item.code}</span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Editorial Split: Scrubbed Statement + Interactive Principle Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <p
              className="font-sans font-medium leading-[1.22] tracking-[-0.025em] text-text-primary"
              style={{ fontSize: 'clamp(1.65rem, 3.1vw, 2.75rem)' }}
            >
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    if (el) wordsRef.current[idx] = el;
                  }}
                  className="inline-block mr-[0.27em] will-change-transform"
                  style={{ opacity: reducedMotion ? 1 : 0.22 }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Interactive Principle Detail Card */}
          <div className="lg:col-span-4">
            <SpectrumReveal
              asBorder
              radius={260}
              intensity={0.16}
              accentColor="#4f8cff"
              className="rounded-token-xl border border-border bg-surface p-6 md:p-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePrinciple.code}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-xs text-spectrum-blue">
                      LAYER /{activePrinciple.code}
                    </span>
                    <span className="rounded-pill border border-border bg-raised px-2.5 py-0.5 font-mono text-[11px] text-text-primary">
                      {activePrinciple.metric}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans text-xl font-medium tracking-tight text-text-primary">
                      {activePrinciple.headline}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {activePrinciple.detail}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpectrumReveal>
          </div>
        </div>

        {/* Scrubbed Hairline Progress Divider */}
        <div className="relative h-[1px] w-full overflow-hidden bg-border">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-spectrum-blue via-white to-spectrum-cyan"
            style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </div>

        {/* 4 Key Facts Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {ABOUT_FACTS.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: DURATIONS.base,
                delay: idx * 0.07,
                ease: EASINGS.entrance,
              }}
            >
              <SpectrumReveal
                asBorder
                radius={220}
                intensity={0.14}
                accentColor="#4f8cff"
                className="rounded-token-lg border border-border bg-surface p-6 transition-transform duration-base ease-entrance hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                      {fact.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-white/25"
                    />
                  </div>
                  <div className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-text-primary tabular-nums">
                    {fact.value}
                  </div>
                </div>
              </SpectrumReveal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
