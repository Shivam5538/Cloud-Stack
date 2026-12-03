'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PreviewProps } from './CodePreview';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const STAGES = ['Commit', 'Build', 'Deploy'] as const;

export default function DeployPreview({ hovered, inView }: PreviewProps) {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(reducedMotion ? 2 : 0);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % STAGES.length);
    }, 1100);
    return () => clearInterval(timer);
  }, [inView, reducedMotion]);

  const progress = ((step + 1) / STAGES.length) * 100;

  return (
    <div
      aria-hidden="true"
      className="flex h-[180px] w-full flex-col justify-between rounded-token-md border border-border bg-[#08080a] p-5"
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
        <span>vercel.edge.pipeline</span>
        <span style={{ color: hovered && step === 2 ? '#22d3ee' : undefined }}>
          {step === 2 ? '✓ Live' : 'Running…'}
        </span>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {STAGES.map((label, idx) => {
            const done = idx <= step;
            return (
              <div
                key={label}
                className="rounded-token-sm border px-2.5 py-2 text-center font-mono text-[11px] transition-colors duration-fast"
                style={{
                  borderColor: done
                    ? hovered
                      ? '#4f8cff'
                      : 'rgba(255,255,255,0.4)'
                    : 'rgba(255,255,255,0.08)',
                  color: done ? '#ffffff' : '#8b8b93',
                  backgroundColor: done ? '#16161a' : 'transparent',
                }}
              >
                {label}
              </div>
            );
          })}
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-raised">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
            className="h-full rounded-full"
            style={{
              background: hovered
                ? 'linear-gradient(90deg, #4f8cff, #22d3ee)'
                : '#ffffff',
            }}
          />
        </div>
      </div>

      <div className="font-mono text-[10px] text-text-secondary">
        Zero-downtime global edge rollout
      </div>
    </div>
  );
}
