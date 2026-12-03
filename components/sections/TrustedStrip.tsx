'use client';

import React from 'react';
import { Marquee } from '@/components/ui/Marquee';
import { TRUSTED_LOGOS } from '@/lib/data';

export function TrustedStrip() {
  return (
    <section
      aria-label="Trusted partners and technologies"
      className="border-y border-border bg-bg py-8 md:py-10"
    >
      <div className="container-main mb-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
          Trusted by ambitious teams & institutions
        </p>
      </div>
      <Marquee items={TRUSTED_LOGOS} speed={26} />
    </section>
  );
}
