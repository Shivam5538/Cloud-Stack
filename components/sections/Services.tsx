'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TiltCard } from '@/components/ui/TiltCard';
import { RevealText } from '@/components/animations/RevealText';
import { SERVICES } from '@/lib/data';
import { DURATIONS, EASINGS } from '@/lib/tokens';

/** Solid dark-theme hover background colors for each service card */
const SERVICE_ACCENTS = [
  '#1e3a8a', // 01 Dark Blue
  '#065f46', // 02 Dark Emerald Green
  '#5b21b6', // 03 Deep Violet
  '#155e75', // 04 Dark Teal
  '#92400e', // 05 Dark Amber
  '#9d174d', // 06 Dark Rose
  '#166534', // 07 Dark Green
  '#3730a3', // 08 Deep Indigo
];

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    // 01 Custom Website
    <svg key="0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18" />
      <path d="M8 14l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // 02 Web App
    <svg key="1" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </svg>,
    // 03 UI/UX
    <svg key="2" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="9" r="5" />
      <rect x="11" y="11" width="9" height="9" rx="2" />
    </svg>,
    // 04 Motion
    <svg key="3" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 16c4-8 12-8 16 0" strokeLinecap="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>,
    // 05 E-commerce
    <svg key="4" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 7h14l-1.5 9h-11L6 7z" strokeLinejoin="round" />
      <path d="M6 7L5 4H3" strokeLinecap="round" />
      <circle cx="9.5" cy="19.5" r="1.25" />
      <circle cx="17.5" cy="19.5" r="1.25" />
    </svg>,
    // 06 CMS
    <svg key="5" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="16" height="7" rx="1.5" />
    </svg>,
    // 07 Performance
    <svg key="6" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4a8 8 0 108 8" strokeLinecap="round" />
      <path d="M12 12l5-5" strokeLinecap="round" />
    </svg>,
    // 08 Support
    <svg key="7" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
      <path d="M9.5 12l1.8 1.8 3.2-3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  ];

  return icons[index % icons.length];
}

export function Services() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-main space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
              (01) Services
            </span>
            <RevealText
              as="h2"
              text="Everything required to ship at a high bar."
              mode="words"
              className="text-display-section font-semibold text-text-primary max-w-2xl"
            />
          </div>
          <p className="max-w-sm text-sm text-text-secondary leading-relaxed">
            From early product design to production Next.js engineering and long-term performance care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {SERVICES.map((service, index) => {
            const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
            const isHovered = hoveredIdx === index;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: DURATIONS.base,
                  delay: (index % 3) * 0.07,
                  ease: EASINGS.entrance,
                }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={service.span ?? 'md:col-span-1'}
              >
                <TiltCard accentColor={accent} fillMode="full">
                  <div className="group flex h-full flex-col justify-between p-6 md:p-8">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-token-md border bg-raised transition-all duration-base ease-entrance group-hover:scale-105"
                          style={{
                            borderColor: isHovered ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)',
                            backgroundColor: isHovered ? 'rgba(0,0,0,0.28)' : undefined,
                            color: '#ffffff',
                          }}
                        >
                          <ServiceIcon index={index} />
                        </div>
                        <span
                          className="font-mono text-xs transition-colors duration-fast"
                          style={{ color: isHovered ? '#ffffff' : '#8b8b93' }}
                        >
                          /{service.number}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-sans text-xl font-medium tracking-tight text-text-primary">
                          {service.title}
                        </h3>
                        <p
                          className={`text-sm leading-relaxed transition-colors duration-fast ${
                            isHovered ? 'text-white/85' : 'text-text-secondary'
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-border">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-pill border border-border bg-raised/70 px-3 py-1 font-mono text-[11px] text-text-secondary transition-colors duration-fast group-hover:border-white/15 group-hover:text-text-primary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
