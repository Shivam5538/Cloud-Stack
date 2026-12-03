import type { Metadata } from 'next';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { Divider } from '@/components/shared/Divider';
import { BlogClient } from './BlogClient';

export const metadata: Metadata = {
  title: 'Journal | Cloud Stack',
  description:
    'Engineering notes, motion experiments, and architectural deep-dives from the Cloud Stack team.',
  openGraph: {
    title: 'Journal | Cloud Stack',
    description:
      'Engineering notes, motion experiments, and architectural deep-dives from the Cloud Stack team.',
  },
};

export default function BlogPage() {
  return (
    <PageShell theme="blog">
      <PageHero
        monoLabel="(05) — JOURNAL"
        signature="blog"
        title="Notes from the engineering floor."
        subtitle="Deep-dives on Next.js architecture, WebGL & GSAP motion systems, design engineering, and sub-second web performance."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
      />

      <Divider gradient className="mx-auto mb-12 max-w-7xl px-6 sm:px-8" />

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        <BlogClient />
      </section>
    </PageShell>
  );
}
