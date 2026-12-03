'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BUILDER_CODE_SNIPPET, LIVE_READOUT } from '@/lib/hero-data';

interface StepProps {
  paused: boolean;
  hovered: boolean;
  reducedMotion: boolean;
  spreadCards?: boolean;
}

/** 01 SKETCH: Wireframe lines draw in with size label */
export function WireframeStep({ paused, reducedMotion }: StepProps) {
  const active = !paused && !reducedMotion;

  return (
    <div className="relative h-full w-full p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[9px] text-white/40">
        <span>1440 × 900</span>
        <span>WIREFRAME</span>
      </div>

      {/* Navbar wireframe */}
      <motion.div
        initial={active ? { scaleX: 0 } : false}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.45 }}
        className="h-3 w-full origin-left rounded border border-dashed border-white/25"
      />

      {/* Hero block wireframe */}
      <motion.div
        initial={active ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="h-14 w-full rounded border border-dashed border-white/25 flex items-center justify-center font-mono text-[9px] text-white/30"
      >
        HERO BLOCK
      </motion.div>

      {/* 3 Cards wireframe */}
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={active ? { scaleY: 0 } : false}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
            className="h-12 origin-bottom rounded border border-dashed border-white/20"
          />
        ))}
      </div>
    </div>
  );
}

/** 02 DESIGN: Real UI fills in with spacing guides & cursor click */
export function DesignStep({ hovered, spreadCards }: StepProps) {
  return (
    <div className="relative h-full w-full p-4 flex flex-col justify-between">
      {/* Mini Navbar */}
      <div className="flex items-center justify-between">
        <div className="h-2 w-12 rounded-full bg-white/45" />
        <div className="flex gap-1.5">
          <div className="h-2 w-6 rounded-full bg-white/20" />
          <div className="h-2 w-6 rounded-full bg-white/20" />
        </div>
      </div>

      {/* Mini Hero */}
      <div className="space-y-2 py-1">
        <div className="h-3 w-3/4 rounded bg-white/80" />
        <div className="h-2 w-1/2 rounded bg-white/30" />
        <div
          className="mt-1 inline-flex h-5 w-16 items-center justify-center rounded-full text-[9px] font-medium transition-colors duration-300"
          style={{
            background: hovered
              ? 'linear-gradient(135deg, #4f8cff, #22d3ee)'
              : '#ffffff',
            color: '#08080a',
          }}
        >
          Launch
        </div>
      </div>

      {/* 3 Styled Cards */}
      <div
        className={`grid grid-cols-3 transition-all duration-300 ${
          spreadCards ? 'gap-3' : 'gap-2'
        }`}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-12 rounded-lg border border-white/15 bg-raised p-2 flex flex-col justify-between hover:border-white/35 transition-colors"
          >
            <div className="h-1.5 w-6 rounded bg-white/30" />
            <div className="h-1.5 w-full rounded bg-white/15" />
          </div>
        ))}
      </div>

      {/* Floating Responsive chip */}
      <span className="pointer-events-none absolute right-3 top-3 rounded-pill border border-white/20 bg-bg/90 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-text-primary">
        Responsive
      </span>
    </div>
  );
}

/** 03 CODE: Split browser with typing React/Tailwind snippet */
export function CodeStep({ paused, hovered, reducedMotion }: StepProps) {
  const [len, setLen] = useState(reducedMotion ? BUILDER_CODE_SNIPPET.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setLen(BUILDER_CODE_SNIPPET.length);
      return;
    }
    if (paused) return;
    setLen(0);
    const timer = setInterval(() => {
      setLen((prev) => (prev < BUILDER_CODE_SNIPPET.length ? prev + 2 : prev));
    }, 35);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <div className="grid h-full w-full grid-cols-12 gap-2.5 p-3">
      {/* Left mini UI */}
      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-raised p-2.5">
        <div className="h-2 w-10 rounded bg-white/30" />
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded bg-white/70" />
          <div className="h-4 w-12 rounded-full bg-white text-[8px] text-bg flex items-center justify-center font-medium">
            Launch
          </div>
        </div>
      </div>

      {/* Right typing code panel */}
      <div className="col-span-7 rounded-lg border border-white/10 bg-[#08080a] p-2.5 font-mono text-[9px] leading-relaxed overflow-hidden">
        <pre
          className="whitespace-pre-wrap transition-colors duration-300"
          style={{ color: hovered ? '#22d3ee' : 'rgba(242,242,243,0.85)' }}
        >
          {BUILDER_CODE_SNIPPET.slice(0, len)}
          {!reducedMotion && (
            <span className="inline-block h-2.5 w-1 bg-white/80 align-middle animate-pulse ml-0.5" />
          )}
        </pre>
      </div>
    </div>
  );
}

/** 04 MOTION: Staggered cards + Bezier dot + gradient sweep */
export function MotionStep({ paused, hovered, reducedMotion, spreadCards }: StepProps) {
  const dotRef = useRef<SVGCircleElement>(null);
  const active = !paused && !reducedMotion;

  useEffect(() => {
    if (!active || !dotRef.current) return;
    let rafId: number;
    const start = performance.now();
    const p0 = { x: 6, y: 28 };
    const p1 = { x: 20, y: 4 };
    const p2 = { x: 36, y: 4 };
    const p3 = { x: 64, y: 4 };

    const tick = (now: number) => {
      const t = ((now - start) % 1500) / 1500;
      const u = 1 - t;
      const x = u ** 3 * p0.x + 3 * u ** 2 * t * p1.x + 3 * u * t ** 2 * p2.x + t ** 3 * p3.x;
      const y = u ** 3 * p0.y + 3 * u ** 2 * t * p1.y + 3 * u * t ** 2 * p2.y + t ** 3 * p3.y;
      if (dotRef.current) {
        dotRef.current.setAttribute('cx', x.toFixed(1));
        dotRef.current.setAttribute('cy', y.toFixed(1));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  return (
    <div className="relative h-full w-full p-4 flex flex-col justify-between overflow-hidden">
      {/* Subtle gradient glow sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 h-28 w-44 rounded-full blur-2xl transition-opacity duration-500"
        style={{
          opacity: hovered ? 0.35 : 0.14,
          background: 'linear-gradient(135deg, #4f8cff, #8b5cf6, #22d3ee)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="space-y-1">
          <div className="h-3 w-28 rounded bg-white/85" />
          <div className="h-2 w-20 rounded bg-white/30" />
        </div>
        <svg width="70" height="32" viewBox="0 0 70 32" fill="none" aria-hidden="true">
          <path d="M6 28 C 20 4, 36 4, 64 4" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <circle ref={dotRef} cx="6" cy="28" r="2.8" fill="#22d3ee" />
        </svg>
      </div>

      <div
        className={`relative z-10 grid grid-cols-3 transition-all duration-300 ${
          spreadCards ? 'gap-3' : 'gap-2'
        }`}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={active ? { y: [0, -4, 0] } : undefined}
            transition={{ duration: 1.8, delay: i * 0.16, repeat: Infinity, ease: 'easeInOut' }}
            className="h-12 rounded-lg border border-white/20 bg-raised p-2 flex flex-col justify-between"
          >
            <div className="h-1.5 w-6 rounded bg-spectrum-cyan/70" />
            <div className="h-1.5 w-full rounded bg-white/20" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** 05 LIVE: Deployed pill + Lighthouse 100 / 38ms readout */
export function LiveStep({ spreadCards }: StepProps) {
  return (
    <div className="relative h-full w-full p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-raised px-2.5 py-0.5 font-mono text-[9px] text-white">
          <span>✓</span>
          <span>Deployed</span>
        </span>
        <span className="font-mono text-[9px] text-text-secondary">
          {LIVE_READOUT}
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="h-3.5 w-3/4 rounded bg-white/90" />
        <div className="h-2 w-1/2 rounded bg-white/35" />
      </div>

      <div
        className={`grid grid-cols-3 transition-all duration-300 ${
          spreadCards ? 'gap-3' : 'gap-2'
        }`}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-11 rounded-lg border border-white/15 bg-raised p-2 flex flex-col justify-between"
          >
            <div className="h-1.5 w-5 rounded bg-white/40" />
            <div className="h-1.5 w-full rounded bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}
