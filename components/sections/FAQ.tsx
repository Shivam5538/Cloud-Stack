'use client';

import React from 'react';
import { FAQS } from '@/lib/data';
import { Accordion } from '@/components/ui/Accordion';
import { RevealText } from '@/components/animations/RevealText';

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 border-t border-border bg-bg">
      <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-text-secondary block">
            (08) FAQ
          </span>
          <RevealText
            as="h2"
            text="Frequently asked questions."
            mode="words"
            className="text-display-section font-semibold text-text-primary"
          />
          <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
            Everything you need to know about our timelines, process, and how we work together.
          </p>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
