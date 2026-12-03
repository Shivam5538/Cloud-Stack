'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const TIMELINE = [
  'Application Review (1–2 business days)',
  'Introductory Screening Call (20 min)',
  'Practical Craft / Technical Task',
  'Team & Architecture Interview',
  'Offer & Onboarding',
];

export function SuccessPanel({
  candidateName,
  role,
  onReset,
}: {
  candidateName: string;
  role: string;
  onReset?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const refId = 'CS-2026-0412';

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(refId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <span className="font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
          Application Received
        </span>
        <h3 className="text-2xl font-medium text-[#f2f2f3] sm:text-3xl">
          Thank you, {candidateName || 'Candidate'}.
        </h3>
        <p className="text-sm text-[#8b8b93]">
          Your application for <span className="text-[#f2f2f3]">{role}</span>{' '}
          has been validated (frontend preview — no backend submission).
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0c0c0f] px-4 py-3">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Reference ID
          </span>
          <span className="font-mono text-sm text-[#f2f2f3]">{refId}</span>
        </div>
        <button
          type="button"
          onClick={copyRef}
          className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-[#8b8b93] hover:border-white/25 hover:text-white"
        >
          {copied ? 'Copied ✓' : 'Copy ID'}
        </button>
      </div>

      <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#0c0c0f] p-5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          What Happens Next
        </p>
        <ol className="space-y-2.5">
          {TIMELINE.map((step, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="flex items-center gap-3 text-xs text-[#f2f2f3]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#4f8cff]/40 bg-[#4f8cff]/10 font-mono text-[10px] text-[#4f8cff]">
                {i + 1}
              </span>
              {step}
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/careers" variant="primary">
          Back to Careers
        </Button>
        {onReset && (
          <Button onClick={onReset} variant="secondary">
            Submit Another
          </Button>
        )}
      </div>
    </motion.div>
  );
}
