'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BUILD_STEPS, BUILDER_LABELS } from '@/lib/hero-data';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useInView } from '@/hooks/useInView';
import { useMousePosition } from '@/hooks/useMousePosition';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { HeroOrbitRing } from './HeroOrbitRing';
import { BrowserWindow } from './BrowserWindow';
import { PhoneMockup } from './PhoneMockup';
import { StepIndicator } from './StepIndicator';

interface HeroBuilderProps {
  startHovered?: boolean;
  workHovered?: boolean;
}

/**
 * "The Self-Building Website"
 * Orchestrates the 12s looping build sequence (Sketch -> Design -> Code -> Motion -> Live),
 * cursor parallax, hover-to-pause, and ScrollTrigger collapse-on-scroll.
 */
export function HeroBuilder({
  startHovered = false,
  workHovered = false,
}: HeroBuilderProps) {
  const { ref: inViewRef, inView } = useInView(0.05);
  const stageRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { normalizedX, normalizedY } = useMousePosition();

  // Default to LIVE (4) under reduced motion, otherwise start at SKETCH (0)
  const [stepIndex, setStepIndex] = useState(reducedMotion ? 4 : 0);
  const [browserHovered, setBrowserHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // 12s looping build sequence (2.4s per step), paused on hover, off-screen, or tab hidden
  const paused = !inView || tabHidden || browserHovered || reducedMotion;

  useEffect(() => {
    if (reducedMotion) {
      setStepIndex(4);
      return;
    }
    if (paused) return;

    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % BUILD_STEPS.length);
    }, BUILD_STEPS[stepIndex].durationMs);

    return () => clearInterval(timer);
  }, [paused, reducedMotion, stepIndex]);

  // GSAP ScrollTrigger: gentle scale down & drift up when scrolling out of hero
  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const setRefs = (el: HTMLDivElement | null) => {
    stageRef.current = el;
    (inViewRef as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  const activeStep = BUILD_STEPS[stepIndex];

  return (
    <div
      ref={setRefs}
      className="relative flex w-full flex-col items-center justify-center py-6"
    >
      <p className="sr-only">
        Animation of a website being sketched, designed, coded, animated and launched.
      </p>

      {/* Background dashed orbit ring + crosshair + breathing blue glow */}
      <HeroOrbitRing paused={!inView || tabHidden} reducedMotion={reducedMotion} />

      {/* Top / Side Label Pills */}
      <div className="mb-3 hidden sm:flex w-full max-w-[460px] items-center justify-between px-1">
        {BUILDER_LABELS.map((pill) => {
          const active = stepIndex === pill.stepIndex;
          return (
            <button
              key={pill.id}
              type="button"
              onMouseEnter={() => setStepIndex(pill.stepIndex)}
              onClick={() => setStepIndex(pill.stepIndex)}
              aria-label={`Jump to ${pill.title} step`}
              className={`rounded-pill border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                active
                  ? 'border-white bg-white text-bg font-medium'
                  : 'border-border bg-bg/80 text-text-secondary hover:border-white/25 hover:text-white'
              }`}
            >
              {pill.title}
            </button>
          );
        })}
      </div>

      {/* 3D Perspective Browser + Overlapping Phone */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                rotateY: isDesktop ? -10 + normalizedX * 6 : 0,
                rotateX: isDesktop ? 5 - normalizedY * 4 : 0,
                y: -scrollProgress * 28,
                scale: workHovered ? 1.02 : 1 - scrollProgress * 0.08,
              }
        }
        transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        style={{
          transformPerspective: 1100,
          opacity: 1 - scrollProgress * 0.6,
        }}
        className="relative z-10 w-full max-w-[460px]"
      >
        <BrowserWindow
          stepId={activeStep.id}
          hovered={browserHovered}
          paused={paused}
          reducedMotion={reducedMotion}
          spreadCards={workHovered}
          onHoverStart={() => setBrowserHovered(true)}
          onHoverEnd={() => setBrowserHovered(false)}
        />

        <PhoneMockup
          stepId={activeStep.id}
          reducedMotion={reducedMotion}
          pushOut={startHovered}
        />
      </motion.div>

      {/* 5-Step Progress Indicator */}
      <div className="relative z-10 w-full max-w-[460px] mt-4">
        <StepIndicator
          activeIndex={stepIndex}
          onSelect={(idx) => setStepIndex(idx)}
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
