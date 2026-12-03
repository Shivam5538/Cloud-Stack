import type { Metadata } from 'next';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { Divider } from '@/components/shared/Divider';

export const metadata: Metadata = {
  title: 'Terms of Service | Cloud Stack',
  description: 'Terms and conditions for using the Cloud Stack website.',
};

const SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the Cloud Stack website, you agree to be bound by these Terms of Service. Please note: this document contains placeholder legal copy provided for demonstration purposes and should be reviewed by qualified legal counsel before production use.',
  },
  {
    id: 'intellectual-property',
    title: '2. Intellectual Property',
    body: 'All visual assets, source code, case study descriptions, and motion designs displayed on this site are the property of Cloud Stack or its respective clients unless otherwise noted.',
  },
  {
    id: 'project-engagements',
    title: '3. Project Engagements',
    body: 'Any project scope, timeline, or pricing discussed through our Contact page is non-binding until formalized in a mutually signed Master Services Agreement (MSA) and Statement of Work (SOW).',
  },
  {
    id: 'limitation-liability',
    title: '4. Limitation of Liability',
    body: 'This website is provided on an "as-is" and "as-available" basis. Cloud Stack makes no warranties regarding uninterrupted availability or fitness for a particular purpose.',
  },
  {
    id: 'changes',
    title: '5. Changes to Terms',
    body: 'We may update these terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised terms.',
  },
];

export default function TermsPage() {
  return (
    <PageShell theme="legal" showCTA={false}>
      <PageHero
        monoLabel="LEGAL — TERMS"
        signature="legal"
        title="Terms of Service"
        subtitle="Last updated: December 2026 · Placeholder legal copy for review."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service' },
        ]}
      />

      <Divider gradient className="mx-auto mb-12 max-w-6xl px-6 sm:px-8" />

        <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-8">
          <div className="mb-10 rounded-2xl border border-[#8b5cf6]/30 bg-[#8b5cf6]/5 p-5 text-sm text-[#f2f2f3]/90">
            <span className="font-mono text-xs uppercase tracking-wider text-[#8b5cf6]">
              Notice:
            </span>{' '}
            This page contains placeholder legal text for frontend demonstration
            and must be reviewed by legal counsel prior to launch.
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-white/[0.08] bg-[#101012] p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
                  Contents
                </p>
                <nav aria-label="Terms of service sections" className="mt-4 space-y-2.5">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-sm text-[#8b8b93] transition-colors hover:text-[#f2f2f3]"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              {SECTIONS.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="text-xl font-medium text-[#f2f2f3]">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#8b8b93]">
                    {s.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>
    </PageShell>
  );
}
