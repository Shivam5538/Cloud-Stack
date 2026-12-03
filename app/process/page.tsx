import React from 'react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { Process } from '@/components/sections/Process';
import { CTASection } from '@/components/shared/CTASection';
import { Footer } from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Process',
  description: 'How Cloud Stack takes projects from discovery to production launch in five clear steps.',
};

export default function ProcessPage() {
  return (
    <>
      <main>
        <PageHero
          monoLabel="(04) — PROCESS"
          title="Five clear layers from idea to launch."
          subtitle="A structured, transparent workflow built to keep momentum high and surprises zero."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Process' }]}
          signature="services"
        />
        <Process />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
