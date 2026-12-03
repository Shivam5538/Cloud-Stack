'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from '@/components/animations/RevealText';
import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

export type HeroSignature =
  | 'about'
  | 'services'
  | 'work'
  | 'careers'
  | 'blog'
  | 'contact'
  | 'legal';

interface PageHeroProps {
  monoLabel: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  signature?: HeroSignature;
}

function SignatureGraphic({
  signature,
  reducedMotion,
}: {
  signature?: HeroSignature;
  reducedMotion: boolean;
}) {
  if (!signature || signature === 'legal') return null;

  if (signature === 'about') {
    return (
      <div aria-hidden="true" className="hidden lg:flex flex-col gap-2.5 w-64">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1 - i * 0.25, x: i * 10 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: EASINGS.entrance }}
            className="h-10 rounded-token-md border border-white/15 bg-surface"
          />
        ))}
      </div>
    );
  }

  if (signature === 'services') {
    return (
      <div aria-hidden="true" className="hidden lg:grid grid-cols-3 gap-2.5 w-52">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            animate={reducedMotion ? undefined : { opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2.6, delay: i * 0.2, repeat: Infinity }}
            className="h-12 rounded-token-sm border border-white/15 bg-surface"
          />
        ))}
      </div>
    );
  }

  if (signature === 'work') {
    return (
      <div aria-hidden="true" className="hidden lg:flex items-center justify-center relative h-32 w-56">
        {[-10, 0, 10].map((rot, i) => (
          <motion.div
            key={i}
            initial={reducedMotion ? false : { rotate: 0, opacity: 0 }}
            animate={{ rotate: rot, opacity: 0.4 + i * 0.25 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: EASINGS.entrance }}
            className="absolute h-24 w-36 rounded-token-md border border-white/15 bg-surface"
          />
        ))}
      </div>
    );
  }

  if (signature === 'careers') {
    return (
      <div aria-hidden="true" className="hidden lg:flex items-center gap-3">
        {[0, 1, 2, 3].map((i) => (
          <React.Fragment key={i}>
            <motion.span
              animate={reducedMotion ? undefined : { scale: [1, 1.25, 1] }}
              transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity }}
              className="h-3.5 w-3.5 rounded-full border border-white/40 bg-surface"
            />
            {i < 3 && <span className="h-[1px] w-6 bg-white/15" />}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (signature === 'blog') {
    return (
      <div aria-hidden="true" className="hidden lg:flex flex-col gap-2 w-56">
        {[85, 65, 92].map((w, i) => (
          <motion.div
            key={i}
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: EASINGS.entrance }}
            style={{ width: `${w}%` }}
            className="h-2 origin-left rounded-full bg-white/25"
          />
        ))}
      </div>
    );
  }

  // contact: paper-plane / envelope stroke
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      aria-hidden="true"
      className="hidden lg:block text-white/60"
    >
      <motion.path
        d="M12 42L72 14L54 70L38 48L12 42Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: EASINGS.entrance }}
      />
    </svg>
  );
}

export function PageHero({
  monoLabel,
  title,
  subtitle,
  breadcrumbs,
  signature,
}: PageHeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-border bg-bg">
      <div className="container-main flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-6 max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <span className="block font-mono text-xs uppercase tracking-widest text-text-secondary">
            {monoLabel}
          </span>
          <h1 className="text-display-hero font-semibold text-text-primary">
            <RevealText text={title} mode="lines" immediate />
          </h1>
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATIONS.base, delay: 0.15, ease: EASINGS.entrance }}
            className="text-body-lg text-text-secondary max-w-2xl"
          >
            {subtitle}
          </motion.p>
        </div>

        <SignatureGraphic signature={signature} reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
