'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PRICING_TIERS } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RevealText } from '@/components/animations/RevealText';
import { Button } from '@/components/ui/Button';
import { EASINGS } from '@/lib/tokens';

const CAPABILITY_MATRIX = [
  { label: 'Custom Figma UI/UX Design', tiers: [true, true, true] },
  { label: 'Next.js & TypeScript Architecture', tiers: [true, true, true] },
  { label: 'GSAP & Framer Motion Choreography', tiers: [true, true, true] },
  { label: 'Technical SEO & Lighthouse 95+', tiers: [true, true, true] },
  { label: 'Multi-Page & Case Study System', tiers: [false, true, true] },
  { label: 'Headless CMS Integration', tiers: [false, true, true] },
  { label: 'Auth, Database & API Layer', tiers: [false, false, true] },
  { label: 'Priority Post-Launch Iterations', tiers: [false, true, true] },
];

const TIER_ACCENTS = ['#4f8cff', '#22d3ee', '#8b5cf6'];

export function Pricing() {
  const [hoveredCol, setHoveredCol] = useState<number>(1);
  const reducedMotion = useReducedMotion();

  return (
    <section id="pricing" className="py-24 md:py-32 border-t border-border bg-bg">
      <div className="container-main space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-spectrum-cyan" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (07) Engagement Models
              </span>
            </div>
            <RevealText
              as="h2"
              text="Scoped for clarity."
              mode="words"
              className="text-display-section font-semibold text-text-primary max-w-xl"
            />
          </div>
          <p className="max-w-sm text-sm text-text-secondary leading-relaxed">
            Compare all three engagement models side by side—fixed timelines, clean handoffs, zero hidden retainers.
          </p>
        </div>

        {/* Desktop Interactive Column-Spotlight Comparison Matrix */}
        <div className="hidden lg:block rounded-token-xl border border-border bg-surface overflow-hidden">
          <div className="grid grid-cols-12 relative">
            {/* Left Feature Column Header */}
            <div className="col-span-3 border-r border-border p-7 flex flex-col justify-end">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Deliverables &amp; Scope
              </span>
            </div>

            {/* 3 Tier Column Headers */}
            {PRICING_TIERS.map((tier, colIdx) => {
              const isActive = hoveredCol === colIdx;
              const accent = TIER_ACCENTS[colIdx];

              return (
                <div
                  key={tier.name}
                  onMouseEnter={() => setHoveredCol(colIdx)}
                  className="col-span-3 relative p-7 border-r last:border-r-0 border-border flex flex-col justify-between gap-6 transition-colors duration-fast"
                >
                  {isActive && (
                    <motion.div
                      layoutId="pricing-matrix-col"
                      transition={EASINGS.spring}
                      className="pointer-events-none absolute inset-0 bg-raised/70"
                    />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="pricing-matrix-top"
                      transition={EASINGS.spring}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{ backgroundColor: accent }}
                    />
                  )}

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-text-secondary">
                        {tier.timeline}
                      </span>
                      {tier.recommended && (
                        <span className="rounded-pill border border-white/20 bg-bg px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-spectrum-cyan">
                          Popular
                        </span>
                      )}
                    </div>
                    <h3 className="font-sans text-2xl font-semibold tracking-tight text-white">
                      {tier.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-text-secondary">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <Button
                      href="#contact"
                      variant={isActive ? 'primary' : 'secondary'}
                      size="sm"
                      className="w-full"
                    >
                      Get a Quote
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Matrix Capability Rows */}
          <div className="divide-y divide-border border-t border-border">
            {CAPABILITY_MATRIX.map((row) => (
              <div key={row.label} className="grid grid-cols-12 items-center">
                <div className="col-span-3 border-r border-border px-7 py-4 text-sm text-text-primary">
                  {row.label}
                </div>

                {row.tiers.map((included, colIdx) => {
                  const isActive = hoveredCol === colIdx;
                  const accent = TIER_ACCENTS[colIdx];

                  return (
                    <div
                      key={`${row.label}-${colIdx}`}
                      onMouseEnter={() => setHoveredCol(colIdx)}
                      className={`col-span-3 border-r last:border-r-0 border-border px-7 py-4 flex items-center justify-center transition-colors duration-fast ${
                        isActive ? 'bg-raised/45' : ''
                      }`}
                    >
                      {included ? (
                        <motion.span
                          animate={
                            reducedMotion
                              ? undefined
                              : { scale: isActive ? 1.15 : 1 }
                          }
                          transition={{ duration: 0.2 }}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: isActive ? accent : 'rgba(255,255,255,0.1)',
                            color: isActive ? '#08080a' : '#ffffff',
                          }}
                        >
                          ✓
                        </motion.span>
                      ) : (
                        <span className="font-mono text-xs text-text-secondary/40">
                          —
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Stacked Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:hidden">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={tier.name}
              className="flex flex-col justify-between rounded-token-xl border border-border bg-surface p-6 space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-text-secondary">
                    {tier.timeline}
                  </span>
                  {tier.recommended && (
                    <span className="rounded-pill border border-white/20 bg-raised px-2.5 py-0.5 font-mono text-[10px] uppercase text-spectrum-cyan">
                      Popular
                    </span>
                  )}
                </div>
                <h3 className="font-sans text-xl font-semibold text-white">
                  {tier.name}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {tier.tagline}
                </p>
                <ul className="space-y-2 border-t border-border pt-4">
                  {tier.scope.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-text-primary">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: TIER_ACCENTS[idx] }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                href="#contact"
                variant={tier.recommended ? 'primary' : 'secondary'}
                className="w-full"
              >
                Get a Quote
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
