import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES_DATA } from '@/lib/data/services';
import { PROJECTS_DATA } from '@/lib/data/projects';
import { PageHero } from '@/components/shared/PageHero';
import { CaseStudyCard } from '@/components/shared/CaseStudyCard';
import { CTASection } from '@/components/shared/CTASection';
import { Accordion } from '@/components/ui/Accordion';
import { Footer } from '@/components/sections/Footer';

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedProjects = PROJECTS_DATA.filter((p) =>
    service.relatedSlugs.includes(p.slug)
  );

  return (
    <>
      <main>
        <PageHero
          monoLabel={`SERVICE / ${service.number}`}
          title={service.title}
          subtitle={service.longDesc}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
          signature="services"
        />

        {/* Deliverables & Tech */}
        <section className="py-20 md:py-24 border-b border-border bg-bg">
          <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-sans text-2xl font-semibold text-white">
                What we deliver
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-token-lg border border-border bg-surface p-5 text-sm text-text-primary flex items-start gap-3"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-spectrum-cyan shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-sans text-2xl font-semibold text-white">
                Tools &amp; Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-pill border border-border bg-surface px-4 py-1.5 font-mono text-xs text-text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 md:py-24 border-b border-border bg-bg">
          <div className="container-main space-y-10">
            <h2 className="font-sans text-2xl font-semibold text-white">
              How we execute
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-token-xl border border-border bg-surface p-6 space-y-3"
                >
                  <span className="font-mono text-xs text-spectrum-blue">
                    STEP {step.step}
                  </span>
                  <h3 className="font-sans text-xl font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedProjects.length > 0 && (
          <section className="py-20 md:py-24 border-b border-border bg-bg">
            <div className="container-main space-y-10">
              <h2 className="font-sans text-2xl font-semibold text-white">
                Related Case Studies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((project) => (
                  <CaseStudyCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <section className="py-20 md:py-24 bg-bg">
            <div className="container-main max-w-3xl space-y-8">
              <h2 className="font-sans text-2xl font-semibold text-white">
                Service FAQ
              </h2>
              <Accordion items={service.faqs} />
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
