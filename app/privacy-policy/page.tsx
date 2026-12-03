import type { Metadata } from 'next';
import { PageShell } from '@/components/shared/PageShell';
import { PageHero } from '@/components/shared/PageHero';
import { Divider } from '@/components/shared/Divider';

export const metadata: Metadata = {
  title: 'Privacy Policy | Cloud Stack',
  description: 'How Cloud Stack handles information and privacy.',
};

const SECTIONS = [
  {
    id: 'overview',
    title: '1. Overview',
    body: 'This Privacy Policy describes how Cloud Stack ("we", "our", or "us") collects, uses, and protects information when you visit our website. Please note: this document contains placeholder legal copy provided for demonstration purposes and should be reviewed by qualified legal counsel before production use.',
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    body: 'When you interact with our frontend forms (such as project inquiries or career applications), any details you enter are validated locally in your browser. In a production deployment, this section should enumerate exact data fields collected, server-side retention windows, and third-party processors.',
  },
  {
    id: 'cookies-analytics',
    title: '3. Cookies & Analytics',
    body: 'We aim to keep tracking minimal and privacy-respecting. If analytics or performance telemetry are enabled in production, they should be disclosed here along with opt-out mechanisms and cookie consent preferences.',
  },
  {
    id: 'data-security',
    title: '4. Data Security',
    body: 'We apply industry-standard transport encryption (TLS) and access controls across our infrastructure. However, no method of electronic transmission or storage is 100% secure.',
  },
  {
    id: 'contact',
    title: '5. Contact Us',
    body: 'For privacy-related questions or data requests, please reach out via our Contact page or email hello@cloudstack.dev.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell theme="legal" showCTA={false}>
      <PageHero
        monoLabel="LEGAL — PRIVACY"
        signature="legal"
        title="Privacy Policy"
        subtitle="Last updated: December 2026 · Placeholder legal copy for review."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
      />

      <Divider gradient className="mx-auto mb-12 max-w-6xl px-6 sm:px-8" />

        <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-8">
          <div className="mb-10 rounded-2xl border border-[#4f8cff]/30 bg-[#4f8cff]/5 p-5 text-sm text-[#f2f2f3]/90">
            <span className="font-mono text-xs uppercase tracking-wider text-[#4f8cff]">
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
                <nav aria-label="Privacy policy sections" className="mt-4 space-y-2.5">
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
