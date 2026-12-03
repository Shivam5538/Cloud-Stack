import React from 'react';
import type { Metadata } from 'next';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { Divider } from '@/components/shared/Divider';
import { TeamCard } from '@/components/shared/TeamCard';
import { StatCounter } from '@/components/shared/StatCounter';
import { AccentHoverCard } from '@/components/shared/AccentHoverCard';
import { TrustedStrip } from '@/components/sections/TrustedStrip';
import { COMPANY_VALUES, STORY_TIMELINE, TEAM_MEMBERS } from '@/lib/data/team';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

export const metadata: Metadata = {
  title: 'About',
  description: 'We are a team that builds the web, layer by layer.',
};

export default function AboutPage() {
  return (
    <PageShell theme="about">
      <PageHero
        monoLabel="(01) — ABOUT CLOUD STACK"
        title="We are a team that builds the web, layer by layer."
        subtitle="A senior design and engineering studio crafting fast, fluid, monochrome-first digital products."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        signature="about"
      />

      <Divider gradient className="mx-auto max-w-7xl px-6 sm:px-8" />

        {/* Story Timeline */}
        <section className="py-20 md:py-28 border-b border-border bg-bg">
          <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Our Story
              </span>
              <h2 className="text-display-section font-semibold text-text-primary">
                Six years of steady craft.
              </h2>
            </div>

            <div className="lg:col-span-8 relative pl-6 border-l border-border space-y-10">
              {STORY_TIMELINE.map((item) => (
                <div key={item.year} className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-white"
                  />
                  <div className="font-mono text-xs text-spectrum-cyan">{item.year}</div>
                  <h3 className="font-sans text-xl font-medium text-white">{item.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28 border-b border-border bg-bg">
          <div className="container-main space-y-12">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Values
              </span>
              <h2 className="text-display-section font-semibold text-text-primary">
                How we work.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMPANY_VALUES.map((val, idx) => (
                <AccentHoverCard key={val.number} index={idx}>
                  <div className="space-y-4">
                    <span className="font-mono text-xs text-text-secondary group-hover:text-white/80 transition-colors">
                      /{val.number}
                    </span>
                    <h3 className="font-sans text-lg font-medium text-white">
                      {val.title}
                    </h3>
                    <p className="text-sm text-text-secondary group-hover:text-white/85 leading-relaxed transition-colors">
                      {val.description}
                    </p>
                  </div>
                </AccentHoverCard>
              ))}
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="py-16 md:py-24 border-b border-border bg-bg">
          <div className="container-main grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCounter value={64} suffix="+" label="Projects Delivered" />
            <StatCounter value={42} label="Happy Clients" />
            <StatCounter value={6} suffix="+" label="Years Experience" />
            <StatCounter value={99} label="Avg Lighthouse Score" />
          </div>
        </section>

        {/* Team */}
        <section className="py-20 md:py-28 bg-bg">
          <div className="container-main space-y-12">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Leadership &amp; Craft
              </span>
              <h2 className="text-display-section font-semibold text-text-primary">
                Meet the studio.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEAM_MEMBERS.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        <TrustedStrip />
    </PageShell>
  );
}
