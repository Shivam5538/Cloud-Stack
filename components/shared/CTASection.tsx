'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { RevealText } from '@/components/animations/RevealText';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  href?: string;
}

export function CTASection({
  title = 'Let’s build something fast and beautiful.',
  subtitle = 'Share your timeline and goals. Our engineering leads reply within one business day.',
  buttonLabel = 'Start a Project',
  href = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-24 md:py-32 border-t border-border bg-bg">
      <div className="container-main">
        <div className="rounded-token-xl border border-border bg-surface p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-text-secondary block">
              Next Step
            </span>
            <RevealText
              as="h2"
              text={title}
              mode="words"
              className="text-display-section font-semibold text-text-primary"
            />
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              {subtitle}
            </p>
          </div>

          <Button href={href} variant="primary" size="lg" className="shrink-0">
            {buttonLabel}
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
