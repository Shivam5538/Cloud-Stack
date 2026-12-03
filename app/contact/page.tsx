import React from 'react';
import type { Metadata } from 'next';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { GlassCard } from '@/components/shared/GlassCard';
import { Divider } from '@/components/shared/Divider';
import { Contact } from '@/components/sections/Contact';
import { FAQ } from '@/components/sections/FAQ';
import { STUDIO_INFO } from '@/lib/data/nav';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project with Cloud Stack. Share your timeline, scope, and goals.',
};

export default function ContactPage() {
  return (
    <PageShell theme="contact" showCTA={false}>
      <PageHero
        monoLabel="(01) — CONTACT"
        title="Let’s build something fast and beautiful."
        subtitle="Tell us what you are building. Our senior engineering and design leads reply within one business day."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        signature="contact"
      />

      <Contact />

      <Divider gradient className="mx-auto max-w-7xl px-6 sm:px-8" />

      {/* Studio Details & Stylized Dark Map */}
      <section className="py-16 md:py-24">
        <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <GlassCard className="lg:col-span-5 p-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-widest text-text-secondary">
              Studio Details
            </div>
            <div className="space-y-4 text-sm">
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-secondary">Email</div>
                  <div className="text-white mt-0.5">{STUDIO_INFO.email}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-secondary">Phone</div>
                  <div className="text-white mt-0.5">{STUDIO_INFO.phone}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-secondary">Address</div>
                  <div className="text-white mt-0.5">{STUDIO_INFO.address}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-secondary">Hours</div>
                  <div className="text-white mt-0.5">{STUDIO_INFO.hours}</div>
                </div>
              </div>
            </GlassCard>

            {/* Stylized Dark SVG Map with Pulsing Pin */}
            <div className="lg:col-span-7 relative min-h-[260px] overflow-hidden rounded-token-xl border border-border bg-[#0b0b0e] p-6 flex items-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              >
                <span className="absolute h-14 w-14 rounded-full bg-spectrum-cyan/20 animate-ping" />
                <span className="relative h-3.5 w-3.5 rounded-full bg-spectrum-cyan border-2 border-white" />
              </div>
              <div className="relative z-10 rounded-pill border border-border bg-bg/90 px-3.5 py-1.5 font-mono text-xs text-white">
                San Francisco · Global Remote
              </div>
            </div>
          </div>
        </section>

        <FAQ />
    </PageShell>
  );
}
