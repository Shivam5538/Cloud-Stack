'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS_DATA, ProjectCategory } from '@/lib/data/projects';
import { PageHero } from '@/components/shared/PageHero';
import { FilterBar } from '@/components/shared/FilterBar';
import { CaseStudyCard } from '@/components/shared/CaseStudyCard';
import { CTASection } from '@/components/shared/CTASection';
import { Footer } from '@/components/sections/Footer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const WORK_FILTERS = ['All', 'Websites', 'Web Apps', 'E-commerce', 'Education', 'SaaS'] as const;
type WorkFilter = (typeof WORK_FILTERS)[number];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('All');
  const reducedMotion = useReducedMotion();

  const filtered =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) =>
          p.categories.includes(activeFilter as ProjectCategory)
        );

  return (
    <>
      <main>
        <PageHero
          monoLabel="(03) — SELECTED WORK"
          title="Engineered products that perform."
          subtitle="Case studies across education, SaaS, e-commerce, and creative studios."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
          signature="work"
        />

        <section className="py-16 md:py-24 bg-bg">
          <div className="container-main space-y-10">
            <FilterBar
              options={WORK_FILTERS}
              active={activeFilter}
              onChange={setActiveFilter}
              ariaLabel="Filter case studies by category"
            />

            <motion.div
              layout={!reducedMotion}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {filtered.map((project) => (
                <motion.div key={project.slug} layout={!reducedMotion}>
                  <CaseStudyCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
