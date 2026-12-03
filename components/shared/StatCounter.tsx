'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered } from '@/lib/gsap';
import { ANIMATION_CONFIG } from '@/lib/animation-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export function StatCounter({ value, suffix = '', label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (!ref.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: value,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: ANIMATION_CONFIG.scrollTrigger.counterStart,
          once: ANIMATION_CONFIG.scrollTrigger.once,
          fastScrollEnd: ANIMATION_CONFIG.scrollTrigger.fastScrollEnd,
        },
        onUpdate: () => setDisplay(Math.round(proxy.val)),
      });
    }, ref);

    return () => ctx.revert();
  }, [value, reducedMotion]);

  return (
    <div ref={ref} className="rounded-token-lg border border-border bg-surface p-6 space-y-1.5">
      <div className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-white tabular-nums">
        {display}
        {suffix}
      </div>
      <div className="font-mono text-xs text-text-secondary">{label}</div>
    </div>
  );
}
