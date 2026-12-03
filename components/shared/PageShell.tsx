'use client';

import React from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { CTASection } from '@/components/shared/CTASection';

export type PageAccentTheme =
  | 'about'
  | 'services'
  | 'work'
  | 'careers'
  | 'blog'
  | 'contact'
  | 'process'
  | 'legal';

const ACCENT_MAP: Record<
  PageAccentTheme,
  { primary: string; secondary: string }
> = {
  about: { primary: '#4f8cff', secondary: '#8b5cf6' },
  services: { primary: '#8b5cf6', secondary: '#ec4899' },
  work: { primary: '#22d3ee', secondary: '#4f8cff' },
  careers: { primary: '#ec4899', secondary: '#8b5cf6' },
  blog: { primary: '#22d3ee', secondary: '#8b5cf6' },
  contact: { primary: '#4f8cff', secondary: '#ec4899' },
  process: { primary: '#8b5cf6', secondary: '#22d3ee' },
  legal: { primary: '#4f8cff', secondary: '#8b5cf6' },
};

interface PageShellProps {
  theme: PageAccentTheme;
  children: React.ReactNode;
  showCTA?: boolean;
  className?: string;
}

export function PageShell({
  theme,
  children,
  showCTA = true,
  className = '',
}: PageShellProps) {
  const { primary, secondary } = ACCENT_MAP[theme];

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={
          {
            '--page-accent-1': primary,
            '--page-accent-2': secondary,
          } as React.CSSProperties
        }
        className={`relative min-h-screen overflow-x-clip bg-[#08080a] pt-24 text-[#f2f2f3] ${className}`}
      >
        {/* Ambient background atmosphere (pre-blurred, low-opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full opacity-[0.09] blur-[140px]"
            style={{ backgroundColor: primary }}
          />
          <div
            className="absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full opacity-[0.07] blur-[140px]"
            style={{ backgroundColor: secondary }}
          />
          {/* Subtle architectural grid */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
        </div>

        <div className="relative z-10">{children}</div>

        {showCTA && (
          <div className="relative z-10">
            <CTASection />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
