'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SITE_CONFIG } from '@/lib/data';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { HeroBuilder } from './hero/HeroBuilder';

const HERO_TECH_STRIP = ['Next.js', 'TypeScript', 'GSAP', 'Framer Motion', 'Three.js', 'Vercel'];

/**
 * Pure CSS 3D fallback for the floating translucent stack visual.
 */
function HeroStackFallback({
  normalizedX,
  normalizedY,
  reducedMotion,
}: {
  normalizedX: number;
  normalizedY: number;
  reducedMotion: boolean;
}) {
  const rotX = reducedMotion ? 56 : 56 - normalizedY * 6;
  const rotZ = reducedMotion ? -32 : -32 + normalizedX * 8;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative h-56 w-72 md:h-64 md:w-80 transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
        }}
      >
        {[
          { z: 72, border: 'rgba(255,255,255,0.22)', bg: 'rgba(255,255,255,0.06)' },
          { z: 36, border: 'rgba(79,140,255,0.3)', bg: 'rgba(79,140,255,0.04)' },
          { z: 0, border: 'rgba(139,92,246,0.26)', bg: 'rgba(139,92,246,0.035)' },
          { z: -36, border: 'rgba(34,211,238,0.22)', bg: 'rgba(34,211,238,0.03)' },
        ].map((layer, idx) => (
          <div
            key={idx}
            className="absolute inset-0 rounded-token-lg border backdrop-blur-md"
            style={{
              transform: `translateZ(${layer.z}px)`,
              borderColor: layer.border,
              backgroundColor: layer.bg,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [wordHovered, setWordHovered] = useState(false);
  const [startHovered, setStartHovered] = useState(false);
  const [workHovered, setWorkHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden"
    >
      {/* Subtle monochrome radial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(79,140,255,0.08) 45%, transparent 75%)',
        }}
      />

      <div className="container-main relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8 my-auto">
        {/* Left: Typography & CTAs */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
            className="inline-flex items-center gap-2.5 rounded-pill border border-border bg-surface/80 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
              Web Engineering Studio
            </span>
          </motion.div>

          <h1 className="text-display-hero font-semibold text-text-primary">
            <RevealText text="We build the web," mode="lines" immediate delay={0.05} />
            <span
              onMouseEnter={() => setWordHovered(true)}
              onMouseLeave={() => setWordHovered(false)}
              className="relative inline-block cursor-default transition-all duration-base ease-entrance"
            >
              <span
                className={`transition-opacity duration-base ease-entrance ${
                  wordHovered ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <RevealText text="layer by layer." mode="lines" immediate delay={0.14} />
              </span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 spectrum-text transition-opacity duration-base ease-entrance ${
                  wordHovered ? 'opacity-100' : 'opacity-0'
                }`}
              >
                layer by layer.
              </span>
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATIONS.base, delay: 0.25, ease: EASINGS.entrance }}
            className="text-body-lg max-w-xl text-text-secondary"
          >
            {SITE_CONFIG.subtext}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATIONS.base, delay: 0.35, ease: EASINGS.entrance }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <div
              onMouseEnter={() => setStartHovered(true)}
              onMouseLeave={() => setStartHovered(false)}
              className="inline-block"
            >
              <Button href="#contact" variant="primary" size="lg">
                Start a Project
                <span aria-hidden="true">→</span>
              </Button>
            </div>
            <div
              onMouseEnter={() => setWorkHovered(true)}
              onMouseLeave={() => setWorkHovered(false)}
              className="inline-block"
            >
              <Button href="#work" variant="secondary" size="lg">
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Right: "The Self-Building Website" Interactive Hero Builder */}
        <div className="lg:col-span-5 relative w-full">
          <HeroBuilder startHovered={startHovered} workHovered={workHovered} />
        </div>
      </div>

      {/* Bottom tech row */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATIONS.slow, delay: 0.45, ease: EASINGS.entrance }}
        className="container-main relative z-10 mt-12 border-t border-border pt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
            Built with modern primitives
          </span>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {HERO_TECH_STRIP.map((tech) => (
              <li
                key={tech}
                className="font-mono text-xs text-text-secondary hover:text-text-primary transition-colors duration-fast"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
