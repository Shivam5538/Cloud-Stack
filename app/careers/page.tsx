'use client';

import React, { useState } from 'react';
import { PageHero } from '@/components/shared/PageHero';
import { HiringProcess } from '@/components/shared/HiringProcess';
import { ApplicationForm } from '@/components/application/ApplicationForm';
import { FilterBar } from '@/components/shared/FilterBar';
import { JobRow } from '@/components/shared/JobRow';
import { CTASection } from '@/components/shared/CTASection';
import { Accordion } from '@/components/ui/Accordion';
import { Footer } from '@/components/sections/Footer';
import { CAREERS_PERKS, HIRING_PROCESS, JOBS_DATA } from '@/lib/data/jobs';
import { CAREERS_FAQS } from '@/lib/data/faqs';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

const DEPT_FILTERS = ['All', 'Engineering', 'Design', 'Operations'] as const;
type DeptFilter = (typeof DEPT_FILTERS)[number];

export default function CareersPage() {
  const [dept, setDept] = useState<DeptFilter>('All');

  const openRoles =
    dept === 'All' ? JOBS_DATA : JOBS_DATA.filter((j) => j.department === dept);

  return (
    <>
      <main>
        <PageHero
          monoLabel={`(05) — CAREERS · ${JOBS_DATA.length} OPEN ROLES`}
          title="Build the web with us."
          subtitle="Join a senior design and engineering studio obsessed with speed, clean systems, and 60fps craft."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
          signature="careers"
        />

        {/* Why Join Us */}
        <section className="py-20 md:py-24 border-b border-border bg-bg">
          <div className="container-main space-y-12">
            <h2 className="text-display-section font-semibold text-white">
              Why Cloud Stack.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAREERS_PERKS.map((perk) => (
                <SpectrumReveal
                  key={perk.number}
                  asBorder
                  radius={260}
                  intensity={0.12}
                  className="rounded-token-xl border border-border bg-surface p-6 space-y-3"
                >
                  <span className="font-mono text-xs text-text-secondary">
                    /{perk.number}
                  </span>
                  <h3 className="font-sans text-lg font-medium text-white">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{perk.desc}</p>
                </SpectrumReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20 md:py-24 border-b border-border bg-bg">
          <div className="container-main space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-display-section font-semibold text-white">
                Open positions.
              </h2>
              <FilterBar
                options={DEPT_FILTERS}
                active={dept}
                onChange={setDept}
                ariaLabel="Filter open roles by department"
              />
            </div>

            <div className="space-y-3">
              {openRoles.map((job) => (
                <JobRow key={job.slug} job={job} />
              ))}
            </div>
          </div>
        </section>

        {/* Hiring Process */}
        <section className="py-20 md:py-24 border-b border-border bg-bg">
          <div className="container-main space-y-10">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                How We Hire
              </span>
              <h2 className="font-sans text-2xl font-semibold text-white">
                Hiring process
              </h2>
            </div>
            <HiringProcess steps={HIRING_PROCESS} />
          </div>
        </section>

        {/* Careers FAQ */}
        <section className="py-20 md:py-24 bg-bg">
          <div className="container-main max-w-3xl space-y-8">
            <h2 className="font-sans text-2xl font-semibold text-white">
              Careers FAQ
            </h2>
            <Accordion items={CAREERS_FAQS} />
          </div>
        </section>

        {/* General Application */}
        <section className="py-20 md:py-24 border-t border-border bg-bg">
          <div className="container-main space-y-8">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                General Application
              </span>
              <h2 className="text-display-section font-semibold text-white">
                No fitting role? Send us your resume.
              </h2>
              <p className="text-sm text-text-secondary">
                We are always excited to meet talented designers, motion
                artists, and engineers.
              </p>
            </div>
            <ApplicationForm />
          </div>
        </section>

        <CTASection
          title="No fitting role? Send us your resume."
          subtitle="We are always excited to meet talented designers, motion artists, and engineers."
          buttonLabel="Get in Touch"
          href="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
