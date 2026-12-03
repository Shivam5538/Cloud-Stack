import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CASE_STUDIES } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import { ProjectMockup } from '@/components/sections/ProjectMockup';
import { Footer } from '@/components/sections/Footer';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) {
    return { title: 'Project Not Found' };
  }
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const study = CASE_STUDIES[index];
  const nextStudy = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <main className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container-main space-y-16">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>All Case Studies</span>
            </Link>
            <span className="font-mono text-xs text-text-secondary">
              {study.type} · {study.year}
            </span>
          </div>

          {/* Header */}
          <header className="space-y-6 max-w-4xl">
            <h1 className="text-display-hero font-semibold text-text-primary">
              {study.title}
            </h1>
            <p className="text-body-lg text-text-secondary max-w-2xl">
              {study.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {study.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-pill border border-border bg-surface px-3.5 py-1 font-mono text-xs text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
          </header>

          {/* Visual Mockup */}
          <ProjectMockup study={study} />

          {/* Metrics Row */}
          <section
            aria-label="Project outcomes"
            className="grid grid-cols-2 md:grid-cols-4 gap-6 rounded-token-xl border border-border bg-surface p-6 md:p-8"
          >
            {study.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-text-primary tabular-nums">
                  {metric.value}
                </div>
                <div className="font-mono text-xs text-text-secondary">
                  {metric.label}
                </div>
              </div>
            ))}
          </section>

          {/* Challenge & Solution */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-border pt-12">
            <div className="md:col-span-6 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (01) The Challenge
              </span>
              <h2 className="font-sans text-2xl font-medium text-text-primary">
                Friction in the legacy experience
              </h2>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div className="md:col-span-6 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (02) The Solution
              </span>
              <h2 className="font-sans text-2xl font-medium text-text-primary">
                Clean architecture & fluid motion
              </h2>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                {study.solution}
              </p>
            </div>
          </section>

          {/* Next Project & CTA */}
          <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-token-xl border border-border bg-surface p-8">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Next Case Study
              </span>
              <div className="font-sans text-2xl font-medium text-text-primary">
                {nextStudy.title}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={`/work/${nextStudy.slug}`} variant="secondary">
                View {nextStudy.title} →
              </Button>
              <Button href="/#contact" variant="primary">
                Start a Similar Project
              </Button>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
