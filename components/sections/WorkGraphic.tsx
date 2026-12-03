'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CaseStudy } from '@/lib/data';
import { IMAGES, ImageAsset } from '@/lib/images';
import { DeviceMockup } from '@/components/ui/images/DeviceMockup';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const STUDY_IMAGES: Record<string, ImageAsset> = {
  'northbridge-college': IMAGES.workNorthbridge,
  'oakridge-school-portal': IMAGES.workOakridge,
  'kinetix-store': IMAGES.workKinetix,
  'pulseops-dashboard': IMAGES.workPulseops,
  'atelier-voss': IMAGES.workAtelier,
  'lumen-ai-launch': IMAGES.workLumen,
};

interface WorkGraphicProps {
  study: CaseStudy;
  accentColor: string;
}

const PREVIEW_DETAILS: Record<
  CaseStudy['mockupLayout'],
  {
    badge: string;
    uiTitle: string;
    items: { label: string; value: string }[];
    cta: string;
  }
> = {
  college: {
    badge: 'Admissions & Academics',
    uiTitle: '120+ Degree Programs · 14,000 Students',
    items: [
      { label: 'Admissions Inquiries', value: '+42%' },
      { label: 'Mobile Load Speed', value: '0.8s' },
    ],
    cta: 'Explore Programs',
  },
  portal: {
    badge: 'Student & Parent Portal',
    uiTitle: 'Attendance, Assignments & Live Schedules',
    items: [
      { label: 'Active Users', value: '2,400+' },
      { label: 'Task Completion', value: '96%' },
    ],
    cta: 'Open Portal',
  },
  ecommerce: {
    badge: 'Headless Storefront',
    uiTitle: 'Instant Product Search & Fluid Checkout',
    items: [
      { label: 'Checkout Lift', value: '+28%' },
      { label: 'Filter Speed', value: '18ms' },
    ],
    cta: 'Browse Catalog',
  },
  saas: {
    badge: 'Cloud Infrastructure UI',
    uiTitle: 'Real-Time Telemetry & Incident Workflows',
    items: [
      { label: 'Onboarding Time', value: '2m 40s' },
      { label: 'UI Frame Rate', value: '60fps' },
    ],
    cta: 'View Dashboard',
  },
  portfolio: {
    badge: 'Architecture Studio',
    uiTitle: 'Spatial Project Galleries & Smooth Scroll',
    items: [
      { label: 'Inbound Briefs', value: '3.1x' },
      { label: 'Avg Session', value: '3m 12s' },
    ],
    cta: 'View Monograph',
  },
  startup: {
    badge: 'Product Launch Site',
    uiTitle: 'Interactive Workflow Story & Waitlist',
    items: [
      { label: 'Waitlist Signups', value: '18,400' },
      { label: 'Lighthouse Score', value: '100/100' },
    ],
    cta: 'Join Waitlist',
  },
};

/**
 * Clear, human-readable animated project preview card for the Selected Work stage.
 * Uses crisp solid colors and readable UI blocks so any visitor immediately
 * understands what each project is and what it achieved.
 */
export function WorkGraphic({ study, accentColor }: WorkGraphicProps) {
  const reducedMotion = useReducedMotion();
  const preview = PREVIEW_DETAILS[study.mockupLayout];
  const desktopAsset = STUDY_IMAGES[study.slug] ?? IMAGES.workNorthbridge;

  return (
    <div
      className="group relative w-full overflow-hidden rounded-token-xl border border-white/15 p-6 md:p-8 flex flex-col justify-between gap-6 transition-colors duration-base"
      style={{ backgroundColor: accentColor }}
    >
      {/* Top header */}
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-pill bg-black/30 px-3 py-1 font-mono text-[11px] text-white">
          {preview.badge}
        </span>
        <span className="font-mono text-xs text-white/75">{study.year}</span>
      </div>

      {/* Layered Device Mockup (Desktop + Mobile) */}
      <DeviceMockup
        desktopAsset={desktopAsset}
        mobileAsset={IMAGES.heroMobile}
        hovered
      />

      {/* Two crisp animated stat blocks */}
      <div className="grid grid-cols-2 gap-3">
        {preview.items.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: DURATIONS.base,
              delay: 0.08 + idx * 0.08,
              ease: EASINGS.entrance,
            }}
            className="rounded-token-md border border-white/15 bg-[#0b0b0e] p-3"
          >
            <div className="font-mono text-[10px] text-text-secondary">
              {item.label}
            </div>
            <div className="mt-1 font-sans text-xl font-semibold text-white tabular-nums">
              {item.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom plain-English summary */}
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-white/90">
          {study.summary}
        </p>
        <div className="flex items-center justify-between pt-2 border-t border-white/20 font-mono text-xs text-white">
          <span>{study.client}</span>
          <span>View Case Study →</span>
        </div>
      </div>
    </div>
  );
}
