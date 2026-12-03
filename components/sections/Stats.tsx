'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { DARK_BLUR_DATA_URL, IMAGES } from '@/lib/images';
import { PERFORMANCE_STATS } from '@/lib/data';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RevealText } from '@/components/animations/RevealText';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { EASINGS } from '@/lib/tokens';

const STAT_META = [
  { tag: '+18 this year', sub: 'Sites, portals & SaaS', accent: '#4f8cff', fill: 88 },
  { tag: '96% retention', sub: 'Long-term partnerships', accent: '#22d3ee', fill: 96 },
  { tag: 'Since 2020', sub: 'Design & engineering', accent: '#8b5cf6', fill: 78 },
  { tag: 'Top 1% web', sub: 'Core Web Vitals score', accent: '#10b981', fill: 99 },
];

type BenchmarkMode = 'cloudstack' | 'typical';

const BENCHMARKS: Record<
  BenchmarkMode,
  {
    score: number;
    ringColor: string;
    badge: string;
    vitals: { label: string; display: string; percent: number }[];
  }
> = {
  cloudstack: {
    score: 100,
    ringColor: '#10b981',
    badge: 'Optimal · 60fps',
    vitals: [
      { label: 'Largest Contentful Paint (LCP)', display: '0.7s', percent: 18 },
      { label: 'First Contentful Paint (FCP)', display: '0.4s', percent: 12 },
      { label: 'Total Blocking Time (TBT)', display: '10ms', percent: 6 },
      { label: 'Cumulative Layout Shift (CLS)', display: '0.00', percent: 2 },
    ],
  },
  typical: {
    score: 54,
    ringColor: '#f59e0b',
    badge: 'Needs Optimization',
    vitals: [
      { label: 'Largest Contentful Paint (LCP)', display: '3.4s', percent: 84 },
      { label: 'First Contentful Paint (FCP)', display: '2.1s', percent: 62 },
      { label: 'Total Blocking Time (TBT)', display: '420ms', percent: 76 },
      { label: 'Cumulative Layout Shift (CLS)', display: '0.24', percent: 55 },
    ],
  },
};

const LIVE_EVENTS = [
  { id: 1, route: 'GET /', status: '200', region: 'SFO · Edge', latency: '9ms' },
  { id: 2, route: 'LCP Paint', status: '0.68s', region: 'CLS 0.00', latency: '60fps' },
  { id: 3, route: 'GET /work/northbridge', status: '200', region: 'FRA · Edge', latency: '12ms' },
  { id: 4, route: 'GSAP Ticker', status: 'LOCKED', region: '16.6ms/frame', latency: '60.0fps' },
  { id: 5, route: 'GET /work/lumen-ai', status: '200', region: 'SIN · Edge', latency: '11ms' },
  { id: 6, route: 'Bundle Chunk', status: 'HIT', region: 'Brotli', latency: '103KB' },
];

export function Stats() {
  const { ref: inViewRef, inView } = useInView(0.1);
  const sectionRef = useRef<HTMLElement>(null);
  const waveRef = useRef<SVGPathElement>(null);

  const [counts, setCounts] = useState<number[]>(PERFORMANCE_STATS.map(() => 0));
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [mode, setMode] = useState<BenchmarkMode>('cloudstack');
  const [eventOffset, setEventOffset] = useState(0);
  const [feedPaused, setFeedPaused] = useState(false);

  const hasAnimated = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setCounts(PERFORMANCE_STATS.map((s) => s.value));
      return;
    }
    if (!sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;
          PERFORMANCE_STATS.forEach((stat, idx) => {
            const proxy = { val: 0 };
            gsap.to(proxy, {
              val: stat.value,
              duration: 1.35,
              delay: idx * 0.08,
              ease: 'power3.out',
              onUpdate: () => {
                setCounts((prev) => {
                  const next = [...prev];
                  next[idx] = Math.round(proxy.val);
                  return next;
                });
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Live scrolling telemetry event stream
  useEffect(() => {
    if (reducedMotion || !inView || feedPaused) return;
    const timer = setInterval(() => {
      setEventOffset((prev) => (prev + 1) % LIVE_EVENTS.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [inView, feedPaused, reducedMotion]);

  // Continuous live 60fps pulse waveform
  useEffect(() => {
    const buildWave = (phase: number) => {
      const w = 360;
      const pts: string[] = [];
      for (let i = 0; i <= 24; i++) {
        const x = (i / 24) * w;
        const y = 24 + Math.sin(i * 0.55 + phase) * 8 + Math.cos(i * 0.9 - phase) * 4;
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    if (reducedMotion || !inView) {
      if (waveRef.current) waveRef.current.setAttribute('d', buildWave(0));
      return;
    }

    let rafId: number;
    const start = performance.now();
    const tick = (now: number) => {
      const phase = ((now - start) / 1000) * 2.6;
      if (waveRef.current) waveRef.current.setAttribute('d', buildWave(phase));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion]);

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    (inViewRef as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  const visibleEvents = Array.from({ length: 4 }, (_, i) => {
    const item = LIVE_EVENTS[(eventOffset + i) % LIVE_EVENTS.length];
    return { ...item, key: `${item.id}-${(eventOffset + i) % LIVE_EVENTS.length}` };
  });

  const current = BENCHMARKS[mode];
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (current.score / 100) * circumference;

  return (
    <section
      ref={setRefs}
      id="performance"
      className="relative overflow-hidden py-24 md:py-32 border-t border-border bg-bg"
    >
      {/* Faint abstract mesh background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image
          src={IMAGES.statsMesh.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={DARK_BLUR_DATA_URL}
          className="object-cover"
        />
      </div>
      <div className="container-main relative z-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <motion.span
                animate={reducedMotion ? undefined : { opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (05) Performance · Live Telemetry
              </span>
            </div>
            <RevealText
              as="h2"
              text="Speed is a design feature."
              mode="words"
              className="text-display-section font-semibold text-text-primary max-w-2xl"
            />
          </div>

          {/* Interactive Mode Switcher */}
          <div
            role="tablist"
            aria-label="Performance benchmark comparison"
            className="inline-flex rounded-pill border border-border bg-surface p-1 self-start lg:self-auto"
          >
            <button
              role="tab"
              aria-selected={mode === 'typical'}
              type="button"
              onClick={() => setMode('typical')}
              className={`rounded-pill px-4 py-1.5 font-mono text-xs transition-colors duration-fast ${
                mode === 'typical'
                  ? 'bg-raised text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Typical Site
            </button>
            <button
              role="tab"
              aria-selected={mode === 'cloudstack'}
              type="button"
              onClick={() => setMode('cloudstack')}
              className={`rounded-pill px-4 py-1.5 font-mono text-xs transition-colors duration-fast ${
                mode === 'cloudstack'
                  ? 'bg-white text-bg font-medium'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              With Cloud Stack
            </button>
          </div>
        </div>

        {/* 4-Column Rich KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERFORMANCE_STATS.map((stat, idx) => {
            const isHovered = hoveredStat === idx;
            const meta = STAT_META[idx];
            return (
              <div
                key={stat.label}
                onMouseEnter={() => setHoveredStat(idx)}
                onMouseLeave={() => setHoveredStat(null)}
              >
                <SpectrumReveal
                  asBorder
                  radius={240}
                  intensity={0.14}
                  className="h-full rounded-token-xl border border-border bg-surface p-6 transition-transform duration-fast hover:-translate-y-1"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-text-secondary">0{idx + 1}</span>
                      <span
                        className="rounded-pill border border-border bg-raised px-2.5 py-0.5 text-[10px] transition-colors duration-fast"
                        style={{ color: isHovered ? meta.accent : '#8b8b93' }}
                      >
                        {meta.tag}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="font-sans text-4xl md:text-5xl font-semibold tracking-tight text-white tabular-nums">
                        {counts[idx]}
                        {stat.suffix}
                      </div>
                      <div className="font-sans text-sm font-medium text-text-primary">
                        {stat.label}
                      </div>
                      <div className="font-mono text-[11px] text-text-secondary">
                        {meta.sub}
                      </div>
                    </div>

                    {/* Subtle progress hairline */}
                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-raised">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: counts[idx] > 0 ? `${meta.fill}%` : '0%' }}
                        transition={{ duration: reducedMotion ? 0 : 0.9, ease: EASINGS.entrance }}
                        className="h-full rounded-full transition-colors duration-fast"
                        style={{
                          backgroundColor: isHovered ? meta.accent : 'rgba(255,255,255,0.4)',
                        }}
                      />
                    </div>
                  </div>
                </SpectrumReveal>
              </div>
            );
          })}
        </div>

        {/* Live Telemetry Feed + Interactive Benchmark */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 6 Cols: Live Streaming Edge & Frame Monitor */}
          <div
            onMouseEnter={() => setFeedPaused(true)}
            onMouseLeave={() => setFeedPaused(false)}
            className="lg:col-span-6 flex flex-col justify-between rounded-token-xl border border-border bg-surface p-6 md:p-8 gap-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <motion.span
                  animate={reducedMotion ? undefined : { scale: [1, 1.35, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                  Live Edge &amp; Frame Stream
                </span>
              </div>
              <span className="font-mono text-[11px] text-text-secondary">
                {feedPaused ? 'Paused' : '60.0 FPS'}
              </span>
            </div>

            {/* Live Scrolling Event Feed */}
            <div className="space-y-2 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                {visibleEvents.map((ev, i) => (
                  <motion.div
                    key={ev.key}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, y: -12 }}
                    animate={{ opacity: i === 0 ? 1 : 0.72 - i * 0.12, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.35, ease: EASINGS.entrance }}
                    className="flex items-center justify-between rounded-token-sm border border-border bg-[#08080a] px-3.5 py-2.5 font-mono text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-emerald-400 shrink-0">{ev.status}</span>
                      <span className="text-white truncate">{ev.route}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 text-[11px] text-text-secondary">
                      <span className="hidden sm:inline">{ev.region}</span>
                      <span className="text-spectrum-cyan tabular-nums">{ev.latency}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Continuous 60fps Heartbeat Waveform */}
            <div className="rounded-token-md border border-border bg-[#08080a] px-4 py-2.5">
              <svg viewBox="0 0 360 48" className="h-10 w-full" aria-hidden="true">
                <path
                  ref={waveRef}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Right 6 Cols: Morphing Lighthouse Ring + Speed Vitals */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-token-xl border border-border bg-surface p-6 md:p-8 gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                Lighthouse &amp; Core Web Vitals
              </span>
              <span
                className="rounded-pill border border-border bg-raised px-3 py-1 font-mono text-[11px] transition-colors duration-fast"
                style={{ color: current.ringColor }}
              >
                {current.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* Ring */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <svg
                    width="136"
                    height="136"
                    viewBox="0 0 136 136"
                    className="-rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="68"
                      cy="68"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="68"
                      cy="68"
                      r={radius}
                      fill="none"
                      stroke={current.ringColor}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{ duration: reducedMotion ? 0 : 0.7, ease: EASINGS.entrance }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-sans text-4xl font-semibold tracking-tight text-white tabular-nums">
                      {current.score}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
                      Score
                    </span>
                  </div>
                </div>
              </div>

              {/* Vitals */}
              <div className="sm:col-span-7 space-y-3.5">
                {current.vitals.map((vital) => (
                  <div key={vital.label} className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-text-secondary truncate pr-2">{vital.label}</span>
                      <span className="text-white font-medium tabular-nums shrink-0">
                        {vital.display}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#08080a]">
                      <motion.div
                        animate={{ width: `${vital.percent}%` }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.65,
                          ease: EASINGS.entrance,
                        }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: current.ringColor }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-text-secondary">
              <span>Toggle above to compare</span>
              <span className="text-white">
                {mode === 'cloudstack' ? '4.8× faster LCP' : 'Baseline'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
