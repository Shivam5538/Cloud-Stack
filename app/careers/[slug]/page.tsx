import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JOBS_DATA } from '@/lib/data/jobs';
import { PageHero } from '@/components/shared/PageHero';
import { ApplicationModal } from '@/components/application/ApplicationModal';
import { Footer } from '@/components/sections/Footer';

interface JobPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOBS_DATA.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = JOBS_DATA.find((j) => j.slug === slug);
  if (!job) return { title: 'Role Not Found' };
  return {
    title: `${job.title} — Careers`,
    description: job.summary,
  };
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params;
  const job = JOBS_DATA.find((j) => j.slug === slug);
  if (!job) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.summary,
    employmentType: job.type.toUpperCase(),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Cloud Stack',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <PageHero
          monoLabel={`${job.department} · ${job.location} · ${job.type}`}
          title={job.title}
          subtitle={job.summary}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Careers', href: '/careers' },
            { label: job.title },
          ]}
          signature="careers"
        />

        <section className="py-20 md:py-28 bg-bg">
          <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="font-sans text-xl font-semibold text-white">
                  Responsibilities
                </h2>
                <ul className="space-y-2.5 text-sm text-text-secondary">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-spectrum-cyan shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-border pt-8">
                <h2 className="font-sans text-xl font-semibold text-white">
                  Requirements
                </h2>
                <ul className="space-y-2.5 text-sm text-text-secondary">
                  {job.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-white/50 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-border pt-8">
                <h2 className="font-sans text-xl font-semibold text-white">
                  Nice to Have
                </h2>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {job.niceToHave.map((n) => (
                    <li key={n}>· {n}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <ApplicationModal
                roleTitle={job.title}
                department={job.department}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
