import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { Divider } from '@/components/shared/Divider';
import { AccentHoverCard } from '@/components/shared/AccentHoverCard';
import { SERVICES_DATA } from '@/lib/data/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom websites, web applications, UI/UX systems, 60fps motion engineering, e-commerce, and performance optimization.',
};

export default function ServicesPage() {
  return (
    <PageShell theme="services">
      <PageHero
        monoLabel="(02) — SERVICES"
        title="Everything required to ship at a high bar."
        subtitle="From early Figma systems to production Next.js engineering and long-term performance care."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        signature="services"
      />

      <Divider gradient className="mx-auto max-w-7xl px-6 sm:px-8" />

      <section className="py-20 md:py-28">
        <div className="container-main grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_DATA.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-xl"
            >
              <AccentHoverCard index={idx} className="h-full">
                <div className="flex h-full flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-text-secondary group-hover:text-white/80 transition-colors">
                      /{service.number}
                    </span>
                    <h2 className="font-sans text-xl font-medium tracking-tight text-white">
                      {service.title}
                    </h2>
                    <p className="text-sm text-text-secondary group-hover:text-white/85 leading-relaxed transition-colors">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary group-hover:text-white/80 transition-colors">
                      Explore
                    </span>
                    <span className="text-sm text-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all">
                      →
                    </span>
                  </div>
                </div>
              </AccentHoverCard>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
