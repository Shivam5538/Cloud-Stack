'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { CASE_STUDIES } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RevealText } from '@/components/animations/RevealText';
import { WorkGraphic } from './WorkGraphic';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const WORK_ACCENTS: Record<string, string> = {
  'northbridge-college': '#0f3460',    // Midnight Navy
  'oakridge-school-portal': '#4a1942', // Deep Plum
  'kinetix-store': '#5c2d16',          // Warm Espresso
  'pulseops-dashboard': '#134e4a',     // Deep Pine Teal
  'atelier-voss': '#6b1828',           // Deep Burgundy
  'lumen-ai-launch': '#23295c',        // Midnight Indigo
};

const CATEGORIES = [
  { id: 'all', label: 'All Work' },
  { id: 'education', label: 'Education' },
  { id: 'saas', label: 'SaaS & Startups' },
  { id: 'brand', label: 'Commerce & Brand' },
] as const;

type CategoryId = (typeof CATEGORIES)[number]['id'];

function matchesCategory(slug: string, category: CategoryId): boolean {
  if (category === 'all') return true;
  if (category === 'education') {
    return slug === 'northbridge-college' || slug === 'oakridge-school-portal';
  }
  if (category === 'saas') {
    return slug === 'pulseops-dashboard' || slug === 'lumen-ai-launch';
  }
  return slug === 'kinetix-store' || slug === 'atelier-voss';
}

export function Work() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeSlug, setActiveSlug] = useState<string>(CASE_STUDIES[0].slug);
  const reducedMotion = useReducedMotion();

  const filteredStudies = CASE_STUDIES.filter((s) =>
    matchesCategory(s.slug, activeCategory)
  );

  const selectedStudy =
    filteredStudies.find((s) => s.slug === activeSlug) ?? filteredStudies[0];
  const selectedAccent = WORK_ACCENTS[selectedStudy.slug] ?? '#0f3460';

  return (
    <section id="work" className="py-24 md:py-32 border-t border-border">
      <div className="container-main space-y-12">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-spectrum-cyan" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (02) Selected Work
              </span>
            </div>
            <RevealText
              as="h2"
              text="Engineered products that perform."
              mode="words"
              className="text-display-section font-semibold text-text-primary max-w-2xl"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    const first = CASE_STUDIES.find((s) =>
                      matchesCategory(s.slug, cat.id)
                    );
                    if (first) setActiveSlug(first.slug);
                  }}
                  className={`rounded-pill border px-4 py-1.5 font-mono text-xs transition-all duration-fast ${
                    selected
                      ? 'border-white/30 bg-white text-bg font-medium'
                      : 'border-border bg-surface text-text-secondary hover:border-white/20 hover:text-text-primary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Editorial Index + Sticky Animated Graphic Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Project Index */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {filteredStudies.map((study, index) => {
              const isActive = selectedStudy.slug === study.slug;
              const num = String(index + 1).padStart(2, '0');
              const accent = WORK_ACCENTS[study.slug] ?? '#0f3460';

              return (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  data-cursor="view"
                  onMouseEnter={() => setActiveSlug(study.slug)}
                  onFocus={() => setActiveSlug(study.slug)}
                  className="group relative flex items-center justify-between gap-6 py-6 md:py-7 px-3 md:px-5 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
                >
                  {/* Animated left accent bar */}
                  {isActive && (
                    <motion.span
                      layoutId="work-active-bar"
                      transition={EASINGS.spring}
                      className="absolute inset-y-2 left-0 w-[3px] rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                  )}

                  <div className="flex items-baseline gap-5 md:gap-7">
                    <span
                      className={`font-mono text-xs transition-colors duration-fast ${
                        isActive ? 'text-white' : 'text-text-secondary'
                      }`}
                    >
                      {num}
                    </span>

                    <div className="space-y-1">
                      <h3
                        className={`font-sans text-2xl md:text-3xl font-medium tracking-tight transition-all duration-fast ${
                          isActive
                            ? 'text-white translate-x-2'
                            : 'text-text-secondary group-hover:text-text-primary'
                        }`}
                      >
                        {study.title}
                      </h3>
                      <p className="text-xs md:text-sm text-text-secondary line-clamp-1">
                        {study.result}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline-block font-mono text-xs text-text-secondary">
                      {study.type}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-fast ${
                        isActive
                          ? 'border-white bg-white text-bg rotate-45'
                          : 'border-border bg-surface text-text-secondary'
                      }`}
                    >
                      ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right: Sticky Live Animated Graphic Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStudy.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
                className="space-y-5"
              >
                <Link
                  href={`/work/${selectedStudy.slug}`}
                  data-cursor="view"
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-xl"
                >
                  <WorkGraphic study={selectedStudy} accentColor={selectedAccent} />
                </Link>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                  <div className="font-mono text-xs text-text-secondary">
                    {selectedStudy.tech.join(' · ')}
                  </div>
                  <Link
                    href={`/work/${selectedStudy.slug}`}
                    className="font-mono text-xs text-text-primary hover:underline underline-offset-4 shrink-0"
                  >
                    Open Case Study →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
